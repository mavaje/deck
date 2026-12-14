import {Card, CardFace, Color, COLORS, Legality} from "./scryfall/types";
import {Language} from "./designation/language";
import {Catalog} from "./scryfall/catalog";
import {Format} from "./format";
import {ColorSet} from "./color-set";
import {Game} from "./game";
import {ligate, title_case} from "./text";

export type NameKey = 'name' | 'printed_name' | 'flavor_name';

export type FaceConfig = {
    name_key: NameKey;
    token_name: boolean;
    ligatures: boolean;
};

export class Face<T extends Card | CardFace = Card | CardFace> {

    static DEFAULT_CARD_BACK_ID = '0aeebaf5-8c7d-4636-9e82-8c27447861f7';

    constructor(
        public card: Card,
        public face: T = card as T,
    ) {}

    flush(): this {
        this.card = null;
        this.face = null;
        return this;
    }

    hydrate(card: Card, face: T = card as T): this {
        this.card = card;
        this.face = face;
        return this;
    }

    is_card(): this is Face<Card> {
        return this.face?.object === 'card';
    }

    is_face(): this is Face<CardFace> {
        return this.face?.object === 'card_face';
    }

    faces(): Face[] {
        return this.is_card()
            && this.card.card_faces?.map(face => new Face(this.card, face))
            || [this];
    }

    all_faces(): Face[] {
        const faces: Face[] = [this];

        if (this.is_card() && this.card.card_faces) {
            faces.push(...this.card.card_faces.map(face => new Face(this.card, face)));
        }

        return faces;
    }

    oracle_ids(): string[] {
        if (this.is_card()) {
            if (this.card.oracle_id) {
                return [this.card.oracle_id];
            }

            if (this.card.card_faces) {
                return [...new Set<string>(this.card.card_faces
                    .map(({oracle_id}) => oracle_id)
                    .filter(Boolean))];
            }
        } else if (this.face?.oracle_id) {
            return [this.face.oracle_id];
        }

        return [];
    }

    off_battlefield_overrides(): Partial<Card> {
        const match = this.oracle()?.match(/(^|\n)~ is also a (?<type_line>\w+(,? \w+)*)\./i)
            ?? this.oracle()?.match(/(^|\n)As long as ~ isn't on the battlefield, it's a ((?<power>\d+)\/(?<toughness>\d+) )?(?<type_line>\w+( \w+)*) in addition to its other types\./i);
        return match?.groups ?? {};
    }

    legality(format: Format): Legality {
        return this.card?.legalities[format?.code()] ?? null;
    }

    is_legal(format: Format): boolean {
        return !([
            'not_legal',
            'banned',
        ] as Legality[]).includes(this.legality(format));
    }

    is_available(game: Game): boolean {
        return !this.card || this.card.games.includes(game.code());
    }

    is_default_language(): boolean {
        return !this.card || this.card?.lang === Language.DEFAULT.code();
    }

    layout(): string {
        return this.card?.layout ?? 'normal';
    }

    is_double_faced(): boolean {
        switch (this.layout()) {
            case 'transform':
            case 'modal_dfc':
            case 'double_faced_token':
            case 'reversible_card':
            case 'art_series':
                return true;
            default:
                return false;
        }
    }

    is_layout(layout: string): boolean;
    is_layout(...layouts: string[]): boolean;
    is_layout(...layouts: string[]): boolean {
        return layouts.some(layout => this.card?.layout === layout);
    }

    colors(): ColorSet {
        const colors = {
            // 4/4 Gold Dragon Creature Token with Flying
            'eaf318f0-2cad-437c-8162-78462ecbc235': ColorSet.colors.gold,
            // 2/2 Pink Teddy Bear Creature Token
            '3c73c9f4-4b1f-4a8d-ad15-6a7730290cb1': ColorSet.colors.pink,
            // 5/5 Pink Giant Teddy Bear Creature Token
            'd82528ac-88f7-4c38-9b1c-c33e6faea532': ColorSet.colors.pink,
        }[this.face?.oracle_id];
        if (colors) return colors;

        if (this.face?.colors) {
            return ColorSet.from(this.face.colors);
        }

        if (this.is_card() && !this.has_main_face() && this.card.card_faces) {
            let colors = ColorSet.colors.c;

            this.faces().forEach(face => {
                colors = colors.plus(face.colors());
            });

            return colors;
        }

        return this.infer_colors();
    }

    color_identity(): ColorSet {
        return this.card
            ? ColorSet.from(this.card.color_identity)
            : null;
    }

    colors_produced(): ColorSet {
        return this.card
            ? ColorSet.from(this.card.produced_mana as Color[])
            : null;
    }

    infer_colors(): ColorSet {
        let colors = ColorSet.colors.c;

        if (this.face?.mana_cost) {
            COLORS.forEach(color => {
                if (this.face.mana_cost.includes(color)) {
                    colors = colors.plus(color);
                }
            });
        }

        return colors;
    }

    printed_type_line(): string {
        let type_line = this.face?.type_line;

        if (this.is_card() && this.card.card_faces) {
            type_line ??= this.faces().map(face => face.printed_type_line()).join(' // ');
        }

        return type_line;
    }

    modified_type_line(): string {
        let type_line = this.printed_type_line();

        if (!type_line.includes(' // ')) {
            const types = this.off_battlefield_overrides()?.type_line?.split(/, | and |, and /gi) ?? [];
            types.forEach(type => {
                if (Catalog.supertypes.has(type) || Catalog.card_types.has(type)) {
                    type_line = `${type} ${type_line}`;
                } else {
                    type_line = `${type_line} ${type}`;
                }
            });
        }

        return type_line;
    }

    card_types(): string[] {
        return Catalog.card_types.filter(type => this.is_card_type(type));
    }

    is_supertype(supertype: string): boolean {
        if (!this.card) return null;

        return new RegExp(`^[a-z ]*\\b${supertype}\\b`, 'i').test(this.modified_type_line());
    }

    is_card_type(card_type: string): boolean {
        if (!this.card) return null;

        return new RegExp(`^[a-z ]*\\b${card_type}\\b`, 'i').test(this.modified_type_line())
        || {
            creature: /\b(Summon|Eaturecray)\b/i,
            phenomenon: /\bPhenome-nom\b/i,
            planeswalker: /\bUniversewalker\b/i,
        }[card_type.toLowerCase()]?.test(this.modified_type_line());
    }

    is_any_card_type(...card_types: string[]): boolean {
        if (!this.card) return null;
        return card_types.some(type => this.is_card_type(type));
    }

    is_all_types(card_type: string): boolean {
        return this.is_card_type(card_type) && ({
            creature: /(^|\n)Changeling\b/i,
            land: /(^|\n)Rangeling\b/i,
        }[card_type.toLowerCase()]?.test(this.oracle()) ?? false);
    }

    is_printed_type(type: string): boolean;
    is_printed_type(...types: string[]): boolean;
    is_printed_type(...types: string[]): boolean {
        if (!this.card) return null;

        return types.every(type =>
            new RegExp(`\\b${type}\\b`, 'i').test(this.printed_type_line())
        );
    }

    is_specified_type(type: string): boolean;
    is_specified_type(...types: string[]): boolean;
    is_specified_type(...types: string[]): boolean {
        if (!this.card) return null;

        return types.every(type =>
            this.is_card_type(type)
            || new RegExp(`\\b${type}\\b`, 'i').test(this.modified_type_line())
            || {
                boar: /\bIgpay\b/i,
            }[type.toLowerCase()]?.test(this.modified_type_line())
        );
    }

    is_type(type: string): boolean;
    is_type(...types: string[]): boolean;
    is_type(...types: string[]): boolean {
        if (!this.card) return null;

        return this.is_specified_type(...types)
            || types.every(type =>
                Catalog.card_types.any(card_type => this.is_all_types(card_type)
                    && Catalog.subtypes[card_type]?.has(type)
            )
        );
    }

    is_any_type(types: string[]): boolean;
    is_any_type(type_groups: string[][]): boolean;
    is_any_type(type_groups: (string | string[])[]): boolean {
        if (!this.card) return null;
        return type_groups.some(types => this.is_type(...Array.isArray(types) ? types : [types]));
    }

    is_basic_land(): boolean {
        return this.is_type('Basic', 'Land');
    }

    is_permanent(): boolean {
        return this.is_any_type([
            'Artifact',
            'Battle',
            'Creature',
            'Enchantment',
            'Land',
            'Planeswalker',
        ]);
    }

    has_main_face(): boolean {
        if (!this.card) return true;
        if (!this.card.type_line) return false;
        if (!this.card.type_line.includes('Token')) return !this.is_layout('split');
        return false;
    }

    mana_symbols(): string[] {
        if (!this.face) return [];
        return [...this.face.mana_cost?.matchAll(/\{(?<symbol>[^}]+)}/g) ?? []]
            .map(match => match.groups.symbol);
    }

    all_mana_symbols(): string[] {
        if (!this.face) return [];
        return [...(this.face.mana_cost + this.face.oracle_text)?.matchAll(/\{(?<symbol>[^}]+)}/g) ?? []]
            .map(match => match.groups.symbol);
    }

    infer_mana_value(): number {
        let mana_value = null;

        this.mana_symbols().forEach(symbol => {
            mana_value ??= 0;
            mana_value += Number.isNaN(Number.parseFloat(symbol))
                ? {
                    '½': 0.5,
                    'HW': 0.5,
                    'HU': 0.5,
                    'HB': 0.5,
                    'HR': 0.5,
                    'HG': 0.5,
                    '∞': Infinity,
                }[symbol] ?? 1
                : Number.parseFloat(symbol);
        });

        return mana_value;
    }

    mana_value(): number {
        const mv = this.face?.cmc ?? this.infer_mana_value();

        if (mv !== 0) return mv;

        if (this.is_any_card_type(
            'Boss',
            'Conspiracy',
            'Dungeon',
            'Emblem',
            'Event',
            'Hero',
            'Phenomenon',
            'Plane',
            'Scheme',
            'Stickers',
            'Token',
            'Vanguard',
            'Card',
        ) || this.is_any_type([
            ['Artifact', 'Attraction'],
            ['Artifact', 'Contraption'],
        ])) {
            return null;
        } else {
            return mv;
        }
    }

    power(): string {
        return this.face?.power ?? this.off_battlefield_overrides()?.power;
    }

    toughness(): string {
        return this.face?.toughness ?? this.off_battlefield_overrides()?.toughness;
    }

    loyalty(): string {
        return this.face?.loyalty;
    }

    defense(): string {
        return this.face?.defense;
    }

    oracle(raw: boolean = false): string {
        const oracle = this.is_card() && !this.has_main_face()
            ? (this.card.card_faces?.map(face => face.oracle_text).join('\n') ?? this.card.oracle_text)
            : this.face?.oracle_text;
        if (raw) {
            return oracle;
        } else {
            const name = this.card_name({name_key: 'name'});
            return oracle
                ?.replaceAll(name, '~')
                .replaceAll(name.split(',')[0], '~');
        }
    }

    has_ability(ability: string | RegExp): boolean {
        if (!(ability instanceof RegExp)) ability = new RegExp(`(^|\\n)${ability}(—| [\d{(]|$)`, 'i');
        return ability.test(this.oracle());
    }

    has_activate_ability(): boolean {
        if (!this.card) return false;

        if (this.oracle().match(/(^|\n)[^"]+("[^"]+"[^"]*)*:/)) {
            return true;
        }

        if (this.is_any_type([
            'Plains',
            'Island',
            'Swamp',
            'Mountain',
            'Forest',
        ])) {
            return true;
        }

        const activated_ability_words = {
            'Augment': true,
            'Aura Swap': true,
            'Commander ninjutsu': true,
            'Craft': true,
            'Crew': true,
            'Cycling': true,
            'Embalm': true,
            'Encore': true,
            'Equip': true,
            'Equipment Swap': true,
            'Eternalize': true,
            'Fortify': true,
            'Host': true,
            'Level Up': true,
            'Ninjutsu': true,
            'Outlast': true,
            'Reconfigure': true,
            'Reinforce': true,
            'Saddle': true,
            'Scavenge': true,
            'Shackle': true,
            'Specialize': true,
            'Station': true,
            'Transfigure': true,
            'Transmute': true,
            'Unearth': true,
        };

        if (this.card.keywords.some(kw => activated_ability_words[kw])) {
            return true;
        }

        return Object.entries(activated_ability_words)
            .filter(([_, activated]) => activated)
            .some(([kw]) => this.has_ability(kw));
    }

    has_keyword(keyword: string): boolean {
        return this.card?.keywords.includes(keyword);
    }

    image_urls(): string[] {
        const image_uris = this.face?.image_uris ?? this.card?.image_uris;

        if (image_uris) {
            return [
                image_uris.grid,
                image_uris.thumb,
            ].filter(Boolean);
        }

        return [];
    }

    back_id(): string {
        return this.card?.card_back_id;
    }

    has_alternative_back(): boolean {
        return this.back_id() !== Face.DEFAULT_CARD_BACK_ID;
    }

    back_image_url(): string {
        const id = this.back_id();
        if (!id) return null;
        return `https://backs.scryfall.io/large/${id[0]}/${id[1]}/${id}.jpg`;
    }

    has_unique_name(): boolean {
        return !this.is_type('Token')
            || !this.is_printed_type(this.card_name({name_key: 'name'}));
    }

    token_name(config: Partial<FaceConfig> = {name_key: 'name'}): string {
        if (!this.card) return null;

        return this.faces()
            .map(face => {
                const parts: string[] = [];

                const name = face.card_name({name_key: 'name'})
                    .replace(/ Token$/, '');

                const [types, subtypes] = face.face.type_line.split(/ — /g);
                const supertypes = [];
                const card_types = [];
                types.split(' ').forEach(type => {
                    if (Catalog.supertypes.has(type)) {
                        supertypes.push(type);
                    } else {
                        card_types.push(type);
                    }
                });

                if (supertypes.includes('Legendary')) parts.push('Legendary');

                if (face.power() && face.toughness()) {
                    parts.push(`${face.power()}/${face.toughness()}`);
                }

                const colors = face.colors();
                if (colors.size > 0 || !face.is_type('Land')) {
                    parts.push(colors.name().replace(' & ', colors.size > 2 ? ', and ' : ' and '));
                }

                supertypes.forEach(supertype => {
                    if (![
                        'Legendary',
                        'Token',
                    ].includes(supertype)) parts.push(supertype);
                });

                parts.push(subtypes);
                parts.push(...card_types);

                if (supertypes.includes('Token')) parts.push('Token');

                const abilities: string[] = [];
                const keyword_abilities = face.card.keywords.filter(kw => Catalog.keyword_abilities.has(kw));
                const keyword_ability_regexp = new RegExp(`^(${keyword_abilities.join('|')})\\b`, 'i');
                face.oracle(true)?.split('\n').forEach(ability => {
                    ability = ability.replace(/\s*\(.+\)$/, '');

                    if (ability.match(new RegExp(`^(This [a-z]+|${name}) is all colors\.$`))) return;

                    if (ability.match(new RegExp(`^(This [a-z]+|${name}) is legendary\.$`))) {
                        if (!parts.includes('Legendary')) parts.splice(0, 0, 'Legendary');
                        return;
                    }

                    const keywords = ability.split(', ');
                    let is_keyword_line = keyword_abilities.length > 0 && keywords.every(keyword => keyword_ability_regexp.test(keyword));
                    if (is_keyword_line) {
                        abilities.push(...keywords.map(title_case));
                    } else if (ability) {
                        abilities.push(`"${ability}"`);
                    }
                });

                if (abilities.length > 0) {
                    let ability_string = 'with ';

                    abilities.forEach((ability, i) => {
                        if (i > 0) {
                            ability_string += i < abilities.length - 1
                                ? ', '
                                : abilities.length > 2 ? ', and ' : ' and ';
                        }
                        ability_string += ability;
                    });

                    parts.push(ability_string);
                }

                let qualified_name = parts.filter(Boolean).join(' ');
                if (config.ligatures) qualified_name = ligate(qualified_name);

                const subtype_name = face.card_name({...config, token_name: false, ligatures: false})
                    .replace(/ Token$/, '');
                if (subtype_name === subtypes) {
                    return qualified_name;
                } else {
                    const token_name = face.card_name({...config, token_name: false})
                        .replace(/ Token$/, '');
                    const article = /^([aeiou8∞]|18\D)/i.test(qualified_name) ? 'an' : 'a';
                    return `${token_name}, ${article} ${qualified_name}`;
                }
            })
            .join(' // ');
    }

    card_name(config: Partial<FaceConfig> = {name_key: 'name'}): string {
        if (config.token_name) {
            return this.token_name(config);
        }

        const keys: NameKey[] = [];

        if ([
            'flavor_name',
            'printed_name',
        ].includes(config.name_key)) keys.push(config.name_key);

        keys.push('name');

        for (const name_key of keys) {
            if (this.face?.[name_key]) {
                const name = this.face[name_key];
                if (!name.includes(' // ') || this.is_card()) {
                    return config.ligatures ? ligate(name) : name;
                }
            } else if (this.is_card() && this.card.card_faces) {
                const names = this.faces()
                    .map(face => face.card_name({
                        ...config,
                        name_key,
                    }))
                    .filter(Boolean);
                if (names.length === this.card.card_faces.length) {
                    const name = names.join(' // ');
                    if (!name.includes(' // ') || this.is_card()) {
                        return config.ligatures ? ligate(name) : name;
                    }
                }
            }
        }
    }

    artist(): string {
        return this.face?.artist ?? this.card?.artist;
    }
}
