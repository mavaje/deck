import {Color, COLORS} from "./scryfall/types";
import {Language} from "./designation/language";
import {LocalisationKey, localise} from "./localisation/localisation";

export class ColorSet extends Set<Color> {
    static colors = {
        c: new ColorSet([]),
        w: new ColorSet(['W']),
        u: new ColorSet(['U']),
        b: new ColorSet(['B']),
        r: new ColorSet(['R']),
        g: new ColorSet(['G']),
        uw: new ColorSet(['W', 'U']),
        bu: new ColorSet(['U', 'B']),
        br: new ColorSet(['B', 'R']),
        gr: new ColorSet(['R', 'G']),
        gw: new ColorSet(['G', 'W']),
        bw: new ColorSet(['W', 'B']),
        ru: new ColorSet(['U', 'R']),
        bg: new ColorSet(['B', 'G']),
        rw: new ColorSet(['R', 'W']),
        gu: new ColorSet(['G', 'U']),
        buw: new ColorSet(['W', 'U', 'B']),
        bru: new ColorSet(['U', 'B', 'R']),
        bgr: new ColorSet(['B', 'R', 'G']),
        grw: new ColorSet(['R', 'G', 'W']),
        guw: new ColorSet(['G', 'W', 'U']),
        bgw: new ColorSet(['W', 'B', 'G']),
        ruw: new ColorSet(['U', 'R', 'W']),
        bgu: new ColorSet(['B', 'G', 'U']),
        brw: new ColorSet(['R', 'W', 'B']),
        gru: new ColorSet(['G', 'U', 'R']),
        bruw: new ColorSet(['W', 'U', 'B', 'R']),
        bgru: new ColorSet(['U', 'B', 'R', 'G']),
        bgrw: new ColorSet(['B', 'R', 'G', 'W']),
        gruw: new ColorSet(['R', 'G', 'W', 'U']),
        bguw: new ColorSet(['G', 'W', 'U', 'B']),
        bgruw: new ColorSet(['W', 'U', 'B', 'R', 'G']),

        gold: new ColorSet([]),
        pink: new ColorSet([]),
    };

    private constructor(public colors: Color[]) {
        super(colors);
    }

    static from(colors: Color | Color[] | Set<Color>): ColorSet {
        if (colors instanceof ColorSet) return colors;
        if (typeof colors === 'string') {
            colors = [colors];
        }
        if (!(colors instanceof Set)) {
            colors = new Set(colors);
        }
        const key = ColorSet.code([...colors]);
        return this.colors[key];
    }

    static from_name(name: string): ColorSet {
        name = name.toLowerCase()
            .replaceAll(/[^a-z]/g, '');

        const named_color = {
            'c': this.colors.c,
            'colorless': this.colors.c,
            'colourless': this.colors.c,

            'white': this.colors.w,
            'blue': this.colors.u,
            'black': this.colors.b,
            'red': this.colors.r,
            'green': this.colors.g,

            'azorius': this.colors.uw,
            'dimir': this.colors.bu,
            'rakdos': this.colors.br,
            'gruul': this.colors.gr,
            'selesnya': this.colors.gw,
            'orzhov': this.colors.bw,
            'izzet': this.colors.ru,
            'golgari': this.colors.bg,
            'boros': this.colors.rw,
            'simic': this.colors.gu,

            'fatehold': this.colors.uw,
            'theorix': this.colors.bu,
            'stingerquill': this.colors.br,
            'konstrari': this.colors.gr,
            'vigorbloom': this.colors.gw,
            'silverquill': this.colors.bw,
            'prismari': this.colors.ru,
            'witherbloom': this.colors.bg,
            'lorehold': this.colors.rw,
            'quandrix': this.colors.gu,

            'esper': this.colors.buw,
            'grixis': this.colors.bru,
            'jund': this.colors.bgr,
            'naya': this.colors.grw,
            'bant': this.colors.guw,

            'obscura': this.colors.buw,
            'maestros': this.colors.bru,
            'riveteers': this.colors.bgr,
            'cabaretti': this.colors.grw,
            'brokers': this.colors.guw,

            'abzan': this.colors.bgw,
            'jeskai': this.colors.ruw,
            'sultai': this.colors.bgu,
            'mardu': this.colors.brw,
            'temur': this.colors.gru,

            'indatha': this.colors.bgw,
            'raugrin': this.colors.ruw,
            'zagoth': this.colors.bgu,
            'savai': this.colors.brw,
            'ketria': this.colors.gru,

            'necra': this.colors.bgw,
            'raka': this.colors.ruw,
            'ana': this.colors.bgu,
            'dega': this.colors.brw,
            'ceta': this.colors.gru,

            'artifice': this.colors.bruw,
            'aggression': this.colors.bgru,
            'chaos': this.colors.bgrw,
            'altruism': this.colors.gruw,
            'growth': this.colors.bguw,

            'yoretiller': this.colors.bruw,
            'glinteye': this.colors.bgru,
            'dunebrood': this.colors.bgrw,
            'inktreader': this.colors.gruw,
            'witchmaw': this.colors.bguw,

            'nonwhite': this.colors.bgru,
            'nonblue': this.colors.bgrw,
            'nonblack': this.colors.gruw,
            'nonred': this.colors.bguw,
            'nongreen': this.colors.bruw,

            'allcolor': this.colors.bgruw,
            'allcolour': this.colors.bgruw,
            'allcolors': this.colors.bgruw,
            'allcolours': this.colors.bgruw,
            'fivecolor': this.colors.bgruw,
            'fivecolour': this.colors.bgruw,
            'fivecolors': this.colors.bgruw,
            'fivecolours': this.colors.bgruw,
            'rainbow': this.colors.bgruw,

            'gold': this.colors.gold,
            'pink': this.colors.pink,
        }[name.toLowerCase()];
        if (named_color) return named_color;

        const colors = name.toUpperCase();
        if (/^[WUBRG]+$/.test(colors)) {
            return ColorSet.from([...colors] as Color[]);
        }

        return null;
    }

    private static code(colors: Color[]): string {
        return colors
            .map(c => c.toLowerCase())
            .filter(c => COLORS.includes(c.toUpperCase() as Color))
            .sort()
            .join('') || 'c';
    }

    static index(colors: Color | Color[] | Set<Color>): number {
        const index = Object.values(ColorSet.colors)
            .indexOf(ColorSet.from(colors));
        return index === -1 ? null : index;
    }

    code(include_funny: boolean = false): string {
        if (include_funny) {
            return Object.entries(ColorSet.colors)
                .find(([_, value]) => value === this)[0];
        } else {
            return ColorSet.code([...this]);
        }
    }

    plus(colors: Color | Color[] | Set<Color>): ColorSet {
        if (this.size === 5) return this;
        return ColorSet.from(this.union(ColorSet.from(colors)));
    }

    within(colors: Color | Color[] | Set<Color>): boolean {
        if (this.size === 0) return true;
        colors = ColorSet.from(colors);
        return this.size <= colors.size
            && this.size === this.intersection(colors).size;
    }

    contains(colors: Color | Color[] | Set<Color>): boolean {
        if (this.size === 5) return true;
        colors = ColorSet.from(colors);
        return this.size >= colors.size
            && this.size === this.union(colors).size;
    }

    equals(colors: Color | Color[] | Set<Color>): boolean {
        return this === ColorSet.from(colors);
    }

    toString(): string {
        return this.code();
    }

    l10n(): LocalisationKey {
        switch (this) {
            case ColorSet.colors.gold:
                return 'color.gold';
            case ColorSet.colors.pink:
                return 'color.pink';
            default:
                return `color.${this.colors.join('').toLowerCase() || 'c'}` as LocalisationKey;
        }
    }

    name(language: Language = Language.DEFAULT): string {
        return localise(this.l10n(), language);
    }

    gradient(): string[] {
        switch (this) {
            case ColorSet.colors.c:
                return ['var(--silver)'];
            case ColorSet.colors.gold:
                return ['var(--gold)'];
            case ColorSet.colors.pink:
                return ['var(--pink)'];
            default:
                return this.colors.map(c => ({
                    W: 'var(--yellow)',
                    U: 'var(--blue)',
                    B: 'var(--purple)',
                    R: 'var(--red)',
                    G: 'var(--green)',
                }[c]));
        }
    }
}
