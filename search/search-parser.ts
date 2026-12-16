import {Intersection} from "./search-term/intersection";
import {SearchQuery} from "./search-term/search-query";
import {Union} from "./search-term/union";
import {FormatTerm} from "./search-term/format-term";
import {GameTerm} from "./search-term/game-term";
import {ColorIdentityTerm} from "./search-term/color-identity-term";
import {NegatedTerm} from "./search-term/negated-term";
import {ColorTerm} from "./search-term/color-term";
import {TypeTerm} from "./search-term/type-term";
import {NameTerm} from "./search-term/name-term";
import {UnknownTerm} from "./search-term/unknown-term";
import {SetTerm} from "./search-term/set-term";
import {PowerTerm} from "./search-term/power-term";
import {ToughnessTerm} from "./search-term/toughness-term";
import {LanguageTerm} from "./search-term/language-term";
import {OracleTerm} from "./search-term/oracle-term";
import {CollectorNumberTerm} from "./search-term/collector-number-term";
import {IncludeTerm} from "./search-term/include-term";
import {UniqueTerm} from "./search-term/unique-term";
import {OracleIdTerm} from "./search-term/oracle-id-term";
import {IsTerm} from "./search-term/is-term";
import {NotTerm} from "./search-term/not-term";
import {SetTypeTerm} from "./search-term/set-type-term";

export class SearchParser {

    static parse(query: string): SearchQuery {
        const tokens = SearchParser.tokenise(query);
        return SearchParser.parse_tokens(tokens);
    }

    static tokenise(query: string): string[] {
        return [...query.matchAll(new RegExp([
            '-?\\(',
            '\\)',
            '(-?[a-z]+(!=|<=|>=|[:=<>])|!)?("[^"]*"|\'[^\']*\'|`[^`]*`)',
            '(-?[a-z]+[:=])?(\\\\/([^\\\\\\\\/]|\\\\\\\\.)*\\\\/)',
            '\\S*[^\\s()]',
        ].join('|'), 'gi'))]
            .map(match => match[0]);
    }

    static parse_tokens(tokens: string[]): SearchQuery {
        let query: SearchQuery[] = [];

        let token: string;
        parsing:
        while (token = tokens.shift()) {
            switch (token.toLowerCase()) {
                case '(':
                    query.push(SearchParser.parse_tokens(tokens));
                    break;

                case '-(':
                    query.push(new NegatedTerm(SearchParser.parse_tokens(tokens)));
                    break;

                case ')':
                    break parsing;

                case 'and':
                    break;

                case 'or':
                    return Union.of([
                        Intersection.of(query),
                        SearchParser.parse_tokens(tokens),
                    ]);

                default:
                    query.push(SearchParser.parse_term(token));
            }
        }

        return Intersection.of(query);
    }

    static parse_term(term: string): SearchQuery {
        for (const Term of [
            CollectorNumberTerm,
            ColorIdentityTerm,
            ColorTerm,
            FormatTerm,
            GameTerm,
            IncludeTerm,
            LanguageTerm,
            NameTerm,
            OracleIdTerm,
            OracleTerm,
            PowerTerm,
            SetTerm,
            SetTypeTerm,
            ToughnessTerm,
            TypeTerm,
            IsTerm,
            NotTerm,
            UniqueTerm,
            UnknownTerm,
        ]) {
            const search_term = Term.parse(term);
            if (search_term) return search_term;
        }

        return NameTerm.parse_naked(term);
    }
}
