import {DeckCard} from "../../deck-card";
import {IsTerm} from "./is-term";

export class NotTerm extends IsTerm {
    static keys = ['not'];

    filter(card: DeckCard): boolean {
        return !super.filter(card);
    }
}
