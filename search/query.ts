import {Intersection} from "./search-term/intersection";
import {CollectorNumberTerm} from "./search-term/collector-number-term";
import {SearchTerm, SearchTermOperator} from "./search-term/search-term";
import {ColorSet} from "../color-set";
import {ColorTerm} from "./search-term/color-term";
import {ColorIdentityTerm} from "./search-term/color-identity-term";
import {Format} from "../format";
import {FormatTerm} from "./search-term/format-term";
import {Game} from "../game";
import {GameTerm} from "./search-term/game-term";
import {Language} from "../designation/language";
import {LanguageTerm} from "./search-term/language-term";
import {NameTerm} from "./search-term/name-term";
import {OracleIdTerm} from "./search-term/oracle-id-term";
import {OracleTerm} from "./search-term/oracle-term";
import {PowerTerm} from "./search-term/power-term";
import {ToughnessTerm} from "./search-term/toughness-term";
import {SetTerm} from "./search-term/set-term";
import {TypeTerm} from "./search-term/type-term";
import {IncludeTerm, IncludeValue} from "./search-term/include-term";
import {UniqueTerm, UniqueValue} from "./search-term/unique-term";
import {is_nullish} from "../value";
import {Union} from "./search-term/union";
import {SearchQuery} from "./search-term/search-query";
import {DeckCard} from "../deck-card";
import {SetTypeTerm} from "./search-term/set-type-term";

type OptionalOperator<T> = [T | string] | [SearchTermOperator, T | string];

export class Query extends SearchQuery {

    private negate_next: boolean = false;

    constructor(
        private query: Intersection | Union = new Intersection()
    ) {
        super();
    }

    or(callback: (query: Query) => void): this {
        const union = new Query(new Union());
        callback(union);
        this.query.terms.push(union.query);
        return this;
    }

    get not(): this {
        this.negate_next = true;
        return this;
    }

    private consume_negate(): boolean {
        const negated = this.negate_next;
        this.negate_next = false;
        return negated;
    }

    private add_term<
        T extends any,
        Q extends SearchTerm<T>,
        A extends any[],
    >(
        term_class: new (
            value: T,
            operator: SearchTermOperator,
            negate: boolean,
            key: string,
            ...args: A
        ) => Q,
        operator_value: OptionalOperator<T>,
        ...args: A
    ): this {
        let [
            operator,
            value,
        ] = {
            1: [undefined, operator_value[0]],
            2: operator_value,
        }[operator_value.length] as [SearchTermOperator, T];

        if (typeof value === 'string') {
            value = (term_class as any as typeof SearchTerm).parse_value(value);
        }

        const negate = this.consume_negate();

        if (!is_nullish(value)) {
            this.query.terms.push(new term_class(
                value,
                operator,
                negate,
                undefined,
                ...args,
            ));
        }

        return this;
    }

    collector_number(collector_number: string): this;
    collector_number(operator: SearchTermOperator, collector_number: string): this;
    collector_number(...args: OptionalOperator<string>): this {
        return this.add_term(
            CollectorNumberTerm,
            args,
        );
    }

    color(color: ColorSet | string): this;
    color(operator: SearchTermOperator, color: ColorSet | string): this;
    color(...args: OptionalOperator<ColorSet>): this {
        return this.add_term(
            ColorTerm,
            args,
        );
    }

    color_identity(color: ColorSet | string): this;
    color_identity(operator: SearchTermOperator, color: ColorSet | string): this;
    color_identity(...args: OptionalOperator<ColorSet>): this {
        return this.add_term(
            ColorIdentityTerm,
            args,
        );
    }

    format(format: Format | string): this {
        return this.add_term(
            FormatTerm,
            [format],
        );
    }

    game(game: Game | string): this {
        return this.add_term(
            GameTerm,
            [game],
        );
    }

    any_language(): this {
        this.query.terms.push(new LanguageTerm(null));
        return this;
    }

    language(language: Language | string): this {
        return this.add_term(
            LanguageTerm,
            [language],
        );
    }

    name(name: string | RegExp, exact: boolean = false): this {
        return this.add_term(
            NameTerm,
            [name],
            exact,
        );
    }

    oracle_id(oracle_id: string): this {
        return this.add_term(
            OracleIdTerm,
            [oracle_id],
        );
    }

    oracle_text(text: string | RegExp): this {
        return this.add_term(
            OracleTerm,
            [text],
        );
    }

    power(power: number | string): this;
    power(operator: SearchTermOperator, power: number | string): this;
    power(...args: OptionalOperator<number>): this {
        return this.add_term(
            PowerTerm,
            args,
        );
    }

    toughness(toughness: number | string): this;
    toughness(operator: SearchTermOperator, toughness: number | string): this;
    toughness(...args: OptionalOperator<number>): this {
        return this.add_term(
            ToughnessTerm,
            args,
        );
    }

    set(set: string): this;
    set(...sets: string[]): this;
    set(...sets: string[]): this {
        sets = sets.filter(Boolean);
        if (sets.length === 0) return this;
        return this.add_term(
            SetTerm,
            [sets],
        );
    }

    set_type(type: string): this {
        return this.add_term(
            SetTypeTerm,
            [type],
        );
    }

    type(type: string | RegExp): this {
        return this.add_term(
            TypeTerm,
            [type],
        );
    }

    include(include: IncludeValue): this {
        return this.add_term(
            IncludeTerm,
            [include],
        );
    }

    unique(unique: UniqueValue): this {
        return this.add_term(
            UniqueTerm,
            [unique],
        );
    }

    can_filter(): boolean {
        return this.query.can_filter();
    }

    filter(card: DeckCard): boolean {
        return this.query.filter(card);
    }

    to_string(): string {
        return this.query.to_string();
    }
}
