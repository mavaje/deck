import {SearchTerm} from "./search-term";
import {DeckCard} from "../../deck-card";

export class UnknownTerm extends SearchTerm {
    constructor(public term: string) {
        super();
    }

    is_valid(): boolean {
        return false;
    }

    filter(card: DeckCard): boolean {
        return false;
    }

    to_string(): string {
        return this.term;
    }
}
