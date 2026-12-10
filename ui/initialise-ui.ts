import {DeckPanel} from "./deck/deck-panel";
import {Search} from "./search/search";
import {Tooltip} from "./tooltip";

export function initialise_ui() {
    Search.initialise();
    DeckPanel.initialise();
    Tooltip.initialise();
}
