import {l10n_attributes, LocalisationKey, localise} from "../localisation/localisation";
import {HTML} from "./xml";
import {Dropdown} from "./dropdown";
import {Language} from "../designation/language";
import {is_nullish} from "../value";

export class DropdownOption<T = any> {
    label?: string;
    input_value?: string;
    l10n?: LocalisationKey;
    l10n_iv?: LocalisationKey;
    value?: T;
    discouraged?: boolean;
    disabled?: boolean;
    element?: HTMLDivElement;

    constructor(
        private dropdown: Dropdown,
        option: Partial<DropdownOption>,
    ) {
        Object.assign(this, option);
        this.update();
    }

    update(): void {
        this.label = localise(this.l10n)
            ?? this.label
            ?? `${this.value}`;

        this.input_value ??= localise(this.l10n_iv);
        if (is_nullish(this.input_value)) {
            this.input_value = this.label;
            this.l10n_iv = this.l10n;
        }

        this.element?.classList.toggle('selected', this.is_selected());
    }

    render(i: number, split_by: string): HTMLDivElement {
        const content: (string | HTMLElement)[] = [];
        if (split_by && !this.l10n) {
            this.label.split(split_by)
                .forEach((part, i) => {
                    if (i > 0) content.push(split_by);
                    content.push(HTML.span(
                        {lang: Language.detect_font(part)?.code()},
                        part,
                    ));
                });
        } else {
            content.push(HTML.span(
                l10n_attributes(this.l10n),
                this.label,
            ));
        }

        return this.element = HTML.div({
            id: `${this.dropdown.input.id}-dropdown-option-${i}`,
            class: [
                'option',
                this.discouraged && 'discouraged',
                this.disabled && 'disabled',
                this.is_selected() && 'selected',
            ],
            onclick: !this.disabled && (() => this.dropdown.select(this, true)),
        }, content);
    }

    is_selected(): boolean {
        if (this.input_value === this.dropdown.input.value) {
            return true;
        }

        if (this.l10n_iv) {
            return this.l10n_iv === this.dropdown.input.dataset.l10nValue;
        }

        return false;
    }
}
