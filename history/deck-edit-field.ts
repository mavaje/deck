import {Action} from "./action";
import {Deck} from "../deck";

export class DeckEditField<K extends keyof Deck & string> extends Action {

    private deck: Deck = Deck.CURRENT;
    private old_value: Deck[K];

    constructor(
        private field: K,
        private value: Deck[K],
    ) {
        super();
    }

    message(): string {
        return `Set deck ${this.field} to ${this.value}`;
    }

    execute(): void {
        const {deck, field, value} = this;
        this.old_value = Deck.CURRENT[field];
        deck[field] = value;
    }

    post_action() {
        const {deck, field} = this;
        deck.render_hooks();
        if (field === 'game') {
            deck.load();
        }
    }

    reverse(): Action {
        return new DeckEditField(
            this.field,
            this.old_value,
        );
    }

    is_noop(): boolean {
        const {field, value} = this;
        return value === Deck.CURRENT[field];
    }
}
