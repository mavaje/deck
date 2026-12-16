import {DeckCard} from "../../deck-card";
import {SearchTerm, SearchTermOperator} from "./search-term";

export class SetTypeTerm extends SearchTerm<string> {
    static keys = ['st', 'settype'];
    static operators: SearchTermOperator[] = [':', '='];

    filter(card: DeckCard): boolean {
        return this.negate !== this.compare(card.card?.set_type);
    }
}
