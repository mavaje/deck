import {Action} from "./action";
import {DeckCard, DisplayConfig} from "../deck-card";
import {Language} from "../designation/language";
import {Deck} from "../deck";

export class CardEditName extends Action {

    private old_values: Partial<DeckCard>;
    private reset_card: boolean;

    constructor(
        private card: DeckCard,
        private name: string,
        private display: DisplayConfig = {...card.display},
    ) {
        super();
    }

    can_replace(action: Action): boolean {
        return action instanceof CardEditName
            && action.card === this.card;
    }

    message(): string {
        return `Setting card name to "${this.name}"`;
    }

    execute(): void {
        const {card, name, display} = this;
        this.reset_card = !(name in card.name_map());
        this.old_values = {
            name: card.name,
            set: card.set,
            collector_number: card.collector_number,
            language: card.language,
            display: card.display,
        };
        card.name = name;
        Object.assign(card.display, display);
        if (this.reset_card) {
            card.set = null;
            card.collector_number = null;
            card.language = Language.DEFAULT;
            card.display = {
                face_id: null,
                name_key: 'name',
                token_name: false,
                ligatures: false,
            };
            card.reload(Deck.CURRENT.game)
                .then(() => card.render_hooks());
        }
        card.render_hooks();
    }

    reverse(): Action {
        return new RevertCardName(
            this.card,
            this.old_values,
            this.reset_card,
            this.name,
            this.display,
        );
    }

    is_noop(): boolean {
        return this.name === this.card.name
            && JSON.stringify(this.display) === JSON.stringify(this.card.display);
    }
}

class RevertCardName extends Action {

    constructor(
        private card: DeckCard,
        private values: Partial<DeckCard>,
        private was_reset: boolean,
        private old_name: string,
        private old_display: DisplayConfig,
    ) {
        super();
    }

    message(): string {
        return `Revert card name`;
    }

    execute(): void {
        const {card, values, was_reset} = this;
        Object.assign(card, values);
        if (was_reset) {
            card.reload(Deck.CURRENT.game)
                .then(() => card.render_hooks());
        }
        card.render_hooks();
    }

    reverse(): Action {
        return new CardEditName(
            this.card,
            this.old_name,
            this.old_display,
        );
    }
}
