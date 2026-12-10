import {DeckCard} from "../../deck-card";
import {SearchTerm, SearchTermOperator} from "./search-term";

export class OracleIdTerm extends SearchTerm<string> {
    static keys = ['oracleid'];
    static operators: SearchTermOperator[] = [':', '='];

    filter(card: DeckCard): boolean {
        return this.negate !== this.compare(card.card?.oracle_id);
    }

    static parse_value(value: string): string {
        return value;
    }
}
