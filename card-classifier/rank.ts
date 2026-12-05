import {CardClassifier} from "./card-classifier";
import {DeckCard} from "../deck-card";
import {LocalisationKey} from "../localisation/localisation";

export class RankEDHREC extends CardClassifier {
    static name_l10n: LocalisationKey = 'rank.edhrec';

    compare(a: DeckCard, b: DeckCard): number {
        return this.compare_card_number(a, b, card => card.card?.edhrec_rank);
    }
}

export class RankPenny extends CardClassifier {
    static name_l10n: LocalisationKey = 'rank.penny';

    compare(a: DeckCard, b: DeckCard): number {
        return this.compare_card_number(a, b, card => card.card?.penny_rank);
    }
}
