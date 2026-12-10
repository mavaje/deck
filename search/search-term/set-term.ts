import {DeckCard} from "../../deck-card";
import {SearchTerm, SearchTermOperator} from "./search-term";
import {API} from "../../scryfall/api";

export class SetTerm extends SearchTerm<string[]> {
    static keys = ['s', 'set', 'e', 'edition'];
    static operators: SearchTermOperator[] = [':', '='];

    static parse_value(value: string): string[] {
        return this.strip_quotes(value)
            .split(',')
            .map(set => API.SETS.normalise(set));
    }

    filter(card: DeckCard): boolean {
        return this.negate !== this.value.includes(card.card?.set ?? card.set);
    }
}
