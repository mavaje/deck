import {HTML} from "../xml";
import {Zone} from "../../designation/zone";
import {Deck} from "../../deck";
import {CardView} from "../card-view";
import {DeckCard} from "../../deck-card";
import {CardClassifier} from "../../card-classifier/card-classifier";
import {CardList} from "../../card-list";
import {FaceSelector} from "../../card-classifier/face-selector";
import {Group} from "../../card-classifier/group";
import {CardPanel} from "./card-panel";
import {Error, DeckValidator, DeckError, ZoneError, CardError} from "../../deck-validator";
import {Zone as ZoneGrouping} from '../../card-classifier/zone';
import {Dragger} from "../dragger";
import {l10n_attributes, localise} from "../../localisation/localisation";
import {Tooltip} from "../tooltip";

export class DeckView {

    static card_views = new WeakMap<DeckCard, HTMLDivElement[]>();
    static errors: Error[] = [];
    static deck_errors: DeckError[] = [];
    static zone_errors: ZoneError[] = [];
    static card_errors: CardError[] = [];

    static BY_ZONE: boolean = true;
    static GROUPING: typeof CardClassifier<any> = CardClassifier;
    static ORDERING: typeof CardClassifier<any> = CardClassifier;
    static FACE_SELECTOR: FaceSelector = FaceSelector.front;

    static DECK_ELEMENT = HTML.div({id: 'deck'});

    static render(): HTMLDivElement {
        const deck = Deck.CURRENT;

        this.errors = new DeckValidator(deck).validate();
        this.deck_errors = this.errors.filter(error => error.type.startsWith('deck.')) as DeckError[];
        this.zone_errors = this.errors.filter(error => error.type.startsWith('zone.')) as ZoneError[];
        this.card_errors = this.errors.filter(error => error.type.startsWith('card.')) as CardError[];

        console.log(this.errors);
        console.log(this.deck_errors);

        DeckView.card_views = new WeakMap();

        HTML.span({
            id: 'deck-count',
            class: [this.deck_errors.length > 0 && 'red'],
        }, [
            deck.count(),
            deck.format && HTML.span({id: 'format-count'}, deck.format.min_cards()),
        ]);

        const show_zones = this.BY_ZONE
            && (deck.some(card => !card.zone.is_default())
                || this.zone_errors.some(error => !error.zone.is_default()));

        return HTML.div(
            {
                id: 'deck-cards',
                onclick: () => CardPanel.close(),
            },
            show_zones
                ? this.render_zones(deck, 'deck-groups')
                : this.render_groups(deck, 'deck-groups'),
        );
    }

    private static render_zones(deck: Deck, id: string): HTMLDivElement {
        return HTML.div({
            id,
            class: 'groups',
        }, Zone.all().map(zone => this.render_zone(deck.zone(zone), zone)));
    }

    private static render_zone(
        cards: CardList,
        zone?: Zone,
    ): HTMLDivElement {
        const errors = this.zone_errors.filter(error => error.zone === zone);
        if (cards.length === 0 && errors.length === 0) return null;
        const id = `zone-${zone ?? 'all'}`;
        const icon = ZoneGrouping.ZONE_GROUPS[zone.code()]?.icon;
        return HTML.div(
            {
                id,
                class: 'group',
                data_zone: zone.code(),
            },
            zone && HTML.div({
                id: `${id}-label`,
                class: ['label', 'fade-in'],
            }, HTML.div(
                {id: `${id}-label-div`},
                icon && HTML.img({class: 'icon', src: icon}),
                HTML.span({
                    style: {font_weight: 'bold'},
                    ...l10n_attributes(zone.l10n_key()),
                }, localise(zone.l10n_key())),
                Tooltip.target(HTML.span({
                    id: `${id}-count`,
                    class: ['count', errors.length > 0 && 'red'],
                    data_l10n_tooltip: errors[0] && `error.${errors[0].type}`,
                    data_l10n_tooltip_data: errors[0]?.data,
                }, ` (${cards.count()})`)),
            )),
            this.render_groups(
                cards,
                `${id}-groups`,
                !zone.expanded,
            ),
        );
    }

    private static render_groups(
        cards: CardList,
        id: string,
        collapsed: boolean = true,
    ) {
        const grouping = new (this.GROUPING as any)(cards.copy()) as CardClassifier;
        return HTML.div(
            {
                id,
                class: 'groups',
            },
            [
                ...grouping.groups()
                    .filter(group =>
                        group?.cards?.length > 0 || group?.groups?.length > 0)
                    .map((group, j) => this.render_group(
                        group,
                        `${id}-group-${j}`,
                        collapsed,
                        grouping,
                    )),
                this.render_group(
                    new Group({
                        l10n: this.GROUPING.rest_l10n,
                        cards: cards.filter(card => !DeckView.card_views.has(card)),
                    }),
                    `${id}-ungrouped`,
                    collapsed,
                ),
                cards.length === 0 && HTML.div(
                    {
                        id: `${id}-empty-group`,
                        class: ['group'],
                    },
                    HTML.div(
                    {
                        id: `${id}-empty-stack`,
                        class: ['stack'],
                    }),
                ),
            ]
        );
    }

    static render_group(
        group: Group,
        id: string | number = 0,
        collapsed: boolean = true,
        grouping?: CardClassifier,
    ): HTMLDivElement {
        if (!group) return null;
        const {cards, groups} = group;
        if (!cards?.length && !groups?.length) return null;
        const ordering = new (this.ORDERING as any)() as CardClassifier;
        return HTML.div(
            {
                id,
                class: 'group',
            },
            (group.name || group.l10n) && HTML.div(
                {
                    id: `${id}-label`,
                    class: ['label', 'fade-in'],
                    style: {
                        '--gradient': group.color && `linear-gradient(to right in oklab, ${
                            group.color.map((c, i, {length}) => `${c} ${{0: '4px', [length - 1]: 'calc(100% - 4px)'}[i] ?? ''}`).join(',')
                        })`,
                    },
                    ontimeout: element => {
                        const top = element.getBoundingClientRect().top;
                        const {offsetTop, scrollTop} = this.DECK_ELEMENT;
                        element.style.top = `${top - scrollTop - offsetTop}px`;
                    },
                },
                HTML.div(
                    group.icon && HTML.img({class: 'icon', src: group.icon}),
                    HTML.span({
                        style: {font_weight: 'bold'},
                        ...l10n_attributes(group.l10n),
                    }, localise(group.l10n) ?? group.name),
                    ` (${group.count()})`,
                ),
            ),
            groups && HTML.div(
                {
                    id: `${id}-groups`,
                    class: 'groups',
                },
                groups.map((group, i) => this.render_group(
                    group,
                    `${id}-${i}`,
                    collapsed,
                    grouping,
                )) ?? [],
            ),
            cards && HTML.div(
                {
                    id: `${id}-stack`,
                    class: ['stack', collapsed && 'collapsed'],
                },
                cards
                    .sort((a, b) => ordering.compare(a, b))
                    .flatMap((card) => {
                        const elements: HTMLDivElement[] = [];

                        const quantity = Math.max(1, card.quantity);
                        for (let j = 0; j < quantity; j++) {
                            const last_of_card = j === quantity - 1;
                            elements.push(CardView.render(
                                card,
                                `${id}-card-${card.id}-${quantity - 1 - j}`,
                                {
                                    location: 'deck',
                                    face_id: grouping?.face_id(card, group.value),
                                    is_duplicate: !last_of_card,
                                    in_deck_view: true,
                                    on_click: () => CardPanel.open(card),
                                    can_drag: true,
                                },
                            ));
                        }

                        const card_views = DeckView.card_views.get(card) ?? [];
                        card_views.push(...elements);
                        DeckView.card_views.set(card, card_views);

                        return elements.filter(card_view => card_view !== Dragger.dragging);
                    }),
            ),
        );
    }

    static add_card_class(card: DeckCard, class_name: string) {
        DeckView.card_views.get(card)
            ?.forEach(element => element.classList.add(class_name));
    }

    static remove_card_class(card: DeckCard, class_name: string) {
        DeckView.card_views.get(card)
            ?.forEach(element => element.classList.remove(class_name));
    }

    static toggle_card_class(card: DeckCard, class_name: string, value: boolean) {
        DeckView.card_views.get(card)
            ?.forEach(element => element.classList.toggle(class_name, value));
    }
}
