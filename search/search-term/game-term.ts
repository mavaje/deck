import {DeckCard} from "../../deck-card";
import {Game} from "../../game";
import {SearchTerm, SearchTermOperator} from "./search-term";

export class GameTerm extends SearchTerm<Game> {
    static keys = ['game'];
    static operators: SearchTermOperator[] = [':', '='];

    static parse_value(value: string): Game {
        return Game.match(value);
    }

    filter(card: DeckCard): boolean {
        return this.negate !== card.is_available(this.value);
    }
}
