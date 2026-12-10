import {Card, Identifier} from "./scryfall/types";
import {API} from "./scryfall/api";
import {format_collector_number, normalise, preserve_case, trigram, words_to_number} from "./text";
import {Format} from "./format";
import {Cache} from "./scryfall/cache";
import {RuleBreak} from "./rule-break";
import {Language} from "./designation/language";
import {Zone} from "./designation/zone";
import {Condition} from "./designation/condition";
import {Finish} from "./designation/finish";
import {Deck} from "./deck";
import {Tag} from "./designation/tag";
import {Face, FaceConfig, NameKey} from "./face";
import {DeckView} from "./ui/deck/deck-view";
import {CardPanel} from "./ui/deck/card-panel";
import {Game} from "./game";
import {Catalog} from "./scryfall/catalog";
import {Intersection} from "./search/search-term/intersection";
import {PowerTerm} from "./search/search-term/power-term";
import {ToughnessTerm} from "./search/search-term/toughness-term";
import {SetTerm} from "./search/search-term/set-term";
import {LanguageTerm} from "./search/search-term/language-term";
import {TypeTerm} from "./search/search-term/type-term";
import {ColorSet} from "./color-set";
import {NameTerm} from "./search/search-term/name-term";
import {OracleTerm} from "./search/search-term/oracle-term";
import {Union} from "./search/search-term/union";
import {ColorTerm} from "./search/search-term/color-term";
import {is_nullish} from "./value";
import {OracleIdTerm} from "./search/search-term/oracle-id-term";
import {UniqueTerm} from "./search/search-term/unique-term";
import {IncludeTerm} from "./search/search-term/include-term";

export type JSONCard = {
    qty: number;
    name: string;
    set: string;
    cn: string;
    lang: string;
    fin: string;
    cond: string;
    zone: string;
    tags: string[];
};

export type DisplayConfig = FaceConfig & {
    face_id: number;
};

export class DeckCard extends Face {

    static CACHE = new Cache<Card>();

    static BASIC_LAND_REGEXP = /^(snow(.?cover(ed)?).?)?(plains?|island|swamp|mountain|forest|wastes?)$/i;

    static LINE_REGEXP: RegExp = null;

    static BRACKET_WORDS = new Set([
        'Used',
        'Plane',
        'Rank',
        'Summer',
        'Theme',
    ]);

    id?: number;
    raw?: string;

    raw_name?: string = null;
    name?: string = null;
    set?: string = null;
    collector_number?: string = null;
    language?: Language = Language.DEFAULT;

    quantity: number = 1;
    finish: Finish = Finish.DEFAULT;
    condition?: Condition = null;
    zone: Zone = Zone.DEFAULT;

    tags: Set<Tag> = new Set();

    display: DisplayConfig = {
        face_id: null,
        name_key: 'name',
        token_name: false,
        ligatures: true,
    };

    constructor(card: Partial<DeckCard> = {}) {
        super(card.card);
        Object.assign(this, card);
        this.raw_name ??= this.name;
    }

    static regenerate_line_regexp(): void {
        this.LINE_REGEXP = new RegExp([
            '^',
            '((?<quantity>\\d{1,3})[x*×]?\\s)?',
            `(?<name>[^([^#*]+?(\\s*\\((\d{4}|[^)]*[ '][^)]*|${[...this.BRACKET_WORDS].join('|')})\\))?)?`,
            `(?<set_num>\\([0-9A-Z]{3,6}\\)(\\s*[^)[(#*:\\s]+)?|\\([0-9A-Z]{3,6}:[^)[(#*:\\s]+\\))?`,
            '(?<extra>([#*^[]).*)?',
            '$'
        ].join('\\s*'), 'i');
    }

    static async patch(): Promise<void> {
        const bracket_cards = (await API.card_search('name:/\\([0-9A-Z]{3,5}(:.+)?\\)$/'))?.data;
        bracket_cards.forEach(card => {
            const matches = card.name.matchAll(/\((?<word>[0-9A-Z]{3,5}(:.+)?)\)/gi);
            for (const match of matches) {
                const word = match.groups.word;
                if (word.match(/[A-Z]/i)) {
                    this.BRACKET_WORDS.add(word);
                }
            }
        });
        this.regenerate_line_regexp();

        const number_cards = (await API.card_search('name:/^\\d{1,3}\\s/'))?.data;
        if (number_cards?.length > 0) {
            console.error(`cards starting with numbers < 1000: `, number_cards.map(card => card.name));
        }
    }

    static empty(): DeckCard {
        return new DeckCard();
    }

    static parse(
        input: string,
        deck?: Deck,
        default_zone: Zone = Zone.DEFAULT,
        exclude_zones: Zone[] = [],
    ): DeckCard {
        const match = this.LINE_REGEXP.exec(input);
        if (!match) return null;

        const {
            quantity = '1',
            name = null,
            set_num = null,
            extra,
        } = match.groups;

        let set = null;
        let collector_number = null;

        if (set_num) {
            const match =
                /\((?<set>[0-9A-Z]{3,6})\)(\s*(?<collector_number>[^)[(#*:\s]+))?/i.exec(set_num) ??
                /\((?<set>[0-9A-Z]{3,6}):(?<collector_number>[^)[(#*:\s]+)\)/i.exec(set_num);
            ({
                set = null,
                collector_number = null,
            } = match?.groups ?? {});
        }

        const card = new DeckCard({
            raw: input,
            quantity: Number.parseInt(quantity),
            name,
            raw_name: name,
            set: API.SETS.normalise(set),
            collector_number: format_collector_number(collector_number),
            language: Language.detect(name),
            zone: default_zone,
        });

        if (!card.name && !(card.set && card.collector_number)) return null;

        if (extra) {
            let extra_left = extra;
            while (extra_left) {
                const match = extra_left.match(/^(\*(?<tag>[^*]+)\*)\s*/i)
                    ?? extra_left.match(/^\[(?<tag>[^\]]+)]\s*/i)
                    ?? extra_left.match(/^(\^(?<tag>[^^]+)\^)\s*/i)
                    ?? extra_left.match(/^#(?<tag>[^#]+)#?\s*/i);

                if (!match) break;

                extra_left = extra_left.slice(match[0].length);
                const {tag} = match.groups;

                const language = Language.match(tag);
                if (language) {
                    card.language = language;
                    continue;
                }

                const condition = Condition.match(tag);
                if (condition) {
                    card.condition = condition;
                    continue;
                }

                const finish = Finish.match(tag);
                if (finish) {
                    card.finish = finish;
                    continue;
                }

                const zone = Zone.match(tag);
                if (zone && !exclude_zones.includes(zone)) {
                    card.zone = zone;
                    continue;
                }

                const hex_match = tag.match(/^(?<tag>.+)[,;:](?<hex>#[0-9a-f]{6})$/i);
                if (hex_match) {
                    card.tags.add(Tag.match_or_new(hex_match.groups.tag, hex_match.groups.hex));
                } else {
                    card.tags.add(Tag.match_or_new(tag));
                }
            }
        }

        deck?.push(card);

        return card;
    }

    static from_card(card: Card): DeckCard {
        const deck_card = new DeckCard({
            card,
            set: API.SETS.normalise(card.set),
            collector_number: card.collector_number,
            language: Language.match(card.lang) ?? Language.DEFAULT,
            finish: Finish.first_for_card(card) ?? Finish.DEFAULT,
        }).hydrate();

        deck_card.name = deck_card.display_name();

        deck_card.zone = Zone.default_for(deck_card);

        return deck_card.cache();
    }

    static from_json(json: JSONCard, id?: number): DeckCard {
        return new DeckCard({
            id,
            quantity: json.qty ?? 1,
            name: json.name || null,
            set: json.set || null,
            collector_number: json.cn || null,
            language: Language.match(json.lang) ?? Language.DEFAULT,
            finish: Finish.match(json.fin) ?? Finish.DEFAULT,
            condition: Condition.match(json.cond) ?? null,
            zone: Zone.match(json.zone) ?? Zone.DEFAULT,
            tags: new Set(json.tags.map(tag => Tag.match_or_new(tag))),
        });
    }

    cache_keys(game?: Game): string[] {
        const keys = new Set<string>();

        if (this.card) {
            const {set, collector_number, lang} = this.card;
            keys.add(`(${set}:${collector_number}:${lang})`);

            const names = Object.keys(this.name_map({
                token_name: this.is_printed_type('Token')
                    ? this.has_unique_name() ? null : true
                    : false,
            }));

            if (!this.is_type('Token') && !(this.set && this.collector_number)) names.push(this.raw_name);

            names
                .map(name => normalise(name))
                .forEach(name => {
                    if (name) ['', ...this.card.games].forEach(game => {
                        ['', set].forEach(set => {
                            keys.add(`${name} (${game}:${set}:${lang})`);
                        });
                    });
                });
        } else {
            if (this.set && this.collector_number) {
                keys.add(`(${this.set}:${this.collector_number}:${this.language})`);
            } else if (this.name) {
                const name = normalise(this.raw_name);
                if (name) {
                    keys.add(`${name} (${game ?? ''}:${this.set ?? ''}:${this.language})`);
                }
            }
        }

        return [...keys];
    }

    can_bulk_load(): boolean {
        return [
            !this.card,
            this.identifier(),
            !/^y\d\d$/i.test(this.set),
            !/\btoken\b|[\dx*+-]+\/[\dx*+-]+/i.test(this.name),
        ].every(Boolean);
    }

    identifier(): Identifier {
        const {set, collector_number} = this;

        if (set && collector_number) {
            return {set, collector_number};
        }

        if (this.name) {
            const name = this.name.split(/\s+\/+\s+/g)[0];
            return set
                ? {name, set}
                : {name};
        }

        return null;
    }

    load_from_cache(game?: Game): void {
        if (!this.card) {
            this.card = DeckCard.CACHE.get_any(this.cache_keys(game));
            this.hydrate();
        }
    }

    async load(game?: Game, keep_display: boolean = false): Promise<this> {
        this.load_from_cache(game);

        const {name, set, collector_number, language} = this;
        let card: Card = this.card;

        const is_alchemy_set = /^y\d\d$/i.test(set);

        if (set && collector_number && !is_alchemy_set) {
            if (!language.is_default()) {
                card ??= await API.card(set, collector_number, language.code());
            }
            card ??= await API.card(set, collector_number);
        }

        if (name) {
            if (this.has_token_name()) {
                card ??= await this.load_token();
            }

            if (!/[A-Z]/i.test(name)) {
                let query = `name:'${name}' include:extras`;
                if (!language.is_default()) query += ` lang:${language}`;
                card ??= await API.first_card(query);
            }

            if (is_alchemy_set) {
                card ??= await API.first_card(`name:'${name}' settype:alchemy`);
            } else if (set) {
                card ??= await API.card_named(name, set);
            }

            card ??= await API.card_named(name);
        }

        if (card && card.lang !== language.code() && !language.is_default()) {
            let query = new Face(card)
                .oracle_ids()
                .map(id => `oracle_id:${id}`)
                .join(' ');
            query += ` lang:${language}`;
            if (set && !is_alchemy_set) query += ` set:${set}`;
            card = await API.first_card(query) ?? card;
        }

        if (card
            && game
            && !card.games.includes(game.code())
        ) {
            let query = `oracle_id:${card.oracle_id} game:${game}`;
            if (set) query += ` set:${set}`;
            if (!language.is_default()) query += ` lang:${language}`;
            card = await API.first_card(query) ?? card;
        }

        if (Object.entries({name, set, collector_number, language})
            .some(([key, field]) => this[key] !== field)
        ) {
            return;
        }

        return this.hydrate(card, undefined, keep_display).cache();
    }

    async load_token(): Promise<Card> {
        await Catalog.load();

        const query = this.token_query();
        if (!query) return null;

        if (this.set) {
            query.terms.push(new SetTerm([this.set]));
        }

        if (this.language.include_in_search) {
            query.terms.push(new LanguageTerm(this.language));
        }

        let cards = await API.card_search(query.to_string());

        if (cards?.total_cards > 0) {
            if (cards.data.length === 1) {
                return cards.data[0];
            }

            let closest_card: Card = null;
            let max_similarity = 0;

            for (const card of cards.data) {
                const deck_card = DeckCard.from_card(card);

                let card_similarity: number = 0;
                Object.entries(deck_card.name_map({token_name: true}))
                    .forEach(([card_name, {face_id}]) => {
                        const target = face_id === null
                            ? this.name
                            : this.name.split(/\s+\/+\s+/g)[0];
                        const similarity = card_name === target
                            ? 1
                            : trigram(
                                normalise(card_name),
                                normalise(target),
                            );
                        if (similarity > card_similarity) {
                            card_similarity = similarity;
                            return card_similarity === 1;
                        }
                    });

                if (card_similarity > max_similarity) {
                    max_similarity = card_similarity;
                    closest_card = card;
                }
            }

            return closest_card;
        }

        return null;
    }

    async reload(game?: Game, keep_display: boolean = false): Promise<this> {
        return this.flush().load(game, keep_display);
    }

    flush(): this {
        this.raw = null;
        this.raw_name = null;
        return super.flush();
    }

    hydrate_printing(card: Card) {
        this.card = this.face = card;
        this.name = this.display_name();
        this.set = card.set;
        this.collector_number = card.collector_number;
        this.language = Language.match(card.lang);
        this.finish = Finish.first_for_card(card) ?? Finish.DEFAULT;
        this.hydrate(card);
    }

    hydrate(card = this.card, face?: Card, keep_display?: boolean): this {
        super.hydrate(card, face);

        if (card) {
            if (this.language.code() !== card.lang && this.language.is_default()) {
                this.language = Language.match(card.lang);
            }

            if (this.name && !keep_display) {
                let max_similarity = 0;

                Object.entries(this.name_map())
                    .forEach(([name, display]) => {
                        const target = display.face_id === null
                            ? this.name
                            : this.name.split(/\s+\/+\s+/g)[0];
                        const similarity = name === target
                            ? 1
                            : trigram(
                                normalise(name),
                                normalise(target),
                            );
                        if (similarity > max_similarity) {
                            max_similarity = similarity;
                            this.display = display;
                            return max_similarity === 1;
                        }
                    });
            }

            this.name ||= this.display_name();
        }

        return this;
    }

    render_hooks() {
        if (this.id) {
            DeckView.render();
        }

        if (this === CardPanel.SELECTED) {
            CardPanel.open(this);
        }
    }

    cache(): this {
        if (this.card) {
            DeckCard.CACHE.put_each(this.cache_keys(), this.card);
        }

        return this;
    }

    invalid_set(): boolean {
        if (!this.set || !this.card) return false;
        return API.SETS.normalise(this.set) !== this.card.set;
    }

    invalid_collector_number(): boolean {
        if (!this.collector_number || !this.card) return false;
        return this.collector_number !== this.card.collector_number;
    }

    invalid_language(): boolean {
        if (!this.card) return false;
        return this.language.code() !== this.card.lang;
    }

    set_code(): string {
        return API.SETS.normalise(this.set ?? this.card?.set);
    }

    front_face(): Face {
        return this.has_main_face()
            && this.faces()[0]
            || this;
    }

    back_face(): Face {
        return this.faces()[1];
    }

    display_face(): Face {
        return this.display.face_id !== null
            && this.faces()[this.display.face_id]
            || this;
    }

    matches(card: DeckCard) {
        if (card === this) {
            return true;
        }

        for (const field of [
            'name',
            'set',
            'collector_number',
            'language',
            'zone',
        ] as (keyof DeckCard)[]) {
            if (this[field] !== card[field]) {
                return false;
            }
        }

        return true;
    }

    in_zone(zone: Zone): boolean;
    in_zone(...zones: Zone[]): boolean;
    in_zone(...zones: Zone[]): boolean {
        return zones.length === 0 || zones.includes(this.zone);
    }

    token_name(config: DisplayConfig = this.display): string {
        return super.token_name(config) ?? this.name;
    }

    card_name(config: Partial<FaceConfig> = this.display): string {
        return super.card_name(config) ?? this.name;
    }

    all_names(config: Partial<FaceConfig> = this.display): string[] {
        return this.card_name(config)?.split(/\s+\/+\s+/g) ?? [];
    }

    unique_names(config: Partial<FaceConfig> = this.display): string[] {
        return [...new Set(this.card_name(config)?.split(/\s+\/+\s+/g) ?? [])];
    }

    name_map(restrict: Partial<DisplayConfig> = {}): Record<string, DisplayConfig> {
        const {
            name_key = null,
            token_name = this.is_printed_type('Token') ? null : false,
            ligatures = null,
        } = restrict;

        const name_keys: NameKey[] = name_key
            ? [name_key]
            : [
                'name',
                'printed_name',
                'flavor_name',
            ];

        const token_names = is_nullish(token_name)
            ? [false, true]
            : [token_name];

        const ligatures_values = is_nullish(ligatures)
            ? [false, true]
            : [ligatures];

        const names: Record<string, DisplayConfig> = {};

        name_keys.forEach(name_key => {
            token_names.forEach(token_name => {
                ligatures_values.forEach(ligatures => {
                    const face_config = {
                        name_key,
                        token_name,
                        ligatures,
                    };

                    const name = this.card_name(face_config);
                    if (name) names[name] ??= {
                        ...face_config,
                        face_id: null,
                    };

                    this.all_names(face_config).forEach((name, id) => {
                        if (!name || this.is_layout('prepare') && id > 0) return;
                        names[name] ??= {
                            ...face_config,
                            face_id: id,
                        };
                    });
                })
            });
        });

        return names;
    }

    display_name(): string {
        return this.display_face().card_name(this.display) || this.name;
    }

    is_basic_land(): boolean {
        return super.is_basic_land() ?? (this.name && DeckCard.BASIC_LAND_REGEXP.test(this.name));
    }

    can_command(format: Format): boolean {
        return (format.has_commander && this.can_be_commander())
            || (format.has_brawler && this.can_be_brawler())
            || (format.has_oathbreaker && this.can_be_oathbreaker());
    }

    can_be_commander(): boolean {
        const card = this.front_face();
        return Boolean(card.is_type('Legendary') && card.power() && card.toughness())
            || /~ can be your commander\./.test(this.oracle());
    }

    can_be_brawler(): boolean {
        return this.can_be_commander()
            || this.can_be_oathbreaker();
    }

    can_be_oathbreaker(): boolean {
        return this.is_type('Legendary', 'Planeswalker');
    }

    can_be_signature_spell(oathbreaker: DeckCard): boolean {
        return (this.is_type('Instant') || this.is_type('Sorcery'))
            && this.color_identity().within(oathbreaker.color_identity());
    }

    copy_limit(format?: Format): number {
        if (this.card) {
            if (this.legality(format) === 'restricted') {
                return 1;
            }

            if (this.is_basic_land()) {
                return Infinity;
            }

            const limit_match = this.front_face().oracle().match(/A deck can have (?<any>(any number of)|(up to|only) (?<limit>[0-9a-z ]+)) cards? named ~\./);
            if (limit_match) {
                const {any, limit} = limit_match.groups;
                return any
                    ? Infinity
                    : Number.parseInt(limit) || words_to_number(limit);
            }
        }

        return format?.copy_limit ?? Infinity;
    }

    allows_second_commander(second: DeckCard, format: Format): boolean {
        if (this.card) {
            if (!this.can_command(format)) return false;

            if (format.has_signature_spell && second.can_be_signature_spell(this)) return true;

            if (this.has_keyword('Partner')
                && second.has_keyword('Partner')
            ) {
                const [ability_1, ability_2] = [this, second]
                    .map(card => card.oracle().match(/Partner(—([^(]+))?(?= \(|$)/));

                if (ability_1 && ability_2 && ability_1[0] === ability_2[0]) {
                    return true;
                }
            }

            if (this.has_keyword('Partner with')) {
                const name_match = this.oracle()
                    .match(/Partner with (?<name>[^(]+) (\(|$)/);
                const {name} = name_match.groups;

                if (name === second.card_name({name_key: 'name'})) {
                    return true;
                }
            }

            if (this.has_keyword('Doctor\'s companion')
                && second.is_type('Time Lord', 'Doctor')) {
                return true;
            }

            if (this.has_keyword('Choose a background')
                && second.is_type('Legendary', 'Enchantment', 'Background')) {
                return true;
            }

            if (this.has_ability('Legendary partner')
                && !second.is_type('Legendary')
                && second.front_face().power() && second.front_face().toughness()) {
                return true;
            }

            const free_match = this.oracle().match(/You may play ~ and any other legend with (?<id>\w+|\d+) color identity or less as your commanders as though they each had partner\./);
            if (free_match) {
                const {id} = free_match.groups;
                const id_count = words_to_number(id) ?? Number.parseInt(id);
                if (second.is_type('Legendary', 'Creature') && second.color_identity().size <= id_count) {
                    return true;
                }
            }
        }

        return false;
    }

    rulebreaks(): RuleBreak[] {
        const oracle = this.front_face().oracle();
        if (!oracle) return [];

        const breaks: RuleBreak[] = [];

        const additional_color_id_match =
            oracle.match(/If ~ is your commander, choose a color before the game begins. ~ is the chosen color\./) ??
            oracle.match(/If ~ is your commander, the color identity of (?<type_1>[\w\s]+) cards in your deck can include one color of your choice not in your commander's color identity, and your deck can have any (?<type_2>[\w\s]+) cards\./);
        if (additional_color_id_match) {
            const {
                type_1,
                type_2,
            } = additional_color_id_match.groups ?? {};

            breaks.push(RuleBreak.additional_color_id(type_1));

            if (type_2) {
                breaks.push(RuleBreak.any_color_id(type_2));
            }
        }

        const any_color_id_match = oracle
            .match(/A deck with this commander can have ((?<type_1>[\w\s]+) cards (with mana value (?<min_mv>\d+) or greater )?of any color identity and )?any (?<type_2>[\w\s]+) cards\./);

        if (any_color_id_match) {
            const {
                type_1,
                type_2,
                min_mv,
            } = any_color_id_match.groups;

            if (type_1) {
                breaks.push(RuleBreak.any_color_id(type_1, min_mv));
            }

            if (type_2) {
                breaks.push(RuleBreak.any_color_id(type_2));
            }
        }

        const no_deck_max_match = oracle
            .match(/A deck with this commander has no maximum deck size\./);
        if (no_deck_max_match) {
            breaks.push(RuleBreak.no_deck_max());
        }

        const reduced_deck_min_match = oracle
            .match(/Your minimum deck size is reduced by (?<reduction>\w+|\d+)\./);
        if (reduced_deck_min_match) {
            const {reduction: reduction_string} = reduced_deck_min_match.groups;
            const reduction = words_to_number(reduction_string) ?? Number.parseInt(reduction_string);
            breaks.push(RuleBreak.reduced_deck_min(reduction));
        }

        return breaks;
    }

    has_token_name(): boolean {
        return /\btoken\b|[\dx*+-]+\/[\dx*+-]+/i.test(this.name);
    }

    token_query(): Intersection {
        if (!this.has_token_name()) {
            return null;
        }

        const query = new Intersection();

        const [qualifiers, abilities] = this.name
            .split(/\s+\/+\s+/)[0]
            .split(/\bwith\b|\bw\/\b/i);

        let has_token_filter = false;

        [
            qualifiers.matchAll(/\S+/g)
                .map(([word]) => word),
            abilities?.matchAll(/"[^"]+"|[^,"&]+/g)
                .flatMap(([word]) => word.includes('"')
                    ? [word]
                    : word.split(/\band\b/g)) ?? [],
        ].forEach((word_set, i) => {
            word_set.forEach(word => {
                word = word.replace(/^\s+|[\s,]+$/gi, '');

                if (/^(.?|an|and|the|with|w\/|named)$/i.test(word)) return;

                if (/^token$/.test(word)) {
                    has_token_filter = true;
                }

                const token_match = word.match(/^(?<power>[\dx*+-]+)\/(?<toughness>[\dx*+-]+)$/i);
                if (token_match) {
                    const {power, toughness} = token_match.groups;
                    query.terms.push(PowerTerm.from_string(power));
                    query.terms.push(ToughnessTerm.from_string(toughness));
                    return;
                }

                if ([
                    Catalog.supertypes,
                    Catalog.card_types,
                ].some(catalog => catalog.has(word.toLowerCase()))) {
                    if (!/^hero$/i.test(word)) {
                        query.terms.push(new TypeTerm(word));
                        return;
                    }
                }

                if ([
                    Catalog.artifact_types,
                    Catalog.battle_types,
                    Catalog.creature_types,
                    Catalog.enchantment_types,
                    Catalog.land_types,
                    Catalog.planeswalker_types,
                ].some(catalog => catalog.has(word.toLowerCase()))) {
                    if (!(/^gold$/i.test(word) && /\bdragon\b/i.test(this.name))) {
                        query.terms.push(new Union([
                            new TypeTerm(word),
                            NameTerm.from_string(word),
                        ]));
                        return;
                    }
                }

                const color = ColorSet.from_name(word);
                if (color) {
                    query.terms.push(new ColorTerm(color, color.size === 0
                        ? '='
                        : '>='));
                    return;
                }

                if (i > 0) {
                    if (!/".+"/.test(word)) {
                        query.terms.push(OracleTerm.from_string(word));
                    }
                    return;
                }

                if (/[a-z]/i.test(word)) {
                    query.terms.push(NameTerm.from_string(word));
                }
            });
        });

        if (!has_token_filter) {
            query.terms.push(new TypeTerm('Token'));
        }

        return query;
    }

    print_query(): Intersection {
        if (!this.name) return null;

        let query = this.card
            ? null
            : this.token_query();

        if (!query) {
            query = new Intersection();

            query.terms.push(new NameTerm(
                this.unique_names({name_key: 'name'}).join(' // '),
                ':',
                false,
                null,
                !is_nullish(this.card),
            ));

            this.display_face().oracle_ids().forEach(id => {
                query.terms.push(new OracleIdTerm(id));
            });
        }

        if (this.language.include_in_search) {
            query.terms.push(new LanguageTerm(this.language));
        }

        query.terms.push(UniqueTerm.prints());
        query.terms.push(IncludeTerm.extras());

        return query;
    }

    to_string(format: string = '1 Name (SET:000?)? *EN*? *F*? *NM*? [Tag]') {
        return format
            .replaceAll(/1[x*×]?\??|\(SET(:000+\??)?\)\??|\*[\w\s]+\*\??|\[[\w\s]+]\??|#[\w\s]+#?\??|\/+\s*back|(name|set|000)\??/gi, block => block
                .replace(/^1([x*×]?)(\?)?$/i, (_, x, opt) =>
                    opt && this.quantity === 1 ? ''
                        : `${this.quantity}${x}`)
                .replace(/^\((SET)(:000(\?)?)?\)(\?)?$/i, (_, set, __, opt_cn, opt) =>
                    opt && !this.set ? ''
                        : `(${preserve_case(this.card?.set ?? this.set, set)}${
                            opt_cn && !this.collector_number ? ''
                                : `:${this.card?.collector_number ?? this.collector_number}`
                        })`)
                .replace(/^([*[#^]([\w\s]+)[*\]#^]?)(\?)?$/i, (full, string: string, input: string, opt: string) => {
                    if (Language.match(input)) {
                        return opt && this.language.is_default() ? ''
                            : string.replace(/[\w\s]+/, preserve_case(input.length > 3 ? this.language.name : this.language.code(), input));
                    } else if (Finish.match(input)) {
                        return opt && this.finish.is_default() ? ''
                            : string.replace(/[\w\s]+/, preserve_case(input.length > 2 ? this.finish.name : this.finish.code(), input));
                    } else if (Condition.match(input)) {
                        return !this.condition ? ''
                            : string.replace(/[\w\s]+/, preserve_case(input.length > 2 ? this.condition.name : this.condition.code(), input));
                    } else if (input.match(/^(zone|zn)$/i)) {
                        return opt && this.zone.is_default() ? ''
                            : string.replace(/[\w\s]+/, preserve_case(input.length >= 4 ? this.zone.name : this.zone.code(), input));
                    } else if (input.match(/tag/i)) {
                        return [...this.tags]
                            .sort()
                            .map(tag => string.replace(/[\w\s]+/, preserve_case(tag.to_string(), input)))
                            .join(' ');
                    } else {
                        return full;
                    }
                })
                .replace(/^(name)\??$/i, (_, name) =>
                    preserve_case(this.display_name(), name))
                .replace(/^(\/+\s+)(back)$/i, (_, slash, back) =>
                    is_nullish(this.display.face_id) ? ''
                        : this.all_names()
                            .filter((_, i) => i !== this.display.face_id)
                            .map(face => slash + preserve_case(face, back))
                            .join(''))
                .replace(/^(set)(\?)?$/i, (_, set, opt) =>
                    opt && !(this.card?.set ?? this.set) ? '' : preserve_case(this.card?.set ?? this.set, set))
            )
            .replaceAll(/\s+/g, ' ')
            .replaceAll(/^\s|\s$/g, '');
    }

    toString() {
        return this.to_string();
    }

    json(): JSONCard {
        return {
            qty: this.quantity,
            name: this.name || null,
            set: this.set || null,
            cn: this.collector_number || null,
            lang: this.language?.code() ?? null,
            fin: this.finish?.code() ?? null,
            cond: this.condition?.code() ?? null,
            zone: this.zone?.code() ?? null,
            tags: [...this.tags].map(tag => tag.name),
        };
    }
}

DeckCard.regenerate_line_regexp();
// DeckCard.patch();
