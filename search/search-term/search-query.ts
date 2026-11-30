import {DeckCard} from "../../deck-card";

export abstract class SearchQuery {
    can_filter(): boolean {
        return true;
    }

    toString(): string {
        return this.to_string();
    }

    abstract filter(card: DeckCard): boolean;
    abstract to_string(bracket?: boolean): string;
}
