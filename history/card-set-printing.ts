import {Action} from "./action";
import {DeckCard} from "../deck-card";
import {Card} from "../scryfall/types";
import {CardEditFields} from "./card-edit-fields";

export class CardSetPrinting extends Action {

    private old_values: Partial<DeckCard>;

    constructor(
        private card: DeckCard,
        private printing: Card,
    ) {
        super();
    }

    message(): string {
        const {set, collector_number} = this.printing;
        return `Set card printing to ${set}:${collector_number}`;
    }

    execute(): void {
        const {card, printing} = this;
        this.old_values = {
            name: card.name,
            set: card.set,
            collector_number: card.collector_number,
            language: card.language,
            finish: card.finish,
            card: card.card,
        };
        card.hydrate_printing(printing);
    }

    post_action() {
        this.card.render_hooks();
    }

    reverse(): Action {
        return new CardEditFields(
            this.card,
            this.old_values,
        );
    }

    is_noop(): boolean {
        const {card, printing} = this;
        return printing.id === card.card?.id
            && printing.name === card.card_name()
            && printing.set === card.set
            && printing.collector_number === card.collector_number
            && printing.lang === card.language.code()
            && printing.finishes.includes(card.finish.sf_finish());
    }
}
