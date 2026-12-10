import {HTML} from "../xml";
import {API} from "../../scryfall/api";
import {DeckCard} from "../../deck-card";
import {CardView} from "../card-view";
import {count_plural} from "../../text";
import {Panel} from "../panel";
import {Deck} from "../../deck";
import {DeckAddCard} from "../../history/deck-add-card";
import {SearchParser} from "../../search/search-parser";
import {DeckView} from "../deck/deck-view";
import {Intersection} from "../../search/search-term/intersection";
import {FormatTerm} from "../../search/search-term/format-term";
import {GameTerm} from "../../search/search-term/game-term";
import {ColorIdentityTerm} from "../../search/search-term/color-identity-term";
import {SearchQuery} from "../../search/search-term/search-query";

export class Search extends Panel {
    static id: string = 'search-results';

    static HISTORY = new Set<string>();
    static HISTORY_INDEX: number = 0;
    static CURRENT_VALUE: string = '';

    static RUNNING_QUERY: string = null;

    static CURRENT_QUERY: SearchQuery = null;

    static initialise() {
        HTML.button({
            id: 'search-collapse',
            onclick: () => this.toggle(),
        });

        HTML.form({
            id: 'search-form',
            onsubmit: (_, event) => {
                event.preventDefault();
                this.run(HTML.input({id: 'search-query'}).value);
            },
        });

        HTML.button({
            id: 'search-reset',
            onclick: () => this.reset(),
        });

        HTML.button({
            id: 'search-clear',
            onclick: () => this.clear(),
        });

        HTML.input({
            id: 'search-results',
            onwheel: (input, event) => {
                if (event.deltaX === 0) {
                    input.scrollLeft += event.deltaY;
                    event.preventDefault();
                }
            },
        });
    }

    static reset() {
        HTML.input({id: 'search-query', value: this.default_query() + ' '});
        this.update_current_query(null);
    }

    static clear() {
        HTML.input({id: 'search-query', value: ''});
        this.update_current_query(null);
    }

    static open() {
        HTML.button({id: 'search-collapse'}, '-');
        super.open();
    }

    static close() {
        HTML.button({id: 'search-collapse'}, '+');
        super.close();
    }

    static default_query(): string {
        const query = new Intersection();

        if (Deck.CURRENT.format) {
            query.terms.push(new FormatTerm(Deck.CURRENT.format));
        }

        if (Deck.CURRENT.game) {
            query.terms.push(new GameTerm(Deck.CURRENT.game));
        }

        const color_id = Deck.CURRENT.color_identity();
        if (color_id) {
            query.terms.push(new ColorIdentityTerm(color_id));
        }

        return query.to_string();
    }

    static async run(string_or_query: string | SearchQuery): Promise<void> {
        let query: SearchQuery;
        let string: string;

        if (string_or_query instanceof SearchQuery) {
            query = string_or_query;
            string = query.to_string();
        } else {
            string = string_or_query
                .replaceAll(/^\s+|\s+$/g, '')
                .replaceAll(/\s+/g, ' ');
            query = SearchParser.parse(string);
        }

        HTML.input({id: 'search-query', value: string});
        if (!string) {
            this.clear();
            return;
        }

        this.HISTORY.delete(string);
        this.HISTORY.add(string);
        this.HISTORY_INDEX = 1;
        HTML.input({
            id: 'search-query',
            oninput: input => {
                this.HISTORY_INDEX = 0;
                this.CURRENT_VALUE = input.value;
            },
            onkeydown: (input, event) => {
                switch (event.key) {
                    case 'ArrowUp':
                        if (this.HISTORY_INDEX < this.HISTORY.size) {
                            this.HISTORY_INDEX++;
                            input.value = [...this.HISTORY][this.HISTORY.size - this.HISTORY_INDEX];
                        }
                        event.preventDefault();
                        return;
                    case 'ArrowDown':
                        if (this.HISTORY_INDEX > 0) {
                            this.HISTORY_INDEX--;
                            input.value = [...this.HISTORY][this.HISTORY.size - this.HISTORY_INDEX]
                                ?? this.CURRENT_VALUE;
                        }
                        event.preventDefault();
                        return;
                }
            },
        });

        this.open();
        this.element().scrollTo({left: 0, behavior: 'smooth'});

        HTML.div({id: 'search-status'}, 'Searching...');
        HTML.div({id: 'search-results', class: 'searching'}, HTML.div(
            {class: 'groups'},
            [...Array(Math.max(Math.ceil(window.innerWidth / 208), 3))]
                .map((_, i) =>
                    HTML.div({
                        id: `search-stack-${i}`,
                        class: 'stack',
                        style: {'animation_delay': `${i * 0.2}s`},
                    }, [])
                ),
        ));

        this.update_current_query(query);

        Search.RUNNING_QUERY = string;
        const card_list = await API.card_search(string);
        if (Search.RUNNING_QUERY !== string) return;

        if (card_list) {
            HTML.div({id: 'search-status'}, `Found ${count_plural(card_list.total_cards, 'card')}`);
            HTML.div({id: 'search-results', class: []}, HTML.div(
                {class: 'groups'},
                card_list.data
                    .map(card => DeckCard.from_card(card))
                    .map((card, i) => HTML.div(
                        {id: `search-stack-${i}`, class: 'stack'},
                        CardView.render(card, `search-result-${i}`, {
                            location: 'search',
                            on_click: () => DeckAddCard.do(
                                DeckCard.from_card(card.card),
                                null,
                                (new_card, existing_card) =>
                                    existing_card.card?.id === new_card.card?.id,
                            ),
                            can_drag: true,
                        }),
                    )),
            ));
        } else {
            this.close();
            HTML.div({id: 'search-status'}, 'No cards found');
            HTML.div({id: 'search-results', class: []}, []);
        }
    }

    private static update_current_query(query: SearchQuery) {
        this.CURRENT_QUERY = query?.can_filter() ? query : null;
        Deck.CURRENT.forEach(card => {
            DeckView.toggle_card_class(
                card,
                'search-match',
                this.CURRENT_QUERY?.filter(card) ?? false,
            );
        });
    }
}
