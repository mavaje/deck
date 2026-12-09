import {Designation} from "./designation";
import {DeckCard} from "../deck-card";
import {normalise} from "../text";
import type {LocalisationKey} from "../localisation/localisation";
import {Deck} from "../deck";

export class Zone extends Designation {
    protected static prefix: string = 'zone';

    static vanguard = new Zone('Vanguard', ['vanguard'], {cards: 1, copy_limit: 1, card_types: ['Vanguard'], expanded: true});
    static conspiracy = new Zone('Conspiracy', ['conspiracy'], {card_types: ['Conspiracy'], expanded: true});
    static hero = new Zone('Hero', ['hero'], {cards: 1, copy_limit: 1, card_types: ['Hero'], expanded: true});
    static commander = new Zone('Commander', ['cmdr', 'commanders', 'brawlers', 'oathbreakers', 'signature spells'], {expanded: true});
    static companion = new Zone('Companion', ['cmpn', 'companions'], {expanded: true, filters: [card => card.has_keyword('Companion')]});
    static deck = new Zone('Deck', ['main', 'main board', 'main deck']);
    static sideboard = new Zone('Sideboard', ['sb', 'side board', 'side']);
    static stickers = new Zone('Sticker Deck', ['stickers'], {cards: [10], copy_limit: 1, card_types: ['Stickers']});
    static attractions = new Zone('Attraction Deck', ['attractions'], {cards: 10, copy_limit: 1, card_types: ['Artifact - Attraction']});
    static contraptions = new Zone('Contraption Deck', ['contraptions'], {cards: [15], copy_limit: 1, card_types: ['Artifact - Contraption']});
    static planar = new Zone('Planar Deck', ['planar', 'planes'], {cards: [15], copy_limit: 1, card_types: ['Plane', 'Phenomenon']});
    static schemes = new Zone('Scheme Deck', ['schemes', 'archenemy'], {cards: [20], copy_limit: 2, card_types: ['Scheme']});
    static tokens = new Zone('Tokens', ['tokens', 'emblems', 'dungeons'], {card_types: ['Token', 'Emblem', 'Dungeon', 'Card']});
    static maybeboard = new Zone('Maybeboard', ['mb', 'maybe board', 'maybe']);
    static acquireboard = new Zone('Acquireboard', ['ab', 'acquire', 'acquire board']);

    static DEFAULT = this.deck;

    static STARTING_DECK = [
        this.commander,
        this.deck,
    ];

    static STANDARD = [
        this.commander,
        this.companion,
        this.deck,
        this.sideboard,
    ];

    cards: number | [number, number?] = [0];
    copy_limit: number = null;
    card_types: string[] = null;
    expanded: boolean = false;
    filters: ((card: DeckCard) => boolean)[] = [];

    constructor(
        public name: string,
        public codes: string[],
        public config: Partial<Zone> = {},
    ) {
        super(name, codes);
        Object.assign(this, config);

        if (this.card_types) {
            this.filters.push(card => !card.card || this.card_types.some(type => {
                const [card_type, subtype] = type.split(' - ');
                return (card.is_supertype(card_type) || card.is_card_type(card_type))
                    && (!subtype || card.is_type(subtype));
            }));
        }
    }

    l10n_key(): LocalisationKey {
        if (this === Zone.commander && Deck.CURRENT?.format?.has_oathbreaker) {
            return 'zone.oathbreaker';
        }

        return super.l10n_key();
    }

    is_default(): boolean {
        return this === Zone.DEFAULT;
    }

    min_cards(): number {
        return (Array.isArray(this.cards)
            ? this.cards[0]
            : this.cards) ?? 0;
    }

    max_cards(): number {
        return (Array.isArray(this.cards)
            ? this.cards[1]
            : this.cards) ?? Infinity;
    }

    regexp(code: string): RegExp {
        return new RegExp(`^(${
            normalise(code)
                .replaceAll(' ', '.?')
                .replaceAll(/s$/g, 's?')
        })({top})?$`, 'i');
    }

    can_include(card: DeckCard): boolean {
        return this.filters.every(filter => filter(card));
    }

    has_filter(): boolean {
        return this.filters.length > 0;
    }

    static default_for(card: DeckCard): Zone {
        for (const zone of this.all()) {
            if (zone.has_filter() && zone.can_include(card)) {
                return zone;
            }
        }

        return Zone.deck;
    }
}
