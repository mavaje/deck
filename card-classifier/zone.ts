import {CardClassifier} from "./card-classifier";
import {Zone as CardZone} from "../designation/zone";
import {Group} from "./group";
import {LocalisationKey} from "../localisation/localisation";

export class Zone extends CardClassifier {
    static name_l10n: LocalisationKey = 'zone';

    static ZONE_GROUPS: Record<string, Partial<Group>> = {
        'cmdr': {icon: 'public/icon/commander.svg'},
        'cmpn': {icon: 'public/icon/companion.svg'},
    };

    groups() {
        return CardZone.all().map(zone => new Group({
            l10n: zone.l10n_key(),
            value: zone.code(),
            cards: this.cards.filter(card => card.in_zone(zone)),
            ...Zone.ZONE_GROUPS[zone.code()] ?? {},
        }));
    }
}
