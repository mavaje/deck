import {DeckCard} from "../../deck-card";
import {RegexpTerm} from "./regexp-term";

export class TypeTerm extends RegexpTerm {
    static keys = ['t', 'type'];

    filter(card: DeckCard): boolean {
        const type_line = card.printed_type_line();
        if (!type_line) return false;
        return this.negate !== (this.value instanceof RegExp
            ? this.value.test(type_line)
            : type_line.toLowerCase().includes(this.value.toLowerCase()));
    }
}
