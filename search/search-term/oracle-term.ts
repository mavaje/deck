import {DeckCard} from "../../deck-card";
import {RegexpTerm} from "./regexp-term";

export class OracleTerm extends RegexpTerm {
    static keys = ['o', 'oracle'];

    filter(card: DeckCard): boolean {
        return this.parity === (this.value instanceof RegExp
            ? this.value.test(card.card.oracle_text)
            : card.card.oracle_text.toLowerCase().includes(this.value));
    }
}
