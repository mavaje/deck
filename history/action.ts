import {History} from "./history";

export abstract class Action {

    replaceable?: boolean = false;

    abstract message(): string;
    abstract execute(): void;
    abstract reverse(): Action;

    is_noop(): boolean {
        return false;
    }

    do(replace: boolean = false): void {
        this.replaceable = replace;

        History.replace_for(this);

        if (!this.is_noop()) {
            this.execute();
            History.record(this);
        }
    }

    can_replace(action: Action): boolean {
        return false;
    }

    static do<
        T extends Action,
        A extends any[],
    >(
        this: new (...args: A) => T,
        ...parameters: A
    ) {
        new this(...parameters).do();
    }

    static replace<
        T extends Action,
        A extends any[],
    >(
        this: new (...args: A) => T,
        ...parameters: A
    ) {
        new this(...parameters).do(true);
    }
}
