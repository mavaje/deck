import {SearchTerm} from "./search-term";
import {DeckCard} from "../../deck-card";
import {ColorSet} from "../../color-set";

export class ColorIdentityTerm extends SearchTerm {
    constructor(
        public op: string = ':',
        public value: number | ColorSet,
    ) {
        super();
    }

    static parse(term: string) {
        const match = term.match(/^(id|identity)(?<op>!=|<=|>=|[:=<>])(?<value>.+)$/i);
        if (match) {
            let {op, value} = match.groups;

            value = value.replaceAll(/[^0-9A-Z]/gi, '');

            if (value.match(/^[0-5]$/)) {
                const num = Number.parseInt(value);
                return new ColorIdentityTerm(op, num);
            } else {
                const id = ColorSet.from_name(value);
                return id
                    ? new ColorIdentityTerm(op, id)
                    : null;
            }
        }
    }

    filter(card: DeckCard): boolean {
        if (typeof this.value === 'number') {
            switch (this.op) {
                case ':':
                case '=':
                    return card.color_identity().size === this.value;
                case '!=':
                    return card.color_identity().size !== this.value;
                case '<':
                    return card.color_identity().size < this.value;
                case '>':
                    return card.color_identity().size > this.value;
                case '<=':
                    return card.color_identity().size <= this.value;
                case '>=':
                    return card.color_identity().size >= this.value;
            }
        } else {
            switch (this.op) {
                case ':':
                    return card.color_identity().within(this.value);
                case '=':
                    return card.color_identity() === this.value;
                case '!=':
                    return card.color_identity() !== this.value;
                case '<':
                    return card.color_identity().within(this.value) && card.color_identity() !== this.value;
                case '>':
                    return card.color_identity().contains(this.value) && card.color_identity() !== this.value;
                case '<=':
                    return card.color_identity().within(this.value);
                case '>=':
                    return card.color_identity().contains(this.value);
            }
        }
    }

    to_string(): string {
        return `id:${this.value}`;
    }
}
