import {DeckCard} from "../../deck-card";
import {NumericTerm} from "./numeric-term";

export class ToughnessTerm extends NumericTerm {
    static keys = ['tou', 'toughness'];

    filter(card: DeckCard): boolean {
        return this.parity === card.all_faces()
            .some(face => this.compare(NumericTerm.parse_value(face.toughness())));
    }
}
