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
import {Intersection} from "../../search/search-term/intersection";
import {NameTerm} from "../../search/search-term/name-term";
import {SetTerm} from "../../search/search-term/set-term";
import {Tag} from "../../designation/tag";
import {CardEditTags} from "../../history/card-edit-tags";
import {l10n_value_attributes} from "../../localisation/localisation";

export class CardPanel extends Panel {
    static id: string = 'card-panel';

    static SELECTED: DeckCard = null;

    static {
        document.addEventListener('keydown', event => {
            if (event.target instanceof HTMLInputElement
                || (event.target as HTMLElement).contentEditable === 'true'
            ) {
                return;
            }

            if ([
                'Backspace',
                'Delete',
            ].includes(event.key)) {
                if (this.SELECTED) {
                    DeckDeleteCard.do(this.SELECTED);
                }
            }
        });
    }

    static open(card: DeckCard = this.SELECTED): void {
        if (!card) return;

        DeckView.remove_card_class(this.SELECTED, 'select');
        DeckView.add_card_class(card, 'select');
        this.SELECTED = card;
        if (window.innerWidth < 848) {
            DeckPanel.close();
        }
        super.open();

        CardPanel.element().scrollTo({top: 0, behavior: 'smooth'});

        CardPanel.element().addEventListener('scroll', () => Dropdown.close_any());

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
            onclick: () => CardEditFields.do(card, {quantity: card.quantity - 1}),
        });

        HTML.button({
            id: 'quantity-increment',
            disabled: card.quantity >= 99,
            onclick: () => CardEditFields.do(card, {quantity: card.quantity + 1}),
        });

        new Dropdown(
            {
                id: 'name-input',
                value: card.name || '',
                ontextsubmit: input => CardEditName.do(card, input.value || null),
                onoptionfocus: ({label, value}) => CardEditName.replace(card, label, value.face_id, value.name_key),
                onoptionselect: ({label, value}) => CardEditName.do(card, label, value.face_id, value.name_key),
                lang: Language.detect_font(card.name)?.code(),
                splitby: ' // ',
                synconfocus: true,
            },
            Object.entries(card.name_face_map()).map(([name, face]) => ({
                label: name,
                value: face,
            })),
        );

        HTML.input({
            id: 'set-input',
            class: card.invalid_set() && 'error',
            value: card.set?.toUpperCase() || '',
            onchange: input => {
                const set = API.SETS.normalise(input.value);
                CardEditFields.do(card, {set: set || null});
                input.value = set.toUpperCase();
            },
            onkeydown,
        });

        HTML.input({
            id: 'collector-number-input',
            class: card.invalid_collector_number() && 'error',
            value: card.collector_number ?? '',
            onchange: input => CardEditFields.do(card, {collector_number: input.value || null}),
            onkeydown,
        });

        HTML.button({
            id: 'print-search',
            disabled: !card.name,
            onclick: () => {
                if (!card.name) return;
                const name = card.card_name('name')
                    .replace(/^(.+) \/\/ \1$/, '$1');
                let query = card.card
                    ? `!"${name}"`
                    : name;
                query += ' unique:prints';
                if (!card.language.ignore_for_search) query += ` lang:${card.language}`;
                card.display_face().oracle_ids().forEach(id => {
                    query += ` oracleid:${id}`;
                });
                Search.run(query);
            },
        });

        HTML.button({
            id: 'print-clear',
            disabled: !card.set,
            onclick: () => CardEditFields.do(card, {set: null, collector_number: null}),
        });

        new Dropdown(
            {
                id: 'language-input',
                class: card.invalid_language() && 'error',
                ...l10n_value_attributes(card.language.l10n_key()),
                readonly: true,
                onoptionselect: ({value}) => CardEditFields.do(card, {language: value}),
            },
            Language.all()
                .map(language => ({
                    l10n: language.l10n_key(),
                    value: language,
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
                onoptionfocus: ({value}) => CardEditFields.replace(card, {finish: value}),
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
                onoptionfocus: ({value}) => CardEditFields.replace(card, {condition: value}),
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
                class: !card.zone.can_include(card) && 'error',
                ...l10n_value_attributes(card.zone.l10n_key()),
                readonly: true,
                onoptionfocus: ({value}) => CardEditFields.replace(card, {zone: value}),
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

        let query: string = '';

        if (card.name && !card.collector_number) {
            const name = card.card_name('name').replace(/^(.+) \/\/ \1$/, '$1');
            query += card.card
                ? `!"${name}"`
                : name;
        }

        if (card.set) {
            query += ` s:${card.set}`;

            if (card.collector_number) {
                query += ` cn:"${card.collector_number}"`;
            }
        }

        query += ` lang:any`;
        query += ` include:extras`;

        const card_list = await API.card_search(query);
        if (!card_list) return null;

        const languages: Record<string, boolean> = {};
        card_list.data.forEach(card => languages[card.lang] = true);
        return languages;
    }

    static language_query(card: DeckCard): string {
        const query = new Intersection();

        if (card.name && !card.collector_number) {
            const name = card.card_name('name');
            if (card.card) {
                query.terms.push(new NameTerm(
                    name.replace(/^(.+) \/\/ \1$/, '$1'),
                    undefined,
                    undefined,
                    undefined,
                    true,
                ));
            } else {
                name.split(/\s+/g).forEach(word => {
                    query.terms.push(new NameTerm(word));
                });
            }
        }

        if (card.set) {
            query.terms.push(SetTerm.from_string(card.set));
        }

        return query.to_string();
    }
}
