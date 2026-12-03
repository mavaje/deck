import {DeckCard} from "../../deck-card";
import {Format} from "../../format";
import {SearchTerm, SearchTermOperator} from "./search-term";

export class FormatTerm extends SearchTerm<Format> {
    static keys = ['f', 'format'];
    static operators: SearchTermOperator[] = [':', '='];

    static parse_value(value: string): Format {
        return Format.match(value);
    }

    filter(card: DeckCard): boolean {
        return this.parity === card.is_legal(this.value);
    }

    value_string(): string {
        return `${this.value.code().replaceAll(/_/g, '')}`;
    }
}
