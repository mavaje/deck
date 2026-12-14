import {DeckCard} from "../../deck-card";
import {SearchTerm, SearchTermOperator} from "./search-term";

export type IncludeValue = 'extras';

export class IncludeTerm extends SearchTerm<IncludeValue> {
    static keys = ['include'];
    static operators: SearchTermOperator[] = [':'];

    static parse_value(value: string): 'extras' {
        return 'extras';
    }

    filter(card: DeckCard): boolean {
        return true;
    }
}
