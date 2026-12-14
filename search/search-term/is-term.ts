import {DeckCard} from "../../deck-card";
import {SearchTerm, SearchTermOperator} from "./search-term";

const IS_MAP = {
    bear: (card: DeckCard) => card.all_faces().some(face => face.mana_value() === 2 && face.power() === '2' && face.toughness() === '2'),
    hybrid: (card: DeckCard) => card.all_faces().some(face => face.all_mana_symbols().some(symbol => /[WUBRG]\/[WUBRG]/.test(symbol))),
    phyrexian: (card: DeckCard) => card.all_faces().some(face => face.all_mana_symbols().some(symbol => /[WUBRG]\/P/.test(symbol))),
    split: (card: DeckCard) => card.is_layout('split'),
    flip: (card: DeckCard) => card.is_layout('flip'),
    transform: (card: DeckCard) => card.is_layout('transform'),
    leveler: (card: DeckCard) => card.is_layout('leveler'),
    // dfc:
    mdfc: (card: DeckCard) => card.is_layout('modal_dfc'),
    meld: (card: DeckCard) => card.is_layout('meld'),
    // meldpart:
    // meldresult:
    commander: (card: DeckCard) => card.can_be_commander(),
    duelcommander: (card: DeckCard) => card.can_be_duel_commander(),
    brawler: (card: DeckCard) => card.can_be_brawler(),
    oathbreaker: (card: DeckCard) => card.can_be_oathbreaker(),
    companion: (card: DeckCard) => card.has_keyword('Companion'),
    partner: (card: DeckCard) => card.has_keyword('Partner'),
    gamechanger: (card: DeckCard) => card.card?.game_changer,
    reserved: (card: DeckCard) => card.card?.reserved,
    foil: (card: DeckCard) => card.card?.finishes?.includes('foil'),
    nonfoil: (card: DeckCard) => card.card?.finishes?.includes('nonfoil'),
    etched: (card: DeckCard) => card.card?.finishes?.includes('etched'),
    glossy: (card: DeckCard) => card.card?.promo_types?.includes('glossy'),
    digital: (card: DeckCard) => !card.card?.games?.includes('paper'),
    alchemy: (card: DeckCard) => card.card?.set_type === 'alchemy',
}

export type IsValue = keyof typeof IS_MAP;

export class IsTerm extends SearchTerm<IsValue> {
    static keys = ['is'];
    static operators: SearchTermOperator[] = [':', '='];

    static parse_value(value: IsValue): IsValue {
        return value;
    }

    can_filter(): boolean {
        return this.value in IS_MAP;
    }

    filter(card: DeckCard): boolean {
        return this.negate !== IS_MAP[this.value](card);
    }
}
