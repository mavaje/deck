import {CardClassifier} from "./card-classifier";
import {LocalisationKey} from "../localisation/localisation";

export class Keyword extends CardClassifier {
    static name_l10n: LocalisationKey = 'keyword';
    static rest_l10n: LocalisationKey = 'keyword.none';

    groups() {
        return this.group_by(card => card.card?.keywords);
    }
}
