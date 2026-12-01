import {Action} from "./action";
import {DeckCard} from "../deck-card";
import {Deck} from "../deck";
import {CardPanel} from "../ui/deck/card-panel";
import {DeckAddCard} from "./deck-add-card";

export class DeckDeleteCard extends Action {

    private deck: Deck = Deck.CURRENT;
    private index: number;

    constructor(
        private card: DeckCard,
    ) {
        super();
    }

    message(): string {
        return `Delete card "${this.card.name}"`;
    }

    execute(): void {
        const {deck, card} = this;

        this.index = deck.indexOf(card);
        if (this.index > -1) {
            deck.splice(this.index, 1);

            deck.render_hooks();

            if (card === CardPanel.SELECTED) {
                CardPanel.close();
            }
        }
    }

    reverse(): Action {
        return new DeckAddCard(
            this.card,
            this.index,
        );
    }

    is_noop(): boolean {
        const {deck, card} = this;
        return deck.indexOf(card) < 0;
    }
}
