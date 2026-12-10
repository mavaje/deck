import {DeckCard} from "../../deck-card";
import {SearchTerm, SearchTermOperator} from "./search-term";
import {Language} from "../../designation/language";

export class LanguageTerm extends SearchTerm<Language> {
    static keys = ['lang', 'language'];
    static operators: SearchTermOperator[] = [':', '='];

    static any() {
        return new LanguageTerm(null);
    }

    static parse_value(value: string): Language {
        return Language.match(value);
    }

    value_string(): string {
        return `${this.value ?? 'any'}`;
    }

    filter(card: DeckCard): boolean {
        return this.negate !== (!this.value || this.value.code() === card.card.lang);
    }
}
