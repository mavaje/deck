import {Intersection} from "./search-term/intersection";
import {SearchTerm} from "./search-term/search-term";
import {Union} from "./search-term/union";
import {UnknownTerm} from "./search-term/unknown-term";
import {FormatTerm} from "./search-term/format-term";
import {GameTerm} from "./search-term/game-term";
import {ColorIdentityTerm} from "./search-term/color-identity-term";

export class SearchParser {

    static parse(query: string): SearchTerm {
        const tokens = SearchParser.tokenise(query);
        return SearchParser.parse_tokens(tokens);
    }

    static tokenise(query: string): string[] {
        return [...query.matchAll(new RegExp([
            '\\(',
            '\\)',
            '(-?[a-z]+(!=|<=|>=|[:=<>]))?("[^"]*"|\'[^\']*\'|`[^`]*`|\\\\/([^\\\\\\\\/]|\\\\\\\\.)*\\\\/)',
            '\\S*[^\\s()]',
        ].join('|'), 'gi'))]
            .map(match => match[0]);
    }

    static parse_tokens(tokens: string[]): SearchTerm {
        let terms: SearchTerm[] = [];

        let token: string;
        parsing:
        while (token = tokens.shift()) {
            switch (token.toLowerCase()) {
                case '(':
                    terms.push(SearchParser.parse_tokens(tokens));
                    break;

                case ')':
                    break parsing;

                case 'and':
                    break;

                case 'or':
                    const previous = Intersection.of(terms);
                    const next = SearchParser.parse_tokens(tokens);
                    return Union.of([previous, next]);

                default:
                    terms.push(SearchParser.parse_term(token));
            }
        }

        return Intersection.of(terms);
    }

    static parse_term(term: string): SearchTerm {
        for (const Term of [
            ColorIdentityTerm,
            FormatTerm,
            GameTerm,
        ]) {
            const search_term = Term.parse(term);
            if (search_term) return search_term;
        }

        return new UnknownTerm(term);
    }
}
