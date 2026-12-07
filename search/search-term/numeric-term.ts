import {SearchTerm} from "./search-term";

export abstract class NumericTerm extends SearchTerm<number> {

    static parse_value(value: string): number {
        return Number.parseFloat(value) || 0;
    }
}
