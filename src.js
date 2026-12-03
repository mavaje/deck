var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// value.ts
function is_nullish(value) {
  return value === null || value === void 0 || Number.isNaN(value);
}
var init_value = __esm({
  "value.ts"() {
  }
});

// ui/xml.ts
function create_element(tag, parameters, namespace) {
  let attributes = {};
  let children = null;
  parameters.forEach((parameter) => {
    if (Array.isArray(parameter)) {
      children = parameter;
    } else if (typeof parameter === "object" && !(parameter instanceof Node)) {
      if (parameter) Object.assign(attributes, parameter);
    } else {
      children ??= [];
      children.push(parameter);
    }
  });
  let element;
  if ("id" in attributes) {
    element = document.getElementById(String(attributes.id));
  }
  element ??= namespace ? document.createElementNS(namespace, tag) : document.createElement(tag);
  if (children) {
    const new_children = children.filter((child) => child || child === 0).map((child) => child instanceof Node ? child : document.createTextNode(String(child)));
    const new_set = new Set(new_children);
    const ignore_children = /* @__PURE__ */ new Set();
    for (const old_child of [...element.childNodes]) {
      if (!new_set.has(old_child)) {
        const listeners2 = EVENT_LISTENERS.get(old_child);
        if (listeners2?.remove) {
          listeners2.remove(void 0);
          ignore_children.add(old_child);
        } else {
          old_child.remove();
        }
      }
    }
    let last_child = null;
    for (const new_child of new_children) {
      if (last_child) {
        let previous_child = last_child;
        while (ignore_children.has(previous_child.nextSibling)) {
          previous_child = previous_child.nextSibling;
        }
        if (new_child !== previous_child.nextSibling) {
          previous_child.after(new_child);
        }
      } else {
        let first_child = element.firstChild;
        while (ignore_children.has(first_child)) {
          first_child = first_child.nextSibling;
        }
        if (new_child !== first_child) {
          element.insertBefore(new_child, first_child);
        }
      }
      last_child = new_child;
    }
  }
  const listeners = EVENT_LISTENERS.get(element) ?? {};
  listeners.refresh?.(void 0);
  Object.entries(attributes).forEach(([key, value]) => {
    key = key.replaceAll("_", "-");
    if (is_nullish(value) || value === false) {
      if (key.startsWith("on")) {
        const event = key.slice(2);
        element.removeEventListener(event, listeners[event]);
        delete listeners[event];
      } else {
        element.removeAttribute(key);
      }
      return;
    }
    switch (key) {
      case "class":
        if (!Array.isArray(value)) value = value.split(/\s+/g);
        value = value.filter(Boolean);
        element.className = value.join(" ");
        return;
      case "style":
        element.removeAttribute("style");
        if (typeof value === "object" && "style" in element) {
          Object.entries(value).map(([k, v]) => {
            if (v) element.style.setProperty(
              k.replaceAll("_", "-"),
              String(v)
            );
          });
        } else {
          element.setAttribute(key, String(value));
        }
        return;
      case "value":
        element.setAttribute(key, String(value));
        element.value = value;
        return;
      default:
        if (key.startsWith("on") && typeof value === "function") {
          const event = key.slice(2);
          switch (event) {
            case "timeout":
              setTimeout(() => value(element));
              break;
            default:
              const listener = (event2) => value(element, event2);
              element.removeEventListener(event, listeners[event]);
              element.addEventListener(event, listener);
              listeners[event] = listener;
          }
        } else {
          element.setAttribute(key, String(value));
        }
    }
  });
  if (Object.entries(listeners).length > 0) {
    EVENT_LISTENERS.set(element, listeners);
  } else {
    EVENT_LISTENERS.delete(element);
  }
  return element;
}
function fade_out_class(class_name, duration) {
  let remove_timeout = null;
  return {
    onremove: (element) => {
      element.classList.add(class_name);
      remove_timeout = setTimeout(() => element.remove(), duration);
    },
    onrefresh: (element) => {
      element.classList.remove(class_name);
      clearTimeout(remove_timeout);
    }
  };
}
var EVENT_LISTENERS, HTML, SVG;
var init_xml = __esm({
  "ui/xml.ts"() {
    init_value();
    EVENT_LISTENERS = /* @__PURE__ */ new WeakMap();
    HTML = new Proxy(
      {},
      {
        get(_, tag) {
          return (...parameters) => {
            return create_element(tag, parameters);
          };
        }
      }
    );
    SVG = new Proxy(
      {},
      {
        get(_, tag) {
          return (...parameters) => {
            return create_element(tag, parameters, "http://www.w3.org/2000/svg");
          };
        }
      }
    );
  }
});

// text.ts
function words_to_number(word) {
  const words = word.split(" ");
  const ten = TENS.indexOf(words[0]);
  if (ten > 1) {
    switch (words.length) {
      case 1:
        return 10 * ten;
      case 2:
        const unit2 = UNITS.indexOf(words[1]);
        if (unit2 > -1) {
          return 10 * ten + unit2;
        }
    }
  }
  const teen = TEENS.indexOf(words[0]);
  if (teen > -1 && words.length === 1) {
    return 10 + teen;
  }
  const unit = UNITS.indexOf(words[0]);
  if (unit > -1 && words.length === 1) {
    return unit;
  }
  return null;
}
function fraction(number) {
  const fraction2 = {
    [0.5]: "\xBD"
  }[Math.abs(number % 1)];
  if (fraction2) {
    const integer = Math.trunc(number);
    return integer ? `${integer}${fraction2}` : fraction2;
  }
  return `${number}`;
}
function normalise(text, uppercase = false, strip = /[^\s\d\p{L}]/giu, separator = " ") {
  if (!text) return text;
  return (uppercase === null ? text : uppercase ? text.toUpperCase() : text.toLowerCase()).normalize("NFKD").replaceAll(strip, "").replaceAll(/^\s+|\s+$/g, "").replaceAll(/\s+/g, separator);
}
function preserve_case(target, template) {
  if (!target) return "";
  if (!template) return target;
  const first = template[0];
  const last = template.slice(-1);
  if (first === first.toLowerCase()) {
    return target.toLowerCase();
  } else if (last === last.toUpperCase()) {
    return target.toUpperCase();
  } else {
    return target;
  }
}
function trigram(a, b) {
  if (!a || !b) return 0;
  if (a === b) return 1;
  const [
    trigrams_a,
    trigrams_b
  ] = [a, b].map((string) => {
    const set = /* @__PURE__ */ new Set();
    string = ` ${string} `;
    for (let i = 0; i < string.length - 2; i++) {
      set.add(string.slice(i, i + 3));
    }
    return set;
  });
  if (trigrams_a.size === 0 || trigrams_b.size === 0) return 0;
  return trigrams_a.intersection(trigrams_b).size / trigrams_a.union(trigrams_b).size;
}
function plural(count, noun, plural_noun = `${noun}s`) {
  return count === 1 ? noun : plural_noun;
}
function count_plural(count, noun, plural_noun = `${noun}s`) {
  return `${count} ${plural(count, noun, plural_noun)}`;
}
function compare(a, b) {
  return COMPARATOR.compare(a, b);
}
var UNITS, TEENS, TENS, COMPARATOR;
var init_text = __esm({
  "text.ts"() {
    UNITS = [
      "zero",
      "one",
      "two",
      "three",
      "four",
      "five",
      "six",
      "seven",
      "eight",
      "nine"
    ];
    TEENS = [
      "ten",
      "eleven",
      "twelve",
      "thirteen",
      "fourteen",
      "fifteen",
      "sixteen",
      "seventeen",
      "eighteen",
      "nineteen"
    ];
    TENS = [
      null,
      null,
      "twenty",
      "thirty",
      "forty",
      "fifty",
      "sixty",
      "seventy",
      "eighty",
      "ninety"
    ];
    COMPARATOR = new Intl.Collator("en", { numeric: true });
  }
});

// designation/designation.ts
var Designation;
var init_designation = __esm({
  "designation/designation.ts"() {
    init_text();
    Designation = class _Designation {
      constructor(name, codes = []) {
        this.name = name;
        this.codes = codes;
      }
      name;
      codes;
      static prefix;
      static allows_numeric_keys = false;
      static card_names = [
        "conspiracy"
      ];
      l10n_key() {
        const { prefix } = this.constructor;
        return `${prefix}.${this.code()}`;
      }
      code() {
        return this.codes[0] ?? this.name;
      }
      regexp(code) {
        return new RegExp(`^(${normalise(code).replaceAll(" ", ".?")})$`, "i");
      }
      regexps() {
        return [this.name, ...this.codes].map((code) => this.regexp(code));
      }
      matches(input, exclude_card_names = false) {
        let regexps = this.regexps();
        if (exclude_card_names) {
          regexps = regexps.filter((re) => !_Designation.card_names.some((code) => re.test(code)));
        }
        return regexps.some((re) => re.test(input));
      }
      toString() {
        return this.code();
      }
      static match(input, exclude_card_names = false) {
        if (!input) return null;
        if (!this.allows_numeric_keys && !Number.isNaN(Number.parseInt(input))) return null;
        const map = this.map();
        if (map[input]) return map[input];
        for (const instance of this.all()) {
          if (instance.matches(input, exclude_card_names)) {
            return instance;
          }
        }
        return null;
      }
      static all() {
        return Object.values(this.map());
      }
      static map() {
        const collected = /* @__PURE__ */ new Set();
        return Object.fromEntries(
          Object.entries(this).filter(([_, value]) => {
            if (value instanceof this && !collected.has(value)) {
              collected.add(value);
              return true;
            }
            return false;
          })
        );
      }
      static clear() {
        Object.keys(this.map()).forEach((key) => delete this[key]);
      }
    };
  }
});

// designation/zone.ts
var Zone;
var init_zone = __esm({
  "designation/zone.ts"() {
    init_designation();
    init_text();
    Zone = class _Zone extends Designation {
      constructor(name, codes, cards = [0], copy_limit = null, card_types = null) {
        super(name, codes);
        this.name = name;
        this.codes = codes;
        this.cards = cards;
        this.copy_limit = copy_limit;
        this.card_types = card_types;
        if (this.card_types) {
          this.filters.push((card) => !card.card || this.card_types.some((type) => {
            const [card_type, subtype] = type.split(" - ");
            return card.is_card_type(card_type) && (!subtype || card.is_type(subtype));
          }));
        }
      }
      name;
      codes;
      cards;
      copy_limit;
      card_types;
      static prefix = "zone";
      static vanguard = new _Zone("Vanguard", ["vanguard"], 1, 1, ["Vanguard"]);
      static conspiracy = new _Zone("Conspiracy", ["conspiracy"], [0], null, ["Conspiracy"]);
      static hero = new _Zone("Hero", ["hero"], 1, 1, ["Hero"]);
      static commander = new _Zone("Commander", ["cmdr", "commanders", "brawlers", "oathbreakers"]);
      static companion = new _Zone("Companion", ["cmpn", "companions"]).with_filter((card) => card.has_keyword("Companion"));
      static deck = new _Zone("Deck", ["main", "main board", "main deck"]);
      static sideboard = new _Zone("Sideboard", ["sb", "side board", "side"]);
      static stickers = new _Zone("Sticker Deck", ["stickers"], [10], 1, ["Stickers"]);
      static attractions = new _Zone("Attraction Deck", ["attractions"], 10, 1, ["Artifact - Attraction"]);
      static contraptions = new _Zone("Contraption Deck", ["contraptions"], [15], 1, ["Artifact - Contraption"]);
      static planar = new _Zone("Planar Deck", ["planar", "planes"], [10], 1, ["Plane", "Phenomenon"]);
      static schemes = new _Zone("Scheme Deck", ["schemes", "archenemy"], [20], 2, ["Scheme"]);
      static tokens = new _Zone("Tokens", ["tokens", "emblems", "dungeons"], [20], 2, ["Token", "Emblem", "Dungeon", "Card"]);
      static maybeboard = new _Zone("Maybeboard", ["mb", "maybe board", "maybe"]);
      static acquireboard = new _Zone("Acquireboard", ["ab", "acquire", "acquire board"]);
      static DEFAULT = this.deck;
      static STARTING_DECK = [
        this.commander,
        this.deck
      ];
      static STANDARD = [
        this.commander,
        this.companion,
        this.deck,
        this.sideboard
      ];
      filters = [];
      is_default() {
        return this === _Zone.DEFAULT;
      }
      min_cards() {
        return (Array.isArray(this.cards) ? this.cards[0] : this.cards) ?? 0;
      }
      max_cards() {
        return (Array.isArray(this.cards) ? this.cards[1] : this.cards) ?? Infinity;
      }
      regexp(code) {
        return new RegExp(`^(${normalise(code).replaceAll(" ", ".?").replaceAll(/s$/g, "s?")})({top})?$`, "i");
      }
      can_include(card) {
        return this.filters.every((filter) => filter(card));
      }
      with_filter(filter) {
        this.filters.push(filter);
        return this;
      }
      has_filter() {
        return this.filters.length > 0;
      }
      static default_for(card) {
        for (const zone of this.all()) {
          if (zone.has_filter() && zone.can_include(card)) {
            return zone;
          }
        }
        return _Zone.deck;
      }
    };
  }
});

// scryfall/cache.ts
var Cache;
var init_cache = __esm({
  "scryfall/cache.ts"() {
    Cache = class {
      constructor(data = {}) {
        this.data = data;
      }
      data;
      normalise_key(key) {
        return key;
      }
      has(key) {
        key = this.normalise_key(key);
        return key in this.data;
      }
      has_any(keys) {
        return keys.some((key) => this.has(key));
      }
      get(key) {
        key = this.normalise_key(key);
        return this.data[key];
      }
      get_any(keys) {
        const key = keys.find((key2) => this.has(key2));
        return this.get(key);
      }
      put(key, data) {
        key = this.normalise_key(key);
        this.data[key] = data;
        return data;
      }
      put_each(keys, data) {
        keys.forEach((key) => this.put(key, data));
      }
      put_all(data) {
        Object.entries(data).forEach(([key, data2]) => this.put(key, data2));
      }
      remember(key, evaluate) {
        return this.get(key) ?? this.put(key, evaluate());
      }
      forget(key) {
        key = this.normalise_key(key);
        delete this.data[key];
      }
      dump() {
        const sorted_data = {};
        Object.keys(this.data).sort().forEach((key) => sorted_data[key] = this.data[key]);
        console.log(sorted_data);
      }
    };
  }
});

// designation/language.ts
var Language;
var init_language = __esm({
  "designation/language.ts"() {
    init_designation();
    init_text();
    Language = class _Language extends Designation {
      constructor(name, codes = [], ignore_for_search = false, detector = null, has_font = false) {
        super(name, codes);
        this.ignore_for_search = ignore_for_search;
        this.detector = detector;
        this.has_font = has_font;
      }
      ignore_for_search;
      detector;
      has_font;
      static prefix = "lang";
      static english = new _Language("English", ["en"], true);
      static spanish = new _Language("Spanish", ["es", "sp"]);
      static french = new _Language("French", ["fr"]);
      static german = new _Language("German", ["de", "ge"]);
      static italian = new _Language("Italian", ["it"]);
      static portuguese = new _Language("Portuguese", ["pt"]);
      static korean = new _Language("Korean", ["ko", "kr"], false, /[\u1100-\u11FF\u3130-\u318F\uA960-\uA97F\uAC00-\uD7AF\uD7B0-\uD7FF]/);
      static japanese = new _Language("Japanese", ["ja", "jp"], false, /[\u3040-\u309F\u30A0-\u30FA\u30FC-\u30FF\u31F0-\u31FF\uFF66-\uFF9F\u3005]/);
      static russian = new _Language("Russian", ["ru", "rs"], false, /[\u0400-\u04FF]/);
      static chinese_simplified = new _Language("Simplified Chinese", ["zhs", "cs"], false, /[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF\u{20000}-\u{3134F}]/u);
      static chinese_traditional = new _Language("Traditional Chinese", ["zht", "ct"], false);
      static hebrew = new _Language("Hebrew", ["he"], true, /[\u0590-\u05FF\uFB1D-\uFB4F]/);
      static latin = new _Language("Latin", ["la"], true);
      static ancient_greek = new _Language("Ancient Greek", ["grc", "ag"], true, /[\u0370-\u03FF\u1F00-\u1FFF]/);
      static arabic = new _Language("Arabic", ["ar"], true, /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/);
      static sanskrit = new _Language("Sanskrit", ["sa"], true, /[\u0900-\u097F\uA8E0-\uA8FF\u1CD0-\u1CFF]/);
      static phyrexian = new _Language("Phyrexian", ["ph"], true, /^\|/, true);
      static quenya = new _Language("Quenya", ["qya"], true, /[\uE000-\uE07F]/, true);
      static dwarvish = new _Language("Dwarvish", ["dw"], true, /[\u16A0-\u16FF\uE080-\uE0FF]/);
      static klingon = new _Language("Klingon", ["tlh", "kl"], true, /[\uF8D0-\uF8FF]/);
      static DEFAULT = this.english;
      is_default() {
        return this === _Language.DEFAULT;
      }
      detects(text) {
        if (!this.detector) return false;
        text = normalise(text, false, /^/g);
        return this.detector.test(text);
      }
      static detect(text) {
        if (!text) return _Language.DEFAULT;
        for (const language of _Language.all()) {
          if (language.detects(text)) {
            return language;
          }
        }
        return _Language.DEFAULT;
      }
      static detect_font(text) {
        const language = _Language.detect(text);
        return language.has_font ? language : null;
      }
    };
  }
});

// scryfall/one-time-loader.ts
var OneTimeLoader;
var init_one_time_loader = __esm({
  "scryfall/one-time-loader.ts"() {
    OneTimeLoader = class {
      promise = null;
      is_loaded = false;
      async load(callback) {
        this.promise ??= callback();
        const result = await this.promise;
        this.is_loaded = true;
        return result;
      }
    };
  }
});

// scryfall/set-cache.ts
var SetCache;
var init_set_cache = __esm({
  "scryfall/set-cache.ts"() {
    init_one_time_loader();
    init_cache();
    init_api();
    init_text();
    SetCache = class extends Cache {
      loader = new OneTimeLoader();
      async load() {
        await this.loader.load(async () => {
          const set_list = await API.sets();
          set_list?.data.forEach((set) => {
            this.put(set.code, set);
            if (set.arena_code) {
              this.put(set.arena_code, set);
            }
            if (set.mtgo_code) {
              this.put(set.mtgo_code, set);
            }
          });
        });
      }
      is_loaded() {
        return this.loader.is_loaded;
      }
      normalise_key(key) {
        return normalise(
          key,
          false,
          /[^0-9a-z]/g
        );
      }
      normalise(code, type = "code") {
        code = this.normalise_key(code);
        return code && this.get(code)?.[type] || code;
      }
    };
  }
});

// scryfall/api.ts
var API;
var init_api = __esm({
  "scryfall/api.ts"() {
    init_cache();
    init_text();
    init_language();
    init_set_cache();
    API = class _API {
      static BASE_URL = "https://api.scryfall.com";
      static LAST_REQUEST = null;
      static TOO_MANY_REQUESTS = false;
      static CACHE = new Cache();
      static SETS = new SetCache();
      static {
        setTimeout(() => this.SETS.load());
      }
      static url(path, parameters = {}) {
        let url = `${this.BASE_URL}/${path}`;
        const query = new URLSearchParams();
        Object.entries(parameters).forEach(([key, value]) => {
          if (value) query.set(key, value);
        });
        if (query.size > 0) url += `?${query}`;
        return url;
      }
      static async request(method, url, body) {
        const get = () => new Promise((done) => {
          const request = new XMLHttpRequest();
          request.open(method, url);
          request.setRequestHeader("Accept", "application/json");
          request.addEventListener("load", () => {
            const response = JSON.parse(request.responseText);
            if (response.object !== "error") {
              done(response);
            } else {
              if (can_cache) this.CACHE.forget(url);
              console.error(response);
              done(null);
            }
          });
          request.addEventListener("error", () => {
            this.TOO_MANY_REQUESTS = true;
            done(null);
            setTimeout(() => this.TOO_MANY_REQUESTS = false, 1e4);
          });
          if (body) {
            request.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
          }
          const throttle = this.TOO_MANY_REQUESTS ? 1e4 : /\/cards\/(search|named|random|collection)/.test(url) ? 500 : 100;
          const now = Date.now();
          const timeout = Math.max(0, _API.LAST_REQUEST - now + throttle);
          _API.LAST_REQUEST = now + timeout;
          setTimeout(() => {
            if (this.TOO_MANY_REQUESTS) {
              return done(null);
            }
            console.log(`${method} ${url}`, body ?? "");
            request.send(body ? JSON.stringify(body) : null);
          }, timeout);
        });
        const can_cache = method === "GET" && !body;
        if (can_cache) {
          if (this.CACHE.has(url)) {
            console.log(`${method} ${url} (cached)`, body ?? "");
          }
          return this.CACHE.remember(url, get);
        } else {
          return get();
        }
      }
      static async get(url) {
        return this.request("GET", url);
      }
      static async post(url, payload) {
        return this.request("POST", url, payload);
      }
      static card_url(set, collector_number, language, parameters = {}) {
        return this.url(language && language !== Language.DEFAULT.code() ? `cards/${set}/${collector_number}/${language}` : `cards/${set}/${collector_number}`, parameters);
      }
      static card_named_url(name, set, exact = false, parameters = {}) {
        name = normalise(name);
        return this.url(`cards/named`, {
          [exact ? "exact" : "fuzzy"]: name,
          set,
          ...parameters
        });
      }
      static card_random_url(parameters = {}) {
        return this.url(`cards/random`, parameters);
      }
      static card_search_url(query, parameters = {}) {
        return this.url(`cards/search`, { q: query, ...parameters });
      }
      static card_autocomplete_url(name, parameters = {}) {
        name = normalise(name);
        return this.url(`cards/autocomplete`, { q: name, ...parameters });
      }
      static set_url(code, parameters = {}) {
        return this.url(`sets/${code}`, parameters);
      }
      static sets_url(parameters = {}) {
        return this.url(`sets`, parameters);
      }
      static catalog_url(type, parameters = {}) {
        return this.url(`catalog/${type}`, parameters);
      }
      static card(set, collector_number, language) {
        return this.get(this.card_url(set, collector_number, language));
      }
      static card_named(name, set, exact = false) {
        if (!normalise(name)) return null;
        return this.get(this.card_named_url(name, set, exact));
      }
      static random_card(query) {
        return this.get(this.card_random_url({ q: query }));
      }
      static first_card(query) {
        return this.card_search(query).then((list) => list?.data[0]);
      }
      static card_autocomplete(name) {
        return this.get(this.card_autocomplete_url(name));
      }
      static CARDS_MAX = 75;
      static cards(identifiers) {
        identifiers.forEach((identifier) => {
          Object.entries({
            id: String,
            mtgo_id: Number,
            multiverse_id: Number,
            oracle_id: String,
            illustration_id: String,
            name: String,
            set: String,
            collector_number: String
          }).forEach(([key, type]) => {
            if (identifier[key]) {
              identifier[key] = type(identifier[key]);
            } else {
              delete identifier[key];
            }
          });
        });
        return this.post(this.url(`cards/collection`), { identifiers });
      }
      static card_search(query) {
        return this.get(this.card_search_url(query));
      }
      static set(code) {
        return this.get(this.set_url(code));
      }
      static sets() {
        return this.get(this.sets_url());
      }
      static next_page(page) {
        console.assert(!!page.next_page);
        return this.get(page.next_page);
      }
      static catalog(type) {
        return this.get(this.catalog_url(type));
      }
    };
  }
});

// rule-break.ts
var RuleBreak;
var init_rule_break = __esm({
  "rule-break.ts"() {
    RuleBreak = class _RuleBreak {
      constructor(no_deck_max = false, deck_min_reduction = 0, extra_colors = 0, types = null, min_mv = 0) {
        this.no_deck_max = no_deck_max;
        this.deck_min_reduction = deck_min_reduction;
        this.extra_colors = extra_colors;
        this.types = types;
        this.min_mv = min_mv;
      }
      no_deck_max;
      deck_min_reduction;
      extra_colors;
      types;
      min_mv;
      static parse_types(types) {
        return types?.split(" and ").map((t) => t.split(" "));
      }
      static additional_color_id(types = null, min_mv) {
        return new _RuleBreak(
          void 0,
          void 0,
          1,
          this.parse_types(types),
          Number.parseInt(min_mv) || 0
        );
      }
      static any_color_id(types, min_mv) {
        return new _RuleBreak(
          void 0,
          void 0,
          Infinity,
          this.parse_types(types),
          Number.parseInt(min_mv) || 0
        );
      }
      static no_deck_max() {
        return new _RuleBreak(
          true
        );
      }
      static reduced_deck_min(reduction) {
        return new _RuleBreak(
          void 0,
          reduction
        );
      }
      breaks_color_identity(card) {
        if (card.front_face().mana_value() < this.min_mv) return false;
        if (this.types && !card.is_any_type(this.types)) return false;
        return this.extra_colors > 0;
      }
      breaks_deck_max() {
        return this.no_deck_max;
      }
      breaks_deck_min() {
        return this.deck_min_reduction;
      }
      use() {
        this.extra_colors -= 1;
      }
    };
  }
});

// designation/condition.ts
var Condition;
var init_condition = __esm({
  "designation/condition.ts"() {
    init_designation();
    init_text();
    Condition = class _Condition extends Designation {
      static prefix = "cond";
      static near_mint = new _Condition("Near Mint", ["nm", "new", "mint"]);
      static slightly_played = new _Condition("Slightly Played", ["sl", "slight played", "slight wear"]);
      static medium_played = new _Condition("Medium Played", ["mp", "medium wear"]);
      static heavily_played = new _Condition("Heavily Played", ["hp", "heavy played", "heavy wear"]);
      regexp(code) {
        return new RegExp(`^(${normalise(code).replaceAll(" ", ".?").replaceAll(/ed$/g, "(ed)?")})$`, "i");
      }
    };
  }
});

// designation/finish.ts
var Finish;
var init_finish = __esm({
  "designation/finish.ts"() {
    init_designation();
    Finish = class _Finish extends Designation {
      static prefix = "fin";
      static nonfoil = new _Finish("Non-Foil", ["nf"]);
      static foil = new _Finish("Foil", ["f"]);
      static etched = new _Finish("Etched", ["et"]);
      static DEFAULT = this.nonfoil;
      sf_finish() {
        return this.name.toLowerCase().replaceAll(/[^a-z]/g, "");
      }
      is_default() {
        return this === _Finish.DEFAULT;
      }
      static first_for_card(card) {
        return _Finish.all().find((finish) => card.finishes.includes(finish.sf_finish()));
      }
    };
  }
});

// designation/tag.ts
var Tag;
var init_tag = __esm({
  "designation/tag.ts"() {
    init_designation();
    Tag = class _Tag extends Designation {
      constructor(tag, codes, hex) {
        super(tag, codes);
        this.hex = hex;
      }
      hex;
      static prefix = "tag";
      static allows_numeric_keys = true;
      static match_or_new(input, hex) {
        let tag = _Tag.match(input);
        if (!tag) {
          tag = new _Tag(input, void 0, hex?.toLowerCase());
          this[tag.code()] = tag;
        }
        return tag;
      }
      to_string(separator = ":") {
        return this.name + (this.hex ? separator + this.hex : "");
      }
      toString() {
        return this.to_string();
      }
    };
  }
});

// scryfall/types.ts
var COLORS;
var init_types = __esm({
  "scryfall/types.ts"() {
    COLORS = ["W", "U", "B", "R", "G"];
  }
});

// scryfall/catalog.ts
var Catalog;
var init_catalog = __esm({
  "scryfall/catalog.ts"() {
    init_api();
    init_one_time_loader();
    Catalog = class _Catalog {
      constructor(type, extra = []) {
        this.type = type;
        this.extra = extra;
        _Catalog.INSTANCES.push(this);
      }
      type;
      extra;
      static INSTANCES = [];
      static LOADER = new OneTimeLoader();
      static supertypes = new _Catalog("supertypes");
      static card_types = new _Catalog("card-types", [
        "Card",
        "Stickers",
        "Token"
      ]);
      static artifact_types = new _Catalog("artifact-types");
      static battle_types = new _Catalog("battle-types");
      static creature_types = new _Catalog("creature-types");
      static enchantment_types = new _Catalog("enchantment-types");
      static land_types = new _Catalog("land-types");
      static planeswalker_types = new _Catalog("planeswalker-types");
      static spell_types = new _Catalog("spell-types");
      static subtypes = {
        "Land": _Catalog.land_types,
        "Artifact": _Catalog.artifact_types,
        "Enchantment": _Catalog.enchantment_types,
        "Creature": _Catalog.creature_types,
        "Kindred": _Catalog.creature_types,
        "Battle": _Catalog.battle_types,
        "Planeswalker": _Catalog.planeswalker_types,
        "Instant": _Catalog.spell_types,
        "Sorcery": _Catalog.spell_types
      };
      static keyword_abilities = new _Catalog("keyword-abilities");
      loader = new OneTimeLoader();
      data = [];
      map = /* @__PURE__ */ new Set();
      async load() {
        await this.loader.load(async () => {
          const catalog = await API.catalog(this.type);
          if (catalog) {
            this.data = catalog.data;
            this.data.push(...this.extra);
            this.data.forEach((type) => {
              this.map.add(type);
              this.map.add(type.toLowerCase());
            });
          }
        });
      }
      static async load() {
        await this.LOADER.load(() => Promise.all(this.INSTANCES.map((catalog) => catalog.load())));
      }
      has(type) {
        return this.map.has(type);
      }
      all() {
        return this.data;
      }
      filter(callback) {
        return this.data.filter(callback);
      }
      any(callback) {
        return this.data.some(callback);
      }
    };
  }
});

// color-set.ts
var ColorSet;
var init_color_set = __esm({
  "color-set.ts"() {
    init_types();
    ColorSet = class _ColorSet extends Set {
      constructor(colors) {
        super(colors);
        this.colors = colors;
      }
      colors;
      static colors = {
        c: new _ColorSet([]),
        w: new _ColorSet(["W"]),
        u: new _ColorSet(["U"]),
        b: new _ColorSet(["B"]),
        r: new _ColorSet(["R"]),
        g: new _ColorSet(["G"]),
        uw: new _ColorSet(["W", "U"]),
        bu: new _ColorSet(["U", "B"]),
        br: new _ColorSet(["B", "R"]),
        gr: new _ColorSet(["R", "G"]),
        gw: new _ColorSet(["G", "W"]),
        bw: new _ColorSet(["W", "B"]),
        ru: new _ColorSet(["U", "R"]),
        bg: new _ColorSet(["B", "G"]),
        rw: new _ColorSet(["R", "W"]),
        gu: new _ColorSet(["G", "U"]),
        buw: new _ColorSet(["W", "U", "B"]),
        bru: new _ColorSet(["U", "B", "R"]),
        bgr: new _ColorSet(["B", "R", "G"]),
        grw: new _ColorSet(["R", "G", "W"]),
        guw: new _ColorSet(["G", "W", "U"]),
        bgw: new _ColorSet(["W", "B", "G"]),
        ruw: new _ColorSet(["U", "R", "W"]),
        bgu: new _ColorSet(["B", "G", "U"]),
        brw: new _ColorSet(["R", "W", "B"]),
        gru: new _ColorSet(["G", "U", "R"]),
        bruw: new _ColorSet(["W", "U", "B", "R"]),
        bgru: new _ColorSet(["U", "B", "R", "G"]),
        bgrw: new _ColorSet(["B", "R", "G", "W"]),
        gruw: new _ColorSet(["R", "G", "W", "U"]),
        bguw: new _ColorSet(["G", "W", "U", "B"]),
        bgruw: new _ColorSet(["W", "U", "B", "R", "G"])
      };
      static from(colors) {
        if (typeof colors === "string") {
          colors = [colors];
        }
        if (!(colors instanceof Set)) {
          colors = new Set(colors);
        }
        const key = _ColorSet.code([...colors]);
        return this.colors[key];
      }
      static from_name(name) {
        const named_color = {
          "c": this.colors.c,
          "colorless": this.colors.c,
          "white": this.colors.w,
          "blue": this.colors.u,
          "black": this.colors.b,
          "red": this.colors.r,
          "green": this.colors.g,
          "esper": this.colors.buw,
          "abzan": this.colors.bgw
        }[name.toLowerCase()];
        if (named_color) return named_color;
        const colors = [...name.toUpperCase()];
        if (colors.every((c) => COLORS.includes(c))) {
          return _ColorSet.from(colors);
        }
        return null;
      }
      static code(colors) {
        return colors.map((c) => c.toLowerCase()).filter((c) => COLORS.includes(c.toUpperCase())).sort().join("") || "c";
      }
      static index(colors) {
        const code = _ColorSet.from(colors).code();
        const index = Object.keys(_ColorSet.colors).indexOf(code);
        return index === -1 ? null : index;
      }
      code() {
        return _ColorSet.code([...this]);
      }
      plus(colors) {
        if (this.size === 5) return this;
        return _ColorSet.from(this.union(_ColorSet.from(colors)));
      }
      within(colors) {
        if (this.size === 0) return true;
        colors = _ColorSet.from(colors);
        return this.size <= colors.size && this.size === this.intersection(colors).size;
      }
      contains(colors) {
        if (this.size === 5) return true;
        colors = _ColorSet.from(colors);
        return this.size >= colors.size && this.size === this.union(colors).size;
      }
      equals(colors) {
        return this === _ColorSet.from(colors);
      }
      toString() {
        return this.code();
      }
    };
  }
});

// face.ts
var Face;
var init_face = __esm({
  "face.ts"() {
    init_types();
    init_language();
    init_catalog();
    init_color_set();
    Face = class _Face {
      constructor(card, face = card) {
        this.card = card;
        this.face = face;
      }
      card;
      face;
      static DEFAULT_CARD_BACK_ID = "0aeebaf5-8c7d-4636-9e82-8c27447861f7";
      flush() {
        this.card = null;
        this.face = null;
        return this;
      }
      hydrate(card, face = card) {
        this.card = card;
        this.face = face;
        return this;
      }
      is_card() {
        return this.face?.object === "card";
      }
      is_face() {
        return this.face?.object === "card_face";
      }
      faces() {
        return this.is_card() && this.card.card_faces?.map((face) => new _Face(this.card, face)) || [this];
      }
      all_faces() {
        const faces = [this];
        if (this.is_card() && this.card.card_faces) {
          faces.push(...this.card.card_faces.map((face) => new _Face(this.card, face)));
        }
        return faces;
      }
      oracle_ids() {
        if (this.is_face() && this.face.oracle_id) {
          return [this.face.oracle_id];
        }
        if (this.card) {
          if (this.card.oracle_id) {
            return [this.card.oracle_id];
          }
          if (this.card.card_faces) {
            return [...new Set(this.card.card_faces.map(({ oracle_id }) => oracle_id).filter(Boolean))];
          }
        }
        return [];
      }
      off_battlefield_overrides() {
        const match = this.oracle()?.match(/(^|\n)~ is also a (?<type_line>\w+(,? \w+)*)\./i) ?? this.oracle()?.match(/(^|\n)As long as ~ isn't on the battlefield, it's a ((?<power>\d+)\/(?<toughness>\d+) )?(?<type_line>\w+( \w+)*) in addition to its other types\./i);
        return match?.groups ?? {};
      }
      legality(format) {
        return this.card?.legalities[format?.code()] ?? null;
      }
      is_legal(format) {
        return ![
          "not_legal",
          "banned"
        ].includes(this.legality(format));
      }
      is_available(game) {
        return !this.card || this.card.games.includes(game.code());
      }
      is_default_language() {
        return !this.card || this.card?.lang === Language.DEFAULT.code();
      }
      layout() {
        return this.card?.layout ?? "normal";
      }
      is_double_faced() {
        switch (this.layout()) {
          case "transform":
          case "modal_dfc":
          case "double_faced_token":
          case "reversible_card":
          case "art_series":
            return true;
          default:
            return false;
        }
      }
      is_layout(...layouts) {
        return layouts.some((layout) => this.card?.layout === layout);
      }
      colors() {
        const colors = this.face?.colors;
        return colors ? ColorSet.from(colors) : this.infer_colors();
      }
      color_identity() {
        return this.card ? ColorSet.from(this.card.color_identity) : null;
      }
      colors_produced() {
        return this.card ? ColorSet.from(this.card.produced_mana) : null;
      }
      infer_colors() {
        let colors = ColorSet.colors.c;
        if (this.face?.mana_cost) {
          COLORS.forEach((color) => {
            if (this.face.mana_cost.includes(color)) {
              colors = colors.plus(color);
            }
          });
        }
        return colors;
      }
      modified_type_line() {
        return (this.off_battlefield_overrides()?.type_line ?? "").replaceAll(/, (and )?/g, " ") + " " + this.face?.type_line;
      }
      card_types() {
        Catalog.card_types.load();
        return Catalog.card_types.filter((type) => this.is_card_type(type));
      }
      is_card_type(card_type) {
        if (!this.card) return null;
        return new RegExp(`^[a-z ]*\\b${card_type}\\b`, "i").test(this.modified_type_line()) || {
          creature: /\b(Summon|Eaturecray)\b/i,
          phenomenon: /\bPhenome-nom\b/i,
          planeswalker: /\bUniversewalker\b/i
        }[card_type.toLowerCase()]?.test(this.modified_type_line());
      }
      is_any_card_type(...card_types) {
        if (!this.card) return null;
        return card_types.some((type) => this.is_card_type(type));
      }
      is_all_types(card_type) {
        return this.is_card_type(card_type) && ({
          creature: /(^|\n)Changeling\b/i,
          land: /(^|\n)Rangeling\b/i
        }[card_type.toLowerCase()]?.test(this.oracle()) ?? false);
      }
      is_specified_type(...types) {
        if (!this.card) return null;
        return types.every(
          (type) => this.is_card_type(type) || new RegExp(`\\b${type}\\b`, "i").test(this.modified_type_line()) || {
            boar: /\bIgpay\b/i
          }[type.toLowerCase()]?.test(this.modified_type_line())
        );
      }
      is_type(...types) {
        if (!this.card) return null;
        return this.is_specified_type(...types) || types.every(
          (type) => Catalog.card_types.any(
            (card_type) => this.is_all_types(card_type) && Catalog.subtypes[card_type]?.has(type)
          )
        );
      }
      is_any_type(type_groups) {
        if (!this.card) return null;
        return type_groups.some((types) => this.is_type(...Array.isArray(types) ? types : [types]));
      }
      is_basic_land() {
        return this.is_type("Basic", "Land");
      }
      is_permanent() {
        return this.is_any_type([
          "Artifact",
          "Battle",
          "Creature",
          "Enchantment",
          "Land",
          "Planeswalker"
        ]);
      }
      has_main_face() {
        if (!this.card) return true;
        if (!this.card.type_line) return false;
        if (!this.card.type_line.includes("Token")) return !this.is_layout("split");
        return false;
      }
      infer_mana_cost() {
        let mana_value = null;
        if (this.face?.mana_cost) {
          for (const match of this.face.mana_cost.matchAll(/\{(?<code>[^}]+)}/g)) {
            const { code } = match.groups;
            mana_value ??= 0;
            mana_value += Number.isNaN(Number.parseFloat(code)) ? {
              "\xBD": 0.5,
              "HW": 0.5,
              "HU": 0.5,
              "HB": 0.5,
              "HR": 0.5,
              "HG": 0.5,
              "\u221E": Infinity
            }[code] ?? 1 : Number.parseFloat(code);
          }
        }
        return mana_value;
      }
      mana_value() {
        const mv = this.face?.cmc ?? this.infer_mana_cost();
        if (mv !== 0) return mv;
        if (this.is_any_card_type(
          "Boss",
          "Conspiracy",
          "Dungeon",
          "Emblem",
          "Event",
          "Hero",
          "Phenomenon",
          "Plane",
          "Scheme",
          "Stickers",
          "Token",
          "Vanguard",
          "Card"
        ) || this.is_any_type([
          ["Artifact", "Attraction"],
          ["Artifact", "Contraption"]
        ])) {
          return null;
        } else {
          return mv;
        }
      }
      power() {
        return this.face?.power ?? this.off_battlefield_overrides()?.power;
      }
      toughness() {
        return this.face?.toughness ?? this.off_battlefield_overrides()?.toughness;
      }
      loyalty() {
        return this.face?.loyalty;
      }
      defense() {
        return this.face?.defense;
      }
      oracle() {
        const name = this.card_name("name");
        return (this.is_card() && !this.has_main_face() ? this.card.card_faces?.map((face) => face.oracle_text).join("\n") ?? this.card.oracle_text : this.face?.oracle_text)?.replaceAll(name, "~").replaceAll(name.split(",")[0], "~");
      }
      has_ability(ability) {
        if (!(ability instanceof RegExp)) ability = new RegExp(`(^|\\n)${ability}(\u2014| [d{(]|$)`, "i");
        return ability.test(this.oracle());
      }
      has_activate_ability() {
        if (!this.card) return false;
        if (this.oracle().match(/(^|\n)[^"]+("[^"]+"[^"]*)*:/)) {
          return true;
        }
        if (this.is_any_type([
          "Plains",
          "Island",
          "Swamp",
          "Mountain",
          "Forest"
        ])) {
          return true;
        }
        const activated_ability_words = {
          "Augment": true,
          "Aura Swap": true,
          "Commander ninjutsu": true,
          "Craft": true,
          "Crew": true,
          "Cycling": true,
          "Embalm": true,
          "Encore": true,
          "Equip": true,
          "Equipment Swap": true,
          "Eternalize": true,
          "Fortify": true,
          "Host": true,
          "Level Up": true,
          "Ninjutsu": true,
          "Outlast": true,
          "Reconfigure": true,
          "Reinforce": true,
          "Saddle": true,
          "Scavenge": true,
          "Shackle": true,
          "Specialize": true,
          "Station": true,
          "Transfigure": true,
          "Transmute": true,
          "Unearth": true
        };
        if (this.card.keywords.some((kw) => activated_ability_words[kw])) {
          return true;
        }
        return Object.entries(activated_ability_words).filter(([_, activated]) => activated).some(([kw]) => this.has_ability(kw));
      }
      has_keyword(keyword) {
        return this.card?.keywords.includes(keyword);
      }
      image_urls() {
        const image_uris = this.face?.image_uris ?? this.card?.image_uris;
        if (image_uris) {
          return [
            image_uris.grid,
            image_uris.thumb
          ].filter(Boolean);
        }
        return [];
      }
      back_id() {
        return this.card?.card_back_id;
      }
      has_alternative_back() {
        return this.back_id() !== _Face.DEFAULT_CARD_BACK_ID;
      }
      back_image_url() {
        const id = this.back_id();
        if (!id) return null;
        return `https://backs.scryfall.io/large/${id[0]}/${id[1]}/${id}.jpg`;
      }
      card_name(key = "name") {
        const keys = {
          "flavor_name": ["flavor_name", "printed_name", "name"],
          "printed_name": ["printed_name", "flavor_name", "name"],
          "name": ["name"]
        }[key];
        for (const key2 of keys) {
          if (this.face?.[key2]) {
            const name = this.face[key2];
            if (!name.includes(" // ") || this.is_card()) return name;
          } else if (this.is_card() && this.card.card_faces) {
            const names = this.faces().map((face) => face.card_name(key2)).filter(Boolean);
            if (names.length === this.card.card_faces.length) {
              const name = names.join(" // ");
              if (!name.includes(" // ") || this.is_card()) return name;
            }
          }
        }
      }
      artist() {
        return this.face?.artist ?? this.card?.artist;
      }
    };
  }
});

// ui/skeleton.ts
function skeleton(name) {
  return SVG.svg({
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 25 35"
  }, [
    SVG.rect({ x: 0, y: 0, width: 25, height: 35, fill: "#000000" }),
    SVG.rect({ x: 2, y: 2, width: 21, height: 31, fill: "#1f1f1f" }),
    SVG.g({ fill: "#3f3f3f", stroke: "#000000", stroke_width: 1 }, [
      SVG.rect({ x: 0.5, y: 0.5, width: 24, height: 3, rx: 1.5 }),
      SVG.rect({ x: 0.5, y: 19.5, width: 24, height: 3, rx: 1.5 }),
      SVG.rect({ x: 18.5, y: 31.5, width: 6, height: 3, rx: 1.5 })
    ]),
    name && SVG.text({ x: 2, y: 2.5, fill: "#ffffff" }, name.length > 24 ? name.slice(0, 21) + "..." : name),
    name && SVG.style(`
            text {
                font-family: monospace;
                font-size: 1.5px;
            }
        `)
  ]);
}
function skeleton_back() {
  return SVG.svg({
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 25 35"
  }, [
    SVG.rect({ x: 0, y: 0, width: 25, height: 35, fill: "#000000" }),
    SVG.rect({ x: 2, y: 2, width: 21, height: 31, fill: "#0000001f" })
  ]);
}
function data_url(svg) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.outerHTML).replaceAll(/[()"']/g, (s) => "%" + s.charCodeAt(0).toString(16))}`;
}
var init_skeleton = __esm({
  "ui/skeleton.ts"() {
    init_xml();
  }
});

// storage.ts
var storage_exports = {};
__export(storage_exports, {
  Storage: () => Storage
});
var Storage;
var init_storage = __esm({
  "storage.ts"() {
    init_deck();
    Storage = class {
      static store_deck() {
        window.localStorage.setItem("deck", JSON.stringify(Deck.CURRENT.json()));
      }
      static async load_deck() {
        const json = window.localStorage.getItem("deck");
        if (json) await Deck.load_from_json(JSON.parse(json));
      }
    };
  }
});

// history/history.ts
var History;
var init_history = __esm({
  "history/history.ts"() {
    init_storage();
    History = class {
      static past = [];
      static future = [];
      static reset() {
        this.past = [];
        this.future = [];
      }
      static undo() {
        const action = this.past.pop();
        if (action) {
          const reverse = action.reverse();
          console.log("undid", action.message(), "by", reverse.message());
          reverse.execute();
          this.future.push(reverse);
          Storage.store_deck();
        }
      }
      static redo() {
        const action = this.future.pop();
        if (action) {
          const reverse = action.reverse();
          console.log("redid", reverse.message(), ", undoing", action.message());
          reverse.execute();
          this.past.push(reverse);
          Storage.store_deck();
        }
      }
      static shift(backwards = false) {
        if (backwards) {
          this.redo();
        } else {
          this.undo();
        }
      }
      static record(action) {
        this.past.push(action);
        this.future = [];
        Storage.store_deck();
      }
    };
    window.addEventListener("keydown", (event) => {
      if (event.target instanceof HTMLInputElement || event.target.contentEditable === "true") {
        return;
      }
      if (event.ctrlKey || event.metaKey) {
        switch (event.key) {
          case "y":
            History.shift(!event.shiftKey);
            event.preventDefault();
            break;
          case "z":
            History.shift(event.shiftKey);
            event.preventDefault();
            break;
        }
      }
    });
  }
});

// history/action.ts
var Action;
var init_action = __esm({
  "history/action.ts"() {
    init_history();
    Action = class {
      is_noop() {
        return false;
      }
      do() {
        if (!this.is_noop()) {
          console.log(this.message());
          this.execute();
          History.record(this);
        }
      }
      static do(...parameters) {
        new this(...parameters).do();
      }
    };
  }
});

// history/deck-delete-card.ts
var DeckDeleteCard;
var init_deck_delete_card = __esm({
  "history/deck-delete-card.ts"() {
    init_action();
    init_deck();
    init_card_panel();
    init_deck_add_card();
    DeckDeleteCard = class extends Action {
      constructor(card) {
        super();
        this.card = card;
      }
      card;
      deck = Deck.CURRENT;
      index;
      message() {
        return `Delete card "${this.card.name}"`;
      }
      execute() {
        const { deck, card } = this;
        this.index = deck.indexOf(card);
        if (this.index > -1) {
          deck.splice(this.index, 1);
          deck.render_hooks();
          if (card === CardPanel.SELECTED) {
            CardPanel.close();
          }
        }
      }
      reverse() {
        return new DeckAddCard(
          this.card,
          this.index
        );
      }
      is_noop() {
        const { deck, card } = this;
        return deck.indexOf(card) < 0;
      }
    };
  }
});

// history/card-edit-fields.ts
var CardEditFields;
var init_card_edit_fields = __esm({
  "history/card-edit-fields.ts"() {
    init_action();
    init_deck();
    CardEditFields = class _CardEditFields extends Action {
      constructor(card, fields) {
        super();
        this.card = card;
        this.fields = fields;
      }
      card;
      fields;
      old_fields;
      message() {
        return `Set card ${Object.entries(this.fields).map(([key, value]) => `${key} to ${value}`).join(", ")}`;
      }
      execute() {
        const { card, fields } = this;
        this.old_fields = {};
        Object.keys(fields).forEach((key) => this.old_fields[key] = card[key]);
        Object.assign(card, fields);
        if ([
          "name",
          "set",
          "collector_number",
          "language"
        ].some((field) => field in fields)) {
          if ("language" in fields) {
            card.name = card.front_face().card_name("name");
          }
          card.reload(Deck.CURRENT.game);
        }
        card.render_hooks();
      }
      reverse() {
        return new _CardEditFields(
          this.card,
          this.old_fields
        );
      }
      is_noop() {
        return Object.entries(this.fields).every(([key, value]) => this.card[key] === value);
      }
    };
  }
});

// history/deck-add-card.ts
var DeckAddCard;
var init_deck_add_card = __esm({
  "history/deck-add-card.ts"() {
    init_action();
    init_deck();
    init_deck_delete_card();
    init_card_edit_fields();
    DeckAddCard = class extends Action {
      constructor(card, index = null, match_existing = null) {
        super();
        this.card = card;
        this.index = index;
        this.match_existing = match_existing;
      }
      card;
      index;
      match_existing;
      deck = Deck.CURRENT;
      original_quantity = null;
      message() {
        return `Add card "${this.card.name}"`;
      }
      execute() {
        const { deck, card, index, match_existing } = this;
        if (match_existing) {
          for (const existing_card of deck) {
            if (match_existing(card, existing_card)) {
              this.original_quantity = existing_card.quantity;
              existing_card.quantity += card.quantity;
              this.card = existing_card;
              this.card.render_hooks();
              return;
            }
          }
        }
        if (index === null) {
          deck.push(card);
        } else {
          deck.splice(index, 0, card);
        }
        deck.render_hooks();
      }
      reverse() {
        if (this.original_quantity === null) {
          return new DeckDeleteCard(
            this.card
          );
        } else {
          return new CardEditFields(
            this.card,
            { quantity: this.original_quantity }
          );
        }
      }
      is_noop() {
        const { deck, card } = this;
        return deck.includes(card);
      }
    };
  }
});

// history/card-set-printing.ts
var CardSetPrinting;
var init_card_set_printing = __esm({
  "history/card-set-printing.ts"() {
    init_action();
    init_card_edit_fields();
    CardSetPrinting = class extends Action {
      constructor(card, printing) {
        super();
        this.card = card;
        this.printing = printing;
      }
      card;
      printing;
      old_values;
      message() {
        const { set, collector_number } = this.printing;
        return `Set card printing to ${set}:${collector_number}`;
      }
      execute() {
        const { card, printing } = this;
        this.old_values = {
          name: card.name,
          set: card.set,
          collector_number: card.collector_number,
          language: card.language,
          finish: card.finish,
          card: card.card
        };
        card.hydrate_printing(printing);
      }
      reverse() {
        return new CardEditFields(
          this.card,
          this.old_values
        );
      }
      is_noop() {
        const { card, printing } = this;
        return printing.id === card.card?.id && printing.name === card.card_name() && printing.set === card.set && printing.collector_number === card.collector_number && printing.lang === card.language.code() && printing.finishes.includes(card.finish.sf_finish());
      }
    };
  }
});

// ui/dragger.ts
var Dragger;
var init_dragger = __esm({
  "ui/dragger.ts"() {
    init_xml();
    init_deck_view();
    init_card_view();
    init_card_panel();
    init_deck_add_card();
    init_card_set_printing();
    Dragger = class _Dragger {
      static LAYER = HTML.div({ id: "drag-layer" });
      static card = null;
      static card_view = null;
      static card_views = null;
      static origin_element = null;
      static origin = null;
      static destination = null;
      static starting_position = null;
      static dragging = null;
      static grab(card, card_view, location, event) {
        _Dragger.drop();
        _Dragger.card = card;
        _Dragger.card_view = card_view;
        _Dragger.card_views = location === "deck" ? DeckView.card_views.get(_Dragger.card) : [card_view];
        _Dragger.origin_element = card_view.parentElement;
        _Dragger.origin = location;
        _Dragger.starting_position = [event.x, event.y];
        document.body.classList.add("dragging");
      }
      static drag(event) {
        if (!_Dragger.card) return;
        let { width, height } = (_Dragger.dragging ?? _Dragger.card_view).getBoundingClientRect();
        if (!_Dragger.dragging) {
          const [x, y] = _Dragger.starting_position;
          if (Math.hypot(event.x - x, event.y - y) < 8) return;
          _Dragger.dragging = _Dragger.render_card();
          _Dragger.origin_element.style.setProperty("--stack-width", `${width}px`);
          _Dragger.origin_element.style.setProperty("--stack-height", `${height}px`);
          const { top, left } = _Dragger.card_view.getBoundingClientRect();
          _Dragger.dragging.style.setProperty("margin-left", `${left + width / 2 - x}px`);
          _Dragger.dragging.style.setProperty("margin-top", `${top + height / 2 - y}px`);
          if (event.target.classList.contains("trigger")) {
            _Dragger.dragging.classList.toggle("invert", !_Dragger.card_view.classList.contains("invert"));
          }
          _Dragger.LAYER.classList.toggle("show-quantity", _Dragger.card_views.length > 1);
          if (_Dragger.origin === "deck") {
            _Dragger.card_view.classList.add("dragged");
            _Dragger.card_views.forEach((card_view) => card_view.classList.add("fade-out"));
          }
          _Dragger.LAYER.append(_Dragger.dragging);
        } else {
          _Dragger.dragging.style.removeProperty("margin-top");
          _Dragger.dragging.style.removeProperty("margin-left");
          _Dragger.dragging.classList.toggle("invert", _Dragger.card_view.classList.contains("invert"));
        }
        _Dragger.LAYER.style.setProperty("--drag-x", `${event.x - width / 2}px`);
        _Dragger.LAYER.style.setProperty("--drag-y", `${event.y - height / 2}px`);
        _Dragger.destination = _Dragger.destination_at(event.x, event.y);
        if (_Dragger.destination === "deck") {
          HTML.div({ id: "deck-cards", data_drop: _Dragger.origin });
        } else {
          HTML.div({ id: "deck-cards", data_drop: null });
        }
        if (_Dragger.destination === "panel") {
          HTML.div({ id: CardPanel.id, data_drop: _Dragger.origin });
        } else {
          HTML.div({ id: CardPanel.id, data_drop: null });
        }
      }
      static drop(event) {
        if (_Dragger.dragging) {
          _Dragger.LAYER.classList.remove("show-quantity");
          _Dragger.dragging.classList.add("fade-out");
          _Dragger.dragging = null;
          _Dragger.card_views.forEach((card_view) => card_view.classList.remove("dragged", "fade-out"));
          switch (_Dragger.origin) {
            case "deck":
              switch (_Dragger.destination) {
                case "deck":
                  break;
                case "panel":
                  CardPanel.open(_Dragger.card);
                  break;
              }
              break;
            case "search":
              switch (_Dragger.destination) {
                case "deck":
                  DeckAddCard.do(
                    _Dragger.card,
                    null,
                    (new_card, existing_card) => existing_card.card?.id === new_card.card?.id
                  );
                  break;
                case "panel":
                  if (CardPanel.SELECTED) {
                    CardSetPrinting.do(CardPanel.SELECTED, _Dragger.card.card);
                  }
                  break;
              }
              break;
          }
        }
        _Dragger.card = null;
        document.body.classList.remove("dragging");
        HTML.div({ id: "deck-cards", data_drop: null });
        HTML.div({ id: CardPanel.id, data_drop: null });
      }
      static destination_at(x, y) {
        if (y < HTML.div({ id: "search" }).getBoundingClientRect().height) {
          return "search";
        }
        if (x >= CardPanel.element().getBoundingClientRect().left - 64) {
          return "panel";
        }
        const { top, height } = DeckView.DECK_ELEMENT.getBoundingClientRect();
        if (y < top + height) {
          return "deck";
        }
        return null;
      }
      static render_card() {
        return _Dragger.card ? CardView.render(_Dragger.card, "dragging-card", { location: "dragger" }) : null;
      }
    };
    document.addEventListener("pointermove", Dragger.drag);
    document.addEventListener("pointerup", Dragger.drop);
    document.addEventListener("pointercancel", Dragger.drop);
  }
});

// ui/panel.ts
var Panel;
var init_panel = __esm({
  "ui/panel.ts"() {
    init_xml();
    Panel = class {
      static id;
      static element() {
        return HTML.div({ id: this.id });
      }
      static toggle(...args) {
        if (this.element().classList.contains("collapsed")) {
          this.open(...args);
        } else {
          this.close(...args);
        }
      }
      static open(...args) {
        this.element().classList.remove("collapsed");
      }
      static close(...args) {
        this.element().classList.add("collapsed");
      }
    };
  }
});

// search/search-term/search-query.ts
var SearchQuery;
var init_search_query = __esm({
  "search/search-term/search-query.ts"() {
    SearchQuery = class {
      can_filter() {
        return true;
      }
      toString() {
        return this.to_string();
      }
    };
  }
});

// search/search-term/intersection.ts
var Intersection;
var init_intersection = __esm({
  "search/search-term/intersection.ts"() {
    init_search_query();
    Intersection = class _Intersection extends SearchQuery {
      constructor(terms = []) {
        super();
        this.terms = terms;
        this.terms = this.terms.flatMap((term) => term instanceof _Intersection ? term.terms : [term]);
      }
      terms;
      static of(terms) {
        terms = terms.filter(Boolean);
        return terms.length > 1 ? new _Intersection(terms) : terms[0] ?? null;
      }
      can_filter() {
        return this.terms.every((term) => term.can_filter());
      }
      filter(card) {
        return this.terms.every((term) => term.filter(card));
      }
      to_string() {
        return this.terms.map((term) => term.to_string(true)).join(" ");
      }
    };
  }
});

// search/search-term/union.ts
var Union;
var init_union = __esm({
  "search/search-term/union.ts"() {
    init_search_query();
    Union = class _Union extends SearchQuery {
      constructor(terms = []) {
        super();
        this.terms = terms;
        this.terms = this.terms.flatMap((term) => term instanceof _Union ? term.terms : [term]);
      }
      terms;
      static of(terms) {
        terms = terms.filter(Boolean);
        return terms.length > 1 ? new _Union(terms) : terms[0] ?? null;
      }
      can_filter() {
        return this.terms.every((term) => term.can_filter());
      }
      filter(card) {
        return this.terms.some((term) => term.filter(card));
      }
      to_string(bracket = false) {
        const string = this.terms.map((term) => term.to_string()).join(" or ");
        return bracket && this.terms.length > 1 ? `(${string})` : string;
      }
    };
  }
});

// format.ts
var Format;
var init_format = __esm({
  "format.ts"() {
    init_designation();
    Format = class _Format extends Designation {
      static prefix = "format";
      static standard = new _Format("Standard");
      static future = new _Format("Future Standard", { codes: ["future"] });
      static historic = new _Format("Historic");
      static timeless = new _Format("Timeless");
      static gladiator = new _Format("Gladiator", { cards: 100, sideboard_limit: 0, copy_limit: 1 });
      static pioneer = new _Format("Pioneer");
      static modern = new _Format("Modern");
      static legacy = new _Format("Legacy");
      static pauper = new _Format("Pauper");
      static vintage = new _Format("Vintage");
      static penny = new _Format("Penny Dreadful", { codes: ["penny"] });
      static commander = new _Format("Commander (EDH)", { codes: ["commander"], cards: 100, sideboard_limit: 0, copy_limit: 1, has_commander: true });
      static oathbreaker = new _Format("Oathbreaker", { cards: 60, sideboard_limit: 0, copy_limit: 1, has_oathbreaker: true, has_signature_spell: true });
      static standard_brawl = new _Format("Standard Brawl", { cards: 60, sideboard_limit: 0, copy_limit: 1, has_brawler: true });
      static brawl = new _Format("Brawl", { cards: 100, sideboard_limit: 0, copy_limit: 1, has_brawler: true });
      static competitive_brawl = new _Format("Competitive Brawl", { cards: 100, sideboard_limit: 0, copy_limit: 1, has_brawler: true });
      static alchemy = new _Format("Alchemy");
      static pauper_commander = new _Format("Pauper Commander", { cards: 100, sideboard_limit: 0, copy_limit: 1, has_commander: true });
      static duel = new _Format("Duel Commander", { codes: ["duel"] });
      static oldschool = new _Format("Old School 93/94", { codes: ["oldschool"] });
      static premodern = new _Format("Premodern");
      static predh = new _Format("PreDH", { cards: 100, sideboard_limit: 0, copy_limit: 1, has_commander: true });
      static tlr = new _Format("Tiny Leaders: Reborn", { codes: ["tlr"] });
      cards = [60, Infinity];
      sideboard_limit = 15;
      copy_limit = 4;
      has_commander = false;
      has_brawler = false;
      has_oathbreaker = false;
      has_signature_spell = false;
      constructor(name, format = {}) {
        super(name, format.codes ?? [name.toLowerCase().replaceAll(/\s/g, "")]);
        Object.assign(this, format);
      }
      min_cards() {
        return (Array.isArray(this.cards) ? this.cards[0] : this.cards) ?? 0;
      }
      max_cards() {
        return (Array.isArray(this.cards) ? this.cards[1] : this.cards) ?? Infinity;
      }
      has_command_zone() {
        return this.has_commander || this.has_brawler || this.has_oathbreaker;
      }
    };
  }
});

// search/search-term/search-term.ts
var SearchTerm;
var init_search_term = __esm({
  "search/search-term/search-term.ts"() {
    init_search_query();
    init_value();
    SearchTerm = class extends SearchQuery {
      constructor(value, operator = ":", parity = true, key) {
        super();
        this.value = value;
        this.operator = operator;
        this.parity = parity;
        this.key = key;
        this.key ??= this.constructor.keys[0];
      }
      value;
      operator;
      parity;
      key;
      static keys;
      static operators = [":", "=", "!=", "<", ">", "<=", ">="];
      static default_operator = "=";
      current_operator() {
        return this.operator === ":" ? this.constructor.default_operator : this.operator;
      }
      compare(card_value) {
        switch (this.current_operator()) {
          case "=":
            return card_value === this.value;
          case "!=":
            return card_value !== this.value;
          case "<":
            return card_value < this.value;
          case ">":
            return card_value > this.value;
          case "<=":
            return card_value <= this.value;
          case ">=":
            return card_value >= this.value;
        }
      }
      value_string() {
        return `${this.value}`;
      }
      to_string() {
        return [
          this.parity ? "" : "-",
          this.key,
          this.operator,
          this.value_string()
        ].join("");
      }
      static parse(term) {
        const regexp = new RegExp(
          `^(?<negate>-)?(?<key>${this.keys.join("|")})(?<operator>${this.operators.join("|")})(?<value>.+)$`,
          "i"
        );
        const match = term.match(regexp);
        if (match) {
          let { negate, key, operator, value } = match.groups;
          value = this.parse_value(value);
          if (!is_nullish(value)) {
            return new this(value, operator, !negate, key);
          }
        }
        return null;
      }
      static parse_value(value) {
        return null;
      }
      static strip_quotes(string) {
        const string_match = string.match(/^"(.+)"$/g) ?? string.match(/^'(.+)'$/g) ?? string.match(/^`(.+)`$/g);
        return string_match?.[1] ?? string;
      }
    };
  }
});

// search/search-term/format-term.ts
var FormatTerm;
var init_format_term = __esm({
  "search/search-term/format-term.ts"() {
    init_format();
    init_search_term();
    FormatTerm = class extends SearchTerm {
      static keys = ["f", "format"];
      static operators = [":", "="];
      static parse_value(value) {
        return Format.match(value);
      }
      filter(card) {
        return this.parity === card.is_legal(this.value);
      }
    };
  }
});

// game.ts
var Game;
var init_game = __esm({
  "game.ts"() {
    init_designation();
    Game = class _Game extends Designation {
      static prefix = "game";
      static paper = new _Game("Paper");
      static mtgo = new _Game("Magic Online", ["mtgo"]);
      static arena = new _Game("Arena");
      constructor(name, codes = [name.toLowerCase().replaceAll(/\s/g, "")]) {
        super(name, codes);
      }
    };
  }
});

// search/search-term/game-term.ts
var GameTerm;
var init_game_term = __esm({
  "search/search-term/game-term.ts"() {
    init_game();
    init_search_term();
    GameTerm = class extends SearchTerm {
      static keys = ["game"];
      static operators = [":", "="];
      static parse_value(value) {
        return Game.match(value);
      }
      filter(card) {
        return this.parity === card.is_available(this.value);
      }
    };
  }
});

// search/search-term/color-term.ts
var ColorTerm;
var init_color_term = __esm({
  "search/search-term/color-term.ts"() {
    init_color_set();
    init_search_term();
    ColorTerm = class extends SearchTerm {
      static keys = ["c", "color"];
      static default_operator = ">=";
      static parse_value(value) {
        value = value.replaceAll(/[^0-9A-Z]/gi, "");
        if (value.match(/^[0-5]$/)) {
          return Number.parseInt(value);
        } else {
          return ColorSet.from_name(value);
        }
      }
      color_sets(card) {
        return card.all_faces().map((face) => face.colors());
      }
      filter(card) {
        return this.color_sets(card).some((colors) => {
          if (typeof this.value === "number") {
            return this.parity === this.compare(colors.size);
          } else {
            return this.parity === {
              "=": colors === this.value,
              "!=": colors !== this.value,
              "<": colors.within(this.value) && colors !== this.value,
              ">": colors.contains(this.value) && colors !== this.value,
              "<=": colors.within(this.value),
              ">=": colors.contains(this.value)
            }[this.current_operator()];
          }
        });
      }
    };
  }
});

// search/search-term/color-identity-term.ts
var ColorIdentityTerm;
var init_color_identity_term = __esm({
  "search/search-term/color-identity-term.ts"() {
    init_color_term();
    ColorIdentityTerm = class extends ColorTerm {
      static keys = ["id", "identity"];
      static default_operator = "<=";
      color_sets(card) {
        return [card.color_identity()];
      }
    };
  }
});

// search/search-term/negated-term.ts
var NegatedTerm;
var init_negated_term = __esm({
  "search/search-term/negated-term.ts"() {
    init_search_query();
    NegatedTerm = class extends SearchQuery {
      constructor(term) {
        super();
        this.term = term;
      }
      term;
      can_filter() {
        return this.term.can_filter();
      }
      filter(card) {
        return !this.term.filter(card);
      }
      to_string(bracket) {
        return `-${this.term.to_string(bracket)}`;
      }
    };
  }
});

// search/search-term/regexp-term.ts
var RegexpTerm;
var init_regexp_term = __esm({
  "search/search-term/regexp-term.ts"() {
    init_search_term();
    RegexpTerm = class extends SearchTerm {
      static operators = [":", "="];
      static parse_value(value) {
        console.log("VALUE: ", value);
        const regexp_match = value.match(/^\/(.+)\/$/g);
        if (regexp_match) {
          console.log(regexp_match);
          return new RegExp(regexp_match[1], "gi");
        }
        return this.strip_quotes(value).toLowerCase();
      }
    };
  }
});

// search/search-term/type-term.ts
var TypeTerm;
var init_type_term = __esm({
  "search/search-term/type-term.ts"() {
    init_regexp_term();
    TypeTerm = class extends RegexpTerm {
      static keys = ["t", "type"];
      filter(card) {
        return this.parity === (this.value instanceof RegExp ? this.value.test(card.card.type_line) : card.card.type_line.toLowerCase().includes(this.value));
      }
    };
  }
});

// search/search-term/name-term.ts
var NameTerm;
var init_name_term = __esm({
  "search/search-term/name-term.ts"() {
    init_regexp_term();
    NameTerm = class _NameTerm extends RegexpTerm {
      constructor(value, operator = ":", parity = true, key, exact = false) {
        super(value, operator, parity, key);
        this.value = value;
        this.operator = operator;
        this.parity = parity;
        this.key = key;
        this.exact = exact;
      }
      value;
      operator;
      parity;
      key;
      exact;
      static keys = ["name"];
      filter(card) {
        return this.parity === Object.keys(card.name_face_map()).some((name) => this.value instanceof RegExp ? this.value.test(name) : this.exact ? name.toLowerCase() === this.value : name.toLowerCase().includes(this.value));
      }
      static parse_naked(term) {
        const match = term.match(new RegExp(`^(?<negate>-)?(?<exact>!)?(?<value>.+)$`, "i"));
        return new _NameTerm(
          this.parse_value(match.groups.value),
          void 0,
          !match.groups.negate,
          void 0,
          Boolean(match.groups.exact)
        );
      }
    };
  }
});

// search/search-term/unknown-term.ts
var UnknownTerm;
var init_unknown_term = __esm({
  "search/search-term/unknown-term.ts"() {
    init_search_term();
    UnknownTerm = class extends SearchTerm {
      static keys = [".+"];
      can_filter() {
        return false;
      }
      filter(card) {
        return false;
      }
      static parse_value(value) {
        return value;
      }
    };
  }
});

// search/search-term/set-term.ts
var SetTerm;
var init_set_term = __esm({
  "search/search-term/set-term.ts"() {
    init_search_term();
    init_api();
    SetTerm = class extends SearchTerm {
      static keys = ["s", "set", "e", "edition"];
      static operators = [":", "="];
      static parse_value(value) {
        return API.SETS.normalise(this.strip_quotes(value));
      }
      filter(card) {
        return this.parity === this.compare(card.card.set);
      }
    };
  }
});

// search/search-parser.ts
var SearchParser;
var init_search_parser = __esm({
  "search/search-parser.ts"() {
    init_intersection();
    init_union();
    init_format_term();
    init_game_term();
    init_color_identity_term();
    init_negated_term();
    init_color_term();
    init_type_term();
    init_name_term();
    init_unknown_term();
    init_set_term();
    SearchParser = class _SearchParser {
      static parse(query) {
        const tokens = _SearchParser.tokenise(query);
        return _SearchParser.parse_tokens(tokens);
      }
      static tokenise(query) {
        return [...query.matchAll(new RegExp([
          "-?\\(",
          "\\)",
          "(-?[a-z]+(!=|<=|>=|[:=<>]))?(\"[^\"]*\"|'[^']*'|`[^`]*`|\\\\/([^\\\\\\\\/]|\\\\\\\\.)*\\\\/)",
          "\\S*[^\\s()]"
        ].join("|"), "gi"))].map((match) => match[0]);
      }
      static parse_tokens(tokens) {
        let query = [];
        let token;
        parsing:
          while (token = tokens.shift()) {
            switch (token.toLowerCase()) {
              case "(":
                query.push(_SearchParser.parse_tokens(tokens));
                break;
              case "-(":
                query.push(new NegatedTerm(_SearchParser.parse_tokens(tokens)));
                break;
              case ")":
                break parsing;
              case "and":
                break;
              case "or":
                return Union.of([
                  Intersection.of(query),
                  _SearchParser.parse_tokens(tokens)
                ]);
              default:
                query.push(_SearchParser.parse_term(token));
            }
          }
        return Intersection.of(query);
      }
      static parse_term(term) {
        for (const Term of [
          ColorTerm,
          ColorIdentityTerm,
          FormatTerm,
          GameTerm,
          NameTerm,
          SetTerm,
          TypeTerm,
          UnknownTerm
        ]) {
          const search_term = Term.parse(term);
          if (search_term) return search_term;
        }
        return NameTerm.parse_naked(term);
      }
    };
  }
});

// ui/search/search.ts
var Search;
var init_search = __esm({
  "ui/search/search.ts"() {
    init_xml();
    init_api();
    init_deck_card();
    init_card_view();
    init_text();
    init_panel();
    init_deck();
    init_deck_add_card();
    init_search_parser();
    init_deck_view();
    init_intersection();
    init_format_term();
    init_game_term();
    init_color_identity_term();
    Search = class _Search extends Panel {
      static id = "search-results";
      static HISTORY = /* @__PURE__ */ new Set();
      static HISTORY_INDEX = 0;
      static CURRENT_VALUE = "";
      static RUNNING_QUERY = null;
      static CURRENT_QUERY = null;
      static initialise() {
        HTML.button({
          id: "search-collapse",
          onclick: () => this.toggle()
        });
        HTML.form({
          id: "search-form",
          onsubmit: (_, event) => {
            event.preventDefault();
            this.run(HTML.input({ id: "search-query" }).value);
          }
        });
        HTML.button({
          id: "search-reset",
          onclick: () => this.reset()
        });
        HTML.button({
          id: "search-clear",
          onclick: () => this.clear()
        });
        HTML.input({
          id: "search-results",
          onwheel: (input, event) => {
            if (event.deltaX === 0) {
              input.scrollLeft += event.deltaY;
              event.preventDefault();
            }
          }
        });
      }
      static reset() {
        HTML.input({ id: "search-query", value: this.default_query() + " " });
        this.update_current_query(null);
      }
      static clear() {
        HTML.input({ id: "search-query", value: "" });
        this.update_current_query(null);
      }
      static open() {
        HTML.button({ id: "search-collapse" }, "-");
        super.open();
      }
      static close() {
        HTML.button({ id: "search-collapse" }, "+");
        super.close();
      }
      static default_query() {
        const query = new Intersection();
        if (Deck.CURRENT.format) {
          query.terms.push(new FormatTerm(Deck.CURRENT.format));
        }
        if (Deck.CURRENT.game) {
          query.terms.push(new GameTerm(Deck.CURRENT.game));
        }
        const color_id = Deck.CURRENT.color_identity();
        if (color_id) {
          query.terms.push(new ColorIdentityTerm(color_id));
        }
        return query.to_string();
      }
      static async run(query) {
        query = query.replaceAll(/^\s+|\s+$/g, "").replaceAll(/\s+/g, " ");
        HTML.input({ id: "search-query", value: query });
        if (!query) {
          this.clear();
          return;
        }
        this.HISTORY.delete(query);
        this.HISTORY.add(query);
        this.HISTORY_INDEX = 1;
        HTML.input({
          id: "search-query",
          oninput: (input) => {
            this.HISTORY_INDEX = 0;
            this.CURRENT_VALUE = input.value;
          },
          onkeydown: (input, event) => {
            switch (event.key) {
              case "ArrowUp":
                if (this.HISTORY_INDEX < this.HISTORY.size) {
                  this.HISTORY_INDEX++;
                  input.value = [...this.HISTORY][this.HISTORY.size - this.HISTORY_INDEX];
                }
                event.preventDefault();
                return;
              case "ArrowDown":
                if (this.HISTORY_INDEX > 0) {
                  this.HISTORY_INDEX--;
                  input.value = [...this.HISTORY][this.HISTORY.size - this.HISTORY_INDEX] ?? this.CURRENT_VALUE;
                }
                event.preventDefault();
                return;
            }
          }
        });
        this.open();
        this.element().scrollTo({ left: 0, behavior: "smooth" });
        HTML.div({ id: "search-status" }, "Searching...");
        HTML.div({ id: "search-results", class: "searching" }, HTML.div(
          { class: "groups" },
          [...Array(Math.max(Math.ceil(window.innerWidth / 208), 3))].map(
            (_, i) => HTML.div({
              id: `search-stack-${i}`,
              class: "stack",
              style: { "animation_delay": `${i * 0.2}s` }
            }, [])
          )
        ));
        this.update_current_query(SearchParser.parse(query));
        _Search.RUNNING_QUERY = query;
        const card_list = await API.card_search(query);
        if (_Search.RUNNING_QUERY !== query) return;
        if (card_list) {
          HTML.div({ id: "search-status" }, `Found ${count_plural(card_list.total_cards, "card")}`);
          HTML.div({ id: "search-results", class: [] }, HTML.div(
            { class: "groups" },
            card_list.data.map((card) => DeckCard.from_card(card)).map((card, i) => HTML.div(
              { id: `search-stack-${i}`, class: "stack" },
              CardView.render(card, `search-result-${i}`, {
                location: "search",
                on_click: () => DeckAddCard.do(
                  DeckCard.from_card(card.card),
                  null,
                  (new_card, existing_card) => existing_card.card?.id === new_card.card?.id
                ),
                on_drag: () => {
                }
              })
            ))
          ));
        } else {
          this.close();
          HTML.div({ id: "search-status" }, "No cards found");
          HTML.div({ id: "search-results", class: [] }, []);
        }
      }
      static update_current_query(query) {
        console.log(query);
        console.log(query?.to_string());
        this.CURRENT_QUERY = query?.can_filter() ? query : null;
        Deck.CURRENT.forEach((card) => {
          DeckView.toggle_card_class(
            card,
            "search-match",
            this.CURRENT_QUERY?.filter(card) ?? false
          );
        });
      }
    };
  }
});

// ui/card-view.ts
var CardView;
var init_card_view = __esm({
  "ui/card-view.ts"() {
    init_xml();
    init_skeleton();
    init_deck_view();
    init_card_panel();
    init_language();
    init_dragger();
    init_search();
    CardView = class {
      static render(card, id = null, options = {}) {
        const {
          location,
          face_id = card.display_face_id,
          is_duplicate = false,
          on_click = null,
          on_drag = null
        } = options;
        const card_class = /* @__PURE__ */ new Set(["card"]);
        if (location !== "dragger") {
          card_class.add("fade-in");
        }
        if (location === "deck") {
          if (is_duplicate) {
            card_class.add("duplicate");
          }
          if (card.quantity < 1) {
            card_class.add("ghost");
          }
          if (DeckView.errors.some((error) => error.cards?.includes(card))) {
            card_class.add("error");
          }
          if (card === CardPanel.SELECTED) {
            card_class.add("select");
          }
          if (Dragger.dragging && Dragger.card === card) {
            card_class.add("dragged");
          }
          if (Search.CURRENT_QUERY?.filter(card)) {
            card_class.add("search-match");
          }
        }
        const faces = [];
        const face_shadows = [];
        switch (card.layout()) {
          case "transform":
          case "modal_dfc":
          case "double_faced_token":
          case "reversible_card":
          case "art_series":
            card_class.add("transform");
            if (face_id === 1) card_class.add("invert");
            break;
          case "split":
            if (card.has_keyword("Aftermath")) {
              card_class.add("aftermath");
              if (face_id === 1) card_class.add("invert");
              face_shadows[0] = HTML.div({
                id: `${id}-face-0-shadow`,
                class: ["face-shadow", "aftermath", `face-${face_id ?? "all"}`],
                style: null
              });
            } else {
              card_class.add("landscape");
              if (card.card.card_faces.length === 2) {
                face_shadows[0] = HTML.div({
                  id: `${id}-face-0-shadow`,
                  class: ["face-shadow", "split", `face-${face_id ?? "all"}`],
                  style: null
                });
              }
            }
            break;
          case "flip":
            card_class.add("flip");
            if (face_id === 1) card_class.add("invert");
            face_shadows[0] = HTML.div({
              id: `${id}-face-0-shadow`,
              class: ["face-shadow", "flip", `face-${face_id ?? "all"}`],
              style: null
            });
            break;
          case "adventure":
            face_shadows[0] = HTML.div({
              id: `${id}-face-0-shadow`,
              class: ["face-shadow", "adventure", `face-${face_id ?? "all"}`],
              style: null
            });
            break;
          case "prepare":
            face_shadows[0] = HTML.div({
              id: `${id}-face-0-shadow`,
              class: ["face-shadow", "prepare", `face-${face_id ?? "all"}`],
              style: null
            });
            break;
          case "meld":
            const parts = card.card.all_parts;
            const my_part = parts.find((part) => part.name === card.card.name);
            if (my_part?.component === "meld_result") {
              card_class.add("double");
            }
            break;
          case "scheme":
          case "vanguard":
            card_class.add("double");
            break;
          case "planar":
            card_class.add("double");
            card_class.add("landscape");
            break;
        }
        if (card.is_type("Battle")) {
          card_class.add("landscape-front");
        }
        let faces_style = {};
        let face_style = [];
        switch (card.card?.id) {
          // Hawkins National Laboratory // The Upside Down
          case "83a86763-c3fe-4cff-8b65-22cb329d112c":
            faces_style["--transform-initial"] = "rotateX(0deg)";
            faces_style["--transform-final"] = "rotateX(180deg)";
            face_style[1] = {
              "--specular-x": "calc(50% - var(--cursor-x) * 1px)",
              "--specular-y": "calc(50% - var(--cursor-y) * 1px)"
            };
            break;
          // Mind Flayer, the Shadow
          case "0fbaa2f0-9ad0-4ce2-8ce6-359d01bd524c":
            card_class.add("flip");
            card_class.add("invert");
            break;
        }
        switch (card.card?.oracle_id) {
          // Topsy Turvy
          case "4516f30c-fb21-4371-818f-7dd211612a72":
            card_class.add("flip");
            card_class.add("invert");
            break;
          // Curse of the Fire Penguin // Curse of the Fire Penguin Creature
          case "8d8b9933-d7a2-4adc-85ee-ac62b23e784f":
            face_shadows[0] = HTML.div({
              id: `${id}-face-0-shadow`,
              class: ["face-shadow", `face-${face_id ?? "all"}`],
              style: {
                background_image: `linear-gradient(
                            to bottom,
                            white calc(23 * var(--card-scale)),
                            black calc(24 * var(--card-scale))
                        )`
              }
            });
            break;
          // Burning Cinder Fury of Crimson Chaos Fire
          case "9716976e-1b52-4351-932e-b99fe206afbd":
            card_class.add("landscape");
            break;
          // Who // What // When // Where // Why
          case "adfe1b07-dd82-4c39-a7a6-ded0b1c39761":
            card_class.delete("landscape");
            card_class.add("landscape-front");
            if ([2, 3, 4].includes(face_id)) card_class.add("invert");
            faces_style["transform-origin"] = "calc(var(--card-width) / 2) 50%";
            faces_style["--transform-initial"] = "rotateZ(90deg)";
            faces_style["--transform-final"] = "rotateZ(0deg)";
            break;
        }
        if (card.card?.oversized) {
          card_class.add("double");
        }
        [0, 1].forEach((face_id2) => {
          if (face_id2 > 0 && !(card.is_double_faced() || card.has_alternative_back())) {
            return;
          }
          const urls = [];
          const face_class = /* @__PURE__ */ new Set();
          if (face_id2 === 0 || card.is_double_faced()) {
            const face = card.faces()[face_id2];
            urls.push(...face.image_urls());
            let name = card.is_double_faced() && face.card_name() || card.card_name();
            if (card.set && card.collector_number) {
              name ||= `[${card.set.toUpperCase()}:${card.collector_number}]`;
            }
            if (Language.detect_font(name)) {
              name = null;
            }
            urls.push(data_url(skeleton(name)));
            if (!card.finish.is_default()) {
              face_class.add(card.finish.name.toLowerCase());
            }
          } else if (card.has_alternative_back()) {
            const back_url = card.back_image_url();
            if (back_url) {
              card_class.add("transform");
              urls.push(card.back_image_url());
              urls.push(data_url(skeleton_back()));
            }
          }
          faces.push(HTML.div({
            id: `${id}-face-${face_id2}`,
            class: [
              "card-face",
              ["front", "back"][face_id2],
              ...face_class
            ],
            style: {
              background_image: urls.map((url) => `url(${url})`).join(", "),
              ...face_style[face_id2] ?? {}
            }
          }, face_shadows[face_id2]));
        });
        let tilt = null;
        return HTML.div(
          {
            id,
            class: [...card_class],
            onpointerdown: on_drag && ((card_view, event) => Dragger.grab(card, card_view, location, event)),
            onpointermove: (card_view, { x, y }) => {
              const { top, left, width, height } = card_view.getBoundingClientRect();
              const effective_height = height + Number.parseFloat(getComputedStyle(card_view).marginBottom);
              const dx = x - left - width / 2;
              const dy = y - top - effective_height / 2;
              tilt.style.setProperty("--cursor-x", `${dx}`);
              tilt.style.setProperty("--cursor-y", `${dy}`);
            },
            onpointerenter: location === "deck" && (() => DeckView.add_card_class(card, "focus")),
            onpointerleave: location === "deck" && (() => DeckView.remove_card_class(card, "focus")),
            onclick: on_click && ((_, event) => {
              event.stopPropagation();
              on_click();
            }),
            ...fade_out_class("fade-out", 200)
          },
          HTML.div({ class: "trigger" }),
          HTML.div(
            {
              id: id && `${id}-shift`,
              class: "card-shift"
            },
            ["deck", "dragger"].includes(location) && !is_duplicate && HTML.div({ class: "count" }, `${card.quantity}\xD7`),
            tilt = HTML.div(
              {
                id: id && `${id}-tilt`,
                class: "card-tilt"
              },
              HTML.div({
                id: id && `${id}-faces`,
                class: "card-faces",
                style: faces_style
              }, faces)
            )
          )
        );
      }
    };
  }
});

// localisation/en.ts
var en;
var init_en = __esm({
  "localisation/en.ts"() {
    en = {
      "artist": "Artist",
      "artist.none": "No Art",
      "by-zone": "By Zone",
      "card-name": "Card Name",
      "collector-number": "Collector Number",
      "color": "Color",
      "color-identity": "Color Identity",
      "color.colorless": "Colorless",
      "color.white": "White",
      "color.blue": "Blue",
      "color.black": "Black",
      "color.red": "Red",
      "color.green": "Green",
      "condition": "Condition",
      "cond.nm": "Near Mint",
      "cond.sl": "Slightly Played",
      "cond.mp": "Medium Played",
      "cond.hp": "Heavily Played",
      "delete": "Delete",
      "export": "Export",
      "finish": "Finish",
      "fin.nf": "Non-Foil",
      "fin.f": "Foil",
      "fin.et": "Etched",
      "format": "Format",
      "format.standard": "Standard",
      "format.future": "Future Standard",
      "format.historic": "Historic",
      "format.timeless": "Timeless",
      "format.gladiator": "Gladiator",
      "format.pioneer": "Pioneer",
      "format.modern": "Modern",
      "format.legacy": "Legacy",
      "format.pauper": "Pauper",
      "format.vintage": "Vintage",
      "format.penny": "Penny Dreadful",
      "format.commander": "Commander (EDH)",
      "format.oathbreaker": "Oathbreaker",
      "format.standardbrawl": "Standard Brawl",
      "format.brawl": "Brawl",
      "format.competitivebrawl": "Competitive Brawl",
      "format.alchemy": "Alchemy",
      "format.paupercommander": "Pauper Commander",
      "format.duel": "Duel Commander",
      "format.oldschool": "Old School 93/94",
      "format.premodern": "Premodern",
      "format.predh": "PreDH",
      "format.tlr": "Tiny Leaders: Reborn",
      "game": "Game",
      "game.paper": "Paper",
      "game.mtgo": "Magic Online",
      "game.arena": "Arena",
      "group-by": "Group By",
      "import": "Import",
      "keyword": "Keyword",
      "keyword.none": "No Keywords",
      "land": "Land",
      "language": "Language",
      "lang.en": "English",
      "lang.es": "Spanish",
      "lang.fr": "French",
      "lang.de": "German",
      "lang.it": "Italian",
      "lang.pt": "Portuguese",
      "lang.ko": "Korean",
      "lang.ja": "Japanese",
      "lang.ru": "Russian",
      "lang.zhs": "Simplified Chinese",
      "lang.zht": "Traditional Chinese",
      "lang.he": "Hebrew",
      "lang.la": "Latin",
      "lang.grc": "Ancient Greek",
      "lang.ar": "Arabic",
      "lang.sa": "Sanskrit",
      "lang.ph": "Phyrexian",
      "lang.qya": "Quenya",
      "lang.dw": "Dwarvish",
      "lang.tlh": "Klingon",
      "mana-value": "Mana Value",
      "mana-value.none": "No Mana Cost",
      "mtg.ravnica-guild": "Ravnica Guild",
      "mtg.azorius": "Azorius",
      "mtg.dimir": "Dimir",
      "mtg.rakdos": "Rakdos",
      "mtg.gruul": "Gruul",
      "mtg.selesnya": "Selesnya",
      "mtg.orzhov": "Orzhov",
      "mtg.izzet": "Izzet",
      "mtg.golgari": "Golgari",
      "mtg.boros": "Boros",
      "mtg.simic": "Simic",
      "mtg.strixhaven-college": "Strixhaven College",
      "mtg.silverquill": "Silverquill",
      "mtg.prismari": "Prismari",
      "mtg.witherbloom": "Witherbloom",
      "mtg.lorehold": "Lorehold",
      "mtg.quandrix": "Quandrix",
      "mtg.hexhaven-college": "Hexhaven College",
      "mtg.fatehold": "Fatehold",
      "mtg.theorix": "Theorix",
      "mtg.stingerquill": "Stingerquill",
      "mtg.konstrari": "Konstrari",
      "mtg.vigorbloom": "Vigorbloom",
      "mtg.alara-shard": "Alara Shard",
      "mtg.esper": "Esper",
      "mtg.grixis": "Grixis",
      "mtg.jund": "Jund",
      "mtg.naya": "Naya",
      "mtg.bant": "Bant",
      "mtg.new-capenna-family": "New Capenna Family",
      "mtg.obscura": "Obscura",
      "mtg.maestros": "Maestros",
      "mtg.riveteers": "Riveteers",
      "mtg.cabaretti": "Cabaretti",
      "mtg.brokers": "Brokers",
      "mtg.tarkir-clan": "Tarkir Clan",
      "mtg.abzan": "Abzan",
      "mtg.jeskai": "Jeskai",
      "mtg.sultai": "Sultai",
      "mtg.mardu": "Mardu",
      "mtg.temur": "Temur",
      "mtg.apocalypse-wedge": "Apocalypse Wedge",
      "mtg.necra": "Necra",
      "mtg.raka": "Raka",
      "mtg.ana": "Ana",
      "mtg.dega": "Dega",
      "mtg.ceta": "Ceta",
      "mtg.artifice": "Artifice",
      "mtg.aggression": "Aggression",
      "mtg.chaos": "Chaos",
      "mtg.altruism": "Altruism",
      "mtg.growth": "Growth",
      "mtg.nephilim": "Nephilim",
      "mtg.yore-tiller": "Yore-Tiller",
      "mtg.glint-eye": "Glint-Eye",
      "mtg.dune-brood": "Dune-Brood",
      "mtg.ink-treader": "Ink-Treader",
      "mtg.witch-maw": "Witch-Maw",
      "mtg.five-color": "Five-Color",
      "name": "Name",
      "number": "Number",
      "order-by": "Order By",
      "price": "Price",
      "print": "Print",
      "quantity": "Quantity",
      "rank": "Rank",
      "rarity": "Rarity",
      "rarity.common": "Common",
      "rarity.uncommon": "Uncommon",
      "rarity.rare": "Rare",
      "rarity.mythic": "Mythic Rare",
      "rarity.special": "Special",
      "rarity.bonus": "Bonus",
      "search": "Search",
      "set": "Set",
      "tag": "Tag",
      "tag.none": "Untagged",
      "tag.add": "Add a Tag",
      "tags": "Tags",
      "type": "Type",
      "type.all-creature": "All Creature Types",
      "type.all-land": "All Land Types",
      "type.primary": "Primary Type",
      "type.sub": "Subtype",
      "unspecified": "Unspecified",
      "zone": "Zone",
      "zone.vanguard": "Vanguard",
      "zone.conspiracy": "Conspiracy",
      "zone.hero": "Hero",
      "zone.cmdr": "Commander",
      "zone.cmpn": "Companion",
      "zone.main": "Deck",
      "zone.sb": "Sideboard",
      "zone.stickers": "Sticker Deck",
      "zone.attractions": "Attraction Deck",
      "zone.contraptions": "Contraption Deck",
      "zone.planar": "Planar Deck",
      "zone.schemes": "Scheme Deck",
      "zone.tokens": "Tokens",
      "zone.mb": "Maybeboard",
      "zone.ab": "Acquireboard"
    };
  }
});

// localisation/es.ts
var es;
var init_es = __esm({
  "localisation/es.ts"() {
    es = {
      "artist": "Artista",
      "artist.none": "Sin ilustraci\xF3n",
      "by-zone": "Por zona",
      "card-name": "Nombre de carta",
      "collector-number": "N\xFAmero de coleccionista",
      "color": "Color",
      "color-identity": "Identidad de color",
      "color.colorless": "Incoloro",
      "color.white": "Blanco",
      "color.blue": "Azul",
      "color.black": "Negro",
      "color.red": "Rojo",
      "color.green": "Verde",
      "condition": "Estado",
      "cond.nm": "Casi nueva",
      "cond.sl": "Ligeramente jugada",
      "cond.mp": "Moderadamente jugada",
      "cond.hp": "Muy jugada",
      "delete": "Eliminar",
      "export": "Exportar",
      "finish": "Acabado",
      "fin.nf": "No foil",
      "fin.f": "Foil",
      "fin.et": "Foil grabado",
      "format": "Formato",
      "format.standard": "Est\xE1ndar",
      "format.future": "Est\xE1ndar futuro",
      "format.historic": "Hist\xF3rico",
      "format.timeless": "Intemporal",
      "format.gladiator": "Gladiator",
      "format.pioneer": "Pioneer",
      "format.modern": "Modern",
      "format.legacy": "Legacy",
      "format.pauper": "Pauper",
      "format.vintage": "Vintage",
      "format.penny": "Penny Dreadful",
      "format.commander": "Commander (EDH)",
      "format.oathbreaker": "Oathbreaker",
      "format.standardbrawl": "Brawl Est\xE1ndar",
      "format.brawl": "Brawl",
      "format.competitivebrawl": "Brawl competitivo",
      "format.alchemy": "Alquimia",
      "format.paupercommander": "Pauper Commander",
      "format.duel": "Duel Commander",
      "format.oldschool": "Old School 93/94",
      "format.premodern": "Premodern",
      "format.predh": "PreDH",
      "format.tlr": "Tiny Leaders: Reborn",
      "game": "Plataforma",
      "game.paper": "Papel",
      "game.mtgo": "Magic Online",
      "game.arena": "Arena",
      "group-by": "Agrupar por",
      "import": "Importar",
      "keyword": "Palabra clave",
      "keyword.none": "Sin palabras clave",
      "land": "Tierra",
      "language": "Idioma",
      "lang.en": "Ingl\xE9s",
      "lang.es": "Espa\xF1ol",
      "lang.fr": "Franc\xE9s",
      "lang.de": "Alem\xE1n",
      "lang.it": "Italiano",
      "lang.pt": "Portugu\xE9s",
      "lang.ko": "Coreano",
      "lang.ja": "Japon\xE9s",
      "lang.ru": "Ruso",
      "lang.zhs": "Chino simplificado",
      "lang.zht": "Chino tradicional",
      "lang.he": "Hebreo",
      "lang.la": "Lat\xEDn",
      "lang.grc": "Griego antiguo",
      "lang.ar": "\xC1rabe",
      "lang.sa": "S\xE1nscrito",
      "lang.ph": "Pirexiano",
      "lang.qya": "Quenya",
      "lang.dw": "Enano",
      "lang.tlh": "Klingon",
      "mana-value": "Valor de man\xE1",
      "mana-value.none": "Sin coste de man\xE1",
      "mtg.ravnica-guild": "Gremio de Ravnica",
      "mtg.azorius": "Azorio",
      "mtg.dimir": "Dimir",
      "mtg.rakdos": "Rakdos",
      "mtg.gruul": "Gruul",
      "mtg.selesnya": "Selesnya",
      "mtg.orzhov": "Orzhov",
      "mtg.izzet": "\xCDzzet",
      "mtg.golgari": "Golgari",
      "mtg.boros": "Boros",
      "mtg.simic": "Simic",
      "mtg.strixhaven-college": "Facultad de Strixhaven",
      "mtg.silverquill": "Plumarg\xE9ntum",
      "mtg.prismari": "Prismari",
      "mtg.witherbloom": "Flosmarcitus",
      "mtg.lorehold": "Sapi\xE9ntium",
      "mtg.quandrix": "Qu\xE1ndrix",
      "mtg.hexhaven-college": "Escuela de Hexhaven",
      "mtg.fatehold": "Praed\xEDctium",
      "mtg.theorix": "Th\xE9orix",
      "mtg.stingerquill": "Plumaggressus",
      "mtg.konstrari": "Konstrari",
      "mtg.vigorbloom": "Flosvigoris",
      "mtg.alara-shard": "Fragmento de Alara",
      "mtg.esper": "Esper",
      "mtg.grixis": "Grixis",
      "mtg.jund": "Jund",
      "mtg.naya": "Naya",
      "mtg.bant": "Bant",
      "mtg.new-capenna-family": "Familia de Nueva Capenna",
      "mtg.obscura": "Obscura",
      "mtg.maestros": "Maestros",
      "mtg.riveteers": "Remachadores",
      "mtg.cabaretti": "Cabaretti",
      "mtg.brokers": "Mediadores",
      "mtg.tarkir-clan": "Clan de Tarkir",
      "mtg.abzan": "Abzano",
      "mtg.jeskai": "Jeskai",
      "mtg.sultai": "Sultai",
      "mtg.mardu": "Mardu",
      "mtg.temur": "Temur",
      "mtg.apocalypse-wedge": "Cu\xF1a de Apocalipsis",
      "mtg.necra": "Necra",
      "mtg.raka": "Raka",
      "mtg.ana": "Ana",
      "mtg.dega": "Dega",
      "mtg.ceta": "Ceta",
      "mtg.artifice": "Artificio",
      "mtg.aggression": "Agresi\xF3n",
      "mtg.chaos": "Caos",
      "mtg.altruism": "Altruismo",
      "mtg.growth": "Crecimiento",
      "mtg.nephilim": "Nefilim",
      "mtg.yore-tiller": "V\xE1stago de anta\xF1o",
      "mtg.glint-eye": "Ojo iluminado",
      "mtg.dune-brood": "Progenie de arena",
      "mtg.ink-treader": "Pisada oscura",
      "mtg.witch-maw": "Devorabrujas",
      "mtg.five-color": "Cinco colores",
      "name": "Nombre",
      "number": "N\xFAmero",
      "order-by": "Ordenar por",
      "price": "Precio",
      "print": "Impresi\xF3n",
      "quantity": "Cantidad",
      "rank": "Clasificaci\xF3n",
      "rarity": "Rareza",
      "rarity.common": "Com\xFAn",
      "rarity.uncommon": "Infrecuente",
      "rarity.rare": "Rara",
      "rarity.mythic": "Rara m\xEDtica",
      "rarity.special": "Especial",
      "rarity.bonus": "Adicional",
      "search": "Buscar",
      "set": "Edici\xF3n",
      "tag": "Etiqueta",
      "tag.none": "Sin etiqueta",
      "tag.add": "A\xF1adir etiqueta",
      "tags": "Etiquetas",
      "type": "Tipo",
      "type.all-creature": "Todos los tipos de criatura",
      "type.all-land": "Todos los tipos de tierra",
      "type.primary": "Tipo principal",
      "type.sub": "Subtipo",
      "unspecified": "Sin especificar",
      "zone": "Zona",
      "zone.vanguard": "Vanguardia",
      "zone.conspiracy": "Conspiraci\xF3n",
      "zone.hero": "H\xE9roe",
      "zone.cmdr": "Comandante",
      "zone.cmpn": "Compa\xF1ero",
      "zone.main": "Mazo",
      "zone.sb": "Banquillo",
      "zone.stickers": "Mazo de pegatinas",
      "zone.attractions": "Mazo de atracciones",
      "zone.contraptions": "Mazo de artilugios",
      "zone.planar": "Mazo planar",
      "zone.schemes": "Mazo de planes",
      "zone.tokens": "Fichas",
      "zone.mb": "Posibles",
      "zone.ab": "Por conseguir"
    };
  }
});

// localisation/fr.ts
var fr;
var init_fr = __esm({
  "localisation/fr.ts"() {
    fr = {
      "artist": "Artiste",
      "artist.none": "Sans illustration",
      "by-zone": "Par zone",
      "card-name": "Nom de carte",
      "collector-number": "Num\xE9ro de collection",
      "color": "Couleur",
      "color-identity": "Identit\xE9 couleur",
      "color.colorless": "Incolore",
      "color.white": "Blanc",
      "color.blue": "Bleu",
      "color.black": "Noir",
      "color.red": "Rouge",
      "color.green": "Vert",
      "condition": "\xC9tat",
      "cond.nm": "Quasi neuve",
      "cond.sl": "L\xE9g\xE8rement jou\xE9e",
      "cond.mp": "Moyennement jou\xE9e",
      "cond.hp": "Tr\xE8s jou\xE9e",
      "delete": "Supprimer",
      "export": "Exporter",
      "finish": "Finition",
      "fin.nf": "Non foil",
      "fin.f": "Foil",
      "fin.et": "Foil grav\xE9",
      "format": "Format",
      "format.standard": "Standard",
      "format.future": "Standard futur",
      "format.historic": "Historique",
      "format.timeless": "Intemporel",
      "format.gladiator": "Gladiator",
      "format.pioneer": "Pioneer",
      "format.modern": "Modern",
      "format.legacy": "Legacy",
      "format.pauper": "Pauper",
      "format.vintage": "Vintage",
      "format.penny": "Penny Dreadful",
      "format.commander": "Commander (EDH)",
      "format.oathbreaker": "Oathbreaker",
      "format.standardbrawl": "Brawl Standard",
      "format.brawl": "Brawl",
      "format.competitivebrawl": "Brawl comp\xE9titif",
      "format.alchemy": "Alchimie",
      "format.paupercommander": "Pauper Commander",
      "format.duel": "Duel Commander",
      "format.oldschool": "Old School 93/94",
      "format.premodern": "Premodern",
      "format.predh": "PreDH",
      "format.tlr": "Tiny Leaders: Reborn",
      "game": "Plateforme",
      "game.paper": "Papier",
      "game.mtgo": "Magic Online",
      "game.arena": "Arena",
      "group-by": "Grouper par",
      "import": "Importer",
      "keyword": "Mot-cl\xE9",
      "keyword.none": "Sans mot-cl\xE9",
      "land": "Terrain",
      "language": "Langue",
      "lang.en": "Anglais",
      "lang.es": "Espagnol",
      "lang.fr": "Fran\xE7ais",
      "lang.de": "Allemand",
      "lang.it": "Italien",
      "lang.pt": "Portugais",
      "lang.ko": "Cor\xE9en",
      "lang.ja": "Japonais",
      "lang.ru": "Russe",
      "lang.zhs": "Chinois simplifi\xE9",
      "lang.zht": "Chinois traditionnel",
      "lang.he": "H\xE9breu",
      "lang.la": "Latin",
      "lang.grc": "Grec ancien",
      "lang.ar": "Arabe",
      "lang.sa": "Sanskrit",
      "lang.ph": "Phyrexian",
      "lang.qya": "Quenya",
      "lang.dw": "Nain",
      "lang.tlh": "Klingon",
      "mana-value": "Valeur de mana",
      "mana-value.none": "Sans co\xFBt de mana",
      "mtg.ravnica-guild": "Guilde de Ravnica",
      "mtg.azorius": "Azorius",
      "mtg.dimir": "Dimir",
      "mtg.rakdos": "Rakdos",
      "mtg.gruul": "Gruul",
      "mtg.selesnya": "Selesnya",
      "mtg.orzhov": "Orzhov",
      "mtg.izzet": "Izzet",
      "mtg.golgari": "Golgari",
      "mtg.boros": "Boros",
      "mtg.simic": "Simic",
      "mtg.strixhaven-college": "Universit\xE9 de Strixhaven",
      "mtg.silverquill": "Plumargent",
      "mtg.prismari": "Prismari",
      "mtg.witherbloom": "Flestrefleur",
      "mtg.lorehold": "Forsapience",
      "mtg.quandrix": "Quandrix",
      "mtg.hexhaven-college": "Acad\xE9mie de Hexhaven",
      "mtg.fatehold": "Fortefin",
      "mtg.theorix": "Th\xE9orix",
      "mtg.stingerquill": "Plumedard",
      "mtg.konstrari": "Konstrari",
      "mtg.vigorbloom": "Vivefleur",
      "mtg.alara-shard": "Fragment d'Alara",
      "mtg.esper": "Esper",
      "mtg.grixis": "Grixis",
      "mtg.jund": "Jund",
      "mtg.naya": "Naya",
      "mtg.bant": "Bant",
      "mtg.new-capenna-family": "Famille de la Nouvelle-Capenna",
      "mtg.obscura": "Obscura",
      "mtg.maestros": "Maestros",
      "mtg.riveteers": "Riveteurs",
      "mtg.cabaretti": "Cabaretti",
      "mtg.brokers": "Courtiers",
      "mtg.tarkir-clan": "Clan de Tarkir",
      "mtg.abzan": "Abzan",
      "mtg.jeskai": "Jeska\xEF",
      "mtg.sultai": "Sulta\xEF",
      "mtg.mardu": "Mardu",
      "mtg.temur": "Temur",
      "mtg.apocalypse-wedge": "Tricolore d'Apocalypse",
      "mtg.necra": "N\xE9cra",
      "mtg.raka": "Raka",
      "mtg.ana": "Ana",
      "mtg.dega": "Orda",
      "mtg.ceta": "C\xE9ta",
      "mtg.artifice": "Artifice",
      "mtg.aggression": "Agression",
      "mtg.chaos": "Chaos",
      "mtg.altruism": "Altruisme",
      "mtg.growth": "Croissance",
      "mtg.nephilim": "Nephilim",
      "mtg.yore-tiller": "Laboureur d'antan",
      "mtg.glint-eye": "Brill\u0153il",
      "mtg.dune-brood": "G\xE9niteur des dunes",
      "mtg.ink-treader": "Piaffencre",
      "mtg.witch-maw": "Go\xE9tiophage",
      "mtg.five-color": "Cinq couleurs",
      "name": "Nom",
      "number": "Num\xE9ro",
      "order-by": "Trier par",
      "price": "Prix",
      "print": "Impression",
      "quantity": "Quantit\xE9",
      "rank": "Classement",
      "rarity": "Raret\xE9",
      "rarity.common": "Commune",
      "rarity.uncommon": "Inhabituelle",
      "rarity.rare": "Rare",
      "rarity.mythic": "Rare mythique",
      "rarity.special": "Sp\xE9ciale",
      "rarity.bonus": "Bonus",
      "search": "Rechercher",
      "set": "Extension",
      "tag": "\xC9tiquette",
      "tag.none": "Sans \xE9tiquette",
      "tag.add": "Ajouter une \xE9tiquette",
      "tags": "\xC9tiquettes",
      "type": "Type",
      "type.all-creature": "Tous les types de cr\xE9ature",
      "type.all-land": "Tous les types de terrain",
      "type.primary": "Type principal",
      "type.sub": "Sous-type",
      "unspecified": "Non sp\xE9cifi\xE9",
      "zone": "Zone",
      "zone.vanguard": "Avant-garde",
      "zone.conspiracy": "Conspiration",
      "zone.hero": "H\xE9ros",
      "zone.cmdr": "Commandant",
      "zone.cmpn": "Compagnon",
      "zone.main": "Deck",
      "zone.sb": "R\xE9serve",
      "zone.stickers": "Deck d'autocollants",
      "zone.attractions": "Deck d'attractions",
      "zone.contraptions": "Deck d'engins",
      "zone.planar": "Deck planaire",
      "zone.schemes": "Deck de machinations",
      "zone.tokens": "Jetons",
      "zone.mb": "Possibles",
      "zone.ab": "\xC0 acqu\xE9rir"
    };
  }
});

// localisation/de.ts
var de;
var init_de = __esm({
  "localisation/de.ts"() {
    de = {
      "artist": "K\xFCnstler",
      "artist.none": "Ohne Illustration",
      "by-zone": "Nach Zone",
      "card-name": "Kartenname",
      "collector-number": "Sammlernummer",
      "color": "Farbe",
      "color-identity": "Farbidentit\xE4t",
      "color.colorless": "Farblos",
      "color.white": "Wei\xDF",
      "color.blue": "Blau",
      "color.black": "Schwarz",
      "color.red": "Rot",
      "color.green": "Gr\xFCn",
      "condition": "Zustand",
      "cond.nm": "Nahezu neuwertig",
      "cond.sl": "Leicht bespielt",
      "cond.mp": "M\xE4\xDFig bespielt",
      "cond.hp": "Stark bespielt",
      "delete": "L\xF6schen",
      "export": "Exportieren",
      "finish": "Ausf\xFChrung",
      "fin.nf": "Nicht-Foil",
      "fin.f": "Foil",
      "fin.et": "Etched-Foil",
      "format": "Format",
      "format.standard": "Standard",
      "format.future": "K\xFCnftiges Standard",
      "format.historic": "Historic",
      "format.timeless": "Timeless",
      "format.gladiator": "Gladiator",
      "format.pioneer": "Pioneer",
      "format.modern": "Modern",
      "format.legacy": "Legacy",
      "format.pauper": "Pauper",
      "format.vintage": "Vintage",
      "format.penny": "Penny Dreadful",
      "format.commander": "Commander (EDH)",
      "format.oathbreaker": "Oathbreaker",
      "format.standardbrawl": "Standard-Brawl",
      "format.brawl": "Brawl",
      "format.competitivebrawl": "Kompetitives Brawl",
      "format.alchemy": "Alchemy",
      "format.paupercommander": "Pauper Commander",
      "format.duel": "Duel Commander",
      "format.oldschool": "Old School 93/94",
      "format.premodern": "Premodern",
      "format.predh": "PreDH",
      "format.tlr": "Tiny Leaders: Reborn",
      "game": "Plattform",
      "game.paper": "Papier",
      "game.mtgo": "Magic Online",
      "game.arena": "Arena",
      "group-by": "Gruppieren nach",
      "import": "Importieren",
      "keyword": "Schl\xFCsselwort",
      "keyword.none": "Keine Schl\xFCsselw\xF6rter",
      "land": "Land",
      "language": "Sprache",
      "lang.en": "Englisch",
      "lang.es": "Spanisch",
      "lang.fr": "Franz\xF6sisch",
      "lang.de": "Deutsch",
      "lang.it": "Italienisch",
      "lang.pt": "Portugiesisch",
      "lang.ko": "Koreanisch",
      "lang.ja": "Japanisch",
      "lang.ru": "Russisch",
      "lang.zhs": "Vereinfachtes Chinesisch",
      "lang.zht": "Traditionelles Chinesisch",
      "lang.he": "Hebr\xE4isch",
      "lang.la": "Latein",
      "lang.grc": "Altgriechisch",
      "lang.ar": "Arabisch",
      "lang.sa": "Sanskrit",
      "lang.ph": "Phyrexianisch",
      "lang.qya": "Quenya",
      "lang.dw": "Zwergisch",
      "lang.tlh": "Klingonisch",
      "mana-value": "Manabetrag",
      "mana-value.none": "Keine Manakosten",
      "mtg.ravnica-guild": "Ravnica-Gilde",
      "mtg.azorius": "Azorius",
      "mtg.dimir": "Dimir",
      "mtg.rakdos": "Rakdos",
      "mtg.gruul": "Gruul",
      "mtg.selesnya": "Selesnija",
      "mtg.orzhov": "Orzhov",
      "mtg.izzet": "Izzet",
      "mtg.golgari": "Golgari",
      "mtg.boros": "Boros",
      "mtg.simic": "Simic",
      "mtg.strixhaven-college": "Strixhaven-Fakult\xE4t",
      "mtg.silverquill": "Silberkiel",
      "mtg.prismari": "Prismari",
      "mtg.witherbloom": "Bl\xFCtenwelk",
      "mtg.lorehold": "Kundhort",
      "mtg.quandrix": "Quandrix",
      "mtg.hexhaven-college": "Hexhaven-Schule",
      "mtg.fatehold": "Loshort",
      "mtg.theorix": "Theorix",
      "mtg.stingerquill": "Spitzkiel",
      "mtg.konstrari": "Konstrari",
      "mtg.vigorbloom": "Bl\xFCtenkraft",
      "mtg.alara-shard": "Alara-Fragment",
      "mtg.esper": "Esper",
      "mtg.grixis": "Grixis",
      "mtg.jund": "Jund",
      "mtg.naya": "Naya",
      "mtg.bant": "Bant",
      "mtg.new-capenna-family": "Neu-Capenna-Familie",
      "mtg.obscura": "Obscura",
      "mtg.maestros": "Maestros",
      "mtg.riveteers": "Umnieter",
      "mtg.cabaretti": "Cabaretti",
      "mtg.brokers": "Brokers",
      "mtg.tarkir-clan": "Tarkir-Klan",
      "mtg.abzan": "Abzan",
      "mtg.jeskai": "Jeskai",
      "mtg.sultai": "Sultai",
      "mtg.mardu": "Mardu",
      "mtg.temur": "Temur",
      "mtg.apocalypse-wedge": "Apokalypse-Wedge",
      "mtg.necra": "Necra",
      "mtg.raka": "Raka",
      "mtg.ana": "Vela",
      "mtg.dega": "Dega",
      "mtg.ceta": "Ceta",
      "mtg.artifice": "Kunstfertigkeit",
      "mtg.aggression": "Aggression",
      "mtg.chaos": "Chaos",
      "mtg.altruism": "Altruismus",
      "mtg.growth": "Wachstum",
      "mtg.nephilim": "Nephilim",
      "mtg.yore-tiller": "Vorzeitausgraber",
      "mtg.glint-eye": "Glitzerauge",
      "mtg.dune-brood": "D\xFCnenbr\xFCter",
      "mtg.ink-treader": "Tintenspur",
      "mtg.witch-maw": "Hexenmaul",
      "mtg.five-color": "F\xFCnffarbig",
      "name": "Name",
      "number": "Nummer",
      "order-by": "Sortieren nach",
      "price": "Preis",
      "print": "Druck",
      "quantity": "Anzahl",
      "rank": "Rang",
      "rarity": "Seltenheit",
      "rarity.common": "H\xE4ufig",
      "rarity.uncommon": "Nicht ganz so h\xE4ufig",
      "rarity.rare": "Selten",
      "rarity.mythic": "Sagenhaft selten",
      "rarity.special": "Spezial",
      "rarity.bonus": "Bonus",
      "search": "Suchen",
      "set": "Set",
      "tag": "Tag",
      "tag.none": "Ohne Tag",
      "tag.add": "Tag hinzuf\xFCgen",
      "tags": "Tags",
      "type": "Typ",
      "type.all-creature": "Alle Kreaturentypen",
      "type.all-land": "Alle Landtypen",
      "type.primary": "Haupttyp",
      "type.sub": "Untertyp",
      "unspecified": "Nicht angegeben",
      "zone": "Zone",
      "zone.vanguard": "Vanguard",
      "zone.conspiracy": "Verschw\xF6rung",
      "zone.hero": "Held",
      "zone.cmdr": "Commander",
      "zone.cmpn": "Gef\xE4hrte",
      "zone.main": "Deck",
      "zone.sb": "Sideboard",
      "zone.stickers": "Sticker-Deck",
      "zone.attractions": "Attraktionsdeck",
      "zone.contraptions": "Apparatedeck",
      "zone.planar": "Weltendeck",
      "zone.schemes": "Komplottdeck",
      "zone.tokens": "Spielsteine",
      "zone.mb": "Vielleicht",
      "zone.ab": "Zu beschaffen"
    };
  }
});

// localisation/it.ts
var it;
var init_it = __esm({
  "localisation/it.ts"() {
    it = {
      "artist": "Artista",
      "artist.none": "Senza illustrazione",
      "by-zone": "Per zona",
      "card-name": "Nome carta",
      "collector-number": "Numero di collezione",
      "color": "Colore",
      "color-identity": "Identit\xE0 di colore",
      "color.colorless": "Incolore",
      "color.white": "Bianco",
      "color.blue": "Blu",
      "color.black": "Nero",
      "color.red": "Rosso",
      "color.green": "Verde",
      "condition": "Condizione",
      "cond.nm": "Quasi perfetta",
      "cond.sl": "Leggermente giocata",
      "cond.mp": "Mediamente giocata",
      "cond.hp": "Molto giocata",
      "delete": "Elimina",
      "export": "Esporta",
      "finish": "Finitura",
      "fin.nf": "Non foil",
      "fin.f": "Foil",
      "fin.et": "Foil incisa",
      "format": "Formato",
      "format.standard": "Standard",
      "format.future": "Standard futuro",
      "format.historic": "Historic",
      "format.timeless": "Timeless",
      "format.gladiator": "Gladiator",
      "format.pioneer": "Pioneer",
      "format.modern": "Modern",
      "format.legacy": "Legacy",
      "format.pauper": "Pauper",
      "format.vintage": "Vintage",
      "format.penny": "Penny Dreadful",
      "format.commander": "Commander (EDH)",
      "format.oathbreaker": "Oathbreaker",
      "format.standardbrawl": "Brawl Standard",
      "format.brawl": "Brawl",
      "format.competitivebrawl": "Brawl competitivo",
      "format.alchemy": "Alchemy",
      "format.paupercommander": "Pauper Commander",
      "format.duel": "Duel Commander",
      "format.oldschool": "Old School 93/94",
      "format.premodern": "Premodern",
      "format.predh": "PreDH",
      "format.tlr": "Tiny Leaders: Reborn",
      "game": "Piattaforma",
      "game.paper": "Cartaceo",
      "game.mtgo": "Magic Online",
      "game.arena": "Arena",
      "group-by": "Raggruppa per",
      "import": "Importa",
      "keyword": "Parola chiave",
      "keyword.none": "Nessuna parola chiave",
      "land": "Terra",
      "language": "Lingua",
      "lang.en": "Inglese",
      "lang.es": "Spagnolo",
      "lang.fr": "Francese",
      "lang.de": "Tedesco",
      "lang.it": "Italiano",
      "lang.pt": "Portoghese",
      "lang.ko": "Coreano",
      "lang.ja": "Giapponese",
      "lang.ru": "Russo",
      "lang.zhs": "Cinese semplificato",
      "lang.zht": "Cinese tradizionale",
      "lang.he": "Ebraico",
      "lang.la": "Latino",
      "lang.grc": "Greco antico",
      "lang.ar": "Arabo",
      "lang.sa": "Sanscrito",
      "lang.ph": "Phyrexiano",
      "lang.qya": "Quenya",
      "lang.dw": "Nanico",
      "lang.tlh": "Klingon",
      "mana-value": "Valore di mana",
      "mana-value.none": "Nessun costo di mana",
      "mtg.ravnica-guild": "Gilda di Ravnica",
      "mtg.azorius": "Azorius",
      "mtg.dimir": "Dimir",
      "mtg.rakdos": "Rakdos",
      "mtg.gruul": "Gruul",
      "mtg.selesnya": "Selesnya",
      "mtg.orzhov": "Orzhov",
      "mtg.izzet": "Izzet",
      "mtg.golgari": "Golgari",
      "mtg.boros": "Boros",
      "mtg.simic": "Simic",
      "mtg.strixhaven-college": "Accademia di Strixhaven",
      "mtg.silverquill": "Pennargento",
      "mtg.prismari": "Prismari",
      "mtg.witherbloom": "Germoglioscuro",
      "mtg.lorehold": "Archeorocca",
      "mtg.quandrix": "Quandrix",
      "mtg.hexhaven-college": "Scuola di Hexhaven",
      "mtg.fatehold": "Fatorocca",
      "mtg.theorix": "Teorix",
      "mtg.stingerquill": "Pennarguta",
      "mtg.konstrari": "Konstrari",
      "mtg.vigorbloom": "Germoglioterso",
      "mtg.alara-shard": "Frammento di Alara",
      "mtg.esper": "Esper",
      "mtg.grixis": "Grixis",
      "mtg.jund": "Jund",
      "mtg.naya": "Naya",
      "mtg.bant": "Bant",
      "mtg.new-capenna-family": "Famiglia di Nuova Capenna",
      "mtg.obscura": "Obscura",
      "mtg.maestros": "Maestro",
      "mtg.riveteers": "Rivettatori",
      "mtg.cabaretti": "Cabaretti",
      "mtg.brokers": "Intermediari",
      "mtg.tarkir-clan": "Clan di Tarkir",
      "mtg.abzan": "Abzan",
      "mtg.jeskai": "Jeskai",
      "mtg.sultai": "Sultai",
      "mtg.mardu": "Mardu",
      "mtg.temur": "Temur",
      "mtg.apocalypse-wedge": "Terna di Apocalisse",
      "mtg.necra": "Necra",
      "mtg.raka": "Raka",
      "mtg.ana": "Ana",
      "mtg.dega": "Dega",
      "mtg.ceta": "Ceta",
      "mtg.artifice": "Artificio",
      "mtg.aggression": "Aggressione",
      "mtg.chaos": "Caos",
      "mtg.altruism": "Altruismo",
      "mtg.growth": "Crescita",
      "mtg.nephilim": "Nephilim",
      "mtg.yore-tiller": "Riesumapassato",
      "mtg.glint-eye": "Occhiobrillante",
      "mtg.dune-brood": "Dunecreato",
      "mtg.ink-treader": "Sbaffainchiostro",
      "mtg.witch-maw": "Stregafauci",
      "mtg.five-color": "Cinque colori",
      "name": "Nome",
      "number": "Numero",
      "order-by": "Ordina per",
      "price": "Prezzo",
      "print": "Stampa",
      "quantity": "Quantit\xE0",
      "rank": "Classifica",
      "rarity": "Rarit\xE0",
      "rarity.common": "Comune",
      "rarity.uncommon": "Non comune",
      "rarity.rare": "Rara",
      "rarity.mythic": "Rara mitica",
      "rarity.special": "Speciale",
      "rarity.bonus": "Bonus",
      "search": "Cerca",
      "set": "Espansione",
      "tag": "Tag",
      "tag.none": "Senza tag",
      "tag.add": "Aggiungi tag",
      "tags": "Tag",
      "type": "Tipo",
      "type.all-creature": "Tutti i tipi di creatura",
      "type.all-land": "Tutti i tipi di terra",
      "type.primary": "Tipo principale",
      "type.sub": "Sottotipo",
      "unspecified": "Non specificato",
      "zone": "Zona",
      "zone.vanguard": "Vanguard",
      "zone.conspiracy": "Cospirazione",
      "zone.hero": "Eroe",
      "zone.cmdr": "Comandante",
      "zone.cmpn": "Compagno",
      "zone.main": "Mazzo",
      "zone.sb": "Sideboard",
      "zone.stickers": "Mazzo degli adesivi",
      "zone.attractions": "Mazzo delle attrazioni",
      "zone.contraptions": "Mazzo degli aggeggi",
      "zone.planar": "Mazzo planare",
      "zone.schemes": "Mazzo delle macchinazioni",
      "zone.tokens": "Pedine",
      "zone.mb": "Forse",
      "zone.ab": "Da acquistare"
    };
  }
});

// localisation/pt.ts
var pt;
var init_pt = __esm({
  "localisation/pt.ts"() {
    pt = {
      "artist": "Artista",
      "artist.none": "Sem ilustra\xE7\xE3o",
      "by-zone": "Por zona",
      "card-name": "Nome do carte",
      "collector-number": "N\xFAmero de colecionador",
      "color": "Cor",
      "color-identity": "Identidade de cor",
      "color.colorless": "Incolor",
      "color.white": "Branco",
      "color.blue": "Azul",
      "color.black": "Preto",
      "color.red": "Vermelho",
      "color.green": "Verde",
      "condition": "Estado",
      "cond.nm": "Praticamente nova",
      "cond.sl": "Pouco jogada",
      "cond.mp": "Moderadamente jogada",
      "cond.hp": "Muito jogada",
      "delete": "Excluir",
      "export": "Exportar",
      "finish": "Acabamento",
      "fin.nf": "N\xE3o foil",
      "fin.f": "Foil",
      "fin.et": "Foil gravado",
      "format": "Formato",
      "format.standard": "Padr\xE3o",
      "format.future": "Padr\xE3o futuro",
      "format.historic": "Hist\xF3rico",
      "format.timeless": "Atemporal",
      "format.gladiator": "Gladiator",
      "format.pioneer": "Pioneer",
      "format.modern": "Modern",
      "format.legacy": "Legacy",
      "format.pauper": "Pauper",
      "format.vintage": "Vintage",
      "format.penny": "Penny Dreadful",
      "format.commander": "Commander (EDH)",
      "format.oathbreaker": "Oathbreaker",
      "format.standardbrawl": "Brawl Padr\xE3o",
      "format.brawl": "Brawl",
      "format.competitivebrawl": "Brawl competitivo",
      "format.alchemy": "Alquimia",
      "format.paupercommander": "Pauper Commander",
      "format.duel": "Duel Commander",
      "format.oldschool": "Old School 93/94",
      "format.premodern": "Premodern",
      "format.predh": "PreDH",
      "format.tlr": "Tiny Leaders: Reborn",
      "game": "Plataforma",
      "game.paper": "Papel",
      "game.mtgo": "Magic Online",
      "game.arena": "Arena",
      "group-by": "Agrupar por",
      "import": "Importar",
      "keyword": "Palavra-chave",
      "keyword.none": "Sem palavras-chave",
      "land": "Terreno",
      "language": "Idioma",
      "lang.en": "Ingl\xEAs",
      "lang.es": "Espanhol",
      "lang.fr": "Franc\xEAs",
      "lang.de": "Alem\xE3o",
      "lang.it": "Italiano",
      "lang.pt": "Portugu\xEAs",
      "lang.ko": "Coreano",
      "lang.ja": "Japon\xEAs",
      "lang.ru": "Russo",
      "lang.zhs": "Chin\xEAs simplificado",
      "lang.zht": "Chin\xEAs tradicional",
      "lang.he": "Hebraico",
      "lang.la": "Latim",
      "lang.grc": "Grego antigo",
      "lang.ar": "\xC1rabe",
      "lang.sa": "S\xE2nscrito",
      "lang.ph": "Phyrexiano",
      "lang.qya": "Quenya",
      "lang.dw": "An\xE3o",
      "lang.tlh": "Klingon",
      "mana-value": "Valor de mana",
      "mana-value.none": "Sem custo de mana",
      "mtg.ravnica-guild": "Guilda de Ravnica",
      "mtg.azorius": "Azorius",
      "mtg.dimir": "Dimir",
      "mtg.rakdos": "Rakdos",
      "mtg.gruul": "Gruul",
      "mtg.selesnya": "Selesnya",
      "mtg.orzhov": "Orzhov",
      "mtg.izzet": "Izzet",
      "mtg.golgari": "Golgari",
      "mtg.boros": "Boros",
      "mtg.simic": "Simic",
      "mtg.strixhaven-college": "Faculdade de Strixhaven",
      "mtg.silverquill": "Platinopena",
      "mtg.prismari": "Prismari",
      "mtg.witherbloom": "Murchaflor",
      "mtg.lorehold": "Sapioforte",
      "mtg.quandrix": "Quandrix",
      "mtg.hexhaven-college": "Escola de Hexhaven",
      "mtg.fatehold": "Fatehold",
      "mtg.theorix": "Theorix",
      "mtg.stingerquill": "Stingerquill",
      "mtg.konstrari": "Konstrari",
      "mtg.vigorbloom": "Vigorbloom",
      "mtg.alara-shard": "Fragmento de Alara",
      "mtg.esper": "Esper",
      "mtg.grixis": "Grixis",
      "mtg.jund": "Jund",
      "mtg.naya": "Naya",
      "mtg.bant": "Bant",
      "mtg.new-capenna-family": "Fam\xEDlia de Nova Capenna",
      "mtg.obscura": "Obscura",
      "mtg.maestros": "Maestros",
      "mtg.riveteers": "Rebiteiros",
      "mtg.cabaretti": "Cabaretti",
      "mtg.brokers": "Mediadores",
      "mtg.tarkir-clan": "Cl\xE3 de Tarkir",
      "mtg.abzan": "Abzan",
      "mtg.jeskai": "Jeskai",
      "mtg.sultai": "Sultai",
      "mtg.mardu": "Mardu",
      "mtg.temur": "Temur",
      "mtg.apocalypse-wedge": "Trio de Apocalipse",
      "mtg.necra": "Necra",
      "mtg.raka": "Raka",
      "mtg.ana": "Ana",
      "mtg.dega": "Dega",
      "mtg.ceta": "Ceta",
      "mtg.artifice": "Artif\xEDcio",
      "mtg.aggression": "Agress\xE3o",
      "mtg.chaos": "Caos",
      "mtg.altruism": "Altru\xEDsmo",
      "mtg.growth": "Crescimento",
      "mtg.nephilim": "Nefilim",
      "mtg.yore-tiller": "Exuma-Passado",
      "mtg.glint-eye": "Olho-brilhante",
      "mtg.dune-brood": "Desova-Duna",
      "mtg.ink-treader": "Rastro de Tinta",
      "mtg.witch-maw": "Bucho de Bruxo",
      "mtg.five-color": "Cinco cores",
      "name": "Nome",
      "number": "N\xFAmero",
      "order-by": "Ordenar por",
      "price": "Pre\xE7o",
      "print": "Impress\xE3o",
      "quantity": "Quantidade",
      "rank": "Classifica\xE7\xE3o",
      "rarity": "Raridade",
      "rarity.common": "Comum",
      "rarity.uncommon": "Incomum",
      "rarity.rare": "Rara",
      "rarity.mythic": "Rara m\xEDtica",
      "rarity.special": "Especial",
      "rarity.bonus": "B\xF4nus",
      "search": "Buscar",
      "set": "Cole\xE7\xE3o",
      "tag": "Tag",
      "tag.none": "Sem tag",
      "tag.add": "Adicionar tag",
      "tags": "Tags",
      "type": "Tipo",
      "type.all-creature": "Todos os tipos de criatura",
      "type.all-land": "Todos os tipos de terreno",
      "type.primary": "Tipo principal",
      "type.sub": "Subtipo",
      "unspecified": "N\xE3o especificado",
      "zone": "Zona",
      "zone.vanguard": "Vanguard",
      "zone.conspiracy": "Conspira\xE7\xE3o",
      "zone.hero": "Her\xF3i",
      "zone.cmdr": "Comandante",
      "zone.cmpn": "Companheiro",
      "zone.main": "Deck",
      "zone.sb": "Sideboard",
      "zone.stickers": "Deck de adesivos",
      "zone.attractions": "Deck de atra\xE7\xF5es",
      "zone.contraptions": "Deck de engenhocas",
      "zone.planar": "Deck planar",
      "zone.schemes": "Deck de tramas",
      "zone.tokens": "Fichas",
      "zone.mb": "Talvez",
      "zone.ab": "Para adquirir"
    };
  }
});

// localisation/ko.ts
var ko;
var init_ko = __esm({
  "localisation/ko.ts"() {
    ko = {
      "artist": "\uC544\uD2F0\uC2A4\uD2B8",
      "artist.none": "\uC77C\uB7EC\uC2A4\uD2B8 \uC5C6\uC74C",
      "by-zone": "\uC601\uC5ED\uBCC4",
      "card-name": "\uCE74\uB4DC \uC774\uB984",
      "collector-number": "\uC218\uC9D1 \uBC88\uD638",
      "color": "\uC0C9",
      "color-identity": "\uC0C9 \uC815\uCCB4\uC131",
      "color.colorless": "\uBB34\uC0C9",
      "color.white": "\uBC31\uC0C9",
      "color.blue": "\uCCAD\uC0C9",
      "color.black": "\uD751\uC0C9",
      "color.red": "\uC801\uC0C9",
      "color.green": "\uB179\uC0C9",
      "condition": "\uC0C1\uD0DC",
      "cond.nm": "\uAC70\uC758 \uC0C8\uAC83",
      "cond.sl": "\uC57D\uAC04 \uC0AC\uC6A9\uAC10",
      "cond.mp": "\uBCF4\uD1B5 \uC0AC\uC6A9\uAC10",
      "cond.hp": "\uB9CE\uC740 \uC0AC\uC6A9\uAC10",
      "delete": "\uC0AD\uC81C",
      "export": "\uB0B4\uBCF4\uB0B4\uAE30",
      "finish": "\uB9C8\uAC10",
      "fin.nf": "\uB17C\uD3EC\uC77C",
      "fin.f": "\uD3EC\uC77C",
      "fin.et": "\uC5D0\uCE6D \uD3EC\uC77C",
      "format": "\uD615\uC2DD",
      "format.standard": "\uC2A4\uD0E0\uB2E4\uB4DC",
      "format.future": "\uD5A5\uD6C4 \uC2A4\uD0E0\uB2E4\uB4DC",
      "format.historic": "\uD788\uC2A4\uD1A0\uB9AD",
      "format.timeless": "\uD0C0\uC784\uB9AC\uC2A4",
      "format.gladiator": "\uAE00\uB798\uB514\uC5D0\uC774\uD130",
      "format.pioneer": "\uD30C\uC774\uC5B4\uB2C8\uC5B4",
      "format.modern": "\uBAA8\uB358",
      "format.legacy": "\uB808\uAC70\uC2DC",
      "format.pauper": "\uD398\uC774\uD37C",
      "format.vintage": "\uBE48\uD2F0\uC9C0",
      "format.penny": "\uD398\uB2C8 \uB4DC\uB808\uB4DC\uD480",
      "format.commander": "\uCEE4\uB9E8\uB354 (EDH)",
      "format.oathbreaker": "\uC624\uC4F0\uBE0C\uB808\uC774\uCEE4",
      "format.standardbrawl": "\uC2A4\uD0E0\uB2E4\uB4DC \uBE0C\uB864",
      "format.brawl": "\uBE0C\uB864",
      "format.competitivebrawl": "\uACBD\uC7C1 \uBE0C\uB864",
      "format.alchemy": "\uC54C\uCF00\uBBF8",
      "format.paupercommander": "\uD398\uC774\uD37C \uCEE4\uB9E8\uB354",
      "format.duel": "\uB4C0\uC5BC \uCEE4\uB9E8\uB354",
      "format.oldschool": "\uC62C\uB4DC \uC2A4\uCFE8 93/94",
      "format.premodern": "\uD504\uB9AC\uBAA8\uB358",
      "format.predh": "PreDH",
      "format.tlr": "\uD0C0\uC774\uB2C8 \uB9AC\uB354\uC2A4: \uB9AC\uBCF8",
      "game": "\uD50C\uB7AB\uD3FC",
      "game.paper": "\uC2E4\uBB3C",
      "game.mtgo": "\uB9E4\uC9C1 \uC628\uB77C\uC778",
      "game.arena": "\uC544\uB808\uB098",
      "group-by": "\uADF8\uB8F9 \uAE30\uC900",
      "import": "\uAC00\uC838\uC624\uAE30",
      "keyword": "\uD0A4\uC6CC\uB4DC",
      "keyword.none": "\uD0A4\uC6CC\uB4DC \uC5C6\uC74C",
      "land": "\uB300\uC9C0",
      "language": "\uC5B8\uC5B4",
      "lang.en": "\uC601\uC5B4",
      "lang.es": "\uC2A4\uD398\uC778\uC5B4",
      "lang.fr": "\uD504\uB791\uC2A4\uC5B4",
      "lang.de": "\uB3C5\uC77C\uC5B4",
      "lang.it": "\uC774\uD0C8\uB9AC\uC544\uC5B4",
      "lang.pt": "\uD3EC\uB974\uD22C\uAC08\uC5B4",
      "lang.ko": "\uD55C\uAD6D\uC5B4",
      "lang.ja": "\uC77C\uBCF8\uC5B4",
      "lang.ru": "\uB7EC\uC2DC\uC544\uC5B4",
      "lang.zhs": "\uC911\uAD6D\uC5B4 \uAC04\uCCB4",
      "lang.zht": "\uC911\uAD6D\uC5B4 \uBC88\uCCB4",
      "lang.he": "\uD788\uBE0C\uB9AC\uC5B4",
      "lang.la": "\uB77C\uD2F4\uC5B4",
      "lang.grc": "\uACE0\uB300 \uADF8\uB9AC\uC2A4\uC5B4",
      "lang.ar": "\uC544\uB78D\uC5B4",
      "lang.sa": "\uC0B0\uC2A4\uD06C\uB9AC\uD2B8\uC5B4",
      "lang.ph": "\uD53C\uB809\uC2DC\uC544\uC5B4",
      "lang.qya": "\uD018\uB0D0",
      "lang.dw": "\uB4DC\uC6CC\uD504\uC5B4",
      "lang.tlh": "\uD074\uB9C1\uC628\uC5B4",
      "mana-value": "\uB9C8\uB098 \uAC12",
      "mana-value.none": "\uB9C8\uB098 \uBE44\uC6A9 \uC5C6\uC74C",
      "mtg.ravnica-guild": "\uB77C\uBE0C\uB2C8\uCE74 \uAE38\uB4DC",
      "mtg.azorius": "\uC544\uC870\uB9AC\uC6B0\uC2A4",
      "mtg.dimir": "\uB514\uBBF8\uB974",
      "mtg.rakdos": "\uB77D\uB3C4\uC2A4",
      "mtg.gruul": "\uADF8\uB8F0",
      "mtg.selesnya": "\uC140\uB808\uC2A4\uB0D0",
      "mtg.orzhov": "\uC624\uB974\uC870\uBE0C",
      "mtg.izzet": "\uC774\uC82F",
      "mtg.golgari": "\uACE8\uAC00\uB9AC",
      "mtg.boros": "\uBCF4\uB85C\uC2A4",
      "mtg.simic": "\uC2DC\uBBF9",
      "mtg.strixhaven-college": "\uC2A4\uD2B8\uB9AD\uC2A4\uD5E4\uC774\uBE10 \uB300\uD559",
      "mtg.silverquill": "\uC2E4\uBC84\uD03C",
      "mtg.prismari": "\uD504\uB9AC\uC988\uB9C8\uB9AC",
      "mtg.witherbloom": "\uC704\uB354\uBE14\uB8F8",
      "mtg.lorehold": "\uB85C\uC5B4\uD640\uB4DC",
      "mtg.quandrix": "\uCF74\uB4DC\uB9AD\uC2A4",
      "mtg.hexhaven-college": "\uD5E5\uC2A4\uD5E4\uC774\uBE10 \uD559\uAD50",
      "mtg.fatehold": "\uD398\uC774\uD2B8\uD640\uB4DC",
      "mtg.theorix": "\uD14C\uC624\uB9AD\uC2A4",
      "mtg.stingerquill": "\uC2A4\uD305\uC5B4\uD03C",
      "mtg.konstrari": "\uCF58\uC2A4\uD2B8\uB77C\uB9AC",
      "mtg.vigorbloom": "\uBE44\uAC70\uBE14\uB8F8",
      "mtg.alara-shard": "\uC54C\uB77C\uB77C \uC870\uAC01",
      "mtg.esper": "\uC5D0\uC2A4\uD37C",
      "mtg.grixis": "\uADF8\uB9AD\uC2DC\uC2A4",
      "mtg.jund": "\uC900\uB4DC",
      "mtg.naya": "\uB098\uC57C",
      "mtg.bant": "\uBC18\uD2B8",
      "mtg.new-capenna-family": "\uB274\uCE74\uD39C\uB098 \uAC00\uBB38",
      "mtg.obscura": "\uC635\uC2A4\uD050\uB77C",
      "mtg.maestros": "\uB9C8\uC5D0\uC2A4\uD2B8\uB85C\uC2A4",
      "mtg.riveteers": "\uB9AC\uBCA0\uD2F0\uC5B4\uC988",
      "mtg.cabaretti": "\uCE74\uBC14\uB808\uD2F0",
      "mtg.brokers": "\uBE0C\uB85C\uCEE4\uC988",
      "mtg.tarkir-clan": "\uD0C0\uB974\uD0A4\uB974 \uC528\uC871",
      "mtg.abzan": "\uC544\uBE0C\uC794",
      "mtg.jeskai": "\uC81C\uC2A4\uCE74\uC774",
      "mtg.sultai": "\uC220\uD0C0\uC774",
      "mtg.mardu": "\uB9C8\uB974\uB450",
      "mtg.temur": "\uD14C\uBB34\uB974",
      "mtg.apocalypse-wedge": "\uC544\uD3EC\uCE7C\uB9BD\uC2A4 \uC6E8\uC9C0",
      "mtg.necra": "\uB124\uD06C\uB77C",
      "mtg.raka": "\uB77C\uCE74",
      "mtg.ana": "\uC544\uB098",
      "mtg.dega": "\uB370\uAC00",
      "mtg.ceta": "\uC138\uD0C0",
      "mtg.artifice": "\uAE30\uAD50",
      "mtg.aggression": "\uACF5\uACA9\uC131",
      "mtg.chaos": "\uD63C\uB3C8",
      "mtg.altruism": "\uC774\uD0C0\uC2EC",
      "mtg.growth": "\uC131\uC7A5",
      "mtg.nephilim": "\uB124\uD544\uB9BC",
      "mtg.yore-tiller": "Yore-Tiller",
      "mtg.glint-eye": "Glint-Eye",
      "mtg.dune-brood": "Dune-Brood",
      "mtg.ink-treader": "Ink-Treader",
      "mtg.witch-maw": "Witch-Maw",
      "mtg.five-color": "5\uC0C9",
      "name": "\uC774\uB984",
      "number": "\uBC88\uD638",
      "order-by": "\uC815\uB82C \uAE30\uC900",
      "price": "\uAC00\uACA9",
      "print": "\uC778\uC1C4\uBCF8",
      "quantity": "\uC218\uB7C9",
      "rank": "\uC21C\uC704",
      "rarity": "\uD76C\uADC0\uB3C4",
      "rarity.common": "\uCEE4\uBA3C",
      "rarity.uncommon": "\uC5B8\uCEE4\uBA3C",
      "rarity.rare": "\uB808\uC5B4",
      "rarity.mythic": "\uBBF8\uC2DD \uB808\uC5B4",
      "rarity.special": "\uC2A4\uD398\uC15C",
      "rarity.bonus": "\uBCF4\uB108\uC2A4",
      "search": "\uAC80\uC0C9",
      "set": "\uC138\uD2B8",
      "tag": "\uD0DC\uADF8",
      "tag.none": "\uD0DC\uADF8 \uC5C6\uC74C",
      "tag.add": "\uD0DC\uADF8 \uCD94\uAC00",
      "tags": "\uD0DC\uADF8",
      "type": "\uC720\uD615",
      "type.all-creature": "\uBAA8\uB4E0 \uC0DD\uBB3C \uC720\uD615",
      "type.all-land": "\uBAA8\uB4E0 \uB300\uC9C0 \uC720\uD615",
      "type.primary": "\uC8FC \uC720\uD615",
      "type.sub": "\uD558\uC704 \uC720\uD615",
      "unspecified": "\uBBF8\uC9C0\uC815",
      "zone": "\uC601\uC5ED",
      "zone.vanguard": "\uBC45\uAC00\uB4DC",
      "zone.conspiracy": "\uC74C\uBAA8",
      "zone.hero": "\uC601\uC6C5",
      "zone.cmdr": "\uCEE4\uB9E8\uB354",
      "zone.cmpn": "\uB2E8\uC9DD",
      "zone.main": "\uB371",
      "zone.sb": "\uC0AC\uC774\uB4DC\uBCF4\uB4DC",
      "zone.stickers": "\uC2A4\uD2F0\uCEE4 \uB371",
      "zone.attractions": "\uC5B4\uD2B8\uB799\uC158 \uB371",
      "zone.contraptions": "\uCF58\uD2B8\uB7A9\uC158 \uB371",
      "zone.planar": "\uCC28\uC6D0 \uB371",
      "zone.schemes": "\uACC4\uB7B5 \uB371",
      "zone.tokens": "\uD1A0\uD070",
      "zone.mb": "\uBCF4\uB958",
      "zone.ab": "\uAD6C\uB9E4 \uC608\uC815"
    };
  }
});

// localisation/ja.ts
var ja;
var init_ja = __esm({
  "localisation/ja.ts"() {
    ja = {};
  }
});

// localisation/zht.ts
var zht;
var init_zht = __esm({
  "localisation/zht.ts"() {
    zht = {};
  }
});

// localisation/zhs.ts
var zhs;
var init_zhs = __esm({
  "localisation/zhs.ts"() {
    zhs = {};
  }
});

// localisation/ru.ts
var ru;
var init_ru = __esm({
  "localisation/ru.ts"() {
    ru = {};
  }
});

// localisation/he.ts
var he;
var init_he = __esm({
  "localisation/he.ts"() {
    he = {};
  }
});

// localisation/la.ts
var la;
var init_la = __esm({
  "localisation/la.ts"() {
    la = {};
  }
});

// localisation/grc.ts
var grc;
var init_grc = __esm({
  "localisation/grc.ts"() {
    grc = {};
  }
});

// localisation/ar.ts
var ar;
var init_ar = __esm({
  "localisation/ar.ts"() {
    ar = {};
  }
});

// localisation/sa.ts
var sa;
var init_sa = __esm({
  "localisation/sa.ts"() {
    sa = {};
  }
});

// localisation/ph.ts
var ph;
var init_ph = __esm({
  "localisation/ph.ts"() {
    ph = {};
  }
});

// localisation/qya.ts
var qya;
var init_qya = __esm({
  "localisation/qya.ts"() {
    qya = {};
  }
});

// localisation/dw.ts
var dw;
var init_dw = __esm({
  "localisation/dw.ts"() {
    dw = {};
  }
});

// localisation/tlh.ts
var tlh;
var init_tlh = __esm({
  "localisation/tlh.ts"() {
    tlh = {};
  }
});

// localisation/localisation.ts
function localisation(language = CURRENT_LANGUAGE) {
  return {
    en,
    es,
    fr,
    de,
    it,
    pt,
    ko,
    ja,
    ru,
    zhs,
    zht,
    he,
    la,
    grc,
    ar,
    sa,
    ph,
    qya,
    dw,
    tlh
  }[language.code()];
}
function localise(key, language = CURRENT_LANGUAGE) {
  if (!key) return null;
  return localisation(language)?.[key] ?? localisation(Language.DEFAULT)[key];
}
function data_l10n_value(key) {
  if (!key) return {};
  const value = localise(key);
  return {
    value,
    data_l10n_value: key,
    lang: Language.detect_font(value)?.code()
  };
}
function change_language(language) {
  CURRENT_LANGUAGE = language;
  [
    ["l10n", "innerText", "lang"],
    ["l10n-value", "value", "lang"],
    ["l10n-placeholder", "placeholder", "placeholder-lang"]
  ].forEach(([data_key, attribute, font_attribute]) => {
    const data_set_key = data_key.replaceAll(/-./g, (s) => s[1].toUpperCase());
    document.querySelectorAll(`[data-${data_key}]`).forEach((element) => {
      const key = element.dataset[data_set_key];
      const text = localise(key, language);
      element[attribute] = text;
      const font_lang = Language.detect_font(text);
      if (font_lang) {
        element.setAttribute(font_attribute, font_lang.code());
      } else {
        element.removeAttribute(font_attribute);
      }
    });
  });
}
var CURRENT_LANGUAGE;
var init_localisation = __esm({
  "localisation/localisation.ts"() {
    init_language();
    init_en();
    init_es();
    init_fr();
    init_de();
    init_it();
    init_pt();
    init_ko();
    init_ja();
    init_zht();
    init_zhs();
    init_ru();
    init_he();
    init_la();
    init_grc();
    init_ar();
    init_sa();
    init_ph();
    init_qya();
    init_dw();
    init_tlh();
    CURRENT_LANGUAGE = Language.DEFAULT;
    change_language(Language.DEFAULT);
  }
});

// ui/dropdown.ts
var Dropdown;
var init_dropdown = __esm({
  "ui/dropdown.ts"() {
    init_xml();
    init_language();
    init_localisation();
    init_value();
    Dropdown = class {
      constructor(attributes, options) {
        this.options = options;
        this.on_focus = attributes.onoptionfocus;
        this.on_select = attributes.onoptionselect ?? this.on_focus;
        delete attributes.onoptionfocus;
        delete attributes.onoptionselect;
        this.initial_value = attributes.value ?? "";
        this.initial_l10n = attributes.data_l10n ?? null;
        options.forEach((option) => {
          option.label ??= localise(option.l10n);
          option.label ??= `${option.value}`;
          option.input_value ??= localise(option.l10n_iv);
          if (is_nullish(option.input_value)) {
            option.input_value = option.label;
            option.l10n_iv = option.l10n;
          }
          if (option.input_value === this.initial_value) {
            this.selected = option;
          }
        });
        console.log(options);
        this.input = HTML.input({
          ...attributes,
          ...this.event_listeners()
        });
        this.dropdown = HTML.div({
          id: `${this.input.id}-dropdown`,
          class: "dropdown",
          onpointerdown: () => this.clicking = true
        }, options.map((option, i) => option.element = HTML.div({
          id: `${this.input.id}-dropdown-option-${i}`,
          class: [
            "option",
            option.discouraged && "discouraged",
            option.disabled && "disabled",
            option.input_value === this.input.value && "selected"
          ],
          onclick: !option.disabled && (() => this.select(option, true))
        }, option.label.split(" // ").flatMap((part, i2, a) => [
          i2 > 0 && " // ",
          HTML.span(
            {
              lang: Language.detect_font(part)?.code(),
              data_l10n: a.length === 1 && option.l10n
            },
            part
          )
        ]))));
        if (!this.dropdown.isConnected) {
          this.input.parentElement.append(this.dropdown);
        }
        document.addEventListener("onpointerup", () => this.clicking = false);
      }
      options;
      input;
      dropdown;
      on_focus;
      on_select;
      selected = null;
      initial_value = "";
      initial_l10n = null;
      clicking = false;
      event_listeners() {
        return {
          onfocus: (target) => this.open(target),
          onclick: (target) => this.open(target),
          onblur: () => {
            if (!this.clicking) this.close();
          },
          onkeydown: (target, event) => {
            let index = this.options.indexOf(this.selected);
            switch (event.key) {
              case "Enter":
                if (this.selected) {
                  this.select(this.selected, true);
                }
                this.initial_value = this.input.value;
                this.initial_l10n = null;
                target.blur();
                return;
              case "Escape":
                target.blur();
                return;
              case "ArrowUp":
                index = index < 0 ? this.options.length - 1 : (index + this.options.length - 1) % this.options.length;
                this.select(this.options[index]);
                this.open(target, false);
                event.preventDefault();
                return;
              case "ArrowDown":
                index = index < 0 ? 0 : (index + 1) % this.options.length;
                this.select(this.options[index]);
                this.open(target, false);
                event.preventDefault();
                return;
            }
          },
          oninput: (target) => this.open(target)
        };
      }
      select(option, submit = false) {
        this.selected = option;
        this.input.value = option.input_value;
        this.options.forEach((o) => o.element.classList.toggle("selected", o === option));
        if (submit) {
          this.initial_value = option.input_value;
          this.initial_l10n = option.l10n_iv;
          this.on_select?.(option, this.input);
        } else {
          this.on_focus?.(option, this.input);
        }
      }
      open(target, initial = true) {
        if (initial) {
          this.selected = null;
          this.initial_value = this.input.value;
          this.initial_l10n = this.input.dataset.l10nValue;
        }
        this.options.forEach((option) => {
          const selected = option.input_value === this.input.value;
          option.element.classList.toggle("selected", selected);
          if (initial && selected) {
            this.selected = option;
          }
        });
        if (this.options.filter(({ input_value }) => input_value !== this.initial_value).length < 1 || this.dropdown.classList.contains("opening") || this.dropdown.classList.contains("open")) return;
        const parent = target.offsetParent;
        const alignment = target.dataset.alignment;
        if (alignment?.startsWith("top-")) {
          this.dropdown.style.bottom = `${parent.offsetHeight - target.offsetTop - 2}px`;
        } else {
          this.dropdown.style.top = `${target.offsetTop + target.offsetHeight - 2}px`;
        }
        if (alignment?.endsWith("left")) {
          this.dropdown.style.right = `${parent.offsetWidth - target.offsetLeft - target.offsetWidth}px`;
        } else {
          this.dropdown.style.left = `${target.offsetLeft}px`;
        }
        this.dropdown.classList.add("open");
      }
      close() {
        this.input.value = this.initial_value;
        if (this.initial_l10n) {
          this.input.dataset.l10nValue = this.initial_l10n;
        } else {
          delete this.input.dataset.l10nValue;
        }
        this.dropdown.classList.remove("open");
      }
    };
  }
});

// history/card-edit-name.ts
var CardEditName, RevertCardName;
var init_card_edit_name = __esm({
  "history/card-edit-name.ts"() {
    init_action();
    init_language();
    init_deck();
    CardEditName = class extends Action {
      constructor(card, name, face_id = card.display_face_id, name_key = card.display_name_key) {
        super();
        this.card = card;
        this.name = name;
        this.face_id = face_id;
        this.name_key = name_key;
      }
      card;
      name;
      face_id;
      name_key;
      old_values;
      reset_card;
      message() {
        const { name, face_id, name_key } = this;
        return `Set card name to ${name} (${face_id}:${name_key})`;
      }
      execute() {
        const { card, name, face_id, name_key } = this;
        this.reset_card = !card.name_face_map()[name];
        this.old_values = {
          name: card.name,
          set: card.set,
          collector_number: card.collector_number,
          language: card.language,
          display_face_id: card.display_face_id,
          display_name_key: card.display_name_key
        };
        card.name = name;
        card.display_face_id = face_id;
        card.display_name_key = name_key;
        if (this.reset_card) {
          card.set = null;
          card.collector_number = null;
          card.language = Language.DEFAULT;
          card.display_face_id = null;
          card.display_name_key = "flavor_name";
          card.reload(Deck.CURRENT.game);
        }
        card.render_hooks();
      }
      reverse() {
        return new RevertCardName(
          this.card,
          this.old_values,
          this.reset_card,
          this.name,
          this.face_id,
          this.name_key
        );
      }
      is_noop() {
        return this.name === this.card.name && this.face_id === this.card.display_face_id && this.name_key === this.card.display_name_key;
      }
    };
    RevertCardName = class extends Action {
      constructor(card, values, was_reset, old_name, old_face_id, old_name_key) {
        super();
        this.card = card;
        this.values = values;
        this.was_reset = was_reset;
        this.old_name = old_name;
        this.old_face_id = old_face_id;
        this.old_name_key = old_name_key;
      }
      card;
      values;
      was_reset;
      old_name;
      old_face_id;
      old_name_key;
      message() {
        return `Revert card name`;
      }
      execute() {
        const { card, values, was_reset } = this;
        Object.assign(card, values);
        if (was_reset) card.reload(Deck.CURRENT.game);
        card.render_hooks();
      }
      reverse() {
        return new CardEditName(
          this.card,
          this.old_name,
          this.old_face_id,
          this.old_name_key
        );
      }
    };
  }
});

// history/card-edit-tags.ts
var CardEditTags;
var init_card_edit_tags = __esm({
  "history/card-edit-tags.ts"() {
    init_action();
    init_tag();
    CardEditTags = class _CardEditTags extends Action {
      constructor(card, tag_map) {
        super();
        this.card = card;
        this.tag_map = tag_map;
      }
      card;
      tag_map;
      message() {
        return `Edit card tags: ${Object.entries(this.tag_map).map(([tag, include]) => (include ? "+" : "-") + tag).join(", ")}`;
      }
      execute() {
        const { card, tag_map } = this;
        Object.entries(tag_map).forEach(([tag_name, include]) => {
          if (!tag_name) return;
          const tag = Tag.match_or_new(tag_name);
          if (include) {
            card.tags.add(tag);
          } else {
            card.tags.delete(tag);
          }
        });
        card.render_hooks();
      }
      reverse() {
        return new _CardEditTags(
          this.card,
          Object.fromEntries(Object.entries(this.tag_map).map(([tag_name, include]) => [tag_name, !include]))
        );
      }
      is_noop() {
        const { card, tag_map } = this;
        return Object.entries(tag_map).every(([tag_name, include]) => {
          const tag = Tag.match(tag_name);
          return tag_name && include === card.tags.has(tag);
        });
      }
    };
  }
});

// ui/deck/card-panel.ts
var CardPanel;
var init_card_panel = __esm({
  "ui/deck/card-panel.ts"() {
    init_xml();
    init_language();
    init_value();
    init_api();
    init_zone();
    init_finish();
    init_condition();
    init_card_view();
    init_deck_panel();
    init_panel();
    init_search();
    init_deck_view();
    init_dropdown();
    init_card_edit_name();
    init_deck_delete_card();
    init_card_edit_fields();
    init_intersection();
    init_name_term();
    init_set_term();
    init_tag();
    init_card_edit_tags();
    init_localisation();
    CardPanel = class _CardPanel extends Panel {
      static id = "card-panel";
      static SELECTED = null;
      static {
        document.addEventListener("keydown", (event) => {
          if (event.target instanceof HTMLInputElement || event.target.contentEditable === "true") {
            return;
          }
          if ([
            "Backspace",
            "Delete"
          ].includes(event.key)) {
            if (this.SELECTED) {
              DeckDeleteCard.do(this.SELECTED);
            }
          }
        });
      }
      static open(card) {
        DeckView.remove_card_class(this.SELECTED, "select");
        DeckView.add_card_class(card, "select");
        this.SELECTED = card;
        if (window.innerWidth < 848) {
          DeckPanel.close();
        }
        super.open();
        _CardPanel.element().scrollTo({ top: 0, behavior: "smooth" });
        HTML.div(
          { id: "card-panel-card-container" },
          CardView.render(card, `card-panel-card`, { location: "panel" })
        );
        const onkeydown = (input, { key }) => {
          if (key === "Enter") {
            input.blur();
          }
        };
        HTML.input({
          id: "quantity-input",
          value: card.quantity,
          onchange: (input) => {
            let quantity = Number.parseInt(input.value);
            if (is_nullish(quantity)) quantity = 1;
            CardEditFields.do(card, { quantity });
            input.value = `${quantity}`;
          },
          onkeydown
        });
        HTML.button({
          id: "quantity-decrement",
          disabled: card.quantity <= 0,
          onclick: () => CardEditFields.do(card, { quantity: card.quantity - 1 })
        });
        HTML.button({
          id: "quantity-increment",
          disabled: card.quantity >= 99,
          onclick: () => CardEditFields.do(card, { quantity: card.quantity + 1 })
        });
        new Dropdown(
          {
            id: "name-input",
            value: card.name || "",
            onchange: (input) => CardEditName.do(card, input.value || null),
            onoptionfocus: ({ label, value }) => CardEditName.do(card, label, value.face_id, value.name_key),
            lang: Language.detect_font(card.name)?.code()
          },
          Object.entries(card.name_face_map()).map(([name, face]) => ({
            label: name,
            value: face
          }))
        );
        HTML.input({
          id: "set-input",
          class: card.invalid_set() && "error",
          value: card.set?.toUpperCase() || "",
          onchange: (input) => {
            const set = API.SETS.normalise(input.value);
            CardEditFields.do(card, { set: set || null });
            input.value = set.toUpperCase();
          },
          onkeydown
        });
        HTML.input({
          id: "collector-number-input",
          class: card.invalid_collector_number() && "error",
          value: card.collector_number ?? "",
          onchange: (input) => CardEditFields.do(card, { collector_number: input.value || null }),
          onkeydown
        });
        HTML.button({
          id: "print-search",
          disabled: !card.name,
          onclick: () => {
            if (!card.name) return;
            const name = card.card_name("name").replace(/^(.+) \/\/ \1$/, "$1");
            let query = card.card ? `!"${name}"` : name;
            query += " unique:prints";
            if (!card.language.ignore_for_search) query += ` lang:${card.language}`;
            card.display_face().oracle_ids().forEach((id) => {
              query += ` oracleid:${id}`;
            });
            Search.run(query);
          }
        });
        HTML.button({
          id: "print-clear",
          disabled: !card.set,
          onclick: () => CardEditFields.do(card, { set: null, collector_number: null })
        });
        new Dropdown(
          {
            id: "language-input",
            class: card.invalid_language() && "error",
            ...data_l10n_value(card.language.l10n_key()),
            readonly: true,
            onoptionselect: ({ value }) => CardEditFields.do(card, { language: value })
          },
          Language.all().map((language) => ({
            l10n: language.l10n_key(),
            value: language
          }))
        );
        this.language_search(card).then((languages) => {
          if (languages && card === this.SELECTED) {
            Language.all().forEach((language, i) => {
              if (!languages[language.code()]) {
                HTML.div({ id: `language-input-dropdown-option-${i}` }).classList.add("discouraged");
              }
            });
          }
        });
        new Dropdown(
          {
            id: "finish-input",
            ...data_l10n_value(card.finish.l10n_key()),
            readonly: true,
            onoptionfocus: ({ value }) => CardEditFields.do(card, { finish: value })
          },
          Finish.all().map((finish) => ({
            l10n: finish.l10n_key(),
            value: finish,
            discouraged: card.card && !card.card.finishes.includes(finish.sf_finish())
          }))
        );
        new Dropdown(
          {
            id: "condition-input",
            value: "",
            ...data_l10n_value(card.condition?.l10n_key()),
            readonly: true,
            onoptionfocus: ({ value }) => CardEditFields.do(card, { condition: value })
          },
          [
            {
              l10n: "unspecified",
              value: null,
              input_value: "",
              discouraged: true
            },
            ...Condition.all().map((condition) => ({
              l10n: condition.l10n_key(),
              value: condition
            }))
          ]
        );
        new Dropdown(
          {
            id: "zone-input",
            class: !card.zone.can_include(card) && "error",
            ...data_l10n_value(card.zone.l10n_key()),
            readonly: true,
            onoptionfocus: ({ value }) => CardEditFields.do(card, { zone: value })
          },
          Zone.all().filter((zone) => zone.can_include(card)).map((zone) => ({
            l10n: zone.l10n_key(),
            value: zone
          }))
        );
        new Dropdown(
          {
            id: "tag-input",
            onchange: (input) => {
              CardEditTags.do(card, { [input.value]: true });
              input.value = "";
            },
            onoptionselect: ({ value }, input) => {
              CardEditTags.do(card, { [value.name]: true });
              input.value = "";
            }
          },
          Tag.all().filter((tag) => !card.tags.has(tag)).map((tag) => ({
            label: tag.name,
            value: tag
          }))
        );
        HTML.div(
          { id: "card-tags" },
          [...card.tags].map((tag) => HTML.div(
            {
              id: `card-tag:${tag.name}`,
              class: ["tag", "fade-in"],
              style: {
                "--tag-color": tag.hex,
                "--tag-color-bg": tag.hex + "4d"
              },
              onclick: () => CardEditTags.do(card, { [tag.name]: false }),
              ...fade_out_class("fade-out", 200)
            },
            tag.name
          ))
        );
        HTML.button({
          id: "delete-card",
          onclick: () => DeckDeleteCard.do(card)
        });
      }
      static close() {
        DeckView.remove_card_class(this.SELECTED, "select");
        this.SELECTED = null;
        super.close();
      }
      static async language_search(card) {
        if (!card.name) return null;
        let query = "";
        if (card.name && !card.collector_number) {
          const name = card.card_name("name").replace(/^(.+) \/\/ \1$/, "$1");
          query += card.card ? `!"${name}"` : name;
        }
        if (card.set) {
          query += ` s:${card.set}`;
          if (card.collector_number) {
            query += ` cn:"${card.collector_number}"`;
          }
        }
        query += ` lang:any`;
        query += " unique:prints";
        const card_list = await API.card_search(query);
        if (!card_list) return null;
        const languages = {};
        card_list.data.forEach((card2) => languages[card2.lang] = true);
        return languages;
      }
      static language_query(card) {
        const query = new Intersection();
        if (card.name && !card.collector_number) {
          const name = card.card_name("name");
          if (card.card) {
            query.terms.push(new NameTerm(
              name.replace(/^(.+) \/\/ \1$/, "$1"),
              void 0,
              void 0,
              void 0,
              true
            ));
          } else {
            name.split(/\s+/g).forEach((word) => {
              query.terms.push(new NameTerm(word));
            });
          }
        }
        if (card.set) {
          query.terms.push(new SetTerm(card.set));
        }
        return query.to_string();
      }
    };
  }
});

// deck-card.ts
var DeckCard;
var init_deck_card = __esm({
  "deck-card.ts"() {
    init_api();
    init_text();
    init_cache();
    init_rule_break();
    init_language();
    init_zone();
    init_condition();
    init_finish();
    init_tag();
    init_face();
    init_deck_view();
    init_card_panel();
    DeckCard = class _DeckCard extends Face {
      static CACHE = new Cache();
      static BASIC_LAND_REGEXP = /^(snow(.?cover(ed)?).?)?(plains?|island|swamp|mountain|forest|wastes?)$/i;
      static LINE_REGEXP = null;
      static BRACKET_WORDS = /* @__PURE__ */ new Set([
        "Used",
        "Plane",
        "Rank",
        "Summer",
        "Theme"
      ]);
      id;
      raw;
      raw_name = null;
      name = null;
      set = null;
      collector_number = null;
      language = Language.DEFAULT;
      quantity = 1;
      finish = Finish.DEFAULT;
      condition = null;
      zone = Zone.DEFAULT;
      tags = /* @__PURE__ */ new Set();
      display_face_id = null;
      display_name_key = "flavor_name";
      constructor(card = {}) {
        super(card.card);
        Object.assign(this, card);
        this.raw_name ??= this.name;
      }
      static regenerate_line_regexp() {
        this.LINE_REGEXP = new RegExp([
          "^",
          "((?<quantity>\\d{1,3})[x*\xD7]?\\s)?",
          `(?<name>[^([^#*]+?(\\s*\\((d{4}|[^)]*[ '][^)]*|${[...this.BRACKET_WORDS].join("|")})\\))?)?`,
          "(?<set_num>\\([0-9A-Z]{3,5}\\)(\\s*[^)[(#*:\\s]+)?|\\([0-9A-Z]{3,5}:[^)[(#*:\\s]+\\))?",
          "(?<extra>([#*^[]).*)?",
          "$"
        ].join("\\s*"), "i");
      }
      static async patch() {
        const bracket_cards = (await API.card_search("name:/\\([0-9A-Z]{3,5}(:.+)?\\)$/"))?.data;
        bracket_cards.forEach((card) => {
          const matches = card.name.matchAll(/\((?<word>[0-9A-Z]{3,5}(:.+)?)\)/gi);
          for (const match of matches) {
            const word = match.groups.word;
            if (word.match(/[A-Z]/i)) {
              this.BRACKET_WORDS.add(word);
            }
          }
        });
        this.regenerate_line_regexp();
        const number_cards = (await API.card_search("name:/^\\d{1,3}\\s/"))?.data;
        if (number_cards?.length > 0) {
          console.error(`cards starting with numbers < 1000: `, number_cards.map((card) => card.name));
        }
      }
      static empty() {
        return new _DeckCard();
      }
      static parse(input, deck, default_zone = Zone.DEFAULT, exclude_zones = []) {
        const match = this.LINE_REGEXP.exec(input);
        if (!match) return null;
        const {
          quantity = "1",
          name = null,
          set_num = null,
          extra
        } = match.groups;
        let set = null;
        let collector_number = null;
        if (set_num) {
          const match2 = /\((?<set>[0-9A-Z]{3,5})\)(\s*(?<collector_number>[^)[(#*:\s]+))?/i.exec(set_num) ?? /\((?<set>[0-9A-Z]{3,5}):(?<collector_number>[^)[(#*:\s]+)\)/i.exec(set_num);
          ({
            set = null,
            collector_number = null
          } = match2?.groups ?? {});
        }
        const card = new _DeckCard({
          raw: input,
          quantity: Number.parseInt(quantity),
          name,
          raw_name: name,
          set: API.SETS.normalise(set),
          collector_number,
          language: Language.detect(name),
          zone: default_zone
        });
        if (!card.name && !(card.set && card.collector_number)) return null;
        if (extra) {
          let extra_left = extra;
          while (extra_left) {
            const match2 = extra_left.match(/^(\*(?<tag>[^*]+)\*)\s*/i) ?? extra_left.match(/^\[(?<tag>[^\]]+)]\s*/i) ?? extra_left.match(/^(\^(?<tag>[^^]+)\^)\s*/i) ?? extra_left.match(/^#(?<tag>[^#]+)#?\s*/i);
            if (!match2) break;
            extra_left = extra_left.slice(match2[0].length);
            const { tag } = match2.groups;
            const language = Language.match(tag);
            if (language) {
              card.language = language;
              continue;
            }
            const condition = Condition.match(tag);
            if (condition) {
              card.condition = condition;
              continue;
            }
            const finish = Finish.match(tag);
            if (finish) {
              card.finish = finish;
              continue;
            }
            const zone = Zone.match(tag);
            if (zone && !exclude_zones.includes(zone)) {
              card.zone = zone;
              continue;
            }
            const hex_match = tag.match(/^(?<tag>.+)[,;:](?<hex>#[0-9a-f]{6})$/i);
            if (hex_match) {
              card.tags.add(Tag.match_or_new(hex_match.groups.tag, hex_match.groups.hex));
            } else {
              card.tags.add(Tag.match_or_new(tag));
            }
          }
        }
        deck?.push(card);
        return card;
      }
      static from_card(card) {
        const deck_card = new _DeckCard({
          card,
          set: API.SETS.normalise(card.set),
          collector_number: card.collector_number,
          language: Language.match(card.lang) ?? Language.DEFAULT,
          finish: Finish.first_for_card(card) ?? Finish.DEFAULT
        }).hydrate();
        deck_card.zone = Zone.default_for(deck_card);
        return deck_card.cache();
      }
      static from_json(json, id) {
        return new _DeckCard({
          id,
          quantity: json.qty ?? 1,
          name: json.name || null,
          set: json.set || null,
          collector_number: json.cn || null,
          language: Language.match(json.lang) ?? Language.DEFAULT,
          finish: Finish.match(json.fin) ?? Finish.DEFAULT,
          condition: Condition.match(json.cond) ?? null,
          zone: Zone.match(json.zone) ?? Zone.DEFAULT,
          tags: new Set(json.tags.map((tag) => Tag.match_or_new(tag)))
        });
      }
      cache_keys(game) {
        const keys = /* @__PURE__ */ new Set();
        if (this.card) {
          const { set, collector_number, lang } = this.card;
          keys.add(`(${set}:${collector_number}:${lang})`);
          const names = Object.keys(this.name_face_map());
          if (!(this.set && this.collector_number)) names.push(this.raw_name);
          names.map((name) => normalise(name)).forEach((name) => {
            if (name) ["", ...this.card.games].forEach((game2) => {
              ["", set].forEach((set2) => {
                keys.add(`${name} (${game2}:${set2}:${lang})`);
              });
            });
          });
        } else {
          if (this.set && this.collector_number) {
            keys.add(`(${this.set}:${this.collector_number}:${this.language})`);
          } else if (this.name) {
            const name = normalise(this.raw_name);
            if (name) {
              keys.add(`${name} (${game ?? ""}:${this.set ?? ""}:${this.language})`);
            }
          }
        }
        return [...keys];
      }
      can_bulk_load() {
        return [
          !this.card,
          this.identifier(),
          !/^y\d\d$/i.test(this.set)
        ].every(Boolean);
      }
      identifier() {
        const { set, collector_number } = this;
        if (set && collector_number) {
          return { set, collector_number };
        }
        if (this.name) {
          const name = this.name.split(/\s+\/+\s+/g)[0];
          return set ? { name, set } : { name };
        }
        return null;
      }
      load_from_cache(game) {
        if (!this.card) {
          this.card = _DeckCard.CACHE.get_any(this.cache_keys(game));
          this.hydrate();
        }
      }
      async load(game, keep_display = false) {
        this.load_from_cache(game);
        const { name, set, collector_number, language } = this;
        let card = this.card;
        const is_alchemy_set = /^y\d\d$/i.test(set);
        if (set && collector_number && !is_alchemy_set) {
          if (!language.is_default()) {
            card ??= await API.card(set, collector_number, language.code());
          }
          card ??= await API.card(set, collector_number);
        }
        if (name) {
          if (!/[A-Z]/i.test(name)) {
            let query = `name:'${name}' include:extras`;
            if (!language.is_default()) query += ` lang:${language}`;
            card ??= await API.first_card(query);
          }
          if (is_alchemy_set) {
            card ??= await API.first_card(`name:'${name}' settype:alchemy`);
          } else if (set && !collector_number) {
            card ??= await API.card_named(name, set);
          }
          card ??= await API.card_named(name);
          if (card && card.lang !== language.code() && !language.is_default()) {
            let query = new Face(card).oracle_ids().map((id) => `oracle_id:${id}`).join(" ");
            query += ` lang:${language}`;
            if (set && !is_alchemy_set) query += ` set:${set}`;
            card = await API.first_card(query) ?? card;
          }
          if (card && game && !card.games.includes(game.code())) {
            let query = `oracle_id:${card.oracle_id} game:${game}`;
            if (set) query += ` set:${set}`;
            if (!language.is_default()) query += ` lang:${language}`;
            card = await API.first_card(query) ?? card;
          }
        }
        if (Object.entries({ name, set, collector_number, language }).some(([key, field]) => this[key] !== field)) {
          return;
        }
        return this.hydrate(card, void 0, keep_display).cache();
      }
      async reload(game, keep_display = false) {
        return this.flush().load(game, keep_display);
      }
      flush() {
        this.raw = null;
        this.raw_name = null;
        return super.flush();
      }
      hydrate_printing(card) {
        this.card = card;
        this.name = this.display_name();
        this.set = card.set;
        this.collector_number = card.collector_number;
        this.language = Language.match(card.lang);
        this.finish = Finish.first_for_card(card) ?? Finish.DEFAULT;
        this.hydrate(card);
      }
      hydrate(card = this.card, face, keep_display) {
        super.hydrate(card, face);
        if (card) {
          if (this.language.code() !== card.lang && this.language.is_default()) {
            this.language = Language.match(card.lang);
          }
          if (this.name && !keep_display) {
            let max_similarity = 0;
            Object.entries(this.name_face_map()).forEach(([name, { face_id, name_key }]) => {
              const target = face_id === null ? this.name : this.name.split(/\s+\/+\s+/g)[0];
              const similarity = name === target ? 1 : trigram(
                normalise(name),
                normalise(target)
              );
              if (similarity > max_similarity) {
                max_similarity = similarity;
                this.display_face_id = face_id;
                this.display_name_key = name_key;
                return max_similarity === 1;
              }
            });
          }
          this.name = this.display_name();
        }
        this.render_hooks();
        return this;
      }
      render_hooks() {
        if (this.id) {
          DeckView.render();
        }
        if (this === CardPanel.SELECTED) {
          CardPanel.open(this);
        }
      }
      cache() {
        if (this.card) {
          _DeckCard.CACHE.put_each(this.cache_keys(), this.card);
        }
        return this;
      }
      invalid_set() {
        if (!this.set || !this.card) return false;
        return API.SETS.normalise(this.set) !== this.card.set;
      }
      invalid_collector_number() {
        if (!this.collector_number || !this.card) return false;
        return this.collector_number !== this.card.collector_number;
      }
      invalid_language() {
        if (!this.card) return false;
        return this.language.code() !== this.card.lang;
      }
      set_code() {
        return API.SETS.normalise(this.set ?? this.card?.set);
      }
      front_face() {
        return this.has_main_face() && this.faces()[0] || this;
      }
      back_face() {
        return this.faces()[1];
      }
      display_face() {
        return this.display_face_id !== null && this.faces()[this.display_face_id] || this;
      }
      matches(card) {
        if (card === this) {
          return true;
        }
        for (const field of [
          "name",
          "set",
          "collector_number",
          "language",
          "zone"
        ]) {
          if (this[field] !== card[field]) {
            return false;
          }
        }
        return true;
      }
      in_zone(...zones) {
        return zones.length === 0 || zones.includes(this.zone);
      }
      card_name(key = this.display_name_key) {
        return super.card_name(key) ?? this.name;
      }
      all_names(key = this.display_name_key) {
        return this.card_name(key)?.split(/\s+\/+\s+/g) ?? [];
      }
      name_face_map() {
        const names = {};
        [
          "name",
          "printed_name",
          "flavor_name"
        ].forEach((key) => {
          const name = this.card_name(key);
          if (name) names[name] ??= {
            face_id: null,
            name_key: key
          };
          this.all_names(key).forEach((name2, id) => {
            if (!name2 || this.is_layout("prepare") && id > 0) return;
            names[name2] ??= {
              face_id: id,
              name_key: key
            };
          });
        });
        return names;
      }
      display_name() {
        return this.display_face().card_name(this.display_name_key) || this.name;
      }
      is_basic_land() {
        return super.is_basic_land() ?? (this.name && _DeckCard.BASIC_LAND_REGEXP.test(this.name));
      }
      can_command(format) {
        return format.has_commander && this.can_be_commander() || format.has_brawler && this.can_be_brawler() || format.has_oathbreaker && this.can_be_oathbreaker();
      }
      can_be_commander() {
        const card = this.front_face();
        return Boolean(card.is_type("Legendary") && card.power() && card.toughness()) || /~ can be your commander\./.test(this.oracle());
      }
      can_be_brawler() {
        return this.can_be_commander() || this.can_be_oathbreaker();
      }
      can_be_oathbreaker() {
        return this.is_type("Legendary", "Planeswalker");
      }
      can_be_signature_spell(oathbreaker) {
        return (this.is_type("Instant") || this.is_type("Sorcery")) && this.color_identity().within(oathbreaker.color_identity());
      }
      copy_limit(format) {
        if (this.card) {
          if (this.legality(format) === "restricted") {
            return 1;
          }
          if (this.is_basic_land()) {
            return Infinity;
          }
          const limit_match = this.front_face().oracle().match(/A deck can have (?<any>(any number of)|(up to|only) (?<limit>[0-9a-z ]+)) cards? named ~\./);
          if (limit_match) {
            const { any, limit } = limit_match.groups;
            return any ? Infinity : Number.parseInt(limit) || words_to_number(limit);
          }
        }
        return format?.copy_limit ?? Infinity;
      }
      allows_second_commander(second, format) {
        if (this.card) {
          if (!this.can_command(format)) return false;
          if (format.has_signature_spell && second.can_be_signature_spell(this)) return true;
          if (this.has_keyword("Partner") && second.has_keyword("Partner")) {
            const [ability_1, ability_2] = [this, second].map((card) => card.oracle().match(/Partner(—([^(]+))?(?= \(|$)/));
            if (ability_1 && ability_2 && ability_1[0] === ability_2[0]) {
              return true;
            }
          }
          if (this.has_keyword("Partner with")) {
            const name_match = this.oracle().match(/Partner with (?<name>[^(]+) (\(|$)/);
            const { name } = name_match.groups;
            if (name === second.card_name("name")) {
              return true;
            }
          }
          if (this.has_keyword("Doctor's companion") && second.is_type("Time Lord", "Doctor")) {
            return true;
          }
          if (this.has_keyword("Choose a background") && second.is_type("Legendary", "Enchantment", "Background")) {
            return true;
          }
          if (this.has_ability("Legendary partner") && !second.is_type("Legendary") && second.front_face().power() && second.front_face().toughness()) {
            return true;
          }
          const free_match = this.oracle().match(/You may play ~ and any other legend with (?<id>\w+|\d+) color identity or less as your commanders as though they each had partner\./);
          if (free_match) {
            const { id } = free_match.groups;
            const id_count = words_to_number(id) ?? Number.parseInt(id);
            if (second.is_type("Legendary", "Creature") && second.color_identity().size <= id_count) {
              return true;
            }
          }
        }
        return false;
      }
      rulebreaks() {
        const oracle = this.front_face().oracle();
        if (!oracle) return [];
        const breaks = [];
        const additional_color_id_match = oracle.match(/If ~ is your commander, choose a color before the game begins. ~ is the chosen color\./) ?? oracle.match(/If ~ is your commander, the color identity of (?<type_1>[\w\s]+) cards in your deck can include one color of your choice not in your commander's color identity, and your deck can have any (?<type_2>[\w\s]+) cards\./);
        if (additional_color_id_match) {
          const {
            type_1,
            type_2
          } = additional_color_id_match.groups ?? {};
          breaks.push(RuleBreak.additional_color_id(type_1));
          if (type_2) {
            breaks.push(RuleBreak.any_color_id(type_2));
          }
        }
        const any_color_id_match = oracle.match(/A deck with this commander can have ((?<type_1>[\w\s]+) cards (with mana value (?<min_mv>\d+) or greater )?of any color identity and )?any (?<type_2>[\w\s]+) cards\./);
        if (any_color_id_match) {
          const {
            type_1,
            type_2,
            min_mv
          } = any_color_id_match.groups;
          if (type_1) {
            breaks.push(RuleBreak.any_color_id(type_1, min_mv));
          }
          if (type_2) {
            breaks.push(RuleBreak.any_color_id(type_2));
          }
        }
        const no_deck_max_match = oracle.match(/A deck with this commander has no maximum deck size\./);
        if (no_deck_max_match) {
          breaks.push(RuleBreak.no_deck_max());
        }
        const reduced_deck_min_match = oracle.match(/Your minimum deck size is reduced by (?<reduction>\w+|\d+)\./);
        if (reduced_deck_min_match) {
          const { reduction: reduction_string } = reduced_deck_min_match.groups;
          const reduction = words_to_number(reduction_string) ?? Number.parseInt(reduction_string);
          breaks.push(RuleBreak.reduced_deck_min(reduction));
        }
        return breaks;
      }
      to_string(format = "1 Name (SET:000?)? *EN*? *F*? *NM*? [Tag]") {
        return format.replaceAll(
          /1[x*×]?\??|\(SET(:000+\??)?\)\??|\*[\w\s]+\*\??|\[[\w\s]+]\??|#[\w\s]+#?\??|\/+\s*back|(name|set|000)\??/gi,
          (block) => block.replace(/^1([x*×]?)(\?)?$/i, (_, x, opt) => opt && this.quantity === 1 ? "" : `${this.quantity}${x}`).replace(/^\((SET)(:000(\?)?)?\)(\?)?$/i, (_, set, __, opt_cn, opt) => opt && !this.set ? "" : `(${preserve_case(this.card?.set ?? this.set, set)}${opt_cn && !this.collector_number ? "" : `:${this.card?.collector_number ?? this.collector_number}`})`).replace(/^([*[#^]([\w\s]+)[*\]#^]?)(\?)?$/i, (full, string, input, opt) => {
            if (Language.match(input)) {
              return opt && this.language.is_default() ? "" : string.replace(/[\w\s]+/, preserve_case(input.length > 3 ? this.language.name : this.language.code(), input));
            } else if (Finish.match(input)) {
              return opt && this.finish.is_default() ? "" : string.replace(/[\w\s]+/, preserve_case(input.length > 2 ? this.finish.name : this.finish.code(), input));
            } else if (Condition.match(input)) {
              return !this.condition ? "" : string.replace(/[\w\s]+/, preserve_case(input.length > 2 ? this.condition.name : this.condition.code(), input));
            } else if (input.match(/^(zone|zn)$/i)) {
              return opt && this.zone.is_default() ? "" : string.replace(/[\w\s]+/, preserve_case(input.length >= 4 ? this.zone.name : this.zone.code(), input));
            } else if (input.match(/tag/i)) {
              return [...this.tags].sort().map((tag) => string.replace(/[\w\s]+/, preserve_case(tag.to_string(), input))).join(" ");
            } else {
              return full;
            }
          }).replace(/^(name)\??$/i, (_, name) => preserve_case(this.display_name(), name)).replace(/^(\/+\s+)(back)$/i, (_, slash, back) => this.display_face_id === null ? "" : this.all_names().filter((_2, i) => i !== this.display_face_id).map((face) => slash + preserve_case(face, back)).join("")).replace(/^(set)(\?)?$/i, (_, set, opt) => opt && !(this.card?.set ?? this.set) ? "" : preserve_case(this.card?.set ?? this.set, set))
        ).replaceAll(/\s+/g, " ").replaceAll(/^\s|\s$/g, "");
      }
      toString() {
        return this.to_string();
      }
      json() {
        return {
          qty: this.quantity,
          name: this.name || null,
          set: this.set || null,
          cn: this.collector_number || null,
          lang: this.language?.code() ?? null,
          fin: this.finish?.code() ?? null,
          cond: this.condition?.code() ?? null,
          zone: this.zone?.code() ?? null,
          tags: [...this.tags].map((tag) => tag.name)
        };
      }
    };
    DeckCard.regenerate_line_regexp();
  }
});

// card-list.ts
var CardList;
var init_card_list = __esm({
  "card-list.ts"() {
    CardList = class _CardList extends Array {
      constructor(cards = []) {
        if (Array.isArray(cards)) {
          super(...cards);
        } else {
          super(cards);
        }
      }
      count() {
        return this.reduce((count, card) => count + card.quantity, 0);
      }
      copy() {
        return new _CardList(this);
      }
      filter(predicate) {
        return new _CardList(super.filter(predicate));
      }
      skip_empty() {
        return this.filter((card) => card.quantity > 0);
      }
      filter_by_count(predicate) {
        const counts = this.count_map();
        return this.filter((card) => predicate(counts[card.name], card));
      }
      by_count(callback) {
        const counts = this.count_map();
        return this.map((card) => callback(counts[card.name], card));
      }
      count_map() {
        const counts = {};
        this.forEach((card) => {
          counts[card.name] ??= 0;
          counts[card.name] += card.quantity;
        });
        return counts;
      }
    };
  }
});

// deck-validator.ts
var DeckValidator;
var init_deck_validator = __esm({
  "deck-validator.ts"() {
    init_catalog();
    init_text();
    init_zone();
    DeckValidator = class {
      constructor(deck) {
        this.deck = deck;
      }
      deck;
      rulebreaks = [];
      is_valid() {
        return this.validate().length === 0;
      }
      validate() {
        const errors = [];
        const { game, format } = this.deck;
        if (game) {
          const unavailable_cards = this.deck.filter((card) => !card.is_available(game));
          if (unavailable_cards.count() > 0) {
            errors.push({
              type: "unavailable-card",
              message: `These cards are unavailable in ${game.name}`,
              cards: unavailable_cards
            });
          }
        }
        const commanders = this.deck.zone(Zone.commander);
        const commander_count = commanders.count();
        const conspiracies = this.deck.zone(Zone.conspiracy);
        this.rulebreaks.push(...commanders.skip_empty().flatMap((card) => card.rulebreaks()));
        this.rulebreaks.push(...conspiracies.skip_empty().flatMap((card) => card.rulebreaks()));
        if (format) {
          const banned_cards = this.deck.zone(...Zone.STANDARD).filter((card) => card.legality(format) === "banned");
          if (banned_cards.count() > 0) {
            errors.push({
              type: "illegal-card",
              message: `These cards are banned in this format`,
              cards: banned_cards
            });
          }
          const illegal_cards = this.deck.zone(...Zone.STANDARD).filter((card) => card.legality(format) === "not_legal");
          if (illegal_cards.count() > 0) {
            errors.push({
              type: "illegal-card",
              message: `These cards are not legal in this format`,
              cards: illegal_cards
            });
          }
          const card_count = this.deck.zone(...Zone.STARTING_DECK).count();
          if (card_count < format.min_cards()) {
            let min_cards = format.min_cards();
            this.rulebreaks.forEach((rulebreak) => min_cards -= rulebreak.breaks_deck_min());
            if (card_count < min_cards) {
              errors.push({
                type: "too-few-cards",
                message: `You have ${card_count} cards, you need at least ${min_cards}`,
                zone: Zone.deck
              });
            }
          } else if (card_count > format.max_cards() && !this.rulebreaks.some((rulebreak) => rulebreak.breaks_deck_max())) {
            errors.push({
              type: "too-many-cards",
              message: `You have ${card_count} cards, you can have up to ${format.max_cards()}`,
              zone: Zone.deck
            });
          }
          const sideboard = this.deck.zone(Zone.sideboard);
          if (sideboard.count() > format.sideboard_limit) {
            errors.push({
              type: "too-many-sideboard-cards",
              message: `You have ${sideboard.count()} cards in your sideboard, you can have up to ${format.sideboard_limit}`,
              zone: Zone.sideboard
            });
          }
          if (format.has_command_zone()) {
            const [
              commander_1,
              commander_2
            ] = commanders.flat();
            const has_legal_pair = commander_count === 2 && (commander_1.allows_second_commander(commander_2, format) || commander_2.allows_second_commander(commander_1, format));
            if (!has_legal_pair) {
              if (commander_count < 1) {
                errors.push({
                  type: "too-few-commanders",
                  message: `You must have a commander in this format`,
                  zone: Zone.commander
                });
              } else if (commander_count > 1) {
                errors.push({
                  type: "too-many-commanders",
                  message: `You cannot have more than one commander`,
                  zone: Zone.commander
                });
              } else if (format.has_signature_spell) {
                errors.push({
                  type: "too-few-commanders",
                  message: `You must have an oathbreaker and a signature spell`,
                  zone: Zone.commander
                });
              }
              const illegal_commanders = commanders.filter((card) => !card.can_command(format));
              if (illegal_commanders.count() > 0) {
                errors.push({
                  type: "illegal-commander",
                  message: `These cards cannot be commanders in this format`,
                  cards: illegal_commanders
                });
              }
            }
          } else {
            if (commander_count > 0) {
              errors.push({
                type: "too-many-commanders",
                message: `You cannot have commanders in this format`,
                zone: Zone.commander
              });
            }
          }
        }
        errors.push(...this.deck.zone(Zone.companion).skip_empty().flatMap((card) => this.validate_deck_restrictions(card, format)));
        errors.push(...conspiracies.skip_empty().flatMap((card) => this.validate_deck_restrictions(card, format)));
        let color_identity = this.deck.color_identity();
        const color_identity_breaks = [];
        this.deck.zone(...Zone.STANDARD).map((card) => {
          if (color_identity) {
            const additional_break = this.rulebreaks.find((rulebreak) => rulebreak.breaks_color_identity(card));
            if (additional_break) {
              const additional_colors = card.color_identity().difference(color_identity);
              const additional_color = [...additional_colors][0];
              if (additional_color) {
                color_identity = color_identity.plus(additional_color);
                additional_break.use();
              }
            }
            if (!color_identity.contains(card.color_identity()) && !this.rulebreaks.some((rulebreak) => rulebreak.breaks_color_identity(card))) {
              color_identity_breaks.push(card);
            }
          }
        });
        if (color_identity_breaks.length > 0) {
          errors.push({
            type: "color-identity-error",
            message: `This card is not within your commander color identity`,
            cards: color_identity_breaks
          });
        }
        this.deck.zone(...Zone.STANDARD).by_count((count, card) => {
          const max = card.copy_limit(format);
          if (count > max) {
            errors.push({
              type: "too-many-copies",
              message: `You have ${count} of this card, you can only have ${max}`,
              cards: [card]
            });
          }
        });
        Zone.all().filter((zone) => !Zone.STANDARD.includes(zone)).forEach((zone) => {
          const zone_cards = this.deck.zone(zone);
          if (zone_cards.count() === 0) return;
          if (zone_cards.count() < zone.min_cards()) {
            errors.push({
              type: "too-few-cards",
              message: `You must have at least ${zone.min_cards()} cards in a ${zone.name.toLowerCase()}`,
              zone
            });
          } else if (zone_cards.count() > zone.max_cards()) {
            errors.push({
              type: "too-many-cards",
              message: `You can only have ${zone.max_cards()} cards in a ${zone.name.toLowerCase()}`,
              zone
            });
          }
          if (zone.copy_limit) {
            const too_many = zone_cards.filter_by_count((count) => count > zone.copy_limit);
            if (too_many.count() > 0) {
              errors.push({
                type: "too-many-copies",
                message: `You have only ${zone.copy_limit} copy of each card in a ${zone.name}`,
                cards: too_many
              });
            }
          }
          if (zone.has_filter()) {
            const wrong_type = zone_cards.filter((card) => !zone.can_include(card));
            if (wrong_type.count() > 0) {
              errors.push({
                type: "illegal-card",
                message: `A ${zone.name} can contain only ${zone.card_types.join(" or ")} cards`,
                cards: wrong_type
              });
            }
          }
        });
        const phenomena = this.deck.zone(Zone.planar).filter((card) => card.is_type("Phenomenon"));
        if (phenomena.count() > 2) {
          errors.push({
            type: "planar-deck-error",
            message: `You can have up to 2 phenomenon cards in a planar deck`,
            cards: phenomena
          });
        }
        return errors;
      }
      validate_deck_restrictions(card, format) {
        let deck = this.deck.zone(...Zone.STARTING_DECK);
        if (card.has_keyword("Companion")) {
          const companion_match = card.oracle().match(/Companion — (?<ability>[^(]+\.)/);
          if (!companion_match) return [];
          const { ability } = companion_match.groups;
          const mana_value_match = ability.match(/Your starting deck contains only (?<description>cards with ((?<parity>even|odd) )?mana values?( (?<mv>\d+) or (?<dir>less|greater))?(?<lands> and land cards)?)\./);
          if (mana_value_match) {
            const { parity, mv, dir, lands, description } = mana_value_match.groups;
            if (parity) {
              deck = deck.filter((card2) => card2.front_face().mana_value() % 2 !== (parity === "even" ? 0 : 1));
            }
            if (mv) {
              if (dir === "less") {
                deck = deck.filter((card2) => card2.front_face().mana_value() > parseInt(mv));
              } else {
                deck = deck.filter((card2) => card2.front_face().mana_value() < parseInt(mv));
              }
            }
            if (lands) {
              deck = deck.filter((card2) => !card2.is_type("Land"));
            }
            return deck.count() > 0 ? [{
              type: "deck-restriction-error",
              message: `Only ${description} are allowed in a deck with this companion`,
              cards: deck
            }] : [];
          }
          const unique_mana_symbol_match = ability.match(/No card in your starting deck has more than one of the same mana symbol in its mana cost\./);
          if (unique_mana_symbol_match) {
            deck = deck.filter((card2) => card2.card.mana_cost.match(/(\{[^}]+}).*\1/));
            return deck.count() > 0 ? [{
              type: "deck-restriction-error",
              message: `Each card must has unique symbols in its mana cost with this companion`,
              cards: deck
            }] : [];
          }
          if (format) {
            const deck_size_match = ability.match(/Your starting deck contains at least (?<count>\w+|\d+) cards? more than the minimum deck size\./);
            if (deck_size_match) {
              const { count: count_string } = deck_size_match.groups;
              let count = words_to_number(count_string) ?? Number.parseInt(count_string);
              this.rulebreaks.forEach((rulebreak) => count -= rulebreak.breaks_deck_min());
              return deck.count() < format.min_cards() + count ? [{
                type: "deck-restriction-error",
                message: `You must have ${count} more cards in a deck with this companion`
              }] : [];
            }
          }
          const each_card_match = ability.match(/Each ((?<type>\w+) )?card in your starting deck (?<quality>[^.]+)\./);
          if (each_card_match) {
            const { type, quality } = each_card_match.groups;
            const each_card = `Each ${type ? `${type} ` : ""}card`;
            if (type === "permanent") {
              deck = deck.filter((card2) => card2.is_permanent());
            } else {
              const non_match = type.match(/non(?<type>\w+)/);
              if (non_match) {
                deck = deck.filter((card2) => !card2.is_type(non_match.groups.type));
              } else {
                deck = deck.filter((card2) => card2.is_type(type));
              }
            }
            const types_match = quality.match(/is a (?<types>\w+(, (or )?\w+)*) card/);
            if (types_match) {
              const joined_types = types_match.groups.types;
              const types = joined_types.split(/, or |, /g);
              deck = deck.filter((card2) => !card2.is_any_type(types));
              return deck.count() > 0 ? [{
                type: "deck-restriction-error",
                message: `${each_card} must be a ${joined_types} card with this companion`,
                cards: deck
              }] : [];
            }
            const mv_match = quality.match(/has mana value (?<mv>\d+) or (?<dir>less|greater)/);
            if (mv_match) {
              const { mv, dir } = mv_match.groups;
              if (mv) {
                if (dir === "less") {
                  deck = deck.filter((card2) => card2.front_face().mana_value() > parseInt(mv));
                } else {
                  deck = deck.filter((card2) => card2.front_face().mana_value() < parseInt(mv));
                }
              }
              return deck.count() > 0 ? [{
                type: "deck-restriction-error",
                message: `${each_card} must have mana value ${mv} or ${dir}`,
                cards: deck
              }] : [];
            }
            const unique_match = quality.match(/has a different name/);
            if (unique_match) {
              deck = deck.filter_by_count((count) => count > 1);
              return deck.count() > 0 ? [{
                type: "deck-restriction-error",
                message: `${each_card} must have a different name`,
                cards: deck
              }] : [];
            }
            const shared_type_match = quality.match(/shares a card type/);
            if (shared_type_match) {
              let types = new Set(Catalog.card_types.all());
              deck = deck.filter((card2) => {
                const card_types = new Set(card2.card_types());
                const intersection = types.intersection(card_types);
                if (intersection.size > 0) {
                  types = intersection;
                  return false;
                } else {
                  return true;
                }
              });
              return deck.count() > 0 ? [{
                type: "deck-restriction-error",
                message: `${each_card} must share a card type`,
                cards: deck
              }] : [];
            }
            const activated_ability_match = quality.match(/has an activated ability/);
            if (activated_ability_match) {
              deck = deck.filter((card2) => !card2.has_activate_ability());
              return deck.count() > 0 ? [{
                type: "deck-restriction-error",
                message: `${each_card} must have an activated ability`,
                cards: deck
              }] : [];
            }
          }
        } else if (card.is_type("Conspiracy")) {
          const types_match = card.oracle().match(/Your starting deck can't have (?<types>\w+( \w+)*) cards(.$| and)/);
          if (types_match) {
            const joined_types = types_match.groups.types;
            const types = joined_types.split(/ /g);
            deck = deck.filter((card2) => card2.is_type(...types));
            return deck.count() > 0 ? [{
              type: "deck-restriction-error",
              message: `You can't have any ${joined_types} in your deck`,
              cards: deck
            }] : [];
          }
        }
        return [];
      }
    };
  }
});

// deck.ts
var deck_exports = {};
__export(deck_exports, {
  Deck: () => Deck
});
var Deck;
var init_deck = __esm({
  "deck.ts"() {
    init_deck_card();
    init_format();
    init_api();
    init_color_set();
    init_zone();
    init_card_list();
    init_tag();
    init_deck_view();
    init_history();
    init_game();
    init_card_panel();
    init_deck_panel();
    init_storage();
    init_deck_validator();
    Deck = class _Deck extends CardList {
      static CURRENT = new _Deck();
      raw;
      title;
      format = null;
      game = null;
      push(...cards) {
        let max_id = Math.max(...this.map(({ id }) => id), 0);
        cards.forEach((card) => card.id = ++max_id);
        return super.push(...cards);
      }
      static parse(input, title, exclude_zones = []) {
        const deck = new _Deck();
        deck.title = title;
        deck.raw = input;
        let group_zone = Zone.DEFAULT;
        let group_tag = null;
        input.split("\n").forEach((line) => {
          if (/^\s*$/.test(line)) {
            group_zone = Zone.DEFAULT;
            group_tag = null;
            return;
          }
          const header_match = line.match(/^\s*(?<tag>\/\/|#)?\s*(?<header>\w.*?):?(\s*\(\d+\):?)?\s*$/i);
          if (header_match) {
            const { tag, header } = header_match.groups;
            const zone = Zone.match(header, !tag);
            if (zone && !exclude_zones.includes(zone)) {
              group_zone = zone;
              return;
            }
            if (tag || /^about$/i.test(header)) {
              group_tag = Tag.match_or_new(header);
              return;
            }
          }
          const card = DeckCard.parse(line, deck, group_zone, exclude_zones);
          if (card) {
            if (group_tag) {
              card.tags.add(group_tag);
            }
          } else {
            console.error(`Failed to parse line "${line}"`);
          }
        });
        return deck;
      }
      static async load_current(input, title) {
        CardPanel.close();
        History.reset();
        DeckPanel.update();
        let invalid_zones = [];
        do {
          Tag.clear();
          _Deck.CURRENT = _Deck.parse(input, title, invalid_zones);
          DeckView.render();
          await _Deck.CURRENT.load(() => DeckView.render());
          invalid_zones = Zone.all().filter((zone) => {
            if (!zone.has_filter()) return false;
            const cards = _Deck.CURRENT.zone(zone);
            return cards.length > 0 && cards.every((card) => !zone.can_include(card));
          });
        } while (invalid_zones.length > 0);
        let games = Game.all();
        let formats = Format.all();
        _Deck.CURRENT.forEach((card) => {
          if (card.set && card.card) {
            games = games.filter((game) => card.is_available(game));
          }
          formats = formats.filter((format) => card.is_legal(format));
        });
        if (games.length === 1) {
          _Deck.CURRENT.game = games[0];
        }
        if (formats.length === 1) {
          _Deck.CURRENT.format = formats[0];
          if (!new DeckValidator(_Deck.CURRENT).is_valid()) {
            _Deck.CURRENT.format = null;
          }
        }
        DeckPanel.update();
        Storage.store_deck();
        return _Deck.CURRENT;
      }
      static async load_from_json(deck) {
        _Deck.CURRENT = new _Deck();
        _Deck.CURRENT.title = deck.title || null;
        _Deck.CURRENT.format = Format.match(deck.format) ?? null;
        _Deck.CURRENT.game = Game.match(deck.game) ?? null;
        deck.tags.forEach((tag) => Tag.match_or_new(tag.name, tag.hex));
        _Deck.CURRENT.push(...deck.cards.map((card, id) => DeckCard.from_json(card, id)));
        DeckPanel.update();
        DeckView.render();
        await _Deck.CURRENT.load(() => DeckView.render());
        return _Deck.CURRENT;
      }
      async load(on_progress = null) {
        this.forEach((card) => card.load_from_cache(this.game));
        on_progress?.();
        const card_map = {};
        this.forEach((card) => {
          if (card.can_bulk_load()) {
            const id = JSON.stringify(card.identifier());
            card_map[id] ??= [];
            card_map[id].push(card);
          }
        });
        const unique_cards = Object.values(card_map);
        for (let i = 0; i < unique_cards.length; i += API.CARDS_MAX) {
          const chunk = unique_cards.slice(i, i + API.CARDS_MAX);
          if (chunk.length < 2) break;
          const card_list = await API.cards(chunk.map((c) => c[0].identifier()));
          if (!card_list) break;
          let index = 0;
          for (const cards of chunk) {
            const i1 = cards[0].identifier();
            if (!card_list.not_found.some(
              (i2) => Object.keys(i1).length === Object.keys(i2).length && Object.keys(i1).every((key) => i1[key] === i2[key])
            )) {
              cards.forEach((card) => card.hydrate(card_list.data[index]).cache());
              index++;
            }
          }
          on_progress?.();
        }
        await Promise.all(this.map(async (card) => {
          await card.load(this.game);
          on_progress?.();
        }));
        return this;
      }
      render_hooks() {
        if (this === _Deck.CURRENT) {
          DeckPanel.update();
          DeckView.render(this);
        }
      }
      zone(...zones) {
        return this.filter((card) => card.in_zone(...zones));
      }
      color_identity() {
        const commanders = this.zone(Zone.commander).skip_empty();
        if (commanders.count() === 0) return null;
        let color_identity = ColorSet.colors.c;
        commanders.forEach((card) => color_identity = color_identity.plus(card.color_identity()));
        return color_identity;
      }
      to_string(card_format) {
        return Zone.all().filter((zone) => this.zone(zone).length > 0).map((zone) => `# ${zone.name}
` + this.zone(zone).map((card) => card.to_string(card_format)).join("\n") + "\n").join("\n");
      }
      toString() {
        return this.to_string();
      }
      json() {
        return {
          title: this.title || null,
          format: this.format?.code() ?? null,
          game: this.game?.code() ?? null,
          tags: Tag.all().map((tag) => ({
            name: tag.name,
            hex: tag.hex
          })),
          cards: this.map((card) => card.json())
        };
      }
    };
  }
});

// card-classifier/face-selector.ts
var FaceSelector;
var init_face_selector = __esm({
  "card-classifier/face-selector.ts"() {
    FaceSelector = class _FaceSelector {
      constructor(name, get) {
        this.name = name;
        this.get = get;
      }
      name;
      get;
      static front = new _FaceSelector("Front", (card) => [card?.front_face()]);
      static display = new _FaceSelector("Display", (card) => [card?.display_face()]);
      static any = new _FaceSelector("Any Faces", (card) => [
        card,
        ...card?.faces() ?? []
      ]);
      static all() {
        return Object.fromEntries(
          Object.entries(this).filter(([_, value]) => value instanceof this)
        );
      }
    };
  }
});

// card-classifier/group.ts
var Group;
var init_group = __esm({
  "card-classifier/group.ts"() {
    Group = class {
      name;
      value;
      icon;
      color;
      cards;
      groups;
      constructor(group) {
        Object.assign(this, group);
      }
      count() {
        let count = this.cards?.count() ?? 0;
        this.groups?.forEach((group) => count += group.count());
        return count;
      }
    };
  }
});

// card-classifier/card-classifier.ts
var CardClassifier;
var init_card_classifier = __esm({
  "card-classifier/card-classifier.ts"() {
    init_value();
    init_card_list();
    init_deck_view();
    init_face_selector();
    init_group();
    init_text();
    CardClassifier = class {
      constructor(cards) {
        this.cards = cards;
      }
      cards;
      static name = "None";
      static ungrouped_name = "Unknown";
      split_by_face = false;
      groups() {
        return [
          new Group({ cards: this.cards.copy() })
        ];
      }
      match_face(face, value) {
        return true;
      }
      face_id(card, value) {
        if (this.split_by_face && DeckView.FACE_SELECTOR === FaceSelector.front) {
          return card.has_main_face() ? 0 : null;
        } else if (this.match_face(card.display_face(), value)) {
          return card.display_face_id;
        } else {
          if (this.match_face(card, value)) {
            return null;
          } else {
            const face_id = card.faces().findIndex((face) => this.match_face(face, value));
            return face_id >= 0 ? face_id : 0;
          }
        }
      }
      group_by_face(get, group, groups) {
        return this.group_by(
          (card) => DeckView.FACE_SELECTOR.get(card).flatMap(get),
          group,
          groups
        );
      }
      group_by(get, group = (value) => new Group({ name: String(value), value }), groups = {}) {
        this.cards.map((card) => {
          let values = get(card);
          if (!Array.isArray(values)) values = [values];
          [...new Set(values)].forEach((value) => {
            if (is_nullish(value)) return;
            const g = group(value, card);
            if (g) {
              groups[value] ??= new Group(g);
              groups[value].cards ??= new CardList();
              groups[value].cards.push(card);
            }
          });
        });
        return Object.values(groups).filter(Boolean).sort((g1, g2) => {
          const a = g1.cards?.[0];
          const b = g2.cards?.[0];
          return a && b ? this.compare(a, b) : 0;
        });
      }
      compare(a, b) {
        return 0;
      }
      compare_card_number(a, b, get) {
        const value_a = get(DeckView.FACE_SELECTOR.get(a)[0], a);
        const value_b = get(DeckView.FACE_SELECTOR.get(b)[0], b);
        return this.nulls_last(value_a, value_b) || value_a - value_b;
      }
      compare_card_string(a, b, get) {
        const value_a = get(DeckView.FACE_SELECTOR.get(a)[0], a);
        const value_b = get(DeckView.FACE_SELECTOR.get(b)[0], b);
        return this.nulls_last(value_a, value_b) || compare(value_a, value_b);
      }
      compare_card_index(a, b, get, ordering) {
        const value_a = get(DeckView.FACE_SELECTOR.get(a)[0], a);
        const value_b = get(DeckView.FACE_SELECTOR.get(b)[0], b);
        return this.compare_index(value_a, value_b, ordering);
      }
      compare_index(a, b, ordering) {
        let index_a = ordering.indexOf(a);
        if (index_a < 0) index_a = Infinity;
        let index_b = ordering.indexOf(b);
        if (index_b < 0) index_b = Infinity;
        return index_a - index_b || 0;
      }
      lands_first(a, b) {
        const land_a = DeckView.FACE_SELECTOR.get(a)[0]?.is_type("Land") ? 1 : 0;
        const land_b = DeckView.FACE_SELECTOR.get(b)[0]?.is_type("Land") ? 1 : 0;
        return land_b - land_a;
      }
      nulls_first(a, b) {
        return this.nulls_last(b, a);
      }
      nulls_last(a, b) {
        const null_a = is_nullish(a) ? 1 : 0;
        const null_b = is_nullish(b) ? 1 : 0;
        return null_a - null_b;
      }
    };
  }
});

// card-classifier/zone.ts
var Zone2;
var init_zone2 = __esm({
  "card-classifier/zone.ts"() {
    init_card_classifier();
    init_zone();
    init_group();
    Zone2 = class _Zone extends CardClassifier {
      static name = "Zone";
      static ZONE_GROUPS = {
        "cmdr": { icon: "public/icon/commander.svg" },
        "cmpn": { icon: "public/icon/companion.svg" }
      };
      groups() {
        return Zone.all().map((zone) => new Group({
          name: zone.name,
          value: zone.code(),
          cards: this.cards.filter((card) => card.in_zone(zone)),
          ..._Zone.ZONE_GROUPS[zone.code()] ?? {}
        }));
      }
    };
  }
});

// ui/deck/deck-view.ts
var DeckView;
var init_deck_view = __esm({
  "ui/deck/deck-view.ts"() {
    init_xml();
    init_zone();
    init_deck();
    init_card_view();
    init_card_classifier();
    init_face_selector();
    init_group();
    init_card_panel();
    init_deck_validator();
    init_zone2();
    init_dragger();
    DeckView = class _DeckView {
      static card_views = /* @__PURE__ */ new WeakMap();
      static errors = [];
      static BY_ZONE = true;
      static GROUPING = CardClassifier;
      static ORDERING = CardClassifier;
      static FACE_SELECTOR = FaceSelector.front;
      static DECK_ELEMENT = HTML.div({ id: "deck" });
      static render(deck = Deck.CURRENT) {
        console.log("rendering deck");
        this.errors = new DeckValidator(deck).validate();
        _DeckView.card_views = /* @__PURE__ */ new WeakMap();
        const show_zones = this.BY_ZONE && deck.some((card) => !card.zone.is_default());
        return HTML.div(
          {
            id: "deck-cards",
            onclick: () => CardPanel.close()
          },
          show_zones ? this.render_zones(deck, "deck-groups") : this.render_groups(deck, "deck-groups")
        );
      }
      static render_zones(deck, id) {
        return HTML.div({
          id,
          class: "groups"
        }, Zone.all().map((zone) => this.render_zone(deck.zone(zone), zone)));
      }
      static render_zone(cards, zone) {
        if (cards.length === 0) return null;
        const id = `zone-${zone ?? "all"}`;
        const icon = Zone2.ZONE_GROUPS[zone.code()]?.icon;
        return HTML.div(
          {
            id,
            class: "group",
            data_zone: zone.code()
          },
          zone && HTML.div({
            id: `${id}-label`,
            class: ["label", "fade-in"]
          }, HTML.div(
            icon && HTML.img({ class: "icon", src: icon }),
            HTML.span({ style: { font_weight: "bold" } }, zone.name),
            ` (${cards.count()})`
          )),
          this.render_groups(cards, `${id}-groups`)
        );
      }
      static render_groups(cards, id) {
        const grouping = new this.GROUPING(cards.copy());
        return HTML.div(
          {
            id,
            class: "groups"
          },
          [
            ...grouping.groups().filter((group) => group?.cards?.length > 0 || group?.groups?.length > 0).map((group, j) => this.render_group(group, `${id}-group-${j}`, grouping)),
            this.render_group(new Group({
              name: this.GROUPING.ungrouped_name,
              cards: cards.filter((card) => !_DeckView.card_views.has(card))
            }), `${id}-ungrouped`)
          ]
        );
      }
      static render_group(group, id = 0, grouping) {
        if (!group) return null;
        const { cards, groups } = group;
        if (!cards?.length && !groups?.length) return null;
        const ordering = new this.ORDERING();
        return HTML.div(
          {
            id,
            class: "group"
          },
          group.name && HTML.div(
            {
              id: `${id}-label`,
              class: ["label", "fade-in"],
              style: {
                "--gradient": group.color && `linear-gradient(to right in oklab, ${group.color.map((c, i, { length }) => `${c} ${{ 0: "4px", [length - 1]: "calc(100% - 4px)" }[i] ?? ""}`).join(",")})`
              },
              ontimeout: (element) => {
                const top = element.getBoundingClientRect().top;
                const { offsetTop, scrollTop } = this.DECK_ELEMENT;
                element.style.top = `${top - scrollTop - offsetTop}px`;
              }
            },
            HTML.div(
              group.icon && HTML.img({ class: "icon", src: group.icon }),
              HTML.span({ style: { font_weight: "bold" } }, group.name),
              ` (${group.count()})`
            )
          ),
          groups && HTML.div(
            {
              id: `${id}-groups`,
              class: "groups"
            },
            groups.map((group2, i) => this.render_group(group2, `${id}-${i}`, grouping)) ?? []
          ),
          cards && HTML.div(
            {
              id: `${id}-stack`,
              class: "stack"
            },
            cards.sort((a, b) => ordering.compare(a, b)).flatMap((card) => {
              const elements = [];
              const quantity = Math.max(1, card.quantity);
              for (let j = 0; j < quantity; j++) {
                const last_of_card = j === quantity - 1;
                elements.push(CardView.render(
                  card,
                  `${id}-card-${card.id}-${quantity - 1 - j}`,
                  {
                    location: "deck",
                    face_id: grouping?.face_id(card, group.value),
                    is_duplicate: !last_of_card,
                    in_deck_view: true,
                    on_click: () => CardPanel.open(card),
                    on_drag: () => {
                    }
                  }
                ));
              }
              const card_views = _DeckView.card_views.get(card) ?? [];
              card_views.push(...elements);
              _DeckView.card_views.set(card, card_views);
              return elements.filter((card_view) => card_view !== Dragger.dragging);
            })
          )
        );
      }
      static add_card_class(card, class_name) {
        _DeckView.card_views.get(card)?.forEach((element) => element.classList.add(class_name));
      }
      static remove_card_class(card, class_name) {
        _DeckView.card_views.get(card)?.forEach((element) => element.classList.remove(class_name));
      }
      static toggle_card_class(card, class_name, value) {
        _DeckView.card_views.get(card)?.forEach((element) => element.classList.toggle(class_name, value));
      }
    };
  }
});

// card-classifier/type.ts
var Type;
var init_type = __esm({
  "card-classifier/type.ts"() {
    init_card_classifier();
    init_group();
    Type = class _Type extends CardClassifier {
      static name = "Type";
      static CARD_TYPE_ORDER = [
        "Vanguard",
        "Hero",
        "Conspiracy",
        "Creature",
        "Planeswalker",
        "Artifact",
        "Enchantment",
        "Battle",
        "Instant",
        "Sorcery",
        "Land",
        "Kindred",
        "Stickers",
        "Plane",
        "Phenomenon",
        "Scheme",
        "Boss",
        "Event",
        "Token",
        "Emblem",
        "Dungeon",
        "Card"
      ];
      static TYPE_GROUPS = {
        "Land": { icon: "public/icon/land.svg" },
        "Artifact": { icon: "public/icon/artifact.svg" },
        "Enchantment": { icon: "public/icon/enchantment.svg" },
        "Creature": { icon: "public/icon/creature.svg" },
        "Battle": { icon: "public/icon/battle.svg" },
        "Planeswalker": { icon: "public/icon/planeswalker.svg" },
        "Instant": { icon: "public/icon/instant.svg" },
        "Sorcery": { icon: "public/icon/sorcery.svg" }
      };
      split_by_face = true;
      groups() {
        return this.group_by_face(
          (face) => face.card_types(),
          void 0,
          Object.fromEntries(_Type.CARD_TYPE_ORDER.map((type) => [
            type,
            new Group({
              name: type,
              value: type,
              ..._Type.TYPE_GROUPS[type] ?? {}
            })
          ]))
        );
      }
      match_face(face, type) {
        return face.is_card_type(type);
      }
    };
  }
});

// color.ts
var MTG_COLORS;
var init_color = __esm({
  "color.ts"() {
    MTG_COLORS = {
      blue: "#009fff",
      red: "#ff2f00",
      green: "#2fdf00",
      yellow: "#ffdf3f",
      silver: "#9fbfdf",
      purple: "#7f00bf",
      orange: "#ff9f00"
    };
    MTG_COLORS["W"] = MTG_COLORS.yellow;
    MTG_COLORS["U"] = MTG_COLORS.blue;
    MTG_COLORS["B"] = MTG_COLORS.purple;
    MTG_COLORS["R"] = MTG_COLORS.red;
    MTG_COLORS["G"] = MTG_COLORS.green;
  }
});

// card-classifier/color-names.ts
function color_group(colors) {
  const code = colors.code();
  let base_group = BASE[code] ?? {};
  let named_group = {
    ...COLORLESS.name,
    ...MONO.name,
    ...ALLY.ravnica_guild,
    ...ENEMY.ravnica_guild,
    ...SHARD.alara_shard,
    ...WEDGE.tarkir_clan,
    ...FOUR_COLOR.theme,
    ...FIVE_COLOR.rainbow
  }[code] ?? {};
  return {
    ...base_group,
    name: colors.colors.join("") || "C",
    color: gradient(colors),
    ...named_group
  };
}
function gradient(colors) {
  if (colors.size === 0) {
    return [MTG_COLORS.silver];
  } else {
    return colors.colors.map((c) => MTG_COLORS[c]);
  }
}
var BASE, COLORLESS, MONO, ALLY, ENEMY, SHARD, WEDGE, FOUR_COLOR, FIVE_COLOR;
var init_color_names = __esm({
  "card-classifier/color-names.ts"() {
    init_color();
    BASE = {
      c: { icon: "public/icon/colorless.svg" },
      w: { icon: "public/icon/white.svg" },
      u: { icon: "public/icon/blue.svg" },
      b: { icon: "public/icon/black.svg" },
      r: { icon: "public/icon/red.svg" },
      g: { icon: "public/icon/green.svg" }
    };
    COLORLESS = {
      name: {
        c: { name: "Colorless" }
      }
    };
    MONO = {
      name: {
        w: { name: "White" },
        u: { name: "Blue" },
        b: { name: "Black" },
        r: { name: "Red" },
        g: { name: "Green" }
      }
    };
    ALLY = {
      ravnica_guild: {
        uw: { name: "Azorius", icon: "public/icon/azorius.svg" },
        bu: { name: "Dimir", icon: "public/icon/dimir.svg" },
        br: { name: "Rakdos", icon: "public/icon/rakdos.svg" },
        gr: { name: "Gruul", icon: "public/icon/gruul.svg" },
        gw: { name: "Selesnya", icon: "public/icon/selesnya.svg" }
      },
      hexhaven_college: {
        uw: { name: "Fatehold" },
        bu: { name: "Theorix" },
        br: { name: "Stingerquill" },
        gr: { name: "Konstrari" },
        gw: { name: "Vigorbloom" }
      }
    };
    ENEMY = {
      ravnica_guild: {
        bw: { name: "Orzhov", icon: "public/icon/orzhov.svg" },
        ru: { name: "Izzet", icon: "public/icon/izzet.svg" },
        bg: { name: "Golgari", icon: "public/icon/golgari.svg" },
        rw: { name: "Boros", icon: "public/icon/boros.svg" },
        gu: { name: "Simic", icon: "public/icon/simic.svg" }
      },
      strixhaven_college: {
        bw: { name: "Silverquill", icon: "public/icon/silverquill.svg" },
        ru: { name: "Prismari", icon: "public/icon/prismari.svg" },
        bg: { name: "Witherbloom", icon: "public/icon/witherbloom.svg" },
        rw: { name: "Lorehold", icon: "public/icon/lorehold.svg" },
        gu: { name: "Quandrix", icon: "public/icon/quandrix.svg" }
      }
    };
    SHARD = {
      alara_shard: {
        buw: { name: "Esper" },
        bru: { name: "Grixis" },
        bgr: { name: "Jund" },
        grw: { name: "Naya" },
        guw: { name: "Bant" }
      },
      new_capenna_crime_family: {
        buw: { name: "Obscura", icon: "public/icon/obscura.svg" },
        bru: { name: "Maestros", icon: "public/icon/maestros.svg" },
        bgr: { name: "Riveteers", icon: "public/icon/riveteers.svg" },
        grw: { name: "Cabaretti", icon: "public/icon/cabaretti.svg" },
        guw: { name: "Brokers", icon: "public/icon/brokers.svg" }
      }
    };
    WEDGE = {
      tarkir_clan: {
        bgw: { name: "Abzan", icon: "public/icon/abzan.svg" },
        ruw: { name: "Jeskai", icon: "public/icon/jeskai.svg" },
        bgu: { name: "Sultai", icon: "public/icon/sultai.svg" },
        brw: { name: "Mardu", icon: "public/icon/mardu.svg" },
        gru: { name: "Temur", icon: "public/icon/temur.svg" }
      },
      apocalypse: {
        bgw: { name: "Necra" },
        ruw: { name: "Raka" },
        bgu: { name: "Ana" },
        brw: { name: "Dega" },
        gru: { name: "Ceta" }
      }
    };
    FOUR_COLOR = {
      theme: {
        bruw: { name: "Artifice" },
        bgru: { name: "Aggression" },
        bgrw: { name: "Chaos" },
        gruw: { name: "Altruism" },
        bguw: { name: "Growth" }
      },
      nephilim: {
        bruw: { name: "Yore-Tiller" },
        bgru: { name: "Glint-Eye" },
        bgrw: { name: "Dune-Brood" },
        gruw: { name: "Ink-Treader" },
        bguw: { name: "Witch-Maw" }
      }
    };
    FIVE_COLOR = {
      rainbow: {
        bgruw: { name: "Rainbow" }
      }
    };
  }
});

// card-classifier/color.ts
var Color3;
var init_color2 = __esm({
  "card-classifier/color.ts"() {
    init_color_set();
    init_card_classifier();
    init_type();
    init_group();
    init_color_names();
    Color3 = class extends CardClassifier {
      static name = "Color";
      split_by_face = true;
      groups() {
        return this.group_by_face(
          (face) => face.is_type("Land") ? 0 : ColorSet.index(face.colors()) + 1,
          void 0,
          [
            new Group({
              name: "Land",
              value: 0,
              ...Type.TYPE_GROUPS["Land"]
            }),
            ...Object.entries(ColorSet.colors).map(([code, colors], index) => new Group({
              ...color_group(colors),
              value: index + 1
            }))
          ]
        );
      }
      compare(a, b) {
        return this.lands_first(a, b) || this.compare_card_number(a, b, (face) => ColorSet.index(face.colors()));
      }
    };
  }
});

// card-classifier/color-identity.ts
var ColorIdentity;
var init_color_identity = __esm({
  "card-classifier/color-identity.ts"() {
    init_color_set();
    init_card_classifier();
    init_group();
    init_color_names();
    ColorIdentity = class extends CardClassifier {
      static name = "Color Identity";
      groups() {
        return this.group_by(
          (card) => ColorSet.index(card.color_identity()),
          void 0,
          Object.entries(ColorSet.colors).map(([code, colors], index) => new Group({
            ...color_group(colors),
            value: index
          }))
        );
      }
      compare(a, b) {
        return this.compare_card_number(a, b, (card) => ColorSet.index(card.color_identity()));
      }
    };
  }
});

// card-classifier/mana-value.ts
var ManaValue;
var init_mana_value = __esm({
  "card-classifier/mana-value.ts"() {
    init_card_classifier();
    init_text();
    init_type();
    ManaValue = class extends CardClassifier {
      static name = "Mana Value";
      static ungrouped_name = "No Mana Cost";
      split_by_face = true;
      groups() {
        return this.group_by_face(
          (face) => face.is_type("Land") ? -1 : face.mana_value(),
          (mv) => mv < 0 ? {
            name: "Land",
            value: mv,
            ...Type.TYPE_GROUPS["Land"]
          } : {
            name: `${fraction(mv)}-drop`,
            value: mv
          }
        );
      }
      compare(a, b) {
        return this.lands_first(a, b) || this.compare_card_number(a, b, (face) => face.mana_value());
      }
    };
  }
});

// card-classifier/set-classifier.ts
var SetClassifier;
var init_set_classifier = __esm({
  "card-classifier/set-classifier.ts"() {
    init_card_classifier();
    init_api();
    init_group();
    init_text();
    SetClassifier = class extends CardClassifier {
      static name = "Set";
      static ungrouped_name = "Unspecified";
      group_map = {};
      add_set(top_groups, set_code) {
        const set = API.SETS.get(set_code);
        if (!set) return null;
        if (set.code in this.group_map) {
          return this.group_map[set.code];
        }
        const cards = this.cards.filter((card) => card.set_code() === set.code);
        const group = new Group({
          name: set.name,
          value: set.code,
          icon: set.icon_svg_uri,
          groups: [
            new Group({ cards })
          ]
        });
        this.group_map[set.code] = group;
        const parent = this.add_set(top_groups, set.parent_set_code);
        if (parent) {
          parent.groups.push(group);
          parent.groups.sort((a, b) => this.nulls_first(a.value, b.value) || compare(a.value, b.value));
        } else {
          top_groups.push(group);
        }
        return group;
      }
      groups() {
        const groups = [];
        this.cards.forEach((card) => {
          let set_code = card.set_code();
          this.add_set(groups, set_code);
        });
        return groups.sort((a, b) => compare(a.value, b.value));
      }
      compare(a, b) {
        return this.compare_card_string(
          a,
          b,
          (face) => face.card?.set ? [
            face.card.set,
            face.card.collector_number
          ].join("-") : null
        );
      }
    };
  }
});

// card-classifier/rarity.ts
var RARITIES, Rarity;
var init_rarity = __esm({
  "card-classifier/rarity.ts"() {
    init_color();
    init_card_classifier();
    init_group();
    RARITIES = {
      common: { name: "Common" },
      uncommon: { name: "Uncommon", color: [MTG_COLORS.silver] },
      rare: { name: "Rare", color: [MTG_COLORS.yellow] },
      mythic: { name: "Mythic Rare", color: [MTG_COLORS.red] },
      special: { name: "Special", color: [MTG_COLORS.purple] },
      bonus: { name: "Bonus", color: [MTG_COLORS.orange] }
    };
    Rarity = class extends CardClassifier {
      static name = "Rarity";
      groups() {
        return this.group_by(
          (card) => card.card?.rarity,
          void 0,
          Object.fromEntries(Object.entries(RARITIES).map(([key, group]) => [key, new Group({ value: key, ...group })]))
        );
      }
      compare(a, b) {
        return this.compare_card_index(a, b, (card) => card.card?.rarity, Object.keys(RARITIES));
      }
    };
  }
});

// card-classifier/tag.ts
var Tag2;
var init_tag2 = __esm({
  "card-classifier/tag.ts"() {
    init_tag();
    init_card_classifier();
    Tag2 = class extends CardClassifier {
      static name = "Tag";
      static ungrouped_name = "Untagged";
      groups() {
        return this.group_by(
          (card) => [...card.tags].map((tag) => tag.name),
          (tag_name) => {
            const tag = Tag.match(tag_name);
            return tag ? {
              name: tag.name,
              value: tag.name,
              color: tag.hex ? [tag.hex] : null
            } : null;
          }
        );
      }
    };
  }
});

// card-classifier/name.ts
var Name;
var init_name = __esm({
  "card-classifier/name.ts"() {
    init_card_classifier();
    Name = class extends CardClassifier {
      static name = "Name";
      compare(a, b) {
        return this.compare_card_string(a, b, (_, card) => card.display_name());
      }
    };
  }
});

// card-classifier/price.ts
var PriceUSD, PriceEUR, PriceTIX;
var init_price = __esm({
  "card-classifier/price.ts"() {
    init_card_classifier();
    PriceUSD = class extends CardClassifier {
      static name = "Price - USD";
      compare(a, b) {
        return this.compare_card_number(a, b, (card) => Number.parseFloat(card.card?.prices?.usd));
      }
    };
    PriceEUR = class extends CardClassifier {
      static name = "Price - EUR";
      compare(a, b) {
        return this.compare_card_number(a, b, (card) => Number.parseFloat(card.card?.prices?.eur));
      }
    };
    PriceTIX = class extends CardClassifier {
      static name = "Price - TIX";
      compare(a, b) {
        return this.compare_card_number(a, b, (card) => Number.parseFloat(card.card?.prices?.tix));
      }
    };
  }
});

// card-classifier/rank.ts
var RankEDHREC, RankPenny;
var init_rank = __esm({
  "card-classifier/rank.ts"() {
    init_card_classifier();
    RankEDHREC = class extends CardClassifier {
      static name = "Rank - EDHREC";
      compare(a, b) {
        return this.compare_card_number(a, b, (card) => card.card?.edhrec_rank);
      }
    };
    RankPenny = class extends CardClassifier {
      static name = "Rank - Penny Dreadful";
      compare(a, b) {
        return this.compare_card_number(a, b, (card) => card.card?.penny_rank);
      }
    };
  }
});

// card-classifier/subtype.ts
var Subtype;
var init_subtype = __esm({
  "card-classifier/subtype.ts"() {
    init_catalog();
    init_card_classifier();
    init_type();
    init_color();
    init_deck_view();
    init_group();
    Subtype = class _Subtype extends CardClassifier {
      static name = "Subtype";
      static SUBTYPE_ORDER = [
        "Plains",
        "Island",
        "Swamp",
        "Mountain",
        "Forest"
      ];
      static SUBTYPE_GROUPS = {
        "Plains": { icon: "public/icon/white.svg", color: [MTG_COLORS.yellow] },
        "Island": { icon: "public/icon/blue.svg", color: [MTG_COLORS.blue] },
        "Swamp": { icon: "public/icon/black.svg", color: [MTG_COLORS.purple] },
        "Mountain": { icon: "public/icon/red.svg", color: [MTG_COLORS.red] },
        "Forest": { icon: "public/icon/green.svg", color: [MTG_COLORS.green] }
      };
      static {
        Catalog.load();
      }
      split_by_face = true;
      groups() {
        return Type.CARD_TYPE_ORDER.map((type) => {
          const catalog = Catalog.subtypes[type];
          const cards = this.cards.filter((card) => DeckView.FACE_SELECTOR.get(card).some((face) => face.is_card_type(type)));
          if (cards.length === 0) return null;
          return new Group({
            name: type,
            value: type,
            groups: [
              ...catalog?.all().map((subtype) => new Group({
                name: subtype,
                value: `${type} - ${subtype}`,
                cards: cards.filter((card) => DeckView.FACE_SELECTOR.get(card).some((face) => face.is_specified_type(subtype))),
                ..._Subtype.SUBTYPE_GROUPS[subtype] ?? {}
              })).sort((a, b) => this.compare_index(a.name, b.name, _Subtype.SUBTYPE_ORDER)) ?? [],
              new Group({
                name: `All ${type} Types`,
                value: `${type} - *`,
                cards: cards.filter((card) => DeckView.FACE_SELECTOR.get(card).some((face) => face.is_all_types(type)))
              }),
              new Group({
                value: type,
                cards: cards.filter((card) => !catalog?.all().some((subtype) => DeckView.FACE_SELECTOR.get(card).some((face) => face.is_type(subtype))))
              })
            ],
            ...Type.TYPE_GROUPS[type] ?? {}
          });
        });
      }
      match_face(face, type_line) {
        const [type, subtype] = type_line.split(" - ");
        if (!face.is_card_type(type)) return false;
        if (subtype === "*") {
          return face.is_all_types(type);
        } else if (subtype) {
          return face.is_type(subtype);
        } else {
          return true;
        }
      }
    };
  }
});

// card-classifier/keyword.ts
var Keyword;
var init_keyword = __esm({
  "card-classifier/keyword.ts"() {
    init_card_classifier();
    Keyword = class extends CardClassifier {
      static name = "Keyword";
      static ungrouped_name = "No Keywords";
      groups() {
        return this.group_by((card) => card.card?.keywords);
      }
    };
  }
});

// card-classifier/artist.ts
var Artist;
var init_artist = __esm({
  "card-classifier/artist.ts"() {
    init_card_classifier();
    Artist = class extends CardClassifier {
      static name = "Artist";
      static ungrouped_name = "No Art";
      groups() {
        return this.group_by(
          (card) => card.card?.artist_ids,
          (id, card) => {
            let name = null;
            const face = card.faces().find((face2) => this.match_face(face2, id));
            name ??= face?.face?.artist ?? face?.card?.artist;
            const index = card.card.artist_ids.indexOf(id);
            if (index >= 0) name ??= card.card.artist.split(/\s*&\s*/g)[index];
            return {
              name,
              value: id
            };
          }
        );
      }
      match_face(face, id) {
        return face.face?.artist_id === id;
      }
    };
  }
});

// card-classifier/type-primary.ts
var TypePrimary;
var init_type_primary = __esm({
  "card-classifier/type-primary.ts"() {
    init_card_classifier();
    init_group();
    init_type();
    TypePrimary = class _TypePrimary extends CardClassifier {
      static name = "Type - Primary";
      static PRIMARY_TYPE_ORDER = [
        "Token",
        "Land",
        "Planeswalker",
        "Creature",
        "Battle",
        "Artifact",
        "Enchantment",
        "Instant",
        "Sorcery"
      ];
      split_by_face = true;
      static primary_type(card) {
        return _TypePrimary.PRIMARY_TYPE_ORDER.find((type) => card.is_card_type(type)) ?? card.card_types()[0];
      }
      groups() {
        return this.group_by_face(
          (face) => _TypePrimary.primary_type(face),
          void 0,
          Object.fromEntries(Type.CARD_TYPE_ORDER.map((type) => [
            type,
            new Group({
              name: type,
              value: type,
              ...Type.TYPE_GROUPS[type] ?? {}
            })
          ]))
        );
      }
      match_face(face, type) {
        return face.is_card_type(type);
      }
      compare(a, b) {
        return this.compare_card_index(
          a,
          b,
          (face) => _TypePrimary.primary_type(face),
          Type.CARD_TYPE_ORDER
        );
      }
    };
  }
});

// history/deck-edit-field.ts
var DeckEditField;
var init_deck_edit_field = __esm({
  "history/deck-edit-field.ts"() {
    init_action();
    init_deck();
    init_deck_view();
    DeckEditField = class _DeckEditField extends Action {
      constructor(field, value) {
        super();
        this.field = field;
        this.value = value;
      }
      field;
      value;
      deck = Deck.CURRENT;
      old_value;
      message() {
        return `Set deck ${this.field} to ${this.value}`;
      }
      execute() {
        const { deck, field, value } = this;
        this.old_value = Deck.CURRENT[field];
        deck[field] = value;
        deck.render_hooks();
        if (field === "game") {
          deck.load(() => DeckView.render(deck));
        }
      }
      reverse() {
        return new _DeckEditField(
          this.field,
          this.old_value
        );
      }
      is_noop() {
        const { field, value } = this;
        return value === Deck.CURRENT[field];
      }
    };
  }
});

// ui/deck/deck-panel.ts
var DeckPanel;
var init_deck_panel = __esm({
  "ui/deck/deck-panel.ts"() {
    init_xml();
    init_deck_view();
    init_type();
    init_color2();
    init_color_identity();
    init_mana_value();
    init_set_classifier();
    init_rarity();
    init_tag2();
    init_name();
    init_price();
    init_rank();
    init_card_classifier();
    init_subtype();
    init_keyword();
    init_artist();
    init_type_primary();
    init_card_panel();
    init_panel();
    init_deck();
    init_deck_card();
    init_dropdown();
    init_deck_edit_field();
    init_format();
    init_game();
    init_language();
    init_localisation();
    DeckPanel = class extends Panel {
      static id = "deck-panel";
      static CARD_GROUPINGS = [
        CardClassifier,
        SetClassifier,
        Rarity,
        Type,
        TypePrimary,
        Subtype,
        Color3,
        ColorIdentity,
        ManaValue,
        Artist,
        Keyword,
        Tag2
      ];
      static CARD_ORDERINGS = [
        CardClassifier,
        Name,
        SetClassifier,
        Rarity,
        TypePrimary,
        Color3,
        ColorIdentity,
        PriceUSD,
        PriceEUR,
        PriceTIX,
        ManaValue,
        RankEDHREC,
        RankPenny
      ];
      static initialise() {
        HTML.button({
          id: "deck-collapse",
          onclick: () => this.toggle()
        });
        HTML.button({
          id: "deck-upload",
          onclick: () => file_input.click()
        });
        HTML.button({
          id: "deck-download",
          onclick: () => {
            console.log(Deck.CURRENT.to_string());
            DeckCard.CACHE.dump();
          }
        });
        new Dropdown(
          {
            id: "language",
            value: CURRENT_LANGUAGE.code().toUpperCase(),
            data_alignment: "top-left",
            onoptionfocus: ({ value }, input) => {
              change_language(value);
              input.style.width = `${value.code().length}ch`;
            }
          },
          Language.all().map((language) => ({
            label: `${language.code().toUpperCase()} - ${localise(language.l10n_key(), language)}`,
            input_value: language.code().toUpperCase(),
            value: language
          }))
        );
        HTML.h2({
          id: "deck-title",
          contenteditable: true,
          onblur: (element) => DeckEditField.do("title", element.innerText),
          onkeydown: (element, event) => {
            if (event.key === "Enter") {
              element.blur();
              event.preventDefault();
            }
          }
        });
        const file_input = HTML.input({
          id: "deck-file-input",
          oninput: (input) => {
            const file = input.files[0];
            const [title] = file.name.split(".");
            this.update();
            file.text().then((input2) => Deck.load_current(input2, title)).then(() => DeckCard.CACHE.dump());
          }
        });
        HTML.input({
          id: "by-zone",
          onchange: (input) => {
            DeckView.BY_ZONE = input.checked;
            DeckView.render();
          }
        });
        new Dropdown(
          {
            id: "group-by",
            value: DeckView.ORDERING.name,
            readonly: true,
            onoptionfocus: ({ value }) => {
              DeckView.GROUPING = value;
              DeckView.render();
            }
          },
          this.CARD_GROUPINGS.map((grouping) => ({
            label: grouping.name,
            value: grouping
          }))
        );
        new Dropdown(
          {
            id: "order-by",
            value: DeckView.ORDERING.name,
            readonly: true,
            onoptionfocus: ({ value }) => {
              DeckView.ORDERING = value;
              DeckView.render();
            }
          },
          this.CARD_ORDERINGS.map((ordering) => ({
            label: ordering.name,
            value: ordering
          }))
        );
        new Dropdown(
          {
            id: "deck-format",
            value: "",
            ...data_l10n_value(Deck.CURRENT.format?.l10n_key()),
            readonly: true,
            onoptionfocus: ({ value }) => DeckEditField.do("format", value)
          },
          [
            {
              l10n: "unspecified",
              value: null,
              input_value: "",
              discouraged: true
            },
            ...Format.all().map((format) => ({
              l10n: format.l10n_key(),
              value: format
            }))
          ]
        );
        new Dropdown(
          {
            id: "deck-game",
            value: "",
            ...data_l10n_value(Deck.CURRENT.game?.l10n_key()),
            readonly: true,
            onoptionfocus: ({ value }) => DeckEditField.do("game", value)
          },
          [
            {
              l10n: "unspecified",
              value: null,
              input_value: "",
              discouraged: true
            },
            ...Game.all().map((game) => ({
              l10n: game.l10n_key(),
              value: game
            }))
          ]
        );
      }
      static update() {
        HTML.h2({ id: "deck-title" }, Deck.CURRENT.title);
        HTML.h2({ id: "deck-format", value: Deck.CURRENT.format?.name ?? "" });
        HTML.h2({ id: "deck-game", value: Deck.CURRENT.game?.name ?? "" });
        for (let i = 0; i < Deck.CURRENT.length; i++) {
          const url = Deck.CURRENT[i].display_face().face?.image_uris?.art;
          if (url) {
            HTML.div({
              id: "background",
              style: {
                "--card-image-url": `url(${url})`
              }
            });
            break;
          }
        }
      }
      static open() {
        if (window.innerWidth < 848) {
          CardPanel.close();
        }
        super.open();
        this.update();
      }
    };
  }
});

// ui/initialise-ui.ts
var initialise_ui_exports = {};
__export(initialise_ui_exports, {
  initialise_ui: () => initialise_ui
});
function initialise_ui() {
  Search.initialise();
  DeckPanel.initialise();
}
var init_initialise_ui = __esm({
  "ui/initialise-ui.ts"() {
    init_deck_panel();
    init_search();
  }
});

// main.js
var require_main = __commonJS({
  "main.js"(exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    var initialise_ui_1 = (init_initialise_ui(), __toCommonJS(initialise_ui_exports));
    var deck_1 = (init_deck(), __toCommonJS(deck_exports));
    var storage_1 = (init_storage(), __toCommonJS(storage_exports));
    (0, initialise_ui_1.initialise_ui)();
    storage_1.Storage.load_deck();
    if (deck_1.Deck.CURRENT.length === 0) {
      deck_1.Deck.load_current(`
        Lightning Bolt
        Grizzly Bears *F*
        Etali, Primal Conqueror *ET*
    `);
    }
  }
});
export default require_main();
