import {Group} from "./group";
import {ColorCode, ColorSet} from "../color-set";
import {MTG_COLORS} from "../color";

type ColorGroupSet = Partial<Record<ColorCode, Partial<Group>>>;

export const ICON: ColorGroupSet = {
    c: {icon: 'public/icon/colorless.svg'},
    w: {icon: 'public/icon/white.svg'},
    u: {icon: 'public/icon/blue.svg'},
    b: {icon: 'public/icon/black.svg'},
    r: {icon: 'public/icon/red.svg'},
    g: {icon: 'public/icon/green.svg'},
};

export const NAME: ColorGroupSet = Object.fromEntries(Object.entries(ColorSet.colors).map(([code, color]) => [
    code,
    {l10n: `color.${color.colors.join('').toLowerCase()}`},
]))

export const ALLY = {
    ravnica_guild: {
        uw: {l10n: 'mtg.azorius', icon: 'public/icon/azorius.svg'},
        bu: {l10n: 'mtg.dimir', icon: 'public/icon/dimir.svg'},
        br: {l10n: 'mtg.rakdos', icon: 'public/icon/rakdos.svg'},
        gr: {l10n: 'mtg.gruul', icon: 'public/icon/gruul.svg'},
        gw: {l10n: 'mtg.selesnya', icon: 'public/icon/selesnya.svg'},
    },
    hexhaven_college: {
        uw: {l10n: 'mtg.fatehold'},
        bu: {l10n: 'mtg.theorix'},
        br: {l10n: 'mtg.stingerquill'},
        gr: {l10n: 'mtg.konstrari'},
        gw: {l10n: 'mtg.vigorbloom'},
    },
};

export const ENEMY = {
    ravnica_guild: {
        bw: {l10n: 'mtg.orzhov', icon: 'public/icon/orzhov.svg'},
        ru: {l10n: 'mtg.izzet', icon: 'public/icon/izzet.svg'},
        bg: {l10n: 'mtg.golgari', icon: 'public/icon/golgari.svg'},
        rw: {l10n: 'mtg.boros', icon: 'public/icon/boros.svg'},
        gu: {l10n: 'mtg.simic', icon: 'public/icon/simic.svg'},
    },
    strixhaven_college: {
        bw: {l10n: 'mtg.silverquill', icon: 'public/icon/silverquill.svg'},
        ru: {l10n: 'mtg.prismari', icon: 'public/icon/prismari.svg'},
        bg: {l10n: 'mtg.witherbloom', icon: 'public/icon/witherbloom.svg'},
        rw: {l10n: 'mtg.lorehold', icon: 'public/icon/lorehold.svg'},
        gu: {l10n: 'mtg.quandrix', icon: 'public/icon/quandrix.svg'},
    },
};

export const SHARD = {
    alara_shard: {
        buw: {l10n: 'mtg.esper'},
        bru: {l10n: 'mtg.grixis'},
        bgr: {l10n: 'mtg.jund'},
        grw: {l10n: 'mtg.naya'},
        guw: {l10n: 'mtg.bant'},
    },
    new_capenna_family: {
        buw: {l10n: 'mtg.obscura', icon: 'public/icon/obscura.svg'},
        bru: {l10n: 'mtg.maestros', icon: 'public/icon/maestros.svg'},
        bgr: {l10n: 'mtg.riveteers', icon: 'public/icon/riveteers.svg'},
        grw: {l10n: 'mtg.cabaretti', icon: 'public/icon/cabaretti.svg'},
        guw: {l10n: 'mtg.brokers', icon: 'public/icon/brokers.svg'},
    },
};

export const WEDGE = {
    tarkir_clan: {
        bgw: {l10n: 'mtg.abzan', icon: 'public/icon/abzan.svg'},
        ruw: {l10n: 'mtg.jeskai', icon: 'public/icon/jeskai.svg'},
        bgu: {l10n: 'mtg.sultai', icon: 'public/icon/sultai.svg'},
        brw: {l10n: 'mtg.mardu', icon: 'public/icon/mardu.svg'},
        gru: {l10n: 'mtg.temur', icon: 'public/icon/temur.svg'},
    },
    ikoria_triome: {
        bgw: {l10n: 'mtg.indatha'},
        ruw: {l10n: 'mtg.raugrin'},
        bgu: {l10n: 'mtg.zagoth'},
        brw: {l10n: 'mtg.savai'},
        gru: {l10n: 'mtg.ketria'},
    },
    apocalypse_wedge: {
        bgw: {l10n: 'mtg.necra'},
        ruw: {l10n: 'mtg.raka'},
        bgu: {l10n: 'mtg.ana'},
        brw: {l10n: 'mtg.dega'},
        gru: {l10n: 'mtg.ceta'},
    },
};

export const FOUR_COLOR = {
    theme: {
        bruw: {l10n: 'mtg.artifice'},
        bgru: {l10n: 'mtg.aggression'},
        bgrw: {l10n: 'mtg.chaos'},
        gruw: {l10n: 'mtg.altruism'},
        bguw: {l10n: 'mtg.growth'},
    },
    nephilim: {
        bruw: {l10n: 'mtg.yore-tiller'},
        bgru: {l10n: 'mtg.glint-eye'},
        bgrw: {l10n: 'mtg.dune-brood'},
        gruw: {l10n: 'mtg.ink-treader'},
        bguw: {l10n: 'mtg.witch-maw'},
    },
};

export function color_group(colors: ColorSet): Partial<Group> {
    const code = colors.code();

    let icon_group: Partial<Group> = ICON[code] ?? {};

    let name_group: Partial<Group> = NAME[code] ?? {};

    let flavor_group: Partial<Group> = {
        ...ALLY.ravnica_guild,
        ...ENEMY.ravnica_guild,
        ...SHARD.alara_shard,
        ...WEDGE.tarkir_clan,
        ...FOUR_COLOR.theme,
    }[code] ?? {} as any;
    
    return {
        ...icon_group,
        name: colors.colors.join('') || 'C',
        color: gradient(colors),
        ...name_group,
        ...flavor_group,
    };
}

export function gradient(colors: ColorSet): string[] {
    if (colors.size === 0) {
        return [MTG_COLORS.silver];
    } else {
        return colors.colors.map(c => MTG_COLORS[c]);
    }
}
