import {DeckCard} from "../../deck-card";

export abstract class SearchTerm {
    is_valid(): boolean {
        return true;
    }

    abstract filter(card: DeckCard): boolean;
    abstract to_string(bracket?: boolean): string;
}
