import {DeckCard} from "../../deck-card";
import {RegexpTerm} from "./regexp-term";
import {SearchTermOperator} from "./search-term";

export class NameTerm extends RegexpTerm {
    static keys = ['name'];

    constructor(
        public value: string | RegExp,
        public operator: SearchTermOperator = ':',
        public parity: boolean = true,
        public key?: string,
        public exact: boolean = false,
    ) {
        super(value, operator, parity, key);
    }

    value_string(): string {
        return `"${this.value}"`;
    }

    to_string(): string {
        if (this.exact) {
            return (this.parity ? '!' : '-!') + this.value_string();
        } else {
            return [
                this.parity ? '' : '-',
                this.key,
                this.key && this.operator,
                this.value_string(),
            ].filter(Boolean).join('');
        }
    }

    filter(card: DeckCard): boolean {
        return this.parity === Object.keys(card.name_face_map())
            .some(name => this.value instanceof RegExp
                ? this.value.test(name)
                : this.exact
                    ? name.toLowerCase() === this.value
                    : name.toLowerCase().includes(this.value));
    }

    static parse_naked(term: string): NameTerm {
        const match = term.match(new RegExp(`^(?<negate>-)?(?<exact>!)?(?<value>.+)$`, 'i'));

        return new NameTerm(
            this.parse_value(match.groups.value),
            undefined,
            !match.groups.negate,
            undefined,
            Boolean(match.groups.exact),
        );
    }
}
