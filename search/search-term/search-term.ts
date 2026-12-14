import {SearchQuery} from "./search-query";
import {is_nullish} from "../../value";

export type SearchTermOperator = ':' | '=' | '!=' | '<' | '>' | '<=' | '>=';

export abstract class SearchTerm<T = unknown> extends SearchQuery {
    static keys: string[];
    static operators: SearchTermOperator[] = [':', '=', '!=', '<', '>', '<=', '>='];
    static default_operator: SearchTermOperator = '=';

    constructor(
        public value: T,
        public operator: SearchTermOperator = ':',
        public negate: boolean = false,
        public key?: string,
    ) {
        super();
        this.key ??= (this.constructor as typeof SearchTerm).keys[0];
    }

    current_operator(): SearchTermOperator {
        return this.operator === ':'
            ? (this.constructor as typeof SearchTerm).default_operator
            : this.operator;
    }

    compare(card_value: T): boolean {
        if (is_nullish(card_value)) return false;

        switch (this.current_operator()) {
            case '=':
                return card_value === this.value;
            case '!=':
                return card_value !== this.value;
            case '<':
                return card_value < this.value;
            case '>':
                return card_value > this.value;
            case '<=':
                return card_value <= this.value;
            case '>=':
                return card_value >= this.value;
        }
    }

    value_string(): string {
        return `${this.value}`;
    }

    to_string(): string {
        return [
            this.negate ? '-' : '',
            this.key,
            this.operator,
            this.value_string(),
        ].join('');
    }

    static parse(term: string): SearchQuery {
        const regexp = new RegExp(
            `^(?<negate>-)?(?<key>${
                this.keys.join('|')
            })(?<operator>${
                this.operators.join('|')
            })(?<value>.+)$`,
            'i',
        );

        const match = term.match(regexp);
        if (match) {
            let {negate, key, operator, value} = match.groups;

            return this.from_string(
                value,
                operator as SearchTermOperator,
                Boolean(negate),
                key,
            );
        }

        return null;
    }

    static from_string(
        value: string,
        operator?: SearchTermOperator,
        negate: boolean = false,
        key?: string,
    ) {
        value = this.parse_value(value);

        return !is_nullish(value)
            ? new (this as any)(
                value,
                operator,
                negate,
                key,
            )
            : null;
    }

    static parse_value(value: string): any {
        return value;
    }

    static strip_quotes(string: string): string {
        const string_match = string.match(/^"(.+)"$/)
            ?? string.match(/^'(.+)'$/)
            ?? string.match(/^`(.+)`$/);

        return string_match?.[1] ?? string;
    }
}
