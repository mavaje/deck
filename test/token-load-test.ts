import {DeckCard} from "../deck-card";
import {Test} from "./test";

export class TokenLoadTest extends Test {

    protected pass_message: string = 'Passed all {count} card loading tests';
    protected fail_message: string = 'Passed {passes}/{count} card loading tests (failed {fails})';

    async test(): Promise<void> {
        await Promise.all(Object.entries({
            'Beast Token': 'Beast, a Green Token',
            '3/3 Beast Token': 'Beast, a Green Token',
            'Green Beast Token': 'Beast, a Green Token',
            '3/3 Green Beast': '3/3 Green Beast Creature Token',
            '3/3 Green Beast Token': '3/3 Green Beast Creature Token',
            '3/3 Green Beast Creature': '3/3 Green Beast Creature Token',
            '3/3 Green Beast Creature Token': '3/3 Green Beast Creature Token',

            '2/2 Blue Bird': '2/2 Blue Bird Creature Token with Flying',
            '2/2 Blue Bird Token': '2/2 Blue Bird Creature Token with Flying',
            '2/2 Blue Bird Creature': '2/2 Blue Bird Creature Token with Flying',
            '2/2 Blue Bird Creature Token': '2/2 Blue Bird Creature Token with Flying',
            '2/2 Blue Bird with Flying': '2/2 Blue Bird Creature Token with Flying',
            '2/2 Blue Bird Token with Flying': '2/2 Blue Bird Creature Token with Flying',
            '2/2 Blue Bird Creature with Flying': '2/2 Blue Bird Creature Token with Flying',
            '2/2 Blue Bird Creature Token with Flying': '2/2 Blue Bird Creature Token with Flying',

            'Blue Bird Enchantment Token': '2/2 Blue Bird Enchantment Creature Token with Flying',
            '2/2 Blue Bird Enchantment': '2/2 Blue Bird Enchantment Creature Token with Flying',
            '2/2 Blue Bird Enchantment with Flying': '2/2 Blue Bird Enchantment Creature Token with Flying',
            '2/2 Blue Bird Enchantment Creature Token': '2/2 Blue Bird Enchantment Creature Token with Flying',
            '2/2 Blue Bird Enchantment Creature Token with Flying': '2/2 Blue Bird Enchantment Creature Token with Flying',

            'Marit Lage Token': 'Marit Lage, a Legendary 20/20 Black Avatar Creature Token with Flying and Indestructible',
            'The Black Beast of Aaargh Token': 'The Black Beast of Aaargh, a Legendary 20/20 Black Avatar Creature Token with Flying and Indestructible',

            'Agate Instigator Token': 'Agate Instigator, a 1/1 Red Lizard Rogue Creature Token with "Whenever another creature you control enters, this creature deals 1 damage to each opponent."',

            'Nalaar Aetherjet, a X/X Colorless Vehicle Artifact Token': 'Nalaar Aetherjet, a */* Colorless Vehicle Artifact Token with Flying and Crew 2',
            'Nalaar Aetherjet, a */* Colorless Vehicle Artifact Token': 'Nalaar Aetherjet, a */* Colorless Vehicle Artifact Token with Flying and Crew 2',
            'Nalaar Aetherjet, a 0/0 Colorless Vehicle Artifact Token': 'Nalaar Aetherjet, a */* Colorless Vehicle Artifact Token with Flying and Crew 2',

            'Copy Token': 'Copy, a Colorless Token',
            'Copy, a Colorless Token': 'Copy, a Colorless Token',

            '2/2 Five-Color Citizen Creature Token': '2/2 Five-Color Citizen Creature Token',
        } as Record<string, string>).map(async ([input, expected]) => {
            const card = await DeckCard.parse(input).load();

            if (card.card) {
                this.assert_match(
                    expected,
                    card.display_face().token_name(),
                    `{actual} matches expected for "${input}"`,
                    `{actual} does not match {expected} for "${input}"`,
                );
            }
        }));
    }
}
