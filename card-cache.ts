import {Cache} from "./scryfall/cache";
import {Card} from "./scryfall/types";
import {Language} from "./designation/language";
import {API} from "./scryfall/api";
import {Game} from "./game";
import {Query} from "./search/query";
import {DeckCard} from "./deck-card";
import {normalise, trigram} from "./text";

export class CardCache {

    private static CARD_KEY_CACHE = new Cache<string>();
    private static CARD_ID_CACHE = new Cache<Card>();

    private static store(key: string, card: Card): void {
        if (card) {
            const id = card.id;
            this.CARD_KEY_CACHE.put(key, id);
            this.CARD_ID_CACHE.put(id, card);
        } else {
            this.CARD_KEY_CACHE.put(key, null);
        }
    }

    private static find(key: string): Card {
        const id = this.CARD_KEY_CACHE.get(key);
        return id && this.CARD_ID_CACHE.get(id);
    }

    private static async remember(
        key: string,
        get: () => Promise<Card>,
        other_keys?: (card: Card) => string[],
    ) {
        if (key && this.CARD_KEY_CACHE.has(key)) {
            const id = this.CARD_KEY_CACHE.get(key);
            return this.CARD_ID_CACHE.get(id);
        } else {
            const card = await get();

            if (key) this.store(key, card);

            if (other_keys && card) {
                other_keys(card).forEach(key => {
                    this.store(key, card);
                });
            }

            return this.store_card(card);
        }
    }

    static store_card(card: Card): Card {
        if (!card) return null;

        const {set, collector_number, lang} = card;

        const language = Language.match(lang);
        if (language && !language.include_in_search) {
            this.store(`(${set}:${collector_number}:)`, card);
        } else {
            this.store(`(${set}:${collector_number}:${lang})`, card);
        }

        return card;
    }

    static store_cards(cards: Card[]): void {
        cards.forEach(card => this.store_card(card));
    }

    static find_by_set_number(
        set: string,
        collector_number: string,
        language?: Language,
    ): Card {
        language = language?.include_in_search ? language : null;
        return this.find(`(${API.SETS.normalise(set)}:${collector_number}:${language ?? ''})`);
    }

    static async remember_by_set_number(
        set: string,
        collector_number: string,
        language?: Language,
    ): Promise<Card> {
        language = language?.include_in_search ? language : null;
        return this.remember(
            `(${API.SETS.normalise(set)}:${collector_number}:${language ?? ''})`,
            () => API.card(set, collector_number, language),
        );
    }

    static find_by_name_search(
        name: string,
        game?: Game,
        set?: string,
        language?: Language,
    ): Card {
        set = API.SETS.normalise(set);
        language = language?.include_in_search ? language : null;
        return this.find(`${name} (${game ?? ''}:${set ?? ''}:${language ?? ''})`);
    }

    static async remember_by_name_search(
        name: string,
        game?: Game,
        set?: string,
        language?: Language,
    ): Promise<Card> {
        set = API.SETS.normalise(set);
        language = language?.include_in_search ? language : null;
        return this.remember(
            `${name} (${game ?? ''}:${set ?? ''}:${language ?? ''})`,
            async () => {
                const query = new Query()
                    .name(name)
                    .game(game)
                    .include('extras');

                if (API.SETS.is_alchemy(set)) {
                    query.set_type('alchemy');
                } else {
                    query.set(set);
                }

                if (language) {
                    query.language(language);
                } else {
                    query.any_language();
                }

                const cards = await API.card_search(query.to_string());

                let best_match: Card = null;

                if (cards) {
                    let max_similarity = 0;
                    cards.data.map(card => DeckCard.from_card(card))
                        .forEach(card => Object.keys(card.name_map())
                            .forEach(n => {
                                const similarity = trigram(
                                    normalise(n),
                                    normalise(name),
                                );
                                if (similarity > max_similarity) {
                                    best_match = card.card;
                                    max_similarity = similarity;
                                }
                            })
                        );
                }

                return best_match;
            },
            card => [game, ...card.games].flatMap(game =>
                [set, card.set].flatMap(set =>
                    [language, card.lang].flatMap(language =>
                        [`${name} (${game ?? ''}:${set ?? ''}:${language ?? ''})`]
                    ))),
        );
    }

    static find_by_name(
        name: string,
        set?: string,
    ): Card {
        set = API.SETS.normalise(set);
        return this.find(`${name} (:${set ?? ''}:)`);
    }

    static async remember_by_name(
        name: string,
        set?: string,
    ): Promise<Card> {
        set = API.SETS.normalise(set);
        return this.remember(
            `${name} (:${set ?? ''}:)`,
            () => API.card_named(name, set),
            card => [null, ...card.games].flatMap(game =>
                [set, card.set].flatMap(set =>
                    [null, card.lang].flatMap(language =>
                        [`${name} (${game ?? ''}:${set ?? ''}:${language ?? ''})`]
                    ))),
        );
    }

    static async remember_by_oracle_ids(
        oracle_ids: string[],
        game?: Game,
        set?: string,
        language?: Language,
    ): Promise<Card> {
        set = API.SETS.normalise(set);
        language = language?.include_in_search ? language : null;
        return this.remember(
            null,
            () => {
                const query = new Query()
                    .game(game)
                    .set(set)
                    .language(language);

                oracle_ids.forEach(id => {
                    query.oracle_id(id);
                });

                return API.first_card(query.to_string());
            }
        );
    }

    static dump() {
        this.CARD_KEY_CACHE.dump();
        this.CARD_ID_CACHE.dump();
    }
}
