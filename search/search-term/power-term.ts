import {DeckCard} from "../../deck-card";
import {NumericTerm} from "./numeric-term";

export class PowerTerm extends NumericTerm {
    static keys = ['pow', 'power'];

    filter(card: DeckCard): boolean {
        return this.negate !== card.all_faces()
            .some(face => this.compare(NumericTerm.parse_value(face.power())));
    }
}
