import {Action} from "./action";
import {DeckCard} from "../deck-card";
import {Tag} from "../designation/tag";

export class CardEditTags extends Action {

    constructor(
        private card: DeckCard,
        private tag_map: Record<string, boolean>,
    ) {
        super();
    }

    message(): string {
        return `Edit card tags: ${Object.entries(this.tag_map)
            .map(([tag, include]) => (include ? '+' : '-') + tag)
            .join(', ')}`;
    }

    execute(): void {
        const {card, tag_map} = this;
        Object.entries(tag_map)
            .forEach(([tag_name, include]) => {
                if (!tag_name) return;
                const tag = Tag.match_or_new(tag_name);
                if (include) {
                    card.tags.add(tag);
                } else {
                    card.tags.delete(tag);
                }
            });
    }

    post_action() {
        this.card.render_hooks();
    }

    reverse(): Action {
        return new CardEditTags(
            this.card,
            Object.fromEntries(Object.entries(this.tag_map)
                .map(([tag_name, include]) => [tag_name, !include])),
        );
    }

    is_noop(): boolean {
        const {card, tag_map} = this;
        return Object.entries(tag_map)
            .every(([tag_name, include]) => {
                const tag = Tag.match(tag_name);
                return tag_name && include === card.tags.has(tag);
            });
    }
}
