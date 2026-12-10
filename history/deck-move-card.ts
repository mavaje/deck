import {Action} from "./action";
import {DeckCard} from "../deck-card";
import {Deck} from "../deck";

export class DeckMoveCard extends Action {

    private deck: Deck = Deck.CURRENT;
    private old_index: number = null;

    constructor(
        private card: DeckCard,
        private index: number = null,
    ) {
        super();
    }

    message(): string {
        return `Move card "${this.card.name}" to index ${this.index}`;
    }

    execute(): void {
        const {deck, card} = this;

        this.old_index = deck.indexOf(card);

        let {index} = this;

        if (index >= 0 && index !== this.old_index) {
            if (index > this.old_index) index++;
            deck.splice(index, 0, card);

            if (index < this.old_index) this.old_index++;
            deck.splice(this.old_index, 1);
        }
    }

    post_action() {
        this.deck.render_hooks();
        // CardPanel.open(this.card);
    }

    reverse(): Action {
        return new DeckMoveCard(
            this.card,
            this.old_index,
        );
    }

    is_noop(): boolean {
        const {deck, card, index} = this;
        const current_index = deck.indexOf(card);
        return index < 0
            || index >= deck.length
            || current_index < 0
            || index === current_index;
    }
}
