import {CardClassifier} from "./card-classifier";
import {DeckCard} from "../deck-card";
import {fraction} from "../text";
import {Type} from "./type";
import {Group} from "./group";
import {LocalisationKey} from "../localisation/localisation";

export class ManaValue extends CardClassifier<number> {
    static name_l10n: LocalisationKey = 'mana-value';
    static rest_l10n: LocalisationKey = 'mana-value.none';

    split_by_face: boolean = true;

    groups(): Group<number>[] {
        return this.group_by_face(
            face => face.is_type('Land') ? -1 : face.mana_value(),
            mv => (mv < 0 ? {
                l10n: 'mtg.land',
                value: mv,
                ...Type.TYPE_GROUPS['Land'],
            } : {
                name: `${fraction(mv)}-drop`,
                value: mv,
            }) as Group<number>,
        );
    }

    compare(a: DeckCard, b: DeckCard): number {
        return this.lands_first(a, b)
            || this.compare_card_number(a, b, face => face.mana_value());
    }
}
