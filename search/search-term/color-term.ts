import {DeckCard} from "../../deck-card";
import {ColorSet} from "../../color-set";
import {SearchTerm, SearchTermOperator} from "./search-term";

export class ColorTerm extends SearchTerm<number | ColorSet> {
    static keys = ['c', 'color'];
    static default_operator: SearchTermOperator = '>=';

    static parse_value(value: string): number | ColorSet {
        value = value.replaceAll(/[^0-9A-Z]/gi, '');

        if (value.match(/^[0-5]$/)) {
            return Number.parseInt(value);
        } else {
            return ColorSet.from_name(value);
        }
    }

    color_sets(card: DeckCard): ColorSet[] {
        return card.all_faces().map(face => face.colors());
    }

    filter(card: DeckCard): boolean {
        return this.color_sets(card)
            .some(colors => {
                if (typeof this.value === 'number') {
                    return this.negate !== this.compare(colors.size);
                } else if (this.value === ColorSet.colors.gold) {
                    const is_multi = colors.size >= 2;
                    const is_gold = colors === ColorSet.colors.gold;
                    return this.negate !== {
                        '=': is_multi || is_gold,
                        '!=': !is_multi && !is_gold,
                        '<': !is_multi && !is_gold,
                        '>': is_multi && !is_gold,
                        '<=': true,
                        '>=': is_multi || is_gold,
                    }[this.current_operator()];
                } else {
                    return this.negate !== {
                        '=': colors === this.value,
                        '!=': colors !== this.value,
                        '<': colors.within(this.value) && colors !== this.value,
                        '>': colors.contains(this.value) && colors !== this.value,
                        '<=': colors.within(this.value),
                        '>=': colors.contains(this.value),
                    }[this.current_operator()];
                }
            });

    }
}
