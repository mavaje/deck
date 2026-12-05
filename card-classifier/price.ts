import {CardClassifier} from "./card-classifier";
import {DeckCard} from "../deck-card";
import {LocalisationKey} from "../localisation/localisation";

export class PriceUSD extends CardClassifier {
    static name_l10n: LocalisationKey = 'price.usd';

    compare(a: DeckCard, b: DeckCard): number {
        return this.compare_card_number(a, b, card => Number.parseFloat(card.card?.prices?.usd));
    }
}

export class PriceEUR extends CardClassifier {
    static name_l10n: LocalisationKey = 'price.eur';

    compare(a: DeckCard, b: DeckCard): number {
        return this.compare_card_number(a, b, card => Number.parseFloat(card.card?.prices?.eur));
    }
}

export class PriceTIX extends CardClassifier {
    static name_l10n: LocalisationKey = 'price.tix';

    compare(a: DeckCard, b: DeckCard): number {
        return this.compare_card_number(a, b, card => Number.parseFloat(card.card?.prices?.tix));
    }
}
