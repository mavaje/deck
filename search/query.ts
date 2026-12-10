import {Intersection} from "./search-term/intersection";
import {CollectorNumberTerm} from "./search-term/collector-number-term";
import {SearchTermOperator} from "./search-term/search-term";
import {ColorSet} from "../color-set";
import {ColorTerm} from "./search-term/color-term";
import {ColorIdentityTerm} from "./search-term/color-identity-term";
import {Format} from "../format";
import {FormatTerm} from "./search-term/format-term";
import {Game} from "../game";
import {GameTerm} from "./search-term/game-term";

export class Query {
    private query: Intersection = new Intersection();

    color(
        color: ColorSet,
        operator?: SearchTermOperator,
        negate?: boolean,
    ): this {
        this.query.terms.push(new ColorTerm(
            color,
            operator,
            negate,
        ))
        return this;
    }

    color_identity(
        color: ColorSet,
        operator?: SearchTermOperator,
        negate?: boolean,
    ): this {
        this.query.terms.push(new ColorIdentityTerm(
            color,
            operator,
            negate,
        ))
        return this;
    }

    format(
        format: Format,
        negate?: boolean,
    ): this {
        this.query.terms.push(new FormatTerm(
            format,
            undefined,
            negate,
        ))
        return this;
    }

    game(
        game: Game,
        negate?: boolean,
    ): this {
        this.query.terms.push(new GameTerm(
            game,
            undefined,
            negate,
        ))
        return this;
    }

    name(

    ): this {
        return this;
    }

    collector_number(
        collector_number: string,
        operator?: SearchTermOperator,
        negate?: boolean,
    ): this {
        this.query.terms.push(CollectorNumberTerm.from_string(
            collector_number,
            operator,
            negate,
        ))
        return this;
    }

    to_string(): string {
        return this.query.to_string();
    }

    toString(): string {
        return this.to_string();
    }
}
