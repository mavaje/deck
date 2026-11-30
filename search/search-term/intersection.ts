import {SearchQuery} from "./search-query";
import {DeckCard} from "../../deck-card";

export class Intersection extends SearchQuery {
    constructor(public terms: SearchQuery[] = []) {
        super();
        this.terms = this.terms.flatMap(term => term instanceof Intersection ? term.terms : [term]);
    }

    static of(terms: SearchQuery[]): SearchQuery {
        terms = terms.filter(Boolean);
        return terms.length > 1
            ? new Intersection(terms)
            : terms[0] ?? null;
    }

    can_filter(): boolean {
        return this.terms.every(term => term.can_filter());
    }

    filter(card: DeckCard): boolean {
        return this.terms.every(term => term.filter(card));
    }

    to_string(): string {
        return this.terms.map(term => term.to_string(true)).join(' ');
    }
}
