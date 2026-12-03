import {Attributes, HTML} from "./xml";
import {Language} from "../designation/language";
import {LocalisationKey, localise} from "../localisation/localisation";
import {is_nullish} from "../value";

export type OptionEventListener<T> = (option: DropdownOption<T>, input: HTMLInputElement) => any;

export type DropdownAttributes<T> = Attributes<HTMLInputElement, HTMLElementEventMap> & {
    onoptionfocus?: OptionEventListener<T>;
    onoptionselect?: OptionEventListener<T>;
};

export type DropdownOption<T = any> = {
    label?: string;
    input_value?: string;
    l10n?: LocalisationKey;
    l10n_iv?: LocalisationKey;
    value?: T;
    discouraged?: boolean;
    disabled?: boolean;
    element?: HTMLDivElement;
};

export class Dropdown<T = any> {
    input: HTMLInputElement;
    dropdown: HTMLDivElement;

    private on_focus: OptionEventListener<T>;
    private on_select: OptionEventListener<T>;

    private selected: DropdownOption<T> = null;
    private initial_value: string = '';
    private initial_l10n: LocalisationKey = null;

    private clicking: boolean = false;

    constructor(
        attributes: DropdownAttributes<T>,
        private options: DropdownOption<T>[],
    ) {
        this.on_focus = attributes.onoptionfocus;
        this.on_select = attributes.onoptionselect ?? this.on_focus;

        delete attributes.onoptionfocus;
        delete attributes.onoptionselect;

        this.initial_value = attributes.value ?? '';
        this.initial_l10n = attributes.data_l10n ?? null;

        options.forEach(option => {
            option.label ??= localise(option.l10n)
            option.label ??= `${option.value}`;

            option.input_value ??= localise(option.l10n_iv);
            if (is_nullish(option.input_value)) {
                option.input_value = option.label;
                option.l10n_iv = option.l10n;
            }

            if (option.input_value === this.initial_value) {
                this.selected = option;
            }
        });

        console.log(options);

        this.input = HTML.input({
            ...attributes,
            ...this.event_listeners(),
        });

        this.dropdown = HTML.div({
            id: `${this.input.id}-dropdown`,
            class: 'dropdown',
            onpointerdown: () => this.clicking = true,
        }, options.map((option, i) => option.element = HTML.div({
            id: `${this.input.id}-dropdown-option-${i}`,
            class: [
                'option',
                option.discouraged && 'discouraged',
                option.disabled && 'disabled',
                option.input_value === this.input.value && 'selected',
            ],
            onclick: !option.disabled && (() => this.select(option, true)),
        }, option.label.split(' // ')
            .flatMap((part, i, a) => [
                i > 0 && ' // ',
                HTML.span(
                    {
                        lang: Language.detect_font(part)?.code(),
                        data_l10n: a.length === 1 && option.l10n,
                    },
                    part,
                ),
            ]))));

        if (!this.dropdown.isConnected) {
            this.input.parentElement.append(this.dropdown);
        }

        document.addEventListener('onpointerup', () => this.clicking = false);
    }

    event_listeners(): Attributes<HTMLElement, HTMLElementEventMap> {
        return {
            onfocus: target => this.open(target),
            onclick: target => this.open(target),
            onblur: () => {
                if (!this.clicking) this.close();
            },
            onkeydown: (target, event) => {
                let index = this.options.indexOf(this.selected);
                switch (event.key) {
                    case 'Enter':
                        if (this.selected) {
                            this.select(this.selected, true);
                        }
                        this.initial_value = this.input.value;
                        this.initial_l10n = null;
                        target.blur();
                        return;

                    case 'Escape':
                        target.blur();
                        return;

                    case 'ArrowUp':
                        index = index < 0
                            ? this.options.length - 1
                            : (index + this.options.length - 1) % this.options.length;
                        this.select(this.options[index]);
                        this.open(target, false);
                        event.preventDefault();
                        return;

                    case 'ArrowDown':
                        index = index < 0
                            ? 0
                            : (index + 1) % this.options.length;
                        this.select(this.options[index]);
                        this.open(target, false);
                        event.preventDefault();
                        return;
                }
            },
            oninput: target => this.open(target),
        }
    }

    select(option: DropdownOption<T>, submit: boolean = false) {
        this.selected = option;
        this.input.value = option.input_value;
        this.options.forEach(o =>
            o.element.classList.toggle('selected', o === option));
        if (submit) {
            this.initial_value = option.input_value;
            this.initial_l10n = option.l10n_iv;
            this.on_select?.(option, this.input);
        } else {
            this.on_focus?.(option, this.input);
        }
    }

    open(target: HTMLElement, initial: boolean = true): Dropdown {
        if (initial) {
            this.selected = null;
            this.initial_value = this.input.value;
            this.initial_l10n = this.input.dataset.l10nValue as LocalisationKey;
        }

        this.options.forEach(option => {
            const selected = option.input_value === this.input.value;
            option.element.classList.toggle('selected', selected);
            if (initial && selected) {
                this.selected = option;
            }
        });

        if (this.options
                .filter(({input_value}) => input_value !== this.initial_value)
                .length < 1
            || this.dropdown.classList.contains('opening')
            || this.dropdown.classList.contains('open')
        ) return;

        const parent = (target.offsetParent as HTMLElement);
        const alignment = target.dataset.alignment;

        if (alignment?.startsWith('top-')) {
            this.dropdown.style.bottom = `${parent.offsetHeight - target.offsetTop - 2}px`;
        } else {
            this.dropdown.style.top = `${target.offsetTop + target.offsetHeight - 2}px`;
        }

        if (alignment?.endsWith('left')) {
            this.dropdown.style.right = `${parent.offsetWidth - target.offsetLeft - target.offsetWidth}px`;
        } else {
            this.dropdown.style.left = `${target.offsetLeft}px`;
        }

        this.dropdown.classList.add('open');
    }

    close() {
        this.input.value = this.initial_value;
        if (this.initial_l10n) {
            this.input.dataset.l10nValue = this.initial_l10n;
        } else {
            delete this.input.dataset.l10nValue;
        }
        this.dropdown.classList.remove('open');
    }
}
