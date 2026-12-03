import {normalise} from "../text";
import {type LocalisationKey} from "../localisation/localisation";

export abstract class Designation {

    protected static prefix: string;
    protected static allows_numeric_keys: boolean = false;

    private static card_names: string[] = [
        'conspiracy',
    ];

    constructor(
        public name: string,
        public codes: string[] = [],
    ) {
    }

    l10n_key(): LocalisationKey {
        const {prefix} = this.constructor as typeof Designation;
        return `${prefix}.${this.code()}` as LocalisationKey;
    }

    code(): string {
        return this.codes[0] ?? this.name;
    }

    regexp(code: string): RegExp {
        return new RegExp(`^(${
            normalise(code)
                .replaceAll(' ', '.?')
        })$`, 'i');
    }

    regexps(): RegExp[] {
        return [this.name, ...this.codes].map(code => this.regexp(code));
    }

    matches(input: string, exclude_card_names: boolean = false): boolean {
        let regexps = this.regexps();

        if (exclude_card_names) {
            regexps = regexps.filter(re => !Designation.card_names.some(code => re.test(code)));
        }

        return regexps.some(re => re.test(input));
    }

    toString(): string {
        return this.code();
    }

    static match<T extends typeof Designation>(this: T, input: string, exclude_card_names: boolean = false): InstanceType<T> {
        if (!input) return null;

        if (!this.allows_numeric_keys && !Number.isNaN(Number.parseInt(input))) return null;

        const map = this.map();
        if (map[input]) return map[input];

        for (const instance of this.all()) {
            if (instance.matches(input, exclude_card_names)) {
                return instance;
            }
        }

        return null;
    }

    static all<T extends typeof Designation>(this: T): InstanceType<T>[] {
        return Object.values(this.map());
    }

    static map<T extends typeof Designation>(this: T): Record<string, InstanceType<T>> {
        const collected: Set<InstanceType<T>> = new Set();
        return Object.fromEntries(
            Object.entries(this)
                .filter(([_, value]) => {
                    if (value instanceof this
                        && !collected.has(value as InstanceType<T>)
                    ) {
                            collected.add(value as InstanceType<T>);
                            return true;
                    }
                    return false;
                })
        );
    }

    static clear<T extends typeof Designation>(this: T): void {
        Object.keys(this.map())
            .forEach(key => delete this[key]);
    }
}
