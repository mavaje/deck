import {SearchQuery} from "./search-query";
import {DeckCard} from "../../deck-card";

export class Intersection extends SearchQuery {
    constructor(public terms: SearchQuery[] = []) {
        super();
    }

    static of(terms: SearchQuery[]): SearchQuery {
        terms = terms.filter(Boolean);
        return terms.length > 1
            ? new Intersection(terms.flatMap(term => term instanceof Intersection ? term.terms : [term]))
            : terms[0] ?? null;
    }

    can_filter(): boolean {
        return this.terms.some(term => term.can_filter());
    }

    filter(card: DeckCard): boolean {
        return this.terms
            .filter(term => term.can_filter())
            .every(term => term.filter(card));
    }

    to_string(): string {
        return this.terms
            .map(term => term.to_string(true))
            .filter(Boolean)
            .join(' ');
    }
}
