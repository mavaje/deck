import {Designation} from "./designation/designation";
import {Game as SFGame} from './scryfall/types';

export class Game extends Designation {
    protected static prefix: string = 'game';

    static paper = new Game('Paper');
    static mtgo = new Game('Magic Online', ['mtgo']);
    static arena = new Game('Arena');

    static DEFAULT = Game.paper;

    constructor(
        name: string,
        codes: string[] = [name.toLowerCase().replaceAll(/\s/g, '')],
    ) {
        super(name, codes);
    }

    code(): SFGame {
        return super.code() as SFGame;
    }

    is_default(): boolean {
        return this === Game.DEFAULT;
    }
}
