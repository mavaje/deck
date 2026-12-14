import {Designation} from "./designation/designation";
import {Range, at_least, range_min, range_max, exactly} from "./range";

export class Format extends Designation {
    protected static prefix: string = 'format';

    public static standard = new Format('standard', {cards: at_least(60), sideboard_limit: 15, copy_limit: 4});
    public static future = new Format('future', {cards: at_least(60), sideboard_limit: 15, copy_limit: 4});
    public static historic = new Format('historic', {cards: at_least(60), sideboard_limit: 15, copy_limit: 4});
    public static timeless = new Format('timeless', {cards: at_least(60), sideboard_limit: 15, copy_limit: 4});
    public static gladiator = new Format('gladiator', {cards: exactly(100), sideboard_limit: 0, copy_limit: 1});
    public static pioneer = new Format('pioneer', {cards: at_least(60), sideboard_limit: 15, copy_limit: 4});
    public static modern = new Format('modern', {cards: at_least(60), sideboard_limit: 15, copy_limit: 4});
    public static legacy = new Format('legacy', {cards: at_least(60), sideboard_limit: 15, copy_limit: 4});
    public static pauper = new Format('pauper', {cards: at_least(60), sideboard_limit: 15, copy_limit: 4});
    public static vintage = new Format('vintage', {cards: at_least(60), sideboard_limit: 15, copy_limit: 4});
    public static penny = new Format('penny', {cards: at_least(60), sideboard_limit: 15, copy_limit: 4});
    public static commander = new Format('commander', {cards: exactly(100), sideboard_limit: 0, copy_limit: 1, has_commander: true});
    public static oathbreaker = new Format('oathbreaker', {cards: exactly(60), sideboard_limit: 0, copy_limit: 1, has_oathbreaker: true, has_signature_spell: true});
    public static standard_brawl = new Format('standard_brawl', {cards: exactly(60), sideboard_limit: 0, copy_limit: 1, has_brawler: true});
    public static brawl = new Format('brawl', {cards: exactly(100), sideboard_limit: 0, copy_limit: 1, has_brawler: true});
    public static competitive_brawl = new Format('competitive_brawl', {cards: exactly(100), sideboard_limit: 0, copy_limit: 1, has_brawler: true});
    public static alchemy = new Format('alchemy', {cards: at_least(60), sideboard_limit: 15, copy_limit: 4});
    public static pauper_commander = new Format('pauper_commander', {cards: exactly(100), sideboard_limit: 0, copy_limit: 1, has_commander: true});
    public static duel = new Format('duel', {cards: at_least(60), sideboard_limit: 15, copy_limit: 4, has_duel_commander: true});
    public static oldschool = new Format('oldschool', {cards: at_least(60), sideboard_limit: 15, copy_limit: 4});
    public static premodern = new Format('premodern', {cards: at_least(60), sideboard_limit: 15, copy_limit: 4});
    public static predh = new Format('predh', {cards: exactly(100), sideboard_limit: 0, copy_limit: 1, has_commander: true});
    public static tlr = new Format('tlr', {cards: at_least(60), sideboard_limit: 15, copy_limit: 4});
    public static kitchen_table = new Format('kitchen_table', {cards: at_least(60), copy_limit: 4, has_scryfall_legality: false});
    public static kitchen_commander = new Format('kitchen_commander', {cards: exactly(100), copy_limit: 1, has_commander: true, has_scryfall_legality: false});

    public cards: Range;
    public sideboard_limit: number = Infinity;
    public copy_limit: number;
    public has_commander: boolean = false;
    public has_duel_commander: boolean = false;
    public has_brawler: boolean = false;
    public has_oathbreaker: boolean = false;
    public has_signature_spell: boolean = false;
    public has_scryfall_legality: boolean = true;

    constructor(code: string, format: Partial<Format> = {}) {
        super(code);
        Object.assign(this, format);
    }

    min_cards(): number {
        return range_min(this.cards);
    }

    max_cards(): number {
        return range_max(this.cards);
    }

    has_command_zone(): boolean {
        return this.has_commander
            || this.has_brawler
            || this.has_oathbreaker;
    }
}
