import {DeckCard} from "../../deck-card";
import {SearchTerm} from "./search-term";

export class UnknownTerm extends SearchTerm<string> {
    static keys = ['.+'];

    can_filter(): boolean {
        return false;
    }

    filter(card: DeckCard): boolean {
        return false;
    }

    static parse_value(value: string): string {
        return value;
    }
}
