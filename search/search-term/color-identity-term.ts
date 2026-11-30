import {DeckCard} from "../../deck-card";
import {ColorSet} from "../../color-set";
import {ColorTerm} from "./color-term";
import {SearchTermOperator} from "./search-term";

export class ColorIdentityTerm extends ColorTerm {
    static keys = ['id', 'identity'];
    static default_operator: SearchTermOperator = '<=';

    color_sets(card: DeckCard): ColorSet[] {
        return [card.color_identity()];
    }
}
