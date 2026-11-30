import {SearchTerm} from "./search-term";
import {DeckCard} from "../../deck-card";

export class Intersection extends SearchTerm {
    constructor(public terms: SearchTerm[] = []) {
        super();
        this.terms = this.terms.flatMap(term => term instanceof Intersection ? term.terms : [term]);
    }

    static of(terms: SearchTerm[]): SearchTerm {
        terms = terms.filter(Boolean);
        return terms.length > 1
            ? new Intersection(terms)
            : terms[0] ?? null;
    }

    is_valid(): boolean {
        return this.terms.every(term => term.is_valid());
    }

    filter(card: DeckCard): boolean {
        return this.terms.every(term => term.filter(card));
    }

    to_string(): string {
        return this.terms.map(term => term.to_string(true)).join(' ');
    }
}
