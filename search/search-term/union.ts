import {SearchQuery} from "./search-query";
import {DeckCard} from "../../deck-card";

export class Union extends SearchQuery {
    constructor(public terms: SearchQuery[] = []) {
        super();
        this.terms = this.terms.flatMap(term => term instanceof Union ? term.terms : [term]);
    }

    static of(terms: SearchQuery[]): SearchQuery {
        terms = terms.filter(Boolean);
        return terms.length > 1
            ? new Union(terms)
            : terms[0] ?? null;
    }

    can_filter(): boolean {
        return this.terms.every(term => term.can_filter());
    }

    filter(card: DeckCard): boolean {
        return this.terms.some(term => term.filter(card));
    }

    to_string(bracket: boolean = false): string {
        const string = this.terms.map(term => term.to_string()).join(' or ');
        return bracket && this.terms.length > 1 ? `(${string})` : string;
    }
}
