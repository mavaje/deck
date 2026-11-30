import {SearchQuery} from "./search-query";
import {DeckCard} from "../../deck-card";

export class NegatedTerm extends SearchQuery {
    constructor(public term: SearchQuery) {
        super();
    }

    can_filter(): boolean {
        return this.term.can_filter();
    }

    filter(card: DeckCard): boolean {
        return !this.term.filter(card);
    }

    to_string(bracket?: boolean): string {
        return `-${this.term.to_string(bracket)}`;
    }
}
