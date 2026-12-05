import {Tag as CardTag} from "../designation/tag";
import {CardClassifier} from "./card-classifier";
import {Group} from "./group";
import {LocalisationKey} from "../localisation/localisation";

export class Tag extends CardClassifier<string> {
    static name_l10n: LocalisationKey = 'tag';
    static rest_l10n: LocalisationKey = 'tag.none';

    groups(): Group<string>[] {
        return this.group_by(
            card => [...card.tags].map(tag => tag.name),
            tag_name => {
                const tag = CardTag.match(tag_name);
                return tag ? {
                    name: tag.name,
                    value: tag.name,
                    color: tag.hex ? [tag.hex] : null,
                } : null;
            },
        );
    }
}
