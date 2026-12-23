import {fade_out_class, HTML} from "../xml";
import {DeckCard} from "../../deck-card";
import {Language} from "../../designation/language";
import {is_nullish} from "../../value";
import {API} from "../../scryfall/api";
import {Zone} from "../../designation/zone";
import {Finish} from "../../designation/finish";
import {Condition} from "../../designation/condition";
import {CardView} from "../card-view";
import {DeckPanel} from "./deck-panel";
import {Panel} from "../panel";
import {Search} from "../search/search";
import {DeckView} from "./deck-view";
import {Dropdown} from "../dropdown";
import {CardEditName} from "../../history/card-edit-name";
import {DeckDeleteCard} from "../../history/deck-delete-card";
import {CardEditFields} from "../../history/card-edit-fields";
import {Tag} from "../../designation/tag";
import {CardEditTags} from "../../history/card-edit-tags";
import {l10n_value_attributes} from "../../localisation/localisation";
import {format_collector_number} from "../../text";
import {Query} from "../../search/query";
import {Deck} from "../../deck";

export class CardPanel extends Panel {
    static id: string = 'card-panel';

    static SELECTED: DeckCard = null;

    static {
        document.addEventListener('keydown', event => {
            const card = this.SELECTED;

            if (!card
                || event.target instanceof HTMLInputElement
                || (event.target as HTMLElement).contentEditable === 'true'
            ) {
                return;
            }

            switch (event.key) {
                case 'Backspace':
                case 'Delete':
                    DeckDeleteCard.do(card);
                    break;

                case '-':
                    CardEditFields.do(card, {quantity: card.quantity - 1}).replaceable();
                    break;
                case '+':
                    CardEditFields.do(card, {quantity: card.quantity + 1}).replaceable();
                    break;

                // case 'ArrowUp':
                //     DeckMoveCard.do(card, Deck.CURRENT.indexOf(card) - 1);
                //     event.preventDefault();
                //     break;
                // case 'ArrowDown':
                //     DeckMoveCard.do(card, Deck.CURRENT.indexOf(card) + 1);
                //     event.preventDefault();
                //     break;

                default:
                    console.log(event.key);
            }
        });

        CardPanel.element().addEventListener('scroll', () => Dropdown.close_any());
    }

    static open(card: DeckCard = this.SELECTED): void {
        if (!card) return;

        DeckView.remove_card_class(this.SELECTED, 'select');
        DeckView.add_card_class(card, 'select');
        if (window.innerWidth < 848) {
            DeckPanel.close();
        }
        super.open();

        if (card !== this.SELECTED) {
            this.SELECTED = card;
            CardPanel.element().scrollTo({top: 0, behavior: 'smooth'});
        }

        HTML.div(
            {id: 'card-errors'},
            DeckView.card_errors
                .filter(error => error.cards.includes(card))
                .map(error => HTML.div({
                    id: `card-error.${error.type}`,
                    class: ['alert', 'red', 'fade-in'],
                }, error.message)),
        );

        HTML.div(
            {id: 'card-panel-card-container'},
            CardView.render(card, `card-panel-card`, {location: 'panel'}),
        );

        const onkeydown: (input: HTMLInputElement, event: KeyboardEvent) => void = (input, {key}) => {
            if (key === 'Enter') {
                input.blur();
            }
        };

        HTML.input({
            id: 'quantity-input',
            value: card.quantity,
            onchange: input => {
                let quantity = Number.parseInt(input.value);
                if (is_nullish(quantity)) quantity = 1;
                CardEditFields.do(card, {quantity});
                input.value = `${quantity}`;
            },
            onkeydown,
        });

        HTML.button({
            id: 'quantity-decrement',
            disabled: card.quantity <= 0,
            onclick: () => CardEditFields.do(card, {quantity: card.quantity - 1}).replaceable(),
        });

        HTML.button({
            id: 'quantity-increment',
            disabled: card.quantity >= 99,
            onclick: () => CardEditFields.do(card, {quantity: card.quantity + 1}).replaceable(),
        });

        new Dropdown(
            {
                id: 'name-input',
                value: card.name || '',
                ontextsubmit: input => CardEditName.do(card, input.value || null),
                onoptionfocus: ({label, value}) => CardEditName.do(card, label, value).replaceable(),
                onoptionselect: ({label, value}) => CardEditName.do(card, label, value),
                lang: Language.detect_font(card.name)?.code(),
                splitby: ' // ',
                synconfocus: true,
            },
            Object.entries(card.name_map()).map(([name, face]) => ({
                label: name,
                value: face,
            })),
        );

        HTML.input({
            id: 'set-input',
            class: card.invalid_set() && 'red',
            value: card.set || '',
            onchange: input => {
                const set = API.SETS.normalise(input.value);
                CardEditFields.do(card, {set: set || null});
            },
            onkeydown,
        });

        HTML.input({
            id: 'collector-number-input',
            class: card.invalid_collector_number() && 'red',
            value: card.collector_number ?? '',
            onchange: input => {
                input.value = format_collector_number(input.value);
                CardEditFields.do(card, {collector_number: input.value || null});
            },
            onkeydown,
        });

        HTML.button({
            id: 'print-search',
            disabled: !card.name,
            onclick: () => {
                const query = card.print_query();
                if (query) Search.run(query.game(Deck.CURRENT.game));
            },
        });

        HTML.button({
            id: 'print-clear',
            disabled: !card.set,
            onclick: () => CardEditFields.do(card, {set: null, collector_number: null}),
        });

        HTML.a({
            id: 'scryfall-link',
            disabled: !card.card,
            href: card.card?.scryfall_uri,
            target: '_blank',
        });

        new Dropdown(
            {
                id: 'language-input',
                class: card.invalid_language() && 'red',
                ...l10n_value_attributes(card.language.l10n_key()),
                readonly: true,
                onoptionselect: ({value}) => CardEditFields.do(card, {language: value}),
            },
            Language.all()
                .map(language => ({
                    l10n: language.l10n_key(),
                    value: language,
                    discouraged: false,
                })),
        );

        this.language_search(card)
            .then(languages => {
                if (languages && card === this.SELECTED) {
                    Language.all()
                        .forEach((language, i) => {
                            if (!languages[language.code()]) {
                                HTML.div({id: `language-input-dropdown-option-${i}`})
                                    .classList.add('discouraged');
                            }
                        });
                }
            });

        new Dropdown(
            {
                id: 'finish-input',
                ...l10n_value_attributes(card.finish.l10n_key()),
                readonly: true,
                onoptionfocus: ({value}) => CardEditFields.do(card, {finish: value}).replaceable(),
                onoptionselect: ({value}) => CardEditFields.do(card, {finish: value}),
            },
            Finish.all()
                .map(finish => ({
                    l10n: finish.l10n_key(),
                    value: finish,
                    discouraged: card.card && !card.card.finishes.includes(finish.sf_finish()),
                })),
        );

        new Dropdown(
            {
                id: 'condition-input',
                value: '',
                ...l10n_value_attributes(card.condition?.l10n_key()),
                readonly: true,
                onoptionfocus: ({value}) => CardEditFields.do(card, {condition: value}).replaceable(),
                onoptionselect: ({value}) => CardEditFields.do(card, {condition: value}),
                synconfocus: true,
            },
            [
                {
                    l10n: 'unspecified',
                    value: null,
                    input_value: '',
                    discouraged: true,
                },
                ...Condition.all()
                    .map(condition => ({
                        l10n: condition.l10n_key(),
                        value: condition,
                    })),
            ],
        );

        new Dropdown(
            {
                id: 'zone-input',
                class: !card.zone.can_include(card) && 'red',
                ...l10n_value_attributes(card.zone.l10n_key()),
                readonly: true,
                onoptionfocus: ({value}) => CardEditFields.do(card, {zone: value}).replaceable(),
                onoptionselect: ({value}) => CardEditFields.do(card, {zone: value}),
                synconfocus: true,
            },
            Zone.all()
                .filter(zone => zone.can_include(card))
                .map(zone => ({
                    l10n: zone.l10n_key(),
                    value: zone,
                })),
        );

        new Dropdown(
            {
                id: 'tag-input',
                ontextsubmit: (input, dropdown) => {
                    CardEditTags.do(card, {[input.value]: true});
                    input.value = '';
                    dropdown.value = '';
                },
                onoptionselect: ({value}, input, dropdown) => {
                    CardEditTags.do(card, {[value.name]: true});
                    input.value = '';
                    dropdown.value = '';
                },
            },
            Tag.all()
                .filter(tag => !card.tags.has(tag))
                .map(tag => ({
                    label: tag.name,
                    value: tag,
                })),
        );

        HTML.div(
            {id: 'card-tags'},
            [...card.tags]
                .map(tag => HTML.div(
                    {
                        id: `card-tag:${tag.name}`,
                        class: ['tag', 'fade-in'],
                        style: {
                            '--tag-color': tag.hex,
                            '--tag-color-bg': tag.hex + '4d',
                        },
                        onclick: () => CardEditTags.do(card, {[tag.name]: false}),
                        ...fade_out_class('fade-out', 200),
                    },
                    tag.name,
                )),
        );

        HTML.button({
            id: 'delete-card',
            onclick: () => DeckDeleteCard.do(card),
        });
    }

    static close(): void {
        DeckView.remove_card_class(this.SELECTED, 'select');
        this.SELECTED = null;
        super.close();
    }

    static async language_search(card: DeckCard): Promise<Record<string, boolean>> {
        if (!card.name) return null;

        const query = new Query();

        if (card.name && !(card.set && card.collector_number)) {
            const name = card.card_name({name_key: 'name'});
            if (card.card) {
                query.name(
                    name.replace(/^(.+) \/\/ \1$/, '$1'),
                    true,
                );
            } else {
                new Set(name.split(/\s+/g)).forEach(word => {
                    query.name(word);
                });
            }
        }

        if (card.set) {
            query.set(card.set);

            if (card.collector_number) {
                query.collector_number(card.collector_number);
            }
        }

        query.any_language();
        query.include('extras');
        query.unique('prints');

        const card_list = await API.card_search(query.to_string());
        if (!card_list) return null;

        const languages: Record<string, boolean> = {};
        card_list.data.forEach(card => languages[card.lang] = true);
        return languages;
    }
}
