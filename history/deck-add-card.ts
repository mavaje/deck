import {Action} from "./action";
import {DeckCard} from "../deck-card";
import {Deck} from "../deck";
import {DeckDeleteCard} from "./deck-delete-card";
import {CardEditFields} from "./card-edit-fields";
import {CardPanel} from "../ui/deck/card-panel";

export class DeckAddCard extends Action {

    private deck: Deck = Deck.CURRENT;
    private original_quantity: number = null;

    constructor(
        private card: DeckCard,
        private index: number = null,
        private match_existing: (new_card: DeckCard, existing_card: DeckCard) => boolean = null,
    ) {
        super();
    }

    message(): string {
        return `Add card "${this.card.name}"`;
    }

    execute(): void {
        const {deck, index, match_existing} = this;

        if (match_existing) {
            for (const existing_card of deck) {
                if (match_existing(this.card, existing_card)) {
                    this.original_quantity = existing_card.quantity;
                    existing_card.quantity += this.card.quantity;
                    this.card = existing_card;

                    this.card.render_hooks();

                    CardPanel.open(this.card);

                    return;
                }
            }
        }

        if (index === null) {
            deck.push(this.card);
        } else {
            deck.splice(index, 0, this.card);
        }

        CardPanel.open(this.card);

        deck.render_hooks();
    }

    reverse(): Action {
        if (this.original_quantity === null) {
            return new DeckDeleteCard(
                this.card,
            );
        } else {
            return new CardEditFields(
                this.card,
                {quantity: this.original_quantity},
            );
        }
    }

    is_noop(): boolean {
        const {deck, card} = this;
        return deck.includes(card);
    }
}
