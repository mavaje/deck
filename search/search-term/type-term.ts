import {DeckCard} from "../../deck-card";
import {RegexpTerm} from "./regexp-term";

export class TypeTerm extends RegexpTerm {
    static keys = ['t', 'type'];

    filter(card: DeckCard): boolean {
        return this.parity === (this.value instanceof RegExp
            ? this.value.test(card.card.type_line)
            : card.card.type_line.toLowerCase().includes(this.value));
    }
}
