import {HTML} from "./xml";
import {DeckCard} from "../deck-card";
import {DeckView} from "./deck/deck-view";
import {CardLocation, CardView} from "./card-view";
import {CardPanel} from "./deck/card-panel";
import {DeckAddCard} from "../history/deck-add-card";
import {CardSetPrinting} from "../history/card-set-printing";

export class Dragger {

    static LAYER = HTML.div({id: 'drag-layer'});

    static card: DeckCard = null;
    static card_view: HTMLDivElement = null;
    static card_views: HTMLDivElement[] = null;

    static origin_element: HTMLElement = null;
    static origin: CardLocation = null;
    static destination: CardLocation = null;

    static starting_position: [number, number] = null;

    static dragging: HTMLDivElement = null;

    static grab(card: DeckCard, card_view: HTMLDivElement, location: CardLocation, event: PointerEvent) {
        Dragger.drop();
        Dragger.card = card;
        Dragger.card_view = card_view;
        Dragger.card_views = location === 'deck'
            ? DeckView.card_views.get(Dragger.card)
            : [card_view];
        Dragger.origin_element = card_view.parentElement;
        Dragger.origin = location;
        Dragger.starting_position = [event.x, event.y];
    }

    static drag(event: PointerEvent) {
        if (!Dragger.card) return;

        let {width, height} = (Dragger.dragging ?? Dragger.card_view).getBoundingClientRect();

        if (!Dragger.dragging) {
            const [x, y] = Dragger.starting_position;
            if (Math.hypot(event.x - x, event.y - y) < 8) return;

            Dragger.dragging = Dragger.render_card();

            Dragger.origin_element.style.setProperty('--stack-width', `${width}px`);
            Dragger.origin_element.style.setProperty('--stack-height', `${height}px`);

            const {top, left} = Dragger.card_view.getBoundingClientRect();

            Dragger.dragging.style.setProperty('margin-left', `${left + width / 2 - x}px`);
            Dragger.dragging.style.setProperty('margin-top', `${top + height / 2 - y}px`);

            if ((event.target as HTMLElement).classList.contains('trigger')) {
                Dragger.dragging.classList.toggle('invert', !Dragger.card_view.classList.contains('invert'));
            }

            Dragger.LAYER.classList.toggle('show-quantity', Dragger.card_views.length > 1);

            if (Dragger.origin === 'deck') {
                Dragger.card_view.classList.add('dragged');
                Dragger.card_views.forEach(card_view => card_view.classList.add('fade-out'));
            }

            Dragger.LAYER.append(Dragger.dragging);
            document.body.classList.add('dragging');
        } else {
            Dragger.dragging.style.removeProperty('margin-top');
            Dragger.dragging.style.removeProperty('margin-left');

            Dragger.dragging.classList.toggle('invert', Dragger.card_view.classList.contains('invert'));
        }

        Dragger.LAYER.style.setProperty('--drag-x', `${event.x - width / 2}px`);
        Dragger.LAYER.style.setProperty('--drag-y', `${event.y - height / 2}px`);

        Dragger.destination = Dragger.destination_at(event.x, event.y);

        if (Dragger.destination === 'deck') {
            HTML.div({id: 'deck-cards', data_drop: Dragger.origin});
        } else {
            HTML.div({id: 'deck-cards', data_drop: null});
        }

        if (Dragger.destination === 'panel') {
            HTML.div({id: CardPanel.id, data_drop: Dragger.origin});
        } else {
            HTML.div({id: CardPanel.id, data_drop: null});
        }
    }

    static drop(event?: PointerEvent) {
        if (Dragger.dragging) {
            Dragger.LAYER.classList.remove('show-quantity');

            Dragger.dragging.classList.add('fade-out');
            Dragger.dragging = null;

            Dragger.card_views.forEach(card_view => card_view.classList.remove('dragged', 'fade-out'));

            switch (Dragger.origin) {
                case 'deck':
                    switch (Dragger.destination) {
                        case 'deck':
                            // const index = Deck.CURRENT.indexOf(Dragger.card);
                            // if (index > -1) {
                            //     Deck.CURRENT.splice(index, 1);
                            //     Deck.CURRENT.push(Dragger.card);
                            // }
                            break;

                        case 'panel':
                            CardPanel.open(Dragger.card);
                            break;

                        case 'search':
                            console.log('remove?');
                            // CardPanel.open(Dragger.card);
                            break;
                    }
                    break;

                case 'search':
                    switch (Dragger.destination) {
                        case 'deck':
                            DeckAddCard.do(
                                Dragger.card,
                                null,
                                (new_card, existing_card) =>
                                    existing_card.card?.id === new_card.card?.id,
                            );
                            break;

                        case 'panel':
                            if (CardPanel.SELECTED) {
                                CardSetPrinting.do(CardPanel.SELECTED, Dragger.card.card);
                            }
                            break;
                    }
                    break;
            }
        }

        Dragger.card = null;

        document.body.classList.remove('dragging');

        HTML.div({id: 'deck-cards', data_drop: null});
        HTML.div({id: CardPanel.id, data_drop: null});
    }

    static destination_at(x: number, y: number): CardLocation {
        if (y < HTML.div({id: 'search'}).getBoundingClientRect().height) {
            return 'search';
        }

        if (x >= CardPanel.element().getBoundingClientRect().left - 64) {
            return 'panel';
        }

        const {top, height} = DeckView.DECK_ELEMENT.getBoundingClientRect();
        if (y < top + height) {
            return 'deck';
        }

        return null;
    }

    static render_card(): HTMLDivElement {
        return Dragger.card
            ? CardView.render(Dragger.card, 'dragging-card', {location: 'dragger'})
            : null;
    }
}

document.addEventListener('pointermove', Dragger.drag);

document.addEventListener('pointerup', Dragger.drop);
document.addEventListener('pointercancel', Dragger.drop);
