import {DeckCard} from "../../deck-card";
import {RegexpTerm} from "./regexp-term";

export class OracleTerm extends RegexpTerm {
    static keys = ['o', 'oracle'];

    filter(card: DeckCard): boolean {
        const oracle = card.oracle();
        return this.negate !== (oracle && (this.value instanceof RegExp
            ? this.value.test(oracle)
            : oracle.toLowerCase().includes(this.value.toLowerCase())));
    }
}
