import {DeckCard} from "../../deck-card";
import {SearchTerm, SearchTermOperator} from "./search-term";

export class IncludeTerm extends SearchTerm<'extras'> {
    static keys = ['include'];
    static operators: SearchTermOperator[] = [':'];

    static extras() {
        return new IncludeTerm('extras');
    }

    static parse_value(value: string): 'extras' {
        return 'extras';
    }

    filter(card: DeckCard): boolean {
        return true;
    }
}
