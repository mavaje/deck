import {fade_out_class, HTML} from "./xml";
import {DeckCard} from "../deck-card";
import {data_url, skeleton, skeleton_back} from "./skeleton";
import {DeckView} from "./deck/deck-view";
import {CardPanel} from "./deck/card-panel";
import {Language} from "../designation/language";
import {Dragger} from "./dragger";
import {Search} from "./search/search";

export type CardLocation = 'deck' | 'search' | 'panel' | 'dragger';

export type CardViewOptions = {
    location?: CardLocation;
    face_id?: number;
    is_duplicate?: boolean;
    on_click?: () => any;
    can_drag?: boolean;
    in_deck_view?: boolean;
};

export class CardView {

    static render(
        card: DeckCard,
        id: number | string = null,
        options: CardViewOptions = {},
    ): HTMLDivElement {
        const {
            location,
            face_id = card.display.face_id,
            is_duplicate = false,
            on_click = null,
            can_drag = false,
        } = options;

        const card_class: Set<string> = new Set(['card']);

        if (location !== 'dragger') {
            card_class.add('fade-in');
        }

        if (location === 'deck') {
            if (is_duplicate) {
                card_class.add('duplicate');
            }

            if (card.quantity < 1) {
                card_class.add('ghost');
            }

            if (DeckView.card_errors.some(error => error.cards.includes(card))) {
                card_class.add('error');
            }

            if (card === CardPanel.SELECTED) {
                card_class.add('select');
            }

            if (Dragger.dragging && Dragger.card === card) {
                card_class.add('dragged');
            }

            if (Search.CURRENT_QUERY?.filter(card)) {
                card_class.add('search-match');
            }
        }

        const faces: HTMLDivElement[] = [];
        const face_children: HTMLDivElement[][] = [[], []];

        switch (card.layout()) {
            case 'transform':
            case 'modal_dfc':
            case 'double_faced_token':
            case 'reversible_card':
            case 'art_series':
                card_class.add('transform');
                if (face_id === 1) card_class.add('invert');
                break;

            case 'split':
                if (card.has_keyword('Aftermath')) {
                    card_class.add('aftermath');
                    if (face_id === 1) card_class.add('invert');
                    face_children[0].push(HTML.div({
                        id: `${id}-face-0-shadow`,
                        class: ['face-shadow', 'aftermath', `face-${face_id ?? 'all'}`],
                        style: null,
                    }));
                } else {
                    card_class.add('landscape');
                    if (card.card.card_faces.length === 2) {
                        face_children[0].push(HTML.div({
                            id: `${id}-face-0-shadow`,
                            class: ['face-shadow', 'split', `face-${face_id ?? 'all'}`],
                            style: null,
                        }));
                    }
                }
                break;

            case 'flip':
                card_class.add('flip');
                if (face_id === 1) card_class.add('invert');
                const is_token = card.is_type('Token');
                face_children[0].push(HTML.div({
                    id: `${id}-face-0-shadow`,
                    class: ['face-shadow', is_token ? 'flip-token' : 'flip', `face-${face_id ?? 'all'}`],
                    style: null,
                }));
                break;

            case 'adventure':
                face_children[0].push(HTML.div({
                    id: `${id}-face-0-shadow`,
                    class: ['face-shadow', 'adventure', `face-${face_id ?? 'all'}`],
                    style: null,
                }));
                break;

            case 'prepare':
                face_children[0].push(HTML.div({
                    id: `${id}-face-0-shadow`,
                    class: ['face-shadow', 'prepare', `face-${face_id ?? 'all'}`],
                    style: null,
                }));
                break;

            case 'meld':
                const parts = card.card.all_parts;
                const my_part = parts.find(part => part.name === card.card.name);
                if (my_part?.component === 'meld_result') {
                    card_class.add('double');
                }
                break;

            case 'scheme':
            case 'vanguard':
                card_class.add('double');
                break;

            case 'planar':
                card_class.add('double');
                card_class.add('landscape');
                break;
        }

        if (card.is_type('Battle')) {
            card_class.add('landscape-front');
        }

        let faces_style: object = {};
        let face_style: object[] = [];

        switch (card.card?.id) {
            // Hawkins National Laboratory // The Upside Down
            case '83a86763-c3fe-4cff-8b65-22cb329d112c':
                faces_style['--transform-initial'] = 'rotateX(0deg)';
                faces_style['--transform-final'] = 'rotateX(180deg)';
                face_style[1] = {
                '--specular-x': 'calc(50% - var(--cursor-x) * 1px)',
                '--specular-y': 'calc(50% - var(--cursor-y) * 1px)',
                };
                break;

            // Mind Flayer, the Shadow
            case '0fbaa2f0-9ad0-4ce2-8ce6-359d01bd524c':
                card_class.add('flip');
                card_class.add('invert');
                break;
        }

        switch (card.card?.oracle_id) {
            // Topsy Turvy
            case '4516f30c-fb21-4371-818f-7dd211612a72':
                card_class.add('flip');
                card_class.add('invert');
                break;

            // Curse of the Fire Penguin // Curse of the Fire Penguin Creature
            case '8d8b9933-d7a2-4adc-85ee-ac62b23e784f':
                HTML.div({
                    id: `${id}-face-0-shadow`,
                    style: {
                        background_image: `linear-gradient(
                            to bottom,
                            white calc(23 * var(--card-scale)),
                            black calc(24 * var(--card-scale))
                        )`,
                    },
                });
                break;

            // Burning Cinder Fury of Crimson Chaos Fire
            case '9716976e-1b52-4351-932e-b99fe206afbd':
                card_class.add('landscape');
                break;

            // Who // What // When // Where // Why
            case 'adfe1b07-dd82-4c39-a7a6-ded0b1c39761':
                card_class.delete('landscape');
                card_class.add('landscape-front');
                if ([2, 3, 4].includes(face_id)) card_class.add('invert');
                faces_style['transform-origin'] = 'calc(var(--card-width) / 2) 50%';
                faces_style['--transform-initial'] = 'rotateZ(90deg)';
                faces_style['--transform-final'] = 'rotateZ(0deg)';
                break;
        }

        if (card.card?.oversized) {
            card_class.add('double');
        }

        if (this.show_card_name(card)) {
            face_children[0].push(HTML.div({
                id: `${id}-card-name`,
                class: ['card-name'],
            }, HTML.div(card.name)));
        } if (card_class.has('landscape') || card_class.has('landscape-front')) {
            face_children[0].push(HTML.div({
                id: `${id}-card-name`,
                class: ['card-name', 'compact-only'],
            }, HTML.div(card.name)));
        }

        [0, 1].forEach(face_id => {
            const urls: string[] = [];
            const face_class: Set<string> = new Set();
            if (face_id === 0 || card.is_double_faced()) {
                const face = card.faces()[face_id];
                urls.push(...face.image_urls());

                let name: string = card.is_double_faced()
                    && (card.name.split(/\s+\/+\s+/)[face_id] ?? face.card_name())
                    || card.name;
                if (card.set && card.collector_number) {
                    name ||= `[${card.set.toUpperCase()}:${card.collector_number}]`;
                }
                if (Language.detect_font(name)) {
                    name = null;
                }
                urls.push(data_url(skeleton(name)));
                if (!card.finish.is_default()) {
                    face_class.add(card.finish.name.toLowerCase());
                }
            } else {
                const back_url = card.back_image_url();
                if (back_url) {
                    if (card.has_alternative_back()) {
                        card_class.add('transform');
                    }
                    urls.push(card.back_image_url());
                    urls.push(data_url(skeleton_back()));
                }
            }

            faces.push(HTML.div({
                id: `${id}-face-${face_id}`,
                class: [
                    'card-face',
                    ['front', 'back'][face_id],
                    ...face_class,
                ],
                style: {
                    background_image: urls
                        .map(url => `url(${url})`)
                        .join(', '),
                    ...face_style[face_id] ?? {},
                },
            }, face_children[face_id]));
        });

        let tilt: HTMLDivElement = null;
        return HTML.div(
            {
                id,
                class: [...card_class],
                onpointerdown: can_drag && ((card_view, event) => Dragger.grab(card, card_view, location, event)),
                onpointermove: (card_view, {x, y}) => {
                    const {top, left, width, height} = card_view.getBoundingClientRect();
                    const effective_height = height
                        + Number.parseFloat(getComputedStyle(card_view).marginBottom);
                    const dx = x - (left) - width / 2;
                    const dy = y - top - effective_height / 2;

                    tilt.style.setProperty('--cursor-x', `${dx}`);
                    tilt.style.setProperty('--cursor-y', `${dy}`);
                },
                onpointerenter: location === 'deck' && (() => DeckView.add_card_class(card, 'focus')),
                onpointerleave: location === 'deck' && (() => DeckView.remove_card_class(card, 'focus')),
                onclick: on_click && ((_, event) => {
                    event.stopPropagation();
                    on_click();
                }),
                ...fade_out_class('fade-out', 200),
            },
            HTML.div({class: 'trigger'}),
            HTML.div(
                {
                    id: id && `${id}-shift`,
                    class: 'card-shift',
                },
                ['deck', 'dragger'].includes(location) && !is_duplicate
                    && HTML.div({class: 'count'}, `${card.quantity}×`),
                tilt = HTML.div(
                    {
                        id: id && `${id}-tilt`,
                        class: 'card-tilt',
                    },
                    HTML.div({
                        id: id && `${id}-faces`,
                        class: 'card-faces',
                        style: faces_style,
                    }, faces),
                ),
            ),
        );
    }

    static show_card_name(card: DeckCard): boolean {
        if (!card.card) return false;

        if (card.is_layout('art_series')) {
            return true;
        }

        const cn_string = card.card.collector_number;
        const cn = Number.parseInt(cn_string);
        switch (card.card.set) {
            case 'eos':
            case 'otp':
                return true;

            case 'eoe':
                return 262 <= cn && cn <= 266
                    || 277 <= cn && cn <= 286
                    || 367 <= cn && cn <= 382;

            case 'lci':
                return 287 <= cn && cn <= 291;

            case 'neo':
                return 293 <= cn && cn <= 302;

            case 'one':
                return 365 <= cn && cn <= 369;

            case 'sld':
                return 138 <= cn && cn <= 142
                    || 185 <= cn && cn <= 189
                    || 231 <= cn && cn <= 233
                    || 321 <= cn && cn <= 324
                    || 335 <= cn && cn <= 339
                    || 364 <= cn && cn <= 368
                    || 415 <= cn && cn <= 419
                    || 436 <= cn && cn <= 440
                    || 669 <= cn && cn <= 670
                    || 740 === cn
                    || 745 <= cn && cn <= 751
                    || 799 === cn
                    || 811 === cn
                    || 820 === cn
                    || 827 === cn
                    || 881 <= cn && cn <= 886
                    || 903 === cn
                    || 905 <= cn && cn <= 906
                    || 1122 <= cn && cn <= 1124
                    || 1135 <= cn && cn <= 1139
                    || 1195 <= cn && cn <= 1202
                    || 1218 <= cn && cn <= 1221
                    || 1311 <= cn && cn <= 1315
                    || 1325 <= cn && cn <= 1334
                    || 1368 <= cn && cn <= 1371
                    || 1389 <= cn && cn <= 1393
                    || 1414 <= cn && cn <= 1418
                    || 1453 <= cn && cn <= 1462
                    || 1498 <= cn && cn <= 1500
                    || 1518 <= cn && cn <= 1522
                    || 1541 <= cn && cn <= 1544
                    || 1574 <= cn && cn <= 1579
                    || 1619 <= cn && cn <= 1626
                    || 1639 <= cn && cn <= 1642
                    || 1687 <= cn && cn <= 1690
                    || 1703 <= cn && cn <= 1707
                    || 1713 <= cn && cn <= 1717
                    || 1763 <= cn && cn <= 1767
                    || 1807 === cn
                    || 1816 <= cn && cn <= 1824
                    || 1873 <= cn && cn <= 1876
                    || 1945 <= cn && cn <= 1959
                    || 1964 <= cn && cn <= 1969
                    || 1995 <= cn && cn <= 1999
                    || 2010 <= cn && cn <= 2018
                    || 2028 <= cn && cn <= 2031
                    || 2071 <= cn && cn <= 2075
                    || 2116 <= cn && cn <= 2120
                    || 2144 <= cn && cn <= 2147
                    || 2175 === cn
                    || 2182 === cn
                    || 2185 <= cn && cn <= 2186
                    || 2278 <= cn && cn <= 2281
                    || 2350 <= cn && cn <= 2353
                    || 2367 <= cn && cn <= 2376
                    || 2418 <= cn && cn <= 2420
                    || 2422 === cn
                    || 2441 <= cn && cn <= 2442
                    || 2505 <= cn && cn <= 2513
                    || 2540 <= cn && cn <= 2544
                    || 2562 <= cn && cn <= 2566
                    || 2611 <= cn && cn <= 2616
                    || 2668 <= cn && cn <= 2672
                    || 2754 <= cn && cn <= 2758
                    || 2729 <= cn && cn <= 2733
                    || 2845 <= cn && cn <= 2851
                    || 2883 <= cn && cn <= 2887
                    || 2902 <= cn && cn <= 2906
                    || 7023 <= cn && cn <= 7026
                    || 7028 === cn
                    || 7046 === cn
                    || 7074 <= cn && cn <= 7075
                    || 7082 === cn
                    || 7103 === cn
                    || 7114 === cn
                    || 7165 === cn
                    || 7207 === cn
                    || 'IFIYW-5' === cn_string
                    || 'IFIYW-10' === cn_string
                    || 'VS' === cn_string;

            case 'spg':
                return 119 <= cn && cn <= 128;

            default:
                return false;
        }
    }
}
