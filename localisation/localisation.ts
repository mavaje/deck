import {Language} from "../designation/language";
import {en} from "./english";
import {es} from "./spanish";
import {fr} from "./french";
import {de} from "./german";
import {it} from "./italian";
import {pt} from "./portuguese";
import {ko} from "./korean";
import {ja} from "./japanese";
import {zht} from "./traditional-chinese";
import {zhs} from "./simplified-chinese";
import {ru} from "./russian";
import {he} from "./hebrew";
import {la} from "./latin";
import {grc} from "./ancient-greek";
import {ar} from "./arabic";
import {sa} from "./sanskrit";
import {ph} from "./phyrexian";
import {qya} from "./quenya";
import {dw} from "./dwarvish";
import {tlh} from "./klingon";

export type LocalisationKey = keyof typeof en;
export type Localisation = {
    [K in LocalisationKey]?: string;
};

export let CURRENT_LANGUAGE = Language.DEFAULT;

export function localisation(language: Language = CURRENT_LANGUAGE): Localisation {
    return {
        en,
        es,
        fr,
        de,
        it,
        pt,
        ko,
        ja,
        ru,
        zhs,
        zht,
        he,
        la,
        grc,
        ar,
        sa,
        ph,
        qya,
        dw,
        tlh,
    }[language.code()];
}

export function localise(
    key: LocalisationKey,
    language: Language = CURRENT_LANGUAGE,
) {
    if (!key) return null;

    return localisation(language)?.[key]
        ?? localisation(Language.DEFAULT)[key];
}

export function l10n_attributes(key: LocalisationKey) {
    if (!key) return {};
    return {
        data_l10n: key,
        lang: Language.detect_font(localise(key))?.code(),
    };
}

export function set_l10n(element: HTMLElement, key: LocalisationKey, fallback: string = '') {
    const value = localise(key);
    const lang = Language.detect_font(value);

    if (value) {
        element.innerText = value;
        element.dataset.l10n = key;
    } else {
        element.innerText = fallback;
        delete element.dataset.l10n;
    }

    if (lang) {
        element.setAttribute('lang', lang.code());
    } else {
        element.removeAttribute('lang');
    }
}

export function l10n_value_attributes(key: LocalisationKey) {
    if (!key) return {};
    const value = localise(key);
    return {
        value,
        data_l10n_value: key,
        lang: Language.detect_font(value)?.code(),
    };
}

export function set_l10n_value(input: HTMLInputElement, key: LocalisationKey, fallback: string = '') {
    const value = localise(key);
    const lang = Language.detect_font(value);

    if (value) {
        input.value = value;
        input.dataset.l10nValue = key;
    } else {
        input.value = fallback;
        delete input.dataset.l10nValue;
    }

    if (lang) {
        input.setAttribute('lang', lang.code());
    } else {
        input.removeAttribute('lang');
    }
}

export function l10n_placeholder_attributes(key: LocalisationKey) {
    if (!key) return {};
    const placeholder = localise(key);
    return {
        placeholder,
        data_l10n_placeholder: key,
        placeholder_lang: Language.detect_font(placeholder)?.code(),
    };
}

export function set_l10n_placeholder(input: HTMLInputElement, key: LocalisationKey, fallback: string = '') {
    const value = localise(key);
    const lang = Language.detect_font(value);

    if (value) {
        input.value = value;
        input.dataset.l10nPlaceholder = key;
    } else {
        input.value = fallback;
        delete input.dataset.l10nPlaceholder;
    }

    if (lang) {
        input.setAttribute('placeholder-lang', lang.code());
    } else {
        input.removeAttribute('placeholder-lang');
    }
}

export function change_language(language: Language) {
    CURRENT_LANGUAGE = language;

    ([
        ['l10n', 'innerText', 'lang'],
        ['l10n-value', 'value', 'lang'],
        ['l10n-placeholder', 'placeholder', 'placeholder-lang'],
    ] as [string, string, string][]).forEach(([data_key, attribute, font_attribute]) => {
        const data_set_key = data_key
            .replaceAll(/-./g, s => s[1].toUpperCase());

        document.querySelectorAll(`[data-${data_key}]`)
            .forEach((element: HTMLElement) => {
                const key = element.dataset[data_set_key] as LocalisationKey;
                const text = localise(key, language);
                element[attribute] = text;
                const font_lang = Language.detect_font(text);
                if (font_lang) {
                    element.setAttribute(font_attribute, font_lang.code());
                } else {
                    element.removeAttribute(font_attribute);
                }
            });
    });
}

change_language(Language.DEFAULT);
