import {SearchTerm} from "./search-term";
import {DeckCard} from "../../deck-card";
import {Format} from "../../format";

export class FormatTerm extends SearchTerm {
    constructor(public format: Format) {
        super();
    }

    static parse(term: string) {
        const match = term.match(/^(f|format)[:=](?<value>.+)$/i);
        if (match) {
            const {value} = match.groups;
            const format = Format.match(value);
            if (format) return new FormatTerm(format);
        }
    }

    filter(card: DeckCard): boolean {
        return card.is_legal(this.format);
    }

    to_string(): string {
        return `f:${this.format}`;
    }
}
