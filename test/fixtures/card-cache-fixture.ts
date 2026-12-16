import {Card} from "../../scryfall/types";
import {CardCache} from "../../card-cache";

export function load_card_cache() {
    // CardCache.store_card();

    // DeckCard.CACHE.put_all(Object.fromEntries(Object.entries(TEST_FIXTURE)
    //     .map(([key, id]) => [key, CARD_FIXTURE[id]])));
}

const CARD_FIXTURE: Record<string, Card> = {
    "11bafc20-499d-42ab-a2d4-8cd656008994": {
        "object": "card",
        "id": "11bafc20-499d-42ab-a2d4-8cd656008994",
        "oracle_id": "693e57f0-2eef-44b1-9595-156398e47fc4",
        "multiverse_ids": [],
        "name": "Phyrexian Beast",
        "lang": "en",
        "released_at": "2026-10-02",
        "uri": "https://api.scryfall.com/cards/11bafc20-499d-42ab-a2d4-8cd656008994",
        "scryfall_uri": "https://scryfall.com/card/tfdc/11/phyrexian-beast?utm_source=api",
        "layout": "token",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-09-18T18:04:29Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/1/1/11bafc20-499d-42ab-a2d4-8cd656008994.jpg?1789754669",
            "normal": "https://cards.scryfall.io/normal/front/1/1/11bafc20-499d-42ab-a2d4-8cd656008994.jpg?1789754669",
            "large": "https://cards.scryfall.io/large/front/1/1/11bafc20-499d-42ab-a2d4-8cd656008994.jpg?1789754669",
            "png": "https://cards.scryfall.io/png/front/1/1/11bafc20-499d-42ab-a2d4-8cd656008994.png?1789754669",
            "art_crop": "https://cards.scryfall.io/art_crop/front/1/1/11bafc20-499d-42ab-a2d4-8cd656008994.jpg?1789754669",
            "border_crop": "https://cards.scryfall.io/border_crop/front/1/1/11bafc20-499d-42ab-a2d4-8cd656008994.jpg?1789754669",
            "thumb": "https://cards.scryfall.io/thumb/front/1/1/11bafc20-499d-42ab-a2d4-8cd656008994.webp?1789754669",
            "grid": "https://cards.scryfall.io/grid/front/1/1/11bafc20-499d-42ab-a2d4-8cd656008994.webp?1789754669",
            "display": "https://cards.scryfall.io/display/front/1/1/11bafc20-499d-42ab-a2d4-8cd656008994.webp?1789754669",
            "art": "https://cards.scryfall.io/art/front/1/1/11bafc20-499d-42ab-a2d4-8cd656008994.webp?1789754669",
            "crop": "https://cards.scryfall.io/crop/front/1/1/11bafc20-499d-42ab-a2d4-8cd656008994.webp?1789754669",
            "jpeg": "https://cards.scryfall.io/normal/front/1/1/11bafc20-499d-42ab-a2d4-8cd656008994.jpg?1789754669"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Token Creature — Phyrexian Beast",
        "oracle_text": "",
        "power": "4",
        "toughness": "4",
        "colors": [
            "G"
        ],
        "color_identity": [
            "G"
        ],
        "keywords": [],
        "all_parts": [
            {
                "object": "related_card",
                "id": "11bafc20-499d-42ab-a2d4-8cd656008994",
                "component": "token",
                "name": "Phyrexian Beast",
                "type_line": "Token Creature — Phyrexian Beast",
                "uri": "https://api.scryfall.com/cards/11bafc20-499d-42ab-a2d4-8cd656008994"
            },
            {
                "object": "related_card",
                "id": "d43ef6eb-99ed-45a6-aee1-e87d3780d094",
                "component": "combo_piece",
                "name": "Ezuri's Predation",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/d43ef6eb-99ed-45a6-aee1-e87d3780d094"
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": true,
        "variation": false,
        "set_id": "9c2ab581-f38a-4a77-8bf6-585ba8bb9c0b",
        "set": "tfdc",
        "set_name": "Foundations Commander Tokens",
        "set_type": "token",
        "set_uri": "https://api.scryfall.com/sets/9c2ab581-f38a-4a77-8bf6-585ba8bb9c0b",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Atfdc&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/tfdc?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/11bafc20-499d-42ab-a2d4-8cd656008994/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A693e57f0-2eef-44b1-9595-156398e47fc4&unique=prints",
        "collector_number": "11",
        "digital": false,
        "rarity": "common",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Svetlin Velinov",
        "artist_ids": [
            "ffd063ae-c097-4f26-b2e6-b1e2137708bc"
        ],
        "illustration_id": "88769416-91f4-4f15-aa93-6f0acca8cc6c",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": false,
        "story_spotlight": false,
        "prices": {
            "usd": null,
            "usd_foil": null,
            "usd_etched": null,
            "eur": null,
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DPhyrexian%2BBeast",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DPhyrexian%2BBeast",
            "edhrec": "https://edhrec.com/route/?cc=Phyrexian+Beast"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fmagic%2Fproduct%3FproductLineName%3Dmagic%26q%3DPhyrexian%2BBeast%26view%3Dgrid",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products/Search?referrer=scryfall&searchString=Phyrexian+Beast&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Phyrexian+Beast&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "215c8aec-f26f-4777-aa90-252e537f5df9": {
        "object": "card",
        "id": "215c8aec-f26f-4777-aa90-252e537f5df9",
        "oracle_id": "6bb61f34-5d57-4eaa-a02c-f5d08c1ee920",
        "multiverse_ids": [],
        "name": "Beast",
        "lang": "en",
        "released_at": "2026-11-13",
        "uri": "https://api.scryfall.com/cards/215c8aec-f26f-4777-aa90-252e537f5df9",
        "scryfall_uri": "https://scryfall.com/card/ttrc/4/beast?utm_source=api",
        "layout": "token",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-10-30T12:28:51Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/2/1/215c8aec-f26f-4777-aa90-252e537f5df9.jpg?1793363331",
            "normal": "https://cards.scryfall.io/normal/front/2/1/215c8aec-f26f-4777-aa90-252e537f5df9.jpg?1793363331",
            "large": "https://cards.scryfall.io/large/front/2/1/215c8aec-f26f-4777-aa90-252e537f5df9.jpg?1793363331",
            "png": "https://cards.scryfall.io/png/front/2/1/215c8aec-f26f-4777-aa90-252e537f5df9.png?1793363331",
            "art_crop": "https://cards.scryfall.io/art_crop/front/2/1/215c8aec-f26f-4777-aa90-252e537f5df9.jpg?1793363331",
            "border_crop": "https://cards.scryfall.io/border_crop/front/2/1/215c8aec-f26f-4777-aa90-252e537f5df9.jpg?1793363331",
            "thumb": "https://cards.scryfall.io/thumb/front/2/1/215c8aec-f26f-4777-aa90-252e537f5df9.webp?1793363331",
            "grid": "https://cards.scryfall.io/grid/front/2/1/215c8aec-f26f-4777-aa90-252e537f5df9.webp?1793363331",
            "display": "https://cards.scryfall.io/display/front/2/1/215c8aec-f26f-4777-aa90-252e537f5df9.webp?1793363331",
            "art": "https://cards.scryfall.io/art/front/2/1/215c8aec-f26f-4777-aa90-252e537f5df9.webp?1793363331",
            "crop": "https://cards.scryfall.io/crop/front/2/1/215c8aec-f26f-4777-aa90-252e537f5df9.webp?1793363331",
            "jpeg": "https://cards.scryfall.io/normal/front/2/1/215c8aec-f26f-4777-aa90-252e537f5df9.jpg?1793363331"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Token Creature — Beast",
        "oracle_text": "",
        "power": "3",
        "toughness": "3",
        "colors": [
            "G"
        ],
        "color_identity": [
            "G"
        ],
        "keywords": [],
        "all_parts": [
            {
                "object": "related_card",
                "id": "19ca91ea-dffd-44a9-a54a-c664d83c357b",
                "component": "combo_piece",
                "name": "Druid of Horns",
                "type_line": "Creature — Human Druid",
                "uri": "https://api.scryfall.com/cards/19ca91ea-dffd-44a9-a54a-c664d83c357b"
            },
            {
                "object": "related_card",
                "id": "beda7acd-e970-4222-9577-5133765d6052",
                "component": "combo_piece",
                "name": "Thragtusk",
                "type_line": "Creature — Beast",
                "uri": "https://api.scryfall.com/cards/beda7acd-e970-4222-9577-5133765d6052"
            },
            {
                "object": "related_card",
                "id": "6b12a208-0ecf-4403-b988-d8c5ccc2906d",
                "component": "combo_piece",
                "name": "Garruk Wildspeaker",
                "type_line": "Legendary Planeswalker — Garruk",
                "uri": "https://api.scryfall.com/cards/6b12a208-0ecf-4403-b988-d8c5ccc2906d"
            },
            {
                "object": "related_card",
                "id": "88cf1c67-9edc-42dd-ba7f-96baab25813a",
                "component": "combo_piece",
                "name": "Pulse of the Tangle",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/88cf1c67-9edc-42dd-ba7f-96baab25813a"
            },
            {
                "object": "related_card",
                "id": "79cfc0d7-fccb-47fb-87b6-08dd32528be6",
                "component": "combo_piece",
                "name": "Garruk, Primal Hunter",
                "type_line": "Legendary Planeswalker — Garruk",
                "uri": "https://api.scryfall.com/cards/79cfc0d7-fccb-47fb-87b6-08dd32528be6"
            },
            {
                "object": "related_card",
                "id": "5ab07f63-f52f-47b8-8dd1-a1d6414b6ba2",
                "component": "combo_piece",
                "name": "Wild Endeavor",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/5ab07f63-f52f-47b8-8dd1-a1d6414b6ba2"
            },
            {
                "object": "related_card",
                "id": "d8c0c7e7-81f5-4e75-8120-95488fd6ff60",
                "component": "combo_piece",
                "name": "Feral Incarnation",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/d8c0c7e7-81f5-4e75-8120-95488fd6ff60"
            },
            {
                "object": "related_card",
                "id": "5c7ce150-5a57-47d4-a076-7249c36a2d78",
                "component": "combo_piece",
                "name": "Garruk, Unleashed",
                "type_line": "Legendary Planeswalker — Garruk",
                "uri": "https://api.scryfall.com/cards/5c7ce150-5a57-47d4-a076-7249c36a2d78"
            },
            {
                "object": "related_card",
                "id": "be0d51ff-9a01-41bd-8e80-ee1e7117d695",
                "component": "combo_piece",
                "name": "Elder Gargaroth",
                "type_line": "Creature — Beast",
                "uri": "https://api.scryfall.com/cards/be0d51ff-9a01-41bd-8e80-ee1e7117d695"
            },
            {
                "object": "related_card",
                "id": "78bbdc81-d47f-4f0a-b359-c146cc07931d",
                "component": "combo_piece",
                "name": "Fresh Meat",
                "type_line": "Instant",
                "uri": "https://api.scryfall.com/cards/78bbdc81-d47f-4f0a-b359-c146cc07931d"
            },
            {
                "object": "related_card",
                "id": "265b59b4-e32f-4c73-b896-8fb1e88d8d52",
                "component": "combo_piece",
                "name": "Savage Conception",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/265b59b4-e32f-4c73-b896-8fb1e88d8d52"
            },
            {
                "object": "related_card",
                "id": "c7ea6b4f-36bb-4c84-a3cb-f962ece41b2b",
                "component": "combo_piece",
                "name": "Radagast, Wizard of Wilds",
                "type_line": "Legendary Creature — Avatar Wizard",
                "uri": "https://api.scryfall.com/cards/c7ea6b4f-36bb-4c84-a3cb-f962ece41b2b"
            },
            {
                "object": "related_card",
                "id": "ca8e8a9a-d673-4644-9eec-f4f549307d9b",
                "component": "token",
                "name": "Beast",
                "type_line": "Token Creature — Beast",
                "uri": "https://api.scryfall.com/cards/ca8e8a9a-d673-4644-9eec-f4f549307d9b"
            },
            {
                "object": "related_card",
                "id": "433e853d-bdd6-4151-ae17-97b0c05083f9",
                "component": "combo_piece",
                "name": "Vivien, Monsters' Advocate",
                "type_line": "Legendary Planeswalker — Vivien",
                "uri": "https://api.scryfall.com/cards/433e853d-bdd6-4151-ae17-97b0c05083f9"
            },
            {
                "object": "related_card",
                "id": "3ca5c492-e7e8-48c3-ba98-db1ff50759bc",
                "component": "combo_piece",
                "name": "Trumpeting Gnarr",
                "type_line": "Creature — Beast",
                "uri": "https://api.scryfall.com/cards/3ca5c492-e7e8-48c3-ba98-db1ff50759bc"
            },
            {
                "object": "related_card",
                "id": "1929cf4b-0d18-4f7d-a631-621a378ff015",
                "component": "combo_piece",
                "name": "Beast Within",
                "type_line": "Instant",
                "uri": "https://api.scryfall.com/cards/1929cf4b-0d18-4f7d-a631-621a378ff015"
            },
            {
                "object": "related_card",
                "id": "a34a1550-183a-4f7d-ba28-f3249e13a9d6",
                "component": "combo_piece",
                "name": "Sawtusk Demolisher",
                "type_line": "Creature — Beast",
                "uri": "https://api.scryfall.com/cards/a34a1550-183a-4f7d-ba28-f3249e13a9d6"
            },
            {
                "object": "related_card",
                "id": "e3563033-b1a9-402b-b289-4845efb17bfe",
                "component": "combo_piece",
                "name": "Soul of Zendikar",
                "type_line": "Creature — Avatar",
                "uri": "https://api.scryfall.com/cards/e3563033-b1a9-402b-b289-4845efb17bfe"
            },
            {
                "object": "related_card",
                "id": "f2c2f50e-ccfd-494e-ac52-fc4846f1f4ea",
                "component": "combo_piece",
                "name": "The Huntsman's Redemption",
                "type_line": "Enchantment — Saga",
                "uri": "https://api.scryfall.com/cards/f2c2f50e-ccfd-494e-ac52-fc4846f1f4ea"
            },
            {
                "object": "related_card",
                "id": "b40a7f65-10fe-4ce5-ad1c-be53a635d7a9",
                "component": "combo_piece",
                "name": "Midsummer Revel",
                "type_line": "Enchantment",
                "uri": "https://api.scryfall.com/cards/b40a7f65-10fe-4ce5-ad1c-be53a635d7a9"
            },
            {
                "object": "related_card",
                "id": "167eac91-56a8-4bfe-ac95-bb460e0206fa",
                "component": "combo_piece",
                "name": "Somberwald Beastmaster",
                "type_line": "Creature — Human Ranger",
                "uri": "https://api.scryfall.com/cards/167eac91-56a8-4bfe-ac95-bb460e0206fa"
            },
            {
                "object": "related_card",
                "id": "4ab96b42-4240-4a24-bf58-c035ca8ec66b",
                "component": "combo_piece",
                "name": "Herd Migration",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/4ab96b42-4240-4a24-bf58-c035ca8ec66b"
            },
            {
                "object": "related_card",
                "id": "5a20acbc-6ca8-4b0c-ab7e-4bb8d429336b",
                "component": "combo_piece",
                "name": "Curious Herd",
                "type_line": "Instant",
                "uri": "https://api.scryfall.com/cards/5a20acbc-6ca8-4b0c-ab7e-4bb8d429336b"
            },
            {
                "object": "related_card",
                "id": "3041bd1d-86cd-4c7c-b6d7-a33a7ae202fb",
                "component": "combo_piece",
                "name": "Bringer of the Green Dawn",
                "type_line": "Creature — Bringer",
                "uri": "https://api.scryfall.com/cards/3041bd1d-86cd-4c7c-b6d7-a33a7ae202fb"
            },
            {
                "object": "related_card",
                "id": "f1623228-0935-4a8d-863c-249d613bd3ab",
                "component": "combo_piece",
                "name": "Primeval Bounty",
                "type_line": "Enchantment",
                "uri": "https://api.scryfall.com/cards/f1623228-0935-4a8d-863c-249d613bd3ab"
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": true,
        "variation": false,
        "set_id": "6d9b2a73-ef3f-4d0d-9bb5-20a52db32504",
        "set": "ttrc",
        "set_name": "Star Trek Commander Tokens",
        "set_type": "token",
        "set_uri": "https://api.scryfall.com/sets/6d9b2a73-ef3f-4d0d-9bb5-20a52db32504",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Attrc&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/ttrc?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/215c8aec-f26f-4777-aa90-252e537f5df9/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A6bb61f34-5d57-4eaa-a02c-f5d08c1ee920&unique=prints",
        "collector_number": "4",
        "digital": false,
        "rarity": "common",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Arthur Yuan",
        "artist_ids": [
            "0c066852-6fdb-42d0-aab9-db4038850da0"
        ],
        "illustration_id": "6ce69420-bcd4-4a52-8096-46de452d5fe4",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": false,
        "story_spotlight": false,
        "promo_types": [
            "universesbeyond"
        ],
        "prices": {
            "usd": null,
            "usd_foil": null,
            "usd_etched": null,
            "eur": null,
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DBeast",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DBeast",
            "edhrec": "https://edhrec.com/route/?cc=Beast"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fmagic%2Fproduct%3FproductLineName%3Dmagic%26q%3DBeast%26view%3Dgrid",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products/Search?referrer=scryfall&searchString=Beast&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Beast&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "25fca5a7-3b61-4e1e-83a3-a312c06fd922": {
        "object": "card",
        "id": "25fca5a7-3b61-4e1e-83a3-a312c06fd922",
        "oracle_id": "48e9147e-59f7-4693-83d7-7f514be871bc",
        "multiverse_ids": [],
        "name": "Marit Lage",
        "lang": "en",
        "released_at": "2024-06-14",
        "uri": "https://api.scryfall.com/cards/25fca5a7-3b61-4e1e-83a3-a312c06fd922",
        "scryfall_uri": "https://scryfall.com/card/tm3c/11/marit-lage?utm_source=api",
        "layout": "token",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T02:52:06Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/2/5/25fca5a7-3b61-4e1e-83a3-a312c06fd922.jpg?1783911126",
            "normal": "https://cards.scryfall.io/normal/front/2/5/25fca5a7-3b61-4e1e-83a3-a312c06fd922.jpg?1783911126",
            "large": "https://cards.scryfall.io/large/front/2/5/25fca5a7-3b61-4e1e-83a3-a312c06fd922.jpg?1783911126",
            "png": "https://cards.scryfall.io/png/front/2/5/25fca5a7-3b61-4e1e-83a3-a312c06fd922.png?1783911126",
            "art_crop": "https://cards.scryfall.io/art_crop/front/2/5/25fca5a7-3b61-4e1e-83a3-a312c06fd922.jpg?1783911126",
            "border_crop": "https://cards.scryfall.io/border_crop/front/2/5/25fca5a7-3b61-4e1e-83a3-a312c06fd922.jpg?1783911126",
            "thumb": "https://cards.scryfall.io/thumb/front/2/5/25fca5a7-3b61-4e1e-83a3-a312c06fd922.webp?1783911126",
            "grid": "https://cards.scryfall.io/grid/front/2/5/25fca5a7-3b61-4e1e-83a3-a312c06fd922.webp?1783911126",
            "display": "https://cards.scryfall.io/display/front/2/5/25fca5a7-3b61-4e1e-83a3-a312c06fd922.webp?1783911126",
            "art": "https://cards.scryfall.io/art/front/2/5/25fca5a7-3b61-4e1e-83a3-a312c06fd922.webp?1783911126",
            "crop": "https://cards.scryfall.io/crop/front/2/5/25fca5a7-3b61-4e1e-83a3-a312c06fd922.webp?1783911126",
            "jpeg": "https://cards.scryfall.io/normal/front/2/5/25fca5a7-3b61-4e1e-83a3-a312c06fd922.jpg?1783911126"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Token Legendary Creature — Avatar",
        "oracle_text": "Flying, indestructible",
        "power": "20",
        "toughness": "20",
        "colors": [
            "B"
        ],
        "color_identity": [
            "B"
        ],
        "keywords": [
            "Flying",
            "Indestructible"
        ],
        "all_parts": [
            {
                "object": "related_card",
                "id": "25fca5a7-3b61-4e1e-83a3-a312c06fd922",
                "component": "token",
                "name": "Marit Lage",
                "type_line": "Token Legendary Creature — Avatar",
                "uri": "https://api.scryfall.com/cards/25fca5a7-3b61-4e1e-83a3-a312c06fd922"
            },
            {
                "object": "related_card",
                "id": "a8538685-e36b-43ee-b756-7a89bc24f330",
                "component": "combo_piece",
                "name": "Marit Lage's Slumber",
                "type_line": "Legendary Snow Enchantment",
                "uri": "https://api.scryfall.com/cards/a8538685-e36b-43ee-b756-7a89bc24f330"
            },
            {
                "object": "related_card",
                "id": "13a4a3e6-77d4-453e-9978-68352fcf8d29",
                "component": "combo_piece",
                "name": "Dark Depths",
                "type_line": "Legendary Snow Land",
                "uri": "https://api.scryfall.com/cards/13a4a3e6-77d4-453e-9978-68352fcf8d29"
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": true,
        "variation": false,
        "set_id": "e912a6f3-790f-4950-bacf-4693f517b469",
        "set": "tm3c",
        "set_name": "Modern Horizons 3 Commander Tokens",
        "set_type": "token",
        "set_uri": "https://api.scryfall.com/sets/e912a6f3-790f-4950-bacf-4693f517b469",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Atm3c&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/tm3c?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/25fca5a7-3b61-4e1e-83a3-a312c06fd922/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A48e9147e-59f7-4693-83d7-7f514be871bc&unique=prints",
        "collector_number": "11",
        "digital": false,
        "rarity": "common",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Stephan Martiniere",
        "artist_ids": [
            "018799f5-76d7-4849-9375-f1b9030977e6"
        ],
        "illustration_id": "75f2b602-76dd-448f-82d0-0f42c71830ec",
        "border_color": "black",
        "frame": "2015",
        "frame_effects": [
            "legendary"
        ],
        "full_art": false,
        "textless": false,
        "booster": false,
        "story_spotlight": false,
        "prices": {
            "usd": null,
            "usd_foil": null,
            "usd_etched": null,
            "eur": null,
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DMarit%2BLage",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DMarit%2BLage",
            "edhrec": "https://edhrec.com/route/?cc=Marit+Lage"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fmagic%2Fproduct%3FproductLineName%3Dmagic%26q%3DMarit%2BLage%26view%3Dgrid",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products/Search?referrer=scryfall&searchString=Marit+Lage&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Marit+Lage&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "2646dda1-05f0-49e4-b610-19205784b3b0": {
        "object": "card",
        "id": "2646dda1-05f0-49e4-b610-19205784b3b0",
        "oracle_id": "81183cc6-d39c-4e51-a982-2351588987aa",
        "multiverse_ids": [],
        "name": "Fungus Beast",
        "lang": "en",
        "released_at": "2026-04-24",
        "uri": "https://api.scryfall.com/cards/2646dda1-05f0-49e4-b610-19205784b3b0",
        "scryfall_uri": "https://scryfall.com/card/tsoc/17/fungus-beast?utm_source=api",
        "layout": "token",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T00:46:10Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/2/6/2646dda1-05f0-49e4-b610-19205784b3b0.jpg?1783903570",
            "normal": "https://cards.scryfall.io/normal/front/2/6/2646dda1-05f0-49e4-b610-19205784b3b0.jpg?1783903570",
            "large": "https://cards.scryfall.io/large/front/2/6/2646dda1-05f0-49e4-b610-19205784b3b0.jpg?1783903570",
            "png": "https://cards.scryfall.io/png/front/2/6/2646dda1-05f0-49e4-b610-19205784b3b0.png?1783903570",
            "art_crop": "https://cards.scryfall.io/art_crop/front/2/6/2646dda1-05f0-49e4-b610-19205784b3b0.jpg?1783903570",
            "border_crop": "https://cards.scryfall.io/border_crop/front/2/6/2646dda1-05f0-49e4-b610-19205784b3b0.jpg?1783903570",
            "thumb": "https://cards.scryfall.io/thumb/front/2/6/2646dda1-05f0-49e4-b610-19205784b3b0.webp?1783903570",
            "grid": "https://cards.scryfall.io/grid/front/2/6/2646dda1-05f0-49e4-b610-19205784b3b0.webp?1783903570",
            "display": "https://cards.scryfall.io/display/front/2/6/2646dda1-05f0-49e4-b610-19205784b3b0.webp?1783903570",
            "art": "https://cards.scryfall.io/art/front/2/6/2646dda1-05f0-49e4-b610-19205784b3b0.webp?1783903570",
            "crop": "https://cards.scryfall.io/crop/front/2/6/2646dda1-05f0-49e4-b610-19205784b3b0.webp?1783903570",
            "jpeg": "https://cards.scryfall.io/normal/front/2/6/2646dda1-05f0-49e4-b610-19205784b3b0.jpg?1783903570"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Token Creature — Fungus Beast",
        "oracle_text": "Trample",
        "power": "4",
        "toughness": "4",
        "colors": [
            "G"
        ],
        "color_identity": [
            "G"
        ],
        "keywords": [
            "Trample"
        ],
        "all_parts": [
            {
                "object": "related_card",
                "id": "2646dda1-05f0-49e4-b610-19205784b3b0",
                "component": "token",
                "name": "Fungus Beast",
                "type_line": "Token Creature — Fungus Beast",
                "uri": "https://api.scryfall.com/cards/2646dda1-05f0-49e4-b610-19205784b3b0"
            },
            {
                "object": "related_card",
                "id": "80dd8180-668a-41e4-a4e9-ebdd71345841",
                "component": "combo_piece",
                "name": "Trudge Garden",
                "type_line": "Enchantment",
                "uri": "https://api.scryfall.com/cards/80dd8180-668a-41e4-a4e9-ebdd71345841"
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper",
            "mtgo"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": true,
        "variation": false,
        "set_id": "cb590d57-927c-437a-934c-7f774881d1c9",
        "set": "tsoc",
        "set_name": "Secrets of Strixhaven Commander Tokens",
        "set_type": "token",
        "set_uri": "https://api.scryfall.com/sets/cb590d57-927c-437a-934c-7f774881d1c9",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Atsoc&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/tsoc?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/2646dda1-05f0-49e4-b610-19205784b3b0/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A81183cc6-d39c-4e51-a982-2351588987aa&unique=prints",
        "collector_number": "17",
        "digital": false,
        "rarity": "common",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Adam Paquette",
        "artist_ids": [
            "89023dad-e6c0-41e0-83fb-eb2bfbbdc3f2"
        ],
        "illustration_id": "29556cc7-f22b-4c9c-b80b-4f1d95f82f59",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": false,
        "story_spotlight": false,
        "prices": {
            "usd": null,
            "usd_foil": null,
            "usd_etched": null,
            "eur": null,
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DFungus%2BBeast",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DFungus%2BBeast",
            "edhrec": "https://edhrec.com/route/?cc=Fungus+Beast"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fmagic%2Fproduct%3FproductLineName%3Dmagic%26q%3DFungus%2BBeast%26view%3Dgrid",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products/Search?referrer=scryfall&searchString=Fungus+Beast&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Fungus+Beast&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "29b7ecd1-c70e-467c-a9ea-99c2668c3405": {
        "object": "card",
        "id": "29b7ecd1-c70e-467c-a9ea-99c2668c3405",
        "oracle_id": "9dba1bc2-a76d-412c-bc0e-f7b8eac800f4",
        "multiverse_ids": [],
        "tcgplayer_id": 130173,
        "name": "Beast",
        "lang": "en",
        "released_at": "2017-04-28",
        "uri": "https://api.scryfall.com/cards/29b7ecd1-c70e-467c-a9ea-99c2668c3405",
        "scryfall_uri": "https://scryfall.com/card/takh/21/beast?utm_source=api",
        "layout": "token",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T09:53:31Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/2/9/29b7ecd1-c70e-467c-a9ea-99c2668c3405.jpg?1783936411",
            "normal": "https://cards.scryfall.io/normal/front/2/9/29b7ecd1-c70e-467c-a9ea-99c2668c3405.jpg?1783936411",
            "large": "https://cards.scryfall.io/large/front/2/9/29b7ecd1-c70e-467c-a9ea-99c2668c3405.jpg?1783936411",
            "png": "https://cards.scryfall.io/png/front/2/9/29b7ecd1-c70e-467c-a9ea-99c2668c3405.png?1783936411",
            "art_crop": "https://cards.scryfall.io/art_crop/front/2/9/29b7ecd1-c70e-467c-a9ea-99c2668c3405.jpg?1783936411",
            "border_crop": "https://cards.scryfall.io/border_crop/front/2/9/29b7ecd1-c70e-467c-a9ea-99c2668c3405.jpg?1783936411",
            "thumb": "https://cards.scryfall.io/thumb/front/2/9/29b7ecd1-c70e-467c-a9ea-99c2668c3405.webp?1783936411",
            "grid": "https://cards.scryfall.io/grid/front/2/9/29b7ecd1-c70e-467c-a9ea-99c2668c3405.webp?1783936411",
            "display": "https://cards.scryfall.io/display/front/2/9/29b7ecd1-c70e-467c-a9ea-99c2668c3405.webp?1783936411",
            "art": "https://cards.scryfall.io/art/front/2/9/29b7ecd1-c70e-467c-a9ea-99c2668c3405.webp?1783936411",
            "crop": "https://cards.scryfall.io/crop/front/2/9/29b7ecd1-c70e-467c-a9ea-99c2668c3405.webp?1783936411",
            "jpeg": "https://cards.scryfall.io/normal/front/2/9/29b7ecd1-c70e-467c-a9ea-99c2668c3405.jpg?1783936411"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Token Creature — Beast",
        "oracle_text": "",
        "power": "4",
        "toughness": "2",
        "colors": [
            "G"
        ],
        "color_identity": [
            "G"
        ],
        "keywords": [],
        "all_parts": [
            {
                "object": "related_card",
                "id": "29b7ecd1-c70e-467c-a9ea-99c2668c3405",
                "component": "token",
                "name": "Beast",
                "type_line": "Token Creature — Beast",
                "uri": "https://api.scryfall.com/cards/29b7ecd1-c70e-467c-a9ea-99c2668c3405"
            },
            {
                "object": "related_card",
                "id": "acadb754-4a3b-4633-b784-252c0e1ab650",
                "component": "combo_piece",
                "name": "Trial of Strength",
                "type_line": "Enchantment",
                "uri": "https://api.scryfall.com/cards/acadb754-4a3b-4633-b784-252c0e1ab650"
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": false,
        "nonfoil": true,
        "finishes": [
            "nonfoil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": false,
        "variation": false,
        "set_id": "739edf06-0069-4a07-8995-18ff67083e8e",
        "set": "takh",
        "set_name": "Amonkhet Tokens",
        "set_type": "token",
        "set_uri": "https://api.scryfall.com/sets/739edf06-0069-4a07-8995-18ff67083e8e",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Atakh&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/takh?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/29b7ecd1-c70e-467c-a9ea-99c2668c3405/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A9dba1bc2-a76d-412c-bc0e-f7b8eac800f4&unique=prints",
        "collector_number": "21",
        "digital": false,
        "rarity": "common",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Kieran Yanner",
        "artist_ids": [
            "aa7e89ed-d294-4633-9057-ce04dacfcfa4"
        ],
        "illustration_id": "8201cd84-831a-4646-a95d-88df5d51d771",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": true,
        "story_spotlight": false,
        "promo_types": [
            "setpromo"
        ],
        "prices": {
            "usd": "0.11",
            "usd_foil": null,
            "usd_etched": null,
            "eur": null,
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DBeast",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DBeast",
            "edhrec": "https://edhrec.com/route/?cc=Beast"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fproduct%2F130173%3Fpage%3D1",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products/Search?referrer=scryfall&searchString=Beast&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Beast&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "2a3d4bf9-2107-4686-8df5-cd7c934d0691": {
        "object": "card",
        "id": "2a3d4bf9-2107-4686-8df5-cd7c934d0691",
        "oracle_id": "ee6f463c-5dd3-4a1d-8543-7f7cf7f27f48",
        "multiverse_ids": [],
        "name": "Bird",
        "lang": "en",
        "released_at": "2025-08-01",
        "uri": "https://api.scryfall.com/cards/2a3d4bf9-2107-4686-8df5-cd7c934d0691",
        "scryfall_uri": "https://scryfall.com/card/teoc/3/bird?utm_source=api",
        "layout": "token",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T01:23:13Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/2/a/2a3d4bf9-2107-4686-8df5-cd7c934d0691.jpg?1783905793",
            "normal": "https://cards.scryfall.io/normal/front/2/a/2a3d4bf9-2107-4686-8df5-cd7c934d0691.jpg?1783905793",
            "large": "https://cards.scryfall.io/large/front/2/a/2a3d4bf9-2107-4686-8df5-cd7c934d0691.jpg?1783905793",
            "png": "https://cards.scryfall.io/png/front/2/a/2a3d4bf9-2107-4686-8df5-cd7c934d0691.png?1783905793",
            "art_crop": "https://cards.scryfall.io/art_crop/front/2/a/2a3d4bf9-2107-4686-8df5-cd7c934d0691.jpg?1783905793",
            "border_crop": "https://cards.scryfall.io/border_crop/front/2/a/2a3d4bf9-2107-4686-8df5-cd7c934d0691.jpg?1783905793",
            "thumb": "https://cards.scryfall.io/thumb/front/2/a/2a3d4bf9-2107-4686-8df5-cd7c934d0691.webp?1783905793",
            "grid": "https://cards.scryfall.io/grid/front/2/a/2a3d4bf9-2107-4686-8df5-cd7c934d0691.webp?1783905793",
            "display": "https://cards.scryfall.io/display/front/2/a/2a3d4bf9-2107-4686-8df5-cd7c934d0691.webp?1783905793",
            "art": "https://cards.scryfall.io/art/front/2/a/2a3d4bf9-2107-4686-8df5-cd7c934d0691.webp?1783905793",
            "crop": "https://cards.scryfall.io/crop/front/2/a/2a3d4bf9-2107-4686-8df5-cd7c934d0691.webp?1783905793",
            "jpeg": "https://cards.scryfall.io/normal/front/2/a/2a3d4bf9-2107-4686-8df5-cd7c934d0691.jpg?1783905793"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Token Creature — Bird",
        "oracle_text": "Flying",
        "power": "2",
        "toughness": "2",
        "colors": [
            "U"
        ],
        "color_identity": [
            "U"
        ],
        "keywords": [
            "Flying"
        ],
        "all_parts": [
            {
                "object": "related_card",
                "id": "f3afb862-c156-495b-a0df-4c4ed0bbc869",
                "component": "combo_piece",
                "name": "Perch Protection",
                "type_line": "Instant",
                "uri": "https://api.scryfall.com/cards/f3afb862-c156-495b-a0df-4c4ed0bbc869"
            },
            {
                "object": "related_card",
                "id": "b18492fa-5b44-40aa-bf1d-1c8c4676b465",
                "component": "combo_piece",
                "name": "Song of Eärendil",
                "type_line": "Enchantment — Saga",
                "uri": "https://api.scryfall.com/cards/b18492fa-5b44-40aa-bf1d-1c8c4676b465"
            },
            {
                "object": "related_card",
                "id": "c7ea6b4f-36bb-4c84-a3cb-f962ece41b2b",
                "component": "combo_piece",
                "name": "Radagast, Wizard of Wilds",
                "type_line": "Legendary Creature — Avatar Wizard",
                "uri": "https://api.scryfall.com/cards/c7ea6b4f-36bb-4c84-a3cb-f962ece41b2b"
            },
            {
                "object": "related_card",
                "id": "28f1889d-b345-4d20-9e0c-3b926f977bfa",
                "component": "combo_piece",
                "name": "Strix Serenade",
                "type_line": "Instant",
                "uri": "https://api.scryfall.com/cards/28f1889d-b345-4d20-9e0c-3b926f977bfa"
            },
            {
                "object": "related_card",
                "id": "83d0b761-d694-4232-9f40-5bd8c82a05f1",
                "component": "combo_piece",
                "name": "Swan Song",
                "type_line": "Instant",
                "uri": "https://api.scryfall.com/cards/83d0b761-d694-4232-9f40-5bd8c82a05f1"
            },
            {
                "object": "related_card",
                "id": "2a3d4bf9-2107-4686-8df5-cd7c934d0691",
                "component": "token",
                "name": "Bird",
                "type_line": "Token Creature — Bird",
                "uri": "https://api.scryfall.com/cards/2a3d4bf9-2107-4686-8df5-cd7c934d0691"
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper",
            "mtgo"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": true,
        "variation": false,
        "set_id": "a447114b-d795-4222-b903-b578f7ce8c23",
        "set": "teoc",
        "set_name": "Edge of Eternities Commander Tokens",
        "set_type": "token",
        "set_uri": "https://api.scryfall.com/sets/a447114b-d795-4222-b903-b578f7ce8c23",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Ateoc&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/teoc?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/2a3d4bf9-2107-4686-8df5-cd7c934d0691/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3Aee6f463c-5dd3-4a1d-8543-7f7cf7f27f48&unique=prints",
        "collector_number": "3",
        "digital": false,
        "rarity": "common",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Alessandra Pisano",
        "artist_ids": [
            "15869690-bf3c-4498-a577-409a6bde5c83"
        ],
        "illustration_id": "ef597518-594c-4993-a419-75dcb2afab50",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": false,
        "story_spotlight": false,
        "prices": {
            "usd": null,
            "usd_foil": null,
            "usd_etched": null,
            "eur": null,
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DBird",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DBird",
            "edhrec": "https://edhrec.com/route/?cc=Bird"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fmagic%2Fproduct%3FproductLineName%3Dmagic%26q%3DBird%26view%3Dgrid",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products/Search?referrer=scryfall&searchString=Bird&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Bird&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "2e781bfd-f8cb-4d20-b977-4359f3a21311": {
        "object": "card",
        "id": "2e781bfd-f8cb-4d20-b977-4359f3a21311",
        "oracle_id": "b34bb2dc-c1af-4d77-b0b3-a0fb342a5fc6",
        "multiverse_ids": [],
        "tcgplayer_id": 723327,
        "name": "Forest",
        "lang": "en",
        "released_at": "2027-04-09",
        "uri": "https://api.scryfall.com/cards/2e781bfd-f8cb-4d20-b977-4359f3a21311",
        "scryfall_uri": "https://scryfall.com/card/mdd/301/forest?utm_source=api",
        "layout": "normal",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-10-09T20:38:37Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/2/e/2e781bfd-f8cb-4d20-b977-4359f3a21311.jpg?1791578317",
            "normal": "https://cards.scryfall.io/normal/front/2/e/2e781bfd-f8cb-4d20-b977-4359f3a21311.jpg?1791578317",
            "large": "https://cards.scryfall.io/large/front/2/e/2e781bfd-f8cb-4d20-b977-4359f3a21311.jpg?1791578317",
            "png": "https://cards.scryfall.io/png/front/2/e/2e781bfd-f8cb-4d20-b977-4359f3a21311.png?1791578317",
            "art_crop": "https://cards.scryfall.io/art_crop/front/2/e/2e781bfd-f8cb-4d20-b977-4359f3a21311.jpg?1791578317",
            "border_crop": "https://cards.scryfall.io/border_crop/front/2/e/2e781bfd-f8cb-4d20-b977-4359f3a21311.jpg?1791578317",
            "thumb": "https://cards.scryfall.io/thumb/front/2/e/2e781bfd-f8cb-4d20-b977-4359f3a21311.webp?1791578317",
            "grid": "https://cards.scryfall.io/grid/front/2/e/2e781bfd-f8cb-4d20-b977-4359f3a21311.webp?1791578317",
            "display": "https://cards.scryfall.io/display/front/2/e/2e781bfd-f8cb-4d20-b977-4359f3a21311.webp?1791578317",
            "art": "https://cards.scryfall.io/art/front/2/e/2e781bfd-f8cb-4d20-b977-4359f3a21311.webp?1791578317",
            "crop": "https://cards.scryfall.io/crop/front/2/e/2e781bfd-f8cb-4d20-b977-4359f3a21311.webp?1791578317",
            "jpeg": "https://cards.scryfall.io/normal/front/2/e/2e781bfd-f8cb-4d20-b977-4359f3a21311.jpg?1791578317"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Basic Land — Forest",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "color_identity": [
            "G"
        ],
        "keywords": [],
        "produced_mana": [
            "G"
        ],
        "all_parts": [
            {
                "object": "related_card",
                "id": "2e781bfd-f8cb-4d20-b977-4359f3a21311",
                "component": "combo_piece",
                "name": "Forest",
                "type_line": "Basic Land — Forest",
                "uri": "https://api.scryfall.com/cards/2e781bfd-f8cb-4d20-b977-4359f3a21311"
            },
            {
                "object": "related_card",
                "id": "aed8ae06-ae54-4a16-8830-6547164ce6ae",
                "component": "combo_piece",
                "name": "Gilt-Leaf Alchemist",
                "type_line": "Creature — Elf Druid",
                "uri": "https://api.scryfall.com/cards/aed8ae06-ae54-4a16-8830-6547164ce6ae"
            }
        ],
        "legalities": {
            "standard": "legal",
            "future": "legal",
            "historic": "legal",
            "timeless": "legal",
            "gladiator": "legal",
            "pioneer": "legal",
            "modern": "legal",
            "legacy": "legal",
            "pauper": "legal",
            "vintage": "legal",
            "penny": "legal",
            "commander": "legal",
            "oathbreaker": "legal",
            "standardbrawl": "legal",
            "brawl": "legal",
            "competitivebrawl": "legal",
            "alchemy": "legal",
            "paupercommander": "legal",
            "duel": "legal",
            "oldschool": "not_legal",
            "premodern": "legal",
            "predh": "legal",
            "tlr": "legal"
        },
        "games": [
            "paper",
            "mtgo",
            "arena"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": true,
        "variation": false,
        "set_id": "1c75c20b-221e-47c5-83be-f3be4c15087d",
        "set": "mdd",
        "set_name": "Marvel: Darkhold Destiny",
        "set_type": "expansion",
        "set_uri": "https://api.scryfall.com/sets/1c75c20b-221e-47c5-83be-f3be4c15087d",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Amdd&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/mdd?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/2e781bfd-f8cb-4d20-b977-4359f3a21311/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3Ab34bb2dc-c1af-4d77-b0b3-a0fb342a5fc6&unique=prints",
        "collector_number": "301",
        "digital": false,
        "rarity": "common",
        "flavor_text": "\"You have only one mission, minions: protect me with your lives. In order to do this, you need to wear down Captain Britain's psyche. In order to do *that*, you need to burn down her precious lands. Am I understood?\"\n—Morgan Le Fay",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Samuele Bandini",
        "artist_ids": [
            "f16f5903-990f-4ffe-88fb-fd54d0d8752b"
        ],
        "illustration_id": "8257a642-c33f-4926-b2b1-0617a2ef48c2",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": false,
        "story_spotlight": false,
        "promo_types": [
            "universesbeyond"
        ],
        "preview": {
            "source": "TheGamer",
            "source_uri": "https://www.thegamer.com/mtg-marvel-darkhold-destiny-universes-beyond-reveal/",
            "previewed_at": "2026-10-09"
        },
        "prices": {
            "usd": null,
            "usd_foil": null,
            "usd_etched": null,
            "eur": null,
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DForest",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DForest",
            "edhrec": "https://edhrec.com/route/?cc=Forest"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fproduct%2F723327%3Fpage%3D1",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products/Search?referrer=scryfall&searchString=Forest&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Forest&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "322ef76e-e0f0-48d7-a6ad-5d4c1c9ccb2e": {
        "object": "card",
        "id": "322ef76e-e0f0-48d7-a6ad-5d4c1c9ccb2e",
        "oracle_id": "8050907b-4007-4478-8ebd-25b8b2bf85c3",
        "multiverse_ids": [],
        "name": "Cat Beast",
        "lang": "en",
        "released_at": "2024-11-15",
        "uri": "https://api.scryfall.com/cards/322ef76e-e0f0-48d7-a6ad-5d4c1c9ccb2e",
        "scryfall_uri": "https://scryfall.com/card/tfdn/28/cat-beast?utm_source=api",
        "layout": "token",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T02:09:45Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/3/2/322ef76e-e0f0-48d7-a6ad-5d4c1c9ccb2e.jpg?1783908585",
            "normal": "https://cards.scryfall.io/normal/front/3/2/322ef76e-e0f0-48d7-a6ad-5d4c1c9ccb2e.jpg?1783908585",
            "large": "https://cards.scryfall.io/large/front/3/2/322ef76e-e0f0-48d7-a6ad-5d4c1c9ccb2e.jpg?1783908585",
            "png": "https://cards.scryfall.io/png/front/3/2/322ef76e-e0f0-48d7-a6ad-5d4c1c9ccb2e.png?1783908585",
            "art_crop": "https://cards.scryfall.io/art_crop/front/3/2/322ef76e-e0f0-48d7-a6ad-5d4c1c9ccb2e.jpg?1783908585",
            "border_crop": "https://cards.scryfall.io/border_crop/front/3/2/322ef76e-e0f0-48d7-a6ad-5d4c1c9ccb2e.jpg?1783908585",
            "thumb": "https://cards.scryfall.io/thumb/front/3/2/322ef76e-e0f0-48d7-a6ad-5d4c1c9ccb2e.webp?1783908585",
            "grid": "https://cards.scryfall.io/grid/front/3/2/322ef76e-e0f0-48d7-a6ad-5d4c1c9ccb2e.webp?1783908585",
            "display": "https://cards.scryfall.io/display/front/3/2/322ef76e-e0f0-48d7-a6ad-5d4c1c9ccb2e.webp?1783908585",
            "art": "https://cards.scryfall.io/art/front/3/2/322ef76e-e0f0-48d7-a6ad-5d4c1c9ccb2e.webp?1783908585",
            "crop": "https://cards.scryfall.io/crop/front/3/2/322ef76e-e0f0-48d7-a6ad-5d4c1c9ccb2e.webp?1783908585",
            "jpeg": "https://cards.scryfall.io/normal/front/3/2/322ef76e-e0f0-48d7-a6ad-5d4c1c9ccb2e.jpg?1783908585"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Token Creature — Cat Beast",
        "oracle_text": "",
        "power": "2",
        "toughness": "2",
        "colors": [
            "W"
        ],
        "color_identity": [
            "W"
        ],
        "keywords": [],
        "all_parts": [
            {
                "object": "related_card",
                "id": "89e3cc09-5057-4c05-88fc-d6cda809fc74",
                "component": "combo_piece",
                "name": "Felidar Retreat",
                "type_line": "Enchantment",
                "uri": "https://api.scryfall.com/cards/89e3cc09-5057-4c05-88fc-d6cda809fc74"
            },
            {
                "object": "related_card",
                "id": "322ef76e-e0f0-48d7-a6ad-5d4c1c9ccb2e",
                "component": "token",
                "name": "Cat Beast",
                "type_line": "Token Creature — Cat Beast",
                "uri": "https://api.scryfall.com/cards/322ef76e-e0f0-48d7-a6ad-5d4c1c9ccb2e"
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": true,
        "variation": false,
        "set_id": "abb31a61-9d0e-47ed-852a-8c5249396c7d",
        "set": "tfdn",
        "set_name": "Foundations Tokens",
        "set_type": "token",
        "set_uri": "https://api.scryfall.com/sets/abb31a61-9d0e-47ed-852a-8c5249396c7d",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Atfdn&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/tfdn?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/322ef76e-e0f0-48d7-a6ad-5d4c1c9ccb2e/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A8050907b-4007-4478-8ebd-25b8b2bf85c3&unique=prints",
        "collector_number": "28",
        "digital": false,
        "rarity": "common",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Bayard Wu",
        "artist_ids": [
            "b089963c-610a-4d50-9206-d64b7caedef1"
        ],
        "illustration_id": "bb342311-3a21-458d-a4d3-1c85c93c20dd",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": false,
        "story_spotlight": false,
        "promo_types": [
            "startercollection"
        ],
        "prices": {
            "usd": null,
            "usd_foil": null,
            "usd_etched": null,
            "eur": null,
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DCat%2BBeast",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DCat%2BBeast",
            "edhrec": "https://edhrec.com/route/?cc=Cat+Beast"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fmagic%2Fproduct%3FproductLineName%3Dmagic%26q%3DCat%2BBeast%26view%3Dgrid",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products/Search?referrer=scryfall&searchString=Cat+Beast&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Cat+Beast&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "33521793-69f2-4a95-a4da-d28add4e5e93": {
        "object": "card",
        "id": "33521793-69f2-4a95-a4da-d28add4e5e93",
        "oracle_id": "799e1995-cd7e-4147-b26c-7f3d031ed174",
        "multiverse_ids": [],
        "tcgplayer_id": 531341,
        "cardmarket_id": 750183,
        "name": "Beast",
        "lang": "en",
        "released_at": "2024-01-12",
        "uri": "https://api.scryfall.com/cards/33521793-69f2-4a95-a4da-d28add4e5e93",
        "scryfall_uri": "https://scryfall.com/card/trvr/14/beast?utm_source=api",
        "layout": "token",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T03:25:52Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/3/3/33521793-69f2-4a95-a4da-d28add4e5e93.jpg?1783913152",
            "normal": "https://cards.scryfall.io/normal/front/3/3/33521793-69f2-4a95-a4da-d28add4e5e93.jpg?1783913152",
            "large": "https://cards.scryfall.io/large/front/3/3/33521793-69f2-4a95-a4da-d28add4e5e93.jpg?1783913152",
            "png": "https://cards.scryfall.io/png/front/3/3/33521793-69f2-4a95-a4da-d28add4e5e93.png?1783913152",
            "art_crop": "https://cards.scryfall.io/art_crop/front/3/3/33521793-69f2-4a95-a4da-d28add4e5e93.jpg?1783913152",
            "border_crop": "https://cards.scryfall.io/border_crop/front/3/3/33521793-69f2-4a95-a4da-d28add4e5e93.jpg?1783913152",
            "thumb": "https://cards.scryfall.io/thumb/front/3/3/33521793-69f2-4a95-a4da-d28add4e5e93.webp?1783913152",
            "grid": "https://cards.scryfall.io/grid/front/3/3/33521793-69f2-4a95-a4da-d28add4e5e93.webp?1783913152",
            "display": "https://cards.scryfall.io/display/front/3/3/33521793-69f2-4a95-a4da-d28add4e5e93.webp?1783913152",
            "art": "https://cards.scryfall.io/art/front/3/3/33521793-69f2-4a95-a4da-d28add4e5e93.webp?1783913152",
            "crop": "https://cards.scryfall.io/crop/front/3/3/33521793-69f2-4a95-a4da-d28add4e5e93.webp?1783913152",
            "jpeg": "https://cards.scryfall.io/normal/front/3/3/33521793-69f2-4a95-a4da-d28add4e5e93.jpg?1783913152"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Token Creature — Beast",
        "oracle_text": "Trample",
        "power": "4",
        "toughness": "4",
        "colors": [
            "G",
            "R"
        ],
        "color_identity": [
            "G",
            "R"
        ],
        "keywords": [
            "Trample"
        ],
        "all_parts": [
            {
                "object": "related_card",
                "id": "1f56bbf3-3884-495a-b9cd-6585d86f76f1",
                "component": "combo_piece",
                "name": "Domri, Chaos Bringer",
                "type_line": "Legendary Planeswalker — Domri",
                "uri": "https://api.scryfall.com/cards/1f56bbf3-3884-495a-b9cd-6585d86f76f1"
            },
            {
                "object": "related_card",
                "id": "9715dce0-dcb5-4614-8404-97f72f06342e",
                "component": "combo_piece",
                "name": "Thrash // Threat",
                "type_line": "Instant // Sorcery",
                "uri": "https://api.scryfall.com/cards/9715dce0-dcb5-4614-8404-97f72f06342e"
            },
            {
                "object": "related_card",
                "id": "33521793-69f2-4a95-a4da-d28add4e5e93",
                "component": "token",
                "name": "Beast",
                "type_line": "Token Creature — Beast",
                "uri": "https://api.scryfall.com/cards/33521793-69f2-4a95-a4da-d28add4e5e93"
            },
            {
                "object": "related_card",
                "id": "44717d19-d8c2-45ba-9904-00c0c79ee0c3",
                "component": "combo_piece",
                "name": "Domri, Chaos Bringer Emblem",
                "type_line": "Emblem — Domri",
                "uri": "https://api.scryfall.com/cards/44717d19-d8c2-45ba-9904-00c0c79ee0c3"
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": true,
        "variation": false,
        "set_id": "c74a3d37-4b0c-49fd-baa6-9d80756ed50c",
        "set": "trvr",
        "set_name": "Ravnica Remastered Tokens",
        "set_type": "token",
        "set_uri": "https://api.scryfall.com/sets/c74a3d37-4b0c-49fd-baa6-9d80756ed50c",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Atrvr&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/trvr?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/33521793-69f2-4a95-a4da-d28add4e5e93/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A799e1995-cd7e-4147-b26c-7f3d031ed174&unique=prints",
        "collector_number": "14",
        "digital": false,
        "rarity": "common",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Winona Nelson",
        "artist_ids": [
            "e45fe8d3-75d6-42c9-a2df-e945ad81ea27"
        ],
        "illustration_id": "e71675cc-6d16-4d9f-93a5-9881dfdf8346",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": false,
        "story_spotlight": false,
        "prices": {
            "usd": "0.33",
            "usd_foil": null,
            "usd_etched": null,
            "eur": "0.14",
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DBeast",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DBeast",
            "edhrec": "https://edhrec.com/route/?cc=Beast"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fproduct%2F531341%3Fpage%3D1",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products?idProduct=750183&referrer=scryfall&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Beast&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "39ca107a-db70-4115-9d12-2f90a2778f2a": {
        "object": "card",
        "id": "39ca107a-db70-4115-9d12-2f90a2778f2a",
        "oracle_id": "b34bb2dc-c1af-4d77-b0b3-a0fb342a5fc6",
        "multiverse_ids": [
            387616
        ],
        "name": "Forest",
        "printed_name": "Forêt",
        "lang": "fr",
        "released_at": "2014-09-26",
        "uri": "https://api.scryfall.com/cards/39ca107a-db70-4115-9d12-2f90a2778f2a",
        "scryfall_uri": "https://scryfall.com/card/ktk/267/fr/for%C3%AAt-(forest)?utm_source=api",
        "layout": "normal",
        "highres_image": false,
        "image_status": "lowres",
        "image_updated_at": "2026-07-02T04:35:55Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/3/9/39ca107a-db70-4115-9d12-2f90a2778f2a.jpg?1782966955",
            "normal": "https://cards.scryfall.io/normal/front/3/9/39ca107a-db70-4115-9d12-2f90a2778f2a.jpg?1782966955",
            "large": "https://cards.scryfall.io/large/front/3/9/39ca107a-db70-4115-9d12-2f90a2778f2a.jpg?1782966955",
            "png": "https://cards.scryfall.io/png/front/3/9/39ca107a-db70-4115-9d12-2f90a2778f2a.png?1782966955",
            "art_crop": "https://cards.scryfall.io/art_crop/front/3/9/39ca107a-db70-4115-9d12-2f90a2778f2a.jpg?1782966955",
            "border_crop": "https://cards.scryfall.io/border_crop/front/3/9/39ca107a-db70-4115-9d12-2f90a2778f2a.jpg?1782966955",
            "thumb": "https://cards.scryfall.io/thumb/front/3/9/39ca107a-db70-4115-9d12-2f90a2778f2a.webp?1782966955",
            "grid": "https://cards.scryfall.io/grid/front/3/9/39ca107a-db70-4115-9d12-2f90a2778f2a.webp?1782966955",
            "display": "https://cards.scryfall.io/display/front/3/9/39ca107a-db70-4115-9d12-2f90a2778f2a.webp?1782966955",
            "art": "https://cards.scryfall.io/art/front/3/9/39ca107a-db70-4115-9d12-2f90a2778f2a.webp?1782966955",
            "crop": "https://cards.scryfall.io/crop/front/3/9/39ca107a-db70-4115-9d12-2f90a2778f2a.webp?1782966955",
            "jpeg": "https://cards.scryfall.io/normal/front/3/9/39ca107a-db70-4115-9d12-2f90a2778f2a.jpg?1782966955"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Basic Land — Forest",
        "printed_type_line": "Terrain de base : forêt",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "color_identity": [
            "G"
        ],
        "keywords": [],
        "produced_mana": [
            "G"
        ],
        "legalities": {
            "standard": "legal",
            "future": "legal",
            "historic": "legal",
            "timeless": "legal",
            "gladiator": "legal",
            "pioneer": "legal",
            "modern": "legal",
            "legacy": "legal",
            "pauper": "legal",
            "vintage": "legal",
            "penny": "legal",
            "commander": "legal",
            "oathbreaker": "legal",
            "standardbrawl": "legal",
            "brawl": "legal",
            "competitivebrawl": "legal",
            "alchemy": "legal",
            "paupercommander": "legal",
            "duel": "legal",
            "oldschool": "not_legal",
            "premodern": "legal",
            "predh": "legal",
            "tlr": "legal"
        },
        "games": [
            "paper",
            "mtgo"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": true,
        "variation": false,
        "set_id": "6c7a715c-ded9-449e-89b0-c665773e9c3c",
        "set": "ktk",
        "set_name": "Khans of Tarkir",
        "set_type": "expansion",
        "set_uri": "https://api.scryfall.com/sets/6c7a715c-ded9-449e-89b0-c665773e9c3c",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Aktk&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/ktk?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/39ca107a-db70-4115-9d12-2f90a2778f2a/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3Ab34bb2dc-c1af-4d77-b0b3-a0fb342a5fc6&unique=prints",
        "collector_number": "267",
        "digital": false,
        "rarity": "common",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Titus Lunter",
        "artist_ids": [
            "b11e6b3a-f4ca-4cf1-8fd7-475696de5f5c"
        ],
        "illustration_id": "8e7b8696-fbc2-4076-bf59-faea696bc271",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": true,
        "story_spotlight": false,
        "prices": {
            "usd": null,
            "usd_foil": null,
            "usd_etched": null,
            "eur": null,
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "gatherer": "https://gatherer.wizards.com/Pages/Card/Details.aspx?multiverseid=387616&printed=true",
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DForest",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DForest",
            "edhrec": "https://edhrec.com/route/?cc=Forest"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fmagic%2Fproduct%3FproductLineName%3Dmagic%26q%3DForest%26view%3Dgrid",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products/Search?referrer=scryfall&searchString=Forest&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Forest&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "3e5342f9-3f91-48e4-bfd1-49fbf9ca89cf": {
        "object": "card",
        "id": "3e5342f9-3f91-48e4-bfd1-49fbf9ca89cf",
        "oracle_id": "b34bb2dc-c1af-4d77-b0b3-a0fb342a5fc6",
        "multiverse_ids": [
            386542
        ],
        "mtgo_id": 54240,
        "mtgo_foil_id": 54241,
        "arena_id": 58453,
        "tcgplayer_id": 93067,
        "cardmarket_id": 269176,
        "name": "Forest",
        "lang": "en",
        "released_at": "2014-09-26",
        "uri": "https://api.scryfall.com/cards/3e5342f9-3f91-48e4-bfd1-49fbf9ca89cf",
        "scryfall_uri": "https://scryfall.com/card/ktk/266/forest?utm_source=api",
        "layout": "normal",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T10:37:18Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/3/e/3e5342f9-3f91-48e4-bfd1-49fbf9ca89cf.jpg?1783939038",
            "normal": "https://cards.scryfall.io/normal/front/3/e/3e5342f9-3f91-48e4-bfd1-49fbf9ca89cf.jpg?1783939038",
            "large": "https://cards.scryfall.io/large/front/3/e/3e5342f9-3f91-48e4-bfd1-49fbf9ca89cf.jpg?1783939038",
            "png": "https://cards.scryfall.io/png/front/3/e/3e5342f9-3f91-48e4-bfd1-49fbf9ca89cf.png?1783939038",
            "art_crop": "https://cards.scryfall.io/art_crop/front/3/e/3e5342f9-3f91-48e4-bfd1-49fbf9ca89cf.jpg?1783939038",
            "border_crop": "https://cards.scryfall.io/border_crop/front/3/e/3e5342f9-3f91-48e4-bfd1-49fbf9ca89cf.jpg?1783939038",
            "thumb": "https://cards.scryfall.io/thumb/front/3/e/3e5342f9-3f91-48e4-bfd1-49fbf9ca89cf.webp?1783939038",
            "grid": "https://cards.scryfall.io/grid/front/3/e/3e5342f9-3f91-48e4-bfd1-49fbf9ca89cf.webp?1783939038",
            "display": "https://cards.scryfall.io/display/front/3/e/3e5342f9-3f91-48e4-bfd1-49fbf9ca89cf.webp?1783939038",
            "art": "https://cards.scryfall.io/art/front/3/e/3e5342f9-3f91-48e4-bfd1-49fbf9ca89cf.webp?1783939038",
            "crop": "https://cards.scryfall.io/crop/front/3/e/3e5342f9-3f91-48e4-bfd1-49fbf9ca89cf.webp?1783939038",
            "jpeg": "https://cards.scryfall.io/normal/front/3/e/3e5342f9-3f91-48e4-bfd1-49fbf9ca89cf.jpg?1783939038"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Basic Land — Forest",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "color_identity": [
            "G"
        ],
        "keywords": [],
        "produced_mana": [
            "G"
        ],
        "all_parts": [
            {
                "object": "related_card",
                "id": "b742ffa7-915f-45ce-b3f2-8391723bb34c",
                "component": "combo_piece",
                "name": "Forest",
                "type_line": "Basic Land — Forest",
                "uri": "https://api.scryfall.com/cards/b742ffa7-915f-45ce-b3f2-8391723bb34c"
            },
            {
                "object": "related_card",
                "id": "aed8ae06-ae54-4a16-8830-6547164ce6ae",
                "component": "combo_piece",
                "name": "Gilt-Leaf Alchemist",
                "type_line": "Creature — Elf Druid",
                "uri": "https://api.scryfall.com/cards/aed8ae06-ae54-4a16-8830-6547164ce6ae"
            }
        ],
        "legalities": {
            "standard": "legal",
            "future": "legal",
            "historic": "legal",
            "timeless": "legal",
            "gladiator": "legal",
            "pioneer": "legal",
            "modern": "legal",
            "legacy": "legal",
            "pauper": "legal",
            "vintage": "legal",
            "penny": "legal",
            "commander": "legal",
            "oathbreaker": "legal",
            "standardbrawl": "legal",
            "brawl": "legal",
            "competitivebrawl": "legal",
            "alchemy": "legal",
            "paupercommander": "legal",
            "duel": "legal",
            "oldschool": "not_legal",
            "premodern": "legal",
            "predh": "legal",
            "tlr": "legal"
        },
        "games": [
            "paper",
            "mtgo",
            "arena"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": true,
        "variation": false,
        "set_id": "6c7a715c-ded9-449e-89b0-c665773e9c3c",
        "set": "ktk",
        "set_name": "Khans of Tarkir",
        "set_type": "expansion",
        "set_uri": "https://api.scryfall.com/sets/6c7a715c-ded9-449e-89b0-c665773e9c3c",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Aktk&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/ktk?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/3e5342f9-3f91-48e4-bfd1-49fbf9ca89cf/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3Ab34bb2dc-c1af-4d77-b0b3-a0fb342a5fc6&unique=prints",
        "collector_number": "266",
        "digital": false,
        "rarity": "common",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Sam Burley",
        "artist_ids": [
            "f89f4b78-cefb-41f7-b7cb-4f4d28de0c4f"
        ],
        "illustration_id": "14209661-14c7-4ba0-97d8-bd595df3b9b5",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": true,
        "story_spotlight": false,
        "prices": {
            "usd": "0.15",
            "usd_foil": "0.89",
            "usd_etched": null,
            "eur": "0.10",
            "eur_foil": "0.25",
            "tix": "0.03"
        },
        "related_uris": {
            "gatherer": "https://gatherer.wizards.com/Pages/Card/Details.aspx?multiverseid=386542&printed=false",
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DForest",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DForest",
            "edhrec": "https://edhrec.com/route/?cc=Forest"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fproduct%2F93067%3Fpage%3D1",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products?idProduct=269176&referrer=scryfall&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards/54240?affiliate_id=scryfall&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "409f9b88-f03e-40b6-9883-68c14c37c0de": {
        "object": "card",
        "id": "409f9b88-f03e-40b6-9883-68c14c37c0de",
        "oracle_id": "14c8f55d-d177-4c25-a931-ebeb9e6062a0",
        "multiverse_ids": [
            129586
        ],
        "mtgo_id": 27400,
        "mtgo_foil_id": 27401,
        "tcgplayer_id": 15153,
        "cardmarket_id": 16432,
        "name": "Grizzly Bears",
        "lang": "en",
        "released_at": "2007-07-13",
        "uri": "https://api.scryfall.com/cards/409f9b88-f03e-40b6-9883-68c14c37c0de",
        "scryfall_uri": "https://scryfall.com/card/10e/268/grizzly-bears?utm_source=api",
        "layout": "normal",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T11:43:21Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/4/0/409f9b88-f03e-40b6-9883-68c14c37c0de.jpg?1783943001",
            "normal": "https://cards.scryfall.io/normal/front/4/0/409f9b88-f03e-40b6-9883-68c14c37c0de.jpg?1783943001",
            "large": "https://cards.scryfall.io/large/front/4/0/409f9b88-f03e-40b6-9883-68c14c37c0de.jpg?1783943001",
            "png": "https://cards.scryfall.io/png/front/4/0/409f9b88-f03e-40b6-9883-68c14c37c0de.png?1783943001",
            "art_crop": "https://cards.scryfall.io/art_crop/front/4/0/409f9b88-f03e-40b6-9883-68c14c37c0de.jpg?1783943001",
            "border_crop": "https://cards.scryfall.io/border_crop/front/4/0/409f9b88-f03e-40b6-9883-68c14c37c0de.jpg?1783943001",
            "thumb": "https://cards.scryfall.io/thumb/front/4/0/409f9b88-f03e-40b6-9883-68c14c37c0de.webp?1783943001",
            "grid": "https://cards.scryfall.io/grid/front/4/0/409f9b88-f03e-40b6-9883-68c14c37c0de.webp?1783943001",
            "display": "https://cards.scryfall.io/display/front/4/0/409f9b88-f03e-40b6-9883-68c14c37c0de.webp?1783943001",
            "art": "https://cards.scryfall.io/art/front/4/0/409f9b88-f03e-40b6-9883-68c14c37c0de.webp?1783943001",
            "crop": "https://cards.scryfall.io/crop/front/4/0/409f9b88-f03e-40b6-9883-68c14c37c0de.webp?1783943001",
            "jpeg": "https://cards.scryfall.io/normal/front/4/0/409f9b88-f03e-40b6-9883-68c14c37c0de.jpg?1783943001"
        },
        "mana_cost": "{1}{G}",
        "cmc": 2,
        "type_line": "Creature — Bear",
        "oracle_text": "",
        "power": "2",
        "toughness": "2",
        "colors": [
            "G"
        ],
        "color_identity": [
            "G"
        ],
        "keywords": [],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "legal",
            "timeless": "legal",
            "gladiator": "legal",
            "pioneer": "not_legal",
            "modern": "legal",
            "legacy": "legal",
            "pauper": "legal",
            "vintage": "legal",
            "penny": "not_legal",
            "commander": "legal",
            "oathbreaker": "legal",
            "standardbrawl": "not_legal",
            "brawl": "legal",
            "competitivebrawl": "legal",
            "alchemy": "not_legal",
            "paupercommander": "legal",
            "duel": "legal",
            "oldschool": "not_legal",
            "premodern": "legal",
            "predh": "legal",
            "tlr": "legal"
        },
        "games": [
            "paper",
            "mtgo"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": true,
        "variation": false,
        "set_id": "a66a6124-0d81-488d-b080-91f5ba7fbad0",
        "set": "10e",
        "set_name": "Tenth Edition",
        "set_type": "core",
        "set_uri": "https://api.scryfall.com/sets/a66a6124-0d81-488d-b080-91f5ba7fbad0",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3A10e&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/10e?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/409f9b88-f03e-40b6-9883-68c14c37c0de/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A14c8f55d-d177-4c25-a931-ebeb9e6062a0&unique=prints",
        "collector_number": "268",
        "digital": false,
        "rarity": "common",
        "flavor_text": "\"We cannot forget that among all of Dominaria's wonders, a system of life exists, with prey and predators that will never fight wars nor vie for ancient power.\"\n—Jolrael, empress of beasts",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "D. J. Cleland-Hura",
        "artist_ids": [
            "87d21070-2432-4167-8aab-5968af1c14f3"
        ],
        "illustration_id": "066bfe81-0f53-43da-a074-b2ecc5dcda72",
        "border_color": "black",
        "frame": "2003",
        "full_art": false,
        "textless": false,
        "booster": true,
        "story_spotlight": false,
        "edhrec_rank": 8186,
        "penny_rank": 11234,
        "prices": {
            "usd": "0.23",
            "usd_foil": "3.29",
            "usd_etched": null,
            "eur": "0.19",
            "eur_foil": "1.37",
            "tix": "0.03"
        },
        "related_uris": {
            "gatherer": "https://gatherer.wizards.com/Pages/Card/Details.aspx?multiverseid=129586&printed=false",
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DGrizzly%2BBears",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DGrizzly%2BBears",
            "edhrec": "https://edhrec.com/route/?cc=Grizzly+Bears"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fproduct%2F15153%3Fpage%3D1",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products?idProduct=16432&referrer=scryfall&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards/27400?affiliate_id=scryfall&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "44675b6a-ea5a-44f1-9f2c-3725cdfcc814": {
        "object": "card",
        "id": "44675b6a-ea5a-44f1-9f2c-3725cdfcc814",
        "oracle_id": "7ea2b82a-0ceb-4e9a-aaaa-eb1dde95ca35",
        "multiverse_ids": [],
        "cardmarket_id": 361836,
        "name": "Beast",
        "lang": "en",
        "released_at": "2018-08-09",
        "uri": "https://api.scryfall.com/cards/44675b6a-ea5a-44f1-9f2c-3725cdfcc814",
        "scryfall_uri": "https://scryfall.com/card/tc18/14/beast?utm_source=api",
        "layout": "token",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T09:19:13Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/4/4/44675b6a-ea5a-44f1-9f2c-3725cdfcc814.jpg?1783934353",
            "normal": "https://cards.scryfall.io/normal/front/4/4/44675b6a-ea5a-44f1-9f2c-3725cdfcc814.jpg?1783934353",
            "large": "https://cards.scryfall.io/large/front/4/4/44675b6a-ea5a-44f1-9f2c-3725cdfcc814.jpg?1783934353",
            "png": "https://cards.scryfall.io/png/front/4/4/44675b6a-ea5a-44f1-9f2c-3725cdfcc814.png?1783934353",
            "art_crop": "https://cards.scryfall.io/art_crop/front/4/4/44675b6a-ea5a-44f1-9f2c-3725cdfcc814.jpg?1783934353",
            "border_crop": "https://cards.scryfall.io/border_crop/front/4/4/44675b6a-ea5a-44f1-9f2c-3725cdfcc814.jpg?1783934353",
            "thumb": "https://cards.scryfall.io/thumb/front/4/4/44675b6a-ea5a-44f1-9f2c-3725cdfcc814.webp?1783934353",
            "grid": "https://cards.scryfall.io/grid/front/4/4/44675b6a-ea5a-44f1-9f2c-3725cdfcc814.webp?1783934353",
            "display": "https://cards.scryfall.io/display/front/4/4/44675b6a-ea5a-44f1-9f2c-3725cdfcc814.webp?1783934353",
            "art": "https://cards.scryfall.io/art/front/4/4/44675b6a-ea5a-44f1-9f2c-3725cdfcc814.webp?1783934353",
            "crop": "https://cards.scryfall.io/crop/front/4/4/44675b6a-ea5a-44f1-9f2c-3725cdfcc814.webp?1783934353",
            "jpeg": "https://cards.scryfall.io/normal/front/4/4/44675b6a-ea5a-44f1-9f2c-3725cdfcc814.jpg?1783934353"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Token Creature — Beast",
        "oracle_text": "Trample",
        "power": "5",
        "toughness": "5",
        "colors": [
            "G"
        ],
        "color_identity": [
            "G"
        ],
        "keywords": [
            "Trample"
        ],
        "all_parts": [
            {
                "object": "related_card",
                "id": "46106777-e366-47da-b8ba-b010ac96f1fe",
                "component": "combo_piece",
                "name": "Spawning Grounds",
                "type_line": "Enchantment — Aura",
                "uri": "https://api.scryfall.com/cards/46106777-e366-47da-b8ba-b010ac96f1fe"
            },
            {
                "object": "related_card",
                "id": "44675b6a-ea5a-44f1-9f2c-3725cdfcc814",
                "component": "token",
                "name": "Beast",
                "type_line": "Token Creature — Beast",
                "uri": "https://api.scryfall.com/cards/44675b6a-ea5a-44f1-9f2c-3725cdfcc814"
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": false,
        "nonfoil": true,
        "finishes": [
            "nonfoil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": false,
        "variation": false,
        "set_id": "8d858150-d438-49cb-81d6-8fc5b8feccc4",
        "set": "tc18",
        "set_name": "Commander 2018 Tokens",
        "set_type": "token",
        "set_uri": "https://api.scryfall.com/sets/8d858150-d438-49cb-81d6-8fc5b8feccc4",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Atc18&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/tc18?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/44675b6a-ea5a-44f1-9f2c-3725cdfcc814/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A7ea2b82a-0ceb-4e9a-aaaa-eb1dde95ca35&unique=prints",
        "collector_number": "14",
        "digital": false,
        "rarity": "common",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Vincent Proce",
        "artist_ids": [
            "d82b1138-76d3-49f7-9d8c-bc2e2d3e0b0a"
        ],
        "illustration_id": "da96b7db-3a87-4364-bd67-59ac1f539082",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": false,
        "story_spotlight": false,
        "prices": {
            "usd": null,
            "usd_foil": null,
            "usd_etched": null,
            "eur": "0.19",
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DBeast",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DBeast",
            "edhrec": "https://edhrec.com/route/?cc=Beast"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fmagic%2Fproduct%3FproductLineName%3Dmagic%26q%3DBeast%26view%3Dgrid",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products?idProduct=361836&referrer=scryfall&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Beast&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "4de1d095-459f-42fd-9d9f-8f71d002a5b2": {
        "object": "card",
        "id": "4de1d095-459f-42fd-9d9f-8f71d002a5b2",
        "oracle_id": "347a9b41-8545-405d-9b4b-3691890201d7",
        "multiverse_ids": [],
        "tcgplayer_id": 123085,
        "cardmarket_id": 292766,
        "name": "Beast",
        "lang": "en",
        "released_at": "2016-09-30",
        "uri": "https://api.scryfall.com/cards/4de1d095-459f-42fd-9d9f-8f71d002a5b2",
        "scryfall_uri": "https://scryfall.com/card/tkld/1/beast?utm_source=api",
        "layout": "token",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T10:07:20Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/4/d/4de1d095-459f-42fd-9d9f-8f71d002a5b2.jpg?1783937240",
            "normal": "https://cards.scryfall.io/normal/front/4/d/4de1d095-459f-42fd-9d9f-8f71d002a5b2.jpg?1783937240",
            "large": "https://cards.scryfall.io/large/front/4/d/4de1d095-459f-42fd-9d9f-8f71d002a5b2.jpg?1783937240",
            "png": "https://cards.scryfall.io/png/front/4/d/4de1d095-459f-42fd-9d9f-8f71d002a5b2.png?1783937240",
            "art_crop": "https://cards.scryfall.io/art_crop/front/4/d/4de1d095-459f-42fd-9d9f-8f71d002a5b2.jpg?1783937240",
            "border_crop": "https://cards.scryfall.io/border_crop/front/4/d/4de1d095-459f-42fd-9d9f-8f71d002a5b2.jpg?1783937240",
            "thumb": "https://cards.scryfall.io/thumb/front/4/d/4de1d095-459f-42fd-9d9f-8f71d002a5b2.webp?1783937240",
            "grid": "https://cards.scryfall.io/grid/front/4/d/4de1d095-459f-42fd-9d9f-8f71d002a5b2.webp?1783937240",
            "display": "https://cards.scryfall.io/display/front/4/d/4de1d095-459f-42fd-9d9f-8f71d002a5b2.webp?1783937240",
            "art": "https://cards.scryfall.io/art/front/4/d/4de1d095-459f-42fd-9d9f-8f71d002a5b2.webp?1783937240",
            "crop": "https://cards.scryfall.io/crop/front/4/d/4de1d095-459f-42fd-9d9f-8f71d002a5b2.webp?1783937240",
            "jpeg": "https://cards.scryfall.io/normal/front/4/d/4de1d095-459f-42fd-9d9f-8f71d002a5b2.jpg?1783937240"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Token Artifact Creature — Beast",
        "oracle_text": "",
        "power": "6",
        "toughness": "6",
        "colors": [],
        "color_identity": [],
        "keywords": [],
        "all_parts": [
            {
                "object": "related_card",
                "id": "4de1d095-459f-42fd-9d9f-8f71d002a5b2",
                "component": "token",
                "name": "Beast",
                "type_line": "Token Artifact Creature — Beast",
                "uri": "https://api.scryfall.com/cards/4de1d095-459f-42fd-9d9f-8f71d002a5b2"
            },
            {
                "object": "related_card",
                "id": "37836251-f03b-48c5-8d0a-e8300df83569",
                "component": "combo_piece",
                "name": "Architect of the Untamed",
                "type_line": "Creature — Elf Artificer Druid",
                "uri": "https://api.scryfall.com/cards/37836251-f03b-48c5-8d0a-e8300df83569"
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": false,
        "nonfoil": true,
        "finishes": [
            "nonfoil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": false,
        "variation": false,
        "set_id": "8980a939-9003-46ee-bd9a-a6bdefd18e26",
        "set": "tkld",
        "set_name": "Kaladesh Tokens",
        "set_type": "token",
        "set_uri": "https://api.scryfall.com/sets/8980a939-9003-46ee-bd9a-a6bdefd18e26",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Atkld&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/tkld?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/4de1d095-459f-42fd-9d9f-8f71d002a5b2/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A347a9b41-8545-405d-9b4b-3691890201d7&unique=prints",
        "collector_number": "1",
        "digital": false,
        "rarity": "common",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Sara Winters",
        "artist_ids": [
            "56be33dc-a2da-40e9-a4f7-94077dcea31e"
        ],
        "illustration_id": "91015f05-c179-4e09-b5e3-1da244b1c70d",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": true,
        "story_spotlight": false,
        "promo_types": [
            "setpromo"
        ],
        "prices": {
            "usd": "0.19",
            "usd_foil": null,
            "usd_etched": null,
            "eur": "0.11",
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DBeast",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DBeast",
            "edhrec": "https://edhrec.com/route/?cc=Beast"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fproduct%2F123085%3Fpage%3D1",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products?idProduct=292766&referrer=scryfall&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Beast&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "5819e3f3-da49-4003-88ce-f3b7bb495787": {
        "object": "card",
        "id": "5819e3f3-da49-4003-88ce-f3b7bb495787",
        "oracle_id": "88222fd2-8316-426c-8218-64f6be5ca0f8",
        "multiverse_ids": [
            580670
        ],
        "tcgplayer_id": 288079,
        "cardmarket_id": 677324,
        "name": "_____ Goblin",
        "lang": "en",
        "released_at": "2022-10-07",
        "uri": "https://api.scryfall.com/cards/5819e3f3-da49-4003-88ce-f3b7bb495787",
        "scryfall_uri": "https://scryfall.com/card/unf/107/_____-goblin?utm_source=api",
        "layout": "normal",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-14T23:45:07Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/5/8/5819e3f3-da49-4003-88ce-f3b7bb495787.jpg?1784072707",
            "normal": "https://cards.scryfall.io/normal/front/5/8/5819e3f3-da49-4003-88ce-f3b7bb495787.jpg?1784072707",
            "large": "https://cards.scryfall.io/large/front/5/8/5819e3f3-da49-4003-88ce-f3b7bb495787.jpg?1784072707",
            "png": "https://cards.scryfall.io/png/front/5/8/5819e3f3-da49-4003-88ce-f3b7bb495787.png?1784072707",
            "art_crop": "https://cards.scryfall.io/art_crop/front/5/8/5819e3f3-da49-4003-88ce-f3b7bb495787.jpg?1784072707",
            "border_crop": "https://cards.scryfall.io/border_crop/front/5/8/5819e3f3-da49-4003-88ce-f3b7bb495787.jpg?1784072707",
            "thumb": "https://cards.scryfall.io/thumb/front/5/8/5819e3f3-da49-4003-88ce-f3b7bb495787.webp?1784072707",
            "grid": "https://cards.scryfall.io/grid/front/5/8/5819e3f3-da49-4003-88ce-f3b7bb495787.webp?1784072707",
            "display": "https://cards.scryfall.io/display/front/5/8/5819e3f3-da49-4003-88ce-f3b7bb495787.webp?1784072707",
            "art": "https://cards.scryfall.io/art/front/5/8/5819e3f3-da49-4003-88ce-f3b7bb495787.webp?1784072707",
            "crop": "https://cards.scryfall.io/crop/front/5/8/5819e3f3-da49-4003-88ce-f3b7bb495787.webp?1784072707",
            "jpeg": "https://cards.scryfall.io/normal/front/5/8/5819e3f3-da49-4003-88ce-f3b7bb495787.jpg?1784072707"
        },
        "mana_cost": "{2}{R}",
        "cmc": 3,
        "type_line": "Creature — Goblin Guest",
        "oracle_text": "When this creature enters, you may put a name sticker on it. Add {R} for each unique vowel on that sticker. (The vowels are A, E, I, O, U, and Y.)",
        "power": "2",
        "toughness": "2",
        "colors": [
            "R"
        ],
        "color_identity": [
            "R"
        ],
        "keywords": [],
        "produced_mana": [
            "R"
        ],
        "all_parts": [
            {
                "object": "related_card",
                "id": "40f80bd8-7ce2-449d-b06c-d3e353b54daa",
                "component": "combo_piece",
                "name": "_____ Goblin",
                "type_line": "Creature — Goblin Guest",
                "uri": "https://api.scryfall.com/cards/40f80bd8-7ce2-449d-b06c-d3e353b54daa"
            },
            {
                "object": "related_card",
                "id": "fd1442b4-da59-4042-835f-143c8dcaa73b",
                "component": "combo_piece",
                "name": "\"Name Sticker\" Goblin",
                "type_line": "Creature — Goblin Guest",
                "uri": "https://api.scryfall.com/cards/fd1442b4-da59-4042-835f-143c8dcaa73b"
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "banned",
            "pauper": "banned",
            "vintage": "banned",
            "penny": "not_legal",
            "commander": "legal",
            "oathbreaker": "banned",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "legal",
            "duel": "banned",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper",
            "mtgo"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": false,
        "variation": false,
        "set_id": "b314f553-8f07-4ba9-96c8-16be7784eff3",
        "set": "unf",
        "set_name": "Unfinity",
        "set_type": "funny",
        "set_uri": "https://api.scryfall.com/sets/b314f553-8f07-4ba9-96c8-16be7784eff3",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Aunf&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/unf?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/5819e3f3-da49-4003-88ce-f3b7bb495787/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A88222fd2-8316-426c-8218-64f6be5ca0f8&unique=prints",
        "collector_number": "107",
        "digital": false,
        "rarity": "common",
        "flavor_text": "The Astrotorium has never been a place for self-restraint.",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Chuck Lukacs",
        "artist_ids": [
            "2bdf4da7-c66c-4c46-a253-284c856ccfab"
        ],
        "illustration_id": "dc9d1ea9-a6cb-47da-9203-ad0d9338a0c7",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": true,
        "story_spotlight": false,
        "edhrec_rank": 6799,
        "prices": {
            "usd": "0.34",
            "usd_foil": "4.13",
            "usd_etched": null,
            "eur": "0.64",
            "eur_foil": "2.87",
            "tix": null
        },
        "related_uris": {
            "gatherer": "https://gatherer.wizards.com/Pages/Card/Details.aspx?multiverseid=580670&printed=false",
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3D_____%2BGoblin",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3D_____%2BGoblin",
            "edhrec": "https://edhrec.com/route/?cc=_____+Goblin"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fproduct%2F288079%3Fpage%3D1",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products?idProduct=677324&referrer=scryfall&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=_____+Goblin&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "5aa90ab6-2686-4462-8725-5d4370c05437": {
        "object": "card",
        "id": "5aa90ab6-2686-4462-8725-5d4370c05437",
        "oracle_id": "4e536142-4ebe-4062-887b-5dd123c41d39",
        "multiverse_ids": [
            74252
        ],
        "tcgplayer_id": 37817,
        "cardmarket_id": 14786,
        "name": "_____",
        "lang": "en",
        "released_at": "2004-11-19",
        "uri": "https://api.scryfall.com/cards/5aa90ab6-2686-4462-8725-5d4370c05437",
        "scryfall_uri": "https://scryfall.com/card/unh/23/_____?utm_source=api",
        "layout": "normal",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T12:04:20Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/5/a/5aa90ab6-2686-4462-8725-5d4370c05437.jpg?1783944260",
            "normal": "https://cards.scryfall.io/normal/front/5/a/5aa90ab6-2686-4462-8725-5d4370c05437.jpg?1783944260",
            "large": "https://cards.scryfall.io/large/front/5/a/5aa90ab6-2686-4462-8725-5d4370c05437.jpg?1783944260",
            "png": "https://cards.scryfall.io/png/front/5/a/5aa90ab6-2686-4462-8725-5d4370c05437.png?1783944260",
            "art_crop": "https://cards.scryfall.io/art_crop/front/5/a/5aa90ab6-2686-4462-8725-5d4370c05437.jpg?1783944260",
            "border_crop": "https://cards.scryfall.io/border_crop/front/5/a/5aa90ab6-2686-4462-8725-5d4370c05437.jpg?1783944260",
            "thumb": "https://cards.scryfall.io/thumb/front/5/a/5aa90ab6-2686-4462-8725-5d4370c05437.webp?1783944260",
            "grid": "https://cards.scryfall.io/grid/front/5/a/5aa90ab6-2686-4462-8725-5d4370c05437.webp?1783944260",
            "display": "https://cards.scryfall.io/display/front/5/a/5aa90ab6-2686-4462-8725-5d4370c05437.webp?1783944260",
            "art": "https://cards.scryfall.io/art/front/5/a/5aa90ab6-2686-4462-8725-5d4370c05437.webp?1783944260",
            "crop": "https://cards.scryfall.io/crop/front/5/a/5aa90ab6-2686-4462-8725-5d4370c05437.webp?1783944260",
            "jpeg": "https://cards.scryfall.io/normal/front/5/a/5aa90ab6-2686-4462-8725-5d4370c05437.jpg?1783944260"
        },
        "mana_cost": "{1}{U}",
        "cmc": 2,
        "type_line": "Creature — Shapeshifter",
        "oracle_text": "{1}: This card's name becomes the card name of your choice. Activate anywhere, anytime.",
        "power": "1",
        "toughness": "1",
        "colors": [
            "U"
        ],
        "color_identity": [
            "U"
        ],
        "keywords": [],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": false,
        "variation": false,
        "set_id": "4c8bc76a-05a5-43db-aaf0-34deb347b871",
        "set": "unh",
        "set_name": "Unhinged",
        "set_type": "funny",
        "set_uri": "https://api.scryfall.com/sets/4c8bc76a-05a5-43db-aaf0-34deb347b871",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Aunh&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/unh?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/5aa90ab6-2686-4462-8725-5d4370c05437/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A4e536142-4ebe-4062-887b-5dd123c41d39&unique=prints",
        "collector_number": "23",
        "digital": false,
        "rarity": "uncommon",
        "flavor_text": "{1}: This card's flavor text becomes the flavor text of your choice. (This ability doesn't work because it's flavor text, not rules text (but neither does this reminder text, so you figure it out).)",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Ron Spears",
        "artist_ids": [
            "fce9030b-86bd-4439-b06a-920a1eeb184c"
        ],
        "illustration_id": "5fc75011-f171-44a2-a793-a2800ae07f96",
        "border_color": "silver",
        "frame": "2003",
        "full_art": false,
        "textless": false,
        "booster": true,
        "story_spotlight": false,
        "prices": {
            "usd": "0.40",
            "usd_foil": "3.40",
            "usd_etched": null,
            "eur": "0.40",
            "eur_foil": "2.77",
            "tix": null
        },
        "related_uris": {
            "gatherer": "https://gatherer.wizards.com/Pages/Card/Details.aspx?multiverseid=74252&printed=false",
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3D_____",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3D_____",
            "edhrec": "https://edhrec.com/route/?cc=_____"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fproduct%2F37817%3Fpage%3D1",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products?idProduct=14786&referrer=scryfall&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=_____&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "5f48930a-d7bd-410b-995a-4e2837aabb25": {
        "object": "card",
        "id": "5f48930a-d7bd-410b-995a-4e2837aabb25",
        "oracle_id": "4f8191e6-a6aa-4426-9014-eff4e0efee9e",
        "multiverse_ids": [
            620738
        ],
        "mtgo_id": 113136,
        "tcgplayer_id": 499771,
        "cardmarket_id": 717441,
        "name": "Éomer, King of Rohan",
        "lang": "en",
        "released_at": "2023-06-23",
        "uri": "https://api.scryfall.com/cards/5f48930a-d7bd-410b-995a-4e2837aabb25",
        "scryfall_uri": "https://scryfall.com/card/ltc/52/%C3%A9omer-king-of-rohan?utm_source=api",
        "layout": "normal",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T04:13:41Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/5/f/5f48930a-d7bd-410b-995a-4e2837aabb25.jpg?1783916021",
            "normal": "https://cards.scryfall.io/normal/front/5/f/5f48930a-d7bd-410b-995a-4e2837aabb25.jpg?1783916021",
            "large": "https://cards.scryfall.io/large/front/5/f/5f48930a-d7bd-410b-995a-4e2837aabb25.jpg?1783916021",
            "png": "https://cards.scryfall.io/png/front/5/f/5f48930a-d7bd-410b-995a-4e2837aabb25.png?1783916021",
            "art_crop": "https://cards.scryfall.io/art_crop/front/5/f/5f48930a-d7bd-410b-995a-4e2837aabb25.jpg?1783916021",
            "border_crop": "https://cards.scryfall.io/border_crop/front/5/f/5f48930a-d7bd-410b-995a-4e2837aabb25.jpg?1783916021",
            "thumb": "https://cards.scryfall.io/thumb/front/5/f/5f48930a-d7bd-410b-995a-4e2837aabb25.webp?1783916021",
            "grid": "https://cards.scryfall.io/grid/front/5/f/5f48930a-d7bd-410b-995a-4e2837aabb25.webp?1783916021",
            "display": "https://cards.scryfall.io/display/front/5/f/5f48930a-d7bd-410b-995a-4e2837aabb25.webp?1783916021",
            "art": "https://cards.scryfall.io/art/front/5/f/5f48930a-d7bd-410b-995a-4e2837aabb25.webp?1783916021",
            "crop": "https://cards.scryfall.io/crop/front/5/f/5f48930a-d7bd-410b-995a-4e2837aabb25.webp?1783916021",
            "jpeg": "https://cards.scryfall.io/normal/front/5/f/5f48930a-d7bd-410b-995a-4e2837aabb25.jpg?1783916021"
        },
        "mana_cost": "{3}{R}{W}",
        "cmc": 5,
        "type_line": "Legendary Creature — Human Noble",
        "oracle_text": "Double strike\nÉomer enters with a +1/+1 counter on it for each other Human you control.\nWhen Éomer enters, target player becomes the monarch. Éomer deals damage equal to its power to any target.",
        "power": "2",
        "toughness": "2",
        "colors": [
            "R",
            "W"
        ],
        "color_identity": [
            "R",
            "W"
        ],
        "keywords": [
            "Double strike"
        ],
        "all_parts": [
            {
                "object": "related_card",
                "id": "a60fd036-8df3-49b8-8413-acc6af12106d",
                "component": "combo_piece",
                "name": "Éomer, King of Rohan",
                "type_line": "Legendary Creature — Human Noble",
                "uri": "https://api.scryfall.com/cards/a60fd036-8df3-49b8-8413-acc6af12106d"
            },
            {
                "object": "related_card",
                "id": "63455c28-3e53-45b1-8d0b-a5045dab1fb9",
                "component": "combo_piece",
                "name": "The Monarch",
                "type_line": "Card",
                "uri": "https://api.scryfall.com/cards/63455c28-3e53-45b1-8d0b-a5045dab1fb9"
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "legal",
            "pauper": "not_legal",
            "vintage": "legal",
            "penny": "not_legal",
            "commander": "legal",
            "oathbreaker": "legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper",
            "mtgo"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": false,
        "nonfoil": true,
        "finishes": [
            "nonfoil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": false,
        "variation": false,
        "set_id": "e567c19c-0fe4-446e-a7bf-fce8a150cd2e",
        "set": "ltc",
        "set_name": "Tales of Middle-earth Commander",
        "set_type": "commander",
        "set_uri": "https://api.scryfall.com/sets/e567c19c-0fe4-446e-a7bf-fce8a150cd2e",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Altc&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/ltc?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/5f48930a-d7bd-410b-995a-4e2837aabb25/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A4f8191e6-a6aa-4426-9014-eff4e0efee9e&unique=prints",
        "collector_number": "52",
        "digital": false,
        "rarity": "rare",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Leonardo Borazio",
        "artist_ids": [
            "608e3b85-cdd3-4d1a-8a3a-7f1ed8856f6b"
        ],
        "illustration_id": "30e6739c-f61d-4ded-b628-1c086ce87095",
        "border_color": "black",
        "frame": "2015",
        "frame_effects": [
            "legendary"
        ],
        "security_stamp": "triangle",
        "full_art": false,
        "textless": false,
        "booster": false,
        "story_spotlight": false,
        "promo_types": [
            "universesbeyond"
        ],
        "edhrec_rank": 4921,
        "prices": {
            "usd": "0.35",
            "usd_foil": null,
            "usd_etched": null,
            "eur": "0.75",
            "eur_foil": null,
            "tix": "0.79"
        },
        "related_uris": {
            "gatherer": "https://gatherer.wizards.com/Pages/Card/Details.aspx?multiverseid=620738&printed=false",
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3D%25C3%2589omer%252C%2BKing%2Bof%2BRohan",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3D%25C3%2589omer%252C%2BKing%2Bof%2BRohan",
            "edhrec": "https://edhrec.com/route/?cc=%C3%89omer%2C+King+of+Rohan"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fproduct%2F499771%3Fpage%3D1",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products?idProduct=717441&referrer=scryfall&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards/113136?affiliate_id=scryfall&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "610def80-1303-488e-bfd9-4a27f031d20e": {
        "object": "card",
        "id": "610def80-1303-488e-bfd9-4a27f031d20e",
        "oracle_id": "302e20b6-ab0c-4e63-8c39-e91fc323bf0e",
        "multiverse_ids": [],
        "tcgplayer_id": 152594,
        "cardmarket_id": 313705,
        "name": "Beast // Beast",
        "lang": "en",
        "released_at": "2017-12-08",
        "uri": "https://api.scryfall.com/cards/610def80-1303-488e-bfd9-4a27f031d20e",
        "scryfall_uri": "https://scryfall.com/card/tust/13/beast-beast?utm_source=api",
        "layout": "double_faced_token",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T09:35:57Z",
        "cmc": 0,
        "type_line": "Token Creature — Beast // Token",
        "color_identity": [
            "G"
        ],
        "keywords": [],
        "card_faces": [
            {
                "object": "card_face",
                "name": "Beast",
                "mana_cost": "",
                "type_line": "Token Creature — Beast",
                "oracle_text": "",
                "colors": [
                    "G"
                ],
                "power": "3",
                "toughness": "3",
                "artist": "John Donahue",
                "artist_id": "5dd10cc1-7146-4c47-9114-b1ecae435a44",
                "illustration_id": "b241883c-fe4f-42c9-be2c-2ed51bcc174b",
                "image_uris": {
                    "small": "https://cards.scryfall.io/small/front/6/1/610def80-1303-488e-bfd9-4a27f031d20e.jpg?1783935357",
                    "normal": "https://cards.scryfall.io/normal/front/6/1/610def80-1303-488e-bfd9-4a27f031d20e.jpg?1783935357",
                    "large": "https://cards.scryfall.io/large/front/6/1/610def80-1303-488e-bfd9-4a27f031d20e.jpg?1783935357",
                    "png": "https://cards.scryfall.io/png/front/6/1/610def80-1303-488e-bfd9-4a27f031d20e.png?1783935357",
                    "art_crop": "https://cards.scryfall.io/art_crop/front/6/1/610def80-1303-488e-bfd9-4a27f031d20e.jpg?1783935357",
                    "border_crop": "https://cards.scryfall.io/border_crop/front/6/1/610def80-1303-488e-bfd9-4a27f031d20e.jpg?1783935357",
                    "thumb": "https://cards.scryfall.io/thumb/front/6/1/610def80-1303-488e-bfd9-4a27f031d20e.webp?1783935357",
                    "grid": "https://cards.scryfall.io/grid/front/6/1/610def80-1303-488e-bfd9-4a27f031d20e.webp?1783935357",
                    "display": "https://cards.scryfall.io/display/front/6/1/610def80-1303-488e-bfd9-4a27f031d20e.webp?1783935357",
                    "art": "https://cards.scryfall.io/art/front/6/1/610def80-1303-488e-bfd9-4a27f031d20e.webp?1783935357",
                    "crop": "https://cards.scryfall.io/crop/front/6/1/610def80-1303-488e-bfd9-4a27f031d20e.webp?1783935357",
                    "jpeg": "https://cards.scryfall.io/normal/front/6/1/610def80-1303-488e-bfd9-4a27f031d20e.jpg?1783935357"
                }
            },
            {
                "object": "card_face",
                "name": "Beast",
                "mana_cost": "",
                "type_line": "Token",
                "oracle_text": "",
                "colors": [
                    "G"
                ],
                "artist": "John Donahue",
                "artist_id": "5dd10cc1-7146-4c47-9114-b1ecae435a44",
                "illustration_id": "b241883c-fe4f-42c9-be2c-2ed51bcc174b",
                "image_uris": {
                    "small": "https://cards.scryfall.io/small/back/6/1/610def80-1303-488e-bfd9-4a27f031d20e.jpg?1783935357",
                    "normal": "https://cards.scryfall.io/normal/back/6/1/610def80-1303-488e-bfd9-4a27f031d20e.jpg?1783935357",
                    "large": "https://cards.scryfall.io/large/back/6/1/610def80-1303-488e-bfd9-4a27f031d20e.jpg?1783935357",
                    "png": "https://cards.scryfall.io/png/back/6/1/610def80-1303-488e-bfd9-4a27f031d20e.png?1783935357",
                    "art_crop": "https://cards.scryfall.io/art_crop/back/6/1/610def80-1303-488e-bfd9-4a27f031d20e.jpg?1783935357",
                    "border_crop": "https://cards.scryfall.io/border_crop/back/6/1/610def80-1303-488e-bfd9-4a27f031d20e.jpg?1783935357",
                    "thumb": "https://cards.scryfall.io/thumb/back/6/1/610def80-1303-488e-bfd9-4a27f031d20e.webp?1783935357",
                    "grid": "https://cards.scryfall.io/grid/back/6/1/610def80-1303-488e-bfd9-4a27f031d20e.webp?1783935357",
                    "display": "https://cards.scryfall.io/display/back/6/1/610def80-1303-488e-bfd9-4a27f031d20e.webp?1783935357",
                    "art": "https://cards.scryfall.io/art/back/6/1/610def80-1303-488e-bfd9-4a27f031d20e.webp?1783935357",
                    "crop": "https://cards.scryfall.io/crop/back/6/1/610def80-1303-488e-bfd9-4a27f031d20e.webp?1783935357",
                    "jpeg": "https://cards.scryfall.io/normal/back/6/1/610def80-1303-488e-bfd9-4a27f031d20e.jpg?1783935357"
                }
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": false,
        "finishes": [
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": false,
        "variation": false,
        "set_id": "f494ec08-2e39-4228-bddb-200967e2b109",
        "set": "tust",
        "set_name": "Unstable Tokens",
        "set_type": "token",
        "set_uri": "https://api.scryfall.com/sets/f494ec08-2e39-4228-bddb-200967e2b109",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Atust&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/tust?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/610def80-1303-488e-bfd9-4a27f031d20e/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A302e20b6-ab0c-4e63-8c39-e91fc323bf0e&unique=prints",
        "collector_number": "13",
        "digital": false,
        "rarity": "common",
        "artist": "John Donahue",
        "artist_ids": [
            "5dd10cc1-7146-4c47-9114-b1ecae435a44"
        ],
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": true,
        "story_spotlight": false,
        "prices": {
            "usd": null,
            "usd_foil": "0.36",
            "usd_etched": null,
            "eur": null,
            "eur_foil": "0.21",
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DBeast%2B%252F%252F%2BBeast",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DBeast%2B%252F%252F%2BBeast",
            "edhrec": "https://edhrec.com/route/?cc=Beast+%2F%2F+Beast"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fproduct%2F152594%3Fpage%3D1",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products?idProduct=313705&referrer=scryfall&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Beast+%2F%2F+Beast&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "722111d4-99f4-463b-b232-96821c18f189": {
        "object": "card",
        "id": "722111d4-99f4-463b-b232-96821c18f189",
        "oracle_id": "b34bb2dc-c1af-4d77-b0b3-a0fb342a5fc6",
        "multiverse_ids": [
            386540
        ],
        "mtgo_id": 54236,
        "mtgo_foil_id": 54237,
        "arena_id": 58455,
        "tcgplayer_id": 93005,
        "cardmarket_id": 269177,
        "name": "Forest",
        "lang": "en",
        "released_at": "2014-09-26",
        "uri": "https://api.scryfall.com/cards/722111d4-99f4-463b-b232-96821c18f189",
        "scryfall_uri": "https://scryfall.com/card/ktk/267/forest?utm_source=api",
        "layout": "normal",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T10:37:18Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/7/2/722111d4-99f4-463b-b232-96821c18f189.jpg?1783939038",
            "normal": "https://cards.scryfall.io/normal/front/7/2/722111d4-99f4-463b-b232-96821c18f189.jpg?1783939038",
            "large": "https://cards.scryfall.io/large/front/7/2/722111d4-99f4-463b-b232-96821c18f189.jpg?1783939038",
            "png": "https://cards.scryfall.io/png/front/7/2/722111d4-99f4-463b-b232-96821c18f189.png?1783939038",
            "art_crop": "https://cards.scryfall.io/art_crop/front/7/2/722111d4-99f4-463b-b232-96821c18f189.jpg?1783939038",
            "border_crop": "https://cards.scryfall.io/border_crop/front/7/2/722111d4-99f4-463b-b232-96821c18f189.jpg?1783939038",
            "thumb": "https://cards.scryfall.io/thumb/front/7/2/722111d4-99f4-463b-b232-96821c18f189.webp?1783939038",
            "grid": "https://cards.scryfall.io/grid/front/7/2/722111d4-99f4-463b-b232-96821c18f189.webp?1783939038",
            "display": "https://cards.scryfall.io/display/front/7/2/722111d4-99f4-463b-b232-96821c18f189.webp?1783939038",
            "art": "https://cards.scryfall.io/art/front/7/2/722111d4-99f4-463b-b232-96821c18f189.webp?1783939038",
            "crop": "https://cards.scryfall.io/crop/front/7/2/722111d4-99f4-463b-b232-96821c18f189.webp?1783939038",
            "jpeg": "https://cards.scryfall.io/normal/front/7/2/722111d4-99f4-463b-b232-96821c18f189.jpg?1783939038"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Basic Land — Forest",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "color_identity": [
            "G"
        ],
        "keywords": [],
        "produced_mana": [
            "G"
        ],
        "all_parts": [
            {
                "object": "related_card",
                "id": "b742ffa7-915f-45ce-b3f2-8391723bb34c",
                "component": "combo_piece",
                "name": "Forest",
                "type_line": "Basic Land — Forest",
                "uri": "https://api.scryfall.com/cards/b742ffa7-915f-45ce-b3f2-8391723bb34c"
            },
            {
                "object": "related_card",
                "id": "aed8ae06-ae54-4a16-8830-6547164ce6ae",
                "component": "combo_piece",
                "name": "Gilt-Leaf Alchemist",
                "type_line": "Creature — Elf Druid",
                "uri": "https://api.scryfall.com/cards/aed8ae06-ae54-4a16-8830-6547164ce6ae"
            }
        ],
        "legalities": {
            "standard": "legal",
            "future": "legal",
            "historic": "legal",
            "timeless": "legal",
            "gladiator": "legal",
            "pioneer": "legal",
            "modern": "legal",
            "legacy": "legal",
            "pauper": "legal",
            "vintage": "legal",
            "penny": "legal",
            "commander": "legal",
            "oathbreaker": "legal",
            "standardbrawl": "legal",
            "brawl": "legal",
            "competitivebrawl": "legal",
            "alchemy": "legal",
            "paupercommander": "legal",
            "duel": "legal",
            "oldschool": "not_legal",
            "premodern": "legal",
            "predh": "legal",
            "tlr": "legal"
        },
        "games": [
            "paper",
            "mtgo",
            "arena"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": true,
        "variation": false,
        "set_id": "6c7a715c-ded9-449e-89b0-c665773e9c3c",
        "set": "ktk",
        "set_name": "Khans of Tarkir",
        "set_type": "expansion",
        "set_uri": "https://api.scryfall.com/sets/6c7a715c-ded9-449e-89b0-c665773e9c3c",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Aktk&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/ktk?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/722111d4-99f4-463b-b232-96821c18f189/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3Ab34bb2dc-c1af-4d77-b0b3-a0fb342a5fc6&unique=prints",
        "collector_number": "267",
        "digital": false,
        "rarity": "common",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Titus Lunter",
        "artist_ids": [
            "b11e6b3a-f4ca-4cf1-8fd7-475696de5f5c"
        ],
        "illustration_id": "8e7b8696-fbc2-4076-bf59-faea696bc271",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": true,
        "story_spotlight": false,
        "prices": {
            "usd": "0.18",
            "usd_foil": "0.52",
            "usd_etched": null,
            "eur": "0.13",
            "eur_foil": "0.29",
            "tix": "0.03"
        },
        "related_uris": {
            "gatherer": "https://gatherer.wizards.com/Pages/Card/Details.aspx?multiverseid=386540&printed=false",
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DForest",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DForest",
            "edhrec": "https://edhrec.com/route/?cc=Forest"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fproduct%2F93005%3Fpage%3D1",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products?idProduct=269177&referrer=scryfall&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards/54236?affiliate_id=scryfall&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "7673784e-db4b-43a1-8d55-1bb9fc1e284f": {
        "object": "card",
        "id": "7673784e-db4b-43a1-8d55-1bb9fc1e284f",
        "oracle_id": "4457ed35-7c10-48c8-9776-456485fdf070",
        "multiverse_ids": [],
        "resource_id": "A59396A4D646C69A1DD41F9906BE9A9CDECE83F18DC5C53501DD7BAE50511DBB",
        "mtgo_id": 152037,
        "arena_id": 105816,
        "tcgplayer_id": 697344,
        "cardmarket_id": 892161,
        "name": "Lightning Bolt",
        "lang": "en",
        "released_at": "2026-06-26",
        "uri": "https://api.scryfall.com/cards/7673784e-db4b-43a1-8d55-1bb9fc1e284f",
        "scryfall_uri": "https://scryfall.com/card/msc/806/lightning-bolt?utm_source=api",
        "layout": "normal",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T00:36:48Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/7/6/7673784e-db4b-43a1-8d55-1bb9fc1e284f.jpg?1783903008",
            "normal": "https://cards.scryfall.io/normal/front/7/6/7673784e-db4b-43a1-8d55-1bb9fc1e284f.jpg?1783903008",
            "large": "https://cards.scryfall.io/large/front/7/6/7673784e-db4b-43a1-8d55-1bb9fc1e284f.jpg?1783903008",
            "png": "https://cards.scryfall.io/png/front/7/6/7673784e-db4b-43a1-8d55-1bb9fc1e284f.png?1783903008",
            "art_crop": "https://cards.scryfall.io/art_crop/front/7/6/7673784e-db4b-43a1-8d55-1bb9fc1e284f.jpg?1783903008",
            "border_crop": "https://cards.scryfall.io/border_crop/front/7/6/7673784e-db4b-43a1-8d55-1bb9fc1e284f.jpg?1783903008",
            "thumb": "https://cards.scryfall.io/thumb/front/7/6/7673784e-db4b-43a1-8d55-1bb9fc1e284f.webp?1783903008",
            "grid": "https://cards.scryfall.io/grid/front/7/6/7673784e-db4b-43a1-8d55-1bb9fc1e284f.webp?1783903008",
            "display": "https://cards.scryfall.io/display/front/7/6/7673784e-db4b-43a1-8d55-1bb9fc1e284f.webp?1783903008",
            "art": "https://cards.scryfall.io/art/front/7/6/7673784e-db4b-43a1-8d55-1bb9fc1e284f.webp?1783903008",
            "crop": "https://cards.scryfall.io/crop/front/7/6/7673784e-db4b-43a1-8d55-1bb9fc1e284f.webp?1783903008",
            "jpeg": "https://cards.scryfall.io/normal/front/7/6/7673784e-db4b-43a1-8d55-1bb9fc1e284f.jpg?1783903008"
        },
        "mana_cost": "{R}",
        "cmc": 1,
        "type_line": "Instant",
        "oracle_text": "Lightning Bolt deals 3 damage to any target.",
        "colors": [
            "R"
        ],
        "color_identity": [
            "R"
        ],
        "keywords": [],
        "all_parts": [
            {
                "object": "related_card",
                "id": "7673784e-db4b-43a1-8d55-1bb9fc1e284f",
                "component": "combo_piece",
                "name": "Lightning Bolt",
                "type_line": "Instant",
                "uri": "https://api.scryfall.com/cards/7673784e-db4b-43a1-8d55-1bb9fc1e284f"
            },
            {
                "object": "related_card",
                "id": "4f095067-cf24-4061-8626-dc68a66a0b36",
                "component": "combo_piece",
                "name": "Toralf's Disciple",
                "type_line": "Creature — Human Warrior",
                "uri": "https://api.scryfall.com/cards/4f095067-cf24-4061-8626-dc68a66a0b36"
            },
            {
                "object": "related_card",
                "id": "69b51576-532b-450e-a8bf-0482cac04618",
                "component": "combo_piece",
                "name": "Thayan Evokers",
                "type_line": "Creature — Human Wizard",
                "uri": "https://api.scryfall.com/cards/69b51576-532b-450e-a8bf-0482cac04618"
            },
            {
                "object": "related_card",
                "id": "618806ea-7ea8-4cfb-a8c1-c3defa34e7dd",
                "component": "combo_piece",
                "name": "Indris, the Hydrostatic Surge",
                "type_line": "Legendary Creature — Otter Incarnation",
                "uri": "https://api.scryfall.com/cards/618806ea-7ea8-4cfb-a8c1-c3defa34e7dd"
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "banned",
            "timeless": "legal",
            "gladiator": "legal",
            "pioneer": "not_legal",
            "modern": "legal",
            "legacy": "legal",
            "pauper": "legal",
            "vintage": "legal",
            "penny": "not_legal",
            "commander": "legal",
            "oathbreaker": "legal",
            "standardbrawl": "not_legal",
            "brawl": "legal",
            "competitivebrawl": "legal",
            "alchemy": "not_legal",
            "paupercommander": "legal",
            "duel": "legal",
            "oldschool": "not_legal",
            "premodern": "legal",
            "predh": "legal",
            "tlr": "legal"
        },
        "games": [
            "paper",
            "mtgo",
            "arena"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": true,
        "variation": false,
        "set_id": "9d739461-c5ac-43a1-af41-3d5a585b5c8d",
        "set": "msc",
        "set_name": "Marvel Super Heroes Commander",
        "set_type": "commander",
        "set_uri": "https://api.scryfall.com/sets/9d739461-c5ac-43a1-af41-3d5a585b5c8d",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Amsc&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/msc?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/7673784e-db4b-43a1-8d55-1bb9fc1e284f/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A4457ed35-7c10-48c8-9776-456485fdf070&unique=prints",
        "collector_number": "806",
        "digital": false,
        "rarity": "uncommon",
        "flavor_text": "\"I am the god of thunder, the lord of the savage lightning, and the very skies must tremble when speaks The Mighty Thor!\"",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Milivoj Ćeran",
        "artist_ids": [
            "1eced451-4da5-42bc-b49d-70c41246581f"
        ],
        "illustration_id": "58884d99-ed2d-4efd-b192-b1eb6f87c39f",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": false,
        "story_spotlight": false,
        "promo_types": [
            "universesbeyond"
        ],
        "edhrec_rank": 161,
        "prices": {
            "usd": "0.82",
            "usd_foil": "3.50",
            "usd_etched": null,
            "eur": "2.04",
            "eur_foil": "2.50",
            "tix": "0.02"
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DLightning%2BBolt",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DLightning%2BBolt",
            "edhrec": "https://edhrec.com/route/?cc=Lightning+Bolt"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fproduct%2F697344%3Fpage%3D1",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products?idProduct=892161&referrer=scryfall&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards/152037?affiliate_id=scryfall&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "8437b125-6057-4d17-9f2c-28ea56553f84": {
        "object": "card",
        "id": "8437b125-6057-4d17-9f2c-28ea56553f84",
        "oracle_id": "09bb0fec-5d71-4843-8aee-4505d9c84c82",
        "multiverse_ids": [],
        "tcgplayer_id": 118785,
        "cardmarket_id": 290499,
        "name": "Carnivore",
        "lang": "en",
        "released_at": "2016-06-10",
        "uri": "https://api.scryfall.com/cards/8437b125-6057-4d17-9f2c-28ea56553f84",
        "scryfall_uri": "https://scryfall.com/card/tema/7/carnivore?utm_source=api",
        "layout": "token",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T10:12:10Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/8/4/8437b125-6057-4d17-9f2c-28ea56553f84.jpg?1783937530",
            "normal": "https://cards.scryfall.io/normal/front/8/4/8437b125-6057-4d17-9f2c-28ea56553f84.jpg?1783937530",
            "large": "https://cards.scryfall.io/large/front/8/4/8437b125-6057-4d17-9f2c-28ea56553f84.jpg?1783937530",
            "png": "https://cards.scryfall.io/png/front/8/4/8437b125-6057-4d17-9f2c-28ea56553f84.png?1783937530",
            "art_crop": "https://cards.scryfall.io/art_crop/front/8/4/8437b125-6057-4d17-9f2c-28ea56553f84.jpg?1783937530",
            "border_crop": "https://cards.scryfall.io/border_crop/front/8/4/8437b125-6057-4d17-9f2c-28ea56553f84.jpg?1783937530",
            "thumb": "https://cards.scryfall.io/thumb/front/8/4/8437b125-6057-4d17-9f2c-28ea56553f84.webp?1783937530",
            "grid": "https://cards.scryfall.io/grid/front/8/4/8437b125-6057-4d17-9f2c-28ea56553f84.webp?1783937530",
            "display": "https://cards.scryfall.io/display/front/8/4/8437b125-6057-4d17-9f2c-28ea56553f84.webp?1783937530",
            "art": "https://cards.scryfall.io/art/front/8/4/8437b125-6057-4d17-9f2c-28ea56553f84.webp?1783937530",
            "crop": "https://cards.scryfall.io/crop/front/8/4/8437b125-6057-4d17-9f2c-28ea56553f84.webp?1783937530",
            "jpeg": "https://cards.scryfall.io/normal/front/8/4/8437b125-6057-4d17-9f2c-28ea56553f84.jpg?1783937530"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Token Creature — Beast",
        "oracle_text": "",
        "power": "3",
        "toughness": "1",
        "colors": [
            "R"
        ],
        "color_identity": [
            "R"
        ],
        "keywords": [],
        "all_parts": [
            {
                "object": "related_card",
                "id": "8437b125-6057-4d17-9f2c-28ea56553f84",
                "component": "token",
                "name": "Carnivore",
                "type_line": "Token Creature — Beast",
                "uri": "https://api.scryfall.com/cards/8437b125-6057-4d17-9f2c-28ea56553f84"
            },
            {
                "object": "related_card",
                "id": "a8c77d9f-22bd-4676-b594-8499369c449c",
                "component": "combo_piece",
                "name": "Tooth and Claw",
                "type_line": "Enchantment",
                "uri": "https://api.scryfall.com/cards/a8c77d9f-22bd-4676-b594-8499369c449c"
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": false,
        "nonfoil": true,
        "finishes": [
            "nonfoil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": false,
        "variation": false,
        "set_id": "f3d04563-054b-45b3-aec4-9ccc9acaf15d",
        "set": "tema",
        "set_name": "Eternal Masters Tokens",
        "set_type": "token",
        "set_uri": "https://api.scryfall.com/sets/f3d04563-054b-45b3-aec4-9ccc9acaf15d",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Atema&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/tema?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/8437b125-6057-4d17-9f2c-28ea56553f84/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A09bb0fec-5d71-4843-8aee-4505d9c84c82&unique=prints",
        "collector_number": "7",
        "digital": false,
        "rarity": "common",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Johann Bodin",
        "artist_ids": [
            "d92e2dd9-9ef6-43f6-81f8-df87f9066983"
        ],
        "illustration_id": "1bec4721-814e-4c8a-a876-915a9327c9e0",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": true,
        "story_spotlight": false,
        "promo_types": [
            "setpromo"
        ],
        "prices": {
            "usd": "0.19",
            "usd_foil": null,
            "usd_etched": null,
            "eur": "0.18",
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DCarnivore",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DCarnivore",
            "edhrec": "https://edhrec.com/route/?cc=Carnivore"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fproduct%2F118785%3Fpage%3D1",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products?idProduct=290499&referrer=scryfall&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Carnivore&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "84f2c8f5-8e11-4639-b7de-00e4a2cbabee": {
        "object": "card",
        "id": "84f2c8f5-8e11-4639-b7de-00e4a2cbabee",
        "oracle_id": "a2c5ee76-6084-413c-bb70-45490d818374",
        "multiverse_ids": [
            73935
        ],
        "tcgplayer_id": 37816,
        "cardmarket_id": 14879,
        "name": "\"Ach! Hans, Run!\"",
        "lang": "en",
        "released_at": "2004-11-19",
        "uri": "https://api.scryfall.com/cards/84f2c8f5-8e11-4639-b7de-00e4a2cbabee",
        "scryfall_uri": "https://scryfall.com/card/unh/116/ach!-hans-run!?utm_source=api",
        "layout": "normal",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T12:03:54Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/8/4/84f2c8f5-8e11-4639-b7de-00e4a2cbabee.jpg?1783944234",
            "normal": "https://cards.scryfall.io/normal/front/8/4/84f2c8f5-8e11-4639-b7de-00e4a2cbabee.jpg?1783944234",
            "large": "https://cards.scryfall.io/large/front/8/4/84f2c8f5-8e11-4639-b7de-00e4a2cbabee.jpg?1783944234",
            "png": "https://cards.scryfall.io/png/front/8/4/84f2c8f5-8e11-4639-b7de-00e4a2cbabee.png?1783944234",
            "art_crop": "https://cards.scryfall.io/art_crop/front/8/4/84f2c8f5-8e11-4639-b7de-00e4a2cbabee.jpg?1783944234",
            "border_crop": "https://cards.scryfall.io/border_crop/front/8/4/84f2c8f5-8e11-4639-b7de-00e4a2cbabee.jpg?1783944234",
            "thumb": "https://cards.scryfall.io/thumb/front/8/4/84f2c8f5-8e11-4639-b7de-00e4a2cbabee.webp?1783944234",
            "grid": "https://cards.scryfall.io/grid/front/8/4/84f2c8f5-8e11-4639-b7de-00e4a2cbabee.webp?1783944234",
            "display": "https://cards.scryfall.io/display/front/8/4/84f2c8f5-8e11-4639-b7de-00e4a2cbabee.webp?1783944234",
            "art": "https://cards.scryfall.io/art/front/8/4/84f2c8f5-8e11-4639-b7de-00e4a2cbabee.webp?1783944234",
            "crop": "https://cards.scryfall.io/crop/front/8/4/84f2c8f5-8e11-4639-b7de-00e4a2cbabee.webp?1783944234",
            "jpeg": "https://cards.scryfall.io/normal/front/8/4/84f2c8f5-8e11-4639-b7de-00e4a2cbabee.jpg?1783944234"
        },
        "mana_cost": "{2}{R}{R}{G}{G}",
        "cmc": 6,
        "type_line": "Enchantment",
        "oracle_text": "At the beginning of your upkeep, you may say \"Ach! Hans, run! It's the . . .\" and the name of a creature card. If you do, search your library for a card with that name, put it onto the battlefield, then shuffle. That creature gains haste. Exile it at the beginning of the next end step.",
        "colors": [
            "G",
            "R"
        ],
        "color_identity": [
            "G",
            "R"
        ],
        "keywords": [],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": false,
        "variation": false,
        "set_id": "4c8bc76a-05a5-43db-aaf0-34deb347b871",
        "set": "unh",
        "set_name": "Unhinged",
        "set_type": "funny",
        "set_uri": "https://api.scryfall.com/sets/4c8bc76a-05a5-43db-aaf0-34deb347b871",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Aunh&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/unh?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/84f2c8f5-8e11-4639-b7de-00e4a2cbabee/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3Aa2c5ee76-6084-413c-bb70-45490d818374&unique=prints",
        "collector_number": "116",
        "digital": false,
        "rarity": "rare",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Quinton Hoover",
        "artist_ids": [
            "1a2db619-92a5-431a-822b-101cdcc5bd5d"
        ],
        "illustration_id": "be49af2a-e561-49d6-b21f-4f3bf451f11b",
        "border_color": "silver",
        "frame": "2003",
        "full_art": false,
        "textless": false,
        "booster": true,
        "story_spotlight": false,
        "prices": {
            "usd": "3.63",
            "usd_foil": "22.49",
            "usd_etched": null,
            "eur": "3.30",
            "eur_foil": "25.79",
            "tix": null
        },
        "related_uris": {
            "gatherer": "https://gatherer.wizards.com/Pages/Card/Details.aspx?multiverseid=73935&printed=false",
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3D%2522Ach%2521%2BHans%252C%2BRun%2521%2522",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3D%2522Ach%2521%2BHans%252C%2BRun%2521%2522",
            "edhrec": "https://edhrec.com/route/?cc=%22Ach%21+Hans%2C+Run%21%22"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fproduct%2F37816%3Fpage%3D1",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products?idProduct=14879&referrer=scryfall&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=%22Ach%21+Hans%2C+Run%21%22&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "859bda9a-fa90-4ad3-b0c1-6fc62e27c12f": {
        "object": "card",
        "id": "859bda9a-fa90-4ad3-b0c1-6fc62e27c12f",
        "oracle_id": "7ed8a016-a259-4fda-aae5-02f8df94f2de",
        "multiverse_ids": [],
        "name": "Beast",
        "lang": "en",
        "released_at": "2026-10-02",
        "uri": "https://api.scryfall.com/cards/859bda9a-fa90-4ad3-b0c1-6fc62e27c12f",
        "scryfall_uri": "https://scryfall.com/card/tfra/8/beast?utm_source=api",
        "layout": "token",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-09-18T12:57:36Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/8/5/859bda9a-fa90-4ad3-b0c1-6fc62e27c12f.jpg?1789736256",
            "normal": "https://cards.scryfall.io/normal/front/8/5/859bda9a-fa90-4ad3-b0c1-6fc62e27c12f.jpg?1789736256",
            "large": "https://cards.scryfall.io/large/front/8/5/859bda9a-fa90-4ad3-b0c1-6fc62e27c12f.jpg?1789736256",
            "png": "https://cards.scryfall.io/png/front/8/5/859bda9a-fa90-4ad3-b0c1-6fc62e27c12f.png?1789736256",
            "art_crop": "https://cards.scryfall.io/art_crop/front/8/5/859bda9a-fa90-4ad3-b0c1-6fc62e27c12f.jpg?1789736256",
            "border_crop": "https://cards.scryfall.io/border_crop/front/8/5/859bda9a-fa90-4ad3-b0c1-6fc62e27c12f.jpg?1789736256",
            "thumb": "https://cards.scryfall.io/thumb/front/8/5/859bda9a-fa90-4ad3-b0c1-6fc62e27c12f.webp?1789736256",
            "grid": "https://cards.scryfall.io/grid/front/8/5/859bda9a-fa90-4ad3-b0c1-6fc62e27c12f.webp?1789736256",
            "display": "https://cards.scryfall.io/display/front/8/5/859bda9a-fa90-4ad3-b0c1-6fc62e27c12f.webp?1789736256",
            "art": "https://cards.scryfall.io/art/front/8/5/859bda9a-fa90-4ad3-b0c1-6fc62e27c12f.webp?1789736256",
            "crop": "https://cards.scryfall.io/crop/front/8/5/859bda9a-fa90-4ad3-b0c1-6fc62e27c12f.webp?1789736256",
            "jpeg": "https://cards.scryfall.io/normal/front/8/5/859bda9a-fa90-4ad3-b0c1-6fc62e27c12f.jpg?1789736256"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Token Creature — Beast",
        "oracle_text": "Trample",
        "power": "4",
        "toughness": "4",
        "colors": [
            "G"
        ],
        "color_identity": [
            "G"
        ],
        "keywords": [
            "Trample"
        ],
        "all_parts": [
            {
                "object": "related_card",
                "id": "c93b2aef-46e4-4261-a6fe-0accb277370f",
                "component": "combo_piece",
                "name": "Garruk, Curse Breaker",
                "type_line": "Legendary Planeswalker — Garruk",
                "uri": "https://api.scryfall.com/cards/c93b2aef-46e4-4261-a6fe-0accb277370f"
            },
            {
                "object": "related_card",
                "id": "14b2c004-f37b-4db0-b224-307bad862b07",
                "component": "combo_piece",
                "name": "Garruk, Veiled Butcher",
                "type_line": "Legendary Planeswalker — Garruk",
                "uri": "https://api.scryfall.com/cards/14b2c004-f37b-4db0-b224-307bad862b07"
            },
            {
                "object": "related_card",
                "id": "a252cb01-537b-4afe-9abc-81a98c4a1439",
                "component": "combo_piece",
                "name": "Way of the Wildspeaker",
                "type_line": "Legendary Enchantment",
                "uri": "https://api.scryfall.com/cards/a252cb01-537b-4afe-9abc-81a98c4a1439"
            },
            {
                "object": "related_card",
                "id": "12dd46b2-e892-4660-b120-55766fd4d878",
                "component": "combo_piece",
                "name": "Way of the Deathbringer",
                "type_line": "Legendary Enchantment",
                "uri": "https://api.scryfall.com/cards/12dd46b2-e892-4660-b120-55766fd4d878"
            },
            {
                "object": "related_card",
                "id": "859bda9a-fa90-4ad3-b0c1-6fc62e27c12f",
                "component": "token",
                "name": "Beast",
                "type_line": "Token Creature — Beast",
                "uri": "https://api.scryfall.com/cards/859bda9a-fa90-4ad3-b0c1-6fc62e27c12f"
            },
            {
                "object": "related_card",
                "id": "e0de5f66-f0df-4866-9f73-104ce50411b4",
                "component": "combo_piece",
                "name": "Bestial Incursion",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/e0de5f66-f0df-4866-9f73-104ce50411b4"
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": false,
        "variation": false,
        "set_id": "8a39f34a-1963-4d72-b423-5813d33b1aa7",
        "set": "tfra",
        "set_name": "Reality Fracture Tokens",
        "set_type": "token",
        "set_uri": "https://api.scryfall.com/sets/8a39f34a-1963-4d72-b423-5813d33b1aa7",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Atfra&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/tfra?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/859bda9a-fa90-4ad3-b0c1-6fc62e27c12f/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A7ed8a016-a259-4fda-aae5-02f8df94f2de&unique=prints",
        "collector_number": "8",
        "digital": false,
        "rarity": "common",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Simon Dominic",
        "artist_ids": [
            "b0e80135-db5a-4b88-a0bc-815a0e94faa1"
        ],
        "illustration_id": "b2cdb7e0-ee1f-49c8-b88d-423c738d2ea7",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": false,
        "story_spotlight": false,
        "prices": {
            "usd": null,
            "usd_foil": null,
            "usd_etched": null,
            "eur": null,
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DBeast",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DBeast",
            "edhrec": "https://edhrec.com/route/?cc=Beast"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fmagic%2Fproduct%3FproductLineName%3Dmagic%26q%3DBeast%26view%3Dgrid",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products/Search?referrer=scryfall&searchString=Beast&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Beast&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "8f712a61-12c3-4d8e-93be-2b00dce4acbc": {
        "object": "card",
        "id": "8f712a61-12c3-4d8e-93be-2b00dce4acbc",
        "oracle_id": "b51ade1b-be73-4318-b513-c99bcf9b2b71",
        "multiverse_ids": [],
        "name": "Nalaar Aetherjet",
        "lang": "en",
        "released_at": "2025-02-14",
        "uri": "https://api.scryfall.com/cards/8f712a61-12c3-4d8e-93be-2b00dce4acbc",
        "scryfall_uri": "https://scryfall.com/card/tdrc/16/nalaar-aetherjet?utm_source=api",
        "layout": "token",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T01:54:29Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/8/f/8f712a61-12c3-4d8e-93be-2b00dce4acbc.jpg?1783907669",
            "normal": "https://cards.scryfall.io/normal/front/8/f/8f712a61-12c3-4d8e-93be-2b00dce4acbc.jpg?1783907669",
            "large": "https://cards.scryfall.io/large/front/8/f/8f712a61-12c3-4d8e-93be-2b00dce4acbc.jpg?1783907669",
            "png": "https://cards.scryfall.io/png/front/8/f/8f712a61-12c3-4d8e-93be-2b00dce4acbc.png?1783907669",
            "art_crop": "https://cards.scryfall.io/art_crop/front/8/f/8f712a61-12c3-4d8e-93be-2b00dce4acbc.jpg?1783907669",
            "border_crop": "https://cards.scryfall.io/border_crop/front/8/f/8f712a61-12c3-4d8e-93be-2b00dce4acbc.jpg?1783907669",
            "thumb": "https://cards.scryfall.io/thumb/front/8/f/8f712a61-12c3-4d8e-93be-2b00dce4acbc.webp?1783907669",
            "grid": "https://cards.scryfall.io/grid/front/8/f/8f712a61-12c3-4d8e-93be-2b00dce4acbc.webp?1783907669",
            "display": "https://cards.scryfall.io/display/front/8/f/8f712a61-12c3-4d8e-93be-2b00dce4acbc.webp?1783907669",
            "art": "https://cards.scryfall.io/art/front/8/f/8f712a61-12c3-4d8e-93be-2b00dce4acbc.webp?1783907669",
            "crop": "https://cards.scryfall.io/crop/front/8/f/8f712a61-12c3-4d8e-93be-2b00dce4acbc.webp?1783907669",
            "jpeg": "https://cards.scryfall.io/normal/front/8/f/8f712a61-12c3-4d8e-93be-2b00dce4acbc.jpg?1783907669"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Token Artifact — Vehicle",
        "oracle_text": "Flying\nCrew 2 (Tap any number of creatures you control with total power 2 or more: This token becomes an artifact creature until end of turn.)",
        "power": "*",
        "toughness": "*",
        "colors": [],
        "color_identity": [],
        "keywords": [
            "Flying",
            "Crew"
        ],
        "all_parts": [
            {
                "object": "related_card",
                "id": "f4b46b1f-0cfe-42cc-aac5-e6912b2f9fd2",
                "component": "combo_piece",
                "name": "Pia Nalaar, Chief Mechanic",
                "type_line": "Legendary Creature — Human Artificer",
                "uri": "https://api.scryfall.com/cards/f4b46b1f-0cfe-42cc-aac5-e6912b2f9fd2"
            },
            {
                "object": "related_card",
                "id": "8f712a61-12c3-4d8e-93be-2b00dce4acbc",
                "component": "token",
                "name": "Nalaar Aetherjet",
                "type_line": "Token Artifact — Vehicle",
                "uri": "https://api.scryfall.com/cards/8f712a61-12c3-4d8e-93be-2b00dce4acbc"
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": false,
        "variation": false,
        "set_id": "f51d00d3-6ab4-4fa9-90ce-702aed612e9b",
        "set": "tdrc",
        "set_name": "Aetherdrift Commander Tokens",
        "set_type": "token",
        "set_uri": "https://api.scryfall.com/sets/f51d00d3-6ab4-4fa9-90ce-702aed612e9b",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Atdrc&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/tdrc?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/8f712a61-12c3-4d8e-93be-2b00dce4acbc/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3Ab51ade1b-be73-4318-b513-c99bcf9b2b71&unique=prints",
        "collector_number": "16",
        "digital": false,
        "rarity": "common",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Victor Sales",
        "artist_ids": [
            "7f1fa8d2-22e2-4da2-9a7f-8d650bd9a186"
        ],
        "illustration_id": "8a5a63c5-efc1-49d6-8f12-a5c3da3a2905",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": false,
        "story_spotlight": false,
        "prices": {
            "usd": null,
            "usd_foil": null,
            "usd_etched": null,
            "eur": null,
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DNalaar%2BAetherjet",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DNalaar%2BAetherjet",
            "edhrec": "https://edhrec.com/route/?cc=Nalaar+Aetherjet"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fmagic%2Fproduct%3FproductLineName%3Dmagic%26q%3DNalaar%2BAetherjet%26view%3Dgrid",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products/Search?referrer=scryfall&searchString=Nalaar+Aetherjet&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Nalaar+Aetherjet&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "917f0578-eb06-4317-9279-70f5e1eff5b2": {
        "object": "card",
        "id": "917f0578-eb06-4317-9279-70f5e1eff5b2",
        "oracle_id": "2c80aa40-e38f-4a57-9efb-30d90c59b66b",
        "multiverse_ids": [],
        "name": "Agate Instigator",
        "lang": "en",
        "released_at": "2024-08-02",
        "uri": "https://api.scryfall.com/cards/917f0578-eb06-4317-9279-70f5e1eff5b2",
        "scryfall_uri": "https://scryfall.com/card/tblc/20/agate-instigator?utm_source=api",
        "layout": "token",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T02:29:16Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/9/1/917f0578-eb06-4317-9279-70f5e1eff5b2.jpg?1783909756",
            "normal": "https://cards.scryfall.io/normal/front/9/1/917f0578-eb06-4317-9279-70f5e1eff5b2.jpg?1783909756",
            "large": "https://cards.scryfall.io/large/front/9/1/917f0578-eb06-4317-9279-70f5e1eff5b2.jpg?1783909756",
            "png": "https://cards.scryfall.io/png/front/9/1/917f0578-eb06-4317-9279-70f5e1eff5b2.png?1783909756",
            "art_crop": "https://cards.scryfall.io/art_crop/front/9/1/917f0578-eb06-4317-9279-70f5e1eff5b2.jpg?1783909756",
            "border_crop": "https://cards.scryfall.io/border_crop/front/9/1/917f0578-eb06-4317-9279-70f5e1eff5b2.jpg?1783909756",
            "thumb": "https://cards.scryfall.io/thumb/front/9/1/917f0578-eb06-4317-9279-70f5e1eff5b2.webp?1783909756",
            "grid": "https://cards.scryfall.io/grid/front/9/1/917f0578-eb06-4317-9279-70f5e1eff5b2.webp?1783909756",
            "display": "https://cards.scryfall.io/display/front/9/1/917f0578-eb06-4317-9279-70f5e1eff5b2.webp?1783909756",
            "art": "https://cards.scryfall.io/art/front/9/1/917f0578-eb06-4317-9279-70f5e1eff5b2.webp?1783909756",
            "crop": "https://cards.scryfall.io/crop/front/9/1/917f0578-eb06-4317-9279-70f5e1eff5b2.webp?1783909756",
            "jpeg": "https://cards.scryfall.io/normal/front/9/1/917f0578-eb06-4317-9279-70f5e1eff5b2.jpg?1783909756"
        },
        "mana_cost": "{1}{R}",
        "cmc": 2,
        "type_line": "Token Creature — Lizard Rogue",
        "oracle_text": "Whenever another creature you control enters, this creature deals 1 damage to each opponent.\n(This token's mana cost is {1}{R}.)",
        "power": "1",
        "toughness": "1",
        "colors": [
            "R"
        ],
        "color_identity": [
            "R"
        ],
        "keywords": [],
        "all_parts": [
            {
                "object": "related_card",
                "id": "917f0578-eb06-4317-9279-70f5e1eff5b2",
                "component": "token",
                "name": "Agate Instigator",
                "type_line": "Token Creature — Lizard Rogue",
                "uri": "https://api.scryfall.com/cards/917f0578-eb06-4317-9279-70f5e1eff5b2"
            },
            {
                "object": "related_card",
                "id": "163c093e-9b6f-497d-a167-cfee1dbc5106",
                "component": "combo_piece",
                "name": "Agate Instigator",
                "type_line": "Creature — Lizard Rogue",
                "uri": "https://api.scryfall.com/cards/163c093e-9b6f-497d-a167-cfee1dbc5106"
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": false,
        "variation": false,
        "set_id": "c19783ef-387f-4974-9185-56be15c7ac0d",
        "set": "tblc",
        "set_name": "Bloomburrow Commander Tokens",
        "set_type": "token",
        "set_uri": "https://api.scryfall.com/sets/c19783ef-387f-4974-9185-56be15c7ac0d",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Atblc&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/tblc?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/917f0578-eb06-4317-9279-70f5e1eff5b2/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A2c80aa40-e38f-4a57-9efb-30d90c59b66b&unique=prints",
        "collector_number": "20",
        "digital": false,
        "rarity": "common",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Quintin Gleim",
        "artist_ids": [
            "25fbebee-23a4-4431-bd63-14ec82f3c2b9"
        ],
        "illustration_id": "b5a71cb5-a84d-4c2c-b6f6-ec47ba19947c",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": false,
        "story_spotlight": false,
        "prices": {
            "usd": null,
            "usd_foil": null,
            "usd_etched": null,
            "eur": null,
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DAgate%2BInstigator",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DAgate%2BInstigator",
            "edhrec": "https://edhrec.com/route/?cc=Agate+Instigator"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fmagic%2Fproduct%3FproductLineName%3Dmagic%26q%3DAgate%2BInstigator%26view%3Dgrid",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products/Search?referrer=scryfall&searchString=Agate+Instigator&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Agate+Instigator&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "919381b0-2d23-4794-b4ff-923c23e18196": {
        "object": "card",
        "id": "919381b0-2d23-4794-b4ff-923c23e18196",
        "oracle_id": "84a60a2a-82c2-48e1-97ef-da471eb4d80b",
        "multiverse_ids": [],
        "tcgplayer_id": 480316,
        "name": "Phyrexian Beast",
        "lang": "en",
        "released_at": "2023-02-03",
        "uri": "https://api.scryfall.com/cards/919381b0-2d23-4794-b4ff-923c23e18196",
        "scryfall_uri": "https://scryfall.com/card/tone/6/phyrexian-beast?utm_source=api",
        "layout": "token",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T04:49:28Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/9/1/919381b0-2d23-4794-b4ff-923c23e18196.jpg?1783918168",
            "normal": "https://cards.scryfall.io/normal/front/9/1/919381b0-2d23-4794-b4ff-923c23e18196.jpg?1783918168",
            "large": "https://cards.scryfall.io/large/front/9/1/919381b0-2d23-4794-b4ff-923c23e18196.jpg?1783918168",
            "png": "https://cards.scryfall.io/png/front/9/1/919381b0-2d23-4794-b4ff-923c23e18196.png?1783918168",
            "art_crop": "https://cards.scryfall.io/art_crop/front/9/1/919381b0-2d23-4794-b4ff-923c23e18196.jpg?1783918168",
            "border_crop": "https://cards.scryfall.io/border_crop/front/9/1/919381b0-2d23-4794-b4ff-923c23e18196.jpg?1783918168",
            "thumb": "https://cards.scryfall.io/thumb/front/9/1/919381b0-2d23-4794-b4ff-923c23e18196.webp?1783918168",
            "grid": "https://cards.scryfall.io/grid/front/9/1/919381b0-2d23-4794-b4ff-923c23e18196.webp?1783918168",
            "display": "https://cards.scryfall.io/display/front/9/1/919381b0-2d23-4794-b4ff-923c23e18196.webp?1783918168",
            "art": "https://cards.scryfall.io/art/front/9/1/919381b0-2d23-4794-b4ff-923c23e18196.webp?1783918168",
            "crop": "https://cards.scryfall.io/crop/front/9/1/919381b0-2d23-4794-b4ff-923c23e18196.webp?1783918168",
            "jpeg": "https://cards.scryfall.io/normal/front/9/1/919381b0-2d23-4794-b4ff-923c23e18196.jpg?1783918168"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Token Creature — Phyrexian Beast",
        "oracle_text": "Toxic 1 (Players dealt combat damage by this creature also get a poison counter.)",
        "power": "3",
        "toughness": "3",
        "colors": [
            "G"
        ],
        "color_identity": [
            "G"
        ],
        "keywords": [
            "Toxic"
        ],
        "all_parts": [
            {
                "object": "related_card",
                "id": "40255bfa-0004-45f1-a31b-17d385f09a95",
                "component": "combo_piece",
                "name": "Poison Counter",
                "type_line": "Card",
                "uri": "https://api.scryfall.com/cards/40255bfa-0004-45f1-a31b-17d385f09a95"
            },
            {
                "object": "related_card",
                "id": "919381b0-2d23-4794-b4ff-923c23e18196",
                "component": "token",
                "name": "Phyrexian Beast",
                "type_line": "Token Creature — Phyrexian Beast",
                "uri": "https://api.scryfall.com/cards/919381b0-2d23-4794-b4ff-923c23e18196"
            },
            {
                "object": "related_card",
                "id": "8a287ed5-34b5-4f8f-bcfa-ab518dcf4323",
                "component": "combo_piece",
                "name": "Lukka, Bound to Ruin",
                "type_line": "Legendary Planeswalker — Lukka",
                "uri": "https://api.scryfall.com/cards/8a287ed5-34b5-4f8f-bcfa-ab518dcf4323"
            },
            {
                "object": "related_card",
                "id": "85ad30a1-3ecc-42ca-afe8-85df5bad9196",
                "component": "combo_piece",
                "name": "Viral Spawning",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/85ad30a1-3ecc-42ca-afe8-85df5bad9196"
            },
            {
                "object": "related_card",
                "id": "0d55c882-bf32-4d52-8af2-6a59c00bde5c",
                "component": "combo_piece",
                "name": "Goliath Hatchery",
                "type_line": "Enchantment",
                "uri": "https://api.scryfall.com/cards/0d55c882-bf32-4d52-8af2-6a59c00bde5c"
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": false,
        "variation": false,
        "set_id": "e7b7618d-1fa1-44a8-9cd7-7fe360626917",
        "set": "tone",
        "set_name": "Phyrexia: All Will Be One Tokens",
        "set_type": "token",
        "set_uri": "https://api.scryfall.com/sets/e7b7618d-1fa1-44a8-9cd7-7fe360626917",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Atone&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/tone?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/919381b0-2d23-4794-b4ff-923c23e18196/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A84a60a2a-82c2-48e1-97ef-da471eb4d80b&unique=prints",
        "collector_number": "6",
        "digital": false,
        "rarity": "common",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Uriah Voth",
        "artist_ids": [
            "14cf4c0c-1a83-4366-ba61-6d0a26ee5a69"
        ],
        "illustration_id": "17b75bf8-6b94-4218-9b20-f64c31ad8320",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": false,
        "story_spotlight": false,
        "prices": {
            "usd": "0.29",
            "usd_foil": null,
            "usd_etched": null,
            "eur": null,
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DPhyrexian%2BBeast",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DPhyrexian%2BBeast",
            "edhrec": "https://edhrec.com/route/?cc=Phyrexian+Beast"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fproduct%2F480316%3Fpage%3D1",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products/Search?referrer=scryfall&searchString=Phyrexian+Beast&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Phyrexian+Beast&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "95c14c4d-6c16-4826-8d93-d89ad04aee09": {
        "object": "card",
        "id": "95c14c4d-6c16-4826-8d93-d89ad04aee09",
        "oracle_id": "7514e401-7aa1-405d-9f7a-312b4e630cc2",
        "multiverse_ids": [
            607175,
            607176
        ],
        "mtgo_id": 110122,
        "arena_id": 84411,
        "tcgplayer_id": 490390,
        "cardmarket_id": 703459,
        "name": "Etali, Primal Conqueror // Etali, Primal Sickness",
        "lang": "en",
        "released_at": "2023-04-21",
        "uri": "https://api.scryfall.com/cards/95c14c4d-6c16-4826-8d93-d89ad04aee09",
        "scryfall_uri": "https://scryfall.com/card/mom/137/etali-primal-conqueror-etali-primal-sickness?utm_source=api",
        "layout": "transform",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T04:29:57Z",
        "cmc": 7,
        "type_line": "Legendary Creature — Elder Dinosaur // Legendary Creature — Phyrexian Elder Dinosaur",
        "color_identity": [
            "G",
            "R"
        ],
        "keywords": [
            "Indestructible",
            "Transform",
            "Trample"
        ],
        "card_faces": [
            {
                "object": "card_face",
                "name": "Etali, Primal Conqueror",
                "mana_cost": "{5}{R}{R}",
                "type_line": "Legendary Creature — Elder Dinosaur",
                "oracle_text": "Trample\nWhen Etali enters, each player exiles cards from the top of their library until they exile a nonland card. You may cast any number of spells from among the nonland cards exiled this way without paying their mana costs.\n{9}{G/P}: Transform Etali. Activate only as a sorcery.",
                "colors": [
                    "R"
                ],
                "power": "7",
                "toughness": "7",
                "artist": "Ryan Pancoast",
                "artist_id": "89cc9475-dda2-4d13-bf88-54b92867a25c",
                "illustration_id": "47b780f9-e4ae-4d5c-92a2-05984328b350",
                "image_uris": {
                    "small": "https://cards.scryfall.io/small/front/9/5/95c14c4d-6c16-4826-8d93-d89ad04aee09.jpg?1783916997",
                    "normal": "https://cards.scryfall.io/normal/front/9/5/95c14c4d-6c16-4826-8d93-d89ad04aee09.jpg?1783916997",
                    "large": "https://cards.scryfall.io/large/front/9/5/95c14c4d-6c16-4826-8d93-d89ad04aee09.jpg?1783916997",
                    "png": "https://cards.scryfall.io/png/front/9/5/95c14c4d-6c16-4826-8d93-d89ad04aee09.png?1783916997",
                    "art_crop": "https://cards.scryfall.io/art_crop/front/9/5/95c14c4d-6c16-4826-8d93-d89ad04aee09.jpg?1783916997",
                    "border_crop": "https://cards.scryfall.io/border_crop/front/9/5/95c14c4d-6c16-4826-8d93-d89ad04aee09.jpg?1783916997",
                    "thumb": "https://cards.scryfall.io/thumb/front/9/5/95c14c4d-6c16-4826-8d93-d89ad04aee09.webp?1783916997",
                    "grid": "https://cards.scryfall.io/grid/front/9/5/95c14c4d-6c16-4826-8d93-d89ad04aee09.webp?1783916997",
                    "display": "https://cards.scryfall.io/display/front/9/5/95c14c4d-6c16-4826-8d93-d89ad04aee09.webp?1783916997",
                    "art": "https://cards.scryfall.io/art/front/9/5/95c14c4d-6c16-4826-8d93-d89ad04aee09.webp?1783916997",
                    "crop": "https://cards.scryfall.io/crop/front/9/5/95c14c4d-6c16-4826-8d93-d89ad04aee09.webp?1783916997",
                    "jpeg": "https://cards.scryfall.io/normal/front/9/5/95c14c4d-6c16-4826-8d93-d89ad04aee09.jpg?1783916997"
                }
            },
            {
                "object": "card_face",
                "name": "Etali, Primal Sickness",
                "mana_cost": "",
                "type_line": "Legendary Creature — Phyrexian Elder Dinosaur",
                "oracle_text": "Trample, indestructible\nWhenever Etali deals combat damage to a player, they get that many poison counters. (A player with ten or more poison counters loses the game.)",
                "colors": [
                    "G",
                    "R"
                ],
                "color_indicator": [
                    "G",
                    "R"
                ],
                "power": "11",
                "toughness": "11",
                "flavor_text": "The contagion spreads and the Multiverse quakes.",
                "artist": "Ryan Pancoast",
                "artist_id": "89cc9475-dda2-4d13-bf88-54b92867a25c",
                "illustration_id": "03b404c9-fc26-4b29-af13-441083006065",
                "image_uris": {
                    "small": "https://cards.scryfall.io/small/back/9/5/95c14c4d-6c16-4826-8d93-d89ad04aee09.jpg?1783916997",
                    "normal": "https://cards.scryfall.io/normal/back/9/5/95c14c4d-6c16-4826-8d93-d89ad04aee09.jpg?1783916997",
                    "large": "https://cards.scryfall.io/large/back/9/5/95c14c4d-6c16-4826-8d93-d89ad04aee09.jpg?1783916997",
                    "png": "https://cards.scryfall.io/png/back/9/5/95c14c4d-6c16-4826-8d93-d89ad04aee09.png?1783916997",
                    "art_crop": "https://cards.scryfall.io/art_crop/back/9/5/95c14c4d-6c16-4826-8d93-d89ad04aee09.jpg?1783916997",
                    "border_crop": "https://cards.scryfall.io/border_crop/back/9/5/95c14c4d-6c16-4826-8d93-d89ad04aee09.jpg?1783916997",
                    "thumb": "https://cards.scryfall.io/thumb/back/9/5/95c14c4d-6c16-4826-8d93-d89ad04aee09.webp?1783916997",
                    "grid": "https://cards.scryfall.io/grid/back/9/5/95c14c4d-6c16-4826-8d93-d89ad04aee09.webp?1783916997",
                    "display": "https://cards.scryfall.io/display/back/9/5/95c14c4d-6c16-4826-8d93-d89ad04aee09.webp?1783916997",
                    "art": "https://cards.scryfall.io/art/back/9/5/95c14c4d-6c16-4826-8d93-d89ad04aee09.webp?1783916997",
                    "crop": "https://cards.scryfall.io/crop/back/9/5/95c14c4d-6c16-4826-8d93-d89ad04aee09.webp?1783916997",
                    "jpeg": "https://cards.scryfall.io/normal/back/9/5/95c14c4d-6c16-4826-8d93-d89ad04aee09.jpg?1783916997"
                }
            }
        ],
        "all_parts": [
            {
                "object": "related_card",
                "id": "8a9cb417-8709-4336-be36-2fb0cea31fe1",
                "component": "combo_piece",
                "name": "Poison Counter",
                "type_line": "Card",
                "uri": "https://api.scryfall.com/cards/8a9cb417-8709-4336-be36-2fb0cea31fe1"
            },
            {
                "object": "related_card",
                "id": "3e97c609-3932-4428-96d4-1c97e61f0abb",
                "component": "combo_piece",
                "name": "Etali, Primal Conqueror // Etali, Primal Sickness",
                "type_line": "Legendary Creature — Elder Dinosaur // Legendary Creature — Phyrexian Elder Dinosaur",
                "uri": "https://api.scryfall.com/cards/3e97c609-3932-4428-96d4-1c97e61f0abb"
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "legal",
            "timeless": "legal",
            "gladiator": "legal",
            "pioneer": "legal",
            "modern": "legal",
            "legacy": "legal",
            "pauper": "not_legal",
            "vintage": "legal",
            "penny": "legal",
            "commander": "legal",
            "oathbreaker": "legal",
            "standardbrawl": "not_legal",
            "brawl": "legal",
            "competitivebrawl": "legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper",
            "mtgo",
            "arena"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": false,
        "variation": false,
        "set_id": "392f7315-dc53-40a3-a2cc-5482dbd498b3",
        "set": "mom",
        "set_name": "March of the Machine",
        "set_type": "expansion",
        "set_uri": "https://api.scryfall.com/sets/392f7315-dc53-40a3-a2cc-5482dbd498b3",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Amom&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/mom?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/95c14c4d-6c16-4826-8d93-d89ad04aee09/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A7514e401-7aa1-405d-9f7a-312b4e630cc2&unique=prints",
        "collector_number": "137",
        "digital": false,
        "rarity": "rare",
        "artist": "Ryan Pancoast",
        "artist_ids": [
            "89cc9475-dda2-4d13-bf88-54b92867a25c"
        ],
        "border_color": "black",
        "frame": "2015",
        "frame_effects": [
            "legendary"
        ],
        "security_stamp": "oval",
        "full_art": false,
        "textless": false,
        "booster": true,
        "story_spotlight": false,
        "edhrec_rank": 821,
        "penny_rank": 2371,
        "preview": {
            "source": "Wizards of the Coast",
            "source_uri": "https://youtu.be/U6jjgTUsTBY?t=77",
            "previewed_at": "2023-03-29"
        },
        "prices": {
            "usd": "28.77",
            "usd_foil": "31.21",
            "usd_etched": null,
            "eur": "22.18",
            "eur_foil": "27.83",
            "tix": "0.02"
        },
        "related_uris": {
            "gatherer": "https://gatherer.wizards.com/Pages/Card/Details.aspx?multiverseid=607175&printed=false",
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DEtali%252C%2BPrimal%2BConqueror%2B%252F%252F%2BEtali%252C%2BPrimal%2BSickness",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DEtali%252C%2BPrimal%2BConqueror%2B%252F%252F%2BEtali%252C%2BPrimal%2BSickness",
            "edhrec": "https://edhrec.com/route/?cc=Etali%2C+Primal+Conqueror"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fproduct%2F490390%3Fpage%3D1",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products?idProduct=703459&referrer=scryfall&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards/110122?affiliate_id=scryfall&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "9d447365-3aca-4996-9098-efcbe6f28f57": {
        "object": "card",
        "id": "9d447365-3aca-4996-9098-efcbe6f28f57",
        "oracle_id": "5db05258-9421-4a4f-8a2d-700c814efead",
        "multiverse_ids": [],
        "tcgplayer_id": 213651,
        "cardmarket_id": 461649,
        "name": "Dinosaur Beast",
        "lang": "en",
        "released_at": "2020-04-24",
        "uri": "https://api.scryfall.com/cards/9d447365-3aca-4996-9098-efcbe6f28f57",
        "scryfall_uri": "https://scryfall.com/card/tiko/11/dinosaur-beast?utm_source=api",
        "layout": "token",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T08:22:23Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/9/d/9d447365-3aca-4996-9098-efcbe6f28f57.jpg?1783930943",
            "normal": "https://cards.scryfall.io/normal/front/9/d/9d447365-3aca-4996-9098-efcbe6f28f57.jpg?1783930943",
            "large": "https://cards.scryfall.io/large/front/9/d/9d447365-3aca-4996-9098-efcbe6f28f57.jpg?1783930943",
            "png": "https://cards.scryfall.io/png/front/9/d/9d447365-3aca-4996-9098-efcbe6f28f57.png?1783930943",
            "art_crop": "https://cards.scryfall.io/art_crop/front/9/d/9d447365-3aca-4996-9098-efcbe6f28f57.jpg?1783930943",
            "border_crop": "https://cards.scryfall.io/border_crop/front/9/d/9d447365-3aca-4996-9098-efcbe6f28f57.jpg?1783930943",
            "thumb": "https://cards.scryfall.io/thumb/front/9/d/9d447365-3aca-4996-9098-efcbe6f28f57.webp?1783930943",
            "grid": "https://cards.scryfall.io/grid/front/9/d/9d447365-3aca-4996-9098-efcbe6f28f57.webp?1783930943",
            "display": "https://cards.scryfall.io/display/front/9/d/9d447365-3aca-4996-9098-efcbe6f28f57.webp?1783930943",
            "art": "https://cards.scryfall.io/art/front/9/d/9d447365-3aca-4996-9098-efcbe6f28f57.webp?1783930943",
            "crop": "https://cards.scryfall.io/crop/front/9/d/9d447365-3aca-4996-9098-efcbe6f28f57.webp?1783930943",
            "jpeg": "https://cards.scryfall.io/normal/front/9/d/9d447365-3aca-4996-9098-efcbe6f28f57.jpg?1783930943"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Token Creature — Dinosaur Beast",
        "oracle_text": "Trample",
        "power": "*",
        "toughness": "*",
        "colors": [
            "G"
        ],
        "color_identity": [
            "G"
        ],
        "keywords": [
            "Trample"
        ],
        "all_parts": [
            {
                "object": "related_card",
                "id": "b806fa87-875c-4ef7-badb-36b5ea121ce0",
                "component": "combo_piece",
                "name": "Quartzwood Crasher",
                "type_line": "Creature — Dinosaur Beast",
                "uri": "https://api.scryfall.com/cards/b806fa87-875c-4ef7-badb-36b5ea121ce0"
            },
            {
                "object": "related_card",
                "id": "9d447365-3aca-4996-9098-efcbe6f28f57",
                "component": "token",
                "name": "Dinosaur Beast",
                "type_line": "Token Creature — Dinosaur Beast",
                "uri": "https://api.scryfall.com/cards/9d447365-3aca-4996-9098-efcbe6f28f57"
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": false,
        "variation": false,
        "set_id": "382e0900-dd85-4f23-9dcf-24c9d2971f1b",
        "set": "tiko",
        "set_name": "Ikoria: Lair of Behemoths Tokens",
        "set_type": "token",
        "set_uri": "https://api.scryfall.com/sets/382e0900-dd85-4f23-9dcf-24c9d2971f1b",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Atiko&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/tiko?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/9d447365-3aca-4996-9098-efcbe6f28f57/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A5db05258-9421-4a4f-8a2d-700c814efead&unique=prints",
        "collector_number": "11",
        "digital": false,
        "rarity": "common",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Svetlin Velinov",
        "artist_ids": [
            "ffd063ae-c097-4f26-b2e6-b1e2137708bc"
        ],
        "illustration_id": "fbb49075-04b3-4fa7-8313-2ea45b0fcb3c",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": false,
        "story_spotlight": false,
        "prices": {
            "usd": "0.56",
            "usd_foil": null,
            "usd_etched": null,
            "eur": "1.28",
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DDinosaur%2BBeast",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DDinosaur%2BBeast",
            "edhrec": "https://edhrec.com/route/?cc=Dinosaur+Beast"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fproduct%2F213651%3Fpage%3D1",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products?idProduct=461649&referrer=scryfall&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Dinosaur+Beast&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "a020dc47-3747-4123-9954-f0e87a858b8c": {
        "object": "card",
        "id": "a020dc47-3747-4123-9954-f0e87a858b8c",
        "oracle_id": "307fef57-1d3f-4904-8fc2-089b4149779e",
        "multiverse_ids": [],
        "cardmarket_id": 366022,
        "name": "Copy // Horror",
        "lang": "en",
        "released_at": "2018-11-02",
        "uri": "https://api.scryfall.com/cards/a020dc47-3747-4123-9954-f0e87a858b8c",
        "scryfall_uri": "https://scryfall.com/card/tgk1/1/copy-horror?utm_source=api",
        "layout": "double_faced_token",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T09:13:30Z",
        "cmc": 0,
        "type_line": "Token // Token Creature — Horror",
        "color_identity": [
            "B",
            "U"
        ],
        "keywords": [
            "Flying"
        ],
        "card_faces": [
            {
                "object": "card_face",
                "name": "Copy",
                "mana_cost": "",
                "type_line": "Token",
                "oracle_text": "",
                "colors": [],
                "watermark": "dimir",
                "artist": "Clint Cearley",
                "artist_id": "03b75350-d5a0-4e3a-b3b4-8d4a5554385b",
                "illustration_id": "d148b80c-e09d-4700-bb35-8d76c1f52ec5",
                "image_uris": {
                    "small": "https://cards.scryfall.io/small/front/a/0/a020dc47-3747-4123-9954-f0e87a858b8c.jpg?1783934010",
                    "normal": "https://cards.scryfall.io/normal/front/a/0/a020dc47-3747-4123-9954-f0e87a858b8c.jpg?1783934010",
                    "large": "https://cards.scryfall.io/large/front/a/0/a020dc47-3747-4123-9954-f0e87a858b8c.jpg?1783934010",
                    "png": "https://cards.scryfall.io/png/front/a/0/a020dc47-3747-4123-9954-f0e87a858b8c.png?1783934010",
                    "art_crop": "https://cards.scryfall.io/art_crop/front/a/0/a020dc47-3747-4123-9954-f0e87a858b8c.jpg?1783934010",
                    "border_crop": "https://cards.scryfall.io/border_crop/front/a/0/a020dc47-3747-4123-9954-f0e87a858b8c.jpg?1783934010",
                    "thumb": "https://cards.scryfall.io/thumb/front/a/0/a020dc47-3747-4123-9954-f0e87a858b8c.webp?1783934010",
                    "grid": "https://cards.scryfall.io/grid/front/a/0/a020dc47-3747-4123-9954-f0e87a858b8c.webp?1783934010",
                    "display": "https://cards.scryfall.io/display/front/a/0/a020dc47-3747-4123-9954-f0e87a858b8c.webp?1783934010",
                    "art": "https://cards.scryfall.io/art/front/a/0/a020dc47-3747-4123-9954-f0e87a858b8c.webp?1783934010",
                    "crop": "https://cards.scryfall.io/crop/front/a/0/a020dc47-3747-4123-9954-f0e87a858b8c.webp?1783934010",
                    "jpeg": "https://cards.scryfall.io/normal/front/a/0/a020dc47-3747-4123-9954-f0e87a858b8c.jpg?1783934010"
                }
            },
            {
                "object": "card_face",
                "name": "Horror",
                "mana_cost": "",
                "type_line": "Token Creature — Horror",
                "oracle_text": "Flying",
                "colors": [
                    "B",
                    "U"
                ],
                "power": "1",
                "toughness": "1",
                "watermark": "dimir",
                "artist": "Adam Paquette",
                "artist_id": "89023dad-e6c0-41e0-83fb-eb2bfbbdc3f2",
                "illustration_id": "68a409c2-7903-4d22-bfc4-787d2411facb",
                "image_uris": {
                    "small": "https://cards.scryfall.io/small/back/a/0/a020dc47-3747-4123-9954-f0e87a858b8c.jpg?1783934010",
                    "normal": "https://cards.scryfall.io/normal/back/a/0/a020dc47-3747-4123-9954-f0e87a858b8c.jpg?1783934010",
                    "large": "https://cards.scryfall.io/large/back/a/0/a020dc47-3747-4123-9954-f0e87a858b8c.jpg?1783934010",
                    "png": "https://cards.scryfall.io/png/back/a/0/a020dc47-3747-4123-9954-f0e87a858b8c.png?1783934010",
                    "art_crop": "https://cards.scryfall.io/art_crop/back/a/0/a020dc47-3747-4123-9954-f0e87a858b8c.jpg?1783934010",
                    "border_crop": "https://cards.scryfall.io/border_crop/back/a/0/a020dc47-3747-4123-9954-f0e87a858b8c.jpg?1783934010",
                    "thumb": "https://cards.scryfall.io/thumb/back/a/0/a020dc47-3747-4123-9954-f0e87a858b8c.webp?1783934010",
                    "grid": "https://cards.scryfall.io/grid/back/a/0/a020dc47-3747-4123-9954-f0e87a858b8c.webp?1783934010",
                    "display": "https://cards.scryfall.io/display/back/a/0/a020dc47-3747-4123-9954-f0e87a858b8c.webp?1783934010",
                    "art": "https://cards.scryfall.io/art/back/a/0/a020dc47-3747-4123-9954-f0e87a858b8c.webp?1783934010",
                    "crop": "https://cards.scryfall.io/crop/back/a/0/a020dc47-3747-4123-9954-f0e87a858b8c.webp?1783934010",
                    "jpeg": "https://cards.scryfall.io/normal/back/a/0/a020dc47-3747-4123-9954-f0e87a858b8c.jpg?1783934010"
                }
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": false,
        "nonfoil": true,
        "finishes": [
            "nonfoil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": false,
        "variation": false,
        "set_id": "9cabda5f-97cd-4eb3-93b9-83d1e9a191cb",
        "set": "tgk1",
        "set_name": "GRN Guild Kit Tokens",
        "set_type": "token",
        "set_uri": "https://api.scryfall.com/sets/9cabda5f-97cd-4eb3-93b9-83d1e9a191cb",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Atgk1&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/tgk1?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/a020dc47-3747-4123-9954-f0e87a858b8c/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A307fef57-1d3f-4904-8fc2-089b4149779e&unique=prints",
        "collector_number": "1",
        "digital": false,
        "rarity": "common",
        "artist": "Clint Cearley & Adam Paquette",
        "artist_ids": [
            "03b75350-d5a0-4e3a-b3b4-8d4a5554385b",
            "89023dad-e6c0-41e0-83fb-eb2bfbbdc3f2"
        ],
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": false,
        "story_spotlight": false,
        "prices": {
            "usd": null,
            "usd_foil": null,
            "usd_etched": null,
            "eur": "0.47",
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DCopy%2B%252F%252F%2BHorror",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DCopy%2B%252F%252F%2BHorror",
            "edhrec": "https://edhrec.com/route/?cc=Copy+%2F%2F+Horror"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fmagic%2Fproduct%3FproductLineName%3Dmagic%26q%3DCopy%2B%252F%252F%2BHorror%26view%3Dgrid",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products?idProduct=366022&referrer=scryfall&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Copy+%2F%2F+Horror&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "a505ba37-b131-48d2-a2d7-a340763343f8": {
        "object": "card",
        "id": "a505ba37-b131-48d2-a2d7-a340763343f8",
        "oracle_id": "571ccaf0-d2a0-46d3-af4b-14245a9a79ff",
        "multiverse_ids": [],
        "tcgplayer_id": 650158,
        "name": "______",
        "lang": "en",
        "released_at": "2025-02-21",
        "uri": "https://api.scryfall.com/cards/a505ba37-b131-48d2-a2d7-a340763343f8",
        "scryfall_uri": "https://scryfall.com/card/unk/20250244/______?utm_source=api",
        "layout": "normal",
        "highres_image": false,
        "image_status": "lowres",
        "image_updated_at": "2026-07-13T01:52:12Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/a/5/a505ba37-b131-48d2-a2d7-a340763343f8.jpg?1783907532",
            "normal": "https://cards.scryfall.io/normal/front/a/5/a505ba37-b131-48d2-a2d7-a340763343f8.jpg?1783907532",
            "large": "https://cards.scryfall.io/large/front/a/5/a505ba37-b131-48d2-a2d7-a340763343f8.jpg?1783907532",
            "png": "https://cards.scryfall.io/png/front/a/5/a505ba37-b131-48d2-a2d7-a340763343f8.png?1783907532",
            "art_crop": "https://cards.scryfall.io/art_crop/front/a/5/a505ba37-b131-48d2-a2d7-a340763343f8.jpg?1783907532",
            "border_crop": "https://cards.scryfall.io/border_crop/front/a/5/a505ba37-b131-48d2-a2d7-a340763343f8.jpg?1783907532",
            "thumb": "https://cards.scryfall.io/thumb/front/a/5/a505ba37-b131-48d2-a2d7-a340763343f8.webp?1783907532",
            "grid": "https://cards.scryfall.io/grid/front/a/5/a505ba37-b131-48d2-a2d7-a340763343f8.webp?1783907532",
            "display": "https://cards.scryfall.io/display/front/a/5/a505ba37-b131-48d2-a2d7-a340763343f8.webp?1783907532",
            "art": "https://cards.scryfall.io/art/front/a/5/a505ba37-b131-48d2-a2d7-a340763343f8.webp?1783907532",
            "crop": "https://cards.scryfall.io/crop/front/a/5/a505ba37-b131-48d2-a2d7-a340763343f8.webp?1783907532",
            "jpeg": "https://cards.scryfall.io/normal/front/a/5/a505ba37-b131-48d2-a2d7-a340763343f8.jpg?1783907532"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Land",
        "oracle_text": "When you play this land for the first time, its name forever becomes a creature type and a noncreature card type of your choice belonging to your first name. (For example, Gavin's Dragon and Sorceries. Make sure to fill in the name so everyone knows where they're shopping.)\n{T}: Add {C}.\n{T}: Add one mana of any color. Spend this mana only to cast spells of the chosen types or spells whose names begin with the first letter of your name.",
        "colors": [],
        "color_identity": [],
        "keywords": [],
        "produced_mana": [
            "B",
            "C",
            "G",
            "R",
            "U",
            "W"
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": false,
        "nonfoil": true,
        "finishes": [
            "nonfoil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": false,
        "variation": false,
        "set_id": "d2703c4f-66b6-438d-9368-ebb55aa12e78",
        "set": "unk",
        "set_name": "Unknown Event",
        "set_type": "funny",
        "set_uri": "https://api.scryfall.com/sets/d2703c4f-66b6-438d-9368-ebb55aa12e78",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Aunk&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/unk?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/a505ba37-b131-48d2-a2d7-a340763343f8/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A571ccaf0-d2a0-46d3-af4b-14245a9a79ff&unique=prints",
        "collector_number": "20250244",
        "digital": false,
        "rarity": "rare",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": false,
        "story_spotlight": false,
        "promo_types": [
            "playtest"
        ],
        "prices": {
            "usd": null,
            "usd_foil": null,
            "usd_etched": null,
            "eur": null,
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3D______",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3D______",
            "edhrec": "https://edhrec.com/route/?cc=______"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fproduct%2F650158%3Fpage%3D1",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products/Search?referrer=scryfall&searchString=______&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=______&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "a5dd2627-3118-4643-83e2-4637f8821ab4": {
        "object": "card",
        "id": "a5dd2627-3118-4643-83e2-4637f8821ab4",
        "oracle_id": "48e9147e-59f7-4693-83d7-7f514be871bc",
        "multiverse_ids": [],
        "tcgplayer_id": 560668,
        "cardmarket_id": 789327,
        "name": "Marit Lage",
        "flavor_name": "The Black Beast of Aaargh",
        "lang": "en",
        "released_at": "2024-07-29",
        "uri": "https://api.scryfall.com/cards/a5dd2627-3118-4643-83e2-4637f8821ab4",
        "scryfall_uri": "https://scryfall.com/card/sld/1681/marit-lage?utm_source=api",
        "layout": "token",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T02:47:48Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/a/5/a5dd2627-3118-4643-83e2-4637f8821ab4.jpg?1783910868",
            "normal": "https://cards.scryfall.io/normal/front/a/5/a5dd2627-3118-4643-83e2-4637f8821ab4.jpg?1783910868",
            "large": "https://cards.scryfall.io/large/front/a/5/a5dd2627-3118-4643-83e2-4637f8821ab4.jpg?1783910868",
            "png": "https://cards.scryfall.io/png/front/a/5/a5dd2627-3118-4643-83e2-4637f8821ab4.png?1783910868",
            "art_crop": "https://cards.scryfall.io/art_crop/front/a/5/a5dd2627-3118-4643-83e2-4637f8821ab4.jpg?1783910868",
            "border_crop": "https://cards.scryfall.io/border_crop/front/a/5/a5dd2627-3118-4643-83e2-4637f8821ab4.jpg?1783910868",
            "thumb": "https://cards.scryfall.io/thumb/front/a/5/a5dd2627-3118-4643-83e2-4637f8821ab4.webp?1783910868",
            "grid": "https://cards.scryfall.io/grid/front/a/5/a5dd2627-3118-4643-83e2-4637f8821ab4.webp?1783910868",
            "display": "https://cards.scryfall.io/display/front/a/5/a5dd2627-3118-4643-83e2-4637f8821ab4.webp?1783910868",
            "art": "https://cards.scryfall.io/art/front/a/5/a5dd2627-3118-4643-83e2-4637f8821ab4.webp?1783910868",
            "crop": "https://cards.scryfall.io/crop/front/a/5/a5dd2627-3118-4643-83e2-4637f8821ab4.webp?1783910868",
            "jpeg": "https://cards.scryfall.io/normal/front/a/5/a5dd2627-3118-4643-83e2-4637f8821ab4.jpg?1783910868"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Token Legendary Creature — Avatar",
        "oracle_text": "Flying, indestructible",
        "power": "20",
        "toughness": "20",
        "colors": [
            "B"
        ],
        "color_identity": [
            "B"
        ],
        "keywords": [
            "Flying",
            "Indestructible"
        ],
        "all_parts": [
            {
                "object": "related_card",
                "id": "a5dd2627-3118-4643-83e2-4637f8821ab4",
                "component": "token",
                "name": "Marit Lage",
                "type_line": "Token Legendary Creature — Avatar",
                "uri": "https://api.scryfall.com/cards/a5dd2627-3118-4643-83e2-4637f8821ab4"
            },
            {
                "object": "related_card",
                "id": "a8538685-e36b-43ee-b756-7a89bc24f330",
                "component": "combo_piece",
                "name": "Marit Lage's Slumber",
                "type_line": "Legendary Snow Enchantment",
                "uri": "https://api.scryfall.com/cards/a8538685-e36b-43ee-b756-7a89bc24f330"
            },
            {
                "object": "related_card",
                "id": "ea979ce3-5ac3-4ca1-a28c-aa6071c32616",
                "component": "combo_piece",
                "name": "Dark Depths",
                "type_line": "Legendary Snow Land",
                "uri": "https://api.scryfall.com/cards/ea979ce3-5ac3-4ca1-a28c-aa6071c32616"
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": true,
        "variation": false,
        "set_id": "4d92a8a7-ccb0-437d-abdc-9d70fc5ed672",
        "set": "sld",
        "set_name": "Secret Lair Drop",
        "set_type": "box",
        "set_uri": "https://api.scryfall.com/sets/4d92a8a7-ccb0-437d-abdc-9d70fc5ed672",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Asld&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/sld?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/a5dd2627-3118-4643-83e2-4637f8821ab4/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A48e9147e-59f7-4693-83d7-7f514be871bc&unique=prints",
        "collector_number": "1681",
        "digital": false,
        "rarity": "common",
        "flavor_text": "\"Run away! Run away!\"",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Simon Dominic",
        "artist_ids": [
            "b0e80135-db5a-4b88-a0bc-815a0e94faa1"
        ],
        "illustration_id": "882ee6db-a3b6-4f6c-8c26-18ec5766a675",
        "border_color": "black",
        "frame": "2015",
        "frame_effects": [
            "legendary"
        ],
        "security_stamp": "triangle",
        "full_art": false,
        "textless": false,
        "booster": false,
        "story_spotlight": false,
        "promo_types": [
            "universesbeyond"
        ],
        "preview": {
            "source": "IGN",
            "source_uri": "https://www.ign.com/articles/magic-the-gathering-monty-python-and-the-holy-grail-secret-lair-spoilers",
            "previewed_at": "2024-07-23"
        },
        "prices": {
            "usd": "9.85",
            "usd_foil": "10.76",
            "usd_etched": null,
            "eur": "6.90",
            "eur_foil": "7.47",
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DMarit%2BLage",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DMarit%2BLage",
            "edhrec": "https://edhrec.com/route/?cc=Marit+Lage"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fproduct%2F560668%3Fpage%3D1",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products?idProduct=789327&referrer=scryfall&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Marit+Lage&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "a7382e4b-43dc-4b35-8a9e-ab886ea0a981": {
        "object": "card",
        "id": "a7382e4b-43dc-4b35-8a9e-ab886ea0a981",
        "oracle_id": "caf35bcc-02af-4cef-a1ae-2d4d235e4a79",
        "multiverse_ids": [],
        "tcgplayer_id": 78597,
        "cardmarket_id": 19963,
        "name": "Beast",
        "lang": "en",
        "released_at": "2008-10-03",
        "uri": "https://api.scryfall.com/cards/a7382e4b-43dc-4b35-8a9e-ab886ea0a981",
        "scryfall_uri": "https://scryfall.com/card/tala/10/beast?utm_source=api",
        "layout": "token",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T11:35:24Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/a/7/a7382e4b-43dc-4b35-8a9e-ab886ea0a981.jpg?1783942524",
            "normal": "https://cards.scryfall.io/normal/front/a/7/a7382e4b-43dc-4b35-8a9e-ab886ea0a981.jpg?1783942524",
            "large": "https://cards.scryfall.io/large/front/a/7/a7382e4b-43dc-4b35-8a9e-ab886ea0a981.jpg?1783942524",
            "png": "https://cards.scryfall.io/png/front/a/7/a7382e4b-43dc-4b35-8a9e-ab886ea0a981.png?1783942524",
            "art_crop": "https://cards.scryfall.io/art_crop/front/a/7/a7382e4b-43dc-4b35-8a9e-ab886ea0a981.jpg?1783942524",
            "border_crop": "https://cards.scryfall.io/border_crop/front/a/7/a7382e4b-43dc-4b35-8a9e-ab886ea0a981.jpg?1783942524",
            "thumb": "https://cards.scryfall.io/thumb/front/a/7/a7382e4b-43dc-4b35-8a9e-ab886ea0a981.webp?1783942524",
            "grid": "https://cards.scryfall.io/grid/front/a/7/a7382e4b-43dc-4b35-8a9e-ab886ea0a981.webp?1783942524",
            "display": "https://cards.scryfall.io/display/front/a/7/a7382e4b-43dc-4b35-8a9e-ab886ea0a981.webp?1783942524",
            "art": "https://cards.scryfall.io/art/front/a/7/a7382e4b-43dc-4b35-8a9e-ab886ea0a981.webp?1783942524",
            "crop": "https://cards.scryfall.io/crop/front/a/7/a7382e4b-43dc-4b35-8a9e-ab886ea0a981.webp?1783942524",
            "jpeg": "https://cards.scryfall.io/normal/front/a/7/a7382e4b-43dc-4b35-8a9e-ab886ea0a981.jpg?1783942524"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Token Creature — Beast",
        "oracle_text": "",
        "power": "8",
        "toughness": "8",
        "colors": [
            "G",
            "R",
            "W"
        ],
        "color_identity": [
            "G",
            "R",
            "W"
        ],
        "keywords": [],
        "all_parts": [
            {
                "object": "related_card",
                "id": "e2539ff7-2b7d-47e3-bd77-3138a6c42d2b",
                "component": "combo_piece",
                "name": "Godsire",
                "type_line": "Creature — Beast",
                "uri": "https://api.scryfall.com/cards/e2539ff7-2b7d-47e3-bd77-3138a6c42d2b"
            },
            {
                "object": "related_card",
                "id": "a7382e4b-43dc-4b35-8a9e-ab886ea0a981",
                "component": "token",
                "name": "Beast",
                "type_line": "Token Creature — Beast",
                "uri": "https://api.scryfall.com/cards/a7382e4b-43dc-4b35-8a9e-ab886ea0a981"
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": false,
        "nonfoil": true,
        "finishes": [
            "nonfoil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": false,
        "variation": false,
        "set_id": "835956e2-d0ea-4219-b77e-b439208d0655",
        "set": "tala",
        "set_name": "Shards of Alara Tokens",
        "set_type": "token",
        "set_uri": "https://api.scryfall.com/sets/835956e2-d0ea-4219-b77e-b439208d0655",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Atala&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/tala?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/a7382e4b-43dc-4b35-8a9e-ab886ea0a981/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3Acaf35bcc-02af-4cef-a1ae-2d4d235e4a79&unique=prints",
        "collector_number": "10",
        "digital": false,
        "rarity": "common",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Paolo Parente",
        "artist_ids": [
            "d48dd097-720d-476a-8722-6a02854ae28b"
        ],
        "illustration_id": "949d8590-243a-42d9-be42-8893ad5d0f0d",
        "border_color": "black",
        "frame": "2003",
        "full_art": true,
        "textless": false,
        "booster": true,
        "story_spotlight": false,
        "promo_types": [
            "setpromo"
        ],
        "prices": {
            "usd": "10.08",
            "usd_foil": null,
            "usd_etched": null,
            "eur": "3.81",
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DBeast",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DBeast",
            "edhrec": "https://edhrec.com/route/?cc=Beast"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fproduct%2F78597%3Fpage%3D1",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products?idProduct=19963&referrer=scryfall&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Beast&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "b539bdb6-5403-4e08-8e1f-578f06b96d3e": {
        "object": "card",
        "id": "b539bdb6-5403-4e08-8e1f-578f06b96d3e",
        "oracle_id": "b34bb2dc-c1af-4d77-b0b3-a0fb342a5fc6",
        "multiverse_ids": [
            387618
        ],
        "name": "Forest",
        "printed_name": "Forêt",
        "lang": "fr",
        "released_at": "2014-09-26",
        "uri": "https://api.scryfall.com/cards/b539bdb6-5403-4e08-8e1f-578f06b96d3e",
        "scryfall_uri": "https://scryfall.com/card/ktk/266/fr/for%C3%AAt-(forest)?utm_source=api",
        "layout": "normal",
        "highres_image": false,
        "image_status": "lowres",
        "image_updated_at": "2026-07-02T04:36:00Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/b/5/b539bdb6-5403-4e08-8e1f-578f06b96d3e.jpg?1782966960",
            "normal": "https://cards.scryfall.io/normal/front/b/5/b539bdb6-5403-4e08-8e1f-578f06b96d3e.jpg?1782966960",
            "large": "https://cards.scryfall.io/large/front/b/5/b539bdb6-5403-4e08-8e1f-578f06b96d3e.jpg?1782966960",
            "png": "https://cards.scryfall.io/png/front/b/5/b539bdb6-5403-4e08-8e1f-578f06b96d3e.png?1782966960",
            "art_crop": "https://cards.scryfall.io/art_crop/front/b/5/b539bdb6-5403-4e08-8e1f-578f06b96d3e.jpg?1782966960",
            "border_crop": "https://cards.scryfall.io/border_crop/front/b/5/b539bdb6-5403-4e08-8e1f-578f06b96d3e.jpg?1782966960",
            "thumb": "https://cards.scryfall.io/thumb/front/b/5/b539bdb6-5403-4e08-8e1f-578f06b96d3e.webp?1782966960",
            "grid": "https://cards.scryfall.io/grid/front/b/5/b539bdb6-5403-4e08-8e1f-578f06b96d3e.webp?1782966960",
            "display": "https://cards.scryfall.io/display/front/b/5/b539bdb6-5403-4e08-8e1f-578f06b96d3e.webp?1782966960",
            "art": "https://cards.scryfall.io/art/front/b/5/b539bdb6-5403-4e08-8e1f-578f06b96d3e.webp?1782966960",
            "crop": "https://cards.scryfall.io/crop/front/b/5/b539bdb6-5403-4e08-8e1f-578f06b96d3e.webp?1782966960",
            "jpeg": "https://cards.scryfall.io/normal/front/b/5/b539bdb6-5403-4e08-8e1f-578f06b96d3e.jpg?1782966960"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Basic Land — Forest",
        "printed_type_line": "Terrain de base : forêt",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "color_identity": [
            "G"
        ],
        "keywords": [],
        "produced_mana": [
            "G"
        ],
        "legalities": {
            "standard": "legal",
            "future": "legal",
            "historic": "legal",
            "timeless": "legal",
            "gladiator": "legal",
            "pioneer": "legal",
            "modern": "legal",
            "legacy": "legal",
            "pauper": "legal",
            "vintage": "legal",
            "penny": "legal",
            "commander": "legal",
            "oathbreaker": "legal",
            "standardbrawl": "legal",
            "brawl": "legal",
            "competitivebrawl": "legal",
            "alchemy": "legal",
            "paupercommander": "legal",
            "duel": "legal",
            "oldschool": "not_legal",
            "premodern": "legal",
            "predh": "legal",
            "tlr": "legal"
        },
        "games": [
            "paper",
            "mtgo"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": true,
        "variation": false,
        "set_id": "6c7a715c-ded9-449e-89b0-c665773e9c3c",
        "set": "ktk",
        "set_name": "Khans of Tarkir",
        "set_type": "expansion",
        "set_uri": "https://api.scryfall.com/sets/6c7a715c-ded9-449e-89b0-c665773e9c3c",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Aktk&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/ktk?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/b539bdb6-5403-4e08-8e1f-578f06b96d3e/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3Ab34bb2dc-c1af-4d77-b0b3-a0fb342a5fc6&unique=prints",
        "collector_number": "266",
        "digital": false,
        "rarity": "common",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Sam Burley",
        "artist_ids": [
            "f89f4b78-cefb-41f7-b7cb-4f4d28de0c4f"
        ],
        "illustration_id": "14209661-14c7-4ba0-97d8-bd595df3b9b5",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": true,
        "story_spotlight": false,
        "prices": {
            "usd": null,
            "usd_foil": null,
            "usd_etched": null,
            "eur": null,
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "gatherer": "https://gatherer.wizards.com/Pages/Card/Details.aspx?multiverseid=387618&printed=true",
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DForest",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DForest",
            "edhrec": "https://edhrec.com/route/?cc=Forest"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fmagic%2Fproduct%3FproductLineName%3Dmagic%26q%3DForest%26view%3Dgrid",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products/Search?referrer=scryfall&searchString=Forest&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Forest&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "b56fd392-17c2-43d5-a92d-3f91beb8adfb": {
        "object": "card",
        "id": "b56fd392-17c2-43d5-a92d-3f91beb8adfb",
        "oracle_id": "3c27a325-4490-44e6-aa9a-b591697486c8",
        "multiverse_ids": [],
        "name": "Beast",
        "lang": "en",
        "released_at": "2024-06-14",
        "uri": "https://api.scryfall.com/cards/b56fd392-17c2-43d5-a92d-3f91beb8adfb",
        "scryfall_uri": "https://scryfall.com/card/tm3c/10/beast?utm_source=api",
        "layout": "token",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T02:52:06Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/b/5/b56fd392-17c2-43d5-a92d-3f91beb8adfb.jpg?1783911126",
            "normal": "https://cards.scryfall.io/normal/front/b/5/b56fd392-17c2-43d5-a92d-3f91beb8adfb.jpg?1783911126",
            "large": "https://cards.scryfall.io/large/front/b/5/b56fd392-17c2-43d5-a92d-3f91beb8adfb.jpg?1783911126",
            "png": "https://cards.scryfall.io/png/front/b/5/b56fd392-17c2-43d5-a92d-3f91beb8adfb.png?1783911126",
            "art_crop": "https://cards.scryfall.io/art_crop/front/b/5/b56fd392-17c2-43d5-a92d-3f91beb8adfb.jpg?1783911126",
            "border_crop": "https://cards.scryfall.io/border_crop/front/b/5/b56fd392-17c2-43d5-a92d-3f91beb8adfb.jpg?1783911126",
            "thumb": "https://cards.scryfall.io/thumb/front/b/5/b56fd392-17c2-43d5-a92d-3f91beb8adfb.webp?1783911126",
            "grid": "https://cards.scryfall.io/grid/front/b/5/b56fd392-17c2-43d5-a92d-3f91beb8adfb.webp?1783911126",
            "display": "https://cards.scryfall.io/display/front/b/5/b56fd392-17c2-43d5-a92d-3f91beb8adfb.webp?1783911126",
            "art": "https://cards.scryfall.io/art/front/b/5/b56fd392-17c2-43d5-a92d-3f91beb8adfb.webp?1783911126",
            "crop": "https://cards.scryfall.io/crop/front/b/5/b56fd392-17c2-43d5-a92d-3f91beb8adfb.webp?1783911126",
            "jpeg": "https://cards.scryfall.io/normal/front/b/5/b56fd392-17c2-43d5-a92d-3f91beb8adfb.jpg?1783911126"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Token Creature — Beast",
        "oracle_text": "Deathtouch",
        "power": "3",
        "toughness": "3",
        "colors": [
            "B"
        ],
        "color_identity": [
            "B"
        ],
        "keywords": [
            "Deathtouch"
        ],
        "all_parts": [
            {
                "object": "related_card",
                "id": "b56fd392-17c2-43d5-a92d-3f91beb8adfb",
                "component": "token",
                "name": "Beast",
                "type_line": "Token Creature — Beast",
                "uri": "https://api.scryfall.com/cards/b56fd392-17c2-43d5-a92d-3f91beb8adfb"
            },
            {
                "object": "related_card",
                "id": "07dd9bfc-b6d2-493d-b825-941556018dbd",
                "component": "combo_piece",
                "name": "Garruk, Apex Predator",
                "type_line": "Legendary Planeswalker — Garruk",
                "uri": "https://api.scryfall.com/cards/07dd9bfc-b6d2-493d-b825-941556018dbd"
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": true,
        "variation": false,
        "set_id": "e912a6f3-790f-4950-bacf-4693f517b469",
        "set": "tm3c",
        "set_name": "Modern Horizons 3 Commander Tokens",
        "set_type": "token",
        "set_uri": "https://api.scryfall.com/sets/e912a6f3-790f-4950-bacf-4693f517b469",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Atm3c&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/tm3c?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/b56fd392-17c2-43d5-a92d-3f91beb8adfb/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A3c27a325-4490-44e6-aa9a-b591697486c8&unique=prints",
        "collector_number": "10",
        "digital": false,
        "rarity": "common",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Dave Kendall",
        "artist_ids": [
            "8a5540a8-18c9-4fa9-802c-59d6866114d5"
        ],
        "illustration_id": "b05973d9-da42-4d1d-bbce-f89835836063",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": false,
        "story_spotlight": false,
        "prices": {
            "usd": null,
            "usd_foil": null,
            "usd_etched": null,
            "eur": null,
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DBeast",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DBeast",
            "edhrec": "https://edhrec.com/route/?cc=Beast"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fmagic%2Fproduct%3FproductLineName%3Dmagic%26q%3DBeast%26view%3Dgrid",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products/Search?referrer=scryfall&searchString=Beast&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Beast&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "ca6ce21f-2a29-480e-91f9-b089232863ff": {
        "object": "card",
        "id": "ca6ce21f-2a29-480e-91f9-b089232863ff",
        "oracle_id": "ed1eaac2-79f7-4d4f-a0c5-f87a4cf6042c",
        "multiverse_ids": [],
        "tcgplayer_id": 79187,
        "name": "Bird",
        "lang": "en",
        "released_at": "2014-02-07",
        "uri": "https://api.scryfall.com/cards/ca6ce21f-2a29-480e-91f9-b089232863ff",
        "scryfall_uri": "https://scryfall.com/card/tbng/4/bird?utm_source=api",
        "layout": "token",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T10:45:16Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/c/a/ca6ce21f-2a29-480e-91f9-b089232863ff.jpg?1783939516",
            "normal": "https://cards.scryfall.io/normal/front/c/a/ca6ce21f-2a29-480e-91f9-b089232863ff.jpg?1783939516",
            "large": "https://cards.scryfall.io/large/front/c/a/ca6ce21f-2a29-480e-91f9-b089232863ff.jpg?1783939516",
            "png": "https://cards.scryfall.io/png/front/c/a/ca6ce21f-2a29-480e-91f9-b089232863ff.png?1783939516",
            "art_crop": "https://cards.scryfall.io/art_crop/front/c/a/ca6ce21f-2a29-480e-91f9-b089232863ff.jpg?1783939516",
            "border_crop": "https://cards.scryfall.io/border_crop/front/c/a/ca6ce21f-2a29-480e-91f9-b089232863ff.jpg?1783939516",
            "thumb": "https://cards.scryfall.io/thumb/front/c/a/ca6ce21f-2a29-480e-91f9-b089232863ff.webp?1783939516",
            "grid": "https://cards.scryfall.io/grid/front/c/a/ca6ce21f-2a29-480e-91f9-b089232863ff.webp?1783939516",
            "display": "https://cards.scryfall.io/display/front/c/a/ca6ce21f-2a29-480e-91f9-b089232863ff.webp?1783939516",
            "art": "https://cards.scryfall.io/art/front/c/a/ca6ce21f-2a29-480e-91f9-b089232863ff.webp?1783939516",
            "crop": "https://cards.scryfall.io/crop/front/c/a/ca6ce21f-2a29-480e-91f9-b089232863ff.webp?1783939516",
            "jpeg": "https://cards.scryfall.io/normal/front/c/a/ca6ce21f-2a29-480e-91f9-b089232863ff.jpg?1783939516"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Token Enchantment Creature — Bird",
        "oracle_text": "Flying",
        "power": "2",
        "toughness": "2",
        "colors": [
            "U"
        ],
        "color_identity": [
            "U"
        ],
        "keywords": [
            "Flying"
        ],
        "all_parts": [
            {
                "object": "related_card",
                "id": "06c8b3b9-f0fb-4cc1-8916-82ee2c74f089",
                "component": "combo_piece",
                "name": "Aerie Worshippers",
                "type_line": "Creature — Human Cleric",
                "uri": "https://api.scryfall.com/cards/06c8b3b9-f0fb-4cc1-8916-82ee2c74f089"
            },
            {
                "object": "related_card",
                "id": "c3b5b278-b883-4703-9bfa-bab5a6da4660",
                "component": "combo_piece",
                "name": "Rise of Eagles",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/c3b5b278-b883-4703-9bfa-bab5a6da4660"
            },
            {
                "object": "related_card",
                "id": "ca6ce21f-2a29-480e-91f9-b089232863ff",
                "component": "token",
                "name": "Bird",
                "type_line": "Token Enchantment Creature — Bird",
                "uri": "https://api.scryfall.com/cards/ca6ce21f-2a29-480e-91f9-b089232863ff"
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": false,
        "nonfoil": true,
        "finishes": [
            "nonfoil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": false,
        "variation": false,
        "set_id": "81dd6941-9598-43ab-abd7-fd5f2b71b171",
        "set": "tbng",
        "set_name": "Born of the Gods Tokens",
        "set_type": "token",
        "set_uri": "https://api.scryfall.com/sets/81dd6941-9598-43ab-abd7-fd5f2b71b171",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Atbng&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/tbng?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/ca6ce21f-2a29-480e-91f9-b089232863ff/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3Aed1eaac2-79f7-4d4f-a0c5-f87a4cf6042c&unique=prints",
        "collector_number": "4",
        "digital": false,
        "rarity": "common",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Mike Sass",
        "artist_ids": [
            "155bc2cb-038d-4b1f-9990-6178db1d1a21"
        ],
        "illustration_id": "08e4db89-fea9-41b6-b367-3c5fbc9653b5",
        "border_color": "black",
        "frame": "2003",
        "frame_effects": [
            "enchantment"
        ],
        "full_art": false,
        "textless": false,
        "booster": true,
        "story_spotlight": false,
        "promo_types": [
            "setpromo"
        ],
        "prices": {
            "usd": "0.21",
            "usd_foil": null,
            "usd_etched": null,
            "eur": null,
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DBird",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DBird",
            "edhrec": "https://edhrec.com/route/?cc=Bird"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fproduct%2F79187%3Fpage%3D1",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products/Search?referrer=scryfall&searchString=Bird&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Bird&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "cf5c185c-d1af-46a8-92bd-0f39cdf943eb": {
        "object": "card",
        "id": "cf5c185c-d1af-46a8-92bd-0f39cdf943eb",
        "oracle_id": "b34bb2dc-c1af-4d77-b0b3-a0fb342a5fc6",
        "multiverse_ids": [],
        "resource_id": "67B322B4822560EE90966DF679BE3B4FCAD8EB36CB19C2C9F59D3C5BFCC59086",
        "name": "Forest",
        "printed_name": "Forêt",
        "lang": "fr",
        "released_at": "2026-11-13",
        "uri": "https://api.scryfall.com/cards/cf5c185c-d1af-46a8-92bd-0f39cdf943eb",
        "scryfall_uri": "https://scryfall.com/card/trk/311/fr/for%C3%AAt-(forest)?utm_source=api",
        "layout": "normal",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-11-09T22:25:12Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/c/f/cf5c185c-d1af-46a8-92bd-0f39cdf943eb.jpg?1794263112",
            "normal": "https://cards.scryfall.io/normal/front/c/f/cf5c185c-d1af-46a8-92bd-0f39cdf943eb.jpg?1794263112",
            "large": "https://cards.scryfall.io/large/front/c/f/cf5c185c-d1af-46a8-92bd-0f39cdf943eb.jpg?1794263112",
            "png": "https://cards.scryfall.io/png/front/c/f/cf5c185c-d1af-46a8-92bd-0f39cdf943eb.png?1794263112",
            "art_crop": "https://cards.scryfall.io/art_crop/front/c/f/cf5c185c-d1af-46a8-92bd-0f39cdf943eb.jpg?1794263112",
            "border_crop": "https://cards.scryfall.io/border_crop/front/c/f/cf5c185c-d1af-46a8-92bd-0f39cdf943eb.jpg?1794263112",
            "thumb": "https://cards.scryfall.io/thumb/front/c/f/cf5c185c-d1af-46a8-92bd-0f39cdf943eb.webp?1794263112",
            "grid": "https://cards.scryfall.io/grid/front/c/f/cf5c185c-d1af-46a8-92bd-0f39cdf943eb.webp?1794263112",
            "display": "https://cards.scryfall.io/display/front/c/f/cf5c185c-d1af-46a8-92bd-0f39cdf943eb.webp?1794263112",
            "art": "https://cards.scryfall.io/art/front/c/f/cf5c185c-d1af-46a8-92bd-0f39cdf943eb.webp?1794263112",
            "crop": "https://cards.scryfall.io/crop/front/c/f/cf5c185c-d1af-46a8-92bd-0f39cdf943eb.webp?1794263112",
            "jpeg": "https://cards.scryfall.io/normal/front/c/f/cf5c185c-d1af-46a8-92bd-0f39cdf943eb.jpg?1794263112"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Basic Land — Forest",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "color_identity": [
            "G"
        ],
        "keywords": [],
        "produced_mana": [
            "G"
        ],
        "legalities": {
            "standard": "legal",
            "future": "legal",
            "historic": "legal",
            "timeless": "legal",
            "gladiator": "legal",
            "pioneer": "legal",
            "modern": "legal",
            "legacy": "legal",
            "pauper": "legal",
            "vintage": "legal",
            "penny": "legal",
            "commander": "legal",
            "oathbreaker": "legal",
            "standardbrawl": "legal",
            "brawl": "legal",
            "competitivebrawl": "legal",
            "alchemy": "legal",
            "paupercommander": "legal",
            "duel": "legal",
            "oldschool": "not_legal",
            "premodern": "legal",
            "predh": "legal",
            "tlr": "legal"
        },
        "games": [
            "paper",
            "mtgo",
            "arena"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": true,
        "variation": false,
        "set_id": "b47039dc-da5a-448c-8feb-e77d458108a6",
        "set": "trk",
        "set_name": "Star Trek",
        "set_type": "expansion",
        "set_uri": "https://api.scryfall.com/sets/b47039dc-da5a-448c-8feb-e77d458108a6",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Atrk&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/trk?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/cf5c185c-d1af-46a8-92bd-0f39cdf943eb/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3Ab34bb2dc-c1af-4d77-b0b3-a0fb342a5fc6&unique=prints",
        "collector_number": "311",
        "digital": false,
        "rarity": "common",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Bengt Hampus Viklander",
        "artist_ids": [
            "2f5a986d-e97f-4dda-8e2c-0a8c2858bd1b"
        ],
        "illustration_id": "1997f84f-2af1-46fe-8851-72c0109024c2",
        "border_color": "black",
        "frame": "2015",
        "full_art": true,
        "textless": false,
        "booster": false,
        "story_spotlight": false,
        "promo_types": [
            "universesbeyond"
        ],
        "prices": {
            "usd": null,
            "usd_foil": null,
            "usd_etched": null,
            "eur": null,
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DForest",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DForest",
            "edhrec": "https://edhrec.com/route/?cc=Forest"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fmagic%2Fproduct%3FproductLineName%3Dmagic%26q%3DForest%26view%3Dgrid",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products/Search?referrer=scryfall&searchString=Forest&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Forest&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "d5549cce-eea6-4392-af06-95d98451906c": {
        "object": "card",
        "id": "d5549cce-eea6-4392-af06-95d98451906c",
        "oracle_id": "88c78601-87f0-45e7-b2e0-e7ffcfb1cb70",
        "multiverse_ids": [],
        "name": "Copy",
        "lang": "en",
        "released_at": "2026-11-13",
        "uri": "https://api.scryfall.com/cards/d5549cce-eea6-4392-af06-95d98451906c",
        "scryfall_uri": "https://scryfall.com/card/ttrc/1/copy?utm_source=api",
        "layout": "token",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-10-30T11:27:50Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/d/5/d5549cce-eea6-4392-af06-95d98451906c.jpg?1793359670",
            "normal": "https://cards.scryfall.io/normal/front/d/5/d5549cce-eea6-4392-af06-95d98451906c.jpg?1793359670",
            "large": "https://cards.scryfall.io/large/front/d/5/d5549cce-eea6-4392-af06-95d98451906c.jpg?1793359670",
            "png": "https://cards.scryfall.io/png/front/d/5/d5549cce-eea6-4392-af06-95d98451906c.png?1793359670",
            "art_crop": "https://cards.scryfall.io/art_crop/front/d/5/d5549cce-eea6-4392-af06-95d98451906c.jpg?1793359670",
            "border_crop": "https://cards.scryfall.io/border_crop/front/d/5/d5549cce-eea6-4392-af06-95d98451906c.jpg?1793359670",
            "thumb": "https://cards.scryfall.io/thumb/front/d/5/d5549cce-eea6-4392-af06-95d98451906c.webp?1793359670",
            "grid": "https://cards.scryfall.io/grid/front/d/5/d5549cce-eea6-4392-af06-95d98451906c.webp?1793359670",
            "display": "https://cards.scryfall.io/display/front/d/5/d5549cce-eea6-4392-af06-95d98451906c.webp?1793359670",
            "art": "https://cards.scryfall.io/art/front/d/5/d5549cce-eea6-4392-af06-95d98451906c.webp?1793359670",
            "crop": "https://cards.scryfall.io/crop/front/d/5/d5549cce-eea6-4392-af06-95d98451906c.webp?1793359670",
            "jpeg": "https://cards.scryfall.io/normal/front/d/5/d5549cce-eea6-4392-af06-95d98451906c.jpg?1793359670"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Token",
        "oracle_text": "(This token can be used to represent a token that's a copy of a permanent.)",
        "colors": [],
        "color_identity": [],
        "keywords": [],
        "all_parts": [
            {
                "object": "related_card",
                "id": "4cdfb468-e475-47e6-80f5-190c9b206e70",
                "component": "combo_piece",
                "name": "Saheeli's Artistry",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/4cdfb468-e475-47e6-80f5-190c9b206e70"
            },
            {
                "object": "related_card",
                "id": "ddfae5a3-7f3f-48f4-bcdf-6c7729504289",
                "component": "combo_piece",
                "name": "Mirror Universe Intrusion",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/ddfae5a3-7f3f-48f4-bcdf-6c7729504289"
            },
            {
                "object": "related_card",
                "id": "5d2a48f9-4f14-4d19-b3dc-3bf3fafac32d",
                "component": "combo_piece",
                "name": "Minion Reflector",
                "type_line": "Artifact",
                "uri": "https://api.scryfall.com/cards/5d2a48f9-4f14-4d19-b3dc-3bf3fafac32d"
            },
            {
                "object": "related_card",
                "id": "6bb7c162-4c29-481c-8157-a2bd04760225",
                "component": "combo_piece",
                "name": "Cogwork Assembler",
                "type_line": "Artifact Creature — Assembly-Worker",
                "uri": "https://api.scryfall.com/cards/6bb7c162-4c29-481c-8157-a2bd04760225"
            },
            {
                "object": "related_card",
                "id": "affff524-e64d-4d41-8b52-8b0a68ece2dc",
                "component": "combo_piece",
                "name": "Uldaros Theorix",
                "type_line": "Legendary Creature — Elder Sphinx",
                "uri": "https://api.scryfall.com/cards/affff524-e64d-4d41-8b52-8b0a68ece2dc"
            },
            {
                "object": "related_card",
                "id": "7e1105ac-5a44-40d6-9175-470dfec60c93",
                "component": "combo_piece",
                "name": "Tamiyo, Compleated Sage",
                "type_line": "Legendary Planeswalker — Tamiyo",
                "uri": "https://api.scryfall.com/cards/7e1105ac-5a44-40d6-9175-470dfec60c93"
            },
            {
                "object": "related_card",
                "id": "a85bec35-f22e-4374-ab8a-94663d69335a",
                "component": "combo_piece",
                "name": "Impulsivity",
                "type_line": "Creature — Elemental Incarnation",
                "uri": "https://api.scryfall.com/cards/a85bec35-f22e-4374-ab8a-94663d69335a"
            },
            {
                "object": "related_card",
                "id": "804b3378-b330-45d2-9e2c-602ec080f285",
                "component": "combo_piece",
                "name": "Endless Evil",
                "type_line": "Enchantment — Aura",
                "uri": "https://api.scryfall.com/cards/804b3378-b330-45d2-9e2c-602ec080f285"
            },
            {
                "object": "related_card",
                "id": "c7f33b45-65b3-482d-b927-e67905da6173",
                "component": "combo_piece",
                "name": "Twilight Diviner",
                "type_line": "Creature — Elf Cleric",
                "uri": "https://api.scryfall.com/cards/c7f33b45-65b3-482d-b927-e67905da6173"
            },
            {
                "object": "related_card",
                "id": "f02cfc75-d0da-403f-835f-9a614e5ed836",
                "component": "combo_piece",
                "name": "Espers to Magicite",
                "type_line": "Instant",
                "uri": "https://api.scryfall.com/cards/f02cfc75-d0da-403f-835f-9a614e5ed836"
            },
            {
                "object": "related_card",
                "id": "b6686690-e11f-4540-8b7b-b5d265d43007",
                "component": "combo_piece",
                "name": "Nexus of Becoming",
                "type_line": "Artifact",
                "uri": "https://api.scryfall.com/cards/b6686690-e11f-4540-8b7b-b5d265d43007"
            },
            {
                "object": "related_card",
                "id": "198c8bec-d484-42cb-8950-221138e17960",
                "component": "combo_piece",
                "name": "The Master, Multiplied",
                "type_line": "Legendary Creature — Time Lord Rogue",
                "uri": "https://api.scryfall.com/cards/198c8bec-d484-42cb-8950-221138e17960"
            },
            {
                "object": "related_card",
                "id": "2253aa1b-0fc1-47f9-9454-81f2c9e89f33",
                "component": "combo_piece",
                "name": "Esoteric Duplicator",
                "type_line": "Artifact — Clue",
                "uri": "https://api.scryfall.com/cards/2253aa1b-0fc1-47f9-9454-81f2c9e89f33"
            },
            {
                "object": "related_card",
                "id": "34935bfc-1f9c-4c03-8ead-a62730d99591",
                "component": "combo_piece",
                "name": "Mist-Syndicate Naga",
                "type_line": "Creature — Snake Ninja",
                "uri": "https://api.scryfall.com/cards/34935bfc-1f9c-4c03-8ead-a62730d99591"
            },
            {
                "object": "related_card",
                "id": "79611fce-ff17-4de6-8f54-8f3faced9322",
                "component": "combo_piece",
                "name": "Corporeal Projection",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/79611fce-ff17-4de6-8f54-8f3faced9322"
            },
            {
                "object": "related_card",
                "id": "cc6ac6a0-9920-472a-9366-5bb9aaf50496",
                "component": "combo_piece",
                "name": "Sumala Rumblers",
                "type_line": "Creature — Wurm",
                "uri": "https://api.scryfall.com/cards/cc6ac6a0-9920-472a-9366-5bb9aaf50496"
            },
            {
                "object": "related_card",
                "id": "ff47b6a7-7a17-4587-b4b1-a4f2e2b12eb0",
                "component": "combo_piece",
                "name": "Yenna, Redtooth Regent",
                "type_line": "Legendary Creature — Elf Noble",
                "uri": "https://api.scryfall.com/cards/ff47b6a7-7a17-4587-b4b1-a4f2e2b12eb0"
            },
            {
                "object": "related_card",
                "id": "630ce82b-0d09-4a12-8cba-0b0ed8415128",
                "component": "combo_piece",
                "name": "Sun-Blessed Guardian // Furnace-Blessed Conqueror",
                "type_line": "Creature — Human Cleric // Creature — Phyrexian Cleric",
                "uri": "https://api.scryfall.com/cards/630ce82b-0d09-4a12-8cba-0b0ed8415128"
            },
            {
                "object": "related_card",
                "id": "0f79a7fc-36b1-4397-8e67-6638379d3a38",
                "component": "combo_piece",
                "name": "Ember Island Production",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/0f79a7fc-36b1-4397-8e67-6638379d3a38"
            },
            {
                "object": "related_card",
                "id": "aad65c60-b9e8-4a8f-92e8-3dff63232102",
                "component": "combo_piece",
                "name": "Thurid, Mare of Destiny",
                "type_line": "Legendary Creature — Pegasus",
                "uri": "https://api.scryfall.com/cards/aad65c60-b9e8-4a8f-92e8-3dff63232102"
            },
            {
                "object": "related_card",
                "id": "bead06c9-4175-42a3-be4c-0b685c6cf8b7",
                "component": "combo_piece",
                "name": "Shaun, Father of Synths",
                "type_line": "Legendary Creature — Human Scientist",
                "uri": "https://api.scryfall.com/cards/bead06c9-4175-42a3-be4c-0b685c6cf8b7"
            },
            {
                "object": "related_card",
                "id": "3c16b2a4-2c40-4d38-bfe8-43ca127b5bdd",
                "component": "combo_piece",
                "name": "Wedding Ring",
                "type_line": "Artifact",
                "uri": "https://api.scryfall.com/cards/3c16b2a4-2c40-4d38-bfe8-43ca127b5bdd"
            },
            {
                "object": "related_card",
                "id": "22bf056b-24bb-4f32-93af-088817f42ce8",
                "component": "combo_piece",
                "name": "Lazotep Quarry",
                "type_line": "Land — Desert",
                "uri": "https://api.scryfall.com/cards/22bf056b-24bb-4f32-93af-088817f42ce8"
            },
            {
                "object": "related_card",
                "id": "e899ba84-d940-468a-8f18-5282b51b797e",
                "component": "combo_piece",
                "name": "Sliver Gravemother",
                "type_line": "Legendary Creature — Sliver",
                "uri": "https://api.scryfall.com/cards/e899ba84-d940-468a-8f18-5282b51b797e"
            },
            {
                "object": "related_card",
                "id": "101149de-b291-46d7-a91e-2c9fa860bee8",
                "component": "combo_piece",
                "name": "Saheeli, the Gifted",
                "type_line": "Legendary Planeswalker — Saheeli",
                "uri": "https://api.scryfall.com/cards/101149de-b291-46d7-a91e-2c9fa860bee8"
            },
            {
                "object": "related_card",
                "id": "d356ed6b-062f-47c5-a54e-a74dbc0300f4",
                "component": "combo_piece",
                "name": "The Clone Saga",
                "type_line": "Enchantment — Saga",
                "uri": "https://api.scryfall.com/cards/d356ed6b-062f-47c5-a54e-a74dbc0300f4"
            },
            {
                "object": "related_card",
                "id": "52c75ecc-6a92-486b-98fe-ecc026b2ba3e",
                "component": "combo_piece",
                "name": "Electroduplicate",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/52c75ecc-6a92-486b-98fe-ecc026b2ba3e"
            },
            {
                "object": "related_card",
                "id": "83952c99-d1d5-4833-aa07-9796899be8ad",
                "component": "combo_piece",
                "name": "Myrkul, Lord of Bones",
                "type_line": "Legendary Creature — God",
                "uri": "https://api.scryfall.com/cards/83952c99-d1d5-4833-aa07-9796899be8ad"
            },
            {
                "object": "related_card",
                "id": "2a5150ee-d177-48f5-9c93-edfaa95922ab",
                "component": "combo_piece",
                "name": "Lucy MacLean, Positively Armed",
                "type_line": "Legendary Creature — Human Survivor",
                "uri": "https://api.scryfall.com/cards/2a5150ee-d177-48f5-9c93-edfaa95922ab"
            },
            {
                "object": "related_card",
                "id": "e00ec3a9-e706-46f9-bf90-ba9aacd2d6cd",
                "component": "combo_piece",
                "name": "Gallery of Legends",
                "type_line": "Artifact — Attraction",
                "uri": "https://api.scryfall.com/cards/e00ec3a9-e706-46f9-bf90-ba9aacd2d6cd"
            },
            {
                "object": "related_card",
                "id": "9d6285a7-a8fa-43eb-8a38-6e91b0bc0f1e",
                "component": "combo_piece",
                "name": "Blue Sun's Twilight",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/9d6285a7-a8fa-43eb-8a38-6e91b0bc0f1e"
            },
            {
                "object": "related_card",
                "id": "4ccb74c9-046a-4d6b-b8c2-641e2a238d52",
                "component": "combo_piece",
                "name": "Tempestra, Dame of Games",
                "type_line": "Legendary Creature — Elemental Illusion",
                "uri": "https://api.scryfall.com/cards/4ccb74c9-046a-4d6b-b8c2-641e2a238d52"
            },
            {
                "object": "related_card",
                "id": "5a052dd2-6b5e-4f50-b481-7eee3d63a221",
                "component": "combo_piece",
                "name": "Adrix and Nev, Twincasters",
                "type_line": "Legendary Creature — Merfolk Wizard",
                "uri": "https://api.scryfall.com/cards/5a052dd2-6b5e-4f50-b481-7eee3d63a221"
            },
            {
                "object": "related_card",
                "id": "5a7c5405-a20c-4385-b91c-7bda787533c2",
                "component": "combo_piece",
                "name": "Conclave Evangelist",
                "type_line": "Creature — Elephant Cleric",
                "uri": "https://api.scryfall.com/cards/5a7c5405-a20c-4385-b91c-7bda787533c2"
            },
            {
                "object": "related_card",
                "id": "3b928c48-e00c-4444-8978-f9e4c1691b02",
                "component": "combo_piece",
                "name": "Croaking Counterpart",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/3b928c48-e00c-4444-8978-f9e4c1691b02"
            },
            {
                "object": "related_card",
                "id": "beb3d7db-b64f-473e-94bb-a23aedc2cd33",
                "component": "combo_piece",
                "name": "See Double",
                "type_line": "Instant",
                "uri": "https://api.scryfall.com/cards/beb3d7db-b64f-473e-94bb-a23aedc2cd33"
            },
            {
                "object": "related_card",
                "id": "67d6472b-383e-4ad4-aeb6-7dd6fb9bbd23",
                "component": "combo_piece",
                "name": "Imperial Hullbreachers",
                "type_line": "Creature — Klingon Warrior",
                "uri": "https://api.scryfall.com/cards/67d6472b-383e-4ad4-aeb6-7dd6fb9bbd23"
            },
            {
                "object": "related_card",
                "id": "70f852d6-3506-4968-9b95-d4cdb02109ca",
                "component": "combo_piece",
                "name": "Fractured Identity",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/70f852d6-3506-4968-9b95-d4cdb02109ca"
            },
            {
                "object": "related_card",
                "id": "b3149976-2811-4bbd-af1e-d59016bb0754",
                "component": "combo_piece",
                "name": "Replication Technique",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/b3149976-2811-4bbd-af1e-d59016bb0754"
            },
            {
                "object": "related_card",
                "id": "b24276bc-927d-492e-8dd1-c92e931fd0c2",
                "component": "combo_piece",
                "name": "Foggy Swamp Visions",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/b24276bc-927d-492e-8dd1-c92e931fd0c2"
            },
            {
                "object": "related_card",
                "id": "33cb9973-c9ce-48f1-9972-651092624751",
                "component": "combo_piece",
                "name": "Trickster's Talisman",
                "type_line": "Artifact — Equipment",
                "uri": "https://api.scryfall.com/cards/33cb9973-c9ce-48f1-9972-651092624751"
            },
            {
                "object": "related_card",
                "id": "91177999-7e98-4c7c-ba19-cc4fc7cfa8f8",
                "component": "combo_piece",
                "name": "Loki, the Deceiver",
                "type_line": "Legendary Creature — God Sorcerer Villain",
                "uri": "https://api.scryfall.com/cards/91177999-7e98-4c7c-ba19-cc4fc7cfa8f8"
            },
            {
                "object": "related_card",
                "id": "0f836c3b-d1fb-4b3b-9c14-cc9052be3a94",
                "component": "combo_piece",
                "name": "Grub, Storied Matriarch // Grub, Notorious Auntie",
                "type_line": "Legendary Creature — Goblin Warlock // Legendary Creature — Goblin Warrior",
                "uri": "https://api.scryfall.com/cards/0f836c3b-d1fb-4b3b-9c14-cc9052be3a94"
            },
            {
                "object": "related_card",
                "id": "d1cc9021-db64-439a-8c6c-4ed36a8cd9c0",
                "component": "combo_piece",
                "name": "Dalek Squadron",
                "type_line": "Artifact Creature — Dalek",
                "uri": "https://api.scryfall.com/cards/d1cc9021-db64-439a-8c6c-4ed36a8cd9c0"
            },
            {
                "object": "related_card",
                "id": "041351b5-e253-41ec-bc6d-579ae89d6396",
                "component": "combo_piece",
                "name": "Quantum Misalignment",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/041351b5-e253-41ec-bc6d-579ae89d6396"
            },
            {
                "object": "related_card",
                "id": "ca6bf2e0-7dc3-4166-98a2-aa7edbf132a8",
                "component": "combo_piece",
                "name": "Brenard, Ginger Sculptor",
                "type_line": "Legendary Creature — Human Artificer",
                "uri": "https://api.scryfall.com/cards/ca6bf2e0-7dc3-4166-98a2-aa7edbf132a8"
            },
            {
                "object": "related_card",
                "id": "d114adbf-d9c2-40fe-8f8c-5268c3232f7b",
                "component": "combo_piece",
                "name": "Araumi of the Dead Tide",
                "type_line": "Legendary Creature — Merfolk Wizard",
                "uri": "https://api.scryfall.com/cards/d114adbf-d9c2-40fe-8f8c-5268c3232f7b"
            },
            {
                "object": "related_card",
                "id": "701dfdf6-c8ea-4476-bf02-6b91ed3b4c57",
                "component": "combo_piece",
                "name": "Tasha Yar, Out of Time",
                "type_line": "Legendary Creature — Human Officer",
                "uri": "https://api.scryfall.com/cards/701dfdf6-c8ea-4476-bf02-6b91ed3b4c57"
            },
            {
                "object": "related_card",
                "id": "89c84eca-f9e5-4b20-bee0-70baac2638d2",
                "component": "combo_piece",
                "name": "Calix, Guided by Fate",
                "type_line": "Legendary Enchantment Creature — Human Druid",
                "uri": "https://api.scryfall.com/cards/89c84eca-f9e5-4b20-bee0-70baac2638d2"
            },
            {
                "object": "related_card",
                "id": "a05215bb-dbf8-4b11-9dbd-dcd3caa167b4",
                "component": "combo_piece",
                "name": "Nemesis Trap",
                "type_line": "Instant — Trap",
                "uri": "https://api.scryfall.com/cards/a05215bb-dbf8-4b11-9dbd-dcd3caa167b4"
            },
            {
                "object": "related_card",
                "id": "9309cfc2-7d5f-422f-8efa-d0843dbd5ca7",
                "component": "combo_piece",
                "name": "Mirror Match",
                "type_line": "Instant",
                "uri": "https://api.scryfall.com/cards/9309cfc2-7d5f-422f-8efa-d0843dbd5ca7"
            },
            {
                "object": "related_card",
                "id": "ecef5fca-72ec-4aee-af6e-ee5d6f6bc567",
                "component": "combo_piece",
                "name": "Uchuulon",
                "type_line": "Creature — Crab Ooze Horror",
                "uri": "https://api.scryfall.com/cards/ecef5fca-72ec-4aee-af6e-ee5d6f6bc567"
            },
            {
                "object": "related_card",
                "id": "e58777ee-e67d-4557-90fa-b8fc2c28c402",
                "component": "combo_piece",
                "name": "Mardu Siegebreaker",
                "type_line": "Creature — Human Warrior",
                "uri": "https://api.scryfall.com/cards/e58777ee-e67d-4557-90fa-b8fc2c28c402"
            },
            {
                "object": "related_card",
                "id": "5fea0781-e933-47ef-9414-92c8652a7778",
                "component": "combo_piece",
                "name": "Saheeli, Radiant Creator",
                "type_line": "Legendary Creature — Human Artificer",
                "uri": "https://api.scryfall.com/cards/5fea0781-e933-47ef-9414-92c8652a7778"
            },
            {
                "object": "related_card",
                "id": "3aabb93a-7fa2-4fb5-a683-db1d274ac367",
                "component": "combo_piece",
                "name": "Summon: Good King Mog XII",
                "type_line": "Enchantment Creature — Saga Moogle",
                "uri": "https://api.scryfall.com/cards/3aabb93a-7fa2-4fb5-a683-db1d274ac367"
            },
            {
                "object": "related_card",
                "id": "786a3daa-41a6-4cf3-97bc-c59e1c7cd674",
                "component": "combo_piece",
                "name": "Inalla, Archmage Ritualist",
                "type_line": "Legendary Creature — Human Wizard",
                "uri": "https://api.scryfall.com/cards/786a3daa-41a6-4cf3-97bc-c59e1c7cd674"
            },
            {
                "object": "related_card",
                "id": "5b1e0f5f-bd4e-48d1-bc51-e75b8b0915f6",
                "component": "combo_piece",
                "name": "Red Sun's Twilight",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/5b1e0f5f-bd4e-48d1-bc51-e75b8b0915f6"
            },
            {
                "object": "related_card",
                "id": "75e36b6f-05f1-4150-bc0b-f04a63cd92b9",
                "component": "combo_piece",
                "name": "Phantom Steed",
                "type_line": "Creature — Horse Illusion",
                "uri": "https://api.scryfall.com/cards/75e36b6f-05f1-4150-bc0b-f04a63cd92b9"
            },
            {
                "object": "related_card",
                "id": "8faf1d83-3b6b-4e07-a024-3dfd37c29814",
                "component": "combo_piece",
                "name": "Mizzix, Replica Rider",
                "type_line": "Legendary Creature — Goblin Wizard",
                "uri": "https://api.scryfall.com/cards/8faf1d83-3b6b-4e07-a024-3dfd37c29814"
            },
            {
                "object": "related_card",
                "id": "11681eae-f5bd-4e78-a980-5ab58db0d9f3",
                "component": "combo_piece",
                "name": "Legion Loyalty",
                "type_line": "Enchantment",
                "uri": "https://api.scryfall.com/cards/11681eae-f5bd-4e78-a980-5ab58db0d9f3"
            },
            {
                "object": "related_card",
                "id": "461d9f1c-53a4-48a6-bafb-0e70099f276c",
                "component": "combo_piece",
                "name": "Molten Echoes",
                "type_line": "Enchantment",
                "uri": "https://api.scryfall.com/cards/461d9f1c-53a4-48a6-bafb-0e70099f276c"
            },
            {
                "object": "related_card",
                "id": "f5f192d0-6265-41a7-8d95-4cbe48d1657f",
                "component": "combo_piece",
                "name": "Dino DNA",
                "type_line": "Artifact",
                "uri": "https://api.scryfall.com/cards/f5f192d0-6265-41a7-8d95-4cbe48d1657f"
            },
            {
                "object": "related_card",
                "id": "92fb4d1b-ffc1-4fb4-9834-428952348abb",
                "component": "combo_piece",
                "name": "Orvar, the All-Form",
                "type_line": "Legendary Creature — Shapeshifter",
                "uri": "https://api.scryfall.com/cards/92fb4d1b-ffc1-4fb4-9834-428952348abb"
            },
            {
                "object": "related_card",
                "id": "8132c357-a770-4bbc-a074-772af3732110",
                "component": "combo_piece",
                "name": "Ignite the Cloneforge!",
                "type_line": "Scheme",
                "uri": "https://api.scryfall.com/cards/8132c357-a770-4bbc-a074-772af3732110"
            },
            {
                "object": "related_card",
                "id": "ff3424d3-a7e6-4f90-917b-2abd671a9dcf",
                "component": "combo_piece",
                "name": "Banshee of the Dread Choir",
                "type_line": "Creature — Spirit",
                "uri": "https://api.scryfall.com/cards/ff3424d3-a7e6-4f90-917b-2abd671a9dcf"
            },
            {
                "object": "related_card",
                "id": "c39be5b1-b693-4b1b-b40b-8bf6d1fe986d",
                "component": "combo_piece",
                "name": "Three Steps Ahead",
                "type_line": "Instant",
                "uri": "https://api.scryfall.com/cards/c39be5b1-b693-4b1b-b40b-8bf6d1fe986d"
            },
            {
                "object": "related_card",
                "id": "a75af4c9-7d5b-4846-a20c-3f1c40d1a5c3",
                "component": "combo_piece",
                "name": "Wasteland Raider",
                "type_line": "Creature — Human Mercenary",
                "uri": "https://api.scryfall.com/cards/a75af4c9-7d5b-4846-a20c-3f1c40d1a5c3"
            },
            {
                "object": "related_card",
                "id": "a77c1ac0-5548-42b0-aa46-d532b3518632",
                "component": "combo_piece",
                "name": "Chronozoa",
                "type_line": "Creature — Illusion",
                "uri": "https://api.scryfall.com/cards/a77c1ac0-5548-42b0-aa46-d532b3518632"
            },
            {
                "object": "related_card",
                "id": "95493490-7771-4b4c-8807-f28f643966c2",
                "component": "combo_piece",
                "name": "Rebuild the City",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/95493490-7771-4b4c-8807-f28f643966c2"
            },
            {
                "object": "related_card",
                "id": "f70f3c42-13ce-49d8-b34e-82263f311b27",
                "component": "combo_piece",
                "name": "Mirage Mockery",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/f70f3c42-13ce-49d8-b34e-82263f311b27"
            },
            {
                "object": "related_card",
                "id": "40895b38-092a-42ed-a152-cede1316eed5",
                "component": "combo_piece",
                "name": "Ochre Jelly",
                "type_line": "Creature — Ooze",
                "uri": "https://api.scryfall.com/cards/40895b38-092a-42ed-a152-cede1316eed5"
            },
            {
                "object": "related_card",
                "id": "6add2d0f-7633-47f8-940b-e878f271c40e",
                "component": "combo_piece",
                "name": "Jubilation",
                "type_line": "Creature — Elemental Incarnation",
                "uri": "https://api.scryfall.com/cards/6add2d0f-7633-47f8-940b-e878f271c40e"
            },
            {
                "object": "related_card",
                "id": "80e9aebe-5311-4bc6-bc0f-b8084f805db3",
                "component": "combo_piece",
                "name": "Hate Mirage",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/80e9aebe-5311-4bc6-bc0f-b8084f805db3"
            },
            {
                "object": "related_card",
                "id": "9278b339-8700-4b25-8c89-8f3888a73290",
                "component": "combo_piece",
                "name": "Gyrus, Waker of Corpses",
                "type_line": "Legendary Creature — Hydra",
                "uri": "https://api.scryfall.com/cards/9278b339-8700-4b25-8c89-8f3888a73290"
            },
            {
                "object": "related_card",
                "id": "a0c1323f-d468-4d8a-beed-5077d91b86d9",
                "component": "combo_piece",
                "name": "Splinter Twin",
                "type_line": "Enchantment — Aura",
                "uri": "https://api.scryfall.com/cards/a0c1323f-d468-4d8a-beed-5077d91b86d9"
            },
            {
                "object": "related_card",
                "id": "952cb0b3-a6b7-4279-8833-3d8890b2d005",
                "component": "combo_piece",
                "name": "Preston, the Vanisher",
                "type_line": "Legendary Creature — Rabbit Wizard",
                "uri": "https://api.scryfall.com/cards/952cb0b3-a6b7-4279-8833-3d8890b2d005"
            },
            {
                "object": "related_card",
                "id": "551c9bb3-b3ff-46ac-b47b-e819cd615910",
                "component": "combo_piece",
                "name": "Devastating Onslaught",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/551c9bb3-b3ff-46ac-b47b-e819cd615910"
            },
            {
                "object": "related_card",
                "id": "64f326f2-a8d3-4a52-b7b7-b3624d815b64",
                "component": "combo_piece",
                "name": "Dominion Infiltration",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/64f326f2-a8d3-4a52-b7b7-b3624d815b64"
            },
            {
                "object": "related_card",
                "id": "2831fe77-ea98-4334-a78e-01580fb002c0",
                "component": "combo_piece",
                "name": "Stolen Identity",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/2831fe77-ea98-4334-a78e-01580fb002c0"
            },
            {
                "object": "related_card",
                "id": "02242155-5612-4be7-b4db-c94f3ff34383",
                "component": "combo_piece",
                "name": "City of Death",
                "type_line": "Enchantment — Saga",
                "uri": "https://api.scryfall.com/cards/02242155-5612-4be7-b4db-c94f3ff34383"
            },
            {
                "object": "related_card",
                "id": "520eeb24-545f-45fd-bea8-b472a7a721c8",
                "component": "combo_piece",
                "name": "Orthion, Hero of Lavabrink",
                "type_line": "Legendary Creature — Human Soldier",
                "uri": "https://api.scryfall.com/cards/520eeb24-545f-45fd-bea8-b472a7a721c8"
            },
            {
                "object": "related_card",
                "id": "7d094fd4-2b7d-479f-a1af-4610a8349847",
                "component": "combo_piece",
                "name": "Gruff Triplets",
                "type_line": "Creature — Satyr Warrior",
                "uri": "https://api.scryfall.com/cards/7d094fd4-2b7d-479f-a1af-4610a8349847"
            },
            {
                "object": "related_card",
                "id": "f0a7d6e5-9372-46cc-be26-03f66a21d539",
                "component": "combo_piece",
                "name": "Romana II",
                "type_line": "Legendary Creature — Time Lord Scientist",
                "uri": "https://api.scryfall.com/cards/f0a7d6e5-9372-46cc-be26-03f66a21d539"
            },
            {
                "object": "related_card",
                "id": "ae113258-288f-47d5-8f79-e2e51b6326de",
                "component": "combo_piece",
                "name": "Flameshadow Conjuring",
                "type_line": "Enchantment",
                "uri": "https://api.scryfall.com/cards/ae113258-288f-47d5-8f79-e2e51b6326de"
            },
            {
                "object": "related_card",
                "id": "62d866e7-fc21-4c96-9c3f-0cef8e7b09ed",
                "component": "combo_piece",
                "name": "Ruthless Radrat",
                "type_line": "Creature — Rat Mutant",
                "uri": "https://api.scryfall.com/cards/62d866e7-fc21-4c96-9c3f-0cef8e7b09ed"
            },
            {
                "object": "related_card",
                "id": "eede6822-c8bc-4344-81a9-bc608245d5b6",
                "component": "combo_piece",
                "name": "Gray and Adira, Forever Joined",
                "type_line": "Legendary Creature — Trill Human Officer",
                "uri": "https://api.scryfall.com/cards/eede6822-c8bc-4344-81a9-bc608245d5b6"
            },
            {
                "object": "related_card",
                "id": "065dd06f-88af-4549-b2d0-8364ab9947dc",
                "component": "combo_piece",
                "name": "Ghired, Mirror of the Wilds",
                "type_line": "Legendary Creature — Human Shaman",
                "uri": "https://api.scryfall.com/cards/065dd06f-88af-4549-b2d0-8364ab9947dc"
            },
            {
                "object": "related_card",
                "id": "1cf7b2e9-bdaf-4d49-9535-031a972abbaf",
                "component": "combo_piece",
                "name": "Mirrormind Crown",
                "type_line": "Artifact — Equipment",
                "uri": "https://api.scryfall.com/cards/1cf7b2e9-bdaf-4d49-9535-031a972abbaf"
            },
            {
                "object": "related_card",
                "id": "cdbc8ff9-5c96-40ca-a9fb-9b062651d67d",
                "component": "combo_piece",
                "name": "Tabaxi Toucaneers",
                "type_line": "Creature — Cat Ranger",
                "uri": "https://api.scryfall.com/cards/cdbc8ff9-5c96-40ca-a9fb-9b062651d67d"
            },
            {
                "object": "related_card",
                "id": "bfd9f3d3-d42f-45bd-a2b3-6390ca089f6f",
                "component": "combo_piece",
                "name": "Elturel Survivors",
                "type_line": "Creature — Tiefling Peasant",
                "uri": "https://api.scryfall.com/cards/bfd9f3d3-d42f-45bd-a2b3-6390ca089f6f"
            },
            {
                "object": "related_card",
                "id": "bd1c8d48-a527-4bbe-898a-fc70f6f63cce",
                "component": "combo_piece",
                "name": "Exquisite Huntmaster",
                "type_line": "Creature — Elf Warrior",
                "uri": "https://api.scryfall.com/cards/bd1c8d48-a527-4bbe-898a-fc70f6f63cce"
            },
            {
                "object": "related_card",
                "id": "27bd54ab-5512-4011-a60f-ec2899b34327",
                "component": "combo_piece",
                "name": "Mechanized Production",
                "type_line": "Enchantment — Aura",
                "uri": "https://api.scryfall.com/cards/27bd54ab-5512-4011-a60f-ec2899b34327"
            },
            {
                "object": "related_card",
                "id": "5b1e21e2-590d-4e74-a216-45570671cf86",
                "component": "combo_piece",
                "name": "Extravagant Replication",
                "type_line": "Enchantment",
                "uri": "https://api.scryfall.com/cards/5b1e21e2-590d-4e74-a216-45570671cf86"
            },
            {
                "object": "related_card",
                "id": "cf1f38de-44b3-42fa-9288-d7c1832ff75f",
                "component": "combo_piece",
                "name": "Littjara Mirrorlake",
                "type_line": "Land",
                "uri": "https://api.scryfall.com/cards/cf1f38de-44b3-42fa-9288-d7c1832ff75f"
            },
            {
                "object": "related_card",
                "id": "92ecaa76-0fe6-42eb-9213-60dd45478d9b",
                "component": "combo_piece",
                "name": "Caller of the Pack",
                "type_line": "Creature — Beast",
                "uri": "https://api.scryfall.com/cards/92ecaa76-0fe6-42eb-9213-60dd45478d9b"
            },
            {
                "object": "related_card",
                "id": "546cce9d-4e2a-4a7f-85e4-908f0ee164d3",
                "component": "combo_piece",
                "name": "Elminster's Simulacrum",
                "type_line": "Instant",
                "uri": "https://api.scryfall.com/cards/546cce9d-4e2a-4a7f-85e4-908f0ee164d3"
            },
            {
                "object": "related_card",
                "id": "7fbcb624-3521-44ec-8bf8-0c628c2a14c7",
                "component": "combo_piece",
                "name": "Sin, Spira's Punishment",
                "type_line": "Legendary Creature — Leviathan Avatar",
                "uri": "https://api.scryfall.com/cards/7fbcb624-3521-44ec-8bf8-0c628c2a14c7"
            },
            {
                "object": "related_card",
                "id": "0739248e-a76f-4713-84ab-95a0f8c15f4f",
                "component": "combo_piece",
                "name": "Scurry of Squirrels",
                "type_line": "Creature — Squirrel Scout",
                "uri": "https://api.scryfall.com/cards/0739248e-a76f-4713-84ab-95a0f8c15f4f"
            },
            {
                "object": "related_card",
                "id": "3b562944-fb68-40b3-bbd4-4d119f3223b6",
                "component": "combo_piece",
                "name": "Face Yourself",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/3b562944-fb68-40b3-bbd4-4d119f3223b6"
            },
            {
                "object": "related_card",
                "id": "5fb31aa3-4676-4283-a92d-22f2e4a59203",
                "component": "combo_piece",
                "name": "Oltec Matterweaver",
                "type_line": "Creature — Human Artificer",
                "uri": "https://api.scryfall.com/cards/5fb31aa3-4676-4283-a92d-22f2e4a59203"
            },
            {
                "object": "related_card",
                "id": "871decb1-82e7-48f7-84be-96dde2d35770",
                "component": "combo_piece",
                "name": "Mass of Mysteries",
                "type_line": "Legendary Creature — Elemental",
                "uri": "https://api.scryfall.com/cards/871decb1-82e7-48f7-84be-96dde2d35770"
            },
            {
                "object": "related_card",
                "id": "8bae4950-bf6d-4e96-91f9-26d27021b748",
                "component": "combo_piece",
                "name": "Chrome Dome",
                "type_line": "Artifact Creature — Robot Ninja",
                "uri": "https://api.scryfall.com/cards/8bae4950-bf6d-4e96-91f9-26d27021b748"
            },
            {
                "object": "related_card",
                "id": "65463a1b-39c1-4fc8-8de2-85224de810ac",
                "component": "combo_piece",
                "name": "Case of the Shifting Visage",
                "type_line": "Enchantment — Case",
                "uri": "https://api.scryfall.com/cards/65463a1b-39c1-4fc8-8de2-85224de810ac"
            },
            {
                "object": "related_card",
                "id": "bf66157d-38d4-4719-b77e-298a3196a78e",
                "component": "combo_piece",
                "name": "Mythos of Illuna",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/bf66157d-38d4-4719-b77e-298a3196a78e"
            },
            {
                "object": "related_card",
                "id": "fe60347c-2ef7-4515-a4b8-00ef74801fe8",
                "component": "combo_piece",
                "name": "Arna Kennerüd, Skycaptain",
                "type_line": "Legendary Creature — Human Knight",
                "uri": "https://api.scryfall.com/cards/fe60347c-2ef7-4515-a4b8-00ef74801fe8"
            },
            {
                "object": "related_card",
                "id": "662adcfc-2d15-474e-b0df-77ba52265d8e",
                "component": "combo_piece",
                "name": "Herald of the Host",
                "type_line": "Creature — Angel",
                "uri": "https://api.scryfall.com/cards/662adcfc-2d15-474e-b0df-77ba52265d8e"
            },
            {
                "object": "related_card",
                "id": "94a53a5b-1e20-498a-9c94-1cf284b8a4c9",
                "component": "combo_piece",
                "name": "Oko, the Ringleader",
                "type_line": "Legendary Planeswalker — Oko",
                "uri": "https://api.scryfall.com/cards/94a53a5b-1e20-498a-9c94-1cf284b8a4c9"
            },
            {
                "object": "related_card",
                "id": "9f92d7b6-58c8-485c-86ff-d63f1d3dd481",
                "component": "combo_piece",
                "name": "Altaïr Ibn-La'Ahad",
                "type_line": "Legendary Creature — Human Assassin",
                "uri": "https://api.scryfall.com/cards/9f92d7b6-58c8-485c-86ff-d63f1d3dd481"
            },
            {
                "object": "related_card",
                "id": "b982f08c-51ca-47de-9bbf-3729f77acc8c",
                "component": "combo_piece",
                "name": "Gandalf, Westward Voyager",
                "type_line": "Legendary Creature — Avatar Wizard",
                "uri": "https://api.scryfall.com/cards/b982f08c-51ca-47de-9bbf-3729f77acc8c"
            },
            {
                "object": "related_card",
                "id": "7ae1439f-a0c4-42c2-a4f3-8851defa981e",
                "component": "combo_piece",
                "name": "Joo Dee, One of Many",
                "type_line": "Creature — Human Advisor",
                "uri": "https://api.scryfall.com/cards/7ae1439f-a0c4-42c2-a4f3-8851defa981e"
            },
            {
                "object": "related_card",
                "id": "71660739-8e3d-44b4-afec-d3ccd3ccc98d",
                "component": "combo_piece",
                "name": "Kitesail Skirmisher",
                "type_line": "Creature — Human Pirate",
                "uri": "https://api.scryfall.com/cards/71660739-8e3d-44b4-afec-d3ccd3ccc98d"
            },
            {
                "object": "related_card",
                "id": "0de6fc60-89ad-4c6f-a734-5344e5b954fa",
                "component": "combo_piece",
                "name": "Dutiful Replicator",
                "type_line": "Artifact Creature — Assembly-Worker",
                "uri": "https://api.scryfall.com/cards/0de6fc60-89ad-4c6f-a734-5344e5b954fa"
            },
            {
                "object": "related_card",
                "id": "6c7a441b-e4af-41ba-85a4-fcb4f40534c3",
                "component": "combo_piece",
                "name": "Soul Foundry",
                "type_line": "Artifact",
                "uri": "https://api.scryfall.com/cards/6c7a441b-e4af-41ba-85a4-fcb4f40534c3"
            },
            {
                "object": "related_card",
                "id": "90241041-2f61-4850-8829-ec419b27993a",
                "component": "combo_piece",
                "name": "Colorstorm Stallion",
                "type_line": "Creature — Elemental Horse",
                "uri": "https://api.scryfall.com/cards/90241041-2f61-4850-8829-ec419b27993a"
            },
            {
                "object": "related_card",
                "id": "ab6153f5-6be1-433f-ab99-022455196afa",
                "component": "combo_piece",
                "name": "Taigam, Master Opportunist",
                "type_line": "Legendary Creature — Human Monk",
                "uri": "https://api.scryfall.com/cards/ab6153f5-6be1-433f-ab99-022455196afa"
            },
            {
                "object": "related_card",
                "id": "55ce97bd-3526-444c-ba28-373fb4a4b831",
                "component": "combo_piece",
                "name": "Season of Weaving",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/55ce97bd-3526-444c-ba28-373fb4a4b831"
            },
            {
                "object": "related_card",
                "id": "362e5d97-a20e-47b6-9d28-818faa3804de",
                "component": "combo_piece",
                "name": "Soul of Eternity",
                "type_line": "Creature — Avatar",
                "uri": "https://api.scryfall.com/cards/362e5d97-a20e-47b6-9d28-818faa3804de"
            },
            {
                "object": "related_card",
                "id": "f95aaeb7-ac1d-4e78-902b-3aa14a772ee0",
                "component": "combo_piece",
                "name": "Jurati, Cordial Queen",
                "type_line": "Legendary Artifact Creature — Borg Scientist",
                "uri": "https://api.scryfall.com/cards/f95aaeb7-ac1d-4e78-902b-3aa14a772ee0"
            },
            {
                "object": "related_card",
                "id": "02654f5c-177d-4088-8a4d-cafa03943337",
                "component": "combo_piece",
                "name": "Improvised Arsenal",
                "type_line": "Artifact — Equipment",
                "uri": "https://api.scryfall.com/cards/02654f5c-177d-4088-8a4d-cafa03943337"
            },
            {
                "object": "related_card",
                "id": "6f9de8d1-03f9-491b-8871-d297a0543de9",
                "component": "combo_piece",
                "name": "Tomb of Horrors Adventurer",
                "type_line": "Creature — Elf Monk",
                "uri": "https://api.scryfall.com/cards/6f9de8d1-03f9-491b-8871-d297a0543de9"
            },
            {
                "object": "related_card",
                "id": "3dfccb9c-e098-4f5b-817c-08403d0d27ef",
                "component": "combo_piece",
                "name": "Angel of Indemnity",
                "type_line": "Creature — Angel Warrior",
                "uri": "https://api.scryfall.com/cards/3dfccb9c-e098-4f5b-817c-08403d0d27ef"
            },
            {
                "object": "related_card",
                "id": "2ac1a07f-0690-4f5f-81d2-33089af02ea1",
                "component": "combo_piece",
                "name": "Elvish Dreadlord",
                "type_line": "Creature — Zombie Elf",
                "uri": "https://api.scryfall.com/cards/2ac1a07f-0690-4f5f-81d2-33089af02ea1"
            },
            {
                "object": "related_card",
                "id": "a33f6d61-ce5e-42b8-b407-10383cdae5b5",
                "component": "combo_piece",
                "name": "Terra, Magical Adept // Esper Terra",
                "type_line": "Legendary Creature — Human Wizard Warrior // Legendary Enchantment Creature — Saga Wizard",
                "uri": "https://api.scryfall.com/cards/a33f6d61-ce5e-42b8-b407-10383cdae5b5"
            },
            {
                "object": "related_card",
                "id": "8e7c5008-46b9-4c84-a0aa-934f73de9476",
                "component": "combo_piece",
                "name": "Mishra's Self-Replicator",
                "type_line": "Artifact Creature — Assembly-Worker",
                "uri": "https://api.scryfall.com/cards/8e7c5008-46b9-4c84-a0aa-934f73de9476"
            },
            {
                "object": "related_card",
                "id": "e8357390-d760-4298-b170-634e53ae714a",
                "component": "combo_piece",
                "name": "Ivy, Gleeful Spellthief",
                "type_line": "Legendary Creature — Faerie Rogue",
                "uri": "https://api.scryfall.com/cards/e8357390-d760-4298-b170-634e53ae714a"
            },
            {
                "object": "related_card",
                "id": "1bf992ff-b7a1-48d9-a7e1-89a48d743fc2",
                "component": "combo_piece",
                "name": "Sublime Epiphany",
                "type_line": "Instant",
                "uri": "https://api.scryfall.com/cards/1bf992ff-b7a1-48d9-a7e1-89a48d743fc2"
            },
            {
                "object": "related_card",
                "id": "05245679-e337-4119-b350-e61e0520f264",
                "component": "combo_piece",
                "name": "Pack Rat",
                "type_line": "Creature — Rat",
                "uri": "https://api.scryfall.com/cards/05245679-e337-4119-b350-e61e0520f264"
            },
            {
                "object": "related_card",
                "id": "daceda7c-db1d-4847-9c80-13fdfe4d2135",
                "component": "combo_piece",
                "name": "The Fire Crystal",
                "type_line": "Legendary Artifact",
                "uri": "https://api.scryfall.com/cards/daceda7c-db1d-4847-9c80-13fdfe4d2135"
            },
            {
                "object": "related_card",
                "id": "29442821-cb24-4e55-b65a-88742cd793ef",
                "component": "combo_piece",
                "name": "Watchful Radstag",
                "type_line": "Creature — Elk Mutant",
                "uri": "https://api.scryfall.com/cards/29442821-cb24-4e55-b65a-88742cd793ef"
            },
            {
                "object": "related_card",
                "id": "f2f9054c-6468-405c-9e2a-f605504cb7fd",
                "component": "combo_piece",
                "name": "Mirrorhall Mimic // Ghastly Mimicry",
                "type_line": "Creature — Spirit // Enchantment — Aura",
                "uri": "https://api.scryfall.com/cards/f2f9054c-6468-405c-9e2a-f605504cb7fd"
            },
            {
                "object": "related_card",
                "id": "ead69420-a4c8-47f5-8d2d-f433e919dfa6",
                "component": "combo_piece",
                "name": "Mirrorpool",
                "type_line": "Land",
                "uri": "https://api.scryfall.com/cards/ead69420-a4c8-47f5-8d2d-f433e919dfa6"
            },
            {
                "object": "related_card",
                "id": "f277c54a-7658-4ef0-ab73-fdd614f45369",
                "component": "combo_piece",
                "name": "Warchief Giant",
                "type_line": "Creature — Giant Warrior",
                "uri": "https://api.scryfall.com/cards/f277c54a-7658-4ef0-ab73-fdd614f45369"
            },
            {
                "object": "related_card",
                "id": "a95420bb-bb7e-4812-9d81-96088f0fc730",
                "component": "combo_piece",
                "name": "Jackal, Genius Geneticist",
                "type_line": "Legendary Creature — Human Scientist Villain",
                "uri": "https://api.scryfall.com/cards/a95420bb-bb7e-4812-9d81-96088f0fc730"
            },
            {
                "object": "related_card",
                "id": "de8f21c1-28fe-4c80-9b88-cc89a51ff9d8",
                "component": "combo_piece",
                "name": "Kangee's Lieutenant",
                "type_line": "Creature — Bird Soldier",
                "uri": "https://api.scryfall.com/cards/de8f21c1-28fe-4c80-9b88-cc89a51ff9d8"
            },
            {
                "object": "related_card",
                "id": "a5d981dc-7732-405d-87b7-4c02e9694260",
                "component": "combo_piece",
                "name": "Saheeli, the Sun's Brilliance",
                "type_line": "Legendary Creature — Human Artificer",
                "uri": "https://api.scryfall.com/cards/a5d981dc-7732-405d-87b7-4c02e9694260"
            },
            {
                "object": "related_card",
                "id": "5d732069-5c97-4bd3-a290-e7bd44fbacb1",
                "component": "combo_piece",
                "name": "Firbolg Flutist",
                "type_line": "Creature — Giant Bard",
                "uri": "https://api.scryfall.com/cards/5d732069-5c97-4bd3-a290-e7bd44fbacb1"
            },
            {
                "object": "related_card",
                "id": "e1e6abc9-25b2-4d51-b519-2525079eab51",
                "component": "combo_piece",
                "name": "Self-Reflection",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/e1e6abc9-25b2-4d51-b519-2525079eab51"
            },
            {
                "object": "related_card",
                "id": "b368c7f9-1f94-481e-9ec3-7f79f99e1d55",
                "component": "combo_piece",
                "name": "Heat Shimmer",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/b368c7f9-1f94-481e-9ec3-7f79f99e1d55"
            },
            {
                "object": "related_card",
                "id": "72549b49-4eca-4852-b145-f4bb18e2d7cb",
                "component": "combo_piece",
                "name": "Bramble Sovereign",
                "type_line": "Creature — Dryad",
                "uri": "https://api.scryfall.com/cards/72549b49-4eca-4852-b145-f4bb18e2d7cb"
            },
            {
                "object": "related_card",
                "id": "3ed42df6-ff3e-4e7d-9e8c-0e610af08110",
                "component": "combo_piece",
                "name": "Saheeli Rai",
                "type_line": "Legendary Planeswalker — Saheeli",
                "uri": "https://api.scryfall.com/cards/3ed42df6-ff3e-4e7d-9e8c-0e610af08110"
            },
            {
                "object": "related_card",
                "id": "121ab454-3f69-404d-8650-f1e5de94334b",
                "component": "combo_piece",
                "name": "Vesuvan Duplimancy",
                "type_line": "Enchantment",
                "uri": "https://api.scryfall.com/cards/121ab454-3f69-404d-8650-f1e5de94334b"
            },
            {
                "object": "related_card",
                "id": "32009b5b-7b6e-44d5-be7d-cea058ec5df9",
                "component": "combo_piece",
                "name": "Mordor on the March",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/32009b5b-7b6e-44d5-be7d-cea058ec5df9"
            },
            {
                "object": "related_card",
                "id": "04c9c969-4f63-4c16-a1e9-c9a9e05488b1",
                "component": "combo_piece",
                "name": "Leitmotif Composer",
                "type_line": "Creature — Human Bard",
                "uri": "https://api.scryfall.com/cards/04c9c969-4f63-4c16-a1e9-c9a9e05488b1"
            },
            {
                "object": "related_card",
                "id": "477793c6-8c2e-45d7-aa7c-de4c160a2094",
                "component": "combo_piece",
                "name": "Kambal, Profiteering Mayor",
                "type_line": "Legendary Creature — Human Advisor",
                "uri": "https://api.scryfall.com/cards/477793c6-8c2e-45d7-aa7c-de4c160a2094"
            },
            {
                "object": "related_card",
                "id": "eaf56de3-a2c5-476a-9fac-f149e8c3aa3d",
                "component": "combo_piece",
                "name": "Second Harvest",
                "type_line": "Instant",
                "uri": "https://api.scryfall.com/cards/eaf56de3-a2c5-476a-9fac-f149e8c3aa3d"
            },
            {
                "object": "related_card",
                "id": "73f4b12a-aec7-4b6b-b5d5-53ca1c2b7054",
                "component": "combo_piece",
                "name": "Hatchery Sliver",
                "type_line": "Creature — Sliver",
                "uri": "https://api.scryfall.com/cards/73f4b12a-aec7-4b6b-b5d5-53ca1c2b7054"
            },
            {
                "object": "related_card",
                "id": "f91b9955-0186-4784-9d0a-4d3a45450d13",
                "component": "combo_piece",
                "name": "Brigid's Command",
                "type_line": "Kindred Sorcery — Kithkin",
                "uri": "https://api.scryfall.com/cards/f91b9955-0186-4784-9d0a-4d3a45450d13"
            },
            {
                "object": "related_card",
                "id": "bc03cdb6-5ad0-452d-a698-bd19f5ebac83",
                "component": "combo_piece",
                "name": "Hofri Ghostforge",
                "type_line": "Legendary Creature — Dwarf Cleric",
                "uri": "https://api.scryfall.com/cards/bc03cdb6-5ad0-452d-a698-bd19f5ebac83"
            },
            {
                "object": "related_card",
                "id": "9be1fd1f-50e8-4638-a1cf-d67cdd42dc8c",
                "component": "combo_piece",
                "name": "Briarblade Adept",
                "type_line": "Creature — Elf Assassin",
                "uri": "https://api.scryfall.com/cards/9be1fd1f-50e8-4638-a1cf-d67cdd42dc8c"
            },
            {
                "object": "related_card",
                "id": "6a478eaa-2658-49db-965f-db25fc1d720e",
                "component": "combo_piece",
                "name": "Sprouting Phytohydra",
                "type_line": "Creature — Plant Hydra",
                "uri": "https://api.scryfall.com/cards/6a478eaa-2658-49db-965f-db25fc1d720e"
            },
            {
                "object": "related_card",
                "id": "b1126734-d3df-42f0-ba4e-39cbf8f3c4d5",
                "component": "combo_piece",
                "name": "Q, Stacking the Deck",
                "type_line": "Legendary Creature — Q",
                "uri": "https://api.scryfall.com/cards/b1126734-d3df-42f0-ba4e-39cbf8f3c4d5"
            },
            {
                "object": "related_card",
                "id": "d649fca4-caa1-4438-979a-d35c76d3715d",
                "component": "combo_piece",
                "name": "Subterfuge",
                "type_line": "Creature — Elemental Incarnation",
                "uri": "https://api.scryfall.com/cards/d649fca4-caa1-4438-979a-d35c76d3715d"
            },
            {
                "object": "related_card",
                "id": "24c747d6-0b51-42e9-b94c-185bce2dfef1",
                "component": "combo_piece",
                "name": "Abyssal Harvester",
                "type_line": "Creature — Demon Warlock",
                "uri": "https://api.scryfall.com/cards/24c747d6-0b51-42e9-b94c-185bce2dfef1"
            },
            {
                "object": "related_card",
                "id": "b7ea0b25-19e3-4d75-9daa-9110dce7e6fd",
                "component": "combo_piece",
                "name": "Clone Legion",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/b7ea0b25-19e3-4d75-9daa-9110dce7e6fd"
            },
            {
                "object": "related_card",
                "id": "d8d1d52f-2551-4f2e-a752-4332dc5ff1db",
                "component": "combo_piece",
                "name": "Nacatl War-Pride",
                "type_line": "Creature — Cat Warrior",
                "uri": "https://api.scryfall.com/cards/d8d1d52f-2551-4f2e-a752-4332dc5ff1db"
            },
            {
                "object": "related_card",
                "id": "8a7d6d61-9389-424f-8182-8851631bb30a",
                "component": "combo_piece",
                "name": "Urza, Prince of Kroog",
                "type_line": "Legendary Creature — Human Artificer",
                "uri": "https://api.scryfall.com/cards/8a7d6d61-9389-424f-8182-8851631bb30a"
            },
            {
                "object": "related_card",
                "id": "f837b050-70a6-46f0-963d-4badb37a42a1",
                "component": "combo_piece",
                "name": "Mirror Mockery",
                "type_line": "Enchantment — Aura",
                "uri": "https://api.scryfall.com/cards/f837b050-70a6-46f0-963d-4badb37a42a1"
            },
            {
                "object": "related_card",
                "id": "6b407f48-5b78-463e-ace9-3f109a9c55a7",
                "component": "combo_piece",
                "name": "Mirror-Style Master",
                "type_line": "Creature — Human Warrior",
                "uri": "https://api.scryfall.com/cards/6b407f48-5b78-463e-ace9-3f109a9c55a7"
            },
            {
                "object": "related_card",
                "id": "ed22dc33-d3c0-454e-aa41-29b653742964",
                "component": "combo_piece",
                "name": "The Eleventh Hour",
                "type_line": "Enchantment — Saga",
                "uri": "https://api.scryfall.com/cards/ed22dc33-d3c0-454e-aa41-29b653742964"
            },
            {
                "object": "related_card",
                "id": "1aa3f1d6-92e5-4da2-a0e3-2c4df5619e1d",
                "component": "combo_piece",
                "name": "Chief Magistrate of Mercadia",
                "type_line": "Legendary Creature — Human Noble",
                "uri": "https://api.scryfall.com/cards/1aa3f1d6-92e5-4da2-a0e3-2c4df5619e1d"
            },
            {
                "object": "related_card",
                "id": "cf4e9335-06e3-4b27-8fd8-3e44ece89a36",
                "component": "combo_piece",
                "name": "Artificer Class",
                "type_line": "Enchantment — Class",
                "uri": "https://api.scryfall.com/cards/cf4e9335-06e3-4b27-8fd8-3e44ece89a36"
            },
            {
                "object": "related_card",
                "id": "93d1c972-2621-4420-adae-cec1da3f965f",
                "component": "combo_piece",
                "name": "Mimic Vat",
                "type_line": "Artifact",
                "uri": "https://api.scryfall.com/cards/93d1c972-2621-4420-adae-cec1da3f965f"
            },
            {
                "object": "related_card",
                "id": "55a390bc-5675-4555-937b-803cace54da5",
                "component": "combo_piece",
                "name": "Tiamat's Fanatics",
                "type_line": "Creature — Dragon Warrior",
                "uri": "https://api.scryfall.com/cards/55a390bc-5675-4555-937b-803cace54da5"
            },
            {
                "object": "related_card",
                "id": "ca15361f-6bf7-46e7-b83c-308c55fc393f",
                "component": "combo_piece",
                "name": "Hour of Eternity",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/ca15361f-6bf7-46e7-b83c-308c55fc393f"
            },
            {
                "object": "related_card",
                "id": "7354b7ac-ccc7-4473-8492-9ec54415fd66",
                "component": "combo_piece",
                "name": "Phoenix Fleet Airship",
                "type_line": "Artifact — Vehicle",
                "uri": "https://api.scryfall.com/cards/7354b7ac-ccc7-4473-8492-9ec54415fd66"
            },
            {
                "object": "related_card",
                "id": "b4bba140-5c06-4542-9ae0-b2517104ab7c",
                "component": "combo_piece",
                "name": "Back from the Brink",
                "type_line": "Enchantment",
                "uri": "https://api.scryfall.com/cards/b4bba140-5c06-4542-9ae0-b2517104ab7c"
            },
            {
                "object": "related_card",
                "id": "7739e96e-8aa1-4d08-bfc1-5b8bb58422a6",
                "component": "combo_piece",
                "name": "Adagia, Windswept Bastion",
                "type_line": "Land — Planet",
                "uri": "https://api.scryfall.com/cards/7739e96e-8aa1-4d08-bfc1-5b8bb58422a6"
            },
            {
                "object": "related_card",
                "id": "348f80f6-a5e2-4c01-a368-1ce935af8212",
                "component": "combo_piece",
                "name": "Runo Stromkirk // Krothuss, Lord of the Deep",
                "type_line": "Legendary Creature — Vampire Cleric // Legendary Creature — Kraken Horror",
                "uri": "https://api.scryfall.com/cards/348f80f6-a5e2-4c01-a368-1ce935af8212"
            },
            {
                "object": "related_card",
                "id": "cbf633e4-8d57-4357-b1c6-e4cf91ebecb3",
                "component": "combo_piece",
                "name": "Thrill-Kill Disciple",
                "type_line": "Creature — Human Mercenary",
                "uri": "https://api.scryfall.com/cards/cbf633e4-8d57-4357-b1c6-e4cf91ebecb3"
            },
            {
                "object": "related_card",
                "id": "813ce895-959c-46b1-82c8-48b73a681dbb",
                "component": "combo_piece",
                "name": "Eumidian Wastewaker",
                "type_line": "Creature — Insect Cleric",
                "uri": "https://api.scryfall.com/cards/813ce895-959c-46b1-82c8-48b73a681dbb"
            },
            {
                "object": "related_card",
                "id": "556f7cc0-0fcb-4022-8a2d-9aebe889c891",
                "component": "combo_piece",
                "name": "Dance of Many",
                "type_line": "Enchantment",
                "uri": "https://api.scryfall.com/cards/556f7cc0-0fcb-4022-8a2d-9aebe889c891"
            },
            {
                "object": "related_card",
                "id": "fe153c49-da2d-42b0-a6d1-77508b0fe8a9",
                "component": "combo_piece",
                "name": "Followed Footsteps",
                "type_line": "Enchantment — Aura",
                "uri": "https://api.scryfall.com/cards/fe153c49-da2d-42b0-a6d1-77508b0fe8a9"
            },
            {
                "object": "related_card",
                "id": "23a80f71-ec33-4456-8aa9-90ec60c513cb",
                "component": "combo_piece",
                "name": "Dollhouse of Horrors",
                "type_line": "Artifact",
                "uri": "https://api.scryfall.com/cards/23a80f71-ec33-4456-8aa9-90ec60c513cb"
            },
            {
                "object": "related_card",
                "id": "00541f77-f1ca-4de5-b080-de2dcdfe17e7",
                "component": "combo_piece",
                "name": "Cadric, Soul Kindler",
                "type_line": "Legendary Creature — Dwarf Wizard",
                "uri": "https://api.scryfall.com/cards/00541f77-f1ca-4de5-b080-de2dcdfe17e7"
            },
            {
                "object": "related_card",
                "id": "06425615-6c10-4766-8128-a1a09a35649d",
                "component": "combo_piece",
                "name": "Echo Chamber",
                "type_line": "Artifact",
                "uri": "https://api.scryfall.com/cards/06425615-6c10-4766-8128-a1a09a35649d"
            },
            {
                "object": "related_card",
                "id": "5b00ba77-e409-4410-a47a-7fd0a81b27f1",
                "component": "combo_piece",
                "name": "Miss Highwater",
                "type_line": "Legendary Creature — Demon Advisor",
                "uri": "https://api.scryfall.com/cards/5b00ba77-e409-4410-a47a-7fd0a81b27f1"
            },
            {
                "object": "related_card",
                "id": "75db3c02-7a03-4de5-a70e-220777227dd3",
                "component": "combo_piece",
                "name": "Scion of Calamity",
                "type_line": "Creature — Dinosaur",
                "uri": "https://api.scryfall.com/cards/75db3c02-7a03-4de5-a70e-220777227dd3"
            },
            {
                "object": "related_card",
                "id": "a41e21ba-0165-41a7-acbf-9bcaf3095e03",
                "component": "combo_piece",
                "name": "Jaxis, the Troublemaker",
                "type_line": "Legendary Creature — Human Warrior",
                "uri": "https://api.scryfall.com/cards/a41e21ba-0165-41a7-acbf-9bcaf3095e03"
            },
            {
                "object": "related_card",
                "id": "f0b75745-08a8-432c-9175-d39a92406b3d",
                "component": "combo_piece",
                "name": "Quasiduplicate",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/f0b75745-08a8-432c-9175-d39a92406b3d"
            },
            {
                "object": "related_card",
                "id": "ebb0070f-8686-4127-91c3-4f1488e2d995",
                "component": "combo_piece",
                "name": "Tempt with Reflections",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/ebb0070f-8686-4127-91c3-4f1488e2d995"
            },
            {
                "object": "related_card",
                "id": "d03bfee6-bbec-494d-8117-5ab11e7cffbe",
                "component": "combo_piece",
                "name": "Fathom Fleet Swordjack",
                "type_line": "Creature — Orc Pirate",
                "uri": "https://api.scryfall.com/cards/d03bfee6-bbec-494d-8117-5ab11e7cffbe"
            },
            {
                "object": "related_card",
                "id": "5924c01f-2815-4e37-b700-3ba6cc81e0e4",
                "component": "combo_piece",
                "name": "Ashling, the Limitless",
                "type_line": "Legendary Creature — Elemental Sorcerer",
                "uri": "https://api.scryfall.com/cards/5924c01f-2815-4e37-b700-3ba6cc81e0e4"
            },
            {
                "object": "related_card",
                "id": "a8d09d18-5f82-4007-ba82-336cb429bcbf",
                "component": "combo_piece",
                "name": "Genestealer Patriarch",
                "type_line": "Creature — Tyranid",
                "uri": "https://api.scryfall.com/cards/a8d09d18-5f82-4007-ba82-336cb429bcbf"
            },
            {
                "object": "related_card",
                "id": "7f878e32-c959-4baa-9801-e93b0a76dc67",
                "component": "combo_piece",
                "name": "Duke Ulder Ravengard",
                "type_line": "Legendary Creature — Human Noble Soldier",
                "uri": "https://api.scryfall.com/cards/7f878e32-c959-4baa-9801-e93b0a76dc67"
            },
            {
                "object": "related_card",
                "id": "fc5fcb5e-091e-4f47-9c74-9e187a9e0e5d",
                "component": "combo_piece",
                "name": "Redoubled Stormsinger",
                "type_line": "Creature — Orc Wizard",
                "uri": "https://api.scryfall.com/cards/fc5fcb5e-091e-4f47-9c74-9e187a9e0e5d"
            },
            {
                "object": "related_card",
                "id": "6890e414-d7e1-4320-924c-083e65a2ae72",
                "component": "combo_piece",
                "name": "Dual Nature",
                "type_line": "Enchantment",
                "uri": "https://api.scryfall.com/cards/6890e414-d7e1-4320-924c-083e65a2ae72"
            },
            {
                "object": "related_card",
                "id": "aa97df52-1ae7-4cfe-842a-1b13deef00ae",
                "component": "combo_piece",
                "name": "Zndrsplt's Judgment",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/aa97df52-1ae7-4cfe-842a-1b13deef00ae"
            },
            {
                "object": "related_card",
                "id": "25ecd453-64de-4cb2-9766-5e4bf13724fd",
                "component": "combo_piece",
                "name": "Impostor Syndrome",
                "type_line": "Enchantment",
                "uri": "https://api.scryfall.com/cards/25ecd453-64de-4cb2-9766-5e4bf13724fd"
            },
            {
                "object": "related_card",
                "id": "96a12028-cf12-4d3d-af5f-a161cb2b7d97",
                "component": "combo_piece",
                "name": "Elda, Conjurer of Spectacle",
                "type_line": "Legendary Creature — Human Wizard",
                "uri": "https://api.scryfall.com/cards/96a12028-cf12-4d3d-af5f-a161cb2b7d97"
            },
            {
                "object": "related_card",
                "id": "86d34cbf-e424-461a-adf3-003d556a7859",
                "component": "combo_piece",
                "name": "Jace, Mirror Mage",
                "type_line": "Legendary Planeswalker — Jace",
                "uri": "https://api.scryfall.com/cards/86d34cbf-e424-461a-adf3-003d556a7859"
            },
            {
                "object": "related_card",
                "id": "475bb3b5-b648-460c-b0ea-89ecfe0ff226",
                "component": "combo_piece",
                "name": "Replication Specialist",
                "type_line": "Creature — Moonfolk Artificer",
                "uri": "https://api.scryfall.com/cards/475bb3b5-b648-460c-b0ea-89ecfe0ff226"
            },
            {
                "object": "related_card",
                "id": "78332c23-4d73-4aec-b3fc-2d6340a03f1c",
                "component": "combo_piece",
                "name": "Hunted by The Family",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/78332c23-4d73-4aec-b3fc-2d6340a03f1c"
            },
            {
                "object": "related_card",
                "id": "d9e8f74a-fb7d-4291-b3c0-72c1796f3c70",
                "component": "combo_piece",
                "name": "Impulsive Pilferer",
                "type_line": "Creature — Goblin Pirate",
                "uri": "https://api.scryfall.com/cards/d9e8f74a-fb7d-4291-b3c0-72c1796f3c70"
            },
            {
                "object": "related_card",
                "id": "ba946cfb-a729-406b-be35-0defaf95283e",
                "component": "combo_piece",
                "name": "Arcane Artisan",
                "type_line": "Creature — Human Wizard",
                "uri": "https://api.scryfall.com/cards/ba946cfb-a729-406b-be35-0defaf95283e"
            },
            {
                "object": "related_card",
                "id": "6c8cefaa-d005-4b9c-a2b0-90ed97f3157f",
                "component": "combo_piece",
                "name": "Faerie Artisans",
                "type_line": "Creature — Faerie Artificer",
                "uri": "https://api.scryfall.com/cards/6c8cefaa-d005-4b9c-a2b0-90ed97f3157f"
            },
            {
                "object": "related_card",
                "id": "a470882a-6659-4333-9bfb-06ca3dcc8309",
                "component": "combo_piece",
                "name": "Supplant Form",
                "type_line": "Instant",
                "uri": "https://api.scryfall.com/cards/a470882a-6659-4333-9bfb-06ca3dcc8309"
            },
            {
                "object": "related_card",
                "id": "55b83dc3-7235-4aef-85f0-35193de21d1e",
                "component": "combo_piece",
                "name": "Spider-Verse",
                "type_line": "Enchantment",
                "uri": "https://api.scryfall.com/cards/55b83dc3-7235-4aef-85f0-35193de21d1e"
            },
            {
                "object": "related_card",
                "id": "e8cac4a6-56d1-443c-b0ec-522abeaf444e",
                "component": "combo_piece",
                "name": "Prototype Portal",
                "type_line": "Artifact",
                "uri": "https://api.scryfall.com/cards/e8cac4a6-56d1-443c-b0ec-522abeaf444e"
            },
            {
                "object": "related_card",
                "id": "97234ebd-0539-4f21-86f2-50bd78aeff1c",
                "component": "combo_piece",
                "name": "Biowaste Blob",
                "type_line": "Creature — Ooze",
                "uri": "https://api.scryfall.com/cards/97234ebd-0539-4f21-86f2-50bd78aeff1c"
            },
            {
                "object": "related_card",
                "id": "f7c518b6-0d0d-4f44-9fa0-4e82697de55a",
                "component": "combo_piece",
                "name": "Sygg's Command",
                "type_line": "Kindred Sorcery — Merfolk",
                "uri": "https://api.scryfall.com/cards/f7c518b6-0d0d-4f44-9fa0-4e82697de55a"
            },
            {
                "object": "related_card",
                "id": "bb32c875-3c36-4507-bc75-cd93a12b1298",
                "component": "combo_piece",
                "name": "Grub's Command",
                "type_line": "Kindred Sorcery — Goblin",
                "uri": "https://api.scryfall.com/cards/bb32c875-3c36-4507-bc75-cd93a12b1298"
            },
            {
                "object": "related_card",
                "id": "83f27410-bd9a-465d-b6b3-7ca0e4019caa",
                "component": "combo_piece",
                "name": "Chandra, Flameshaper",
                "type_line": "Legendary Planeswalker — Chandra",
                "uri": "https://api.scryfall.com/cards/83f27410-bd9a-465d-b6b3-7ca0e4019caa"
            },
            {
                "object": "related_card",
                "id": "decf8d08-a4e4-4a5d-91d7-102596b30cb5",
                "component": "combo_piece",
                "name": "Bloodforged Battle-Axe",
                "type_line": "Artifact — Equipment",
                "uri": "https://api.scryfall.com/cards/decf8d08-a4e4-4a5d-91d7-102596b30cb5"
            },
            {
                "object": "related_card",
                "id": "c83e860a-6dd5-4522-8b2b-b730934f59f7",
                "component": "combo_piece",
                "name": "Battle for Bretagard",
                "type_line": "Enchantment — Saga",
                "uri": "https://api.scryfall.com/cards/c83e860a-6dd5-4522-8b2b-b730934f59f7"
            },
            {
                "object": "related_card",
                "id": "758eefba-ff86-4f2f-9764-3a4a491d8af2",
                "component": "combo_piece",
                "name": "The Jolly Balloon Man",
                "type_line": "Legendary Creature — Human Clown",
                "uri": "https://api.scryfall.com/cards/758eefba-ff86-4f2f-9764-3a4a491d8af2"
            },
            {
                "object": "related_card",
                "id": "8d2138bd-da85-46af-8f22-fe8b737f6080",
                "component": "combo_piece",
                "name": "Shelob, Child of Ungoliant",
                "type_line": "Legendary Creature — Spider Demon",
                "uri": "https://api.scryfall.com/cards/8d2138bd-da85-46af-8f22-fe8b737f6080"
            },
            {
                "object": "related_card",
                "id": "95932b1b-f59b-4a42-a08f-3eeb783fdb8b",
                "component": "combo_piece",
                "name": "Helm of the Host",
                "type_line": "Legendary Artifact — Equipment",
                "uri": "https://api.scryfall.com/cards/95932b1b-f59b-4a42-a08f-3eeb783fdb8b"
            },
            {
                "object": "related_card",
                "id": "85c863ef-b266-410d-87b3-ced791f99966",
                "component": "combo_piece",
                "name": "Twinflame",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/85c863ef-b266-410d-87b3-ced791f99966"
            },
            {
                "object": "related_card",
                "id": "972afa84-dbae-462c-a264-a64580bfe9ff",
                "component": "combo_piece",
                "name": "Rally the Galadhrim",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/972afa84-dbae-462c-a264-a64580bfe9ff"
            },
            {
                "object": "related_card",
                "id": "63a7a0ec-2e71-4a32-bed8-dfcf1c48b8ba",
                "component": "combo_piece",
                "name": "Tawnos, Solemn Survivor",
                "type_line": "Legendary Creature — Human Artificer",
                "uri": "https://api.scryfall.com/cards/63a7a0ec-2e71-4a32-bed8-dfcf1c48b8ba"
            },
            {
                "object": "related_card",
                "id": "c1855a4c-c7d1-407c-b134-4c43968cbdd3",
                "component": "combo_piece",
                "name": "Blastoneuron",
                "type_line": "Creature — Jellyfish Leech",
                "uri": "https://api.scryfall.com/cards/c1855a4c-c7d1-407c-b134-4c43968cbdd3"
            },
            {
                "object": "related_card",
                "id": "99ad63c7-0686-4f20-bc81-7b06df2bcb4a",
                "component": "combo_piece",
                "name": "Miirym, Sentinel Wyrm",
                "type_line": "Legendary Creature — Dragon Spirit",
                "uri": "https://api.scryfall.com/cards/99ad63c7-0686-4f20-bc81-7b06df2bcb4a"
            },
            {
                "object": "related_card",
                "id": "e76b3351-cb59-402a-81cc-ed7dd7b816cc",
                "component": "combo_piece",
                "name": "Progenitor Mimic",
                "type_line": "Creature — Shapeshifter",
                "uri": "https://api.scryfall.com/cards/e76b3351-cb59-402a-81cc-ed7dd7b816cc"
            },
            {
                "object": "related_card",
                "id": "2115c141-f2fb-4bfd-a8b5-2943bad9f418",
                "component": "token",
                "name": "Copy",
                "type_line": "Token",
                "uri": "https://api.scryfall.com/cards/2115c141-f2fb-4bfd-a8b5-2943bad9f418"
            },
            {
                "object": "related_card",
                "id": "301b3ef7-bb89-4479-ae15-e003cd8a5976",
                "component": "combo_piece",
                "name": "Lamentation",
                "type_line": "Creature — Elemental Incarnation",
                "uri": "https://api.scryfall.com/cards/301b3ef7-bb89-4479-ae15-e003cd8a5976"
            },
            {
                "object": "related_card",
                "id": "0ad198cb-32e5-4e3e-9581-d764ca6a8983",
                "component": "combo_piece",
                "name": "Springheart Nantuko",
                "type_line": "Enchantment Creature — Insect Monk",
                "uri": "https://api.scryfall.com/cards/0ad198cb-32e5-4e3e-9581-d764ca6a8983"
            },
            {
                "object": "related_card",
                "id": "9ecb06fa-2d75-4670-96e3-cd5d5e150528",
                "component": "combo_piece",
                "name": "Multiversal Recruitment",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/9ecb06fa-2d75-4670-96e3-cd5d5e150528"
            },
            {
                "object": "related_card",
                "id": "08bdf8ea-e3a7-4121-805a-417361c8d58d",
                "component": "combo_piece",
                "name": "Cybermen Squadron",
                "type_line": "Artifact Creature — Cyberman",
                "uri": "https://api.scryfall.com/cards/08bdf8ea-e3a7-4121-805a-417361c8d58d"
            },
            {
                "object": "related_card",
                "id": "0d550977-3c66-4f50-8515-ff7726cf8f2a",
                "component": "combo_piece",
                "name": "Delina, Wild Mage",
                "type_line": "Legendary Creature — Elf Shaman",
                "uri": "https://api.scryfall.com/cards/0d550977-3c66-4f50-8515-ff7726cf8f2a"
            },
            {
                "object": "related_card",
                "id": "e6550f81-16d2-4e53-af98-1f7231c1491f",
                "component": "combo_piece",
                "name": "Sauron, the Necromancer",
                "type_line": "Legendary Creature — Avatar Horror",
                "uri": "https://api.scryfall.com/cards/e6550f81-16d2-4e53-af98-1f7231c1491f"
            },
            {
                "object": "related_card",
                "id": "893b22a7-b46c-4473-8d88-11ddf4406af1",
                "component": "combo_piece",
                "name": "Giant Adephage",
                "type_line": "Creature — Insect",
                "uri": "https://api.scryfall.com/cards/893b22a7-b46c-4473-8d88-11ddf4406af1"
            },
            {
                "object": "related_card",
                "id": "bf333864-1299-43a4-a03f-5df98b7498e8",
                "component": "combo_piece",
                "name": "Esika's Chariot",
                "type_line": "Legendary Artifact — Vehicle",
                "uri": "https://api.scryfall.com/cards/bf333864-1299-43a4-a03f-5df98b7498e8"
            },
            {
                "object": "related_card",
                "id": "4b717f04-4162-4d80-a739-5d848481d2bf",
                "component": "combo_piece",
                "name": "Invasion of Alara // Awaken the Maelstrom",
                "type_line": "Battle — Siege // Sorcery",
                "uri": "https://api.scryfall.com/cards/4b717f04-4162-4d80-a739-5d848481d2bf"
            },
            {
                "object": "related_card",
                "id": "fffc85fb-1a40-4f83-a36e-cec0b7be658a",
                "component": "combo_piece",
                "name": "Aggressive Biomancy",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/fffc85fb-1a40-4f83-a36e-cec0b7be658a"
            },
            {
                "object": "related_card",
                "id": "bbbbe4ce-d6a6-428d-aeee-1c316f358777",
                "component": "combo_piece",
                "name": "Felhide Spiritbinder",
                "type_line": "Creature — Minotaur Shaman",
                "uri": "https://api.scryfall.com/cards/bbbbe4ce-d6a6-428d-aeee-1c316f358777"
            },
            {
                "object": "related_card",
                "id": "75046d32-fb0b-4c25-9ffd-53db64ff6c9e",
                "component": "combo_piece",
                "name": "Echo Storm",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/75046d32-fb0b-4c25-9ffd-53db64ff6c9e"
            },
            {
                "object": "related_card",
                "id": "5a6ceaeb-8bdd-4b1e-82e9-1856e5d14802",
                "component": "combo_piece",
                "name": "Kaya, Intangible Slayer",
                "type_line": "Legendary Planeswalker — Kaya",
                "uri": "https://api.scryfall.com/cards/5a6ceaeb-8bdd-4b1e-82e9-1856e5d14802"
            },
            {
                "object": "related_card",
                "id": "a3f8996b-bb80-4722-9b47-3b54472155e0",
                "component": "combo_piece",
                "name": "Leonardo da Vinci",
                "type_line": "Legendary Creature — Human Artificer",
                "uri": "https://api.scryfall.com/cards/a3f8996b-bb80-4722-9b47-3b54472155e0"
            },
            {
                "object": "related_card",
                "id": "86b0bfca-8bd7-42b5-a84e-6772b710edd5",
                "component": "combo_piece",
                "name": "Molten Duplication",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/86b0bfca-8bd7-42b5-a84e-6772b710edd5"
            },
            {
                "object": "related_card",
                "id": "b2c47d36-f158-4aab-a814-470b5228bc95",
                "component": "combo_piece",
                "name": "Kinsbaile Courier",
                "type_line": "Creature — Kithkin Soldier",
                "uri": "https://api.scryfall.com/cards/b2c47d36-f158-4aab-a814-470b5228bc95"
            },
            {
                "object": "related_card",
                "id": "a44771a2-899e-4259-af49-4993f8a5865b",
                "component": "combo_piece",
                "name": "Auton Soldier",
                "type_line": "Artifact Creature — Alien Soldier",
                "uri": "https://api.scryfall.com/cards/a44771a2-899e-4259-af49-4993f8a5865b"
            },
            {
                "object": "related_card",
                "id": "6f114552-e33b-42c0-a27a-eb1a08646d88",
                "component": "combo_piece",
                "name": "Mirror March",
                "type_line": "Enchantment",
                "uri": "https://api.scryfall.com/cards/6f114552-e33b-42c0-a27a-eb1a08646d88"
            },
            {
                "object": "related_card",
                "id": "312591ec-436d-40e5-805e-e78e6a63096d",
                "component": "combo_piece",
                "name": "Schema Thief",
                "type_line": "Creature — Vedalken Rogue Artificer",
                "uri": "https://api.scryfall.com/cards/312591ec-436d-40e5-805e-e78e6a63096d"
            },
            {
                "object": "related_card",
                "id": "54a5deb8-7439-40b2-84bc-95dbde805d22",
                "component": "combo_piece",
                "name": "Worldwalker Helm",
                "type_line": "Artifact",
                "uri": "https://api.scryfall.com/cards/54a5deb8-7439-40b2-84bc-95dbde805d22"
            },
            {
                "object": "related_card",
                "id": "2f83cd63-92a1-441f-8642-a9f376ae1d2d",
                "component": "combo_piece",
                "name": "Feather, Radiant Arbiter",
                "type_line": "Legendary Creature — Angel",
                "uri": "https://api.scryfall.com/cards/2f83cd63-92a1-441f-8642-a9f376ae1d2d"
            },
            {
                "object": "related_card",
                "id": "d7951636-0969-4157-a9a5-96f86f61524c",
                "component": "combo_piece",
                "name": "Securitron Squadron",
                "type_line": "Artifact Creature — Robot",
                "uri": "https://api.scryfall.com/cards/d7951636-0969-4157-a9a5-96f86f61524c"
            },
            {
                "object": "related_card",
                "id": "d298cb23-e025-4284-865e-0e55e115e69f",
                "component": "combo_piece",
                "name": "Parallel Evolution",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/d298cb23-e025-4284-865e-0e55e115e69f"
            },
            {
                "object": "related_card",
                "id": "182e6da3-a356-43f0-9ce7-6e48c4b43ff0",
                "component": "combo_piece",
                "name": "Ashling's Command",
                "type_line": "Kindred Instant — Elemental",
                "uri": "https://api.scryfall.com/cards/182e6da3-a356-43f0-9ce7-6e48c4b43ff0"
            },
            {
                "object": "related_card",
                "id": "f5def75a-f511-42e8-a652-7de4abfbd968",
                "component": "combo_piece",
                "name": "Human—Time Lord Meta-Crisis",
                "type_line": "Phenomenon",
                "uri": "https://api.scryfall.com/cards/f5def75a-f511-42e8-a652-7de4abfbd968"
            },
            {
                "object": "related_card",
                "id": "5ca10af3-62e9-4b2b-a1a7-967e4a5321fe",
                "component": "combo_piece",
                "name": "Nalfeshnee",
                "type_line": "Creature — Beast Demon",
                "uri": "https://api.scryfall.com/cards/5ca10af3-62e9-4b2b-a1a7-967e4a5321fe"
            },
            {
                "object": "related_card",
                "id": "ff4185a8-7751-4c92-8d09-4b321b490565",
                "component": "combo_piece",
                "name": "Hammers of Moradin",
                "type_line": "Creature — Dwarf Cleric",
                "uri": "https://api.scryfall.com/cards/ff4185a8-7751-4c92-8d09-4b321b490565"
            },
            {
                "object": "related_card",
                "id": "b43d2018-91c0-4ff5-a61e-1169fea4c5a9",
                "component": "combo_piece",
                "name": "Thousand-Faced Shadow",
                "type_line": "Creature — Human Ninja",
                "uri": "https://api.scryfall.com/cards/b43d2018-91c0-4ff5-a61e-1169fea4c5a9"
            },
            {
                "object": "related_card",
                "id": "c5f1c77c-07e6-4886-9b71-b556642f31cf",
                "component": "combo_piece",
                "name": "Anikthea, Hand of Erebos",
                "type_line": "Legendary Enchantment Creature — Demigod",
                "uri": "https://api.scryfall.com/cards/c5f1c77c-07e6-4886-9b71-b556642f31cf"
            },
            {
                "object": "related_card",
                "id": "54624bfc-7f6b-4959-87e9-0c16a9dd848f",
                "component": "combo_piece",
                "name": "Cabaretti Confluence",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/54624bfc-7f6b-4959-87e9-0c16a9dd848f"
            },
            {
                "object": "related_card",
                "id": "90dc4122-4f7a-4d9f-8427-de36e3e8a913",
                "component": "combo_piece",
                "name": "Elvish Hydromancer",
                "type_line": "Creature — Elf Wizard",
                "uri": "https://api.scryfall.com/cards/90dc4122-4f7a-4d9f-8427-de36e3e8a913"
            },
            {
                "object": "related_card",
                "id": "916d3e31-3243-47b3-b7d2-ce9a6dd47aba",
                "component": "combo_piece",
                "name": "Muddle, the Ever-Changing",
                "type_line": "Legendary Creature — Elemental Otter Shapeshifter",
                "uri": "https://api.scryfall.com/cards/916d3e31-3243-47b3-b7d2-ce9a6dd47aba"
            },
            {
                "object": "related_card",
                "id": "47af882d-2036-4b66-bff0-31b7b8b89749",
                "component": "combo_piece",
                "name": "Ardyn, the Usurper",
                "type_line": "Legendary Creature — Elder Human Noble",
                "uri": "https://api.scryfall.com/cards/47af882d-2036-4b66-bff0-31b7b8b89749"
            },
            {
                "object": "related_card",
                "id": "78f81f7d-6c79-4912-a830-43479321a900",
                "component": "combo_piece",
                "name": "Venser, Fervent Forger",
                "type_line": "Legendary Creature — Human Sorcerer",
                "uri": "https://api.scryfall.com/cards/78f81f7d-6c79-4912-a830-43479321a900"
            },
            {
                "object": "related_card",
                "id": "2a1bcd5b-c145-4891-a6a5-8651841acedf",
                "component": "combo_piece",
                "name": "Broodmate Tyrant",
                "type_line": "Creature — Dragon",
                "uri": "https://api.scryfall.com/cards/2a1bcd5b-c145-4891-a6a5-8651841acedf"
            },
            {
                "object": "related_card",
                "id": "5a8a35fa-d1cb-4dfd-860d-23edbfcfb1f4",
                "component": "combo_piece",
                "name": "Blade of Selves",
                "type_line": "Artifact — Equipment",
                "uri": "https://api.scryfall.com/cards/5a8a35fa-d1cb-4dfd-860d-23edbfcfb1f4"
            },
            {
                "object": "related_card",
                "id": "beb6fa82-0b01-457f-9d74-288241d63424",
                "component": "combo_piece",
                "name": "I Am Never Alone",
                "type_line": "Scheme",
                "uri": "https://api.scryfall.com/cards/beb6fa82-0b01-457f-9d74-288241d63424"
            },
            {
                "object": "related_card",
                "id": "2e390f8e-1dd5-4383-83f5-45f20f18d410",
                "component": "combo_piece",
                "name": "Esix, Fractal Bloom",
                "type_line": "Legendary Creature — Fractal",
                "uri": "https://api.scryfall.com/cards/2e390f8e-1dd5-4383-83f5-45f20f18d410"
            },
            {
                "object": "related_card",
                "id": "29306076-b48b-4dd5-959f-12e7a38b3800",
                "component": "combo_piece",
                "name": "Cackling Counterpart",
                "type_line": "Instant",
                "uri": "https://api.scryfall.com/cards/29306076-b48b-4dd5-959f-12e7a38b3800"
            },
            {
                "object": "related_card",
                "id": "a0348c3f-e2b5-4d8e-968d-3d9c4f109dc4",
                "component": "combo_piece",
                "name": "Sphinx of False Conclusions",
                "type_line": "Creature — Sphinx Illusion",
                "uri": "https://api.scryfall.com/cards/a0348c3f-e2b5-4d8e-968d-3d9c4f109dc4"
            },
            {
                "object": "related_card",
                "id": "b34cdeff-f749-4609-93c8-21608106d099",
                "component": "combo_piece",
                "name": "God-Pharaoh's Gift",
                "type_line": "Artifact",
                "uri": "https://api.scryfall.com/cards/b34cdeff-f749-4609-93c8-21608106d099"
            },
            {
                "object": "related_card",
                "id": "7a816daf-3244-420f-a10d-b31ebf04f12a",
                "component": "combo_piece",
                "name": "Ulalek, Fused Atrocity",
                "type_line": "Legendary Creature — Eldrazi",
                "uri": "https://api.scryfall.com/cards/7a816daf-3244-420f-a10d-b31ebf04f12a"
            },
            {
                "object": "related_card",
                "id": "2c860c5d-18eb-4007-be97-eb8a55d4e119",
                "component": "combo_piece",
                "name": "Cleaver Skaab",
                "type_line": "Creature — Zombie Horror",
                "uri": "https://api.scryfall.com/cards/2c860c5d-18eb-4007-be97-eb8a55d4e119"
            },
            {
                "object": "related_card",
                "id": "670fbc63-4c9b-4e57-b53e-4ca4d7a224ba",
                "component": "combo_piece",
                "name": "Astral Dragon",
                "type_line": "Creature — Dragon",
                "uri": "https://api.scryfall.com/cards/670fbc63-4c9b-4e57-b53e-4ca4d7a224ba"
            },
            {
                "object": "related_card",
                "id": "d5f68c73-4794-4659-b494-edf89105beab",
                "component": "combo_piece",
                "name": "Spitting Image",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/d5f68c73-4794-4659-b494-edf89105beab"
            },
            {
                "object": "related_card",
                "id": "8ec4694a-ac36-497c-a3f4-09d3f69939fe",
                "component": "combo_piece",
                "name": "Kiki-Jiki, Mirror Breaker",
                "type_line": "Legendary Creature — Goblin Shaman",
                "uri": "https://api.scryfall.com/cards/8ec4694a-ac36-497c-a3f4-09d3f69939fe"
            },
            {
                "object": "related_card",
                "id": "e6498b64-7178-43e1-b317-0ad03f894db3",
                "component": "combo_piece",
                "name": "Lorehold Archivist // Restore Relic",
                "type_line": "Creature — Dwarf Artificer // Sorcery",
                "uri": "https://api.scryfall.com/cards/e6498b64-7178-43e1-b317-0ad03f894db3"
            },
            {
                "object": "related_card",
                "id": "a1b1ddd5-bcd6-437e-a713-c3e3873bd5a4",
                "component": "combo_piece",
                "name": "Séance",
                "type_line": "Enchantment",
                "uri": "https://api.scryfall.com/cards/a1b1ddd5-bcd6-437e-a713-c3e3873bd5a4"
            },
            {
                "object": "related_card",
                "id": "2418e448-039a-4786-9dec-fcd9e17520a4",
                "component": "combo_piece",
                "name": "Irenicus's Vile Duplication",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/2418e448-039a-4786-9dec-fcd9e17520a4"
            },
            {
                "object": "related_card",
                "id": "595332bf-6d3d-4240-974c-f87832954068",
                "component": "combo_piece",
                "name": "Repudiate // Replicate",
                "type_line": "Instant // Sorcery",
                "uri": "https://api.scryfall.com/cards/595332bf-6d3d-4240-974c-f87832954068"
            },
            {
                "object": "related_card",
                "id": "a132dc3e-4920-4eaa-8bda-242e08dd67d2",
                "component": "combo_piece",
                "name": "Ob Nixilis, the Adversary",
                "type_line": "Legendary Planeswalker — Nixilis",
                "uri": "https://api.scryfall.com/cards/a132dc3e-4920-4eaa-8bda-242e08dd67d2"
            },
            {
                "object": "related_card",
                "id": "e0dac7de-909f-4b93-84b8-d1fa544b1d39",
                "component": "combo_piece",
                "name": "Ran and Shaw",
                "type_line": "Legendary Creature — Dragon",
                "uri": "https://api.scryfall.com/cards/e0dac7de-909f-4b93-84b8-d1fa544b1d39"
            },
            {
                "object": "related_card",
                "id": "9bcae19c-6363-41f4-b8a5-b9b593c93bf0",
                "component": "combo_piece",
                "name": "Broodbirth Viper",
                "type_line": "Creature — Snake",
                "uri": "https://api.scryfall.com/cards/9bcae19c-6363-41f4-b8a5-b9b593c93bf0"
            },
            {
                "object": "related_card",
                "id": "2bca2cd2-4d4a-44e4-87c3-732692b77921",
                "component": "combo_piece",
                "name": "Flash Photography",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/2bca2cd2-4d4a-44e4-87c3-732692b77921"
            },
            {
                "object": "related_card",
                "id": "087802a2-a1c7-4dd5-af03-89176ec6f0f5",
                "component": "combo_piece",
                "name": "Dreadfeast Demon",
                "type_line": "Creature — Demon",
                "uri": "https://api.scryfall.com/cards/087802a2-a1c7-4dd5-af03-89176ec6f0f5"
            },
            {
                "object": "related_card",
                "id": "1a9318ca-2974-4d3f-8951-205ba3f9c64a",
                "component": "combo_piece",
                "name": "Scouring Swarm",
                "type_line": "Creature — Insect",
                "uri": "https://api.scryfall.com/cards/1a9318ca-2974-4d3f-8951-205ba3f9c64a"
            },
            {
                "object": "related_card",
                "id": "50a6e8fd-180c-40f8-b03b-3b2d5a2c7277",
                "component": "combo_piece",
                "name": "Scute Swarm",
                "type_line": "Creature — Insect",
                "uri": "https://api.scryfall.com/cards/50a6e8fd-180c-40f8-b03b-3b2d5a2c7277"
            },
            {
                "object": "related_card",
                "id": "9385b40f-79a7-4d9c-b253-54587a1f28b4",
                "component": "combo_piece",
                "name": "Stangg, Echo Warrior",
                "type_line": "Legendary Creature — Human Warrior",
                "uri": "https://api.scryfall.com/cards/9385b40f-79a7-4d9c-b253-54587a1f28b4"
            },
            {
                "object": "related_card",
                "id": "6231144c-8d66-4981-9b7a-d4f57aa9f34e",
                "component": "combo_piece",
                "name": "Radiant Performer",
                "type_line": "Creature — Human Wizard",
                "uri": "https://api.scryfall.com/cards/6231144c-8d66-4981-9b7a-d4f57aa9f34e"
            },
            {
                "object": "related_card",
                "id": "740d425c-2c0e-4e30-b8cf-4f699b2f9340",
                "component": "combo_piece",
                "name": "Court of Vantress",
                "type_line": "Enchantment",
                "uri": "https://api.scryfall.com/cards/740d425c-2c0e-4e30-b8cf-4f699b2f9340"
            },
            {
                "object": "related_card",
                "id": "4eb7acc5-ec39-445e-a56f-5b203d7e7a2f",
                "component": "combo_piece",
                "name": "Reg Barclay, Fidgety Fantasist",
                "type_line": "Legendary Creature — Human Artificer",
                "uri": "https://api.scryfall.com/cards/4eb7acc5-ec39-445e-a56f-5b203d7e7a2f"
            },
            {
                "object": "related_card",
                "id": "c52ebf32-15af-4f5b-8c6d-664b3513feea",
                "component": "combo_piece",
                "name": "Osgir, the Reconstructor",
                "type_line": "Legendary Creature — Giant Artificer",
                "uri": "https://api.scryfall.com/cards/c52ebf32-15af-4f5b-8c6d-664b3513feea"
            },
            {
                "object": "related_card",
                "id": "9e5ba99d-d95d-4a3b-b6b6-a5e2589d538e",
                "component": "combo_piece",
                "name": "Fated Infatuation",
                "type_line": "Instant",
                "uri": "https://api.scryfall.com/cards/9e5ba99d-d95d-4a3b-b6b6-a5e2589d538e"
            },
            {
                "object": "related_card",
                "id": "419ac203-d8b9-46df-99a8-65dfcea07ff5",
                "component": "combo_piece",
                "name": "Magus Lucea Kane",
                "type_line": "Legendary Creature — Human Tyranid Wizard",
                "uri": "https://api.scryfall.com/cards/419ac203-d8b9-46df-99a8-65dfcea07ff5"
            },
            {
                "object": "related_card",
                "id": "3dc1ddff-de83-484d-bb02-fab6ede4a015",
                "component": "combo_piece",
                "name": "Spawnwrithe",
                "type_line": "Creature — Elemental",
                "uri": "https://api.scryfall.com/cards/3dc1ddff-de83-484d-bb02-fab6ede4a015"
            },
            {
                "object": "related_card",
                "id": "b17e1dd2-b26d-4169-a6c4-fe4f1e5c8a35",
                "component": "combo_piece",
                "name": "Life of the Party",
                "type_line": "Creature — Elemental",
                "uri": "https://api.scryfall.com/cards/b17e1dd2-b26d-4169-a6c4-fe4f1e5c8a35"
            },
            {
                "object": "related_card",
                "id": "50fa2906-f364-4681-8cf8-1510c7ba749e",
                "component": "combo_piece",
                "name": "Powder Ganger",
                "type_line": "Creature — Human Rogue",
                "uri": "https://api.scryfall.com/cards/50fa2906-f364-4681-8cf8-1510c7ba749e"
            },
            {
                "object": "related_card",
                "id": "78a6d1b2-368d-4c9a-9ad1-2c9e27a4888c",
                "component": "combo_piece",
                "name": "Genasi Enforcers",
                "type_line": "Creature — Elemental Shaman",
                "uri": "https://api.scryfall.com/cards/78a6d1b2-368d-4c9a-9ad1-2c9e27a4888c"
            },
            {
                "object": "related_card",
                "id": "517a2fa0-1f95-4509-ad56-bcba463e625d",
                "component": "combo_piece",
                "name": "Ratadrabik of Urborg",
                "type_line": "Legendary Creature — Zombie Wizard",
                "uri": "https://api.scryfall.com/cards/517a2fa0-1f95-4509-ad56-bcba463e625d"
            },
            {
                "object": "related_card",
                "id": "a0dc6670-9b8a-41d8-bbca-54a881d61c7f",
                "component": "combo_piece",
                "name": "Homunculus Horde",
                "type_line": "Creature — Homunculus",
                "uri": "https://api.scryfall.com/cards/a0dc6670-9b8a-41d8-bbca-54a881d61c7f"
            },
            {
                "object": "related_card",
                "id": "c03c1ad6-3122-4267-80d6-94ecf1ff3884",
                "component": "combo_piece",
                "name": "Nightmare Shepherd",
                "type_line": "Enchantment Creature — Demon",
                "uri": "https://api.scryfall.com/cards/c03c1ad6-3122-4267-80d6-94ecf1ff3884"
            },
            {
                "object": "related_card",
                "id": "86dea688-a84b-4fe2-9c3a-165061d2bf63",
                "component": "combo_piece",
                "name": "Donatello, Gadget Master",
                "type_line": "Legendary Creature — Mutant Ninja Turtle",
                "uri": "https://api.scryfall.com/cards/86dea688-a84b-4fe2-9c3a-165061d2bf63"
            },
            {
                "object": "related_card",
                "id": "94449d88-2df4-4850-8ffa-d6d193835dda",
                "component": "combo_piece",
                "name": "The Cloning of Shredder",
                "type_line": "Enchantment — Saga",
                "uri": "https://api.scryfall.com/cards/94449d88-2df4-4850-8ffa-d6d193835dda"
            },
            {
                "object": "related_card",
                "id": "0360f1ff-15c9-48e3-89eb-fbc4bf140c55",
                "component": "combo_piece",
                "name": "Feldon of the Third Path",
                "type_line": "Legendary Creature — Human Artificer",
                "uri": "https://api.scryfall.com/cards/0360f1ff-15c9-48e3-89eb-fbc4bf140c55"
            },
            {
                "object": "related_card",
                "id": "4a09a7f8-b7ff-4360-8f63-f60399bfd181",
                "component": "combo_piece",
                "name": "Rionya, Fire Dancer",
                "type_line": "Legendary Creature — Human Wizard",
                "uri": "https://api.scryfall.com/cards/4a09a7f8-b7ff-4360-8f63-f60399bfd181"
            },
            {
                "object": "related_card",
                "id": "97d8fcf4-4606-4560-87da-a3c1a9d8da7e",
                "component": "combo_piece",
                "name": "Mist Dancer",
                "type_line": "Creature — Merfolk Wizard",
                "uri": "https://api.scryfall.com/cards/97d8fcf4-4606-4560-87da-a3c1a9d8da7e"
            },
            {
                "object": "related_card",
                "id": "e94b3eec-7420-45fa-8750-7f01028836d3",
                "component": "combo_piece",
                "name": "Mirror-Sigil Sergeant",
                "type_line": "Creature — Rhino Soldier",
                "uri": "https://api.scryfall.com/cards/e94b3eec-7420-45fa-8750-7f01028836d3"
            },
            {
                "object": "related_card",
                "id": "3d4b9d4e-ab16-4d81-ac15-e84b351ef2dd",
                "component": "combo_piece",
                "name": "Fable of the Mirror-Breaker // Reflection of Kiki-Jiki",
                "type_line": "Enchantment — Saga // Enchantment Creature — Goblin Shaman",
                "uri": "https://api.scryfall.com/cards/3d4b9d4e-ab16-4d81-ac15-e84b351ef2dd"
            },
            {
                "object": "related_card",
                "id": "08ff764d-2c0d-4599-a22a-6a64766dad3a",
                "component": "combo_piece",
                "name": "Benthic Anomaly",
                "type_line": "Creature — Eldrazi Serpent",
                "uri": "https://api.scryfall.com/cards/08ff764d-2c0d-4599-a22a-6a64766dad3a"
            },
            {
                "object": "related_card",
                "id": "6c1ffb14-9d92-4239-8694-61d156c9dba7",
                "component": "combo_piece",
                "name": "Splitting Slime",
                "type_line": "Creature — Ooze",
                "uri": "https://api.scryfall.com/cards/6c1ffb14-9d92-4239-8694-61d156c9dba7"
            },
            {
                "object": "related_card",
                "id": "d8ddc6d0-50cc-4914-a6f2-00fb93d4402a",
                "component": "combo_piece",
                "name": "Caught in a Parallel Universe",
                "type_line": "Phenomenon",
                "uri": "https://api.scryfall.com/cards/d8ddc6d0-50cc-4914-a6f2-00fb93d4402a"
            },
            {
                "object": "related_card",
                "id": "d1ad6649-8371-42da-809e-df27c45a2d52",
                "component": "combo_piece",
                "name": "Battle Angels of Tyr",
                "type_line": "Creature — Angel Knight",
                "uri": "https://api.scryfall.com/cards/d1ad6649-8371-42da-809e-df27c45a2d52"
            },
            {
                "object": "related_card",
                "id": "578a1846-8c1a-4013-b669-1d3f4ddbbaa3",
                "component": "combo_piece",
                "name": "Reflections of Littjara",
                "type_line": "Enchantment",
                "uri": "https://api.scryfall.com/cards/578a1846-8c1a-4013-b669-1d3f4ddbbaa3"
            },
            {
                "object": "related_card",
                "id": "096a07e2-c213-4f8a-852f-813435bf1655",
                "component": "combo_piece",
                "name": "Here Comes a New Hero!",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/096a07e2-c213-4f8a-852f-813435bf1655"
            },
            {
                "object": "related_card",
                "id": "36bbd062-e5a2-4fae-8cf5-f15232bfcee7",
                "component": "combo_piece",
                "name": "The Scarab God",
                "type_line": "Legendary Creature — God",
                "uri": "https://api.scryfall.com/cards/36bbd062-e5a2-4fae-8cf5-f15232bfcee7"
            },
            {
                "object": "related_card",
                "id": "9a2adcea-f6b1-4611-b8b8-f19fdee2c571",
                "component": "combo_piece",
                "name": "Kindle the Inner Flame",
                "type_line": "Kindred Sorcery — Elemental",
                "uri": "https://api.scryfall.com/cards/9a2adcea-f6b1-4611-b8b8-f19fdee2c571"
            },
            {
                "object": "related_card",
                "id": "797ed532-d9d2-4935-bd90-7bc780380717",
                "component": "combo_piece",
                "name": "Coastline Marauders",
                "type_line": "Creature — Human Pirate",
                "uri": "https://api.scryfall.com/cards/797ed532-d9d2-4935-bd90-7bc780380717"
            },
            {
                "object": "related_card",
                "id": "a5fce5c9-e706-46ee-989b-db48a5dd36ab",
                "component": "combo_piece",
                "name": "Haunting Imitation",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/a5fce5c9-e706-46ee-989b-db48a5dd36ab"
            },
            {
                "object": "related_card",
                "id": "93ef2bb3-ecb7-43c6-b4ed-982983c3060d",
                "component": "combo_piece",
                "name": "Three Dog, Galaxy News DJ",
                "type_line": "Legendary Creature — Human Bard",
                "uri": "https://api.scryfall.com/cards/93ef2bb3-ecb7-43c6-b4ed-982983c3060d"
            },
            {
                "object": "related_card",
                "id": "0fb093f0-3b6f-438f-9ff3-373430140794",
                "component": "combo_piece",
                "name": "Wizards of Thay",
                "type_line": "Creature — Human Wizard",
                "uri": "https://api.scryfall.com/cards/0fb093f0-3b6f-438f-9ff3-373430140794"
            },
            {
                "object": "related_card",
                "id": "4f4bc218-e9c4-4e35-b4e0-bb5d2c6e1f2c",
                "component": "combo_piece",
                "name": "Satya, Aetherflux Genius",
                "type_line": "Legendary Creature — Human Artificer",
                "uri": "https://api.scryfall.com/cards/4f4bc218-e9c4-4e35-b4e0-bb5d2c6e1f2c"
            },
            {
                "object": "related_card",
                "id": "88ba02ff-f2e7-4341-8e0f-e911ad255879",
                "component": "combo_piece",
                "name": "Sage of the Skies",
                "type_line": "Creature — Human Monk",
                "uri": "https://api.scryfall.com/cards/88ba02ff-f2e7-4341-8e0f-e911ad255879"
            },
            {
                "object": "related_card",
                "id": "a999b5ad-668a-4267-a144-461c1eb20482",
                "component": "combo_piece",
                "name": "Doppelgang",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/a999b5ad-668a-4267-a144-461c1eb20482"
            },
            {
                "object": "related_card",
                "id": "837e4b25-d70b-48d8-aaad-9622ad93e154",
                "component": "combo_piece",
                "name": "Myr Propagator",
                "type_line": "Artifact Creature — Myr",
                "uri": "https://api.scryfall.com/cards/837e4b25-d70b-48d8-aaad-9622ad93e154"
            },
            {
                "object": "related_card",
                "id": "5ceb064b-b4e7-4e62-ad3c-81fcf97a595a",
                "component": "combo_piece",
                "name": "Inchblade Companion",
                "type_line": "Artifact Creature — Equipment Insect",
                "uri": "https://api.scryfall.com/cards/5ceb064b-b4e7-4e62-ad3c-81fcf97a595a"
            },
            {
                "object": "related_card",
                "id": "2bcf1ed6-5e5b-4035-9d21-f84ac4fc4fbd",
                "component": "combo_piece",
                "name": "Sandstorm Crasher",
                "type_line": "Creature — Minotaur Berserker Wizard",
                "uri": "https://api.scryfall.com/cards/2bcf1ed6-5e5b-4035-9d21-f84ac4fc4fbd"
            },
            {
                "object": "related_card",
                "id": "7110406b-72ac-4e59-aa9f-903510e352a3",
                "component": "combo_piece",
                "name": "Echoing Assault",
                "type_line": "Enchantment",
                "uri": "https://api.scryfall.com/cards/7110406b-72ac-4e59-aa9f-903510e352a3"
            },
            {
                "object": "related_card",
                "id": "a3afe70a-7c99-446d-8443-5643660674cb",
                "component": "combo_piece",
                "name": "Mirage Phalanx",
                "type_line": "Creature — Human Soldier",
                "uri": "https://api.scryfall.com/cards/a3afe70a-7c99-446d-8443-5643660674cb"
            },
            {
                "object": "related_card",
                "id": "ee1c6432-54d7-4b57-a554-f7194d74e03c",
                "component": "combo_piece",
                "name": "Ondu Spiritdancer",
                "type_line": "Creature — Kor Cleric",
                "uri": "https://api.scryfall.com/cards/ee1c6432-54d7-4b57-a554-f7194d74e03c"
            },
            {
                "object": "related_card",
                "id": "51fce242-30ff-42f6-9b98-572e69cf9833",
                "component": "combo_piece",
                "name": "Multiversal Incursion",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/51fce242-30ff-42f6-9b98-572e69cf9833"
            },
            {
                "object": "related_card",
                "id": "ddd29312-d9e9-4cf9-b0d9-5ff76640ad3a",
                "component": "combo_piece",
                "name": "Necroduality",
                "type_line": "Enchantment",
                "uri": "https://api.scryfall.com/cards/ddd29312-d9e9-4cf9-b0d9-5ff76640ad3a"
            },
            {
                "object": "related_card",
                "id": "a58726cd-443b-4de5-8cdd-a9bd22e95daa",
                "component": "combo_piece",
                "name": "Shiko, Paragon of the Way",
                "type_line": "Legendary Creature — Spirit Dragon",
                "uri": "https://api.scryfall.com/cards/a58726cd-443b-4de5-8cdd-a9bd22e95daa"
            },
            {
                "object": "related_card",
                "id": "14d54778-344c-43c4-99a9-85a2361f8982",
                "component": "combo_piece",
                "name": "Starfleet Communicator",
                "type_line": "Artifact — Communicator Equipment",
                "uri": "https://api.scryfall.com/cards/14d54778-344c-43c4-99a9-85a2361f8982"
            },
            {
                "object": "related_card",
                "id": "b652fa35-6335-4a17-a2b7-1cd2719fdd72",
                "component": "combo_piece",
                "name": "Nahiri, the Unforgiving",
                "type_line": "Legendary Planeswalker — Nahiri",
                "uri": "https://api.scryfall.com/cards/b652fa35-6335-4a17-a2b7-1cd2719fdd72"
            },
            {
                "object": "related_card",
                "id": "29d2186c-c5fb-4439-95c6-ffe46b6dded9",
                "component": "combo_piece",
                "name": "Inspired Skypainter // Maestro's Gift",
                "type_line": "Creature — Lizard Wizard // Sorcery",
                "uri": "https://api.scryfall.com/cards/29d2186c-c5fb-4439-95c6-ffe46b6dded9"
            },
            {
                "object": "related_card",
                "id": "9638e070-927d-452a-8887-c76f12c9a264",
                "component": "combo_piece",
                "name": "Verazol, the Split Current",
                "type_line": "Legendary Creature — Serpent",
                "uri": "https://api.scryfall.com/cards/9638e070-927d-452a-8887-c76f12c9a264"
            },
            {
                "object": "related_card",
                "id": "c0a9f624-88b6-446e-9eef-e7f2a1177596",
                "component": "combo_piece",
                "name": "Echocasting Symposium",
                "type_line": "Sorcery — Lesson",
                "uri": "https://api.scryfall.com/cards/c0a9f624-88b6-446e-9eef-e7f2a1177596"
            },
            {
                "object": "related_card",
                "id": "6263bd74-3f44-4206-8d4d-f90c333b601d",
                "component": "combo_piece",
                "name": "Zinnia, Valley's Voice",
                "type_line": "Legendary Creature — Bird Bard",
                "uri": "https://api.scryfall.com/cards/6263bd74-3f44-4206-8d4d-f90c333b601d"
            },
            {
                "object": "related_card",
                "id": "588ebe61-4697-4ef7-8800-3e88e168bb4e",
                "component": "combo_piece",
                "name": "Copy Catchers",
                "type_line": "Creature — Faerie",
                "uri": "https://api.scryfall.com/cards/588ebe61-4697-4ef7-8800-3e88e168bb4e"
            },
            {
                "object": "related_card",
                "id": "c1d130be-bda5-4ceb-b434-73d1aae9dcb0",
                "component": "combo_piece",
                "name": "Gary Clone",
                "type_line": "Creature — Human Citizen",
                "uri": "https://api.scryfall.com/cards/c1d130be-bda5-4ceb-b434-73d1aae9dcb0"
            },
            {
                "object": "related_card",
                "id": "28c06fb2-3231-4d20-82f6-b1cfe7365856",
                "component": "combo_piece",
                "name": "Cursecloth Wrappings",
                "type_line": "Artifact",
                "uri": "https://api.scryfall.com/cards/28c06fb2-3231-4d20-82f6-b1cfe7365856"
            },
            {
                "object": "related_card",
                "id": "c62f25d9-7eb2-491e-ba7b-b71e49ee87b4",
                "component": "combo_piece",
                "name": "Caller of the Untamed",
                "type_line": "Creature — Elf Shaman",
                "uri": "https://api.scryfall.com/cards/c62f25d9-7eb2-491e-ba7b-b71e49ee87b4"
            },
            {
                "object": "related_card",
                "id": "3f191513-fd0f-45dd-8cd6-4e7619516e29",
                "component": "combo_piece",
                "name": "Fin-Clade Fugitives",
                "type_line": "Creature — Elf Salamander Rogue",
                "uri": "https://api.scryfall.com/cards/3f191513-fd0f-45dd-8cd6-4e7619516e29"
            },
            {
                "object": "related_card",
                "id": "02645651-cd55-4bd0-8a4d-fa257270a0e0",
                "component": "combo_piece",
                "name": "Hashaton, Scarab's Fist",
                "type_line": "Legendary Creature — Zombie Wizard",
                "uri": "https://api.scryfall.com/cards/02645651-cd55-4bd0-8a4d-fa257270a0e0"
            },
            {
                "object": "related_card",
                "id": "11e16fad-925a-4b59-8612-362f650e09e1",
                "component": "combo_piece",
                "name": "Rakshasa Debaser",
                "type_line": "Creature — Demon",
                "uri": "https://api.scryfall.com/cards/11e16fad-925a-4b59-8612-362f650e09e1"
            },
            {
                "object": "related_card",
                "id": "0e88b614-f5b3-4e1e-beed-3c49e366be11",
                "component": "combo_piece",
                "name": "The Notary Hobbits",
                "type_line": "Legendary Creature — Halfling Advisor",
                "uri": "https://api.scryfall.com/cards/0e88b614-f5b3-4e1e-beed-3c49e366be11"
            },
            {
                "object": "related_card",
                "id": "2d50127b-afaf-4097-b38b-285002d26c27",
                "component": "combo_piece",
                "name": "March of Progress",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/2d50127b-afaf-4097-b38b-285002d26c27"
            },
            {
                "object": "related_card",
                "id": "6aedac12-3714-4a81-bd4d-1d2555c66f78",
                "component": "combo_piece",
                "name": "Relm's Sketching",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/6aedac12-3714-4a81-bd4d-1d2555c66f78"
            },
            {
                "object": "related_card",
                "id": "65290ee9-0fbe-49d5-af48-cfbcde82277f",
                "component": "combo_piece",
                "name": "Firion, Wild Rose Warrior",
                "type_line": "Legendary Creature — Human Rebel Warrior",
                "uri": "https://api.scryfall.com/cards/65290ee9-0fbe-49d5-af48-cfbcde82277f"
            },
            {
                "object": "related_card",
                "id": "a743837f-ba8d-4218-b6c1-cb046a34ab06",
                "component": "combo_piece",
                "name": "Moonlit Meditation",
                "type_line": "Enchantment — Aura",
                "uri": "https://api.scryfall.com/cards/a743837f-ba8d-4218-b6c1-cb046a34ab06"
            },
            {
                "object": "related_card",
                "id": "caa3e9e4-e1d9-4896-9a66-493e7446aca0",
                "component": "combo_piece",
                "name": "Uugguu, the Omniplasm",
                "type_line": "Legendary Creature — Ooze",
                "uri": "https://api.scryfall.com/cards/caa3e9e4-e1d9-4896-9a66-493e7446aca0"
            },
            {
                "object": "related_card",
                "id": "98878956-bff5-4c73-a13c-1a3468e0f02e",
                "component": "combo_piece",
                "name": "Flamehold Grappler",
                "type_line": "Creature — Human Monk",
                "uri": "https://api.scryfall.com/cards/98878956-bff5-4c73-a13c-1a3468e0f02e"
            },
            {
                "object": "related_card",
                "id": "345b9599-c4b6-4716-9e75-ba7c6df8785c",
                "component": "combo_piece",
                "name": "Polyraptor",
                "type_line": "Creature — Dinosaur",
                "uri": "https://api.scryfall.com/cards/345b9599-c4b6-4716-9e75-ba7c6df8785c"
            },
            {
                "object": "related_card",
                "id": "bb02f692-80a9-4740-afde-cb4792d24774",
                "component": "combo_piece",
                "name": "Imperial Mask",
                "type_line": "Enchantment",
                "uri": "https://api.scryfall.com/cards/bb02f692-80a9-4740-afde-cb4792d24774"
            },
            {
                "object": "related_card",
                "id": "a0359c24-6a70-476f-b26b-cd992d9acecf",
                "component": "combo_piece",
                "name": "Kinzu of the Bleak Coven",
                "type_line": "Legendary Creature — Phyrexian Vampire",
                "uri": "https://api.scryfall.com/cards/a0359c24-6a70-476f-b26b-cd992d9acecf"
            },
            {
                "object": "related_card",
                "id": "aa7f5008-c750-4c34-9be6-ebb3943d184a",
                "component": "combo_piece",
                "name": "Three Blind Mice",
                "type_line": "Enchantment — Saga",
                "uri": "https://api.scryfall.com/cards/aa7f5008-c750-4c34-9be6-ebb3943d184a"
            },
            {
                "object": "related_card",
                "id": "31d458bd-ac12-4980-85d5-81cfb2a105e9",
                "component": "combo_piece",
                "name": "The Master, Gallifrey's End",
                "type_line": "Legendary Creature — Time Lord Rogue",
                "uri": "https://api.scryfall.com/cards/31d458bd-ac12-4980-85d5-81cfb2a105e9"
            },
            {
                "object": "related_card",
                "id": "e1be69d1-48f3-41ef-bebb-472ad5b6f983",
                "component": "combo_piece",
                "name": "Sorcerer's Broom",
                "type_line": "Artifact Creature — Spirit",
                "uri": "https://api.scryfall.com/cards/e1be69d1-48f3-41ef-bebb-472ad5b6f983"
            },
            {
                "object": "related_card",
                "id": "87dea881-36f5-4d5f-88d0-c6722530f9e1",
                "component": "combo_piece",
                "name": "Mirror Room // Fractured Realm",
                "type_line": "Enchantment — Room // Enchantment — Room",
                "uri": "https://api.scryfall.com/cards/87dea881-36f5-4d5f-88d0-c6722530f9e1"
            },
            {
                "object": "related_card",
                "id": "3ff26cbe-eb5d-444b-9de2-51dd85d0a492",
                "component": "combo_piece",
                "name": "Vaultborn Tyrant",
                "type_line": "Creature — Dinosaur",
                "uri": "https://api.scryfall.com/cards/3ff26cbe-eb5d-444b-9de2-51dd85d0a492"
            },
            {
                "object": "related_card",
                "id": "9a4ce9b0-c9e5-4fff-b136-6b570301c89a",
                "component": "combo_piece",
                "name": "Offspring's Revenge",
                "type_line": "Enchantment",
                "uri": "https://api.scryfall.com/cards/9a4ce9b0-c9e5-4fff-b136-6b570301c89a"
            },
            {
                "object": "related_card",
                "id": "b10579ee-d2b9-4fec-b4aa-63cd7aa7aae5",
                "component": "combo_piece",
                "name": "Kindred Charge",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/b10579ee-d2b9-4fec-b4aa-63cd7aa7aae5"
            },
            {
                "object": "related_card",
                "id": "68c98a4a-d4fa-47ed-9e80-a41fe841ef4e",
                "component": "combo_piece",
                "name": "Calamity, Galloping Inferno",
                "type_line": "Legendary Creature — Horse Mount",
                "uri": "https://api.scryfall.com/cards/68c98a4a-d4fa-47ed-9e80-a41fe841ef4e"
            },
            {
                "object": "related_card",
                "id": "e3160e30-2e25-4ceb-9224-5ddca7342f0d",
                "component": "combo_piece",
                "name": "Skyclave Relic",
                "type_line": "Artifact",
                "uri": "https://api.scryfall.com/cards/e3160e30-2e25-4ceb-9224-5ddca7342f0d"
            },
            {
                "object": "related_card",
                "id": "c50fe0ff-6826-485a-a0cf-a8f8193bc756",
                "component": "combo_piece",
                "name": "Will of the Temur",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/c50fe0ff-6826-485a-a0cf-a8f8193bc756"
            },
            {
                "object": "related_card",
                "id": "4de3f0ad-6fdb-40e4-8bb4-89f892b8ec08",
                "component": "combo_piece",
                "name": "Trystan's Command",
                "type_line": "Kindred Sorcery — Elf",
                "uri": "https://api.scryfall.com/cards/4de3f0ad-6fdb-40e4-8bb4-89f892b8ec08"
            },
            {
                "object": "related_card",
                "id": "e11dfc36-0a70-4a7e-8395-854684a81a2c",
                "component": "combo_piece",
                "name": "Shredder, Shadow Master",
                "type_line": "Legendary Creature — Human Ninja",
                "uri": "https://api.scryfall.com/cards/e11dfc36-0a70-4a7e-8395-854684a81a2c"
            },
            {
                "object": "related_card",
                "id": "2489dd12-34e8-41d9-a986-3452a03c9413",
                "component": "combo_piece",
                "name": "Ironwill Forger",
                "type_line": "Creature — Orc Artificer",
                "uri": "https://api.scryfall.com/cards/2489dd12-34e8-41d9-a986-3452a03c9413"
            },
            {
                "object": "related_card",
                "id": "6290bfef-33a0-4ac6-a33c-66a58584f9d0",
                "component": "combo_piece",
                "name": "Theoretical Duplication",
                "type_line": "Instant",
                "uri": "https://api.scryfall.com/cards/6290bfef-33a0-4ac6-a33c-66a58584f9d0"
            },
            {
                "object": "related_card",
                "id": "c761f5be-b0c5-41c4-9e51-3e7d1fdcb6b7",
                "component": "combo_piece",
                "name": "Volo, Guide to Monsters",
                "type_line": "Legendary Creature — Human Wizard",
                "uri": "https://api.scryfall.com/cards/c761f5be-b0c5-41c4-9e51-3e7d1fdcb6b7"
            },
            {
                "object": "related_card",
                "id": "e1c05d2c-65e7-4486-b5ff-355a78e65bd9",
                "component": "combo_piece",
                "name": "Huatli, Inventor's Inspiration",
                "type_line": "Legendary Planeswalker — Huatli",
                "uri": "https://api.scryfall.com/cards/e1c05d2c-65e7-4486-b5ff-355a78e65bd9"
            },
            {
                "object": "related_card",
                "id": "871567c6-c910-4550-9b61-cfc7d745edde",
                "component": "combo_piece",
                "name": "Pool of Vigorous Growth",
                "type_line": "Artifact",
                "uri": "https://api.scryfall.com/cards/871567c6-c910-4550-9b61-cfc7d745edde"
            },
            {
                "object": "related_card",
                "id": "9e1e52fe-bceb-416b-bd7f-2887f25c7b20",
                "component": "combo_piece",
                "name": "Soul Separator",
                "type_line": "Artifact",
                "uri": "https://api.scryfall.com/cards/9e1e52fe-bceb-416b-bd7f-2887f25c7b20"
            },
            {
                "object": "related_card",
                "id": "df61d669-e78e-436e-8f41-9bd6e19020fa",
                "component": "combo_piece",
                "name": "Trove Tracker",
                "type_line": "Creature — Human Pirate",
                "uri": "https://api.scryfall.com/cards/df61d669-e78e-436e-8f41-9bd6e19020fa"
            },
            {
                "object": "related_card",
                "id": "b9bc2c97-8d87-4f92-aa11-636304447861",
                "component": "combo_piece",
                "name": "The Apprentice's Folly",
                "type_line": "Enchantment — Saga",
                "uri": "https://api.scryfall.com/cards/b9bc2c97-8d87-4f92-aa11-636304447861"
            },
            {
                "object": "related_card",
                "id": "801b3fc9-722d-497a-a1ae-c3a158d5ca64",
                "component": "combo_piece",
                "name": "Compy Swarm",
                "type_line": "Creature — Dinosaur",
                "uri": "https://api.scryfall.com/cards/801b3fc9-722d-497a-a1ae-c3a158d5ca64"
            },
            {
                "object": "related_card",
                "id": "9a5ffb0d-1fc3-40da-ac1f-19465aa8412b",
                "component": "combo_piece",
                "name": "Jin-Gitaxias, Progress Tyrant",
                "type_line": "Legendary Creature — Phyrexian Praetor",
                "uri": "https://api.scryfall.com/cards/9a5ffb0d-1fc3-40da-ac1f-19465aa8412b"
            },
            {
                "object": "related_card",
                "id": "70dd138f-391a-4956-bc2a-fe186429c71a",
                "component": "combo_piece",
                "name": "Riku of Two Reflections",
                "type_line": "Legendary Creature — Human Wizard",
                "uri": "https://api.scryfall.com/cards/70dd138f-391a-4956-bc2a-fe186429c71a"
            },
            {
                "object": "related_card",
                "id": "af107542-ebf3-4a35-a313-b8803d8eda0c",
                "component": "combo_piece",
                "name": "Rhys the Redeemed",
                "type_line": "Legendary Creature — Elf Warrior",
                "uri": "https://api.scryfall.com/cards/af107542-ebf3-4a35-a313-b8803d8eda0c"
            },
            {
                "object": "related_card",
                "id": "b0c33673-7fc8-40d2-9718-af234047df7f",
                "component": "combo_piece",
                "name": "Flamerush Rider",
                "type_line": "Creature — Human Warrior",
                "uri": "https://api.scryfall.com/cards/b0c33673-7fc8-40d2-9718-af234047df7f"
            },
            {
                "object": "related_card",
                "id": "2744ac79-7543-464f-a4ac-7627276a8b89",
                "component": "combo_piece",
                "name": "Ominous Lockbox",
                "type_line": "Artifact — Clue",
                "uri": "https://api.scryfall.com/cards/2744ac79-7543-464f-a4ac-7627276a8b89"
            },
            {
                "object": "related_card",
                "id": "f00a57fc-b4a6-48fa-a20c-864c10099e4b",
                "component": "combo_piece",
                "name": "Wyrm's Crossing Patrol",
                "type_line": "Creature — Human Soldier",
                "uri": "https://api.scryfall.com/cards/f00a57fc-b4a6-48fa-a20c-864c10099e4b"
            },
            {
                "object": "related_card",
                "id": "5032d71d-d9f8-498c-97d1-271c2e9c1c47",
                "component": "combo_piece",
                "name": "Rite of Replication",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/5032d71d-d9f8-498c-97d1-271c2e9c1c47"
            },
            {
                "object": "related_card",
                "id": "65d09a80-440a-4686-a0bb-b2be19112f8e",
                "component": "combo_piece",
                "name": "Troubling Tribbles",
                "type_line": "Creature — Tribble",
                "uri": "https://api.scryfall.com/cards/65d09a80-440a-4686-a0bb-b2be19112f8e"
            },
            {
                "object": "related_card",
                "id": "a8bac351-8606-4815-a4b1-4c46ec352673",
                "component": "combo_piece",
                "name": "Living Laser",
                "type_line": "Legendary Creature — Elemental Villain",
                "uri": "https://api.scryfall.com/cards/a8bac351-8606-4815-a4b1-4c46ec352673"
            },
            {
                "object": "related_card",
                "id": "a762e84d-db04-4ede-bc0b-ddcfff9549af",
                "component": "combo_piece",
                "name": "Mirrorworks",
                "type_line": "Artifact",
                "uri": "https://api.scryfall.com/cards/a762e84d-db04-4ede-bc0b-ddcfff9549af"
            },
            {
                "object": "related_card",
                "id": "e0b291b4-1e90-40f6-b282-5c6c0c1dc7af",
                "component": "combo_piece",
                "name": "Specimen Collector",
                "type_line": "Creature — Vedalken Wizard",
                "uri": "https://api.scryfall.com/cards/e0b291b4-1e90-40f6-b282-5c6c0c1dc7af"
            },
            {
                "object": "related_card",
                "id": "b8b7ff5d-2ddd-4cf2-9cfd-ba9bc6ba2485",
                "component": "combo_piece",
                "name": "Gnoll War Band",
                "type_line": "Creature — Gnoll",
                "uri": "https://api.scryfall.com/cards/b8b7ff5d-2ddd-4cf2-9cfd-ba9bc6ba2485"
            },
            {
                "object": "related_card",
                "id": "6b49ed91-0898-4d03-8f5f-e5f39813e3ef",
                "component": "combo_piece",
                "name": "Giant Space Amoeba",
                "type_line": "Creature — Germ",
                "uri": "https://api.scryfall.com/cards/6b49ed91-0898-4d03-8f5f-e5f39813e3ef"
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": true,
        "variation": false,
        "set_id": "6d9b2a73-ef3f-4d0d-9bb5-20a52db32504",
        "set": "ttrc",
        "set_name": "Star Trek Commander Tokens",
        "set_type": "token",
        "set_uri": "https://api.scryfall.com/sets/6d9b2a73-ef3f-4d0d-9bb5-20a52db32504",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Attrc&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/ttrc?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/d5549cce-eea6-4392-af06-95d98451906c/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A88c78601-87f0-45e7-b2e0-e7ffcfb1cb70&unique=prints",
        "collector_number": "1",
        "digital": false,
        "rarity": "common",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Nicky Barkla",
        "artist_ids": [
            "54d8d5b4-9c71-4535-987b-11f3be9f3c82"
        ],
        "illustration_id": "cb512b79-8ed2-4d29-998d-15317ab12d40",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": false,
        "story_spotlight": false,
        "promo_types": [
            "universesbeyond"
        ],
        "prices": {
            "usd": null,
            "usd_foil": null,
            "usd_etched": null,
            "eur": null,
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DCopy",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DCopy",
            "edhrec": "https://edhrec.com/route/?cc=Copy"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fmagic%2Fproduct%3FproductLineName%3Dmagic%26q%3DCopy%26view%3Dgrid",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products/Search?referrer=scryfall&searchString=Copy&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Copy&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "e882c9f9-bf30-46b6-bedc-379d2c80e5cb": {
        "object": "card",
        "id": "e882c9f9-bf30-46b6-bedc-379d2c80e5cb",
        "oracle_id": "629fe1be-272d-465f-b9b1-2ce177410f13",
        "multiverse_ids": [],
        "mtgo_id": 91504,
        "arena_id": 77106,
        "tcgplayer_id": 243201,
        "cardmarket_id": 571299,
        "name": "+2 Mace",
        "lang": "en",
        "released_at": "2021-07-23",
        "uri": "https://api.scryfall.com/cards/e882c9f9-bf30-46b6-bedc-379d2c80e5cb",
        "scryfall_uri": "https://scryfall.com/card/afr/1/+2-mace?utm_source=api",
        "layout": "normal",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T07:08:59Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/e/8/e882c9f9-bf30-46b6-bedc-379d2c80e5cb.jpg?1783926539",
            "normal": "https://cards.scryfall.io/normal/front/e/8/e882c9f9-bf30-46b6-bedc-379d2c80e5cb.jpg?1783926539",
            "large": "https://cards.scryfall.io/large/front/e/8/e882c9f9-bf30-46b6-bedc-379d2c80e5cb.jpg?1783926539",
            "png": "https://cards.scryfall.io/png/front/e/8/e882c9f9-bf30-46b6-bedc-379d2c80e5cb.png?1783926539",
            "art_crop": "https://cards.scryfall.io/art_crop/front/e/8/e882c9f9-bf30-46b6-bedc-379d2c80e5cb.jpg?1783926539",
            "border_crop": "https://cards.scryfall.io/border_crop/front/e/8/e882c9f9-bf30-46b6-bedc-379d2c80e5cb.jpg?1783926539",
            "thumb": "https://cards.scryfall.io/thumb/front/e/8/e882c9f9-bf30-46b6-bedc-379d2c80e5cb.webp?1783926539",
            "grid": "https://cards.scryfall.io/grid/front/e/8/e882c9f9-bf30-46b6-bedc-379d2c80e5cb.webp?1783926539",
            "display": "https://cards.scryfall.io/display/front/e/8/e882c9f9-bf30-46b6-bedc-379d2c80e5cb.webp?1783926539",
            "art": "https://cards.scryfall.io/art/front/e/8/e882c9f9-bf30-46b6-bedc-379d2c80e5cb.webp?1783926539",
            "crop": "https://cards.scryfall.io/crop/front/e/8/e882c9f9-bf30-46b6-bedc-379d2c80e5cb.webp?1783926539",
            "jpeg": "https://cards.scryfall.io/normal/front/e/8/e882c9f9-bf30-46b6-bedc-379d2c80e5cb.jpg?1783926539"
        },
        "mana_cost": "{1}{W}",
        "cmc": 2,
        "type_line": "Artifact — Equipment",
        "oracle_text": "Equipped creature gets +2/+2.\nEquip {3} ({3}: Attach to target creature you control. Equip only as a sorcery.)",
        "colors": [
            "W"
        ],
        "color_identity": [
            "W"
        ],
        "keywords": [
            "Equip"
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "legal",
            "timeless": "legal",
            "gladiator": "legal",
            "pioneer": "legal",
            "modern": "legal",
            "legacy": "legal",
            "pauper": "legal",
            "vintage": "legal",
            "penny": "not_legal",
            "commander": "legal",
            "oathbreaker": "legal",
            "standardbrawl": "not_legal",
            "brawl": "legal",
            "competitivebrawl": "legal",
            "alchemy": "not_legal",
            "paupercommander": "legal",
            "duel": "legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "legal"
        },
        "games": [
            "arena",
            "paper",
            "mtgo"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": false,
        "variation": false,
        "set_id": "e1ef87ba-ba92-4573-817f-543b996d2851",
        "set": "afr",
        "set_name": "Adventures in the Forgotten Realms",
        "set_type": "expansion",
        "set_uri": "https://api.scryfall.com/sets/e1ef87ba-ba92-4573-817f-543b996d2851",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Aafr&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/afr?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/e882c9f9-bf30-46b6-bedc-379d2c80e5cb/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A629fe1be-272d-465f-b9b1-2ce177410f13&unique=prints",
        "collector_number": "1",
        "digital": false,
        "rarity": "common",
        "flavor_text": "The weight of this magic weapon falls heavy on the wicked.",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Jarel Threat",
        "artist_ids": [
            "0fd89fbd-bd59-4ded-890e-731a8982f278"
        ],
        "illustration_id": "444cd469-4a05-4a58-a098-8af8a7b0f886",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": true,
        "story_spotlight": false,
        "edhrec_rank": 18172,
        "preview": {
            "source": "Wizards of the Coast",
            "source_uri": "https://twitter.com/MTG_Arena/status/1410327287317270534",
            "previewed_at": "2021-07-01"
        },
        "prices": {
            "usd": "0.14",
            "usd_foil": "0.20",
            "usd_etched": null,
            "eur": "0.08",
            "eur_foil": "0.16",
            "tix": "0.03"
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3D%252B2%2BMace",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3D%252B2%2BMace",
            "edhrec": "https://edhrec.com/route/?cc=%2B2+Mace"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fproduct%2F243201%3Fpage%3D1",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products?idProduct=571299&referrer=scryfall&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards/91504?affiliate_id=scryfall&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "eb243b20-85e6-4eba-9403-42272975e8a5": {
        "object": "card",
        "id": "eb243b20-85e6-4eba-9403-42272975e8a5",
        "oracle_id": "695b14a0-920a-47bd-bd4a-7989862cdd0a",
        "multiverse_ids": [],
        "name": "Beast",
        "lang": "en",
        "released_at": "2025-08-01",
        "uri": "https://api.scryfall.com/cards/eb243b20-85e6-4eba-9403-42272975e8a5",
        "scryfall_uri": "https://scryfall.com/card/teoc/6/beast?utm_source=api",
        "layout": "token",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T01:23:10Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/e/b/eb243b20-85e6-4eba-9403-42272975e8a5.jpg?1783905790",
            "normal": "https://cards.scryfall.io/normal/front/e/b/eb243b20-85e6-4eba-9403-42272975e8a5.jpg?1783905790",
            "large": "https://cards.scryfall.io/large/front/e/b/eb243b20-85e6-4eba-9403-42272975e8a5.jpg?1783905790",
            "png": "https://cards.scryfall.io/png/front/e/b/eb243b20-85e6-4eba-9403-42272975e8a5.png?1783905790",
            "art_crop": "https://cards.scryfall.io/art_crop/front/e/b/eb243b20-85e6-4eba-9403-42272975e8a5.jpg?1783905790",
            "border_crop": "https://cards.scryfall.io/border_crop/front/e/b/eb243b20-85e6-4eba-9403-42272975e8a5.jpg?1783905790",
            "thumb": "https://cards.scryfall.io/thumb/front/e/b/eb243b20-85e6-4eba-9403-42272975e8a5.webp?1783905790",
            "grid": "https://cards.scryfall.io/grid/front/e/b/eb243b20-85e6-4eba-9403-42272975e8a5.webp?1783905790",
            "display": "https://cards.scryfall.io/display/front/e/b/eb243b20-85e6-4eba-9403-42272975e8a5.webp?1783905790",
            "art": "https://cards.scryfall.io/art/front/e/b/eb243b20-85e6-4eba-9403-42272975e8a5.webp?1783905790",
            "crop": "https://cards.scryfall.io/crop/front/e/b/eb243b20-85e6-4eba-9403-42272975e8a5.webp?1783905790",
            "jpeg": "https://cards.scryfall.io/normal/front/e/b/eb243b20-85e6-4eba-9403-42272975e8a5.jpg?1783905790"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Token Creature — Beast",
        "oracle_text": "",
        "power": "4",
        "toughness": "4",
        "colors": [
            "G"
        ],
        "color_identity": [
            "G"
        ],
        "keywords": [],
        "all_parts": [
            {
                "object": "related_card",
                "id": "523262d4-0508-4f29-9169-da2fe69d4083",
                "component": "combo_piece",
                "name": "Herd Baloth",
                "type_line": "Creature — Beast",
                "uri": "https://api.scryfall.com/cards/523262d4-0508-4f29-9169-da2fe69d4083"
            },
            {
                "object": "related_card",
                "id": "7f9c0792-1ff6-4c8c-b3d5-ff32644c366b",
                "component": "combo_piece",
                "name": "Baloth Cage Trap",
                "type_line": "Instant — Trap",
                "uri": "https://api.scryfall.com/cards/7f9c0792-1ff6-4c8c-b3d5-ff32644c366b"
            },
            {
                "object": "related_card",
                "id": "84aa18de-6acc-46cc-8e28-3046790a6751",
                "component": "combo_piece",
                "name": "Rampaging Baloths",
                "type_line": "Creature — Beast",
                "uri": "https://api.scryfall.com/cards/84aa18de-6acc-46cc-8e28-3046790a6751"
            },
            {
                "object": "related_card",
                "id": "ddb3ddbd-f963-4014-b321-91e90f3b3bfb",
                "component": "combo_piece",
                "name": "Beast Attack",
                "type_line": "Instant",
                "uri": "https://api.scryfall.com/cards/ddb3ddbd-f963-4014-b321-91e90f3b3bfb"
            },
            {
                "object": "related_card",
                "id": "eb243b20-85e6-4eba-9403-42272975e8a5",
                "component": "token",
                "name": "Beast",
                "type_line": "Token Creature — Beast",
                "uri": "https://api.scryfall.com/cards/eb243b20-85e6-4eba-9403-42272975e8a5"
            },
            {
                "object": "related_card",
                "id": "3a695520-157e-41fb-a38a-82cce9ba0ad4",
                "component": "combo_piece",
                "name": "Combine Chrysalis",
                "type_line": "Artifact",
                "uri": "https://api.scryfall.com/cards/3a695520-157e-41fb-a38a-82cce9ba0ad4"
            },
            {
                "object": "related_card",
                "id": "25e53770-6b77-4382-9ede-ba05533d47d3",
                "component": "combo_piece",
                "name": "Hunting Pack",
                "type_line": "Instant",
                "uri": "https://api.scryfall.com/cards/25e53770-6b77-4382-9ede-ba05533d47d3"
            },
            {
                "object": "related_card",
                "id": "9ea5a4f4-14d0-4da4-9cd0-0b3188307302",
                "component": "combo_piece",
                "name": "Baloth Prime",
                "type_line": "Creature — Beast",
                "uri": "https://api.scryfall.com/cards/9ea5a4f4-14d0-4da4-9cd0-0b3188307302"
            },
            {
                "object": "related_card",
                "id": "167eac91-56a8-4bfe-ac95-bb460e0206fa",
                "component": "combo_piece",
                "name": "Somberwald Beastmaster",
                "type_line": "Creature — Human Ranger",
                "uri": "https://api.scryfall.com/cards/167eac91-56a8-4bfe-ac95-bb460e0206fa"
            },
            {
                "object": "related_card",
                "id": "c419455e-2ede-430f-84cc-4d1164898cb5",
                "component": "combo_piece",
                "name": "Shadowbeast Sighting",
                "type_line": "Sorcery",
                "uri": "https://api.scryfall.com/cards/c419455e-2ede-430f-84cc-4d1164898cb5"
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper",
            "mtgo"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": true,
        "variation": false,
        "set_id": "a447114b-d795-4222-b903-b578f7ce8c23",
        "set": "teoc",
        "set_name": "Edge of Eternities Commander Tokens",
        "set_type": "token",
        "set_uri": "https://api.scryfall.com/sets/a447114b-d795-4222-b903-b578f7ce8c23",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Ateoc&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/teoc?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/eb243b20-85e6-4eba-9403-42272975e8a5/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A695b14a0-920a-47bd-bd4a-7989862cdd0a&unique=prints",
        "collector_number": "6",
        "digital": false,
        "rarity": "common",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Xabi Gaztelua",
        "artist_ids": [
            "35b87e24-bfe0-43f4-83c3-2fa9574d6026"
        ],
        "illustration_id": "c6c5f10e-0b08-4a71-be11-1ea0cb4c901b",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": false,
        "story_spotlight": false,
        "preview": {
            "source": "The Command Zone",
            "source_uri": "https://www.youtube.com/watch?v=HxXLWC_JRdM",
            "previewed_at": "2025-07-09"
        },
        "prices": {
            "usd": null,
            "usd_foil": null,
            "usd_etched": null,
            "eur": null,
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DBeast",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DBeast",
            "edhrec": "https://edhrec.com/route/?cc=Beast"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fmagic%2Fproduct%3FproductLineName%3Dmagic%26q%3DBeast%26view%3Dgrid",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products/Search?referrer=scryfall&searchString=Beast&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Beast&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    },
    "f43e18d8-529d-4d63-b627-b9d9fa4f3f38": {
        "object": "card",
        "id": "f43e18d8-529d-4d63-b627-b9d9fa4f3f38",
        "oracle_id": "d2f35b1a-1eba-4007-8f27-737d26b7a6a2",
        "multiverse_ids": [],
        "tcgplayer_id": 580576,
        "name": "Beast",
        "lang": "en",
        "released_at": "2024-09-27",
        "uri": "https://api.scryfall.com/cards/f43e18d8-529d-4d63-b627-b9d9fa4f3f38",
        "scryfall_uri": "https://scryfall.com/card/tdsk/3/beast?utm_source=api",
        "layout": "token",
        "highres_image": true,
        "image_status": "highres_scan",
        "image_updated_at": "2026-07-13T02:21:06Z",
        "image_uris": {
            "small": "https://cards.scryfall.io/small/front/f/4/f43e18d8-529d-4d63-b627-b9d9fa4f3f38.jpg?1783909266",
            "normal": "https://cards.scryfall.io/normal/front/f/4/f43e18d8-529d-4d63-b627-b9d9fa4f3f38.jpg?1783909266",
            "large": "https://cards.scryfall.io/large/front/f/4/f43e18d8-529d-4d63-b627-b9d9fa4f3f38.jpg?1783909266",
            "png": "https://cards.scryfall.io/png/front/f/4/f43e18d8-529d-4d63-b627-b9d9fa4f3f38.png?1783909266",
            "art_crop": "https://cards.scryfall.io/art_crop/front/f/4/f43e18d8-529d-4d63-b627-b9d9fa4f3f38.jpg?1783909266",
            "border_crop": "https://cards.scryfall.io/border_crop/front/f/4/f43e18d8-529d-4d63-b627-b9d9fa4f3f38.jpg?1783909266",
            "thumb": "https://cards.scryfall.io/thumb/front/f/4/f43e18d8-529d-4d63-b627-b9d9fa4f3f38.webp?1783909266",
            "grid": "https://cards.scryfall.io/grid/front/f/4/f43e18d8-529d-4d63-b627-b9d9fa4f3f38.webp?1783909266",
            "display": "https://cards.scryfall.io/display/front/f/4/f43e18d8-529d-4d63-b627-b9d9fa4f3f38.webp?1783909266",
            "art": "https://cards.scryfall.io/art/front/f/4/f43e18d8-529d-4d63-b627-b9d9fa4f3f38.webp?1783909266",
            "crop": "https://cards.scryfall.io/crop/front/f/4/f43e18d8-529d-4d63-b627-b9d9fa4f3f38.webp?1783909266",
            "jpeg": "https://cards.scryfall.io/normal/front/f/4/f43e18d8-529d-4d63-b627-b9d9fa4f3f38.jpg?1783909266"
        },
        "mana_cost": "",
        "cmc": 0,
        "type_line": "Token Creature — Beast",
        "oracle_text": "This creature can't attack or block alone.",
        "power": "4",
        "toughness": "4",
        "colors": [
            "W"
        ],
        "color_identity": [
            "W"
        ],
        "keywords": [],
        "all_parts": [
            {
                "object": "related_card",
                "id": "bdede660-1165-428d-9984-b037f77418fe",
                "component": "combo_piece",
                "name": "Toby, Beastie Befriender",
                "type_line": "Legendary Creature — Human Wizard",
                "uri": "https://api.scryfall.com/cards/bdede660-1165-428d-9984-b037f77418fe"
            },
            {
                "object": "related_card",
                "id": "f43e18d8-529d-4d63-b627-b9d9fa4f3f38",
                "component": "token",
                "name": "Beast",
                "type_line": "Token Creature — Beast",
                "uri": "https://api.scryfall.com/cards/f43e18d8-529d-4d63-b627-b9d9fa4f3f38"
            }
        ],
        "legalities": {
            "standard": "not_legal",
            "future": "not_legal",
            "historic": "not_legal",
            "timeless": "not_legal",
            "gladiator": "not_legal",
            "pioneer": "not_legal",
            "modern": "not_legal",
            "legacy": "not_legal",
            "pauper": "not_legal",
            "vintage": "not_legal",
            "penny": "not_legal",
            "commander": "not_legal",
            "oathbreaker": "not_legal",
            "standardbrawl": "not_legal",
            "brawl": "not_legal",
            "competitivebrawl": "not_legal",
            "alchemy": "not_legal",
            "paupercommander": "not_legal",
            "duel": "not_legal",
            "oldschool": "not_legal",
            "premodern": "not_legal",
            "predh": "not_legal",
            "tlr": "not_legal"
        },
        "games": [
            "paper",
            "arena",
            "mtgo"
        ],
        "reserved": false,
        "game_changer": false,
        "foil": true,
        "nonfoil": true,
        "finishes": [
            "nonfoil",
            "foil"
        ],
        "oversized": false,
        "promo": false,
        "reprint": false,
        "variation": false,
        "set_id": "756a7010-a91f-46fd-be50-f4ff9aa741d0",
        "set": "tdsk",
        "set_name": "Duskmourn: House of Horror Tokens",
        "set_type": "token",
        "set_uri": "https://api.scryfall.com/sets/756a7010-a91f-46fd-be50-f4ff9aa741d0",
        "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Atdsk&unique=prints",
        "scryfall_set_uri": "https://scryfall.com/sets/tdsk?utm_source=api",
        "rulings_uri": "https://api.scryfall.com/cards/f43e18d8-529d-4d63-b627-b9d9fa4f3f38/rulings",
        "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3Ad2f35b1a-1eba-4007-8f27-737d26b7a6a2&unique=prints",
        "collector_number": "3",
        "digital": false,
        "rarity": "common",
        "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
        "artist": "Aaron Miller",
        "artist_ids": [
            "fc021f3d-773a-4706-bbe7-f602324f511f"
        ],
        "illustration_id": "235599f3-4aef-4a73-a256-9c3018ba000b",
        "border_color": "black",
        "frame": "2015",
        "full_art": false,
        "textless": false,
        "booster": false,
        "story_spotlight": false,
        "prices": {
            "usd": "0.36",
            "usd_foil": "1.83",
            "usd_etched": null,
            "eur": null,
            "eur_foil": null,
            "tix": null
        },
        "related_uris": {
            "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DBeast",
            "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DBeast",
            "edhrec": "https://edhrec.com/route/?cc=Beast"
        },
        "purchase_uris": {
            "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fproduct%2F580576%3Fpage%3D1",
            "cardmarket": "https://www.cardmarket.com/en/Magic/Products/Search?referrer=scryfall&searchString=Beast&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
            "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Beast&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
        }
    }
};

const TEST_FIXTURE: Record<string, string> = {
    "(10e:268:en)": "409f9b88-f03e-40b6-9883-68c14c37c0de",
    "(afr:1:en)": "e882c9f9-bf30-46b6-bedc-379d2c80e5cb",
    "(ktk:266:en)": "3e5342f9-3f91-48e4-bfd1-49fbf9ca89cf",
    "(ktk:266:fr)": "b539bdb6-5403-4e08-8e1f-578f06b96d3e",
    "(ktk:267:en)": "722111d4-99f4-463b-b232-96821c18f189",
    "(ktk:267:fr)": "39ca107a-db70-4115-9d12-2f90a2778f2a",
    "(ltc:52:en)": "5f48930a-d7bd-410b-995a-4e2837aabb25",
    "(mdd:301:en)": "2e781bfd-f8cb-4d20-b977-4359f3a21311",
    "(mom:137:en)": "95c14c4d-6c16-4826-8d93-d89ad04aee09",
    "(msc:806:en)": "7673784e-db4b-43a1-8d55-1bb9fc1e284f",
    "(sld:1681:en)": "a5dd2627-3118-4643-83e2-4637f8821ab4",
    "(takh:21:en)": "29b7ecd1-c70e-467c-a9ea-99c2668c3405",
    "(tala:10:en)": "a7382e4b-43dc-4b35-8a9e-ab886ea0a981",
    "(tblc:20:en)": "917f0578-eb06-4317-9279-70f5e1eff5b2",
    "(tbng:4:en)": "ca6ce21f-2a29-480e-91f9-b089232863ff",
    "(tc18:14:en)": "44675b6a-ea5a-44f1-9f2c-3725cdfcc814",
    "(tdrc:16:en)": "8f712a61-12c3-4d8e-93be-2b00dce4acbc",
    "(tdsk:3:en)": "f43e18d8-529d-4d63-b627-b9d9fa4f3f38",
    "(tema:7:en)": "8437b125-6057-4d17-9f2c-28ea56553f84",
    "(teoc:3:en)": "2a3d4bf9-2107-4686-8df5-cd7c934d0691",
    "(teoc:6:en)": "eb243b20-85e6-4eba-9403-42272975e8a5",
    "(tfdc:11:en)": "11bafc20-499d-42ab-a2d4-8cd656008994",
    "(tfdn:28:en)": "322ef76e-e0f0-48d7-a6ad-5d4c1c9ccb2e",
    "(tfra:8:en)": "859bda9a-fa90-4ad3-b0c1-6fc62e27c12f",
    "(tgk1:1:en)": "a020dc47-3747-4123-9954-f0e87a858b8c",
    "(tiko:11:en)": "9d447365-3aca-4996-9098-efcbe6f28f57",
    "(tkld:1:en)": "4de1d095-459f-42fd-9d9f-8f71d002a5b2",
    "(tm3c:10:en)": "b56fd392-17c2-43d5-a92d-3f91beb8adfb",
    "(tm3c:11:en)": "25fca5a7-3b61-4e1e-83a3-a312c06fd922",
    "(tone:6:en)": "919381b0-2d23-4794-b4ff-923c23e18196",
    "(trk:311:fr)": "cf5c185c-d1af-46a8-92bd-0f39cdf943eb",
    "(trvr:14:en)": "33521793-69f2-4a95-a4da-d28add4e5e93",
    "(tsoc:17:en)": "2646dda1-05f0-49e4-b610-19205784b3b0",
    "(ttrc:1:en)": "d5549cce-eea6-4392-af06-95d98451906c",
    "(ttrc:4:en)": "215c8aec-f26f-4777-aa90-252e537f5df9",
    "(tust:13:en)": "610def80-1303-488e-bfd9-4a27f031d20e",
    "(unf:107:en)": "5819e3f3-da49-4003-88ce-f3b7bb495787",
    "(unh:116:en)": "84f2c8f5-8e11-4639-b7de-00e4a2cbabee",
    "(unh:23:en)": "5aa90ab6-2686-4462-8725-5d4370c05437",
    "(unk:20250244:en)": "a505ba37-b131-48d2-a2d7-a340763343f8",
    "11 blue and black horror creature token with flying (::en)": "a020dc47-3747-4123-9954-f0e87a858b8c",
    "11 blue and black horror creature token with flying (:tgk1:en)": "a020dc47-3747-4123-9954-f0e87a858b8c",
    "11 blue and black horror creature token with flying (paper::en)": "a020dc47-3747-4123-9954-f0e87a858b8c",
    "11 blue and black horror creature token with flying (paper:tgk1:en)": "a020dc47-3747-4123-9954-f0e87a858b8c",
    "2 mace (::en)": "e882c9f9-bf30-46b6-bedc-379d2c80e5cb",
    "2 mace (:afr:en)": "e882c9f9-bf30-46b6-bedc-379d2c80e5cb",
    "2 mace (arena::en)": "e882c9f9-bf30-46b6-bedc-379d2c80e5cb",
    "2 mace (arena:afr:en)": "e882c9f9-bf30-46b6-bedc-379d2c80e5cb",
    "2 mace (mtgo::en)": "e882c9f9-bf30-46b6-bedc-379d2c80e5cb",
    "2 mace (mtgo:afr:en)": "e882c9f9-bf30-46b6-bedc-379d2c80e5cb",
    "2 mace (paper::en)": "e882c9f9-bf30-46b6-bedc-379d2c80e5cb",
    "2 mace (paper:afr:en)": "e882c9f9-bf30-46b6-bedc-379d2c80e5cb",
    "22 blue bird creature token with flying (::en)": "2a3d4bf9-2107-4686-8df5-cd7c934d0691",
    "22 blue bird creature token with flying (:teoc:en)": "2a3d4bf9-2107-4686-8df5-cd7c934d0691",
    "22 blue bird creature token with flying (mtgo::en)": "2a3d4bf9-2107-4686-8df5-cd7c934d0691",
    "22 blue bird creature token with flying (mtgo:teoc:en)": "2a3d4bf9-2107-4686-8df5-cd7c934d0691",
    "22 blue bird creature token with flying (paper::en)": "2a3d4bf9-2107-4686-8df5-cd7c934d0691",
    "22 blue bird creature token with flying (paper:teoc:en)": "2a3d4bf9-2107-4686-8df5-cd7c934d0691",
    "22 blue bird enchantment creature token with flying (::en)": "ca6ce21f-2a29-480e-91f9-b089232863ff",
    "22 blue bird enchantment creature token with flying (:tbng:en)": "ca6ce21f-2a29-480e-91f9-b089232863ff",
    "22 blue bird enchantment creature token with flying (paper::en)": "ca6ce21f-2a29-480e-91f9-b089232863ff",
    "22 blue bird enchantment creature token with flying (paper:tbng:en)": "ca6ce21f-2a29-480e-91f9-b089232863ff",
    "22 white cat beast creature token (::en)": "322ef76e-e0f0-48d7-a6ad-5d4c1c9ccb2e",
    "22 white cat beast creature token (:tfdn:en)": "322ef76e-e0f0-48d7-a6ad-5d4c1c9ccb2e",
    "22 white cat beast creature token (paper::en)": "322ef76e-e0f0-48d7-a6ad-5d4c1c9ccb2e",
    "22 white cat beast creature token (paper:tfdn:en)": "322ef76e-e0f0-48d7-a6ad-5d4c1c9ccb2e",
    "33 black beast creature token with deathtouch (::en)": "b56fd392-17c2-43d5-a92d-3f91beb8adfb",
    "33 black beast creature token with deathtouch (:tm3c:en)": "b56fd392-17c2-43d5-a92d-3f91beb8adfb",
    "33 black beast creature token with deathtouch (paper::en)": "b56fd392-17c2-43d5-a92d-3f91beb8adfb",
    "33 black beast creature token with deathtouch (paper:tm3c:en)": "b56fd392-17c2-43d5-a92d-3f91beb8adfb",
    "33 green beast (::en)": "215c8aec-f26f-4777-aa90-252e537f5df9",
    "33 green beast (:ttrc:en)": "215c8aec-f26f-4777-aa90-252e537f5df9",
    "33 green beast (paper::en)": "215c8aec-f26f-4777-aa90-252e537f5df9",
    "33 green beast (paper:ttrc:en)": "215c8aec-f26f-4777-aa90-252e537f5df9",
    "33 green beast creature (::en)": "215c8aec-f26f-4777-aa90-252e537f5df9",
    "33 green beast creature (:ttrc:en)": "215c8aec-f26f-4777-aa90-252e537f5df9",
    "33 green beast creature (paper::en)": "215c8aec-f26f-4777-aa90-252e537f5df9",
    "33 green beast creature (paper:ttrc:en)": "215c8aec-f26f-4777-aa90-252e537f5df9",
    "33 green beast creature token (::en)": "610def80-1303-488e-bfd9-4a27f031d20e",
    "33 green beast creature token (:ttrc:en)": "215c8aec-f26f-4777-aa90-252e537f5df9",
    "33 green beast creature token (:tust:en)": "610def80-1303-488e-bfd9-4a27f031d20e",
    "33 green beast creature token (paper::en)": "610def80-1303-488e-bfd9-4a27f031d20e",
    "33 green beast creature token (paper:ttrc:en)": "215c8aec-f26f-4777-aa90-252e537f5df9",
    "33 green beast creature token (paper:tust:en)": "610def80-1303-488e-bfd9-4a27f031d20e",
    "33 green beast creature token beast a green token (::en)": "610def80-1303-488e-bfd9-4a27f031d20e",
    "33 green beast creature token beast a green token (:tust:en)": "610def80-1303-488e-bfd9-4a27f031d20e",
    "33 green beast creature token beast a green token (paper::en)": "610def80-1303-488e-bfd9-4a27f031d20e",
    "33 green beast creature token beast a green token (paper:tust:en)": "610def80-1303-488e-bfd9-4a27f031d20e",
    "33 green beast token (::en)": "215c8aec-f26f-4777-aa90-252e537f5df9",
    "33 green beast token (:ttrc:en)": "215c8aec-f26f-4777-aa90-252e537f5df9",
    "33 green beast token (paper::en)": "215c8aec-f26f-4777-aa90-252e537f5df9",
    "33 green beast token (paper:ttrc:en)": "215c8aec-f26f-4777-aa90-252e537f5df9",
    "33 green phyrexian beast creature token with toxic 1 (::en)": "919381b0-2d23-4794-b4ff-923c23e18196",
    "33 green phyrexian beast creature token with toxic 1 (:tone:en)": "919381b0-2d23-4794-b4ff-923c23e18196",
    "33 green phyrexian beast creature token with toxic 1 (paper::en)": "919381b0-2d23-4794-b4ff-923c23e18196",
    "33 green phyrexian beast creature token with toxic 1 (paper:tone:en)": "919381b0-2d23-4794-b4ff-923c23e18196",
    "42 green beast creature token (::en)": "29b7ecd1-c70e-467c-a9ea-99c2668c3405",
    "42 green beast creature token (:takh:en)": "29b7ecd1-c70e-467c-a9ea-99c2668c3405",
    "42 green beast creature token (paper::en)": "29b7ecd1-c70e-467c-a9ea-99c2668c3405",
    "42 green beast creature token (paper:takh:en)": "29b7ecd1-c70e-467c-a9ea-99c2668c3405",
    "44 green beast creature token (::en)": "eb243b20-85e6-4eba-9403-42272975e8a5",
    "44 green beast creature token (:teoc:en)": "eb243b20-85e6-4eba-9403-42272975e8a5",
    "44 green beast creature token (mtgo::en)": "eb243b20-85e6-4eba-9403-42272975e8a5",
    "44 green beast creature token (mtgo:teoc:en)": "eb243b20-85e6-4eba-9403-42272975e8a5",
    "44 green beast creature token (paper::en)": "eb243b20-85e6-4eba-9403-42272975e8a5",
    "44 green beast creature token (paper:teoc:en)": "eb243b20-85e6-4eba-9403-42272975e8a5",
    "44 green beast creature token with trample (::en)": "859bda9a-fa90-4ad3-b0c1-6fc62e27c12f",
    "44 green beast creature token with trample (:tfra:en)": "859bda9a-fa90-4ad3-b0c1-6fc62e27c12f",
    "44 green beast creature token with trample (paper::en)": "859bda9a-fa90-4ad3-b0c1-6fc62e27c12f",
    "44 green beast creature token with trample (paper:tfra:en)": "859bda9a-fa90-4ad3-b0c1-6fc62e27c12f",
    "44 green fungus beast creature token with trample (::en)": "2646dda1-05f0-49e4-b610-19205784b3b0",
    "44 green fungus beast creature token with trample (:tsoc:en)": "2646dda1-05f0-49e4-b610-19205784b3b0",
    "44 green fungus beast creature token with trample (mtgo::en)": "2646dda1-05f0-49e4-b610-19205784b3b0",
    "44 green fungus beast creature token with trample (mtgo:tsoc:en)": "2646dda1-05f0-49e4-b610-19205784b3b0",
    "44 green fungus beast creature token with trample (paper::en)": "2646dda1-05f0-49e4-b610-19205784b3b0",
    "44 green fungus beast creature token with trample (paper:tsoc:en)": "2646dda1-05f0-49e4-b610-19205784b3b0",
    "44 green phyrexian beast creature token (::en)": "11bafc20-499d-42ab-a2d4-8cd656008994",
    "44 green phyrexian beast creature token (:tfdc:en)": "11bafc20-499d-42ab-a2d4-8cd656008994",
    "44 green phyrexian beast creature token (paper::en)": "11bafc20-499d-42ab-a2d4-8cd656008994",
    "44 green phyrexian beast creature token (paper:tfdc:en)": "11bafc20-499d-42ab-a2d4-8cd656008994",
    "44 red and green beast creature token with trample (::en)": "33521793-69f2-4a95-a4da-d28add4e5e93",
    "44 red and green beast creature token with trample (:trvr:en)": "33521793-69f2-4a95-a4da-d28add4e5e93",
    "44 red and green beast creature token with trample (paper::en)": "33521793-69f2-4a95-a4da-d28add4e5e93",
    "44 red and green beast creature token with trample (paper:trvr:en)": "33521793-69f2-4a95-a4da-d28add4e5e93",
    "44 white beast creature token with this creature cant attack or block alone (::en)": "f43e18d8-529d-4d63-b627-b9d9fa4f3f38",
    "44 white beast creature token with this creature cant attack or block alone (:tdsk:en)": "f43e18d8-529d-4d63-b627-b9d9fa4f3f38",
    "44 white beast creature token with this creature cant attack or block alone (arena::en)": "f43e18d8-529d-4d63-b627-b9d9fa4f3f38",
    "44 white beast creature token with this creature cant attack or block alone (arena:tdsk:en)": "f43e18d8-529d-4d63-b627-b9d9fa4f3f38",
    "44 white beast creature token with this creature cant attack or block alone (mtgo::en)": "f43e18d8-529d-4d63-b627-b9d9fa4f3f38",
    "44 white beast creature token with this creature cant attack or block alone (mtgo:tdsk:en)": "f43e18d8-529d-4d63-b627-b9d9fa4f3f38",
    "44 white beast creature token with this creature cant attack or block alone (paper::en)": "f43e18d8-529d-4d63-b627-b9d9fa4f3f38",
    "44 white beast creature token with this creature cant attack or block alone (paper:tdsk:en)": "f43e18d8-529d-4d63-b627-b9d9fa4f3f38",
    "55 green beast creature token with trample (::en)": "44675b6a-ea5a-44f1-9f2c-3725cdfcc814",
    "55 green beast creature token with trample (:tc18:en)": "44675b6a-ea5a-44f1-9f2c-3725cdfcc814",
    "55 green beast creature token with trample (paper::en)": "44675b6a-ea5a-44f1-9f2c-3725cdfcc814",
    "55 green beast creature token with trample (paper:tc18:en)": "44675b6a-ea5a-44f1-9f2c-3725cdfcc814",
    "66 colorless beast artifact creature token (::en)": "4de1d095-459f-42fd-9d9f-8f71d002a5b2",
    "66 colorless beast artifact creature token (:tkld:en)": "4de1d095-459f-42fd-9d9f-8f71d002a5b2",
    "66 colorless beast artifact creature token (paper::en)": "4de1d095-459f-42fd-9d9f-8f71d002a5b2",
    "66 colorless beast artifact creature token (paper:tkld:en)": "4de1d095-459f-42fd-9d9f-8f71d002a5b2",
    "88 red green and white beast creature token (::en)": "a7382e4b-43dc-4b35-8a9e-ab886ea0a981",
    "88 red green and white beast creature token (:tala:en)": "a7382e4b-43dc-4b35-8a9e-ab886ea0a981",
    "88 red green and white beast creature token (paper::en)": "a7382e4b-43dc-4b35-8a9e-ab886ea0a981",
    "88 red green and white beast creature token (paper:tala:en)": "a7382e4b-43dc-4b35-8a9e-ab886ea0a981",
    "ach hans run (::en)": "84f2c8f5-8e11-4639-b7de-00e4a2cbabee",
    "ach hans run (:unh:en)": "84f2c8f5-8e11-4639-b7de-00e4a2cbabee",
    "ach hans run (paper::en)": "84f2c8f5-8e11-4639-b7de-00e4a2cbabee",
    "ach hans run (paper:unh:en)": "84f2c8f5-8e11-4639-b7de-00e4a2cbabee",
    "agate instigator a 11 red lizard rogue creature token with whenever another creature you control enters this creature deals 1 damage to each opponent (::en)": "917f0578-eb06-4317-9279-70f5e1eff5b2",
    "agate instigator a 11 red lizard rogue creature token with whenever another creature you control enters this creature deals 1 damage to each opponent (:tblc:en)": "917f0578-eb06-4317-9279-70f5e1eff5b2",
    "agate instigator a 11 red lizard rogue creature token with whenever another creature you control enters this creature deals 1 damage to each opponent (paper::en)": "917f0578-eb06-4317-9279-70f5e1eff5b2",
    "agate instigator a 11 red lizard rogue creature token with whenever another creature you control enters this creature deals 1 damage to each opponent (paper:tblc:en)": "917f0578-eb06-4317-9279-70f5e1eff5b2",
    "beast (::en)": "215c8aec-f26f-4777-aa90-252e537f5df9",
    "beast (:ttrc:en)": "215c8aec-f26f-4777-aa90-252e537f5df9",
    "beast (:tust:en)": "610def80-1303-488e-bfd9-4a27f031d20e",
    "beast (paper::en)": "215c8aec-f26f-4777-aa90-252e537f5df9",
    "beast (paper:ttrc:en)": "215c8aec-f26f-4777-aa90-252e537f5df9",
    "beast (paper:tust:en)": "610def80-1303-488e-bfd9-4a27f031d20e",
    "beast a green token (::en)": "610def80-1303-488e-bfd9-4a27f031d20e",
    "beast a green token (:tust:en)": "610def80-1303-488e-bfd9-4a27f031d20e",
    "beast a green token (paper::en)": "610def80-1303-488e-bfd9-4a27f031d20e",
    "beast a green token (paper:tust:en)": "610def80-1303-488e-bfd9-4a27f031d20e",
    "beast beast (::en)": "610def80-1303-488e-bfd9-4a27f031d20e",
    "beast beast (:tust:en)": "610def80-1303-488e-bfd9-4a27f031d20e",
    "beast beast (paper::en)": "610def80-1303-488e-bfd9-4a27f031d20e",
    "beast beast (paper:tust:en)": "610def80-1303-488e-bfd9-4a27f031d20e",
    "carnivore a 31 red beast creature token (::en)": "8437b125-6057-4d17-9f2c-28ea56553f84",
    "carnivore a 31 red beast creature token (:tema:en)": "8437b125-6057-4d17-9f2c-28ea56553f84",
    "carnivore a 31 red beast creature token (paper::en)": "8437b125-6057-4d17-9f2c-28ea56553f84",
    "carnivore a 31 red beast creature token (paper:tema:en)": "8437b125-6057-4d17-9f2c-28ea56553f84",
    "copy a colorless token (::en)": "d5549cce-eea6-4392-af06-95d98451906c",
    "copy a colorless token (:tgk1:en)": "a020dc47-3747-4123-9954-f0e87a858b8c",
    "copy a colorless token (:ttrc:en)": "d5549cce-eea6-4392-af06-95d98451906c",
    "copy a colorless token (paper::en)": "d5549cce-eea6-4392-af06-95d98451906c",
    "copy a colorless token (paper:tgk1:en)": "a020dc47-3747-4123-9954-f0e87a858b8c",
    "copy a colorless token (paper:ttrc:en)": "d5549cce-eea6-4392-af06-95d98451906c",
    "copy a colorless token 11 blue and black horror creature token with flying (::en)": "a020dc47-3747-4123-9954-f0e87a858b8c",
    "copy a colorless token 11 blue and black horror creature token with flying (:tgk1:en)": "a020dc47-3747-4123-9954-f0e87a858b8c",
    "copy a colorless token 11 blue and black horror creature token with flying (paper::en)": "a020dc47-3747-4123-9954-f0e87a858b8c",
    "copy a colorless token 11 blue and black horror creature token with flying (paper:tgk1:en)": "a020dc47-3747-4123-9954-f0e87a858b8c",
    "eomer king of rohan (::en)": "5f48930a-d7bd-410b-995a-4e2837aabb25",
    "eomer king of rohan (:ltc:en)": "5f48930a-d7bd-410b-995a-4e2837aabb25",
    "eomer king of rohan (mtgo::en)": "5f48930a-d7bd-410b-995a-4e2837aabb25",
    "eomer king of rohan (mtgo:ltc:en)": "5f48930a-d7bd-410b-995a-4e2837aabb25",
    "eomer king of rohan (paper::en)": "5f48930a-d7bd-410b-995a-4e2837aabb25",
    "eomer king of rohan (paper:ltc:en)": "5f48930a-d7bd-410b-995a-4e2837aabb25",
    "etali primal conqueror (::en)": "95c14c4d-6c16-4826-8d93-d89ad04aee09",
    "etali primal conqueror (:mom:en)": "95c14c4d-6c16-4826-8d93-d89ad04aee09",
    "etali primal conqueror (arena::en)": "95c14c4d-6c16-4826-8d93-d89ad04aee09",
    "etali primal conqueror (arena:mom:en)": "95c14c4d-6c16-4826-8d93-d89ad04aee09",
    "etali primal conqueror (mtgo::en)": "95c14c4d-6c16-4826-8d93-d89ad04aee09",
    "etali primal conqueror (mtgo:mom:en)": "95c14c4d-6c16-4826-8d93-d89ad04aee09",
    "etali primal conqueror (paper::en)": "95c14c4d-6c16-4826-8d93-d89ad04aee09",
    "etali primal conqueror (paper:mom:en)": "95c14c4d-6c16-4826-8d93-d89ad04aee09",
    "etali primal conqueror etali primal sickness (::en)": "95c14c4d-6c16-4826-8d93-d89ad04aee09",
    "etali primal conqueror etali primal sickness (:mom:en)": "95c14c4d-6c16-4826-8d93-d89ad04aee09",
    "etali primal conqueror etali primal sickness (arena::en)": "95c14c4d-6c16-4826-8d93-d89ad04aee09",
    "etali primal conqueror etali primal sickness (arena:mom:en)": "95c14c4d-6c16-4826-8d93-d89ad04aee09",
    "etali primal conqueror etali primal sickness (mtgo::en)": "95c14c4d-6c16-4826-8d93-d89ad04aee09",
    "etali primal conqueror etali primal sickness (mtgo:mom:en)": "95c14c4d-6c16-4826-8d93-d89ad04aee09",
    "etali primal conqueror etali primal sickness (paper::en)": "95c14c4d-6c16-4826-8d93-d89ad04aee09",
    "etali primal conqueror etali primal sickness (paper:mom:en)": "95c14c4d-6c16-4826-8d93-d89ad04aee09",
    "etali primal sickness (::en)": "95c14c4d-6c16-4826-8d93-d89ad04aee09",
    "etali primal sickness (:mom:en)": "95c14c4d-6c16-4826-8d93-d89ad04aee09",
    "etali primal sickness (arena::en)": "95c14c4d-6c16-4826-8d93-d89ad04aee09",
    "etali primal sickness (arena:mom:en)": "95c14c4d-6c16-4826-8d93-d89ad04aee09",
    "etali primal sickness (mtgo::en)": "95c14c4d-6c16-4826-8d93-d89ad04aee09",
    "etali primal sickness (mtgo:mom:en)": "95c14c4d-6c16-4826-8d93-d89ad04aee09",
    "etali primal sickness (paper::en)": "95c14c4d-6c16-4826-8d93-d89ad04aee09",
    "etali primal sickness (paper:mom:en)": "95c14c4d-6c16-4826-8d93-d89ad04aee09",
    "forest (::en)": "722111d4-99f4-463b-b232-96821c18f189",
    "forest (::fr)": "cf5c185c-d1af-46a8-92bd-0f39cdf943eb",
    "forest (:ktk:en)": "722111d4-99f4-463b-b232-96821c18f189",
    "forest (:ktk:fr)": "b539bdb6-5403-4e08-8e1f-578f06b96d3e",
    "forest (:mdd:en)": "2e781bfd-f8cb-4d20-b977-4359f3a21311",
    "forest (:trk:fr)": "cf5c185c-d1af-46a8-92bd-0f39cdf943eb",
    "forest (arena::en)": "722111d4-99f4-463b-b232-96821c18f189",
    "forest (arena::fr)": "cf5c185c-d1af-46a8-92bd-0f39cdf943eb",
    "forest (arena:ktk:en)": "722111d4-99f4-463b-b232-96821c18f189",
    "forest (arena:mdd:en)": "2e781bfd-f8cb-4d20-b977-4359f3a21311",
    "forest (arena:trk:fr)": "cf5c185c-d1af-46a8-92bd-0f39cdf943eb",
    "forest (mtgo::en)": "722111d4-99f4-463b-b232-96821c18f189",
    "forest (mtgo::fr)": "cf5c185c-d1af-46a8-92bd-0f39cdf943eb",
    "forest (mtgo:ktk:en)": "722111d4-99f4-463b-b232-96821c18f189",
    "forest (mtgo:ktk:fr)": "b539bdb6-5403-4e08-8e1f-578f06b96d3e",
    "forest (mtgo:mdd:en)": "2e781bfd-f8cb-4d20-b977-4359f3a21311",
    "forest (mtgo:trk:fr)": "cf5c185c-d1af-46a8-92bd-0f39cdf943eb",
    "forest (paper::en)": "722111d4-99f4-463b-b232-96821c18f189",
    "forest (paper::fr)": "cf5c185c-d1af-46a8-92bd-0f39cdf943eb",
    "forest (paper:ktk:en)": "722111d4-99f4-463b-b232-96821c18f189",
    "forest (paper:ktk:fr)": "b539bdb6-5403-4e08-8e1f-578f06b96d3e",
    "forest (paper:mdd:en)": "2e781bfd-f8cb-4d20-b977-4359f3a21311",
    "forest (paper:trk:fr)": "cf5c185c-d1af-46a8-92bd-0f39cdf943eb",
    "foret (::fr)": "cf5c185c-d1af-46a8-92bd-0f39cdf943eb",
    "foret (:ktk:fr)": "b539bdb6-5403-4e08-8e1f-578f06b96d3e",
    "foret (:trk:fr)": "cf5c185c-d1af-46a8-92bd-0f39cdf943eb",
    "foret (arena::fr)": "cf5c185c-d1af-46a8-92bd-0f39cdf943eb",
    "foret (arena:trk:fr)": "cf5c185c-d1af-46a8-92bd-0f39cdf943eb",
    "foret (mtgo::fr)": "cf5c185c-d1af-46a8-92bd-0f39cdf943eb",
    "foret (mtgo:ktk:fr)": "b539bdb6-5403-4e08-8e1f-578f06b96d3e",
    "foret (mtgo:trk:fr)": "cf5c185c-d1af-46a8-92bd-0f39cdf943eb",
    "foret (paper::fr)": "cf5c185c-d1af-46a8-92bd-0f39cdf943eb",
    "foret (paper:ktk:fr)": "b539bdb6-5403-4e08-8e1f-578f06b96d3e",
    "foret (paper:trk:fr)": "cf5c185c-d1af-46a8-92bd-0f39cdf943eb",
    "goblin (::en)": "5819e3f3-da49-4003-88ce-f3b7bb495787",
    "goblin (:unf:en)": "5819e3f3-da49-4003-88ce-f3b7bb495787",
    "goblin (mtgo::en)": "5819e3f3-da49-4003-88ce-f3b7bb495787",
    "goblin (mtgo:unf:en)": "5819e3f3-da49-4003-88ce-f3b7bb495787",
    "goblin (paper::en)": "5819e3f3-da49-4003-88ce-f3b7bb495787",
    "goblin (paper:unf:en)": "5819e3f3-da49-4003-88ce-f3b7bb495787",
    "green dinosaur beast creature token with trample (::en)": "9d447365-3aca-4996-9098-efcbe6f28f57",
    "green dinosaur beast creature token with trample (:tiko:en)": "9d447365-3aca-4996-9098-efcbe6f28f57",
    "green dinosaur beast creature token with trample (paper::en)": "9d447365-3aca-4996-9098-efcbe6f28f57",
    "green dinosaur beast creature token with trample (paper:tiko:en)": "9d447365-3aca-4996-9098-efcbe6f28f57",
    "grizzly bears (:10e:en)": "409f9b88-f03e-40b6-9883-68c14c37c0de",
    "grizzly bears (::en)": "409f9b88-f03e-40b6-9883-68c14c37c0de",
    "grizzly bears (mtgo:10e:en)": "409f9b88-f03e-40b6-9883-68c14c37c0de",
    "grizzly bears (mtgo::en)": "409f9b88-f03e-40b6-9883-68c14c37c0de",
    "grizzly bears (paper:10e:en)": "409f9b88-f03e-40b6-9883-68c14c37c0de",
    "grizzly bears (paper::en)": "409f9b88-f03e-40b6-9883-68c14c37c0de",
    "lightning bolt (::en)": "7673784e-db4b-43a1-8d55-1bb9fc1e284f",
    "lightning bolt (:msc:en)": "7673784e-db4b-43a1-8d55-1bb9fc1e284f",
    "lightning bolt (arena::en)": "7673784e-db4b-43a1-8d55-1bb9fc1e284f",
    "lightning bolt (arena:msc:en)": "7673784e-db4b-43a1-8d55-1bb9fc1e284f",
    "lightning bolt (mtgo::en)": "7673784e-db4b-43a1-8d55-1bb9fc1e284f",
    "lightning bolt (mtgo:msc:en)": "7673784e-db4b-43a1-8d55-1bb9fc1e284f",
    "lightning bolt (paper::en)": "7673784e-db4b-43a1-8d55-1bb9fc1e284f",
    "lightning bolt (paper:msc:en)": "7673784e-db4b-43a1-8d55-1bb9fc1e284f",
    "marit lage a legendary 2020 black avatar creature token with flying and indestructible (::en)": "a5dd2627-3118-4643-83e2-4637f8821ab4",
    "marit lage a legendary 2020 black avatar creature token with flying and indestructible (:sld:en)": "a5dd2627-3118-4643-83e2-4637f8821ab4",
    "marit lage a legendary 2020 black avatar creature token with flying and indestructible (:tm3c:en)": "25fca5a7-3b61-4e1e-83a3-a312c06fd922",
    "marit lage a legendary 2020 black avatar creature token with flying and indestructible (paper::en)": "a5dd2627-3118-4643-83e2-4637f8821ab4",
    "marit lage a legendary 2020 black avatar creature token with flying and indestructible (paper:sld:en)": "a5dd2627-3118-4643-83e2-4637f8821ab4",
    "marit lage a legendary 2020 black avatar creature token with flying and indestructible (paper:tm3c:en)": "25fca5a7-3b61-4e1e-83a3-a312c06fd922",
    "nalaar aetherjet a colorless vehicle artifact token with flying and crew 2 (::en)": "8f712a61-12c3-4d8e-93be-2b00dce4acbc",
    "nalaar aetherjet a colorless vehicle artifact token with flying and crew 2 (:tdrc:en)": "8f712a61-12c3-4d8e-93be-2b00dce4acbc",
    "nalaar aetherjet a colorless vehicle artifact token with flying and crew 2 (paper::en)": "8f712a61-12c3-4d8e-93be-2b00dce4acbc",
    "nalaar aetherjet a colorless vehicle artifact token with flying and crew 2 (paper:tdrc:en)": "8f712a61-12c3-4d8e-93be-2b00dce4acbc",
    "phyrexian beast (::en)": "919381b0-2d23-4794-b4ff-923c23e18196",
    "phyrexian beast (:tone:en)": "919381b0-2d23-4794-b4ff-923c23e18196",
    "phyrexian beast (paper::en)": "919381b0-2d23-4794-b4ff-923c23e18196",
    "phyrexian beast (paper:tone:en)": "919381b0-2d23-4794-b4ff-923c23e18196",
    "the black beast of aaargh a legendary 2020 black avatar creature token with flying and indestructible (::en)": "a5dd2627-3118-4643-83e2-4637f8821ab4",
    "the black beast of aaargh a legendary 2020 black avatar creature token with flying and indestructible (:sld:en)": "a5dd2627-3118-4643-83e2-4637f8821ab4",
    "the black beast of aaargh a legendary 2020 black avatar creature token with flying and indestructible (paper::en)": "a5dd2627-3118-4643-83e2-4637f8821ab4",
    "the black beast of aaargh a legendary 2020 black avatar creature token with flying and indestructible (paper:sld:en)": "a5dd2627-3118-4643-83e2-4637f8821ab4"
};
