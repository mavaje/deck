import {Action} from "./action";
import {DeckCard, DisplayConfig} from "../deck-card";
import {Deck} from "../deck";

export class CardEditName extends Action {

    private old_name: string;
    private old_display: DisplayConfig;
    private reset_card: boolean;

    constructor(
        private card: DeckCard,
        private name: string,
        private display: DisplayConfig = card.display,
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
        this.old_name = card.name;
        this.old_display = card.display;
        card.name = name;
        card.display = display;
    }

    post_action(): void {
        const {card, reset_card} = this;
        if (reset_card) {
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

    is_noop(): boolean {
        return this.name === this.card.name;
    }
}
