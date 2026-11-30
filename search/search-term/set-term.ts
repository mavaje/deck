import {DeckCard} from "../../deck-card";
import {SearchTerm, SearchTermOperator} from "./search-term";
import {API} from "../../scryfall/api";

export class SetTerm extends SearchTerm<string> {
    static keys = ['s', 'set', 'e', 'edition'];
    static operators: SearchTermOperator[] = [':', '='];

    static parse_value(value: string): string {
        return API.SETS.normalise(this.strip_quotes(value));
    }

    filter(card: DeckCard): boolean {
        return this.parity === this.compare(card.card.set);
    }
}
