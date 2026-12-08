import {Test} from "./test";
import {SearchParser} from "../search/search-parser";

export class SearchParseTest extends Test {

    protected pass_message: string = 'Passed all {count} search parsing tests';
    protected fail_message: string = 'Passed {passes}/{count} search parsing tests (failed {fails})';

    async test(): Promise<void> {
        [
            'c:u',
            'c:u or c:r',
            '"name" or c:r',
            '"name" or c:r t:"creature"',
            '("name" or c:r t:"creature") o:"token"',
            'c:w or c:u or c:b',
            'o:"~ enters tapped"',
        ].forEach((query) => {
            const term = SearchParser.parse(query);

            this.assert_match(query, term.to_string());
        });
    }
}
