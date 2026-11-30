import {SearchTerm} from "./search-term";
import {DeckCard} from "../../deck-card";
import {Game} from "../../game";

export class GameTerm extends SearchTerm {
    constructor(public game: Game) {
        super();
    }

    static parse(term: string) {
        const match = term.match(/^game[:=](?<value>.+)$/i);
        if (match) {
            const {value} = match.groups;
            const game = Game.match(value);
            if (game) return new GameTerm(game);
        }
    }

    filter(card: DeckCard): boolean {
        return card.is_available(this.game);
    }

    to_string(): string {
        return `game:${this.game}`;
    }
}
