import {HTML} from "../xml";
import {DeckView} from "./deck-view";
import {Type} from "../../card-classifier/type";
import {Color} from "../../card-classifier/color";
import {ColorIdentity} from "../../card-classifier/color-identity";
import {ManaValue} from "../../card-classifier/mana-value";
import {SetClassifier} from "../../card-classifier/set-classifier";
import {Rarity} from "../../card-classifier/rarity";
import {Tag} from "../../card-classifier/tag";
import {Name} from "../../card-classifier/name";
import {PriceEUR, PriceTIX, PriceUSD} from "../../card-classifier/price";
import {RankEDHREC, RankPenny} from "../../card-classifier/rank";
import {CardClassifier} from "../../card-classifier/card-classifier";
import {Subtype} from "../../card-classifier/subtype";
import {Keyword} from "../../card-classifier/keyword";
import {Artist} from "../../card-classifier/artist";
import {TypePrimary} from "../../card-classifier/type-primary";
import {CardPanel} from "./card-panel";
import {Panel} from "../panel";
import {Deck} from "../../deck";
import {Dropdown} from "../dropdown";
import {DeckEditField} from "../../history/deck-edit-field";
import {Format} from "../../format";
import {Game} from "../../game";
import {Language} from "../../designation/language";
import {
    change_language,
    CURRENT_LANGUAGE,
    l10n_value_attributes,
    localise,
    set_l10n_value
} from "../../localisation/localisation";

export class DeckPanel extends Panel {
    static id: string = 'deck-panel';

    static CARD_GROUPINGS: (typeof CardClassifier<any>)[] = [
        CardClassifier,
        SetClassifier,
        Rarity,
        Type,
        TypePrimary,
        Subtype,
        Color,
        ColorIdentity,
        ManaValue,
        Artist,
        Keyword,
        Tag,
    ];

    static CARD_ORDERINGS: (typeof CardClassifier<any>)[] = [
        CardClassifier,
        Name,
        SetClassifier,
        Rarity,
        TypePrimary,
        Color,
        ColorIdentity,
        PriceUSD,
        PriceEUR,
        PriceTIX,
        ManaValue,
        RankEDHREC,
        RankPenny,
    ];

    static initialise() {
        const file_input = HTML.input({
            id: 'deck-file-input',
            oninput: input => {
                const file = input.files[0];
                const [title] = file.name.split('.');

                file.text()
                    .then(input => Deck.load_current(input, title));
            },
        });

        HTML.button({
            id: 'deck-collapse',
            onclick: () => this.toggle(),
        });

        HTML.button({
            id: 'deck-new',
            onclick: () => Deck.clear_current(),
        });

        HTML.button({
            id: 'deck-upload',
            onclick: () => file_input.click(),
        });

        HTML.button({
            id: 'deck-download',
            onclick: () => {
                console.log(Deck.CURRENT.to_string());
            },
        });

        new Dropdown(
            {
                id: 'language',
                value: CURRENT_LANGUAGE.code().toUpperCase(),
                data_alignment: 'top-left',
                onoptionfocus: ({value}, input, dropdown) => {
                    change_language(value);
                    dropdown.value = value.code().toUpperCase();
                    input.style.width = `${value.code().length}ch`;
                    document.body.setAttribute('dir', value.is_rtl ? 'rtl' : 'ltr');
                },
                splitby: ' - ',
            },
            Language.all().map(language => ({
                label: `${language.code().toUpperCase()} - ${localise(language.l10n_key(), language)}`,
                input_value: language.code().toUpperCase(),
                value: language,
            })),
        );

        HTML.h2({
            id: 'deck-title',
            contenteditable: true,
            onblur: element => DeckEditField.do('title', element.innerText),
            onkeydown: (element, event) => {
                if (event.key === 'Enter') {
                    element.blur();
                    event.preventDefault();
                }
            },
        });

        HTML.input({
            id: 'by-zone',
            onchange: input => {
                DeckView.BY_ZONE = input.checked;
                DeckView.render();
            },
        });

        new Dropdown(
            {
                id: 'group-by',
                ...l10n_value_attributes(DeckView.GROUPING.name_l10n),
                readonly: true,
                onoptionfocus: ({value}) => {
                    DeckView.GROUPING = value;
                    DeckView.render();
                },
                synconfocus: true,
            },
            this.CARD_GROUPINGS.map(grouping => ({
                l10n: grouping.name_l10n,
                value: grouping,
            })),
        );

        new Dropdown(
            {
                id: 'order-by',
                ...l10n_value_attributes(DeckView.ORDERING.name_l10n),
                readonly: true,
                onoptionfocus: ({value}) => {
                    DeckView.ORDERING = value;
                    DeckView.render();
                },
                synconfocus: true,
            },
            this.CARD_ORDERINGS.map(ordering => ({
                l10n: ordering.name_l10n,
                value: ordering,
            })),
        );

        new Dropdown(
            {
                id: 'deck-format',
                value: '',
                ...l10n_value_attributes(Deck.CURRENT.format?.l10n_key()),
                readonly: true,
                onoptionfocus: ({value}) => DeckEditField.do('format', value).replaceable(),
                onoptionselect: ({value}) => DeckEditField.do('format', value),
                synconfocus: true,
            },
            [
                {
                    l10n: 'unspecified',
                    value: null,
                    input_value: '',
                    discouraged: true,
                },
                ...Format.all().map(format => ({
                    l10n: format.l10n_key(),
                    value: format,
                })),
            ],
        );

        new Dropdown(
            {
                id: 'deck-game',
                value: '',
                ...l10n_value_attributes(Deck.CURRENT.game?.l10n_key()),
                readonly: true,
                onoptionfocus: ({value}) => DeckEditField.do('game', value).replaceable(),
                onoptionselect: ({value}) => DeckEditField.do('game', value),
                synconfocus: true,
            },
            [
                {
                    l10n: 'unspecified',
                    value: null,
                    input_value: '',
                    discouraged: true,
                },
                ...Game.all().map(game => ({
                    l10n: game.l10n_key(),
                    value: game,
                })),
            ],
        );

        HTML.input({
            id: 'show-quantity',
            onchange: input => {
                HTML.div({id: 'deck-cards'}).classList.toggle('show-quantity', input.checked);
            },
        });

        HTML.input({
            id: 'compact-mode',
            onchange: input => {
                HTML.div({id: 'deck-cards'}).classList.toggle('compact', input.checked);
            },
        });

        HTML.input({
            id: 'name-overlays',
            onchange: input => {
                HTML.div({id: 'deck-cards'}).classList.toggle('show-name-overlays', input.checked);
            },
        });
    }

    static update(): void {
        HTML.h2({id: 'deck-title'}, Deck.CURRENT.title);
        set_l10n_value(HTML.input({id: 'deck-format'}), Deck.CURRENT.format?.l10n_key(), '');
        set_l10n_value(HTML.input({id: 'deck-game'}), Deck.CURRENT.game?.l10n_key(), '');

        this.update_background();
    }

    static update_background(): void {
        for (let i = 0; i < Deck.CURRENT.length; i++) {
            const url = Deck.CURRENT[i].display_face().face?.image_uris?.art
            ;
            if (url) {
                HTML.div({
                    id: 'background',
                    style: {
                        '--card-image-url': `url(${url})`,
                    },
                });
                break;
            }
        }
    }

    static open(): void {
        if (window.innerWidth < 848) {
            CardPanel.close();
        }
        super.open();
        this.update();
    }
}
