import {DeckCard} from "./deck-card";
import {Deck} from "./deck";
import {Format} from "./format";
import {Catalog} from "./scryfall/catalog";
import {words_to_number} from "./text";
import {Zone} from "./designation/zone";
import {RuleBreak} from "./rule-break";

export type DeckErrorType =
    'deck.too-few-cards' |
    'deck.too-many-cards' |
    'deck.breaks-restriction';

export type ZoneErrorType =
    'zone.too-few-cards' |
    'zone.too-many-cards';

export type CardErrorType =
    'card.too-many-copies' |
    'card.unavailable' |
    'card.not-legal' |
    'card.banned' |
    'card.illegal-zone' |
    'card.breaks-color-identity' |
    'card.breaks-restriction';

export type ErrorType = DeckErrorType | ZoneErrorType | CardErrorType;

type BaseError = {
    type: string;
    message: string;
    data?: object;
};

export type DeckError = BaseError & {
    type: DeckErrorType;
};

export type ZoneError = BaseError & {
    type: ZoneErrorType;
    zone: Zone;
};

export type CardError = BaseError & {
    type: CardErrorType;
    cards: DeckCard[];
};

export type Error = DeckError | ZoneError | CardError;

export class DeckValidator {

    private rulebreaks: RuleBreak[] = [];

    constructor(
        private deck: Deck,
    ) {}

    public is_valid(): boolean {
        return this.validate().length === 0;
    }

    public validate(): Error[] {
        const errors: Error[] = [];

        const {game, format} = this.deck;

        if (game) {
            const unavailable_cards = this.deck.filter(card => !card.is_available(game));
            if (unavailable_cards.count() > 0) {
                errors.push({
                    type: 'card.unavailable',
                    message: `These cards are unavailable in ${game.name}`,
                    cards: unavailable_cards,
                });
            }
        }

        const commanders = this.deck.zone(Zone.commander);
        const commander_count = commanders.count();

        const conspiracies = this.deck.zone(Zone.conspiracy);

        this.rulebreaks.push(...commanders.skip_empty().flatMap(card => card.rulebreaks()));
        this.rulebreaks.push(...conspiracies.skip_empty().flatMap(card => card.rulebreaks()));

        if (format) {
            const banned_cards = this.deck
                .zone(...Zone.STANDARD)
                .filter(card => card.legality(format) === 'banned');
            if (banned_cards.count() > 0) {
                errors.push({
                    type: 'card.banned',
                    message: `These cards are banned in this format`,
                    cards: banned_cards,
                });
            }

            const illegal_cards = this.deck
                .zone(...Zone.STANDARD)
                .filter(card => card.legality(format) === 'not_legal');
            if (illegal_cards.count() > 0) {
                errors.push({
                    type: 'card.not-legal',
                    message: `These cards are not legal in this format`,
                    cards: illegal_cards,
                });
            }

            const card_count = this.deck.zone(...Zone.STARTING_DECK).count();
            if (card_count < format.min_cards()) {
                let min_cards = format.min_cards();
                this.rulebreaks.forEach(rulebreak => min_cards -= rulebreak.breaks_deck_min());
                if (card_count < min_cards) {
                    errors.push({
                        type: 'deck.too-few-cards',
                        message: `You have ${card_count} cards, you need at least ${min_cards}`,
                    });
                }
            } else if (card_count > format.max_cards() && !this.rulebreaks.some(rulebreak => rulebreak.breaks_deck_max())) {
                errors.push({
                    type: 'deck.too-many-cards',
                    message: `You have ${card_count} cards, you can have up to ${format.max_cards()}`,
                });
            }

            const sideboard = this.deck.zone(Zone.sideboard);
            if (sideboard.count() > format.sideboard_limit) {
                errors.push({
                    type: 'zone.too-many-cards',
                    message: `You have ${sideboard.count()} cards in your sideboard, you can have up to ${format.sideboard_limit}`,
                    data: {zone: Zone.sideboard.l10n_key(), max: format.sideboard_limit},
                    zone: Zone.sideboard,
                });
            }

            if (format.has_command_zone()) {
                const [
                    commander_1,
                    commander_2,
                ] = commanders.flatten();

                const has_legal_pair = commander_count === 2
                    && (commander_1.allows_second_commander(commander_2, format)
                        || commander_2.allows_second_commander(commander_1, format));

                if (!has_legal_pair) {
                    if (commander_count < 1) {
                        errors.push({
                            type: 'zone.too-few-cards',
                            message: `You must have a commander in this format`,
                            data: {zone: Zone.commander.l10n_key(), min: 1},
                            zone: Zone.commander,
                        });
                    } else if (commander_count > 1) {
                        errors.push({
                            type: 'zone.too-many-cards',
                            message: `You cannot have more than one commander`,
                            data: {zone: Zone.commander.l10n_key(), max: 1},
                            zone: Zone.commander,
                        });
                    } else if (format.has_signature_spell) {
                        errors.push({
                            type: 'zone.too-few-cards',
                            message: `You must have an oathbreaker and a signature spell`,
                            zone: Zone.commander,
                        });
                    }

                    const illegal_commanders = commanders.filter(card => !card.can_command(format));

                    if (illegal_commanders.count() > 0) {
                        errors.push({
                            type: 'card.illegal-zone',
                            message: `These cards cannot be commanders in this format`,
                            cards: illegal_commanders,
                        });
                    }
                }
            } else {
                if (commander_count > 0) {
                    errors.push({
                        type: 'zone.too-many-cards',
                        message: `You cannot have commanders in this format`,
                        data: {zone: Zone.commander.l10n_key(), max: 0},
                        zone: Zone.commander,
                    });
                }
            }
        }

        errors.push(...this.deck.zone(Zone.companion).skip_empty().flatMap(card => this.validate_deck_restrictions(card, format)));
        errors.push(...conspiracies.skip_empty().flatMap(card => this.validate_deck_restrictions(card, format)));

        let color_identity = this.deck.color_identity();
        const color_identity_breaks: DeckCard[] = [];

        this.deck
            .zone(...Zone.STANDARD)
            .map(card => {
            if (color_identity) {
                const additional_break = this.rulebreaks.find(rulebreak => rulebreak.breaks_color_identity(card));
                if (additional_break) {
                    const additional_colors = card.color_identity().difference(color_identity);
                    const additional_color = [...additional_colors][0];
                    if (additional_color) {
                        color_identity = color_identity.plus(additional_color);
                        additional_break.use();
                    }
                }

                if (!color_identity.contains(card.color_identity())
                    && !this.rulebreaks.some(rulebreak => rulebreak.breaks_color_identity(card))
                ) {
                    color_identity_breaks.push(card);
                }
            }
        });

        if (color_identity_breaks.length > 0) {
            errors.push({
                type: 'card.breaks-color-identity',
                message: `This card is not within your commander color identity`,
                cards: color_identity_breaks,
            });
        }

        this.deck
            .zone(...Zone.STANDARD)
            .by_count((count, card) => {
                const max = card.copy_limit(format);
                if (count > max) {
                    errors.push({
                        type: 'card.too-many-copies',
                        message: `You have ${count} of this card, you can only have ${max}`,
                        cards: [card],
                    });
                }
            });

        Zone.all()
            .filter(zone => !Zone.STANDARD.includes(zone))
            .forEach(zone => {
            const zone_cards = this.deck.zone(zone);

            if (zone_cards.count() === 0) return;

            if (zone_cards.count() < zone.min_cards()) {
                errors.push({
                    type: 'zone.too-few-cards',
                    message: `You must have at least ${zone.min_cards()} cards in a ${zone.name.toLowerCase()}`,
                    zone: zone,
                });
            } else if (zone_cards.count() > zone.max_cards()) {
                errors.push({
                    type: 'zone.too-many-cards',
                    message: `You can only have ${zone.max_cards()} cards in a ${zone.name.toLowerCase()}`,
                    zone: zone,
                });
            }

            if (zone.copy_limit) {
                const too_many = zone_cards
                    .filter_by_count(count => count > zone.copy_limit);

                if (too_many.count() > 0) {
                    errors.push({
                        type: 'card.too-many-copies',
                        message: `You have only ${zone.copy_limit} copy of each card in a ${zone.name}`,
                        cards: too_many,
                    });
                }
            }

            if (zone.has_filter()) {
                const wrong_type = zone_cards
                    .filter(card => !zone.can_include(card));

                if (wrong_type.count() > 0) {
                    errors.push({
                        type: 'card.illegal-zone',
                        message: `A ${zone.name} can contain only ${zone.card_types.join(' or ')} cards`,
                        cards: wrong_type,
                    });
                }
            }
        });

        const phenomena = this.deck.zone(Zone.planar)
            .filter(card => card.is_type('Phenomenon'));
        if (phenomena.count() > 2) {
            errors.push({
                type: 'card.too-many-copies',
                message: `You can have up to 2 phenomenon cards in a planar deck`,
                cards: phenomena,
            });
        }

        return errors;
    }

    private validate_deck_restrictions(card: DeckCard, format: Format): Error[] {
        let deck = this.deck.zone(...Zone.STARTING_DECK);

        if (card.has_keyword('Companion')) {
            const companion_match = card.oracle().match(/Companion — (?<ability>[^(]+\.)/);
            if (!companion_match) return [];

            const {ability} = companion_match.groups;

            const mana_value_match = ability.match(/Your starting deck contains only (?<description>cards with ((?<parity>even|odd) )?mana values?( (?<mv>\d+) or (?<dir>less|greater))?(?<lands> and land cards)?)\./);
            if (mana_value_match) {
                const {parity, mv, dir, lands, description} = mana_value_match.groups;

                if (parity) {
                    deck = deck.filter(card => card.front_face().mana_value() % 2 !== (parity === 'even' ? 0 : 1));
                }

                if (mv) {
                    if (dir === 'less') {
                        deck = deck.filter(card => card.front_face().mana_value() > parseInt(mv));
                    } else {
                        deck = deck.filter(card => card.front_face().mana_value() < parseInt(mv));
                    }
                }

                if (lands) {
                    deck = deck.filter(card => !card.is_type('Land'));
                }

                return deck.count() > 0
                    ? [{
                        type: 'card.breaks-restriction',
                        message: `Only ${description} are allowed in a deck with this companion`,
                        cards: deck,
                    }]
                    : [];
            }

            const unique_mana_symbol_match = ability.match(/No card in your starting deck has more than one of the same mana symbol in its mana cost\./);
            if (unique_mana_symbol_match) {
                deck = deck.filter(card => card.card.mana_cost.match(/(\{[^}]+}).*\1/));

                return deck.count() > 0
                    ? [{
                        type: 'card.breaks-restriction',
                        message: `Each card must has unique symbols in its mana cost with this companion`,
                        cards: deck,
                    }]
                    : [];
            }

            if (format) {
                const deck_size_match = ability.match(/Your starting deck contains at least (?<count>\w+|\d+) cards? more than the minimum deck size\./);
                if (deck_size_match) {
                    const {count: count_string} = deck_size_match.groups;
                    let count = words_to_number(count_string) ?? Number.parseInt(count_string);

                    this.rulebreaks.forEach(rulebreak => count -= rulebreak.breaks_deck_min());

                    return deck.count() < format.min_cards() + count
                        ? [{
                            type: 'deck.breaks-restriction',
                            message: `You must have ${count} more cards in a deck with this companion`,
                        }]
                        : [];
                }
            }

            const each_card_match = ability.match(/Each ((?<type>\w+) )?card in your starting deck (?<quality>[^.]+)\./);
            if (each_card_match) {
                const {type, quality} = each_card_match.groups;

                const each_card = `Each ${type ? `${type} ` : ''}card`;

                if (type === 'permanent') {
                    deck = deck.filter(card => card.is_permanent());
                } else {
                    const non_match = type.match(/non(?<type>\w+)/);
                    if (non_match) {
                        deck = deck.filter(card => !card.is_type(non_match.groups.type));
                    } else {
                        deck = deck.filter(card => card.is_type(type));
                    }
                }

                const types_match = quality.match(/is a (?<types>\w+(, (or )?\w+)*) card/);
                if (types_match) {
                    const joined_types = types_match.groups.types;
                    const types = joined_types.split(/, or |, /g);
                    deck = deck.filter(card => !card.is_any_type(types));

                    return deck.count() > 0
                        ? [{
                            type: 'card.breaks-restriction',
                            message: `${each_card} must be a ${joined_types} card with this companion`,
                            cards: deck,
                        }]
                        : [];
                }

                const mv_match = quality.match(/has mana value (?<mv>\d+) or (?<dir>less|greater)/);
                if (mv_match) {
                    const {mv, dir} = mv_match.groups;

                    if (mv) {
                        if (dir === 'less') {
                            deck = deck.filter(card => card.front_face().mana_value() > parseInt(mv));
                        } else {
                            deck = deck.filter(card => card.front_face().mana_value() < parseInt(mv));
                        }
                    }

                    return deck.count() > 0
                        ? [{
                            type: 'card.breaks-restriction',
                            message: `${each_card} must have mana value ${mv} or ${dir}`,
                            cards: deck,
                        }]
                        : [];
                }

                const unique_match = quality.match(/has a different name/);
                if (unique_match) {
                    deck = deck.filter_by_count(count => count > 1);
                    return deck.count() > 0
                        ? [{
                            type: 'card.breaks-restriction',
                            message: `${each_card} must have a different name`,
                            cards: deck,
                        }]
                        : [];
                }

                const shared_type_match = quality.match(/shares a card type/);
                if (shared_type_match) {
                    let types: Set<string> = new Set(Catalog.card_types.all());

                    deck = deck.filter(card => {
                        const card_types = new Set(card.card_types());
                        const intersection = types.intersection(card_types)
                        if (intersection.size > 0) {
                            types = intersection;
                            return false;
                        } else {
                            return true;
                        }
                    });

                    return deck.count() > 0
                        ? [{
                            type: 'card.breaks-restriction',
                            message: `${each_card} must share a card type`,
                            cards: deck,
                        }]
                        : [];
                }

                const activated_ability_match = quality.match(/has an activated ability/);
                if (activated_ability_match) {
                    deck = deck.filter(card => !card.has_activate_ability());

                    return deck.count() > 0
                        ? [{
                            type: 'card.breaks-restriction',
                            message: `${each_card} must have an activated ability`,
                            cards: deck,
                        }]
                        : [];
                }
            }
        } else if (card.is_type('Conspiracy')) {
            const types_match = card.oracle().match(/Your starting deck can't have (?<types>\w+( \w+)*) cards(.$| and)/);
            if (types_match) {
                const joined_types = types_match.groups.types;
                const types = joined_types.split(/ /g);

                deck = deck.filter(card => card.is_type(...types));

                return deck.count() > 0
                    ? [{
                        type: 'card.breaks-restriction',
                        message: `You can't have any ${joined_types} in your deck`,
                        cards: deck,
                    }]
                    : [];
            }
        }

        return [];
    }
}
