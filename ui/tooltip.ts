import {HTML} from "./xml";
import {LocalisationKey, localise} from "../localisation/localisation";
import {Language} from "../designation/language";

export class Tooltip {
    static LAYER = HTML.div({id: 'tooltip-layer'});
    static OPEN: Tooltip = null;

    tooltip: HTMLDivElement = HTML.div({class: ['tooltip', 'hidden']});

    constructor(public target: HTMLElement) {
        target.addEventListener('pointerenter', () => this.open());
        target.addEventListener('pointerleave', () => this.close());

        Tooltip.LAYER.append(this.tooltip);
    }

    static target<T extends HTMLElement>(target: T): T {
        new Tooltip(target);
        return target;
    }

    open(): void {
        Tooltip.close_any();

        const text = this.target.dataset.tooltip
            ?? localise(this.target.dataset.l10nTooltip as LocalisationKey);

        if (text) {
            Tooltip.OPEN = this;

            this.tooltip.innerText = text;

            const font_lang = Language.detect_font(text);
            if (font_lang) {
                this.tooltip.setAttribute('lang', font_lang.code());
            } else {
                this.tooltip.removeAttribute('lang');
            }

            this.tooltip.classList.remove('hidden');

            [
                'red',
                'gold',
                'purple',
            ].forEach(color => {
                this.tooltip.classList.toggle(color, this.target.classList.contains(color));
            })

            this.tooltip.classList.toggle('disabled', (this.target as HTMLInputElement | HTMLButtonElement).disabled || false);

            const target_rect = this.target.getBoundingClientRect();
            const {width, height} = this.tooltip.getBoundingClientRect();

            delete this.tooltip.style.top;
            delete this.tooltip.style.bottom;
            delete this.tooltip.style.left;
            delete this.tooltip.style.right;

            if (target_rect.top - height - 4 < 4) {
                this.tooltip.style.top = `${target_rect.bottom + 4}px`;
                this.tooltip.classList.add('down');
            } else {
                this.tooltip.style.bottom = `${window.innerHeight - target_rect.top + 4}px`;
                this.tooltip.classList.remove('down');
            }

            const left = Math.min(
                Math.max(
                    target_rect.left + (target_rect.width - width) / 2,
                    4,
                ),
                window.innerWidth - width - 4,
            );

            this.tooltip.style.left = `${left}px`;
            this.tooltip.style.setProperty('--arrow-left', `${
                target_rect.left + target_rect.width / 2 - left - 4
            }px`);
        } else {
            this.close();
        }
    }

    close() {
        this.tooltip.classList.add('hidden');
        Tooltip.OPEN = null;
    }

    static close_any() {
        this.OPEN?.close();
    }

    static initialise() {
        ([
            'tooltip',
            'l10n-tooltip',
        ] as string[]).forEach(data_key => {
            document.querySelectorAll(`[data-${data_key}]`)
                .forEach((element: HTMLElement) => {
                    new Tooltip(element);
                });
        });
    }
}
