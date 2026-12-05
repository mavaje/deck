import {Attributes, HTML} from "./xml";
import {Language} from "../designation/language";
import {LocalisationKey, localise} from "../localisation/localisation";
import {is_nullish} from "../value";

export type OptionEventListener<T> = (option: DropdownOption<T>, input: HTMLInputElement, dropdown: Dropdown<T>) => any;

export type DropdownAttributes<T> = Attributes<HTMLInputElement, HTMLElementEventMap> & {
    ontextsubmit?: (input: HTMLInputElement, dropdown: Dropdown<T>) => any;
    onoptionfocus?: OptionEventListener<T>;
    onoptionselect?: OptionEventListener<T>;
    splitby?: string;
    synconfocus?: boolean;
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
    static LAYER = HTML.div({id: 'dropdown-layer'});
    static OPEN: Dropdown = null;

    input: HTMLInputElement;
    dropdown: HTMLDivElement;

    on_text: (input: HTMLInputElement, dropdown: Dropdown<T>) => any;
    on_focus: OptionEventListener<T>;
    on_select: OptionEventListener<T>;

    changed: boolean = false;
    selected: DropdownOption<T> = null;
    value: string = '';
    l10n: LocalisationKey = null;

    sync_on_focus: boolean = false;

    constructor(
        attributes: DropdownAttributes<T>,
        private options: DropdownOption<T>[],
    ) {
        this.on_text = attributes.ontextsubmit;
        this.on_focus = attributes.onoptionfocus;
        this.on_select = attributes.onoptionselect ?? this.on_focus;

        const split_by = attributes.splitby;

        this.sync_on_focus = attributes.synconfocus;

        delete attributes.ontextsubmit;
        delete attributes.onoptionfocus;
        delete attributes.onoptionselect;
        delete attributes.splitby;
        delete attributes.synconfocus;

        this.value = attributes.value ?? '';
        this.l10n = attributes.data_l10n ?? null;

        options.forEach(option => {
            option.label ??= localise(option.l10n)
            option.label ??= `${option.value}`;

            option.input_value ??= localise(option.l10n_iv);
            if (is_nullish(option.input_value)) {
                option.input_value = option.label;
                option.l10n_iv = option.l10n;
            }

            if (option.input_value === this.value) {
                this.selected = option;
            }
        });

        this.input = HTML.input({
            ...attributes,
            ...this.event_listeners(),
        });

        this.dropdown = HTML.div({
            id: `${this.input.id}-dropdown`,
            class: 'dropdown',
            onpointerdown: () => this.dropdown.classList.add('clicking'),
        }, options.map((option, i) => option.element = HTML.div({
            id: `${this.input.id}-dropdown-option-${i}`,
            class: [
                'option',
                option.discouraged && 'discouraged',
                option.disabled && 'disabled',
                option.input_value === this.input.value && 'selected',
            ],
            onclick: !option.disabled && (() => this.select(option, true)),
        }, option.label.split(split_by ?? /[]/g)
            .flatMap((part, i, a) => [
                i > 0 && split_by,
                HTML.span(
                    {
                        lang: Language.detect_font(part)?.code(),
                        data_l10n: a.length === 1 && option.l10n,
                    },
                    part,
                ),
            ]))));

        if (!this.dropdown.isConnected) {
            Dropdown.LAYER.append(this.dropdown);
        }

        document.addEventListener('pointerup', () => {
            this.dropdown.classList.remove('clicking');
        });
    }

    event_listeners(): Attributes<HTMLElement, HTMLElementEventMap> {
        return {
            onfocus: target => this.open(target, true),
            onclick: target => this.open(target, true),
            oninput: target => {
                this.open(target, true);
                this.changed = true;
            },
            onblur: () => {
                if (!this.dropdown.classList.contains('clicking')) {
                    if (this.changed) {
                        this.on_text?.(this.input, this);
                    }
                    this.close();
                }
            },
            onkeydown: (target, event) => {
                let index = this.options.indexOf(this.selected);
                switch (event.key) {
                    case 'Enter':
                        if (this.selected) {
                            this.select(this.selected, true);
                        }
                        this.value = this.input.value;
                        this.l10n = null;
                        target.blur();
                        return;

                    case 'Escape':
                        this.close();
                        return;

                    case 'ArrowUp':
                        index = index < 0
                            ? this.options.length - 1
                            : (index + this.options.length - 1) % this.options.length;
                        this.select(this.options[index]);
                        this.open(target);
                        event.preventDefault();
                        return;

                    case 'ArrowDown':
                        index = index < 0
                            ? 0
                            : (index + 1) % this.options.length;
                        this.select(this.options[index]);
                        this.open(target);
                        event.preventDefault();
                        return;
                }
            },
        }
    }

    select(option: DropdownOption<T>, submit: boolean = false) {
        this.selected = option;
        this.input.value = option.input_value;
        this.options.forEach(o =>
            o.element.classList.toggle('selected', o === option));

        if (submit || this.sync_on_focus) {
            this.value = option.input_value;
            this.l10n = option.l10n_iv;
        }

        if (submit) {
            this.on_select?.(option, this.input, this);
            this.close();
        } else {
            this.on_focus?.(option, this.input, this);
        }
    }

    open(target: HTMLElement, initial: boolean = false): Dropdown {
        if (Dropdown.OPEN?.input !== this.input) {
            Dropdown.close_any();
            Dropdown.OPEN = this;
        }

        this.dropdown.classList.remove('clicking');

        if (initial) {
            this.changed = false;
            this.selected = null;
            this.value = this.input.value;
            this.l10n = this.input.dataset.l10nValue as LocalisationKey;
        }

        this.options.forEach(option => {
            const selected = option.input_value === this.input.value;
            option.element.classList.toggle('selected', selected);
            if (initial && selected) {
                this.selected = option;
            }
        });

        if (this.options
                .filter(({input_value}) => input_value !== this.value)
                .length < 1
            || this.dropdown.classList.contains('opening')
            || this.dropdown.classList.contains('open')
        ) return;

        const alignment = target.dataset.alignment;
        const {top, bottom, left, right} = target.getBoundingClientRect();

        if (alignment?.startsWith('top-')) {
            this.dropdown.style.bottom = `${window.innerHeight - top - 2}px`;
            this.dropdown.style.maxHeight = `${top - 10}px`;
        } else {
            this.dropdown.style.top = `${bottom - 2}px`;
            this.dropdown.style.maxHeight = `${window.innerHeight - bottom - 10}px`;
        }

        if (alignment?.endsWith('left')) {
            this.dropdown.style.right = `${window.innerWidth - right}px`;
            this.dropdown.style.maxWidth = `${right - 12}px`;
        } else {
            this.dropdown.style.left = `${left}px`;
            this.dropdown.style.maxWidth = `${window.innerWidth - left - 12}px`;
        }

        this.dropdown.setAttribute('dir', document.body.dir);

        this.dropdown.classList.add('open');
    }

    close() {
        this.dropdown.classList.remove('open');

        if (Dropdown.OPEN !== this) return;
        Dropdown.OPEN = null;

        if (!this.sync_on_focus) {
            this.input.value = this.value;
            if (this.l10n) {
                this.input.dataset.l10nValue = this.l10n;
            } else {
                delete this.input.dataset.l10nValue;
            }
        }
    }

    static close_any() {
        this.OPEN?.close();
    }
}
