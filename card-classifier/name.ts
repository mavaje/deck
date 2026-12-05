import {CardClassifier} from "./card-classifier";
import {DeckCard} from "../deck-card";
import {LocalisationKey} from "../localisation/localisation";

export class Name extends CardClassifier {
    static name_l10n: LocalisationKey = 'card-name';

    compare(a: DeckCard, b: DeckCard): number {
        return this.compare_card_string(a, b, (_, card) => card
            .display_name());
    }
}
