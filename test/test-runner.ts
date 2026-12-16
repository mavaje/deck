import {load_api_cache} from "./fixtures/api-cache-fixture";
import {load_card_cache} from "./fixtures/card-cache-fixture";
import {Catalog} from "../scryfall/catalog";
import {TextNormaliseTest} from "./text-normalise-test";
import {TextWordsToNumberTest} from "./text-words-to-number-test";
import {DesignationTest} from "./designation-test";
import {CardParseTest} from "./card-parse-test";
import {CardLoadTest} from "./card-load-test";
import {DeckParseTest} from "./deck-parse-test";
import {DeckLoadTest} from "./deck-load-test";
import {DeckValidationTest} from "./deck-validation-test";
import {Test} from "./test";
import {API} from "../scryfall/api";
import {DeckCard} from "../deck-card";
import {SearchParseTest} from "./search-parse-test";
import {TokenLoadTest} from "./token-load-test";

export async function run_tests() {
    // load_card_cache();
    load_api_cache();

    await Catalog.load();

    await Promise.all([
        // TextNormaliseTest.test(),
        // TextWordsToNumberTest.test(),
        // DesignationTest.test(),
        // CardParseTest.test(),
        // CardLoadTest.test(),
        TokenLoadTest.test(),
        // DeckParseTest.test(),
        // DeckLoadTest.test(),
        // DeckValidationTest.test(),
        // SearchParseTest.test(),
    ]).finally(() => {
        Test.log();
        API.CACHE.dump();
        // DeckCard.CACHE.dump_by(card => card?.id);
        // DeckCard.CACHE.dump(card => card?.id);
    });
}
