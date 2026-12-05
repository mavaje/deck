import {Rarity as CardRarity} from "../scryfall/types";
import {MTG_COLORS} from "../color";
import {CardClassifier} from "./card-classifier";
import {DeckCard} from "../deck-card";
import {Group} from "./group";
import {LocalisationKey} from "../localisation/localisation";

const RARITIES: Record<CardRarity, Partial<Group>> = {
    common: {l10n: 'rarity.common'},
    uncommon: {l10n: 'rarity.uncommon', color: [MTG_COLORS.silver]},
    rare: {l10n: 'rarity.rare', color: [MTG_COLORS.yellow]},
    mythic: {l10n: 'rarity.mythic', color: [MTG_COLORS.red]},
    special: {l10n: 'rarity.special', color: [MTG_COLORS.purple]},
    bonus: {l10n: 'rarity.bonus', color: [MTG_COLORS.orange]},
};

export class Rarity extends CardClassifier<string> {
    static name_l10n: LocalisationKey = 'rarity';

    groups(): Group<string>[] {
        return this.group_by(
            card => card.card?.rarity,
            undefined,
            Object.fromEntries(Object.entries(RARITIES)
                .map(([key, group]) => [key, new Group({value: key, ...group})])),
        );
    }

    compare(a: DeckCard, b: DeckCard): number {
        return this.compare_card_index(a, b, card => card.card?.rarity, Object.keys(RARITIES));
    }
}
