import {Action} from "./action";
import {DeckCard} from "../deck-card";
import {Deck} from "../deck";

export class CardEditFields extends Action {

    private old_fields: Partial<DeckCard>;

    constructor(
        private card: DeckCard,
        private fields: Partial<DeckCard>,
    ) {
        super();
    }

    can_replace(action: Action): boolean {
        return action instanceof CardEditFields
            && action.card === this.card
            && Object.keys(action.fields).join(',')
                === Object.keys(this.fields).join(',');
    }

    message(): string {
        return `Set card ${Object.entries(this.fields)
            .map(([key, value]) => `${key} to ${value}`)
            .join(', ')}`;
    }

    execute(): void {
        const {card, fields} = this;
        this.old_fields = {};
        Object.keys(fields).forEach(key => this.old_fields[key] = card[key]);
        Object.assign(card, fields);
        if (([
            'name',
            'set',
            'collector_number',
            'language',
        ] as (keyof DeckCard)[]).some(field => field in fields)) {
            if ('language' in fields) {
                card.name = card.front_face().card_name({name_key: 'name'});
            }
            card.reload(Deck.CURRENT.game)
                .then(() => card.render_hooks());
        }
        card.render_hooks();
    }

    reverse(): Action {
        return new CardEditFields(
            this.card,
            this.old_fields,
        );
    }

    is_noop(): boolean {
        return Object.entries(this.fields)
            .every(([key, value]) => this.card[key] === value);
    }
}
