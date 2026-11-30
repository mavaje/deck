import {Test} from "./test";
import {SearchParser} from "../search/search-parser";

export class SearchParseTest extends Test {

    protected pass_message: string = 'Passed all {count} search parsing tests';
    protected fail_message: string = 'Passed {passes}/{count} search parsing tests (failed {fails})';

    async test(): Promise<void> {
        [
            'c:blue',
            'c:blue or c:red',
            '"Name" or c:red',
            '"Name" or c:red t:creature',
            '("Name" or c:red t:creature) o:Token',
            'c:w or c:u or c:b',
            'o:"~ enters tapped"',
        ].forEach((query) => {
            const term = SearchParser.parse(query);

            this.assert_match(query, term.to_string());
        });
    }
}
