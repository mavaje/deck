import {DeckCard} from "../../deck-card";
import {SearchTerm, SearchTermOperator} from "./search-term";

export type UniqueValue = 'cards' | 'prints' | 'art';

export class UniqueTerm extends SearchTerm<UniqueValue> {
    static keys = ['unique'];
    static operators: SearchTermOperator[] = [':'];

    static cards() {
        return new UniqueTerm('cards');
    }

    static prints() {
        return new UniqueTerm('prints');
    }

    static art() {
        return new UniqueTerm('art');
    }

    static parse_value(value: UniqueValue): UniqueValue {
        return value;
    }

    filter(card: DeckCard): boolean {
        return true;
    }
}
