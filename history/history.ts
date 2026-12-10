import {Storage} from "../storage";
import {Action} from "./action";

export class History {
    private static past: Action[] = [];
    private static future: Action[] = [];

    static reset() {
        this.past = [];
        this.future = [];
    }

    static undo(): void {
        const action = this.past.pop();
        if (action) {
            const reverse = action.reverse();
            console.log('undid', action.message(), 'by', reverse.message());
            reverse.execute();
            reverse.post_action();
            this.future.push(reverse);
            Storage.store_deck();
        }
    }

    static redo(): void {
        const action = this.future.pop();
        if (action) {
            const reverse = action.reverse();
            console.log('redid', reverse.message(), ', undoing', action.message());
            reverse.execute();
            reverse.post_action();
            this.past.push(reverse);
            Storage.store_deck();
        }
    }

    static shift(backwards: boolean = false) {
        if (backwards) {
            this.redo();
        } else {
            this.undo();
        }
    }

    static record(action: Action): void {
        this.past.push(action);
        this.future = [];
        Storage.store_deck();
    }

    static replace_for(action: Action): boolean {
        const last = this.past.pop();
        if (!last) return;
        if (last.is_replaceable && action.can_replace(last)) {
            const reverse = last.reverse();
            reverse.execute();
            return true;
        } else {
            this.past.push(last);
            return false;
        }
    }

    static dump(): void {
        console.log('HISTORY');
        this.past.forEach(action => {
            console.log(action?.message() ?? 'null');
        });
    }
}

window.addEventListener('keydown', (event: KeyboardEvent) => {
    if (event.target instanceof HTMLInputElement
        || (event.target as HTMLElement).contentEditable === 'true'
    ) {
        return;
    }

    if (event.ctrlKey || event.metaKey) {
        switch (event.key) {
            case 'y':
                History.shift(!event.shiftKey);
                event.preventDefault();
                break;
            case 'z':
                History.shift(event.shiftKey);
                event.preventDefault();
                break;
        }
    }
});
