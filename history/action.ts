import {History} from "./history";

export abstract class Action {

    is_replaceable?: boolean = false;

    abstract message(): string;
    abstract execute(): void;
    abstract reverse(): Action;

    is_noop(): boolean {
        return false;
    }

    do(): this {
        const replaced = History.replace_for(this);

        if (!this.is_noop()) {
            this.execute();
            this.post_action();
            History.record(this);
        } else {
            if (replaced) this.post_action();
        }

        return this;
    }

    replaceable(): this {
        this.is_replaceable = true;
        return this;
    }

    can_replace(action: Action): boolean {
        return false;
    }

    post_action(): void {}

    static do<
        T extends Action,
        A extends any[],
    >(
        this: new (...args: A) => T,
        ...parameters: A
    ): Action {
        return new this(...parameters).do();
    }
}
