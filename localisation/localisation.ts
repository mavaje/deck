import {Language} from "../designation/language";
import {en} from "./en";
import {es} from "./es";
import {fr} from "./fr";
import {de} from "./de";
import {it} from "./it";
import {pt} from "./pt";
import {ko} from "./ko";
import {ja} from "./ja";
import {zht} from "./zht";
import {zhs} from "./zhs";
import {ru} from "./ru";
import {he} from "./he";
import {la} from "./la";
import {grc} from "./grc";
import {ar} from "./ar";
import {sa} from "./sa";
import {ph} from "./ph";
import {qya} from "./qya";
import {dw} from "./dw";
import {tlh} from "./tlh";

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

export function data_l10n(key: LocalisationKey) {
    if (!key) return {};
    return {
        data_l10n: key,
        lang: Language.detect_font(localise(key))?.code(),
    };
}

export function data_l10n_value(key: LocalisationKey) {
    if (!key) return {};
    const value = localise(key);
    return {
        value,
        data_l10n_value: key,
        lang: Language.detect_font(value)?.code(),
    };
}

export function data_l10n_placeholder(key: LocalisationKey) {
    if (!key) return {};
    const placeholder = localise(key);
    return {
        placeholder,
        data_l10n_placeholder: key,
        placeholder_lang: Language.detect_font(placeholder)?.code(),
    };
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
