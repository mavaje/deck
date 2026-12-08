import {SearchTerm, SearchTermOperator} from "./search-term";

export abstract class RegexpTerm extends SearchTerm<string | RegExp> {
    static operators: SearchTermOperator[] = [':', '='];

    value_string(): string {
        if (this.value instanceof RegExp) {
            return `/${this.value}/`;
        } else {
            return /\s/.test(this.value)
                ? `"${this.value}"`
                : `${this.value}`;
        }
    }

    static parse_value(value: string): string | RegExp {
        // console.log('VALUE: ', value);
        const regexp_match = value.match(/^\/(.+)\/$/);
        if (regexp_match) {
            // console.log(regexp_match);
            return new RegExp(regexp_match[1], 'gi');
        }

        return this.strip_quotes(value).toLowerCase();
    }
}
