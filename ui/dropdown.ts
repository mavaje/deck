import {Attributes, HTML} from "./xml";
import {Language} from "../designation/language";

export type OptionEventListener<T> = (option: DropdownOption<T>, input: HTMLInputElement) => any;

export type DropdownAttributes<T> = Attributes<HTMLInputElement, HTMLElementEventMap> & {
    onoptionfocus?: OptionEventListener<T>;
    onoptionselect?: OptionEventListener<T>;
};

export type DropdownOption<T = any> = {
    label?: string;
    input_value?: string;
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

    private closing_timeout: number = null;

    private selected: DropdownOption<T> = null;
    private input_value: string = '';

    constructor(
        attributes: DropdownAttributes<T>,
        private options: DropdownOption<T>[],
    ) {
        this.on_focus = attributes.onoptionfocus;
        this.on_select = attributes.onoptionselect ?? this.on_focus;

        delete attributes.onoptionfocus;
        delete attributes.onoptionselect;

        this.input_value = attributes.value ?? '';

        options.forEach(option => {
            option.label ??= `${option.value}`;
            option.input_value ??= option.label;

            if (option.input_value === this.input_value) {
                this.selected = option;
            }
        });

        this.input = HTML.input({
            ...attributes,
            ...this.event_listeners(),
        }, this.dropdown = HTML.div({
            id: `${attributes.id}-dropdown`,
            class: 'dropdown',
        }, options.map((option, i) => option.element = HTML.div({
                id: `${attributes.id}-dropdown-option-${i}`,
                class: [
                    'option',
                    option.discouraged && 'discouraged',
                    option.disabled && 'disabled',
                    option.input_value === attributes.value && 'selected',
                ],
                onclick: !option.disabled && (() => this.select(option, true)),
            }, option.label.split(' // ')
                .flatMap((part, i) => [
                    i > 0 && ' // ',
                    HTML.span(
                        {lang: Language.detect_font(part)?.code()},
                        part,
                    ),
                ])))));
    }

    event_listeners(): Attributes<HTMLElement, HTMLElementEventMap> {
        return {
            onfocus: target => this.open(target),
            onclick: target => this.open(target),
            onblur: () => this.close(),
            onkeydown: (target, event) => {
                let index = this.options.indexOf(this.selected);
                switch (event.key) {
                    case 'Enter':
                        if (this.selected) {
                            this.select(this.selected, true);
                        }
                        this.input_value = this.input.value;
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
            this.input_value = option.input_value;
            this.on_select?.(option, this.input);
        } else {
            this.on_focus?.(option, this.input);
        }
    }

    open(target: HTMLElement, initial: boolean = true): Dropdown {
        if (initial) {
            this.selected = null;
            this.input_value = this.input.value;
        }

        this.options.forEach(option => {
            const selected = option.input_value === this.input.value;
            option.element.classList.toggle('selected', selected);
            if (initial && selected) {
                this.selected = option;
            }
        });

        if (this.options
                .filter(({input_value}) => input_value !== this.input_value)
                .length < 1
            || this.dropdown.classList.contains('opening')
            || this.dropdown.classList.contains('open')
        ) return;

        const {offsetTop, offsetHeight, offsetLeft} = target;
        this.dropdown.style.top = `${offsetTop + offsetHeight + 8}px`;
        this.dropdown.style.left = `${offsetLeft}px`;
        target.parentElement.append(this.dropdown);
        clearTimeout(this.closing_timeout);
        if (initial) {
            this.dropdown.classList.add('opening');
            setTimeout(() => {
                this.dropdown.classList.remove('opening');
                this.dropdown.classList.add('open')
            });
        } else {
            this.dropdown.classList.add('open');
        }
    }

    close() {
        this.input.value = this.input_value;
        this.dropdown.classList.remove('open');
        this.closing_timeout = setTimeout(() => this.dropdown.remove(), 200);
    }
}
