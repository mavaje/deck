import {DeckCard} from "../../deck-card";
import {NumericTerm} from "./numeric-term";
import {SearchTerm} from "./search-term";

export class CollectorNumberTerm extends SearchTerm<number | string> {
    static keys = ['cn', 'number'];

    filter(card: DeckCard): boolean {
        let collector_number: number | string = card.card?.collector_number ?? card.collector_number;
        if (this.current_operator() !== '=') {
            collector_number = NumericTerm.parse_value(collector_number);
        }
        return this.negate !== this.compare(collector_number);
    }

    value_string(): string {
        const {value} = this;
        return typeof value === 'number'
            ? `${value}`
            : `"${value}"`;
    }

    static parse_value(value: string): number | string {
        return /\D/.test(value) ? value : NumericTerm.parse_value(value);
    }
}
