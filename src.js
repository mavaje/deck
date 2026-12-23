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
        } else if (element instanceof HTMLElement && key.startsWith("data-")) {
          const data_key = key.slice(5).replaceAll(/-./g, (s) => s[1].toUpperCase());
          element.dataset[data_key] = value;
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
function normalise(text, uppercase = false, strip = /[^\s\d\p{L}]/gu, separator = " ") {
  if (!text) return text;
  return (uppercase === null ? text : uppercase ? text.toUpperCase() : text.toLowerCase()).normalize("NFKD").replaceAll(strip, "").replaceAll(/^\s+|\s+$/g, "").replaceAll(/\s+/g, separator);
}
function preserve_case(target, template) {
  if (!target) return "";
  if (!template) return target;
  const first = template.charAt(0);
  const last = template.slice(-1);
  if (first === first.toLowerCase()) {
    return target.toLowerCase();
  } else if (last === last.toUpperCase()) {
    return target.toUpperCase();
  } else {
    return target;
  }
}
function title_case(text) {
  return text.replaceAll(/(?<!\p{L})\p{L}/gu, (c) => c.toUpperCase());
}
function match_case(target, template) {
  return preserve_case(title_case(target), template);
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
function ligate(text) {
  return text?.replaceAll(
    /ae(?=th[eé]r|rathi)/gi,
    (ae) => match_case("\xE6", ae)
  );
}
function format_collector_number(collector_number) {
  if (!collector_number) return collector_number;
  return collector_number.replaceAll(/\*/g, "\u2605").replaceAll(/\+/g, "\u2020").replaceAll(/\|/g, "\u03A6");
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
      dump(transform = (value) => value) {
        const sorted_data = {};
        Object.keys(this.data).sort().forEach((key) => {
          if (this.data[key] instanceof Promise) {
            this.data[key].then((value) => sorted_data[key] = transform(value));
          } else {
            sorted_data[key] = transform(this.data[key]);
          }
        });
        console.log(sorted_data);
      }
      dump_by(key, transform = (value) => value) {
        const sorted_data = {};
        Object.values(this.data).map((value) => [key(value), transform(value)]).filter(([key2]) => key2).sort(([a], [b]) => a < b ? -1 : 1).forEach(([key2, value]) => sorted_data[key2] = value);
        console.log(sorted_data);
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
      is_alchemy(code) {
        return /^y\d\d$/i.test(code);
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
      static prefix = "lang";
      static english = new _Language("English", ["en"]);
      static spanish = new _Language("Spanish", ["es", "sp"], { include_in_search: true });
      static french = new _Language("French", ["fr"], { include_in_search: true });
      static german = new _Language("German", ["de", "ge"], { include_in_search: true });
      static italian = new _Language("Italian", ["it"], { include_in_search: true });
      static portuguese = new _Language("Portuguese", ["pt"], { include_in_search: true });
      static korean = new _Language("Korean", ["ko", "kr"], { include_in_search: true, detector: /[\u1100-\u11FF\u3130-\u318F\uA960-\uA97F\uAC00-\uD7AF\uD7B0-\uD7FF]/ });
      static japanese = new _Language("Japanese", ["ja", "jp"], { include_in_search: true, detector: /[\u3040-\u309F\u30A0-\u30FA\u30FC-\u30FF\u31F0-\u31FF\uFF66-\uFF9F\u3005]/ });
      static russian = new _Language("Russian", ["ru", "rs"], { include_in_search: true, detector: /[\u0400-\u04FF]/ });
      static chinese_simplified = new _Language("Simplified Chinese", ["zhs", "cs"], { include_in_search: true, detector: /[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF\u{20000}-\u{3134F}]/u });
      static chinese_traditional = new _Language("Traditional Chinese", ["zht", "ct"], { include_in_search: true });
      static hebrew = new _Language("Hebrew", ["he"], { is_rtl: true, detector: /[\u0590-\u05FF\uFB1D-\uFB4F]/ });
      static latin = new _Language("Latin", ["la"]);
      static ancient_greek = new _Language("Ancient Greek", ["grc", "ag"], { detector: /[\u0370-\u03FF\u1F00-\u1FFF]/ });
      static arabic = new _Language("Arabic", ["ar"], { is_rtl: true, detector: /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/ });
      static sanskrit = new _Language("Sanskrit", ["sa"], { detector: /[\u0900-\u097F\uA8E0-\uA8FF\u1CD0-\u1CFF]/ });
      static phyrexian = new _Language("Phyrexian", ["ph"], { has_font: true, detector: /^\|/ });
      static quenya = new _Language("Quenya", ["qya"], { has_font: true, detector: /[\uE000-\uE07F]/ });
      static dwarvish = new _Language("Dwarvish", ["dw"], { detector: /[\u16A0-\u16FF\uE080-\uE0FF]/ });
      static klingon = new _Language("Klingon", ["tlh", "kl"], { detector: /[\uF8D0-\uF8FF]/ });
      static DEFAULT = this.english;
      include_in_search = false;
      is_rtl = false;
      has_font = false;
      detector = null;
      constructor(name, codes = [], config = {}) {
        super(name, codes);
        Object.assign(this, config);
      }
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
      }
      terms;
      static of(terms) {
        terms = terms.filter(Boolean);
        return terms.length > 1 ? new _Intersection(terms.flatMap((term) => term instanceof _Intersection ? term.terms : [term])) : terms[0] ?? null;
      }
      can_filter() {
        return this.terms.some((term) => term.can_filter());
      }
      filter(card) {
        return this.terms.filter((term) => term.can_filter()).every((term) => term.filter(card));
      }
      to_string() {
        return this.terms.map((term) => term.to_string(true)).filter(Boolean).join(" ");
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
      constructor(value, operator = ":", negate = false, key) {
        super();
        this.value = value;
        this.operator = operator;
        this.negate = negate;
        this.key = key;
        this.key ??= this.constructor.keys[0];
      }
      value;
      operator;
      negate;
      key;
      static keys;
      static operators = [":", "=", "!=", "<", ">", "<=", ">="];
      static default_operator = "=";
      current_operator() {
        return this.operator === ":" ? this.constructor.default_operator : this.operator;
      }
      compare(card_value) {
        if (is_nullish(card_value)) return false;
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
          this.negate ? "-" : "",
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
          return this.from_string(
            value,
            operator,
            Boolean(negate),
            key
          );
        }
        return null;
      }
      static from_string(value, operator, negate = false, key) {
        value = this.parse_value(value);
        return !is_nullish(value) ? new this(
          value,
          operator,
          negate,
          key
        ) : null;
      }
      static parse_value(value) {
        return value;
      }
      static strip_quotes(string) {
        const string_match = string.match(/^"(.+)"$/) ?? string.match(/^'(.+)'$/) ?? string.match(/^`(.+)`$/);
        return string_match?.[1] ?? string;
      }
    };
  }
});

// search/search-term/numeric-term.ts
var NumericTerm;
var init_numeric_term = __esm({
  "search/search-term/numeric-term.ts"() {
    init_search_term();
    NumericTerm = class extends SearchTerm {
      static parse_value(value) {
        return Number.parseFloat(value) || 0;
      }
    };
  }
});

// search/search-term/collector-number-term.ts
var CollectorNumberTerm;
var init_collector_number_term = __esm({
  "search/search-term/collector-number-term.ts"() {
    init_numeric_term();
    init_search_term();
    CollectorNumberTerm = class extends SearchTerm {
      static keys = ["cn", "number"];
      filter(card) {
        let collector_number = card.card?.collector_number ?? card.collector_number;
        if (this.current_operator() !== "=") {
          collector_number = NumericTerm.parse_value(collector_number);
        }
        return this.negate !== this.compare(collector_number);
      }
      value_string() {
        const { value } = this;
        return typeof value === "number" ? `${value}` : `"${value}"`;
      }
      static parse_value(value) {
        return /\D/.test(value) ? value : NumericTerm.parse_value(value);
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

// localisation/english.ts
var en;
var init_english = __esm({
  "localisation/english.ts"() {
    en = {
      "artist": "Artist",
      "artist.none": "No Art",
      "by-zone": "By Zone",
      "card-name": "Card Name",
      "collector-number": "Collector Number",
      "color": "Color",
      "color-identity": "Color Identity",
      "color.c": "Colorless",
      "color.w": "White",
      "color.u": "Blue",
      "color.b": "Black",
      "color.r": "Red",
      "color.g": "Green",
      "color.wu": "White & Blue",
      "color.ub": "Blue & Black",
      "color.br": "Black & Red",
      "color.rg": "Red & Green",
      "color.gw": "Green & White",
      "color.wb": "White & Black",
      "color.ur": "Blue & Red",
      "color.bg": "Black & Green",
      "color.rw": "Red & White",
      "color.gu": "Green & Blue",
      "color.wub": "White, Blue & Black",
      "color.ubr": "Blue, Black & Red",
      "color.brg": "Black, Red & Green",
      "color.rgw": "Red, Green & White",
      "color.gwu": "Green, White & Blue",
      "color.wbg": "White, Black & Green",
      "color.urw": "Blue, Red & White",
      "color.bgu": "Black, Green & Blue",
      "color.rwb": "Red, White & Black",
      "color.gur": "Green, Blue & Red",
      "color.ubrg": "Non-White",
      "color.brgw": "Non-Blue",
      "color.rgwu": "Non-Black",
      "color.gwub": "Non-Red",
      "color.wubr": "Non-Green",
      "color.wubrg": "Five-Color",
      "color.gold": "Gold",
      "color.pink": "Pink",
      "compact-mode": "Compact Mode",
      "compact-mode.desc": "Orient all cards the same way, even if the text is sideways",
      "condition": "Condition",
      "cond.nm": "Near Mint",
      "cond.sl": "Slightly Played",
      "cond.mp": "Medium Played",
      "cond.hp": "Heavily Played",
      "delete": "Delete",
      "error.card.unavailable": "This card is not available in {game}",
      "error.card.banned": "This card is banned in {format}",
      "error.card.not-legal": "This card is not legal in {format}",
      "error.deck.too-few-cards": "Your deck must have at least {min} cards in {format}",
      "error.deck.too-many-cards": "Your deck can't have more than {max} cards in {format}",
      "error.zone.too-few-cards": "Your {zone} must have at least {min} cards",
      "error.zone.too-many-cards": "Your {zone} can't have more than {max} cards",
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
      "format.standard_brawl": "Standard Brawl",
      "format.brawl": "Brawl",
      "format.competitive_brawl": "Competitive Brawl",
      "format.alchemy": "Alchemy",
      "format.pauper_commander": "Pauper Commander",
      "format.duel": "Duel Commander",
      "format.oldschool": "Old School 93/94",
      "format.premodern": "Premodern",
      "format.predh": "PreDH",
      "format.tlr": "Tiny Leaders: Reborn",
      "format.kitchen_table": "Kitchen Table",
      "format.kitchen_commander": "Kitchen Commander",
      "game": "Game",
      "game.paper": "Paper",
      "game.mtgo": "Magic Online",
      "game.arena": "Arena",
      "group-by": "Group By",
      "import": "Import",
      "keyword": "Keyword",
      "keyword.none": "No Keywords",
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
      "mtg.land": "Land",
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
      "mtg.ikoria-triome": "Ikoria Triome",
      "mtg.indatha": "Indatha",
      "mtg.raugrin": "Raugrin",
      "mtg.zagoth": "Zagoth",
      "mtg.savai": "Savai",
      "mtg.ketria": "Ketria",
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
      "new-deck": "New Deck",
      "name": "Name",
      "name-overlays": "Name Overlays",
      "name-overlays.desc": "Show card names where the card name isn't visible",
      "none": "None",
      "number": "Number",
      "order-by": "Order By",
      "price": "Price",
      "price.usd": "Price - USD",
      "price.eur": "Price - EUR",
      "price.tix": "Price - TIX",
      "print": "Printing",
      "print.find": "Find Printings",
      "print.clear": "Reset Printing",
      "quantity": "Quantity",
      "quantity.increment": "Increase Quantity",
      "quantity.decrement": "Decrease Quantity",
      "rank": "Rank",
      "rank.edhrec": "Rank - EDHREC",
      "rank.penny": "Rank - Penny Dreadful",
      "rarity": "Rarity",
      "rarity.common": "Common",
      "rarity.uncommon": "Uncommon",
      "rarity.rare": "Rare",
      "rarity.mythic": "Mythic Rare",
      "rarity.special": "Special",
      "rarity.bonus": "Bonus",
      "scryfall": "Scryfall",
      "scryfall.open": "Open in Scryfall",
      "search": "Search",
      "search.reset": "Reset Search",
      "search.clear": "Clear Search",
      "set": "Set",
      "show-quantity": "Show Quantities",
      "show-quantity.desc": "Collapse multiple cards into one and show a count",
      "tag": "Tag",
      "tag.none": "Untagged",
      "tag.add": "Add a Tag",
      "tags": "Tags",
      "type": "Type",
      "type.all-creature": "All Creature Types",
      "type.all-land": "All Land Types",
      "type.primary": "Primary Type",
      "type.sub": "Subtype",
      "unknown": "Unknown",
      "unspecified": "Unspecified",
      "zone": "Zone",
      "zone.vanguard": "Vanguard",
      "zone.conspiracy": "Conspiracy",
      "zone.hero": "Hero",
      "zone.cmdr": "Commander",
      "zone.oathbreaker": "Oathbreaker",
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

// localisation/spanish.ts
var es;
var init_spanish = __esm({
  "localisation/spanish.ts"() {
    es = {
      "artist": "Artista",
      "artist.none": "Sin ilustraci\xF3n",
      "by-zone": "Por zona",
      "card-name": "Nombre de carta",
      "collector-number": "N\xFAmero de coleccionista",
      "color": "Color",
      "color-identity": "Identidad de color",
      "color.c": "Incoloro",
      "color.w": "Blanco",
      "color.u": "Azul",
      "color.b": "Negro",
      "color.r": "Rojo",
      "color.g": "Verde",
      "color.wu": "Blanco y azul",
      "color.ub": "Azul y negro",
      "color.br": "Negro y rojo",
      "color.rg": "Rojo y verde",
      "color.gw": "Verde y blanco",
      "color.wb": "Blanco y negro",
      "color.ur": "Azul y rojo",
      "color.bg": "Negro y verde",
      "color.rw": "Rojo y blanco",
      "color.gu": "Verde y azul",
      "color.wub": "Blanco, azul y negro",
      "color.ubr": "Azul, negro y rojo",
      "color.brg": "Negro, rojo y verde",
      "color.rgw": "Rojo, verde y blanco",
      "color.gwu": "Verde, blanco y azul",
      "color.wbg": "Blanco, negro y verde",
      "color.urw": "Azul, rojo y blanco",
      "color.bgu": "Negro, verde y azul",
      "color.rwb": "Rojo, blanco y negro",
      "color.gur": "Verde, azul y rojo",
      "color.ubrg": "Sin blanco",
      "color.brgw": "Sin azul",
      "color.rgwu": "Sin negro",
      "color.gwub": "Sin rojo",
      "color.wubr": "Sin verde",
      "color.wubrg": "Cinco colores",
      "color.gold": "Dorado",
      "color.pink": "Rosa",
      "compact-mode": "Modo compacto",
      "compact-mode.desc": "Orientar todas las cartas igual, aunque el texto quede de lado",
      "condition": "Estado",
      "cond.nm": "Casi nueva",
      "cond.sl": "Ligeramente jugada",
      "cond.mp": "Moderadamente jugada",
      "cond.hp": "Muy jugada",
      "delete": "Eliminar",
      "error.card.unavailable": "Esta carta no est\xE1 disponible en {game}",
      "error.card.banned": "Esta carta est\xE1 prohibida en {format}",
      "error.card.not-legal": "Esta carta no es legal en {format}",
      "error.deck.too-few-cards": "Tu mazo debe tener al menos {min} cartas en {format}",
      "error.deck.too-many-cards": "Tu mazo no puede tener m\xE1s de {max} cartas en {format}",
      "error.zone.too-few-cards": "Tu {zone} debe tener al menos {min} cartas",
      "error.zone.too-many-cards": "Tu {zone} no puede tener m\xE1s de {max} cartas",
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
      "format.standard_brawl": "Brawl Est\xE1ndar",
      "format.brawl": "Brawl",
      "format.competitive_brawl": "Brawl competitivo",
      "format.alchemy": "Alquimia",
      "format.pauper_commander": "Pauper Commander",
      "format.duel": "Duel Commander",
      "format.oldschool": "Old School 93/94",
      "format.premodern": "Premodern",
      "format.predh": "PreDH",
      "format.tlr": "Tiny Leaders: Reborn",
      "format.kitchen_table": "Mesa de cocina",
      "format.kitchen_commander": "Commander de cocina",
      "game": "Plataforma",
      "game.paper": "Papel",
      "game.mtgo": "Magic Online",
      "game.arena": "Arena",
      "group-by": "Agrupar por",
      "import": "Importar",
      "keyword": "Palabra clave",
      "keyword.none": "Sin palabras clave",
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
      "mtg.land": "Tierra",
      "mtg.ravnica-guild": "Gremio de R\xE1vnica",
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
      "mtg.ikoria-triome": "Trioma de Ikoria",
      "mtg.indatha": "Indatha",
      "mtg.raugrin": "Raugrin",
      "mtg.zagoth": "Zagoth",
      "mtg.savai": "Sav\xE1i",
      "mtg.ketria": "Ketria",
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
      "new-deck": "Nuevo mazo",
      "name": "Nombre",
      "name-overlays": "Nombres superpuestos",
      "name-overlays.desc": "Mostrar el nombre de la carta cuando no se ve",
      "none": "Ninguno",
      "number": "N\xFAmero",
      "order-by": "Ordenar por",
      "price": "Precio",
      "price.usd": "Precio - USD",
      "price.eur": "Precio - EUR",
      "price.tix": "Precio - TIX",
      "print": "Impresi\xF3n",
      "print.find": "Buscar impresiones",
      "print.clear": "Restablecer impresi\xF3n",
      "quantity": "Cantidad",
      "quantity.increment": "Aumentar cantidad",
      "quantity.decrement": "Reducir cantidad",
      "rank": "Clasificaci\xF3n",
      "rank.edhrec": "Clasificaci\xF3n - EDHREC",
      "rank.penny": "Clasificaci\xF3n - Penny Dreadful",
      "rarity": "Rareza",
      "rarity.common": "Com\xFAn",
      "rarity.uncommon": "Infrecuente",
      "rarity.rare": "Rara",
      "rarity.mythic": "Rara m\xEDtica",
      "rarity.special": "Especial",
      "rarity.bonus": "Adicional",
      "search": "Buscar",
      "search.reset": "Restablecer b\xFAsqueda",
      "search.clear": "Borrar b\xFAsqueda",
      "set": "Edici\xF3n",
      "show-quantity": "Mostrar cantidades",
      "show-quantity.desc": "Agrupar las copias en una sola carta y mostrar la cantidad",
      "tag": "Etiqueta",
      "tag.none": "Sin etiqueta",
      "tag.add": "A\xF1adir etiqueta",
      "tags": "Etiquetas",
      "type": "Tipo",
      "type.all-creature": "Todos los tipos de criatura",
      "type.all-land": "Todos los tipos de tierra",
      "type.primary": "Tipo principal",
      "type.sub": "Subtipo",
      "unknown": "Desconocido",
      "unspecified": "Sin especificar",
      "zone": "Zona",
      "zone.vanguard": "Vanguardia",
      "zone.conspiracy": "Conspiraci\xF3n",
      "zone.hero": "H\xE9roe",
      "zone.cmdr": "Comandante",
      "zone.oathbreaker": "Rompejuramentos",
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

// localisation/french.ts
var fr;
var init_french = __esm({
  "localisation/french.ts"() {
    fr = {
      "artist": "Artiste",
      "artist.none": "Sans illustration",
      "by-zone": "Par zone",
      "card-name": "Nom de carte",
      "collector-number": "Num\xE9ro de collection",
      "color": "Couleur",
      "color-identity": "Identit\xE9 couleur",
      "color.c": "Incolore",
      "color.w": "Blanc",
      "color.u": "Bleu",
      "color.b": "Noir",
      "color.r": "Rouge",
      "color.g": "Vert",
      "color.wu": "Blanc et bleu",
      "color.ub": "Bleu et noir",
      "color.br": "Noir et rouge",
      "color.rg": "Rouge et vert",
      "color.gw": "Vert et blanc",
      "color.wb": "Blanc et noir",
      "color.ur": "Bleu et rouge",
      "color.bg": "Noir et vert",
      "color.rw": "Rouge et blanc",
      "color.gu": "Vert et bleu",
      "color.wub": "Blanc, bleu et noir",
      "color.ubr": "Bleu, noir et rouge",
      "color.brg": "Noir, rouge et vert",
      "color.rgw": "Rouge, vert et blanc",
      "color.gwu": "Vert, blanc et bleu",
      "color.wbg": "Blanc, noir et vert",
      "color.urw": "Bleu, rouge et blanc",
      "color.bgu": "Noir, vert et bleu",
      "color.rwb": "Rouge, blanc et noir",
      "color.gur": "Vert, bleu et rouge",
      "color.ubrg": "Sans blanc",
      "color.brgw": "Sans bleu",
      "color.rgwu": "Sans noir",
      "color.gwub": "Sans rouge",
      "color.wubr": "Sans vert",
      "color.wubrg": "Cinq couleurs",
      "color.gold": "Dor\xE9",
      "color.pink": "Rose",
      "compact-mode": "Mode compact",
      "compact-mode.desc": "Orienter toutes les cartes dans le m\xEAme sens, m\xEAme si le texte est de c\xF4t\xE9",
      "condition": "\xC9tat",
      "cond.nm": "Quasi neuve",
      "cond.sl": "L\xE9g\xE8rement jou\xE9e",
      "cond.mp": "Moyennement jou\xE9e",
      "cond.hp": "Tr\xE8s jou\xE9e",
      "delete": "Supprimer",
      "error.card.unavailable": "Cette carte n'est pas disponible sur {game}",
      "error.card.banned": "Cette carte est bannie en {format}",
      "error.card.not-legal": "Cette carte n'est pas l\xE9gale en {format}",
      "error.deck.too-few-cards": "Votre deck doit contenir au moins {min} cartes en {format}",
      "error.deck.too-many-cards": "Votre deck ne peut pas contenir plus de {max} cartes en {format}",
      "error.zone.too-few-cards": "Votre {zone} doit contenir au moins {min} cartes",
      "error.zone.too-many-cards": "Votre {zone} ne peut pas contenir plus de {max} cartes",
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
      "format.standard_brawl": "Brawl Standard",
      "format.brawl": "Brawl",
      "format.competitive_brawl": "Brawl comp\xE9titif",
      "format.alchemy": "Alchimie",
      "format.pauper_commander": "Pauper Commander",
      "format.duel": "Duel Commander",
      "format.oldschool": "Old School 93/94",
      "format.premodern": "Premodern",
      "format.predh": "PreDH",
      "format.tlr": "Tiny Leaders: Reborn",
      "format.kitchen_table": "Table de cuisine",
      "format.kitchen_commander": "Commander de cuisine",
      "game": "Plateforme",
      "game.paper": "Papier",
      "game.mtgo": "Magic Online",
      "game.arena": "Arena",
      "group-by": "Grouper par",
      "import": "Importer",
      "keyword": "Mot-cl\xE9",
      "keyword.none": "Sans mot-cl\xE9",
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
      "mtg.land": "Terrain",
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
      "mtg.strixhaven-college": "Coll\xE8ge de Strixhaven",
      "mtg.silverquill": "Plumargent",
      "mtg.prismari": "Prismari",
      "mtg.witherbloom": "Flestrefleur",
      "mtg.lorehold": "Forsapience",
      "mtg.quandrix": "Quandrix",
      "mtg.hexhaven-college": "Coll\xE8ge de Hexhaven",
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
      "mtg.ikoria-triome": "Triome d'Ikoria",
      "mtg.indatha": "Indatha",
      "mtg.raugrin": "Raugrin",
      "mtg.zagoth": "Zagoth",
      "mtg.savai": "Sava\xEF",
      "mtg.ketria": "Ketria",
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
      "new-deck": "Nouveau deck",
      "name": "Nom",
      "name-overlays": "Noms superpos\xE9s",
      "name-overlays.desc": "Afficher le nom de la carte quand il n'est pas visible",
      "none": "Aucun",
      "number": "Num\xE9ro",
      "order-by": "Trier par",
      "price": "Prix",
      "price.usd": "Prix - USD",
      "price.eur": "Prix - EUR",
      "price.tix": "Prix - TIX",
      "print": "Impression",
      "print.find": "Trouver les impressions",
      "print.clear": "R\xE9initialiser l'impression",
      "quantity": "Quantit\xE9",
      "quantity.increment": "Augmenter la quantit\xE9",
      "quantity.decrement": "Diminuer la quantit\xE9",
      "rank": "Classement",
      "rank.edhrec": "Classement - EDHREC",
      "rank.penny": "Classement - Penny Dreadful",
      "rarity": "Raret\xE9",
      "rarity.common": "Commune",
      "rarity.uncommon": "Inhabituelle",
      "rarity.rare": "Rare",
      "rarity.mythic": "Rare mythique",
      "rarity.special": "Sp\xE9ciale",
      "rarity.bonus": "Bonus",
      "search": "Rechercher",
      "search.reset": "R\xE9initialiser la recherche",
      "search.clear": "Effacer la recherche",
      "set": "Extension",
      "show-quantity": "Afficher les quantit\xE9s",
      "show-quantity.desc": "Regrouper les exemplaires en une seule carte et afficher le nombre",
      "tag": "\xC9tiquette",
      "tag.none": "Sans \xE9tiquette",
      "tag.add": "Ajouter une \xE9tiquette",
      "tags": "\xC9tiquettes",
      "type": "Type",
      "type.all-creature": "Tous les types de cr\xE9ature",
      "type.all-land": "Tous les types de terrain",
      "type.primary": "Type principal",
      "type.sub": "Sous-type",
      "unknown": "Inconnu",
      "unspecified": "Non sp\xE9cifi\xE9",
      "zone": "Zone",
      "zone.vanguard": "Avant-garde",
      "zone.conspiracy": "Conspiration",
      "zone.hero": "H\xE9ros",
      "zone.cmdr": "Commandant",
      "zone.oathbreaker": "Briseur de serment",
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

// localisation/german.ts
var de;
var init_german = __esm({
  "localisation/german.ts"() {
    de = {
      "artist": "K\xFCnstler",
      "artist.none": "Ohne Illustration",
      "by-zone": "Nach Zone",
      "card-name": "Kartenname",
      "collector-number": "Sammlernummer",
      "color": "Farbe",
      "color-identity": "Farbidentit\xE4t",
      "color.c": "Farblos",
      "color.w": "Wei\xDF",
      "color.u": "Blau",
      "color.b": "Schwarz",
      "color.r": "Rot",
      "color.g": "Gr\xFCn",
      "color.wu": "Wei\xDF-Blau",
      "color.ub": "Blau-Schwarz",
      "color.br": "Schwarz-Rot",
      "color.rg": "Rot-Gr\xFCn",
      "color.gw": "Gr\xFCn-Wei\xDF",
      "color.wb": "Wei\xDF-Schwarz",
      "color.ur": "Blau-Rot",
      "color.bg": "Schwarz-Gr\xFCn",
      "color.rw": "Rot-Wei\xDF",
      "color.gu": "Gr\xFCn-Blau",
      "color.wub": "Wei\xDF-Blau-Schwarz",
      "color.ubr": "Blau-Schwarz-Rot",
      "color.brg": "Schwarz-Rot-Gr\xFCn",
      "color.rgw": "Rot-Gr\xFCn-Wei\xDF",
      "color.gwu": "Gr\xFCn-Wei\xDF-Blau",
      "color.wbg": "Wei\xDF-Schwarz-Gr\xFCn",
      "color.urw": "Blau-Rot-Wei\xDF",
      "color.bgu": "Schwarz-Gr\xFCn-Blau",
      "color.rwb": "Rot-Wei\xDF-Schwarz",
      "color.gur": "Gr\xFCn-Blau-Rot",
      "color.ubrg": "Nicht-Wei\xDF",
      "color.brgw": "Nicht-Blau",
      "color.rgwu": "Nicht-Schwarz",
      "color.gwub": "Nicht-Rot",
      "color.wubr": "Nicht-Gr\xFCn",
      "color.wubrg": "F\xFCnffarbig",
      "color.gold": "Gold",
      "color.pink": "Rosa",
      "compact-mode": "Kompaktmodus",
      "compact-mode.desc": "Alle Karten gleich ausrichten, auch wenn der Text seitlich steht",
      "condition": "Zustand",
      "cond.nm": "Nahezu neuwertig",
      "cond.sl": "Leicht bespielt",
      "cond.mp": "M\xE4\xDFig bespielt",
      "cond.hp": "Stark bespielt",
      "delete": "L\xF6schen",
      "error.card.unavailable": "Diese Karte ist auf {game} nicht verf\xFCgbar",
      "error.card.banned": "Diese Karte ist in {format} verboten",
      "error.card.not-legal": "Diese Karte ist in {format} nicht legal",
      "error.deck.too-few-cards": "Dein Deck muss in {format} mindestens {min} Karten enthalten",
      "error.deck.too-many-cards": "Dein Deck darf in {format} h\xF6chstens {max} Karten enthalten",
      "error.zone.too-few-cards": "In \u201E{zone}\u201C m\xFCssen mindestens {min} Karten sein",
      "error.zone.too-many-cards": "In \u201E{zone}\u201C d\xFCrfen h\xF6chstens {max} Karten sein",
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
      "format.standard_brawl": "Standard-Brawl",
      "format.brawl": "Brawl",
      "format.competitive_brawl": "Kompetitives Brawl",
      "format.alchemy": "Alchemy",
      "format.pauper_commander": "Pauper Commander",
      "format.duel": "Duel Commander",
      "format.oldschool": "Old School 93/94",
      "format.premodern": "Premodern",
      "format.predh": "PreDH",
      "format.tlr": "Tiny Leaders: Reborn",
      "format.kitchen_table": "K\xFCchentisch",
      "format.kitchen_commander": "K\xFCchentisch-Commander",
      "game": "Plattform",
      "game.paper": "Papier",
      "game.mtgo": "Magic Online",
      "game.arena": "Arena",
      "group-by": "Gruppieren nach",
      "import": "Importieren",
      "keyword": "Schl\xFCsselwort",
      "keyword.none": "Keine Schl\xFCsselw\xF6rter",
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
      "mtg.land": "Land",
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
      "mtg.hexhaven-college": "Hexhaven-Fakult\xE4t",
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
      "mtg.ikoria-triome": "Ikoria-Triom",
      "mtg.indatha": "Indatha",
      "mtg.raugrin": "Raugrin",
      "mtg.zagoth": "Zagoth",
      "mtg.savai": "Savai",
      "mtg.ketria": "Ketria",
      "mtg.apocalypse-wedge": "Apokalypse-Keil",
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
      "mtg.glint-eye": "Glitzeraugen",
      "mtg.dune-brood": "D\xFCnenbr\xFCter",
      "mtg.ink-treader": "Tintenspur",
      "mtg.witch-maw": "Hexenmaul",
      "new-deck": "Neues Deck",
      "name": "Name",
      "name-overlays": "Namen einblenden",
      "name-overlays.desc": "Kartennamen anzeigen, wo der Name nicht sichtbar ist",
      "none": "Keine",
      "number": "Nummer",
      "order-by": "Sortieren nach",
      "price": "Preis",
      "price.usd": "Preis - USD",
      "price.eur": "Preis - EUR",
      "price.tix": "Preis - TIX",
      "print": "Druck",
      "print.find": "Drucke finden",
      "print.clear": "Druck zur\xFCcksetzen",
      "quantity": "Anzahl",
      "quantity.increment": "Anzahl erh\xF6hen",
      "quantity.decrement": "Anzahl verringern",
      "rank": "Rang",
      "rank.edhrec": "Rang - EDHREC",
      "rank.penny": "Rang - Penny Dreadful",
      "rarity": "Seltenheit",
      "rarity.common": "H\xE4ufig",
      "rarity.uncommon": "Nicht ganz so h\xE4ufig",
      "rarity.rare": "Selten",
      "rarity.mythic": "Sagenhaft selten",
      "rarity.special": "Spezial",
      "rarity.bonus": "Bonus",
      "search": "Suchen",
      "search.reset": "Suche zur\xFCcksetzen",
      "search.clear": "Suche leeren",
      "set": "Set",
      "show-quantity": "Anzahl anzeigen",
      "show-quantity.desc": "Mehrere Exemplare zu einer Karte zusammenfassen und die Anzahl anzeigen",
      "tag": "Tag",
      "tag.none": "Ohne Tag",
      "tag.add": "Tag hinzuf\xFCgen",
      "tags": "Tags",
      "type": "Typ",
      "type.all-creature": "Alle Kreaturentypen",
      "type.all-land": "Alle Landtypen",
      "type.primary": "Haupttyp",
      "type.sub": "Untertyp",
      "unknown": "Unbekannt",
      "unspecified": "Nicht angegeben",
      "zone": "Zone",
      "zone.vanguard": "Vanguard",
      "zone.conspiracy": "Verschw\xF6rung",
      "zone.hero": "Held",
      "zone.cmdr": "Kommandeur",
      "zone.oathbreaker": "Eidbrecher",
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

// localisation/italian.ts
var it;
var init_italian = __esm({
  "localisation/italian.ts"() {
    it = {
      "artist": "Artista",
      "artist.none": "Senza illustrazione",
      "by-zone": "Per zona",
      "card-name": "Nome carta",
      "collector-number": "Numero di collezione",
      "color": "Colore",
      "color-identity": "Identit\xE0 di colore",
      "color.c": "Incolore",
      "color.w": "Bianco",
      "color.u": "Blu",
      "color.b": "Nero",
      "color.r": "Rosso",
      "color.g": "Verde",
      "color.wu": "Bianco e blu",
      "color.ub": "Blu e nero",
      "color.br": "Nero e rosso",
      "color.rg": "Rosso e verde",
      "color.gw": "Verde e bianco",
      "color.wb": "Bianco e nero",
      "color.ur": "Blu e rosso",
      "color.bg": "Nero e verde",
      "color.rw": "Rosso e bianco",
      "color.gu": "Verde e blu",
      "color.wub": "Bianco, blu e nero",
      "color.ubr": "Blu, nero e rosso",
      "color.brg": "Nero, rosso e verde",
      "color.rgw": "Rosso, verde e bianco",
      "color.gwu": "Verde, bianco e blu",
      "color.wbg": "Bianco, nero e verde",
      "color.urw": "Blu, rosso e bianco",
      "color.bgu": "Nero, verde e blu",
      "color.rwb": "Rosso, bianco e nero",
      "color.gur": "Verde, blu e rosso",
      "color.ubrg": "Senza bianco",
      "color.brgw": "Senza blu",
      "color.rgwu": "Senza nero",
      "color.gwub": "Senza rosso",
      "color.wubr": "Senza verde",
      "color.wubrg": "Cinque colori",
      "color.gold": "Oro",
      "color.pink": "Rosa",
      "compact-mode": "Modalit\xE0 compatta",
      "compact-mode.desc": "Orienta tutte le carte allo stesso modo, anche se il testo risulta di lato",
      "condition": "Condizione",
      "cond.nm": "Quasi perfetta",
      "cond.sl": "Leggermente giocata",
      "cond.mp": "Mediamente giocata",
      "cond.hp": "Molto giocata",
      "delete": "Elimina",
      "error.card.unavailable": "Questa carta non \xE8 disponibile su {game}",
      "error.card.banned": "Questa carta \xE8 bandita in {format}",
      "error.card.not-legal": "Questa carta non \xE8 legale in {format}",
      "error.deck.too-few-cards": "Il tuo mazzo deve contenere almeno {min} carte in {format}",
      "error.deck.too-many-cards": "Il tuo mazzo non pu\xF2 contenere pi\xF9 di {max} carte in {format}",
      "error.zone.too-few-cards": "{zone} deve contenere almeno {min} carte",
      "error.zone.too-many-cards": "{zone} non pu\xF2 contenere pi\xF9 di {max} carte",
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
      "format.standard_brawl": "Brawl Standard",
      "format.brawl": "Brawl",
      "format.competitive_brawl": "Brawl competitivo",
      "format.alchemy": "Alchemy",
      "format.pauper_commander": "Pauper Commander",
      "format.duel": "Duel Commander",
      "format.oldschool": "Old School 93/94",
      "format.premodern": "Premodern",
      "format.predh": "PreDH",
      "format.tlr": "Tiny Leaders: Reborn",
      "format.kitchen_table": "Tavolo da cucina",
      "format.kitchen_commander": "Commander da cucina",
      "game": "Piattaforma",
      "game.paper": "Cartaceo",
      "game.mtgo": "Magic Online",
      "game.arena": "Arena",
      "group-by": "Raggruppa per",
      "import": "Importa",
      "keyword": "Parola chiave",
      "keyword.none": "Nessuna parola chiave",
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
      "mtg.land": "Terra",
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
      "mtg.ikoria-triome": "Trioma di Ikoria",
      "mtg.indatha": "Indatha",
      "mtg.raugrin": "Raugrin",
      "mtg.zagoth": "Zagoth",
      "mtg.savai": "Savai",
      "mtg.ketria": "Ketria",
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
      "new-deck": "Nuovo mazzo",
      "name": "Nome",
      "name-overlays": "Nomi sovrapposti",
      "name-overlays.desc": "Mostra il nome della carta quando non \xE8 visibile",
      "none": "Nessuno",
      "number": "Numero",
      "order-by": "Ordina per",
      "price": "Prezzo",
      "price.usd": "Prezzo - USD",
      "price.eur": "Prezzo - EUR",
      "price.tix": "Prezzo - TIX",
      "print": "Stampa",
      "print.find": "Trova stampe",
      "print.clear": "Ripristina stampa",
      "quantity": "Quantit\xE0",
      "quantity.increment": "Aumenta quantit\xE0",
      "quantity.decrement": "Diminuisci quantit\xE0",
      "rank": "Classifica",
      "rank.edhrec": "Classifica - EDHREC",
      "rank.penny": "Classifica - Penny Dreadful",
      "rarity": "Rarit\xE0",
      "rarity.common": "Comune",
      "rarity.uncommon": "Non comune",
      "rarity.rare": "Rara",
      "rarity.mythic": "Rara mitica",
      "rarity.special": "Speciale",
      "rarity.bonus": "Bonus",
      "search": "Cerca",
      "search.reset": "Ripristina ricerca",
      "search.clear": "Cancella ricerca",
      "set": "Espansione",
      "show-quantity": "Mostra quantit\xE0",
      "show-quantity.desc": "Raggruppa le copie in un'unica carta e mostra il numero",
      "tag": "Tag",
      "tag.none": "Senza tag",
      "tag.add": "Aggiungi tag",
      "tags": "Tag",
      "type": "Tipo",
      "type.all-creature": "Tutti i tipi di creatura",
      "type.all-land": "Tutti i tipi di terra",
      "type.primary": "Tipo principale",
      "type.sub": "Sottotipo",
      "unknown": "Sconosciuto",
      "unspecified": "Non specificato",
      "zone": "Zona",
      "zone.vanguard": "Vanguard",
      "zone.conspiracy": "Cospirazione",
      "zone.hero": "Eroe",
      "zone.cmdr": "Comandante",
      "zone.oathbreaker": "Spergiuro",
      "zone.cmpn": "Compagno",
      "zone.main": "Mazzo",
      "zone.sb": "Sideboard",
      "zone.stickers": "Mazzo degli adesivi",
      "zone.attractions": "Mazzo delle attrazioni",
      "zone.contraptions": "Mazzo degli aggeggi",
      "zone.planar": "Mazzo planare",
      "zone.schemes": "Mazzo degli intrighi",
      "zone.tokens": "Pedine",
      "zone.mb": "Forse",
      "zone.ab": "Da acquistare"
    };
  }
});

// localisation/portuguese.ts
var pt;
var init_portuguese = __esm({
  "localisation/portuguese.ts"() {
    pt = {
      "artist": "Artista",
      "artist.none": "Sem ilustra\xE7\xE3o",
      "by-zone": "Por zona",
      "card-name": "Nome do card",
      "collector-number": "N\xFAmero de colecionador",
      "color": "Cor",
      "color-identity": "Identidade de cor",
      "color.c": "Incolor",
      "color.w": "Branco",
      "color.u": "Azul",
      "color.b": "Preto",
      "color.r": "Vermelho",
      "color.g": "Verde",
      "color.wu": "Branco e azul",
      "color.ub": "Azul e preto",
      "color.br": "Preto e vermelho",
      "color.rg": "Vermelho e verde",
      "color.gw": "Verde e branco",
      "color.wb": "Branco e preto",
      "color.ur": "Azul e vermelho",
      "color.bg": "Preto e verde",
      "color.rw": "Vermelho e branco",
      "color.gu": "Verde e azul",
      "color.wub": "Branco, azul e preto",
      "color.ubr": "Azul, preto e vermelho",
      "color.brg": "Preto, vermelho e verde",
      "color.rgw": "Vermelho, verde e branco",
      "color.gwu": "Verde, branco e azul",
      "color.wbg": "Branco, preto e verde",
      "color.urw": "Azul, vermelho e branco",
      "color.bgu": "Preto, verde e azul",
      "color.rwb": "Vermelho, branco e preto",
      "color.gur": "Verde, azul e vermelho",
      "color.ubrg": "Sem branco",
      "color.brgw": "Sem azul",
      "color.rgwu": "Sem preto",
      "color.gwub": "Sem vermelho",
      "color.wubr": "Sem verde",
      "color.wubrg": "Cinco cores",
      "color.gold": "Dourado",
      "color.pink": "Rosa",
      "compact-mode": "Modo compacto",
      "compact-mode.desc": "Orientar todos os cards da mesma forma, mesmo que o texto fique de lado",
      "condition": "Estado",
      "cond.nm": "Praticamente nova",
      "cond.sl": "Pouco jogada",
      "cond.mp": "Moderadamente jogada",
      "cond.hp": "Muito jogada",
      "delete": "Excluir",
      "error.card.unavailable": "Este card n\xE3o est\xE1 dispon\xEDvel em {game}",
      "error.card.banned": "Este card est\xE1 banido em {format}",
      "error.card.not-legal": "Este card n\xE3o \xE9 legal em {format}",
      "error.deck.too-few-cards": "Seu deck deve ter pelo menos {min} cards em {format}",
      "error.deck.too-many-cards": "Seu deck n\xE3o pode ter mais de {max} cards em {format}",
      "error.zone.too-few-cards": "{zone} deve ter pelo menos {min} cards",
      "error.zone.too-many-cards": "{zone} n\xE3o pode ter mais de {max} cards",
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
      "format.standard_brawl": "Brawl Padr\xE3o",
      "format.brawl": "Brawl",
      "format.competitive_brawl": "Brawl competitivo",
      "format.alchemy": "Alquimia",
      "format.pauper_commander": "Pauper Commander",
      "format.duel": "Duel Commander",
      "format.oldschool": "Old School 93/94",
      "format.premodern": "Premodern",
      "format.predh": "PreDH",
      "format.tlr": "Tiny Leaders: Reborn",
      "format.kitchen_table": "Mesa de cozinha",
      "format.kitchen_commander": "Commander de cozinha",
      "game": "Plataforma",
      "game.paper": "Papel",
      "game.mtgo": "Magic Online",
      "game.arena": "Arena",
      "group-by": "Agrupar por",
      "import": "Importar",
      "keyword": "Palavra-chave",
      "keyword.none": "Sem palavras-chave",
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
      "mtg.land": "Terreno",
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
      "mtg.fatehold": "Fadoforte",
      "mtg.theorix": "Theorix",
      "mtg.stingerquill": "Ferr\xE3opena",
      "mtg.konstrari": "Konstrari",
      "mtg.vigorbloom": "Vigorflor",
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
      "mtg.ikoria-triome": "Trioma de Ikoria",
      "mtg.indatha": "Indatha",
      "mtg.raugrin": "Raugrin",
      "mtg.zagoth": "Zagoth",
      "mtg.savai": "Savai",
      "mtg.ketria": "Ketria",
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
      "new-deck": "Novo deck",
      "name": "Nome",
      "name-overlays": "Nomes sobrepostos",
      "name-overlays.desc": "Mostrar o nome do card quando ele n\xE3o estiver vis\xEDvel",
      "none": "Nenhum",
      "number": "N\xFAmero",
      "order-by": "Ordenar por",
      "price": "Pre\xE7o",
      "price.usd": "Pre\xE7o - USD",
      "price.eur": "Pre\xE7o - EUR",
      "price.tix": "Pre\xE7o - TIX",
      "print": "Impress\xE3o",
      "print.find": "Encontrar impress\xF5es",
      "print.clear": "Redefinir impress\xE3o",
      "quantity": "Quantidade",
      "quantity.increment": "Aumentar quantidade",
      "quantity.decrement": "Diminuir quantidade",
      "rank": "Classifica\xE7\xE3o",
      "rank.edhrec": "Classifica\xE7\xE3o - EDHREC",
      "rank.penny": "Classifica\xE7\xE3o - Penny Dreadful",
      "rarity": "Raridade",
      "rarity.common": "Comum",
      "rarity.uncommon": "Incomum",
      "rarity.rare": "Rara",
      "rarity.mythic": "Rara m\xEDtica",
      "rarity.special": "Especial",
      "rarity.bonus": "B\xF4nus",
      "search": "Buscar",
      "search.reset": "Redefinir busca",
      "search.clear": "Limpar busca",
      "set": "Cole\xE7\xE3o",
      "show-quantity": "Mostrar quantidades",
      "show-quantity.desc": "Agrupar v\xE1rias c\xF3pias em um s\xF3 card e mostrar a quantidade",
      "tag": "Tag",
      "tag.none": "Sem tag",
      "tag.add": "Adicionar tag",
      "tags": "Tags",
      "type": "Tipo",
      "type.all-creature": "Todos os tipos de criatura",
      "type.all-land": "Todos os tipos de terreno",
      "type.primary": "Tipo principal",
      "type.sub": "Subtipo",
      "unknown": "Desconhecido",
      "unspecified": "N\xE3o especificado",
      "zone": "Zona",
      "zone.vanguard": "Vanguard",
      "zone.conspiracy": "Conspira\xE7\xE3o",
      "zone.hero": "Her\xF3i",
      "zone.cmdr": "Comandante",
      "zone.oathbreaker": "Quebra-Juramento",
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

// localisation/korean.ts
var ko;
var init_korean = __esm({
  "localisation/korean.ts"() {
    ko = {
      "artist": "\uC544\uD2F0\uC2A4\uD2B8",
      "artist.none": "\uC77C\uB7EC\uC2A4\uD2B8 \uC5C6\uC74C",
      "by-zone": "\uC601\uC5ED\uBCC4",
      "card-name": "\uCE74\uB4DC \uC774\uB984",
      "collector-number": "\uC218\uC9D1 \uBC88\uD638",
      "color": "\uC0C9",
      "color-identity": "\uC0C9 \uC815\uCCB4\uC131",
      "color.c": "\uBB34\uC0C9",
      "color.w": "\uBC31\uC0C9",
      "color.u": "\uCCAD\uC0C9",
      "color.b": "\uD751\uC0C9",
      "color.r": "\uC801\uC0C9",
      "color.g": "\uB179\uC0C9",
      "color.wu": "\uBC31\uC0C9\xB7\uCCAD\uC0C9",
      "color.ub": "\uCCAD\uC0C9\xB7\uD751\uC0C9",
      "color.br": "\uD751\uC0C9\xB7\uC801\uC0C9",
      "color.rg": "\uC801\uC0C9\xB7\uB179\uC0C9",
      "color.gw": "\uB179\uC0C9\xB7\uBC31\uC0C9",
      "color.wb": "\uBC31\uC0C9\xB7\uD751\uC0C9",
      "color.ur": "\uCCAD\uC0C9\xB7\uC801\uC0C9",
      "color.bg": "\uD751\uC0C9\xB7\uB179\uC0C9",
      "color.rw": "\uC801\uC0C9\xB7\uBC31\uC0C9",
      "color.gu": "\uB179\uC0C9\xB7\uCCAD\uC0C9",
      "color.wub": "\uBC31\uC0C9\xB7\uCCAD\uC0C9\xB7\uD751\uC0C9",
      "color.ubr": "\uCCAD\uC0C9\xB7\uD751\uC0C9\xB7\uC801\uC0C9",
      "color.brg": "\uD751\uC0C9\xB7\uC801\uC0C9\xB7\uB179\uC0C9",
      "color.rgw": "\uC801\uC0C9\xB7\uB179\uC0C9\xB7\uBC31\uC0C9",
      "color.gwu": "\uB179\uC0C9\xB7\uBC31\uC0C9\xB7\uCCAD\uC0C9",
      "color.wbg": "\uBC31\uC0C9\xB7\uD751\uC0C9\xB7\uB179\uC0C9",
      "color.urw": "\uCCAD\uC0C9\xB7\uC801\uC0C9\xB7\uBC31\uC0C9",
      "color.bgu": "\uD751\uC0C9\xB7\uB179\uC0C9\xB7\uCCAD\uC0C9",
      "color.rwb": "\uC801\uC0C9\xB7\uBC31\uC0C9\xB7\uD751\uC0C9",
      "color.gur": "\uB179\uC0C9\xB7\uCCAD\uC0C9\xB7\uC801\uC0C9",
      "color.ubrg": "\uBC31\uC0C9 \uC81C\uC678",
      "color.brgw": "\uCCAD\uC0C9 \uC81C\uC678",
      "color.rgwu": "\uD751\uC0C9 \uC81C\uC678",
      "color.gwub": "\uC801\uC0C9 \uC81C\uC678",
      "color.wubr": "\uB179\uC0C9 \uC81C\uC678",
      "color.wubrg": "5\uC0C9",
      "color.gold": "\uAE08\uC0C9",
      "color.pink": "\uBD84\uD64D\uC0C9",
      "compact-mode": "\uCEF4\uD329\uD2B8 \uBAA8\uB4DC",
      "compact-mode.desc": "\uD14D\uC2A4\uD2B8\uAC00 \uC606\uC73C\uB85C \uB204\uC6CC\uB3C4 \uBAA8\uB4E0 \uCE74\uB4DC\uB97C \uAC19\uC740 \uBC29\uD5A5\uC73C\uB85C \uD45C\uC2DC\uD569\uB2C8\uB2E4",
      "condition": "\uC0C1\uD0DC",
      "cond.nm": "\uAC70\uC758 \uC0C8\uAC83",
      "cond.sl": "\uC57D\uAC04 \uC0AC\uC6A9\uAC10",
      "cond.mp": "\uBCF4\uD1B5 \uC0AC\uC6A9\uAC10",
      "cond.hp": "\uB9CE\uC740 \uC0AC\uC6A9\uAC10",
      "delete": "\uC0AD\uC81C",
      "error.card.unavailable": "\uC774 \uCE74\uB4DC\uB294 {game}\uC5D0\uC11C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4",
      "error.card.banned": "\uC774 \uCE74\uB4DC\uB294 {format}\uC5D0\uC11C \uAE08\uC9C0\uB418\uC5C8\uC2B5\uB2C8\uB2E4",
      "error.card.not-legal": "\uC774 \uCE74\uB4DC\uB294 {format}\uC5D0\uC11C \uC801\uBC95\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4",
      "error.deck.too-few-cards": "{format}\uC5D0\uC11C\uB294 \uB371\uC5D0 \uCE74\uB4DC\uAC00 {min}\uC7A5 \uC774\uC0C1 \uC788\uC5B4\uC57C \uD569\uB2C8\uB2E4",
      "error.deck.too-many-cards": "{format}\uC5D0\uC11C\uB294 \uB371\uC5D0 \uCE74\uB4DC\uB97C {max}\uC7A5\uAE4C\uC9C0 \uB123\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4",
      "error.zone.too-few-cards": "{zone}\uC5D0 \uCE74\uB4DC\uAC00 {min}\uC7A5 \uC774\uC0C1 \uC788\uC5B4\uC57C \uD569\uB2C8\uB2E4",
      "error.zone.too-many-cards": "{zone}\uC5D0\uB294 \uCE74\uB4DC\uB97C {max}\uC7A5\uAE4C\uC9C0 \uB123\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4",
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
      "format.pauper": "\uD30C\uC6B0\uD37C",
      "format.vintage": "\uBE48\uD2F0\uC9C0",
      "format.penny": "\uD398\uB2C8 \uB4DC\uB808\uB4DC\uD480",
      "format.commander": "\uCEE4\uB9E8\uB354 (EDH)",
      "format.oathbreaker": "\uC624\uC4F0\uBE0C\uB808\uC774\uCEE4",
      "format.standard_brawl": "\uC2A4\uD0E0\uB2E4\uB4DC \uBE0C\uB864",
      "format.brawl": "\uBE0C\uB864",
      "format.competitive_brawl": "\uACBD\uC7C1 \uBE0C\uB864",
      "format.alchemy": "\uC54C\uCF00\uBBF8",
      "format.pauper_commander": "\uD30C\uC6B0\uD37C \uCEE4\uB9E8\uB354",
      "format.duel": "\uB4C0\uC5BC \uCEE4\uB9E8\uB354",
      "format.oldschool": "\uC62C\uB4DC \uC2A4\uCFE8 93/94",
      "format.premodern": "\uD504\uB9AC\uBAA8\uB358",
      "format.predh": "\uD504\uB9ACEDH",
      "format.tlr": "\uD0C0\uC774\uB2C8 \uB9AC\uB354\uC2A4: \uB9AC\uBCF8",
      "format.kitchen_table": "\uD0A4\uCE5C \uD14C\uC774\uBE14",
      "format.kitchen_commander": "\uD0A4\uCE5C \uCEE4\uB9E8\uB354",
      "game": "\uD50C\uB7AB\uD3FC",
      "game.paper": "\uC2E4\uBB3C",
      "game.mtgo": "\uB9E4\uC9C1 \uC628\uB77C\uC778",
      "game.arena": "\uC544\uB808\uB098",
      "group-by": "\uADF8\uB8F9 \uAE30\uC900",
      "import": "\uAC00\uC838\uC624\uAE30",
      "keyword": "\uD0A4\uC6CC\uB4DC",
      "keyword.none": "\uD0A4\uC6CC\uB4DC \uC5C6\uC74C",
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
      "mtg.land": "\uB300\uC9C0",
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
      "mtg.hexhaven-college": "\uD5E5\uC2A4\uD5E4\uC774\uBE10 \uB300\uD559",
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
      "mtg.tarkir-clan": "\uD0C0\uB974\uCEE4 \uC528\uC871",
      "mtg.abzan": "\uC544\uBE0C\uC794",
      "mtg.jeskai": "\uC81C\uC2A4\uCE74\uC774",
      "mtg.sultai": "\uC220\uD0C0\uC774",
      "mtg.mardu": "\uB9C8\uB974\uB450",
      "mtg.temur": "\uD14C\uBB34\uB974",
      "mtg.ikoria-triome": "\uC774\uCF54\uB9AC\uC544 \uC0BC\uC0DD\uBB3C\uAD70\uACC4",
      "mtg.indatha": "\uC778\uB2E4\uD0C0",
      "mtg.raugrin": "\uB77C\uC6B0\uADF8\uB9B0",
      "mtg.zagoth": "\uC790\uACE0\uC2A4",
      "mtg.savai": "\uC0AC\uBC14\uC774",
      "mtg.ketria": "\uCF00\uD2B8\uB9AC\uC544",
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
      "mtg.yore-tiller": "\uACFC\uAC70 \uACBD\uC791\uC790",
      "mtg.glint-eye": "\uBC88\uB729\uC774\uB294 \uB208",
      "mtg.dune-brood": "\uBAA8\uB798\uC5B8\uB355 \uD0DC\uC0DD",
      "mtg.ink-treader": "\uBA39\uBB3C \uBC1F\uB294 \uC790",
      "mtg.witch-maw": "\uB9C8\uB140\uC758 \uC544\uAC00\uB9AC",
      "new-deck": "\uC0C8 \uB371",
      "name": "\uC774\uB984",
      "name-overlays": "\uC774\uB984 \uC624\uBC84\uB808\uC774",
      "name-overlays.desc": "\uCE74\uB4DC \uC774\uB984\uC774 \uBCF4\uC774\uC9C0 \uC54A\uB294 \uACF3\uC5D0 \uCE74\uB4DC \uC774\uB984\uC744 \uD45C\uC2DC\uD569\uB2C8\uB2E4",
      "none": "\uC5C6\uC74C",
      "number": "\uBC88\uD638",
      "order-by": "\uC815\uB82C \uAE30\uC900",
      "price": "\uAC00\uACA9",
      "price.usd": "\uAC00\uACA9 - USD",
      "price.eur": "\uAC00\uACA9 - EUR",
      "price.tix": "\uAC00\uACA9 - TIX",
      "print": "\uC778\uC1C4\uBCF8",
      "print.find": "\uC778\uC1C4\uBCF8 \uCC3E\uAE30",
      "print.clear": "\uC778\uC1C4\uBCF8 \uCD08\uAE30\uD654",
      "quantity": "\uC218\uB7C9",
      "quantity.increment": "\uC218\uB7C9 \uB298\uB9AC\uAE30",
      "quantity.decrement": "\uC218\uB7C9 \uC904\uC774\uAE30",
      "rank": "\uC21C\uC704",
      "rank.edhrec": "\uC21C\uC704 - EDHREC",
      "rank.penny": "\uC21C\uC704 - \uD398\uB2C8 \uB4DC\uB808\uB4DC\uD480",
      "rarity": "\uD76C\uADC0\uB3C4",
      "rarity.common": "\uCEE4\uBA3C",
      "rarity.uncommon": "\uC5B8\uCEE4\uBA3C",
      "rarity.rare": "\uB808\uC5B4",
      "rarity.mythic": "\uBBF8\uC2DD \uB808\uC5B4",
      "rarity.special": "\uC2A4\uD398\uC15C",
      "rarity.bonus": "\uBCF4\uB108\uC2A4",
      "search": "\uAC80\uC0C9",
      "search.reset": "\uAC80\uC0C9 \uCD08\uAE30\uD654",
      "search.clear": "\uAC80\uC0C9\uC5B4 \uC9C0\uC6B0\uAE30",
      "set": "\uC138\uD2B8",
      "show-quantity": "\uC218\uB7C9 \uD45C\uC2DC",
      "show-quantity.desc": "\uC5EC\uB7EC \uC7A5\uC758 \uCE74\uB4DC\uB97C \uD558\uB098\uB85C \uBB36\uACE0 \uC218\uB7C9\uC744 \uD45C\uC2DC\uD569\uB2C8\uB2E4",
      "tag": "\uD0DC\uADF8",
      "tag.none": "\uD0DC\uADF8 \uC5C6\uC74C",
      "tag.add": "\uD0DC\uADF8 \uCD94\uAC00",
      "tags": "\uD0DC\uADF8",
      "type": "\uC720\uD615",
      "type.all-creature": "\uBAA8\uB4E0 \uC0DD\uBB3C \uC720\uD615",
      "type.all-land": "\uBAA8\uB4E0 \uB300\uC9C0 \uC720\uD615",
      "type.primary": "\uC8FC \uC720\uD615",
      "type.sub": "\uD558\uC704 \uC720\uD615",
      "unknown": "\uC54C \uC218 \uC5C6\uC74C",
      "unspecified": "\uBBF8\uC9C0\uC815",
      "zone": "\uC601\uC5ED",
      "zone.vanguard": "\uBC45\uAC00\uB4DC",
      "zone.conspiracy": "\uC74C\uBAA8",
      "zone.hero": "\uC601\uC6C5",
      "zone.cmdr": "\uCEE4\uB9E8\uB354",
      "zone.oathbreaker": "\uC624\uC4F0\uBE0C\uB808\uC774\uCEE4",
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

// localisation/japanese.ts
var ja;
var init_japanese = __esm({
  "localisation/japanese.ts"() {
    ja = {
      "artist": "\u30A2\u30FC\u30C6\u30A3\u30B9\u30C8",
      "artist.none": "\u30A4\u30E9\u30B9\u30C8\u306A\u3057",
      "by-zone": "\u9818\u57DF\u5225",
      "card-name": "\u30AB\u30FC\u30C9\u540D",
      "collector-number": "\u30B3\u30EC\u30AF\u30BF\u30FC\u756A\u53F7",
      "color": "\u8272",
      "color-identity": "\u56FA\u6709\u8272",
      "color.c": "\u7121\u8272",
      "color.w": "\u767D",
      "color.u": "\u9752",
      "color.b": "\u9ED2",
      "color.r": "\u8D64",
      "color.g": "\u7DD1",
      "color.wu": "\u767D\u30FB\u9752",
      "color.ub": "\u9752\u30FB\u9ED2",
      "color.br": "\u9ED2\u30FB\u8D64",
      "color.rg": "\u8D64\u30FB\u7DD1",
      "color.gw": "\u7DD1\u30FB\u767D",
      "color.wb": "\u767D\u30FB\u9ED2",
      "color.ur": "\u9752\u30FB\u8D64",
      "color.bg": "\u9ED2\u30FB\u7DD1",
      "color.rw": "\u8D64\u30FB\u767D",
      "color.gu": "\u7DD1\u30FB\u9752",
      "color.wub": "\u767D\u30FB\u9752\u30FB\u9ED2",
      "color.ubr": "\u9752\u30FB\u9ED2\u30FB\u8D64",
      "color.brg": "\u9ED2\u30FB\u8D64\u30FB\u7DD1",
      "color.rgw": "\u8D64\u30FB\u7DD1\u30FB\u767D",
      "color.gwu": "\u7DD1\u30FB\u767D\u30FB\u9752",
      "color.wbg": "\u767D\u30FB\u9ED2\u30FB\u7DD1",
      "color.urw": "\u9752\u30FB\u8D64\u30FB\u767D",
      "color.bgu": "\u9ED2\u30FB\u7DD1\u30FB\u9752",
      "color.rwb": "\u8D64\u30FB\u767D\u30FB\u9ED2",
      "color.gur": "\u7DD1\u30FB\u9752\u30FB\u8D64",
      "color.ubrg": "\u767D\u4EE5\u5916",
      "color.brgw": "\u9752\u4EE5\u5916",
      "color.rgwu": "\u9ED2\u4EE5\u5916",
      "color.gwub": "\u8D64\u4EE5\u5916",
      "color.wubr": "\u7DD1\u4EE5\u5916",
      "color.wubrg": "5\u8272",
      "color.gold": "\u91D1\u8272",
      "color.pink": "\u6843\u8272",
      "compact-mode": "\u30B3\u30F3\u30D1\u30AF\u30C8\u8868\u793A",
      "compact-mode.desc": "\u30C6\u30AD\u30B9\u30C8\u304C\u6A2A\u5411\u304D\u306B\u306A\u3063\u3066\u3082\u3001\u3059\u3079\u3066\u306E\u30AB\u30FC\u30C9\u3092\u540C\u3058\u5411\u304D\u3067\u8868\u793A\u3057\u307E\u3059",
      "condition": "\u72B6\u614B",
      "cond.nm": "\u30CB\u30A2\u30DF\u30F3\u30C8",
      "cond.sl": "\u8EFD\u5EA6\u306E\u30D7\u30EC\u30A4\u8DE1",
      "cond.mp": "\u4E2D\u7A0B\u5EA6\u306E\u30D7\u30EC\u30A4\u8DE1",
      "cond.hp": "\u91CD\u5EA6\u306E\u30D7\u30EC\u30A4\u8DE1",
      "delete": "\u524A\u9664",
      "error.card.unavailable": "\u3053\u306E\u30AB\u30FC\u30C9\u306F{game}\u3067\u306F\u5229\u7528\u3067\u304D\u307E\u305B\u3093",
      "error.card.banned": "\u3053\u306E\u30AB\u30FC\u30C9\u306F{format}\u3067\u7981\u6B62\u3055\u308C\u3066\u3044\u307E\u3059",
      "error.card.not-legal": "\u3053\u306E\u30AB\u30FC\u30C9\u306F{format}\u3067\u306F\u9069\u6B63\u3067\u306F\u3042\u308A\u307E\u305B\u3093",
      "error.deck.too-few-cards": "{format}\u3067\u306F\u30C7\u30C3\u30AD\u306B{min}\u679A\u4EE5\u4E0A\u306E\u30AB\u30FC\u30C9\u304C\u5FC5\u8981\u3067\u3059",
      "error.deck.too-many-cards": "{format}\u3067\u306F\u30C7\u30C3\u30AD\u306E\u30AB\u30FC\u30C9\u306F{max}\u679A\u307E\u3067\u3067\u3059",
      "error.zone.too-few-cards": "{zone}\u306B\u306F{min}\u679A\u4EE5\u4E0A\u306E\u30AB\u30FC\u30C9\u304C\u5FC5\u8981\u3067\u3059",
      "error.zone.too-many-cards": "{zone}\u306E\u30AB\u30FC\u30C9\u306F{max}\u679A\u307E\u3067\u3067\u3059",
      "export": "\u30A8\u30AF\u30B9\u30DD\u30FC\u30C8",
      "finish": "\u4ED5\u4E0A\u3052",
      "fin.nf": "\u975E\u30D5\u30A9\u30A4\u30EB",
      "fin.f": "\u30D5\u30A9\u30A4\u30EB",
      "fin.et": "\u30A8\u30C3\u30C1\u30F3\u30B0\u30FB\u30D5\u30A9\u30A4\u30EB",
      "format": "\u30D5\u30A9\u30FC\u30DE\u30C3\u30C8",
      "format.standard": "\u30B9\u30BF\u30F3\u30C0\u30FC\u30C9",
      "format.future": "\u6B21\u671F\u30B9\u30BF\u30F3\u30C0\u30FC\u30C9",
      "format.historic": "\u30D2\u30B9\u30C8\u30EA\u30C3\u30AF",
      "format.timeless": "\u30BF\u30A4\u30E0\u30EC\u30B9",
      "format.gladiator": "\u30B0\u30E9\u30C7\u30A3\u30A8\u30FC\u30BF\u30FC",
      "format.pioneer": "\u30D1\u30A4\u30AA\u30CB\u30A2",
      "format.modern": "\u30E2\u30C0\u30F3",
      "format.legacy": "\u30EC\u30AC\u30B7\u30FC",
      "format.pauper": "\u30D1\u30A6\u30D1\u30FC",
      "format.vintage": "\u30F4\u30A3\u30F3\u30C6\u30FC\u30B8",
      "format.penny": "\u30DA\u30CB\u30FC\u30FB\u30C9\u30EC\u30C3\u30C9\u30D5\u30EB",
      "format.commander": "\u7D71\u7387\u8005\u6226 (EDH)",
      "format.oathbreaker": "\u30AA\u30FC\u30B9\u30D6\u30EC\u30A4\u30AB\u30FC",
      "format.standard_brawl": "\u30B9\u30BF\u30F3\u30C0\u30FC\u30C9\u30FB\u30D6\u30ED\u30FC\u30EB",
      "format.brawl": "\u30D6\u30ED\u30FC\u30EB",
      "format.competitive_brawl": "\u7AF6\u6280\u30D6\u30ED\u30FC\u30EB",
      "format.alchemy": "\u30A2\u30EB\u30B1\u30DF\u30FC",
      "format.pauper_commander": "\u30D1\u30A6\u30D1\u30FC\u7D71\u7387\u8005\u6226",
      "format.duel": "\u30C7\u30E5\u30A8\u30EB\u30FB\u30B3\u30DE\u30F3\u30C0\u30FC",
      "format.oldschool": "\u30AA\u30FC\u30EB\u30C9\u30B9\u30AF\u30FC\u30EB 93/94",
      "format.premodern": "\u30D7\u30EC\u30E2\u30C0\u30F3",
      "format.predh": "\u30D7\u30ECEDH",
      "format.tlr": "\u30BF\u30A4\u30CB\u30FC\u30FB\u30EA\u30FC\u30C0\u30FC\u30BA\uFF1A\u30EA\u30DC\u30FC\u30F3",
      "format.kitchen_table": "\u30AD\u30C3\u30C1\u30F3\u30C6\u30FC\u30D6\u30EB",
      "format.kitchen_commander": "\u30AD\u30C3\u30C1\u30F3\u7D71\u7387\u8005\u6226",
      "game": "\u30D7\u30E9\u30C3\u30C8\u30D5\u30A9\u30FC\u30E0",
      "game.paper": "\u7D19",
      "game.mtgo": "\u30DE\u30B8\u30C3\u30AF\u30FB\u30AA\u30F3\u30E9\u30A4\u30F3",
      "game.arena": "\u30A2\u30EA\u30FC\u30CA",
      "group-by": "\u30B0\u30EB\u30FC\u30D7\u5316",
      "import": "\u30A4\u30F3\u30DD\u30FC\u30C8",
      "keyword": "\u30AD\u30FC\u30EF\u30FC\u30C9",
      "keyword.none": "\u30AD\u30FC\u30EF\u30FC\u30C9\u306A\u3057",
      "language": "\u8A00\u8A9E",
      "lang.en": "\u82F1\u8A9E",
      "lang.es": "\u30B9\u30DA\u30A4\u30F3\u8A9E",
      "lang.fr": "\u30D5\u30E9\u30F3\u30B9\u8A9E",
      "lang.de": "\u30C9\u30A4\u30C4\u8A9E",
      "lang.it": "\u30A4\u30BF\u30EA\u30A2\u8A9E",
      "lang.pt": "\u30DD\u30EB\u30C8\u30AC\u30EB\u8A9E",
      "lang.ko": "\u97D3\u56FD\u8A9E",
      "lang.ja": "\u65E5\u672C\u8A9E",
      "lang.ru": "\u30ED\u30B7\u30A2\u8A9E",
      "lang.zhs": "\u7C21\u4F53\u5B57\u4E2D\u56FD\u8A9E",
      "lang.zht": "\u7E41\u4F53\u5B57\u4E2D\u56FD\u8A9E",
      "lang.he": "\u30D8\u30D6\u30E9\u30A4\u8A9E",
      "lang.la": "\u30E9\u30C6\u30F3\u8A9E",
      "lang.grc": "\u53E4\u4EE3\u30AE\u30EA\u30B7\u30E3\u8A9E",
      "lang.ar": "\u30A2\u30E9\u30D3\u30A2\u8A9E",
      "lang.sa": "\u30B5\u30F3\u30B9\u30AF\u30EA\u30C3\u30C8\u8A9E",
      "lang.ph": "\u30D5\u30A1\u30A4\u30EC\u30AF\u30B7\u30A2\u8A9E",
      "lang.qya": "\u30AF\u30A6\u30A7\u30F3\u30E4",
      "lang.dw": "\u30C9\u30EF\u30FC\u30D5\u8A9E",
      "lang.tlh": "\u30AF\u30EA\u30F3\u30B4\u30F3\u8A9E",
      "mana-value": "\u30DE\u30CA\u7DCF\u91CF",
      "mana-value.none": "\u30DE\u30CA\u30FB\u30B3\u30B9\u30C8\u306A\u3057",
      "mtg.land": "\u571F\u5730",
      "mtg.ravnica-guild": "\u30E9\u30F4\u30CB\u30AB\u306E\u30AE\u30EB\u30C9",
      "mtg.azorius": "\u30A2\u30BE\u30EA\u30A6\u30B9",
      "mtg.dimir": "\u30C7\u30A3\u30DF\u30FC\u30A2",
      "mtg.rakdos": "\u30E9\u30AF\u30C9\u30B9",
      "mtg.gruul": "\u30B0\u30EB\u30FC\u30EB",
      "mtg.selesnya": "\u30BB\u30EC\u30BA\u30CB\u30A2",
      "mtg.orzhov": "\u30AA\u30EB\u30BE\u30D5",
      "mtg.izzet": "\u30A4\u30BC\u30C3\u30C8",
      "mtg.golgari": "\u30B4\u30EB\u30AC\u30EA",
      "mtg.boros": "\u30DC\u30ED\u30B9",
      "mtg.simic": "\u30B7\u30DF\u30C3\u30AF",
      "mtg.strixhaven-college": "\u30B9\u30C8\u30EA\u30AF\u30B9\u30D8\u30A4\u30F4\u30F3\u306E\u5927\u5B66",
      "mtg.silverquill": "\u30B7\u30EB\u30D0\u30FC\u30AF\u30A4\u30EB",
      "mtg.prismari": "\u30D7\u30EA\u30BA\u30DE\u30EA",
      "mtg.witherbloom": "\u30A6\u30A3\u30B6\u30FC\u30D6\u30EB\u30FC\u30E0",
      "mtg.lorehold": "\u30ED\u30A2\u30DB\u30FC\u30EB\u30C9",
      "mtg.quandrix": "\u30AF\u30A2\u30F3\u30C9\u30EA\u30AF\u30B9",
      "mtg.hexhaven-college": "\u30D8\u30AF\u30B9\u30D8\u30A4\u30F4\u30F3\u306E\u5927\u5B66",
      "mtg.fatehold": "\u30D5\u30A7\u30A4\u30C8\u30DB\u30FC\u30EB\u30C9",
      "mtg.theorix": "\u30BB\u30AA\u30EA\u30AF\u30B9",
      "mtg.stingerquill": "\u30B9\u30C6\u30A3\u30F3\u30AC\u30FC\u30AF\u30A4\u30EB",
      "mtg.konstrari": "\u30B3\u30F3\u30B9\u30C8\u30E9\u30EA",
      "mtg.vigorbloom": "\u30F4\u30A3\u30B4\u30FC\u30D6\u30EB\u30FC\u30E0",
      "mtg.alara-shard": "\u30A2\u30E9\u30FC\u30E9\u306E\u65AD\u7247",
      "mtg.esper": "\u30A8\u30B9\u30D1\u30FC",
      "mtg.grixis": "\u30B0\u30EA\u30AF\u30B7\u30B9",
      "mtg.jund": "\u30B8\u30E3\u30F3\u30C9",
      "mtg.naya": "\u30CA\u30E4",
      "mtg.bant": "\u30D0\u30F3\u30C8",
      "mtg.new-capenna-family": "\u30CB\u30E5\u30FC\u30AB\u30DA\u30CA\u306E\u4E00\u5BB6",
      "mtg.obscura": "\u5E38\u591C\u4F1A\u4E00\u5BB6",
      "mtg.maestros": "\u8CB4\u9855\u5ECA\u4E00\u5BB6",
      "mtg.riveteers": "\u571F\u5EFA\u7D44\u4E00\u5BB6",
      "mtg.cabaretti": "\u821E\u53F0\u5EA7\u4E00\u5BB6",
      "mtg.brokers": "\u65A1\u65CB\u5C4B\u4E00\u5BB6",
      "mtg.tarkir-clan": "\u30BF\u30EB\u30AD\u30FC\u30EB\u306E\u6C0F\u65CF",
      "mtg.abzan": "\u30A2\u30D6\u30B6\u30F3",
      "mtg.jeskai": "\u30B8\u30A7\u30B9\u30AB\u30A4",
      "mtg.sultai": "\u30B9\u30A5\u30EB\u30BF\u30A4",
      "mtg.mardu": "\u30DE\u30EB\u30C9\u30A5",
      "mtg.temur": "\u30C6\u30A3\u30E0\u30FC\u30EB",
      "mtg.ikoria-triome": "\u30A4\u30B3\u30EA\u30A2\u306E\u30C8\u30E9\u30A4\u30AA\u30FC\u30E0",
      "mtg.indatha": "\u30A4\u30F3\u30C0\u30B5",
      "mtg.raugrin": "\u30E9\u30A6\u30B0\u30EA\u30F3",
      "mtg.zagoth": "\u30BC\u30A4\u30B4\u30B9",
      "mtg.savai": "\u30B5\u30F4\u30A1\u30A4",
      "mtg.ketria": "\u30B1\u30C8\u30EA\u30A2",
      "mtg.apocalypse-wedge": "\u30A2\u30DD\u30AB\u30EA\u30D7\u30B9\u306E\u6954",
      "mtg.necra": "\u30CD\u30AF\u30E9",
      "mtg.raka": "\u30E9\u30C3\u30AB",
      "mtg.ana": "\u30A2\u30CA",
      "mtg.dega": "\u30C7\u30A4\u30AC",
      "mtg.ceta": "\u30B7\u30FC\u30BF",
      "mtg.artifice": "\u6280\u5DE7",
      "mtg.aggression": "\u653B\u6483\u6027",
      "mtg.chaos": "\u6DF7\u6C8C",
      "mtg.altruism": "\u5229\u4ED6",
      "mtg.growth": "\u6210\u9577",
      "mtg.nephilim": "\u30CD\u30D5\u30A3\u30EA\u30E0",
      "mtg.yore-tiller": "\u904E\u53BB\u8015\u3057",
      "mtg.glint-eye": "\u5149\u308A\u773C",
      "mtg.dune-brood": "\u7802\u4E18\u751F\u307F",
      "mtg.ink-treader": "\u58A8\u6D41\u3057",
      "mtg.witch-maw": "\u9B54\u5973\u306E\u8151",
      "new-deck": "\u65B0\u3057\u3044\u30C7\u30C3\u30AD",
      "name": "\u540D\u524D",
      "name-overlays": "\u30AB\u30FC\u30C9\u540D\u3092\u91CD\u306D\u3066\u8868\u793A",
      "name-overlays.desc": "\u30AB\u30FC\u30C9\u540D\u304C\u898B\u3048\u306A\u3044\u5834\u6240\u306B\u30AB\u30FC\u30C9\u540D\u3092\u8868\u793A\u3057\u307E\u3059",
      "none": "\u306A\u3057",
      "number": "\u756A\u53F7",
      "order-by": "\u4E26\u3079\u66FF\u3048",
      "price": "\u4FA1\u683C",
      "price.usd": "\u4FA1\u683C - USD",
      "price.eur": "\u4FA1\u683C - EUR",
      "price.tix": "\u4FA1\u683C - TIX",
      "print": "\u7248",
      "print.find": "\u7248\u3092\u63A2\u3059",
      "print.clear": "\u7248\u3092\u30EA\u30BB\u30C3\u30C8",
      "quantity": "\u679A\u6570",
      "quantity.increment": "\u679A\u6570\u3092\u5897\u3084\u3059",
      "quantity.decrement": "\u679A\u6570\u3092\u6E1B\u3089\u3059",
      "rank": "\u9806\u4F4D",
      "rank.edhrec": "\u9806\u4F4D - EDHREC",
      "rank.penny": "\u9806\u4F4D - \u30DA\u30CB\u30FC\u30FB\u30C9\u30EC\u30C3\u30C9\u30D5\u30EB",
      "rarity": "\u30EC\u30A2\u30EA\u30C6\u30A3",
      "rarity.common": "\u30B3\u30E2\u30F3",
      "rarity.uncommon": "\u30A2\u30F3\u30B3\u30E2\u30F3",
      "rarity.rare": "\u30EC\u30A2",
      "rarity.mythic": "\u795E\u8A71\u30EC\u30A2",
      "rarity.special": "\u30B9\u30DA\u30B7\u30E3\u30EB",
      "rarity.bonus": "\u30DC\u30FC\u30CA\u30B9",
      "search": "\u691C\u7D22",
      "search.reset": "\u691C\u7D22\u3092\u30EA\u30BB\u30C3\u30C8",
      "search.clear": "\u691C\u7D22\u3092\u30AF\u30EA\u30A2",
      "set": "\u30BB\u30C3\u30C8",
      "show-quantity": "\u679A\u6570\u3092\u8868\u793A",
      "show-quantity.desc": "\u540C\u3058\u30AB\u30FC\u30C9\u30921\u679A\u306B\u307E\u3068\u3081\u3001\u679A\u6570\u3092\u8868\u793A\u3057\u307E\u3059",
      "tag": "\u30BF\u30B0",
      "tag.none": "\u30BF\u30B0\u306A\u3057",
      "tag.add": "\u30BF\u30B0\u3092\u8FFD\u52A0",
      "tags": "\u30BF\u30B0",
      "type": "\u30BF\u30A4\u30D7",
      "type.all-creature": "\u3059\u3079\u3066\u306E\u30AF\u30EA\u30FC\u30C1\u30E3\u30FC\u30FB\u30BF\u30A4\u30D7",
      "type.all-land": "\u3059\u3079\u3066\u306E\u571F\u5730\u30BF\u30A4\u30D7",
      "type.primary": "\u4E3B\u8981\u30BF\u30A4\u30D7",
      "type.sub": "\u30B5\u30D6\u30BF\u30A4\u30D7",
      "unknown": "\u4E0D\u660E",
      "unspecified": "\u672A\u6307\u5B9A",
      "zone": "\u9818\u57DF",
      "zone.vanguard": "\u30F4\u30A1\u30F3\u30AC\u30FC\u30C9",
      "zone.conspiracy": "\u7B56\u7565",
      "zone.hero": "\u30D2\u30FC\u30ED\u30FC",
      "zone.cmdr": "\u7D71\u7387\u8005",
      "zone.oathbreaker": "\u8A93\u7D04\u7834\u308A",
      "zone.cmpn": "\u76F8\u68D2",
      "zone.main": "\u30C7\u30C3\u30AD",
      "zone.sb": "\u30B5\u30A4\u30C9\u30DC\u30FC\u30C9",
      "zone.stickers": "\u30B9\u30C6\u30C3\u30AB\u30FC\u30FB\u30C7\u30C3\u30AD",
      "zone.attractions": "\u30A2\u30C8\u30E9\u30AF\u30B7\u30E7\u30F3\u30FB\u30C7\u30C3\u30AD",
      "zone.contraptions": "\u4ED5\u639B\u3051\u30C7\u30C3\u30AD",
      "zone.planar": "\u6B21\u5143\u30C7\u30C3\u30AD",
      "zone.schemes": "\u8A08\u7565\u30C7\u30C3\u30AD",
      "zone.tokens": "\u30C8\u30FC\u30AF\u30F3",
      "zone.mb": "\u4FDD\u7559",
      "zone.ab": "\u8CFC\u5165\u4E88\u5B9A"
    };
  }
});

// localisation/traditional-chinese.ts
var zht;
var init_traditional_chinese = __esm({
  "localisation/traditional-chinese.ts"() {
    zht = {
      "artist": "\u756B\u5BB6",
      "artist.none": "\u7121\u63D2\u756B",
      "by-zone": "\u4F9D\u5340\u57DF",
      "card-name": "\u724C\u540D",
      "collector-number": "\u6536\u85CF\u7DE8\u865F",
      "color": "\u984F\u8272",
      "color-identity": "\u6A19\u8B58\u8272",
      "color.c": "\u7121\u8272",
      "color.w": "\u767D\u8272",
      "color.u": "\u85CD\u8272",
      "color.b": "\u9ED1\u8272",
      "color.r": "\u7D05\u8272",
      "color.g": "\u7DA0\u8272",
      "color.wu": "\u767D\u85CD",
      "color.ub": "\u85CD\u9ED1",
      "color.br": "\u9ED1\u7D05",
      "color.rg": "\u7D05\u7DA0",
      "color.gw": "\u7DA0\u767D",
      "color.wb": "\u767D\u9ED1",
      "color.ur": "\u85CD\u7D05",
      "color.bg": "\u9ED1\u7DA0",
      "color.rw": "\u7D05\u767D",
      "color.gu": "\u7DA0\u85CD",
      "color.wub": "\u767D\u85CD\u9ED1",
      "color.ubr": "\u85CD\u9ED1\u7D05",
      "color.brg": "\u9ED1\u7D05\u7DA0",
      "color.rgw": "\u7D05\u7DA0\u767D",
      "color.gwu": "\u7DA0\u767D\u85CD",
      "color.wbg": "\u767D\u9ED1\u7DA0",
      "color.urw": "\u85CD\u7D05\u767D",
      "color.bgu": "\u9ED1\u7DA0\u85CD",
      "color.rwb": "\u7D05\u767D\u9ED1",
      "color.gur": "\u7DA0\u85CD\u7D05",
      "color.ubrg": "\u975E\u767D",
      "color.brgw": "\u975E\u85CD",
      "color.rgwu": "\u975E\u9ED1",
      "color.gwub": "\u975E\u7D05",
      "color.wubr": "\u975E\u7DA0",
      "color.wubrg": "\u4E94\u8272",
      "color.gold": "\u91D1\u8272",
      "color.pink": "\u7C89\u7D05\u8272",
      "compact-mode": "\u7DCA\u6E4A\u6A21\u5F0F",
      "compact-mode.desc": "\u5C07\u6240\u6709\u724C\u671D\u540C\u4E00\u65B9\u5411\u64FA\u653E\uFF0C\u5373\u4F7F\u6587\u5B57\u6703\u6A6B\u7F6E",
      "condition": "\u54C1\u76F8",
      "cond.nm": "\u8FD1\u5168\u65B0",
      "cond.sl": "\u8F15\u5EA6\u4F7F\u7528",
      "cond.mp": "\u4E2D\u5EA6\u4F7F\u7528",
      "cond.hp": "\u91CD\u5EA6\u4F7F\u7528",
      "delete": "\u522A\u9664",
      "error.card.unavailable": "\u6B64\u724C\u5728{game}\u4E2D\u7121\u6CD5\u4F7F\u7528",
      "error.card.banned": "\u6B64\u724C\u5728{format}\u4E2D\u88AB\u7981\u7528",
      "error.card.not-legal": "\u6B64\u724C\u5728{format}\u4E2D\u4E0D\u5408\u6CD5",
      "error.deck.too-few-cards": "\u5728{format}\u4E2D\uFF0C\u5957\u724C\u81F3\u5C11\u9700\u8981{min}\u5F35\u724C",
      "error.deck.too-many-cards": "\u5728{format}\u4E2D\uFF0C\u5957\u724C\u6700\u591A\u53EA\u80FD\u6709{max}\u5F35\u724C",
      "error.zone.too-few-cards": "{zone}\u81F3\u5C11\u9700\u8981{min}\u5F35\u724C",
      "error.zone.too-many-cards": "{zone}\u6700\u591A\u53EA\u80FD\u6709{max}\u5F35\u724C",
      "export": "\u532F\u51FA",
      "finish": "\u5DE5\u85DD",
      "fin.nf": "\u975E\u9583",
      "fin.f": "\u9583\u5361",
      "fin.et": "\u8755\u523B\u9583",
      "format": "\u8CFD\u5236",
      "format.standard": "\u6A19\u6E96",
      "format.future": "\u672A\u4F86\u6A19\u6E96",
      "format.historic": "\u53F2\u8E5F",
      "format.timeless": "\u6C38\u6046",
      "format.gladiator": "\u89D2\u9B25\u58EB",
      "format.pioneer": "\u5148\u9A45",
      "format.modern": "\u8FD1\u4EE3",
      "format.legacy": "\u85AA\u50B3",
      "format.pauper": "\u7D14\u9435",
      "format.vintage": "\u7279\u9078",
      "format.penny": "\u4FBF\u58EB\u6050\u6016",
      "format.commander": "\u6307\u63EE\u5B98\uFF08EDH\uFF09",
      "format.oathbreaker": "\u7834\u8A93\u8005",
      "format.standard_brawl": "\u6A19\u6E96\u722D\u92D2",
      "format.brawl": "\u722D\u92D2",
      "format.competitive_brawl": "\u7AF6\u6280\u722D\u92D2",
      "format.alchemy": "\u7149\u91D1",
      "format.pauper_commander": "\u7D14\u9435\u6307\u63EE\u5B98",
      "format.duel": "\u6C7A\u9B25\u6307\u63EE\u5B98",
      "format.oldschool": "\u8001\u6D3E 93/94",
      "format.premodern": "\u524D\u8FD1\u4EE3",
      "format.predh": "\u524DEDH",
      "format.tlr": "\u5C0F\u9818\u8896\uFF1A\u91CD\u751F",
      "format.kitchen_table": "\u9910\u684C",
      "format.kitchen_commander": "\u9910\u684C\u6307\u63EE\u5B98",
      "game": "\u5E73\u53F0",
      "game.paper": "\u5BE6\u9AD4",
      "game.mtgo": "\u9B54\u6CD5\u98A8\u96F2\u6703\u7DDA\u4E0A\u7248",
      "game.arena": "\u7AF6\u6280\u5834",
      "group-by": "\u5206\u7D44\u65B9\u5F0F",
      "import": "\u532F\u5165",
      "keyword": "\u95DC\u9375\u8A5E",
      "keyword.none": "\u7121\u95DC\u9375\u8A5E",
      "language": "\u8A9E\u8A00",
      "lang.en": "\u82F1\u6587",
      "lang.es": "\u897F\u73ED\u7259\u6587",
      "lang.fr": "\u6CD5\u6587",
      "lang.de": "\u5FB7\u6587",
      "lang.it": "\u7FA9\u5927\u5229\u6587",
      "lang.pt": "\u8461\u8404\u7259\u6587",
      "lang.ko": "\u97D3\u6587",
      "lang.ja": "\u65E5\u6587",
      "lang.ru": "\u4FC4\u6587",
      "lang.zhs": "\u7C21\u9AD4\u4E2D\u6587",
      "lang.zht": "\u7E41\u9AD4\u4E2D\u6587",
      "lang.he": "\u5E0C\u4F2F\u4F86\u6587",
      "lang.la": "\u62C9\u4E01\u6587",
      "lang.grc": "\u53E4\u5E0C\u81D8\u6587",
      "lang.ar": "\u963F\u62C9\u4F2F\u6587",
      "lang.sa": "\u68B5\u6587",
      "lang.ph": "\u975E\u745E\u514B\u897F\u4E9E\u6587",
      "lang.qya": "\u6606\u96C5\u8A9E",
      "lang.dw": "\u77EE\u4EBA\u8A9E",
      "lang.tlh": "\u514B\u6797\u8CA2\u8A9E",
      "mana-value": "\u9B54\u6CD5\u529B\u503C",
      "mana-value.none": "\u7121\u9B54\u6CD5\u529B\u8CBB\u7528",
      "mtg.land": "\u5730",
      "mtg.ravnica-guild": "\u62C9\u5C3C\u5361\u516C\u6703",
      "mtg.azorius": "\u4FC4\u4F50\u7ACB",
      "mtg.dimir": "\u5E95\u5BC6\u723E",
      "mtg.rakdos": "\u62C9\u9438\u53F8",
      "mtg.gruul": "\u53E4\u9B6F",
      "mtg.selesnya": "\u745F\u96F7\u5C3C\u4E9E",
      "mtg.orzhov": "\u6B50\u4F50\u592B",
      "mtg.izzet": "\u4F0A\u6377",
      "mtg.golgari": "\u845B\u52A0\u7406",
      "mtg.boros": "\u6CE2\u6D1B\u65AF",
      "mtg.simic": "\u6790\u7C73\u514B",
      "mtg.strixhaven-college": "\u65AF\u7FE0\u6D77\u6587\u5B78\u9662",
      "mtg.silverquill": "\u9280\u6BEB",
      "mtg.prismari": "\u7CB9\u9E97",
      "mtg.witherbloom": "\u9761\u83EF",
      "mtg.lorehold": "\u8861\u9451",
      "mtg.quandrix": "\u91CF\u6790",
      "mtg.hexhaven-college": "\u5492\u6D77\u6587\u5B78\u9662",
      "mtg.fatehold": "\u547D\u904B\u9662",
      "mtg.theorix": "\u7406\u8AD6\u514B\u65AF",
      "mtg.stingerquill": "\u523A\u6BEB",
      "mtg.konstrari": "\u5EB7\u65AF\u7279\u62C9\u91CC",
      "mtg.vigorbloom": "\u6D3B\u529B\u7DBB",
      "mtg.alara-shard": "\u963F\u62C9\u82E5\u788E\u7247",
      "mtg.esper": "\u827E\u65AF\u6CE2",
      "mtg.grixis": "\u683C\u5229\u6975",
      "mtg.jund": "\u52C7\u5F97",
      "mtg.naya": "\u7D0D\u96C5",
      "mtg.bant": "\u73ED\u7279",
      "mtg.new-capenna-family": "\u65B0\u5361\u4F69\u7D0D\u5BB6\u65CF",
      "mtg.obscura": "\u79D8\u805E\u5E6B",
      "mtg.maestros": "\u7D55\u85DD\u76DF",
      "mtg.riveteers": "\u52E4\u5DE5\u806F",
      "mtg.cabaretti": "\u6A02\u821E\u6703",
      "mtg.brokers": "\u6276\u6FDF\u793E",
      "mtg.tarkir-clan": "\u97C3\u5951\u6C0F\u65CF",
      "mtg.abzan": "\u963F\u5E03\u8D0A",
      "mtg.jeskai": "\u6F54\u65AF\u51F1",
      "mtg.sultai": "\u8607\u52D2\u53F0",
      "mtg.mardu": "\u746A\u723E\u90FD",
      "mtg.temur": "\u9435\u6728\u723E",
      "mtg.ikoria-triome": "\u4F9D\u514B\u9ECE\u7FA4\u7CFB",
      "mtg.indatha": "\u56E0\u9054\u6C99",
      "mtg.raugrin": "\u6D1B\u683C\u51CC",
      "mtg.zagoth": "\u672D\u82DF\u65AF",
      "mtg.savai": "\u6492\u7DAD\u8036",
      "mtg.ketria": "\u514B\u5D14\u4E9E",
      "mtg.apocalypse-wedge": "\u5929\u555F\u6954\u5F62",
      "mtg.necra": "\u5948\u514B\u62C9",
      "mtg.raka": "\u62C9\u5361",
      "mtg.ana": "\u963F\u7D0D",
      "mtg.dega": "\u8FEA\u52A0",
      "mtg.ceta": "\u8CFD\u5854",
      "mtg.artifice": "\u5DE7\u6280",
      "mtg.aggression": "\u4FB5\u7565",
      "mtg.chaos": "\u6DF7\u6C8C",
      "mtg.altruism": "\u5229\u4ED6",
      "mtg.growth": "\u6210\u9577",
      "mtg.nephilim": "\u5DE8\u795E\u9748",
      "mtg.yore-tiller": "\u8015\u53E4",
      "mtg.glint-eye": "\u9583\u7738",
      "mtg.dune-brood": "\u6C99\u88D4",
      "mtg.ink-treader": "\u8E0F\u58A8",
      "mtg.witch-maw": "\u5DEB\u984E",
      "new-deck": "\u65B0\u5957\u724C",
      "name": "\u540D\u7A31",
      "name-overlays": "\u540D\u7A31\u8986\u84CB",
      "name-overlays.desc": "\u5728\u770B\u4E0D\u5230\u724C\u540D\u7684\u5730\u65B9\u986F\u793A\u724C\u540D",
      "none": "\u7121",
      "number": "\u7DE8\u865F",
      "order-by": "\u6392\u5E8F\u65B9\u5F0F",
      "price": "\u50F9\u683C",
      "price.usd": "\u50F9\u683C - USD",
      "price.eur": "\u50F9\u683C - EUR",
      "price.tix": "\u50F9\u683C - TIX",
      "print": "\u7248\u672C",
      "print.find": "\u5C0B\u627E\u7248\u672C",
      "print.clear": "\u91CD\u8A2D\u7248\u672C",
      "quantity": "\u6578\u91CF",
      "quantity.increment": "\u589E\u52A0\u6578\u91CF",
      "quantity.decrement": "\u6E1B\u5C11\u6578\u91CF",
      "rank": "\u6392\u540D",
      "rank.edhrec": "\u6392\u540D - EDHREC",
      "rank.penny": "\u6392\u540D - \u4FBF\u58EB\u6050\u6016",
      "rarity": "\u7A00\u6709\u5EA6",
      "rarity.common": "\u666E\u901A",
      "rarity.uncommon": "\u975E\u666E\u901A",
      "rarity.rare": "\u7A00\u6709",
      "rarity.mythic": "\u79D8\u7A00",
      "rarity.special": "\u7279\u6B8A",
      "rarity.bonus": "\u984D\u5916",
      "search": "\u641C\u5C0B",
      "search.reset": "\u91CD\u8A2D\u641C\u5C0B",
      "search.clear": "\u6E05\u9664\u641C\u5C0B",
      "set": "\u7CFB\u5217",
      "show-quantity": "\u986F\u793A\u6578\u91CF",
      "show-quantity.desc": "\u5C07\u591A\u5F35\u76F8\u540C\u7684\u724C\u5408\u4F75\u70BA\u4E00\u5F35\u4E26\u986F\u793A\u6578\u91CF",
      "tag": "\u6A19\u7C64",
      "tag.none": "\u7121\u6A19\u7C64",
      "tag.add": "\u65B0\u589E\u6A19\u7C64",
      "tags": "\u6A19\u7C64",
      "type": "\u985E\u5225",
      "type.all-creature": "\u6240\u6709\u751F\u7269\u985E\u5225",
      "type.all-land": "\u6240\u6709\u5730\u985E\u5225",
      "type.primary": "\u4E3B\u985E\u5225",
      "type.sub": "\u526F\u985E\u5225",
      "unknown": "\u672A\u77E5",
      "unspecified": "\u672A\u6307\u5B9A",
      "zone": "\u5340\u57DF",
      "zone.vanguard": "\u5148\u92D2",
      "zone.conspiracy": "\u8A6D\u5C40",
      "zone.hero": "\u82F1\u96C4",
      "zone.cmdr": "\u6307\u63EE\u5B98",
      "zone.oathbreaker": "\u7834\u8A93\u8005",
      "zone.cmpn": "\u884C\u4FB6",
      "zone.main": "\u5957\u724C",
      "zone.sb": "\u5099\u724C",
      "zone.stickers": "\u8CBC\u7D19\u5957\u724C",
      "zone.attractions": "\u666F\u9EDE\u5957\u724C",
      "zone.contraptions": "\u5947\u68B0\u5957\u724C",
      "zone.planar": "\u6642\u7A7A\u5957\u724C",
      "zone.schemes": "\u9B54\u738B\u8A08\u756B\u5957\u724C",
      "zone.tokens": "\u884D\u751F\u7269",
      "zone.mb": "\u5019\u9078",
      "zone.ab": "\u5F85\u8CFC"
    };
  }
});

// localisation/simplified-chinese.ts
var zhs;
var init_simplified_chinese = __esm({
  "localisation/simplified-chinese.ts"() {
    zhs = {
      "artist": "\u753B\u5E08",
      "artist.none": "\u65E0\u63D2\u753B",
      "by-zone": "\u6309\u533A\u57DF",
      "card-name": "\u724C\u540D",
      "collector-number": "\u6536\u85CF\u7F16\u53F7",
      "color": "\u989C\u8272",
      "color-identity": "\u6807\u8BC6\u8272",
      "color.c": "\u65E0\u8272",
      "color.w": "\u767D\u8272",
      "color.u": "\u84DD\u8272",
      "color.b": "\u9ED1\u8272",
      "color.r": "\u7EA2\u8272",
      "color.g": "\u7EFF\u8272",
      "color.wu": "\u767D\u84DD",
      "color.ub": "\u84DD\u9ED1",
      "color.br": "\u9ED1\u7EA2",
      "color.rg": "\u7EA2\u7EFF",
      "color.gw": "\u7EFF\u767D",
      "color.wb": "\u767D\u9ED1",
      "color.ur": "\u84DD\u7EA2",
      "color.bg": "\u9ED1\u7EFF",
      "color.rw": "\u7EA2\u767D",
      "color.gu": "\u7EFF\u84DD",
      "color.wub": "\u767D\u84DD\u9ED1",
      "color.ubr": "\u84DD\u9ED1\u7EA2",
      "color.brg": "\u9ED1\u7EA2\u7EFF",
      "color.rgw": "\u7EA2\u7EFF\u767D",
      "color.gwu": "\u7EFF\u767D\u84DD",
      "color.wbg": "\u767D\u9ED1\u7EFF",
      "color.urw": "\u84DD\u7EA2\u767D",
      "color.bgu": "\u9ED1\u7EFF\u84DD",
      "color.rwb": "\u7EA2\u767D\u9ED1",
      "color.gur": "\u7EFF\u84DD\u7EA2",
      "color.ubrg": "\u975E\u767D",
      "color.brgw": "\u975E\u84DD",
      "color.rgwu": "\u975E\u9ED1",
      "color.gwub": "\u975E\u7EA2",
      "color.wubr": "\u975E\u7EFF",
      "color.wubrg": "\u4E94\u8272",
      "color.gold": "\u91D1\u8272",
      "color.pink": "\u7C89\u8272",
      "compact-mode": "\u7D27\u51D1\u6A21\u5F0F",
      "compact-mode.desc": "\u5C06\u6240\u6709\u724C\u671D\u540C\u4E00\u65B9\u5411\u6446\u653E\uFF0C\u5373\u4F7F\u6587\u5B57\u4F1A\u6A2A\u7F6E",
      "condition": "\u54C1\u76F8",
      "cond.nm": "\u8FD1\u5168\u65B0",
      "cond.sl": "\u8F7B\u5EA6\u4F7F\u7528",
      "cond.mp": "\u4E2D\u5EA6\u4F7F\u7528",
      "cond.hp": "\u91CD\u5EA6\u4F7F\u7528",
      "delete": "\u5220\u9664",
      "error.card.unavailable": "\u6B64\u724C\u5728{game}\u4E2D\u4E0D\u53EF\u7528",
      "error.card.banned": "\u6B64\u724C\u5728{format}\u4E2D\u88AB\u7981\u7528",
      "error.card.not-legal": "\u6B64\u724C\u5728{format}\u4E2D\u4E0D\u5408\u6CD5",
      "error.deck.too-few-cards": "\u5728{format}\u4E2D\uFF0C\u5957\u724C\u81F3\u5C11\u9700\u8981{min}\u5F20\u724C",
      "error.deck.too-many-cards": "\u5728{format}\u4E2D\uFF0C\u5957\u724C\u6700\u591A\u53EA\u80FD\u6709{max}\u5F20\u724C",
      "error.zone.too-few-cards": "{zone}\u81F3\u5C11\u9700\u8981{min}\u5F20\u724C",
      "error.zone.too-many-cards": "{zone}\u6700\u591A\u53EA\u80FD\u6709{max}\u5F20\u724C",
      "export": "\u5BFC\u51FA",
      "finish": "\u5DE5\u827A",
      "fin.nf": "\u975E\u95EA",
      "fin.f": "\u95EA\u5361",
      "fin.et": "\u8680\u523B\u95EA",
      "format": "\u8D5B\u5236",
      "format.standard": "\u6807\u51C6",
      "format.future": "\u672A\u6765\u6807\u51C6",
      "format.historic": "\u53F2\u8FF9",
      "format.timeless": "\u6C38\u6052",
      "format.gladiator": "\u89D2\u6597\u58EB",
      "format.pioneer": "\u5148\u9A71",
      "format.modern": "\u8FD1\u4EE3",
      "format.legacy": "\u85AA\u4F20",
      "format.pauper": "\u7EAF\u94C1",
      "format.vintage": "\u7279\u9009",
      "format.penny": "\u4FBF\u58EB\u6050\u6016",
      "format.commander": "\u6307\u6325\u5B98\uFF08EDH\uFF09",
      "format.oathbreaker": "\u7834\u8A93\u8005",
      "format.standard_brawl": "\u6807\u51C6\u4E89\u950B",
      "format.brawl": "\u4E89\u950B",
      "format.competitive_brawl": "\u7ADE\u6280\u4E89\u950B",
      "format.alchemy": "\u70BC\u91D1",
      "format.pauper_commander": "\u7EAF\u94C1\u6307\u6325\u5B98",
      "format.duel": "\u51B3\u6597\u6307\u6325\u5B98",
      "format.oldschool": "\u8001\u6D3E 93/94",
      "format.premodern": "\u524D\u8FD1\u4EE3",
      "format.predh": "\u524DEDH",
      "format.tlr": "\u5C0F\u9886\u8896\uFF1A\u91CD\u751F",
      "format.kitchen_table": "\u9910\u684C",
      "format.kitchen_commander": "\u9910\u684C\u6307\u6325\u5B98",
      "game": "\u5E73\u53F0",
      "game.paper": "\u5B9E\u4F53",
      "game.mtgo": "\u4E07\u667A\u724C\u5728\u7EBF",
      "game.arena": "\u7ADE\u6280\u573A",
      "group-by": "\u5206\u7EC4\u65B9\u5F0F",
      "import": "\u5BFC\u5165",
      "keyword": "\u5173\u952E\u8BCD",
      "keyword.none": "\u65E0\u5173\u952E\u8BCD",
      "language": "\u8BED\u8A00",
      "lang.en": "\u82F1\u8BED",
      "lang.es": "\u897F\u73ED\u7259\u8BED",
      "lang.fr": "\u6CD5\u8BED",
      "lang.de": "\u5FB7\u8BED",
      "lang.it": "\u610F\u5927\u5229\u8BED",
      "lang.pt": "\u8461\u8404\u7259\u8BED",
      "lang.ko": "\u97E9\u8BED",
      "lang.ja": "\u65E5\u8BED",
      "lang.ru": "\u4FC4\u8BED",
      "lang.zhs": "\u7B80\u4F53\u4E2D\u6587",
      "lang.zht": "\u7E41\u4F53\u4E2D\u6587",
      "lang.he": "\u5E0C\u4F2F\u6765\u8BED",
      "lang.la": "\u62C9\u4E01\u8BED",
      "lang.grc": "\u53E4\u5E0C\u814A\u8BED",
      "lang.ar": "\u963F\u62C9\u4F2F\u8BED",
      "lang.sa": "\u68B5\u8BED",
      "lang.ph": "\u975E\u745E\u514B\u897F\u4E9A\u8BED",
      "lang.qya": "\u6606\u96C5\u8BED",
      "lang.dw": "\u77EE\u4EBA\u8BED",
      "lang.tlh": "\u514B\u6797\u8D21\u8BED",
      "mana-value": "\u6CD5\u672F\u529B\u503C",
      "mana-value.none": "\u65E0\u6CD5\u672F\u529B\u8D39\u7528",
      "mtg.land": "\u5730",
      "mtg.ravnica-guild": "\u62C9\u5C3C\u5361\u516C\u4F1A",
      "mtg.azorius": "\u4FC4\u4F50\u7ACB",
      "mtg.dimir": "\u5E95\u5BC6\u5C14",
      "mtg.rakdos": "\u62C9\u94CE\u53F8",
      "mtg.gruul": "\u53E4\u9C81",
      "mtg.selesnya": "\u745F\u96F7\u5C3C\u4E9A",
      "mtg.orzhov": "\u6B27\u4F50\u592B",
      "mtg.izzet": "\u4F0A\u6377",
      "mtg.golgari": "\u845B\u52A0\u7406",
      "mtg.boros": "\u6CE2\u6D1B\u65AF",
      "mtg.simic": "\u6790\u7C73\u514B",
      "mtg.strixhaven-college": "\u65AF\u7FE0\u6D77\u6587\u5B66\u9662",
      "mtg.silverquill": "\u94F6\u6BEB",
      "mtg.prismari": "\u7CB9\u4E3D",
      "mtg.witherbloom": "\u9761\u534E",
      "mtg.lorehold": "\u8861\u9274",
      "mtg.quandrix": "\u91CF\u6790",
      "mtg.hexhaven-college": "\u5492\u6D77\u6587\u5B66\u9662",
      "mtg.fatehold": "\u547D\u8FD0\u9662",
      "mtg.theorix": "\u7406\u8BBA\u514B\u65AF",
      "mtg.stingerquill": "\u523A\u6BEB",
      "mtg.konstrari": "\u5EB7\u65AF\u7279\u62C9\u91CC",
      "mtg.vigorbloom": "\u6D3B\u529B\u7EFD",
      "mtg.alara-shard": "\u963F\u62C9\u82E5\u788E\u7247",
      "mtg.esper": "\u827E\u65AF\u6CE2",
      "mtg.grixis": "\u683C\u5229\u6781",
      "mtg.jund": "\u52C7\u5F97",
      "mtg.naya": "\u7EB3\u96C5",
      "mtg.bant": "\u73ED\u7279",
      "mtg.new-capenna-family": "\u65B0\u5361\u4F69\u7EB3\u5BB6\u65CF",
      "mtg.obscura": "\u79D8\u95FB\u5E2E",
      "mtg.maestros": "\u7EDD\u827A\u76DF",
      "mtg.riveteers": "\u52E4\u5DE5\u8054",
      "mtg.cabaretti": "\u4E50\u821E\u4F1A",
      "mtg.brokers": "\u6276\u6D4E\u793E",
      "mtg.tarkir-clan": "\u9791\u5951\u6C0F\u65CF",
      "mtg.abzan": "\u963F\u5E03\u8D5E",
      "mtg.jeskai": "\u6D01\u65AF\u51EF",
      "mtg.sultai": "\u82CF\u52D2\u53F0",
      "mtg.mardu": "\u739B\u5C14\u90FD",
      "mtg.temur": "\u94C1\u6728\u5C14",
      "mtg.ikoria-triome": "\u4F9D\u514B\u9ECE\u7FA4\u7CFB",
      "mtg.indatha": "\u56E0\u8FBE\u6C99",
      "mtg.raugrin": "\u6D1B\u683C\u51CC",
      "mtg.zagoth": "\u672D\u82DF\u65AF",
      "mtg.savai": "\u6492\u7EF4\u8036",
      "mtg.ketria": "\u514B\u5D14\u4E9A",
      "mtg.apocalypse-wedge": "\u542F\u4E16\u6954\u5F62",
      "mtg.necra": "\u5948\u514B\u62C9",
      "mtg.raka": "\u62C9\u5361",
      "mtg.ana": "\u963F\u7EB3",
      "mtg.dega": "\u8FEA\u52A0",
      "mtg.ceta": "\u8D5B\u5854",
      "mtg.artifice": "\u5DE7\u6280",
      "mtg.aggression": "\u4FB5\u7565",
      "mtg.chaos": "\u6DF7\u6C8C",
      "mtg.altruism": "\u5229\u4ED6",
      "mtg.growth": "\u6210\u957F",
      "mtg.nephilim": "\u5DE8\u795E\u7075",
      "mtg.yore-tiller": "\u5524\u5F80",
      "mtg.glint-eye": "\u70C1\u76EE",
      "mtg.dune-brood": "\u821E\u7802",
      "mtg.ink-treader": "\u6620\u58A8",
      "mtg.witch-maw": "\u996E\u5492",
      "new-deck": "\u65B0\u5957\u724C",
      "name": "\u540D\u79F0",
      "name-overlays": "\u540D\u79F0\u8986\u76D6",
      "name-overlays.desc": "\u5728\u770B\u4E0D\u5230\u724C\u540D\u7684\u5730\u65B9\u663E\u793A\u724C\u540D",
      "none": "\u65E0",
      "number": "\u7F16\u53F7",
      "order-by": "\u6392\u5E8F\u65B9\u5F0F",
      "price": "\u4EF7\u683C",
      "price.usd": "\u4EF7\u683C - USD",
      "price.eur": "\u4EF7\u683C - EUR",
      "price.tix": "\u4EF7\u683C - TIX",
      "print": "\u7248\u672C",
      "print.find": "\u67E5\u627E\u7248\u672C",
      "print.clear": "\u91CD\u7F6E\u7248\u672C",
      "quantity": "\u6570\u91CF",
      "quantity.increment": "\u589E\u52A0\u6570\u91CF",
      "quantity.decrement": "\u51CF\u5C11\u6570\u91CF",
      "rank": "\u6392\u540D",
      "rank.edhrec": "\u6392\u540D - EDHREC",
      "rank.penny": "\u6392\u540D - \u4FBF\u58EB\u6050\u6016",
      "rarity": "\u7A00\u6709\u5EA6",
      "rarity.common": "\u666E\u901A",
      "rarity.uncommon": "\u975E\u666E\u901A",
      "rarity.rare": "\u7A00\u6709",
      "rarity.mythic": "\u79D8\u7A00",
      "rarity.special": "\u7279\u6B8A",
      "rarity.bonus": "\u989D\u5916",
      "search": "\u641C\u7D22",
      "search.reset": "\u91CD\u7F6E\u641C\u7D22",
      "search.clear": "\u6E05\u9664\u641C\u7D22",
      "set": "\u7CFB\u5217",
      "show-quantity": "\u663E\u793A\u6570\u91CF",
      "show-quantity.desc": "\u5C06\u591A\u5F20\u76F8\u540C\u7684\u724C\u5408\u5E76\u4E3A\u4E00\u5F20\u5E76\u663E\u793A\u6570\u91CF",
      "tag": "\u6807\u7B7E",
      "tag.none": "\u65E0\u6807\u7B7E",
      "tag.add": "\u6DFB\u52A0\u6807\u7B7E",
      "tags": "\u6807\u7B7E",
      "type": "\u7C7B\u522B",
      "type.all-creature": "\u6240\u6709\u751F\u7269\u7C7B\u522B",
      "type.all-land": "\u6240\u6709\u5730\u7C7B\u522B",
      "type.primary": "\u4E3B\u7C7B\u522B",
      "type.sub": "\u526F\u7C7B\u522B",
      "unknown": "\u672A\u77E5",
      "unspecified": "\u672A\u6307\u5B9A",
      "zone": "\u533A\u57DF",
      "zone.vanguard": "\u5148\u950B",
      "zone.conspiracy": "\u8BE1\u5C40",
      "zone.hero": "\u82F1\u96C4",
      "zone.cmdr": "\u6307\u6325\u5B98",
      "zone.oathbreaker": "\u7834\u8A93\u8005",
      "zone.cmpn": "\u884C\u4FA3",
      "zone.main": "\u5957\u724C",
      "zone.sb": "\u5907\u724C",
      "zone.stickers": "\u8D34\u7EB8\u5957\u724C",
      "zone.attractions": "\u666F\u70B9\u5957\u724C",
      "zone.contraptions": "\u5947\u68B0\u5957\u724C",
      "zone.planar": "\u65F6\u7A7A\u5957\u724C",
      "zone.schemes": "\u9B54\u738B\u8BA1\u5212\u5957\u724C",
      "zone.tokens": "\u884D\u751F\u7269",
      "zone.mb": "\u5019\u9009",
      "zone.ab": "\u5F85\u8D2D"
    };
  }
});

// localisation/russian.ts
var ru;
var init_russian = __esm({
  "localisation/russian.ts"() {
    ru = {
      "artist": "\u0425\u0443\u0434\u043E\u0436\u043D\u0438\u043A",
      "artist.none": "\u0411\u0435\u0437 \u0438\u043B\u043B\u044E\u0441\u0442\u0440\u0430\u0446\u0438\u0438",
      "by-zone": "\u041F\u043E \u0437\u043E\u043D\u0430\u043C",
      "card-name": "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u0430\u0440\u0442\u044B",
      "collector-number": "\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u043E\u043D\u043D\u044B\u0439 \u043D\u043E\u043C\u0435\u0440",
      "color": "\u0426\u0432\u0435\u0442",
      "color-identity": "\u0426\u0432\u0435\u0442\u043E\u0432\u0430\u044F \u043F\u0440\u0438\u043D\u0430\u0434\u043B\u0435\u0436\u043D\u043E\u0441\u0442\u044C",
      "color.c": "\u0411\u0435\u0441\u0446\u0432\u0435\u0442\u043D\u044B\u0439",
      "color.w": "\u0411\u0435\u043B\u044B\u0439",
      "color.u": "\u0421\u0438\u043D\u0438\u0439",
      "color.b": "\u0427\u0435\u0440\u043D\u044B\u0439",
      "color.r": "\u041A\u0440\u0430\u0441\u043D\u044B\u0439",
      "color.g": "\u0417\u0435\u043B\u0435\u043D\u044B\u0439",
      "color.wu": "\u0411\u0435\u043B\u044B\u0439 \u0438 \u0441\u0438\u043D\u0438\u0439",
      "color.ub": "\u0421\u0438\u043D\u0438\u0439 \u0438 \u0447\u0435\u0440\u043D\u044B\u0439",
      "color.br": "\u0427\u0435\u0440\u043D\u044B\u0439 \u0438 \u043A\u0440\u0430\u0441\u043D\u044B\u0439",
      "color.rg": "\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0438 \u0437\u0435\u043B\u0435\u043D\u044B\u0439",
      "color.gw": "\u0417\u0435\u043B\u0435\u043D\u044B\u0439 \u0438 \u0431\u0435\u043B\u044B\u0439",
      "color.wb": "\u0411\u0435\u043B\u044B\u0439 \u0438 \u0447\u0435\u0440\u043D\u044B\u0439",
      "color.ur": "\u0421\u0438\u043D\u0438\u0439 \u0438 \u043A\u0440\u0430\u0441\u043D\u044B\u0439",
      "color.bg": "\u0427\u0435\u0440\u043D\u044B\u0439 \u0438 \u0437\u0435\u043B\u0435\u043D\u044B\u0439",
      "color.rw": "\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0438 \u0431\u0435\u043B\u044B\u0439",
      "color.gu": "\u0417\u0435\u043B\u0435\u043D\u044B\u0439 \u0438 \u0441\u0438\u043D\u0438\u0439",
      "color.wub": "\u0411\u0435\u043B\u044B\u0439, \u0441\u0438\u043D\u0438\u0439 \u0438 \u0447\u0435\u0440\u043D\u044B\u0439",
      "color.ubr": "\u0421\u0438\u043D\u0438\u0439, \u0447\u0435\u0440\u043D\u044B\u0439 \u0438 \u043A\u0440\u0430\u0441\u043D\u044B\u0439",
      "color.brg": "\u0427\u0435\u0440\u043D\u044B\u0439, \u043A\u0440\u0430\u0441\u043D\u044B\u0439 \u0438 \u0437\u0435\u043B\u0435\u043D\u044B\u0439",
      "color.rgw": "\u041A\u0440\u0430\u0441\u043D\u044B\u0439, \u0437\u0435\u043B\u0435\u043D\u044B\u0439 \u0438 \u0431\u0435\u043B\u044B\u0439",
      "color.gwu": "\u0417\u0435\u043B\u0435\u043D\u044B\u0439, \u0431\u0435\u043B\u044B\u0439 \u0438 \u0441\u0438\u043D\u0438\u0439",
      "color.wbg": "\u0411\u0435\u043B\u044B\u0439, \u0447\u0435\u0440\u043D\u044B\u0439 \u0438 \u0437\u0435\u043B\u0435\u043D\u044B\u0439",
      "color.urw": "\u0421\u0438\u043D\u0438\u0439, \u043A\u0440\u0430\u0441\u043D\u044B\u0439 \u0438 \u0431\u0435\u043B\u044B\u0439",
      "color.bgu": "\u0427\u0435\u0440\u043D\u044B\u0439, \u0437\u0435\u043B\u0435\u043D\u044B\u0439 \u0438 \u0441\u0438\u043D\u0438\u0439",
      "color.rwb": "\u041A\u0440\u0430\u0441\u043D\u044B\u0439, \u0431\u0435\u043B\u044B\u0439 \u0438 \u0447\u0435\u0440\u043D\u044B\u0439",
      "color.gur": "\u0417\u0435\u043B\u0435\u043D\u044B\u0439, \u0441\u0438\u043D\u0438\u0439 \u0438 \u043A\u0440\u0430\u0441\u043D\u044B\u0439",
      "color.ubrg": "\u0411\u0435\u0437 \u0431\u0435\u043B\u043E\u0433\u043E",
      "color.brgw": "\u0411\u0435\u0437 \u0441\u0438\u043D\u0435\u0433\u043E",
      "color.rgwu": "\u0411\u0435\u0437 \u0447\u0435\u0440\u043D\u043E\u0433\u043E",
      "color.gwub": "\u0411\u0435\u0437 \u043A\u0440\u0430\u0441\u043D\u043E\u0433\u043E",
      "color.wubr": "\u0411\u0435\u0437 \u0437\u0435\u043B\u0435\u043D\u043E\u0433\u043E",
      "color.wubrg": "\u041F\u044F\u0442\u0438\u0446\u0432\u0435\u0442\u043D\u044B\u0439",
      "color.gold": "\u0417\u043E\u043B\u043E\u0442\u043E\u0439",
      "color.pink": "\u0420\u043E\u0437\u043E\u0432\u044B\u0439",
      "compact-mode": "\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C",
      "compact-mode.desc": "\u0420\u0430\u0441\u043F\u043E\u043B\u0430\u0433\u0430\u0442\u044C \u0432\u0441\u0435 \u043A\u0430\u0440\u0442\u044B \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u043E, \u0434\u0430\u0436\u0435 \u0435\u0441\u043B\u0438 \u0442\u0435\u043A\u0441\u0442 \u043E\u043A\u0430\u0436\u0435\u0442\u0441\u044F \u0431\u043E\u043A\u043E\u043C",
      "condition": "\u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435",
      "cond.nm": "\u041F\u043E\u0447\u0442\u0438 \u043D\u043E\u0432\u0430\u044F",
      "cond.sl": "\u0421\u043B\u0435\u0433\u043A\u0430 \u0438\u0433\u0440\u0430\u043D\u043D\u0430\u044F",
      "cond.mp": "\u0423\u043C\u0435\u0440\u0435\u043D\u043D\u043E \u0438\u0433\u0440\u0430\u043D\u043D\u0430\u044F",
      "cond.hp": "\u0421\u0438\u043B\u044C\u043D\u043E \u0438\u0433\u0440\u0430\u043D\u043D\u0430\u044F",
      "delete": "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
      "error.card.unavailable": "\u042D\u0442\u0430 \u043A\u0430\u0440\u0442\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0432 {game}",
      "error.card.banned": "\u042D\u0442\u0430 \u043A\u0430\u0440\u0442\u0430 \u0437\u0430\u043F\u0440\u0435\u0449\u0435\u043D\u0430 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 {format}",
      "error.card.not-legal": "\u042D\u0442\u0430 \u043A\u0430\u0440\u0442\u0430 \u043D\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0430 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 {format}",
      "error.deck.too-few-cards": "\u0412 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 {format} \u0432 \u043A\u043E\u043B\u043E\u0434\u0435 \u0434\u043E\u043B\u0436\u043D\u043E \u0431\u044B\u0442\u044C \u043D\u0435 \u043C\u0435\u043D\u0435\u0435 {min} \u043A\u0430\u0440\u0442",
      "error.deck.too-many-cards": "\u0412 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 {format} \u0432 \u043A\u043E\u043B\u043E\u0434\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u043D\u0435 \u0431\u043E\u043B\u0435\u0435 {max} \u043A\u0430\u0440\u0442",
      "error.zone.too-few-cards": "\u0412 \u0437\u043E\u043D\u0435 \xAB{zone}\xBB \u0434\u043E\u043B\u0436\u043D\u043E \u0431\u044B\u0442\u044C \u043D\u0435 \u043C\u0435\u043D\u0435\u0435 {min} \u043A\u0430\u0440\u0442",
      "error.zone.too-many-cards": "\u0412 \u0437\u043E\u043D\u0435 \xAB{zone}\xBB \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u043D\u0435 \u0431\u043E\u043B\u0435\u0435 {max} \u043A\u0430\u0440\u0442",
      "export": "\u042D\u043A\u0441\u043F\u043E\u0440\u0442",
      "finish": "\u041F\u043E\u043A\u0440\u044B\u0442\u0438\u0435",
      "fin.nf": "\u041D\u0435 \u0444\u043E\u0439\u043B",
      "fin.f": "\u0424\u043E\u0439\u043B",
      "fin.et": "\u0413\u0440\u0430\u0432\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u0430\u044F \u0444\u043E\u0439\u043B",
      "format": "\u0424\u043E\u0440\u043C\u0430\u0442",
      "format.standard": "\u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442",
      "format.future": "\u0411\u0443\u0434\u0443\u0449\u0438\u0439 \u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442",
      "format.historic": "\u0425\u0438\u0441\u0442\u043E\u0440\u0438\u043A",
      "format.timeless": "\u0422\u0430\u0439\u043C\u043B\u0435\u0441\u0441",
      "format.gladiator": "\u0413\u043B\u0430\u0434\u0438\u0430\u0442\u043E\u0440",
      "format.pioneer": "\u041F\u0438\u043E\u043D\u0435\u0440",
      "format.modern": "\u041C\u043E\u0434\u0435\u0440\u043D",
      "format.legacy": "\u041B\u0435\u0433\u0430\u0441\u0438",
      "format.pauper": "\u041F\u0430\u0443\u043F\u0435\u0440",
      "format.vintage": "\u0412\u0438\u043D\u0442\u0430\u0436",
      "format.penny": "\u041F\u0435\u043D\u043D\u0438 \u0414\u0440\u0435\u0434\u0444\u0443\u043B",
      "format.commander": "\u041A\u043E\u043C\u0430\u043D\u0434\u0438\u0440 (EDH)",
      "format.oathbreaker": "\u041E\u0443\u0441\u0431\u0440\u0435\u0439\u043A\u0435\u0440",
      "format.standard_brawl": "\u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u043D\u044B\u0439 \u0411\u0440\u0430\u0432\u043B",
      "format.brawl": "\u0411\u0440\u0430\u0432\u043B",
      "format.competitive_brawl": "\u0421\u043E\u0440\u0435\u0432\u043D\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0411\u0440\u0430\u0432\u043B",
      "format.alchemy": "\u0410\u043B\u0445\u0438\u043C\u0438\u044F",
      "format.pauper_commander": "\u041F\u0430\u0443\u043F\u0435\u0440-\u041A\u043E\u043C\u0430\u043D\u0434\u0438\u0440",
      "format.duel": "\u0414\u0443\u044D\u043B\u044C\u043D\u044B\u0439 \u041A\u043E\u043C\u0430\u043D\u0434\u0438\u0440",
      "format.oldschool": "\u041E\u043B\u0434\u0441\u043A\u0443\u043B 93/94",
      "format.premodern": "\u041F\u0440\u0435\u043C\u043E\u0434\u0435\u0440\u043D",
      "format.predh": "\u041F\u0440\u0435-EDH",
      "format.tlr": "\u0422\u0430\u0439\u043D\u0438 \u041B\u0438\u0434\u0435\u0440\u0441: \u0420\u0435\u0431\u043E\u0440\u043D",
      "format.kitchen_table": "\u041A\u0443\u0445\u043E\u043D\u043D\u044B\u0439 \u0441\u0442\u043E\u043B",
      "format.kitchen_commander": "\u041A\u0443\u0445\u043E\u043D\u043D\u044B\u0439 \u041A\u043E\u043C\u0430\u043D\u0434\u0438\u0440",
      "game": "\u041F\u043B\u0430\u0442\u0444\u043E\u0440\u043C\u0430",
      "game.paper": "\u0411\u0443\u043C\u0430\u0436\u043D\u0430\u044F",
      "game.mtgo": "\u041C\u044D\u0434\u0436\u0438\u043A \u041E\u043D\u043B\u0430\u0439\u043D",
      "game.arena": "\u0410\u0440\u0435\u043D\u0430",
      "group-by": "\u0413\u0440\u0443\u043F\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043F\u043E",
      "import": "\u0418\u043C\u043F\u043E\u0440\u0442",
      "keyword": "\u041A\u043B\u044E\u0447\u0435\u0432\u043E\u0435 \u0441\u043B\u043E\u0432\u043E",
      "keyword.none": "\u041D\u0435\u0442 \u043A\u043B\u044E\u0447\u0435\u0432\u044B\u0445 \u0441\u043B\u043E\u0432",
      "language": "\u042F\u0437\u044B\u043A",
      "lang.en": "\u0410\u043D\u0433\u043B\u0438\u0439\u0441\u043A\u0438\u0439",
      "lang.es": "\u0418\u0441\u043F\u0430\u043D\u0441\u043A\u0438\u0439",
      "lang.fr": "\u0424\u0440\u0430\u043D\u0446\u0443\u0437\u0441\u043A\u0438\u0439",
      "lang.de": "\u041D\u0435\u043C\u0435\u0446\u043A\u0438\u0439",
      "lang.it": "\u0418\u0442\u0430\u043B\u044C\u044F\u043D\u0441\u043A\u0438\u0439",
      "lang.pt": "\u041F\u043E\u0440\u0442\u0443\u0433\u0430\u043B\u044C\u0441\u043A\u0438\u0439",
      "lang.ko": "\u041A\u043E\u0440\u0435\u0439\u0441\u043A\u0438\u0439",
      "lang.ja": "\u042F\u043F\u043E\u043D\u0441\u043A\u0438\u0439",
      "lang.ru": "\u0420\u0443\u0441\u0441\u043A\u0438\u0439",
      "lang.zhs": "\u041A\u0438\u0442\u0430\u0439\u0441\u043A\u0438\u0439 (\u0443\u043F\u0440\u043E\u0449\u0435\u043D\u043D\u044B\u0439)",
      "lang.zht": "\u041A\u0438\u0442\u0430\u0439\u0441\u043A\u0438\u0439 (\u0442\u0440\u0430\u0434\u0438\u0446\u0438\u043E\u043D\u043D\u044B\u0439)",
      "lang.he": "\u0418\u0432\u0440\u0438\u0442",
      "lang.la": "\u041B\u0430\u0442\u044B\u043D\u044C",
      "lang.grc": "\u0414\u0440\u0435\u0432\u043D\u0435\u0433\u0440\u0435\u0447\u0435\u0441\u043A\u0438\u0439",
      "lang.ar": "\u0410\u0440\u0430\u0431\u0441\u043A\u0438\u0439",
      "lang.sa": "\u0421\u0430\u043D\u0441\u043A\u0440\u0438\u0442",
      "lang.ph": "\u0424\u0438\u0440\u0435\u043A\u0441\u0438\u0439\u0441\u043A\u0438\u0439",
      "lang.qya": "\u041A\u0432\u0435\u043D\u044C\u044F",
      "lang.dw": "\u0413\u043D\u043E\u043C\u0438\u0439",
      "lang.tlh": "\u041A\u043B\u0438\u043D\u0433\u043E\u043D\u0441\u043A\u0438\u0439",
      "mana-value": "\u041C\u0430\u043D\u043E\u0432\u0430\u044F \u0446\u0435\u043D\u043D\u043E\u0441\u0442\u044C",
      "mana-value.none": "\u0411\u0435\u0437 \u043C\u0430\u043D\u0430-\u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u0438",
      "mtg.land": "\u0417\u0435\u043C\u043B\u044F",
      "mtg.ravnica-guild": "\u0413\u0438\u043B\u044C\u0434\u0438\u044F \u0420\u0430\u0432\u043D\u0438\u043A\u0438",
      "mtg.azorius": "\u0410\u0437\u043E\u0440\u0438\u0443\u0441",
      "mtg.dimir": "\u0414\u0438\u043C\u0438\u0440",
      "mtg.rakdos": "\u0420\u0430\u043A\u0434\u043E\u0441",
      "mtg.gruul": "\u0413\u0440\u0443\u0443\u043B",
      "mtg.selesnya": "\u0421\u0435\u043B\u0435\u0437\u043D\u0438\u044F",
      "mtg.orzhov": "\u041E\u0440\u0437\u043E\u0432",
      "mtg.izzet": "\u0418\u0437\u0437\u0435\u0442",
      "mtg.golgari": "\u0413\u043E\u043B\u0433\u0430\u0440\u0438",
      "mtg.boros": "\u0411\u043E\u0440\u043E\u0441",
      "mtg.simic": "\u0421\u0438\u043C\u0438\u043A",
      "mtg.strixhaven-college": "\u041A\u043E\u043B\u043B\u0435\u0434\u0436 \u0421\u0442\u0440\u0438\u043A\u0441\u0445\u0435\u0439\u0432\u0435\u043D\u0430",
      "mtg.silverquill": "\u0421\u0438\u043B\u044C\u0432\u0435\u0440\u043A\u0432\u0438\u043B\u043B",
      "mtg.prismari": "\u041F\u0440\u0438\u0437\u043C\u0430\u0440\u0438",
      "mtg.witherbloom": "\u0412\u0438\u0437\u0435\u0440\u0431\u043B\u0443\u043C",
      "mtg.lorehold": "\u041B\u043E\u0440\u0445\u043E\u043B\u0434",
      "mtg.quandrix": "\u041A\u0432\u0430\u043D\u0434\u0440\u0438\u043A\u0441",
      "mtg.hexhaven-college": "\u041A\u043E\u043B\u043B\u0435\u0434\u0436 \u0425\u0435\u043A\u0441\u0445\u0435\u0439\u0432\u0435\u043D\u0430",
      "mtg.fatehold": "\u0424\u0435\u0439\u0442\u0445\u043E\u043B\u0434",
      "mtg.theorix": "\u0422\u0435\u043E\u0440\u0438\u043A\u0441",
      "mtg.stingerquill": "\u0421\u0442\u0438\u043D\u0433\u0435\u0440\u043A\u0432\u0438\u043B\u043B",
      "mtg.konstrari": "\u041A\u043E\u043D\u0441\u0442\u0440\u0430\u0440\u0438",
      "mtg.vigorbloom": "\u0412\u0438\u0433\u043E\u0440\u0431\u043B\u0443\u043C",
      "mtg.alara-shard": "\u041E\u0441\u043A\u043E\u043B\u043E\u043A \u0410\u043B\u0430\u0440\u044B",
      "mtg.esper": "\u042D\u0441\u043F\u0435\u0440",
      "mtg.grixis": "\u0413\u0440\u0438\u043A\u0441\u0438\u0441",
      "mtg.jund": "\u0414\u0436\u0430\u043D\u0434",
      "mtg.naya": "\u041D\u0430\u044F",
      "mtg.bant": "\u0411\u044D\u043D\u0442",
      "mtg.new-capenna-family": "\u0421\u0435\u043C\u044C\u044F \u041D\u044C\u044E-\u041A\u0430\u043F\u0435\u043D\u043D\u044B",
      "mtg.obscura": "\u041E\u0431\u0441\u043A\u0443\u0440\u0430",
      "mtg.maestros": "\u041C\u0430\u044D\u0441\u0442\u0440\u043E",
      "mtg.riveteers": "\u041A\u043B\u0435\u043F\u0430\u043B\u044C\u0449\u0438\u043A\u0438",
      "mtg.cabaretti": "\u041A\u0430\u0431\u0430\u0440\u0435\u0442\u0442\u0438",
      "mtg.brokers": "\u0411\u0440\u043E\u043A\u0435\u0440\u044B",
      "mtg.tarkir-clan": "\u041A\u043B\u0430\u043D \u0422\u0430\u0440\u043A\u0438\u0440\u0430",
      "mtg.abzan": "\u0410\u0431\u0437\u0430\u043D",
      "mtg.jeskai": "\u0414\u0436\u0435\u0441\u043A\u0430\u0439",
      "mtg.sultai": "\u0421\u0443\u043B\u0442\u0430\u0439",
      "mtg.mardu": "\u041C\u0430\u0440\u0434\u0443",
      "mtg.temur": "\u0422\u0435\u043C\u0443\u0440",
      "mtg.ikoria-triome": "\u0422\u0440\u0438\u043E\u043C \u0418\u043A\u043E\u0440\u0438\u0438",
      "mtg.indatha": "\u0418\u043D\u0434\u0430\u0442\u0430",
      "mtg.raugrin": "\u0420\u0430\u0443\u0433\u0440\u0438\u043D",
      "mtg.zagoth": "\u0417\u0430\u0433\u043E\u0442",
      "mtg.savai": "\u0421\u0430\u0432\u0430\u0439",
      "mtg.ketria": "\u041A\u0435\u0442\u0440\u0438\u044F",
      "mtg.apocalypse-wedge": "\u041A\u043B\u0438\u043D \u0410\u043F\u043E\u043A\u0430\u043B\u0438\u043F\u0441\u0438\u0441\u0430",
      "mtg.necra": "\u041D\u0435\u043A\u0440\u0430",
      "mtg.raka": "\u0420\u0430\u043A\u0430",
      "mtg.ana": "\u0410\u043D\u0430",
      "mtg.dega": "\u0414\u0435\u0433\u0430",
      "mtg.ceta": "\u0421\u0435\u0442\u0430",
      "mtg.artifice": "\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u0442\u0432\u043E",
      "mtg.aggression": "\u0410\u0433\u0440\u0435\u0441\u0441\u0438\u044F",
      "mtg.chaos": "\u0425\u0430\u043E\u0441",
      "mtg.altruism": "\u0410\u043B\u044C\u0442\u0440\u0443\u0438\u0437\u043C",
      "mtg.growth": "\u0420\u043E\u0441\u0442",
      "mtg.nephilim": "\u041D\u0435\u0444\u0438\u043B\u0438\u043C",
      "mtg.yore-tiller": "\u0412\u0437\u0440\u044B\u0445\u043B\u044F\u044E\u0449\u0438\u0439 \u043F\u0440\u043E\u0448\u043B\u043E\u0435",
      "mtg.glint-eye": "\u0421 \u043C\u0435\u0440\u0446\u0430\u044E\u0449\u0438\u043C \u0433\u043B\u0430\u0437\u043E\u043C",
      "mtg.dune-brood": "\u041F\u043E\u0440\u043E\u0436\u0434\u0435\u043D\u0438\u0435 \u0434\u044E\u043D",
      "mtg.ink-treader": "\u0421 \u0447\u0435\u0440\u043D\u0438\u043B\u044C\u043D\u044B\u043C \u0441\u043B\u0435\u0434\u043E\u043C",
      "mtg.witch-maw": "\u0421 \u043C\u0430\u0433\u0438\u0447\u0435\u0441\u043A\u043E\u0439 \u043F\u0430\u0441\u0442\u044C\u044E",
      "new-deck": "\u041D\u043E\u0432\u0430\u044F \u043A\u043E\u043B\u043E\u0434\u0430",
      "name": "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435",
      "name-overlays": "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u0432\u0435\u0440\u0445 \u043A\u0430\u0440\u0442",
      "name-overlays.desc": "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u0430\u0440\u0442\u044B, \u043A\u043E\u0433\u0434\u0430 \u043E\u043D\u043E \u043D\u0435 \u0432\u0438\u0434\u043D\u043E",
      "none": "\u041D\u0435\u0442",
      "number": "\u041D\u043E\u043C\u0435\u0440",
      "order-by": "\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043F\u043E",
      "price": "\u0426\u0435\u043D\u0430",
      "price.usd": "\u0426\u0435\u043D\u0430 - USD",
      "price.eur": "\u0426\u0435\u043D\u0430 - EUR",
      "price.tix": "\u0426\u0435\u043D\u0430 - TIX",
      "print": "\u0418\u0437\u0434\u0430\u043D\u0438\u0435",
      "print.find": "\u041D\u0430\u0439\u0442\u0438 \u0438\u0437\u0434\u0430\u043D\u0438\u044F",
      "print.clear": "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0438\u0437\u0434\u0430\u043D\u0438\u0435",
      "quantity": "\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E",
      "quantity.increment": "\u0423\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E",
      "quantity.decrement": "\u0423\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u044C \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E",
      "rank": "\u0420\u0435\u0439\u0442\u0438\u043D\u0433",
      "rank.edhrec": "\u0420\u0435\u0439\u0442\u0438\u043D\u0433 - EDHREC",
      "rank.penny": "\u0420\u0435\u0439\u0442\u0438\u043D\u0433 - \u041F\u0435\u043D\u043D\u0438 \u0414\u0440\u0435\u0434\u0444\u0443\u043B",
      "rarity": "\u0420\u0435\u0434\u043A\u043E\u0441\u0442\u044C",
      "rarity.common": "\u041E\u0431\u044B\u0447\u043D\u0430\u044F",
      "rarity.uncommon": "\u041D\u0435\u043E\u0431\u044B\u0447\u043D\u0430\u044F",
      "rarity.rare": "\u0420\u0435\u0434\u043A\u0430\u044F",
      "rarity.mythic": "\u0420\u0430\u0440\u0438\u0442\u0435\u0442\u043D\u0430\u044F",
      "rarity.special": "\u041E\u0441\u043E\u0431\u0430\u044F",
      "rarity.bonus": "\u0411\u043E\u043D\u0443\u0441\u043D\u0430\u044F",
      "search": "\u041F\u043E\u0438\u0441\u043A",
      "search.reset": "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043F\u043E\u0438\u0441\u043A",
      "search.clear": "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u043F\u043E\u0438\u0441\u043A",
      "set": "\u0412\u044B\u043F\u0443\u0441\u043A",
      "show-quantity": "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E",
      "show-quantity.desc": "\u041E\u0431\u044A\u0435\u0434\u0438\u043D\u044F\u0442\u044C \u043A\u043E\u043F\u0438\u0438 \u0432 \u043E\u0434\u043D\u0443 \u043A\u0430\u0440\u0442\u0443 \u0438 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E",
      "tag": "\u041C\u0435\u0442\u043A\u0430",
      "tag.none": "\u0411\u0435\u0437 \u043C\u0435\u0442\u043A\u0438",
      "tag.add": "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043C\u0435\u0442\u043A\u0443",
      "tags": "\u041C\u0435\u0442\u043A\u0438",
      "type": "\u0422\u0438\u043F",
      "type.all-creature": "\u0412\u0441\u0435 \u0442\u0438\u043F\u044B \u0441\u0443\u0449\u0435\u0441\u0442\u0432",
      "type.all-land": "\u0412\u0441\u0435 \u0442\u0438\u043F\u044B \u0437\u0435\u043C\u0435\u043B\u044C",
      "type.primary": "\u041E\u0441\u043D\u043E\u0432\u043D\u043E\u0439 \u0442\u0438\u043F",
      "type.sub": "\u041F\u043E\u0434\u0442\u0438\u043F",
      "unknown": "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E",
      "unspecified": "\u041D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D\u043E",
      "zone": "\u0417\u043E\u043D\u0430",
      "zone.vanguard": "\u0410\u0432\u0430\u043D\u0433\u0430\u0440\u0434",
      "zone.conspiracy": "\u0417\u0430\u0433\u043E\u0432\u043E\u0440",
      "zone.hero": "\u0413\u0435\u0440\u043E\u0439",
      "zone.cmdr": "\u041A\u043E\u043C\u0430\u043D\u0434\u0438\u0440",
      "zone.oathbreaker": "\u041A\u043B\u044F\u0442\u0432\u043E\u043F\u0440\u0435\u0441\u0442\u0443\u043F\u043D\u0438\u043A",
      "zone.cmpn": "\u041A\u043E\u043C\u043F\u0430\u043D\u044C\u043E\u043D",
      "zone.main": "\u041A\u043E\u043B\u043E\u0434\u0430",
      "zone.sb": "\u0421\u0430\u0439\u0434\u0431\u043E\u0440\u0434",
      "zone.stickers": "\u041A\u043E\u043B\u043E\u0434\u0430 \u043D\u0430\u043A\u043B\u0435\u0435\u043A",
      "zone.attractions": "\u041A\u043E\u043B\u043E\u0434\u0430 \u0430\u0442\u0442\u0440\u0430\u043A\u0446\u0438\u043E\u043D\u043E\u0432",
      "zone.contraptions": "\u041A\u043E\u043B\u043E\u0434\u0430 \u0448\u0442\u0443\u043A\u043E\u0432\u0438\u043D",
      "zone.planar": "\u041A\u043E\u043B\u043E\u0434\u0430 \u043F\u043B\u0430\u043D\u043E\u0432",
      "zone.schemes": "\u041A\u043E\u043B\u043E\u0434\u0430 \u0441\u0445\u0435\u043C",
      "zone.tokens": "\u0424\u0438\u0448\u043A\u0438",
      "zone.mb": "\u0412\u043E\u0437\u043C\u043E\u0436\u043D\u044B\u0435",
      "zone.ab": "\u041A \u043F\u043E\u043A\u0443\u043F\u043A\u0435"
    };
  }
});

// localisation/hebrew.ts
var he;
var init_hebrew = __esm({
  "localisation/hebrew.ts"() {
    he = {
      "artist": "\u05D0\u05DE\u05DF",
      "artist.none": "\u05DC\u05DC\u05D0 \u05D0\u05D9\u05D5\u05E8",
      "by-zone": "\u05DC\u05E4\u05D9 \u05D0\u05D6\u05D5\u05E8",
      "card-name": "\u05E9\u05DD \u05D4\u05E7\u05DC\u05E3",
      "collector-number": "\u05DE\u05E1\u05E4\u05E8 \u05D0\u05E1\u05E4\u05DF",
      "color": "\u05E6\u05D1\u05E2",
      "color-identity": "\u05D6\u05D4\u05D5\u05EA \u05E6\u05D1\u05E2",
      "color.c": "\u05D7\u05E1\u05E8 \u05E6\u05D1\u05E2",
      "color.w": "\u05DC\u05D1\u05DF",
      "color.u": "\u05DB\u05D7\u05D5\u05DC",
      "color.b": "\u05E9\u05D7\u05D5\u05E8",
      "color.r": "\u05D0\u05D3\u05D5\u05DD",
      "color.g": "\u05D9\u05E8\u05D5\u05E7",
      "color.wu": "\u05DC\u05D1\u05DF \u05D5\u05DB\u05D7\u05D5\u05DC",
      "color.ub": "\u05DB\u05D7\u05D5\u05DC \u05D5\u05E9\u05D7\u05D5\u05E8",
      "color.br": "\u05E9\u05D7\u05D5\u05E8 \u05D5\u05D0\u05D3\u05D5\u05DD",
      "color.rg": "\u05D0\u05D3\u05D5\u05DD \u05D5\u05D9\u05E8\u05D5\u05E7",
      "color.gw": "\u05D9\u05E8\u05D5\u05E7 \u05D5\u05DC\u05D1\u05DF",
      "color.wb": "\u05DC\u05D1\u05DF \u05D5\u05E9\u05D7\u05D5\u05E8",
      "color.ur": "\u05DB\u05D7\u05D5\u05DC \u05D5\u05D0\u05D3\u05D5\u05DD",
      "color.bg": "\u05E9\u05D7\u05D5\u05E8 \u05D5\u05D9\u05E8\u05D5\u05E7",
      "color.rw": "\u05D0\u05D3\u05D5\u05DD \u05D5\u05DC\u05D1\u05DF",
      "color.gu": "\u05D9\u05E8\u05D5\u05E7 \u05D5\u05DB\u05D7\u05D5\u05DC",
      "color.wub": "\u05DC\u05D1\u05DF, \u05DB\u05D7\u05D5\u05DC \u05D5\u05E9\u05D7\u05D5\u05E8",
      "color.ubr": "\u05DB\u05D7\u05D5\u05DC, \u05E9\u05D7\u05D5\u05E8 \u05D5\u05D0\u05D3\u05D5\u05DD",
      "color.brg": "\u05E9\u05D7\u05D5\u05E8, \u05D0\u05D3\u05D5\u05DD \u05D5\u05D9\u05E8\u05D5\u05E7",
      "color.rgw": "\u05D0\u05D3\u05D5\u05DD, \u05D9\u05E8\u05D5\u05E7 \u05D5\u05DC\u05D1\u05DF",
      "color.gwu": "\u05D9\u05E8\u05D5\u05E7, \u05DC\u05D1\u05DF \u05D5\u05DB\u05D7\u05D5\u05DC",
      "color.wbg": "\u05DC\u05D1\u05DF, \u05E9\u05D7\u05D5\u05E8 \u05D5\u05D9\u05E8\u05D5\u05E7",
      "color.urw": "\u05DB\u05D7\u05D5\u05DC, \u05D0\u05D3\u05D5\u05DD \u05D5\u05DC\u05D1\u05DF",
      "color.bgu": "\u05E9\u05D7\u05D5\u05E8, \u05D9\u05E8\u05D5\u05E7 \u05D5\u05DB\u05D7\u05D5\u05DC",
      "color.rwb": "\u05D0\u05D3\u05D5\u05DD, \u05DC\u05D1\u05DF \u05D5\u05E9\u05D7\u05D5\u05E8",
      "color.gur": "\u05D9\u05E8\u05D5\u05E7, \u05DB\u05D7\u05D5\u05DC \u05D5\u05D0\u05D3\u05D5\u05DD",
      "color.ubrg": "\u05DC\u05DC\u05D0 \u05DC\u05D1\u05DF",
      "color.brgw": "\u05DC\u05DC\u05D0 \u05DB\u05D7\u05D5\u05DC",
      "color.rgwu": "\u05DC\u05DC\u05D0 \u05E9\u05D7\u05D5\u05E8",
      "color.gwub": "\u05DC\u05DC\u05D0 \u05D0\u05D3\u05D5\u05DD",
      "color.wubr": "\u05DC\u05DC\u05D0 \u05D9\u05E8\u05D5\u05E7",
      "color.wubrg": "\u05D7\u05DE\u05D9\u05E9\u05D4 \u05E6\u05D1\u05E2\u05D9\u05DD",
      "color.gold": "\u05D6\u05D4\u05D5\u05D1",
      "color.pink": "\u05D5\u05E8\u05D5\u05D3",
      "compact-mode": "\u05DE\u05E6\u05D1 \u05D3\u05D7\u05D5\u05E1",
      "compact-mode.desc": "\u05DB\u05D9\u05D5\u05D5\u05DF \u05DB\u05DC \u05D4\u05E7\u05DC\u05E4\u05D9\u05DD \u05D1\u05D0\u05D5\u05EA\u05D5 \u05D0\u05D5\u05E4\u05DF, \u05D2\u05DD \u05D0\u05DD \u05D4\u05D8\u05E7\u05E1\u05D8 \u05DE\u05D5\u05E6\u05D2 \u05E2\u05DC \u05D4\u05E6\u05D3",
      "condition": "\u05DE\u05E6\u05D1",
      "cond.nm": "\u05DB\u05DE\u05E2\u05D8 \u05D7\u05D3\u05E9",
      "cond.sl": "\u05DE\u05E9\u05D5\u05DE\u05E9 \u05DE\u05E2\u05D8",
      "cond.mp": "\u05DE\u05E9\u05D5\u05DE\u05E9 \u05D1\u05DE\u05D9\u05D3\u05D4 \u05D1\u05D9\u05E0\u05D5\u05E0\u05D9\u05EA",
      "cond.hp": "\u05DE\u05E9\u05D5\u05DE\u05E9 \u05DE\u05D0\u05D5\u05D3",
      "delete": "\u05DE\u05D7\u05D9\u05E7\u05D4",
      "error.card.unavailable": "\u05E7\u05DC\u05E3 \u05D6\u05D4 \u05D0\u05D9\u05E0\u05D5 \u05D6\u05DE\u05D9\u05DF \u05D1\u05BE{game}",
      "error.card.banned": "\u05E7\u05DC\u05E3 \u05D6\u05D4 \u05D0\u05E1\u05D5\u05E8 \u05D1\u05BE{format}",
      "error.card.not-legal": "\u05E7\u05DC\u05E3 \u05D6\u05D4 \u05D0\u05D9\u05E0\u05D5 \u05D7\u05D5\u05E7\u05D9 \u05D1\u05BE{format}",
      "error.deck.too-few-cards": "\u05D4\u05D7\u05E4\u05D9\u05E1\u05D4 \u05E9\u05DC\u05DA \u05D7\u05D9\u05D9\u05D1\u05EA \u05DC\u05D4\u05DB\u05D9\u05DC \u05DC\u05E4\u05D7\u05D5\u05EA {min} \u05E7\u05DC\u05E4\u05D9\u05DD \u05D1\u05BE{format}",
      "error.deck.too-many-cards": "\u05D4\u05D7\u05E4\u05D9\u05E1\u05D4 \u05E9\u05DC\u05DA \u05DC\u05D0 \u05D9\u05DB\u05D5\u05DC\u05D4 \u05DC\u05D4\u05DB\u05D9\u05DC \u05D9\u05D5\u05EA\u05E8 \u05DE\u05BE{max} \u05E7\u05DC\u05E4\u05D9\u05DD \u05D1\u05BE{format}",
      "error.zone.too-few-cards": "\u05D1\u05BE{zone} \u05D7\u05D9\u05D9\u05D1\u05D9\u05DD \u05DC\u05D4\u05D9\u05D5\u05EA \u05DC\u05E4\u05D7\u05D5\u05EA {min} \u05E7\u05DC\u05E4\u05D9\u05DD",
      "error.zone.too-many-cards": "\u05D1\u05BE{zone} \u05DC\u05D0 \u05D9\u05DB\u05D5\u05DC\u05D9\u05DD \u05DC\u05D4\u05D9\u05D5\u05EA \u05D9\u05D5\u05EA\u05E8 \u05DE\u05BE{max} \u05E7\u05DC\u05E4\u05D9\u05DD",
      "export": "\u05D9\u05D9\u05E6\u05D5\u05D0",
      "finish": "\u05D2\u05D9\u05DE\u05D5\u05E8",
      "fin.nf": "\u05DC\u05DC\u05D0 \u05E4\u05D5\u05D9\u05DC",
      "fin.f": "\u05E4\u05D5\u05D9\u05DC",
      "fin.et": "\u05D7\u05E8\u05D5\u05D8",
      "format": "\u05E4\u05D5\u05E8\u05DE\u05D8",
      "format.standard": "\u05E1\u05D8\u05E0\u05D3\u05E8\u05D8",
      "format.future": "\u05E1\u05D8\u05E0\u05D3\u05E8\u05D8 \u05E2\u05EA\u05D9\u05D3\u05D9",
      "format.historic": "\u05D4\u05D9\u05E1\u05D8\u05D5\u05E8\u05D9",
      "format.timeless": "\u05E0\u05E6\u05D7\u05D9",
      "format.gladiator": "\u05D2\u05DC\u05D3\u05D9\u05D0\u05D8\u05D5\u05E8",
      "format.pioneer": "\u05E4\u05D9\u05D5\u05E0\u05D9\u05E8",
      "format.modern": "\u05DE\u05D5\u05D3\u05E8\u05DF",
      "format.legacy": "\u05DC\u05D2\u05D0\u05E1\u05D9",
      "format.pauper": "\u05E4\u05D0\u05D5\u05E4\u05E8",
      "format.vintage": "\u05D5\u05D9\u05E0\u05D8\u05D2\u05F3",
      "format.penny": "\u05E4\u05E0\u05D9 \u05D3\u05E8\u05D3\u05E4\u05D5\u05DC",
      "format.commander": "\u05E7\u05D5\u05DE\u05E0\u05D3\u05E8 (EDH)",
      "format.oathbreaker": "\u05D0\u05D5\u05EA\u05F3\u05D1\u05E8\u05D9\u05D9\u05E7\u05E8",
      "format.standard_brawl": "\u05D1\u05E8\u05D0\u05D5\u05DC \u05E1\u05D8\u05E0\u05D3\u05E8\u05D8",
      "format.brawl": "\u05D1\u05E8\u05D0\u05D5\u05DC",
      "format.competitive_brawl": "\u05D1\u05E8\u05D0\u05D5\u05DC \u05EA\u05D7\u05E8\u05D5\u05EA\u05D9",
      "format.alchemy": "\u05D0\u05DC\u05DB\u05D9\u05DE\u05D9\u05D4",
      "format.pauper_commander": "\u05E4\u05D0\u05D5\u05E4\u05E8 \u05E7\u05D5\u05DE\u05E0\u05D3\u05E8",
      "format.duel": "\u05D3\u05D5\u05D0\u05DC \u05E7\u05D5\u05DE\u05E0\u05D3\u05E8",
      "format.oldschool": "\u05D0\u05D5\u05DC\u05D3 \u05E1\u05E7\u05D5\u05DC 93/94",
      "format.premodern": "\u05E4\u05E8\u05D4\u05BE\u05DE\u05D5\u05D3\u05E8\u05DF",
      "format.predh": "\u05E4\u05E8\u05D4\u05BEEDH",
      "format.tlr": "\u05D8\u05D9\u05D9\u05E0\u05D9 \u05DC\u05D9\u05D3\u05E8\u05E1: \u05E8\u05D9\u05D1\u05D5\u05E8\u05DF",
      "format.kitchen_table": "\u05E9\u05D5\u05DC\u05D7\u05DF \u05D4\u05DE\u05D8\u05D1\u05D7",
      "format.kitchen_commander": "\u05E7\u05D5\u05DE\u05E0\u05D3\u05E8 \u05D4\u05DE\u05D8\u05D1\u05D7",
      "game": "\u05DE\u05E9\u05D7\u05E7",
      "game.paper": "\u05E0\u05D9\u05D9\u05E8",
      "game.mtgo": "\u05DE\u05D2\u05F3\u05D9\u05E7 \u05D0\u05D5\u05E0\u05DC\u05D9\u05D9\u05DF",
      "game.arena": "\u05D0\u05E8\u05E0\u05D4",
      "group-by": "\u05E7\u05D9\u05D1\u05D5\u05E5 \u05DC\u05E4\u05D9",
      "import": "\u05D9\u05D9\u05D1\u05D5\u05D0",
      "keyword": "\u05DE\u05D9\u05DC\u05EA \u05DE\u05E4\u05EA\u05D7",
      "keyword.none": "\u05DC\u05DC\u05D0 \u05DE\u05D9\u05DC\u05D5\u05EA \u05DE\u05E4\u05EA\u05D7",
      "language": "\u05E9\u05E4\u05D4",
      "lang.en": "\u05D0\u05E0\u05D2\u05DC\u05D9\u05EA",
      "lang.es": "\u05E1\u05E4\u05E8\u05D3\u05D9\u05EA",
      "lang.fr": "\u05E6\u05E8\u05E4\u05EA\u05D9\u05EA",
      "lang.de": "\u05D2\u05E8\u05DE\u05E0\u05D9\u05EA",
      "lang.it": "\u05D0\u05D9\u05D8\u05DC\u05E7\u05D9\u05EA",
      "lang.pt": "\u05E4\u05D5\u05E8\u05D8\u05D5\u05D2\u05D6\u05D9\u05EA",
      "lang.ko": "\u05E7\u05D5\u05E8\u05D9\u05D0\u05E0\u05D9\u05EA",
      "lang.ja": "\u05D9\u05E4\u05E0\u05D9\u05EA",
      "lang.ru": "\u05E8\u05D5\u05E1\u05D9\u05EA",
      "lang.zhs": "\u05E1\u05D9\u05E0\u05D9\u05EA \u05DE\u05E4\u05D5\u05E9\u05D8\u05EA",
      "lang.zht": "\u05E1\u05D9\u05E0\u05D9\u05EA \u05DE\u05E1\u05D5\u05E8\u05EA\u05D9\u05EA",
      "lang.he": "\u05E2\u05D1\u05E8\u05D9\u05EA",
      "lang.la": "\u05DC\u05D8\u05D9\u05E0\u05D9\u05EA",
      "lang.grc": "\u05D9\u05D5\u05D5\u05E0\u05D9\u05EA \u05E2\u05EA\u05D9\u05E7\u05D4",
      "lang.ar": "\u05E2\u05E8\u05D1\u05D9\u05EA",
      "lang.sa": "\u05E1\u05E0\u05E1\u05E7\u05E8\u05D9\u05D8",
      "lang.ph": "\u05E4\u05D9\u05E8\u05E7\u05E1\u05D9\u05EA",
      "lang.qya": "\u05E7\u05D5\u05D5\u05E0\u05D9\u05D4",
      "lang.dw": "\u05D2\u05DE\u05D3\u05D9\u05EA",
      "lang.tlh": "\u05E7\u05DC\u05D9\u05E0\u05D2\u05D5\u05E0\u05D9\u05EA",
      "mana-value": "\u05E2\u05E8\u05DA \u05DE\u05D0\u05E0\u05D4",
      "mana-value.none": "\u05DC\u05DC\u05D0 \u05E2\u05DC\u05D5\u05EA \u05DE\u05D0\u05E0\u05D4",
      "mtg.land": "\u05E7\u05E8\u05E7\u05E2",
      "mtg.ravnica-guild": "\u05D2\u05D9\u05DC\u05D3\u05EA \u05E8\u05D1\u05E0\u05D9\u05E7\u05D4",
      "mtg.azorius": "\u05D0\u05D6\u05D5\u05E8\u05D9\u05D5\u05E1",
      "mtg.dimir": "\u05D3\u05D9\u05DE\u05D9\u05E8",
      "mtg.rakdos": "\u05E8\u05E7\u05D3\u05D5\u05E1",
      "mtg.gruul": "\u05D2\u05E8\u05D5\u05DC",
      "mtg.selesnya": "\u05E1\u05DC\u05E1\u05E0\u05D9\u05D4",
      "mtg.orzhov": "\u05D0\u05D5\u05E8\u05D6\u05F3\u05D5\u05D1",
      "mtg.izzet": "\u05D0\u05D9\u05D6\u05D8",
      "mtg.golgari": "\u05D2\u05D5\u05DC\u05D2\u05E8\u05D9",
      "mtg.boros": "\u05D1\u05D5\u05E8\u05D5\u05E1",
      "mtg.simic": "\u05E1\u05D9\u05DE\u05D9\u05E7",
      "mtg.strixhaven-college": "\u05DE\u05DB\u05DC\u05DC\u05EA \u05E1\u05D8\u05E8\u05D9\u05E7\u05E1\u05D4\u05D9\u05D9\u05D1\u05DF",
      "mtg.silverquill": "\u05E1\u05D9\u05DC\u05D1\u05E8\u05E7\u05D5\u05D5\u05D9\u05DC",
      "mtg.prismari": "\u05E4\u05E8\u05D9\u05D6\u05DE\u05E8\u05D9",
      "mtg.witherbloom": "\u05D5\u05D9\u05EA\u05F3\u05E8\u05D1\u05DC\u05D5\u05DD",
      "mtg.lorehold": "\u05DC\u05D5\u05E8\u05D4\u05D5\u05DC\u05D3",
      "mtg.quandrix": "\u05E7\u05D5\u05D5\u05E0\u05D3\u05E8\u05D9\u05E7\u05E1",
      "mtg.hexhaven-college": "\u05DE\u05DB\u05DC\u05DC\u05EA \u05D4\u05E7\u05E1\u05D4\u05D9\u05D9\u05D1\u05DF",
      "mtg.fatehold": "\u05E4\u05D9\u05D9\u05D8\u05D4\u05D5\u05DC\u05D3",
      "mtg.theorix": "\u05EA\u05D9\u05D0\u05D5\u05E8\u05D9\u05E7\u05E1",
      "mtg.stingerquill": "\u05E1\u05D8\u05D9\u05E0\u05D2\u05E8\u05E7\u05D5\u05D5\u05D9\u05DC",
      "mtg.konstrari": "\u05E7\u05D5\u05E0\u05E1\u05D8\u05E8\u05E8\u05D9",
      "mtg.vigorbloom": "\u05D5\u05D9\u05D2\u05D5\u05E8\u05D1\u05DC\u05D5\u05DD",
      "mtg.alara-shard": "\u05E8\u05E1\u05D9\u05E1 \u05D0\u05DC\u05D0\u05E8\u05D4",
      "mtg.esper": "\u05D0\u05E1\u05E4\u05E8",
      "mtg.grixis": "\u05D2\u05E8\u05D9\u05E7\u05E1\u05D9\u05E1",
      "mtg.jund": "\u05D2\u05F3\u05D0\u05E0\u05D3",
      "mtg.naya": "\u05E0\u05D0\u05D9\u05D4",
      "mtg.bant": "\u05D1\u05D0\u05E0\u05D8",
      "mtg.new-capenna-family": "\u05DE\u05E9\u05E4\u05D7\u05EA \u05E0\u05D9\u05D5 \u05E7\u05E4\u05E0\u05D4",
      "mtg.obscura": "\u05D0\u05D5\u05D1\u05E1\u05E7\u05D5\u05E8\u05D4",
      "mtg.maestros": "\u05DE\u05D0\u05E1\u05D8\u05E8\u05D5\u05E1",
      "mtg.riveteers": "\u05E8\u05D9\u05D1\u05D8\u05D9\u05E8\u05E1",
      "mtg.cabaretti": "\u05E7\u05D1\u05E8\u05D8\u05D9",
      "mtg.brokers": "\u05D1\u05E8\u05D5\u05E7\u05E8\u05E1",
      "mtg.tarkir-clan": "\u05E9\u05D1\u05D8 \u05D8\u05E8\u05E7\u05D9\u05E8",
      "mtg.abzan": "\u05D0\u05D1\u05D6\u05DF",
      "mtg.jeskai": "\u05D2\u05F3\u05E1\u05E7\u05D0\u05D9",
      "mtg.sultai": "\u05E1\u05D5\u05DC\u05D8\u05D0\u05D9",
      "mtg.mardu": "\u05DE\u05E8\u05D3\u05D5",
      "mtg.temur": "\u05D8\u05DE\u05D5\u05E8",
      "mtg.ikoria-triome": "\u05D8\u05E8\u05D9\u05D5\u05DD \u05D0\u05D9\u05E7\u05D5\u05E8\u05D9\u05D4",
      "mtg.indatha": "\u05D0\u05D9\u05E0\u05D3\u05D0\u05EA\u05D4",
      "mtg.raugrin": "\u05E8\u05D0\u05D5\u05D2\u05E8\u05D9\u05DF",
      "mtg.zagoth": "\u05D6\u05D2\u05D5\u05EA\u05F3",
      "mtg.savai": "\u05E1\u05D0\u05D5\u05D5\u05D0\u05D9",
      "mtg.ketria": "\u05E7\u05D8\u05E8\u05D9\u05D4",
      "mtg.apocalypse-wedge": "\u05D8\u05E8\u05D9\u05D6 \u05D0\u05E4\u05D5\u05E7\u05DC\u05D9\u05E4\u05E1\u05D4",
      "mtg.necra": "\u05E0\u05E7\u05E8\u05D4",
      "mtg.raka": "\u05E8\u05E7\u05D4",
      "mtg.ana": "\u05D0\u05E0\u05D4",
      "mtg.dega": "\u05D3\u05D2\u05D4",
      "mtg.ceta": "\u05E1\u05D8\u05D4",
      "mtg.artifice": "\u05D0\u05D5\u05DE\u05E0\u05D5\u05EA",
      "mtg.aggression": "\u05EA\u05D5\u05E7\u05E4\u05E0\u05D5\u05EA",
      "mtg.chaos": "\u05DB\u05D0\u05D5\u05E1",
      "mtg.altruism": "\u05D6\u05D5\u05DC\u05EA\u05E0\u05D5\u05EA",
      "mtg.growth": "\u05E6\u05DE\u05D9\u05D7\u05D4",
      "mtg.nephilim": "\u05E0\u05E4\u05D9\u05DC\u05D9\u05DD",
      "mtg.yore-tiller": "\u05D9\u05D5\u05E8\u05BE\u05D8\u05D9\u05DC\u05E8",
      "mtg.glint-eye": "\u05D2\u05DC\u05D9\u05E0\u05D8\u05BE\u05D0\u05D9\u05D9",
      "mtg.dune-brood": "\u05D3\u05D9\u05D5\u05DF\u05BE\u05D1\u05E8\u05D5\u05D3",
      "mtg.ink-treader": "\u05D0\u05D9\u05E0\u05E7\u05BE\u05D8\u05E8\u05D3\u05E8",
      "mtg.witch-maw": "\u05D5\u05D5\u05D9\u05E5\u05F3\u05BE\u05DE\u05D5",
      "new-deck": "\u05D7\u05E4\u05D9\u05E1\u05D4 \u05D7\u05D3\u05E9\u05D4",
      "name": "\u05E9\u05DD",
      "name-overlays": "\u05E9\u05DE\u05D5\u05EA \u05E2\u05DC \u05D2\u05D1\u05D9 \u05D4\u05E7\u05DC\u05E4\u05D9\u05DD",
      "name-overlays.desc": "\u05D4\u05E6\u05D2\u05EA \u05E9\u05DE\u05D5\u05EA \u05D4\u05E7\u05DC\u05E4\u05D9\u05DD \u05D1\u05DE\u05E7\u05D5\u05DE\u05D5\u05EA \u05E9\u05D1\u05D4\u05DD \u05D4\u05E9\u05DD \u05D0\u05D9\u05E0\u05D5 \u05E0\u05E8\u05D0\u05D4",
      "none": "\u05DC\u05DC\u05D0",
      "number": "\u05DE\u05E1\u05E4\u05E8",
      "order-by": "\u05DE\u05D9\u05D5\u05DF \u05DC\u05E4\u05D9",
      "price": "\u05DE\u05D7\u05D9\u05E8",
      "price.usd": "\u05DE\u05D7\u05D9\u05E8 - USD",
      "price.eur": "\u05DE\u05D7\u05D9\u05E8 - EUR",
      "price.tix": "\u05DE\u05D7\u05D9\u05E8 - TIX",
      "print": "\u05D4\u05D3\u05E4\u05E1\u05D4",
      "print.find": "\u05D7\u05D9\u05E4\u05D5\u05E9 \u05D4\u05D3\u05E4\u05E1\u05D5\u05EA",
      "print.clear": "\u05D0\u05D9\u05E4\u05D5\u05E1 \u05D4\u05D3\u05E4\u05E1\u05D4",
      "quantity": "\u05DB\u05DE\u05D5\u05EA",
      "quantity.increment": "\u05D4\u05D2\u05D3\u05DC\u05EA \u05DB\u05DE\u05D5\u05EA",
      "quantity.decrement": "\u05D4\u05E7\u05D8\u05E0\u05EA \u05DB\u05DE\u05D5\u05EA",
      "rank": "\u05D3\u05D9\u05E8\u05D5\u05D2",
      "rank.edhrec": "\u05D3\u05D9\u05E8\u05D5\u05D2 - EDHREC",
      "rank.penny": "\u05D3\u05D9\u05E8\u05D5\u05D2 - \u05E4\u05E0\u05D9 \u05D3\u05E8\u05D3\u05E4\u05D5\u05DC",
      "rarity": "\u05E0\u05D3\u05D9\u05E8\u05D5\u05EA",
      "rarity.common": "\u05E0\u05E4\u05D5\u05E5",
      "rarity.uncommon": "\u05DC\u05D0 \u05E0\u05E4\u05D5\u05E5",
      "rarity.rare": "\u05E0\u05D3\u05D9\u05E8",
      "rarity.mythic": "\u05E0\u05D3\u05D9\u05E8 \u05DE\u05D9\u05EA\u05D9",
      "rarity.special": "\u05DE\u05D9\u05D5\u05D7\u05D3",
      "rarity.bonus": "\u05D1\u05D5\u05E0\u05D5\u05E1",
      "search": "\u05D7\u05D9\u05E4\u05D5\u05E9",
      "search.reset": "\u05D0\u05D9\u05E4\u05D5\u05E1 \u05D7\u05D9\u05E4\u05D5\u05E9",
      "search.clear": "\u05E0\u05D9\u05E7\u05D5\u05D9 \u05D7\u05D9\u05E4\u05D5\u05E9",
      "set": "\u05E1\u05D8",
      "show-quantity": "\u05D4\u05E6\u05D2\u05EA \u05DB\u05DE\u05D5\u05D9\u05D5\u05EA",
      "show-quantity.desc": "\u05D0\u05D9\u05D7\u05D5\u05D3 \u05E2\u05D5\u05EA\u05E7\u05D9\u05DD \u05DC\u05E7\u05DC\u05E3 \u05D0\u05D7\u05D3 \u05D5\u05D4\u05E6\u05D2\u05EA \u05DE\u05E1\u05E4\u05E8\u05DD",
      "tag": "\u05EA\u05D2\u05D9\u05EA",
      "tag.none": "\u05DC\u05DC\u05D0 \u05EA\u05D2\u05D9\u05EA",
      "tag.add": "\u05D4\u05D5\u05E1\u05E4\u05EA \u05EA\u05D2\u05D9\u05EA",
      "tags": "\u05EA\u05D2\u05D9\u05D5\u05EA",
      "type": "\u05E1\u05D5\u05D2",
      "type.all-creature": "\u05DB\u05DC \u05E1\u05D5\u05D2\u05D9 \u05D4\u05D9\u05E6\u05D5\u05E8\u05D9\u05DD",
      "type.all-land": "\u05DB\u05DC \u05E1\u05D5\u05D2\u05D9 \u05D4\u05E7\u05E8\u05E7\u05E2\u05D5\u05EA",
      "type.primary": "\u05E1\u05D5\u05D2 \u05E8\u05D0\u05E9\u05D9",
      "type.sub": "\u05EA\u05EA\u05BE\u05E1\u05D5\u05D2",
      "unknown": "\u05DC\u05D0 \u05D9\u05D3\u05D5\u05E2",
      "unspecified": "\u05DC\u05D0 \u05E6\u05D5\u05D9\u05DF",
      "zone": "\u05D0\u05D6\u05D5\u05E8",
      "zone.vanguard": "\u05D5\u05D0\u05E0\u05D2\u05D0\u05E8\u05D3",
      "zone.conspiracy": "\u05E7\u05E0\u05D5\u05E0\u05D9\u05D4",
      "zone.hero": "\u05D2\u05D9\u05D1\u05D5\u05E8",
      "zone.cmdr": "\u05DE\u05E4\u05E7\u05D3",
      "zone.oathbreaker": "\u05DE\u05E4\u05E8 \u05D4\u05E9\u05D1\u05D5\u05E2\u05D4",
      "zone.cmpn": "\u05D1\u05DF \u05DC\u05D5\u05D5\u05D9\u05D4",
      "zone.main": "\u05D7\u05E4\u05D9\u05E1\u05D4",
      "zone.sb": "\u05D7\u05E4\u05D9\u05E1\u05EA \u05E6\u05D3",
      "zone.stickers": "\u05D7\u05E4\u05D9\u05E1\u05EA \u05DE\u05D3\u05D1\u05E7\u05D5\u05EA",
      "zone.attractions": "\u05D7\u05E4\u05D9\u05E1\u05EA \u05D0\u05D8\u05E8\u05E7\u05E6\u05D9\u05D5\u05EA",
      "zone.contraptions": "\u05D7\u05E4\u05D9\u05E1\u05EA \u05DE\u05EA\u05E7\u05E0\u05D9\u05DD",
      "zone.planar": "\u05D7\u05E4\u05D9\u05E1\u05EA \u05DE\u05D9\u05E9\u05D5\u05E8\u05D9\u05DD",
      "zone.schemes": "\u05D7\u05E4\u05D9\u05E1\u05EA \u05DE\u05D6\u05D9\u05DE\u05D5\u05EA",
      "zone.tokens": "\u05D0\u05E1\u05D9\u05DE\u05D5\u05E0\u05D9\u05DD",
      "zone.mb": "\u05E8\u05E9\u05D9\u05DE\u05EA \u05D0\u05D5\u05DC\u05D9",
      "zone.ab": "\u05E8\u05E9\u05D9\u05DE\u05EA \u05E8\u05DB\u05D9\u05E9\u05D4"
    };
  }
});

// localisation/latin.ts
var la;
var init_latin = __esm({
  "localisation/latin.ts"() {
    la = {
      "artist": "Pictor",
      "artist.none": "Sine pictura",
      "by-zone": "Secundum zonam",
      "card-name": "Nomen chartae",
      "collector-number": "Numerus collectoris",
      "color": "Color",
      "color-identity": "Identitas coloris",
      "color.c": "Sine colore",
      "color.w": "Albus",
      "color.u": "Caeruleus",
      "color.b": "Niger",
      "color.r": "Ruber",
      "color.g": "Viridis",
      "color.wu": "Albus et Caeruleus",
      "color.ub": "Caeruleus et Niger",
      "color.br": "Niger et Ruber",
      "color.rg": "Ruber et Viridis",
      "color.gw": "Viridis et Albus",
      "color.wb": "Albus et Niger",
      "color.ur": "Caeruleus et Ruber",
      "color.bg": "Niger et Viridis",
      "color.rw": "Ruber et Albus",
      "color.gu": "Viridis et Caeruleus",
      "color.wub": "Albus, Caeruleus et Niger",
      "color.ubr": "Caeruleus, Niger et Ruber",
      "color.brg": "Niger, Ruber et Viridis",
      "color.rgw": "Ruber, Viridis et Albus",
      "color.gwu": "Viridis, Albus et Caeruleus",
      "color.wbg": "Albus, Niger et Viridis",
      "color.urw": "Caeruleus, Ruber et Albus",
      "color.bgu": "Niger, Viridis et Caeruleus",
      "color.rwb": "Ruber, Albus et Niger",
      "color.gur": "Viridis, Caeruleus et Ruber",
      "color.ubrg": "Non albus",
      "color.brgw": "Non caeruleus",
      "color.rgwu": "Non niger",
      "color.gwub": "Non ruber",
      "color.wubr": "Non viridis",
      "color.wubrg": "Quinque colorum",
      "color.gold": "Aureus",
      "color.pink": "Roseus",
      "compact-mode": "Modus compactus",
      "compact-mode.desc": "Omnes chartas eodem modo verte, etiam si textus transversus est",
      "condition": "Condicio",
      "cond.nm": "Paene integra",
      "cond.sl": "Leviter usa",
      "cond.mp": "Mediocriter usa",
      "cond.hp": "Graviter usa",
      "delete": "Dele",
      "error.card.unavailable": "Haec charta in {game} non praesto est",
      "error.card.banned": "Haec charta in {format} interdicta est",
      "error.card.not-legal": "Haec charta in {format} non licet",
      "error.deck.too-few-cards": "Fascis tuus in {format} saltem {min} chartas habere debet",
      "error.deck.too-many-cards": "Fascis tuus in {format} plus quam {max} chartas habere non potest",
      "error.zone.too-few-cards": "{zone} saltem {min} chartas habere debet",
      "error.zone.too-many-cards": "{zone} plus quam {max} chartas habere non potest",
      "export": "Exporta",
      "finish": "Superficies",
      "fin.nf": "Non bracteata",
      "fin.f": "Bracteata",
      "fin.et": "Caelata",
      "format": "Forma",
      "format.standard": "Standard",
      "format.future": "Standard futurum",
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
      "format.standard_brawl": "Standard Brawl",
      "format.brawl": "Brawl",
      "format.competitive_brawl": "Brawl certatorium",
      "format.alchemy": "Alchemia",
      "format.pauper_commander": "Pauper Commander",
      "format.duel": "Duel Commander",
      "format.oldschool": "Old School 93/94",
      "format.premodern": "Premodern",
      "format.predh": "PreDH",
      "format.tlr": "Tiny Leaders: Reborn",
      "format.kitchen_table": "Mensa culinae",
      "format.kitchen_commander": "Commander culinae",
      "game": "Ludus",
      "game.paper": "Charta",
      "game.mtgo": "Magica Interretialis",
      "game.arena": "Arena",
      "group-by": "Congrega secundum",
      "import": "Importa",
      "keyword": "Verbum clavis",
      "keyword.none": "Sine verbis clavibus",
      "language": "Lingua",
      "lang.en": "Anglica",
      "lang.es": "Hispanica",
      "lang.fr": "Francogallica",
      "lang.de": "Theodisca",
      "lang.it": "Italica",
      "lang.pt": "Lusitana",
      "lang.ko": "Coreana",
      "lang.ja": "Iaponica",
      "lang.ru": "Russica",
      "lang.zhs": "Sinica simplificata",
      "lang.zht": "Sinica traditionalis",
      "lang.he": "Hebraica",
      "lang.la": "Latina",
      "lang.grc": "Graeca antiqua",
      "lang.ar": "Arabica",
      "lang.sa": "Sanscrita",
      "lang.ph": "Phyrexiana",
      "lang.qya": "Quenya",
      "lang.dw": "Nanica",
      "lang.tlh": "Klingonica",
      "mana-value": "Valor manae",
      "mana-value.none": "Sine sumptu manae",
      "mtg.land": "Terra",
      "mtg.ravnica-guild": "Sodalitas Ravnicae",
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
      "mtg.strixhaven-college": "Collegium Strixhaveniae",
      "mtg.silverquill": "Argentipenna",
      "mtg.prismari": "Prismari",
      "mtg.witherbloom": "Marcidiflos",
      "mtg.lorehold": "Sapientiarx",
      "mtg.quandrix": "Quandrix",
      "mtg.hexhaven-college": "Collegium Hexhaveniae",
      "mtg.fatehold": "Fatarx",
      "mtg.theorix": "Theorix",
      "mtg.stingerquill": "Aculeipenna",
      "mtg.konstrari": "Konstrari",
      "mtg.vigorbloom": "Vigoriflos",
      "mtg.alara-shard": "Fragmentum Alarae",
      "mtg.esper": "Esper",
      "mtg.grixis": "Grixis",
      "mtg.jund": "Jund",
      "mtg.naya": "Naya",
      "mtg.bant": "Bant",
      "mtg.new-capenna-family": "Familia Novae Capennae",
      "mtg.obscura": "Obscura",
      "mtg.maestros": "Magistri",
      "mtg.riveteers": "Clavifabri",
      "mtg.cabaretti": "Cabaretti",
      "mtg.brokers": "Intercessores",
      "mtg.tarkir-clan": "Gens Tarkiris",
      "mtg.abzan": "Abzan",
      "mtg.jeskai": "Jeskai",
      "mtg.sultai": "Sultai",
      "mtg.mardu": "Mardu",
      "mtg.temur": "Temur",
      "mtg.ikoria-triome": "Trias Ikoriae",
      "mtg.indatha": "Indatha",
      "mtg.raugrin": "Raugrin",
      "mtg.zagoth": "Zagoth",
      "mtg.savai": "Savai",
      "mtg.ketria": "Ketria",
      "mtg.apocalypse-wedge": "Cuneus Apocalypsis",
      "mtg.necra": "Necra",
      "mtg.raka": "Raka",
      "mtg.ana": "Ana",
      "mtg.dega": "Dega",
      "mtg.ceta": "Ceta",
      "mtg.artifice": "Artificium",
      "mtg.aggression": "Impetus",
      "mtg.chaos": "Chaos",
      "mtg.altruism": "Benevolentia",
      "mtg.growth": "Incrementum",
      "mtg.nephilim": "Nephilim",
      "mtg.yore-tiller": "Arator Priscus",
      "mtg.glint-eye": "Oculus Micans",
      "mtg.dune-brood": "Proles Harenarum",
      "mtg.ink-treader": "Calcator Atramenti",
      "mtg.witch-maw": "Fauces Sagae",
      "new-deck": "Novus fascis",
      "name": "Nomen",
      "name-overlays": "Nomina superposita",
      "name-overlays.desc": "Nomina chartarum monstra ubi nomen non videtur",
      "none": "Nullum",
      "number": "Numerus",
      "order-by": "Ordina secundum",
      "price": "Pretium",
      "price.usd": "Pretium - USD",
      "price.eur": "Pretium - EUR",
      "price.tix": "Pretium - TIX",
      "print": "Impressio",
      "print.find": "Impressiones inveni",
      "print.clear": "Impressionem restitue",
      "quantity": "Quantitas",
      "quantity.increment": "Quantitatem auge",
      "quantity.decrement": "Quantitatem minue",
      "rank": "Gradus",
      "rank.edhrec": "Gradus - EDHREC",
      "rank.penny": "Gradus - Penny Dreadful",
      "rarity": "Raritas",
      "rarity.common": "Communis",
      "rarity.uncommon": "Infrequens",
      "rarity.rare": "Rara",
      "rarity.mythic": "Rara mythica",
      "rarity.special": "Specialis",
      "rarity.bonus": "Adiecta",
      "search": "Quaere",
      "search.reset": "Quaestionem restitue",
      "search.clear": "Quaestionem dele",
      "set": "Editio",
      "show-quantity": "Quantitates monstra",
      "show-quantity.desc": "Plures chartas in unam contrahe et numerum monstra",
      "tag": "Nota",
      "tag.none": "Sine nota",
      "tag.add": "Adde notam",
      "tags": "Notae",
      "type": "Genus",
      "type.all-creature": "Omnia genera creaturarum",
      "type.all-land": "Omnia genera terrarum",
      "type.primary": "Genus primarium",
      "type.sub": "Subgenus",
      "unknown": "Ignotum",
      "unspecified": "Non definitum",
      "zone": "Zona",
      "zone.vanguard": "Primum agmen",
      "zone.conspiracy": "Coniuratio",
      "zone.hero": "Heros",
      "zone.cmdr": "Dux",
      "zone.oathbreaker": "Periurus",
      "zone.cmpn": "Comes",
      "zone.main": "Fascis",
      "zone.sb": "Subsidia",
      "zone.stickers": "Fascis pittaciorum",
      "zone.attractions": "Fascis spectaculorum",
      "zone.contraptions": "Fascis machinationum",
      "zone.planar": "Fascis planorum",
      "zone.schemes": "Fascis consiliorum",
      "zone.tokens": "Tesserae",
      "zone.mb": "Consideranda",
      "zone.ab": "Acquirenda"
    };
  }
});

// localisation/ancient-greek.ts
var grc;
var init_ancient_greek = __esm({
  "localisation/ancient-greek.ts"() {
    grc = {
      "artist": "\u0396\u03C9\u03B3\u03C1\u03AC\u03C6\u03BF\u03C2",
      "artist.none": "\u1F0C\u03BD\u03B5\u03C5 \u03B5\u1F30\u03BA\u03CC\u03BD\u03BF\u03C2",
      "by-zone": "\u039A\u03B1\u03C4\u1F70 \u03B6\u03CE\u03BD\u03B7\u03BD",
      "card-name": "\u1F4C\u03BD\u03BF\u03BC\u03B1 \u03C7\u03AC\u03C1\u03C4\u03BF\u03C5",
      "collector-number": "\u1F08\u03C1\u03B9\u03B8\u03BC\u1F78\u03C2 \u03C3\u03C5\u03BB\u03BB\u03AD\u03BA\u03C4\u03BF\u03C5",
      "color": "\u03A7\u03C1\u1FF6\u03BC\u03B1",
      "color-identity": "\u03A4\u03B1\u03C5\u03C4\u03CC\u03C4\u03B7\u03C2 \u03C7\u03C1\u03CE\u03BC\u03B1\u03C4\u03BF\u03C2",
      "color.c": "\u1F0C\u03C7\u03C1\u03C9\u03BC\u03BF\u03BD",
      "color.w": "\u039B\u03B5\u03C5\u03BA\u03CC\u03BD",
      "color.u": "\u039A\u03C5\u03B1\u03BD\u03BF\u1FE6\u03BD",
      "color.b": "\u039C\u03AD\u03BB\u03B1\u03BD",
      "color.r": "\u1F18\u03C1\u03C5\u03B8\u03C1\u03CC\u03BD",
      "color.g": "\u03A7\u03BB\u03C9\u03C1\u03CC\u03BD",
      "color.wu": "\u039B\u03B5\u03C5\u03BA\u1F78\u03BD \u03BA\u03B1\u1F76 \u03BA\u03C5\u03B1\u03BD\u03BF\u1FE6\u03BD",
      "color.ub": "\u039A\u03C5\u03B1\u03BD\u03BF\u1FE6\u03BD \u03BA\u03B1\u1F76 \u03BC\u03AD\u03BB\u03B1\u03BD",
      "color.br": "\u039C\u03AD\u03BB\u03B1\u03BD \u03BA\u03B1\u1F76 \u1F10\u03C1\u03C5\u03B8\u03C1\u03CC\u03BD",
      "color.rg": "\u1F18\u03C1\u03C5\u03B8\u03C1\u1F78\u03BD \u03BA\u03B1\u1F76 \u03C7\u03BB\u03C9\u03C1\u03CC\u03BD",
      "color.gw": "\u03A7\u03BB\u03C9\u03C1\u1F78\u03BD \u03BA\u03B1\u1F76 \u03BB\u03B5\u03C5\u03BA\u03CC\u03BD",
      "color.wb": "\u039B\u03B5\u03C5\u03BA\u1F78\u03BD \u03BA\u03B1\u1F76 \u03BC\u03AD\u03BB\u03B1\u03BD",
      "color.ur": "\u039A\u03C5\u03B1\u03BD\u03BF\u1FE6\u03BD \u03BA\u03B1\u1F76 \u1F10\u03C1\u03C5\u03B8\u03C1\u03CC\u03BD",
      "color.bg": "\u039C\u03AD\u03BB\u03B1\u03BD \u03BA\u03B1\u1F76 \u03C7\u03BB\u03C9\u03C1\u03CC\u03BD",
      "color.rw": "\u1F18\u03C1\u03C5\u03B8\u03C1\u1F78\u03BD \u03BA\u03B1\u1F76 \u03BB\u03B5\u03C5\u03BA\u03CC\u03BD",
      "color.gu": "\u03A7\u03BB\u03C9\u03C1\u1F78\u03BD \u03BA\u03B1\u1F76 \u03BA\u03C5\u03B1\u03BD\u03BF\u1FE6\u03BD",
      "color.wub": "\u039B\u03B5\u03C5\u03BA\u03CC\u03BD, \u03BA\u03C5\u03B1\u03BD\u03BF\u1FE6\u03BD \u03BA\u03B1\u1F76 \u03BC\u03AD\u03BB\u03B1\u03BD",
      "color.ubr": "\u039A\u03C5\u03B1\u03BD\u03BF\u1FE6\u03BD, \u03BC\u03AD\u03BB\u03B1\u03BD \u03BA\u03B1\u1F76 \u1F10\u03C1\u03C5\u03B8\u03C1\u03CC\u03BD",
      "color.brg": "\u039C\u03AD\u03BB\u03B1\u03BD, \u1F10\u03C1\u03C5\u03B8\u03C1\u1F78\u03BD \u03BA\u03B1\u1F76 \u03C7\u03BB\u03C9\u03C1\u03CC\u03BD",
      "color.rgw": "\u1F18\u03C1\u03C5\u03B8\u03C1\u03CC\u03BD, \u03C7\u03BB\u03C9\u03C1\u1F78\u03BD \u03BA\u03B1\u1F76 \u03BB\u03B5\u03C5\u03BA\u03CC\u03BD",
      "color.gwu": "\u03A7\u03BB\u03C9\u03C1\u03CC\u03BD, \u03BB\u03B5\u03C5\u03BA\u1F78\u03BD \u03BA\u03B1\u1F76 \u03BA\u03C5\u03B1\u03BD\u03BF\u1FE6\u03BD",
      "color.wbg": "\u039B\u03B5\u03C5\u03BA\u03CC\u03BD, \u03BC\u03AD\u03BB\u03B1\u03BD \u03BA\u03B1\u1F76 \u03C7\u03BB\u03C9\u03C1\u03CC\u03BD",
      "color.urw": "\u039A\u03C5\u03B1\u03BD\u03BF\u1FE6\u03BD, \u1F10\u03C1\u03C5\u03B8\u03C1\u1F78\u03BD \u03BA\u03B1\u1F76 \u03BB\u03B5\u03C5\u03BA\u03CC\u03BD",
      "color.bgu": "\u039C\u03AD\u03BB\u03B1\u03BD, \u03C7\u03BB\u03C9\u03C1\u1F78\u03BD \u03BA\u03B1\u1F76 \u03BA\u03C5\u03B1\u03BD\u03BF\u1FE6\u03BD",
      "color.rwb": "\u1F18\u03C1\u03C5\u03B8\u03C1\u03CC\u03BD, \u03BB\u03B5\u03C5\u03BA\u1F78\u03BD \u03BA\u03B1\u1F76 \u03BC\u03AD\u03BB\u03B1\u03BD",
      "color.gur": "\u03A7\u03BB\u03C9\u03C1\u03CC\u03BD, \u03BA\u03C5\u03B1\u03BD\u03BF\u1FE6\u03BD \u03BA\u03B1\u1F76 \u1F10\u03C1\u03C5\u03B8\u03C1\u03CC\u03BD",
      "color.ubrg": "\u039C\u1F74 \u03BB\u03B5\u03C5\u03BA\u03CC\u03BD",
      "color.brgw": "\u039C\u1F74 \u03BA\u03C5\u03B1\u03BD\u03BF\u1FE6\u03BD",
      "color.rgwu": "\u039C\u1F74 \u03BC\u03AD\u03BB\u03B1\u03BD",
      "color.gwub": "\u039C\u1F74 \u1F10\u03C1\u03C5\u03B8\u03C1\u03CC\u03BD",
      "color.wubr": "\u039C\u1F74 \u03C7\u03BB\u03C9\u03C1\u03CC\u03BD",
      "color.wubrg": "\u03A0\u03B5\u03BD\u03C4\u03AC\u03C7\u03C1\u03C9\u03BC\u03BF\u03BD",
      "color.gold": "\u03A7\u03C1\u03C5\u03C3\u03BF\u1FE6\u03BD",
      "color.pink": "\u1FEC\u03CC\u03B4\u03B9\u03BD\u03BF\u03BD",
      "compact-mode": "\u03A3\u03C5\u03BD\u03B5\u03C0\u03C4\u03C5\u03B3\u03BC\u03AD\u03BD\u03B7 \u1F44\u03C8\u03B9\u03C2",
      "compact-mode.desc": "\u03A0\u03AC\u03BD\u03C4\u03B1\u03C2 \u03C4\u03BF\u1F7A\u03C2 \u03C7\u03AC\u03C1\u03C4\u03B1\u03C2 \u1F61\u03C3\u03B1\u03CD\u03C4\u03C9\u03C2 \u03C4\u03C1\u03AD\u03C8\u03BF\u03BD, \u03BA\u03B1\u1F76 \u03B5\u1F30 \u03C4\u1F70 \u03B3\u03C1\u03AC\u03BC\u03BC\u03B1\u03C4\u03B1 \u03C0\u03BB\u03AC\u03B3\u03B9\u03B1 \u03B3\u03AF\u03B3\u03BD\u03B5\u03C4\u03B1\u03B9",
      "condition": "\u039A\u03B1\u03C4\u03AC\u03C3\u03C4\u03B1\u03C3\u03B9\u03C2",
      "cond.nm": "\u03A3\u03C7\u03B5\u03B4\u1F78\u03BD \u1F00\u03BA\u03AD\u03C1\u03B1\u03B9\u03BF\u03BD",
      "cond.sl": "\u1F48\u03BB\u03AF\u03B3\u03BF\u03BD \u03C4\u03B5\u03C4\u03C1\u03B9\u03BC\u03BC\u03AD\u03BD\u03BF\u03BD",
      "cond.mp": "\u039C\u03B5\u03C4\u03C1\u03AF\u03C9\u03C2 \u03C4\u03B5\u03C4\u03C1\u03B9\u03BC\u03BC\u03AD\u03BD\u03BF\u03BD",
      "cond.hp": "\u03A3\u03C6\u03CC\u03B4\u03C1\u03B1 \u03C4\u03B5\u03C4\u03C1\u03B9\u03BC\u03BC\u03AD\u03BD\u03BF\u03BD",
      "delete": "\u1F18\u03BE\u03AC\u03BB\u03B5\u03B9\u03C8\u03BF\u03BD",
      "error.card.unavailable": "\u039F\u1F57\u03C4\u03BF\u03C2 \u1F41 \u03C7\u03AC\u03C1\u03C4\u03B7\u03C2 \u03BF\u1F50 \u03C0\u03AC\u03C1\u03B5\u03C3\u03C4\u03B9\u03BD \u1F10\u03BD {game}",
      "error.card.banned": "\u039F\u1F57\u03C4\u03BF\u03C2 \u1F41 \u03C7\u03AC\u03C1\u03C4\u03B7\u03C2 \u1F00\u03C0\u03B5\u03AF\u03C1\u03B7\u03C4\u03B1\u03B9 \u1F10\u03BD {format}",
      "error.card.not-legal": "\u039F\u1F57\u03C4\u03BF\u03C2 \u1F41 \u03C7\u03AC\u03C1\u03C4\u03B7\u03C2 \u03BF\u1F50\u03BA \u1F14\u03BE\u03B5\u03C3\u03C4\u03B9\u03BD \u1F10\u03BD {format}",
      "error.deck.too-few-cards": "\u0394\u03B5\u1FD6 \u03C4\u1F74\u03BD \u03B4\u03AD\u03C3\u03BC\u03B7\u03BD \u03C3\u03BF\u03C5 \u1F10\u03BD {format} \u1F14\u03C7\u03B5\u03B9\u03BD \u03C4\u03BF\u1F50\u03BB\u03AC\u03C7\u03B9\u03C3\u03C4\u03BF\u03BD {min} \u03C7\u03AC\u03C1\u03C4\u03B1\u03C2",
      "error.deck.too-many-cards": "\u039F\u1F50\u03BA \u1F14\u03BE\u03B5\u03C3\u03C4\u03B9 \u03C4\u1FC7 \u03B4\u03AD\u03C3\u03BC\u1FC3 \u03C3\u03BF\u03C5 \u1F10\u03BD {format} \u03C0\u03BB\u03B5\u03AF\u03BF\u03C5\u03C2 \u03C4\u1FF6\u03BD {max} \u03C7\u03B1\u03C1\u03C4\u1FF6\u03BD \u1F14\u03C7\u03B5\u03B9\u03BD",
      "error.zone.too-few-cards": "\u0394\u03B5\u1FD6 \u1F10\u03BD {zone} \u03B5\u1F36\u03BD\u03B1\u03B9 \u03C4\u03BF\u1F50\u03BB\u03AC\u03C7\u03B9\u03C3\u03C4\u03BF\u03BD {min} \u03C7\u03AC\u03C1\u03C4\u03B1\u03C2",
      "error.zone.too-many-cards": "\u039F\u1F50\u03BA \u1F14\u03BE\u03B5\u03C3\u03C4\u03B9\u03BD \u1F10\u03BD {zone} \u03B5\u1F36\u03BD\u03B1\u03B9 \u03C0\u03BB\u03B5\u03AF\u03BF\u03C5\u03C2 \u03C4\u1FF6\u03BD {max} \u03C7\u03B1\u03C1\u03C4\u1FF6\u03BD",
      "export": "\u1F18\u03BE\u03AC\u03B3\u03B5",
      "finish": "\u1F18\u03C0\u03B9\u03C6\u03AC\u03BD\u03B5\u03B9\u03B1",
      "fin.nf": "\u039C\u1F74 \u03C3\u03C4\u03B9\u03BB\u03C0\u03BD\u03CC\u03BD",
      "fin.f": "\u03A3\u03C4\u03B9\u03BB\u03C0\u03BD\u03CC\u03BD",
      "fin.et": "\u03A7\u03B1\u03C1\u03B1\u03BA\u03C4\u03CC\u03BD",
      "format": "\u0395\u1F36\u03B4\u03BF\u03C2",
      "format.standard": "\u03A3\u03C4\u03AC\u03BD\u03B4\u03B1\u03C1\u03B4",
      "format.future": "\u03A3\u03C4\u03AC\u03BD\u03B4\u03B1\u03C1\u03B4 \u03C4\u03BF\u1FE6 \u03BC\u03AD\u03BB\u03BB\u03BF\u03BD\u03C4\u03BF\u03C2",
      "format.historic": "\u1F39\u03C3\u03C4\u03BF\u03C1\u03B9\u03BA\u03CC\u03BD",
      "format.timeless": "\u03A4\u03AC\u03B9\u03BC\u03BB\u03B5\u03C2",
      "format.gladiator": "\u0393\u03BB\u03B1\u03B4\u03B9\u03AC\u03C4\u03C9\u03C1",
      "format.pioneer": "\u03A0\u03B1\u03CA\u03BF\u03BD\u03AF\u03C1",
      "format.modern": "\u039C\u03CC\u03B4\u03B5\u03C1\u03BD",
      "format.legacy": "\u039B\u03AD\u03B3\u03B1\u03C3\u03B9",
      "format.pauper": "\u03A0\u03AC\u03BF\u03C5\u03C0\u03B5\u03C1",
      "format.vintage": "\u0392\u03AF\u03BD\u03C4\u03B1\u03C4\u03B6",
      "format.penny": "\u03A0\u03AD\u03BD\u03BD\u03B9 \u0394\u03C1\u03AD\u03B4\u03C6\u03BF\u03C5\u03BB",
      "format.commander": "\u039A\u03BF\u03BC\u03BC\u03AC\u03BD\u03B4\u03B5\u03C1 (EDH)",
      "format.oathbreaker": "\u1F48\u03BF\u03C5\u03B8\u03B2\u03C1\u03AD\u03B9\u03BA\u03B5\u03C1",
      "format.standard_brawl": "\u03A3\u03C4\u03AC\u03BD\u03B4\u03B1\u03C1\u03B4 \u0392\u03C1\u1FF6\u03BB",
      "format.brawl": "\u0392\u03C1\u1FF6\u03BB",
      "format.competitive_brawl": "\u1F08\u03B3\u03C9\u03BD\u03B9\u03C3\u03C4\u03B9\u03BA\u1F78\u03BD \u0392\u03C1\u1FF6\u03BB",
      "format.alchemy": "\u1F08\u03BB\u03C7\u03B7\u03BC\u03B5\u03AF\u03B1",
      "format.pauper_commander": "\u03A0\u03AC\u03BF\u03C5\u03C0\u03B5\u03C1 \u039A\u03BF\u03BC\u03BC\u03AC\u03BD\u03B4\u03B5\u03C1",
      "format.duel": "\u0394\u03BF\u03CD\u03B5\u03BB \u039A\u03BF\u03BC\u03BC\u03AC\u03BD\u03B4\u03B5\u03C1",
      "format.oldschool": "\u1F4C\u03BB\u03B4 \u03A3\u03BA\u03BF\u1F7A\u03BB 93/94",
      "format.premodern": "\u03A0\u03C1\u03B5\u03BC\u03CC\u03B4\u03B5\u03C1\u03BD",
      "format.predh": "\u03A0\u03C1\u03B5-EDH",
      "format.tlr": "\u03A4\u03AC\u03B9\u03BD\u03B9 \u039B\u03AF\u03B4\u03B5\u03C1\u03C2: \u1FEC\u03AF\u03B2\u03BF\u03C1\u03BD",
      "format.kitchen_table": "\u03A4\u03C1\u03AC\u03C0\u03B5\u03B6\u03B1 \u03BC\u03B1\u03B3\u03B5\u03B9\u03C1\u03B5\u03AF\u03BF\u03C5",
      "format.kitchen_commander": "\u039A\u03BF\u03BC\u03BC\u03AC\u03BD\u03B4\u03B5\u03C1 \u03BC\u03B1\u03B3\u03B5\u03B9\u03C1\u03B5\u03AF\u03BF\u03C5",
      "game": "\u03A0\u03B1\u03B9\u03B4\u03B9\u03AC",
      "game.paper": "\u03A7\u03AC\u03C1\u03C4\u03B7\u03C2",
      "game.mtgo": "\u039C\u03B1\u03B3\u03B5\u03AF\u03B1 \u0394\u03B9\u03B1\u03B4\u03B9\u03BA\u03C4\u03C5\u03B1\u03BA\u03AE",
      "game.arena": "\u1F08\u03C1\u03AD\u03BD\u03B1",
      "group-by": "\u03A3\u03C5\u03BD\u03AC\u03B3\u03B5 \u03BA\u03B1\u03C4\u03AC",
      "import": "\u0395\u1F30\u03C3\u03AC\u03B3\u03B5",
      "keyword": "\u039B\u03AD\u03BE\u03B9\u03C2-\u03BA\u03BB\u03B5\u03AF\u03C2",
      "keyword.none": "\u1F0C\u03BD\u03B5\u03C5 \u03BB\u03AD\u03BE\u03B5\u03C9\u03BD-\u03BA\u03BB\u03B5\u03B9\u03B4\u1FF6\u03BD",
      "language": "\u0393\u03BB\u1FF6\u03C3\u03C3\u03B1",
      "lang.en": "\u1F08\u03B3\u03B3\u03BB\u03B9\u03BA\u03AE",
      "lang.es": "\u1F39\u03C3\u03C0\u03B1\u03BD\u03B9\u03BA\u03AE",
      "lang.fr": "\u0393\u03B1\u03BB\u03BB\u03B9\u03BA\u03AE",
      "lang.de": "\u0393\u03B5\u03C1\u03BC\u03B1\u03BD\u03B9\u03BA\u03AE",
      "lang.it": "\u1F38\u03C4\u03B1\u03BB\u03B9\u03BA\u03AE",
      "lang.pt": "\u03A0\u03BF\u03C1\u03C4\u03BF\u03B3\u03B1\u03BB\u03B9\u03BA\u03AE",
      "lang.ko": "\u039A\u03BF\u03C1\u03B5\u03B1\u03C4\u03B9\u03BA\u03AE",
      "lang.ja": "\u1F38\u03B1\u03C0\u03C9\u03BD\u03B9\u03BA\u03AE",
      "lang.ru": "\u1FEC\u03C9\u03C3\u03B9\u03BA\u03AE",
      "lang.zhs": "\u1F09\u03C0\u03BB\u03BF\u03C0\u03BF\u03B9\u03B7\u03BC\u03AD\u03BD\u03B7 \u03A3\u03B9\u03BD\u03B9\u03BA\u03AE",
      "lang.zht": "\u03A0\u03B1\u03C1\u03B1\u03B4\u03BF\u03C3\u03B9\u03B1\u03BA\u1F74 \u03A3\u03B9\u03BD\u03B9\u03BA\u03AE",
      "lang.he": "\u1F19\u03B2\u03C1\u03B1\u03CA\u03BA\u03AE",
      "lang.la": "\u039B\u03B1\u03C4\u03B9\u03BD\u03B9\u03BA\u03AE",
      "lang.grc": "\u1F08\u03C1\u03C7\u03B1\u03AF\u03B1 \u1F19\u03BB\u03BB\u03B7\u03BD\u03B9\u03BA\u03AE",
      "lang.ar": "\u1F08\u03C1\u03B1\u03B2\u03B9\u03BA\u03AE",
      "lang.sa": "\u03A3\u03B1\u03BD\u03C3\u03BA\u03C1\u03B9\u03C4\u03B9\u03BA\u03AE",
      "lang.ph": "\u03A6\u03C5\u03C1\u03B5\u03BE\u03B9\u03B1\u03BD\u03AE",
      "lang.qya": "\u039A\u03BF\u03C5\u03AD\u03BD\u03B9\u03B1",
      "lang.dw": "\u039D\u03B1\u03BD\u03B9\u03BA\u03AE",
      "lang.tlh": "\u039A\u03BB\u03B9\u03B3\u03B3\u03BF\u03BD\u03B9\u03BA\u03AE",
      "mana-value": "\u1F08\u03BE\u03AF\u03B1 \u03BC\u03AC\u03BD\u03B1",
      "mana-value.none": "\u1F0C\u03BD\u03B5\u03C5 \u03B4\u03B1\u03C0\u03AC\u03BD\u03B7\u03C2 \u03BC\u03AC\u03BD\u03B1",
      "mtg.land": "\u0393\u1FC6",
      "mtg.ravnica-guild": "\u03A3\u03C5\u03BD\u03C4\u03B5\u03C7\u03BD\u03AF\u03B1 \u03C4\u1FC6\u03C2 \u1FEC\u03AC\u03B2\u03BD\u03B9\u03BA\u03B1\u03C2",
      "mtg.azorius": "\u1F08\u03B6\u03CE\u03C1\u03B9\u03BF\u03C2",
      "mtg.dimir": "\u0394\u03AF\u03BC\u03B9\u03C1",
      "mtg.rakdos": "\u1FEC\u03AC\u03BA\u03B4\u03BF\u03C2",
      "mtg.gruul": "\u0393\u03C1\u03BF\u03CD\u03BB",
      "mtg.selesnya": "\u03A3\u03B5\u03BB\u03AD\u03C3\u03BD\u03B9\u03B1",
      "mtg.orzhov": "\u1F4C\u03C1\u03B6\u03BF\u03C6",
      "mtg.izzet": "\u1F3C\u03B6\u03B6\u03B5\u03C4",
      "mtg.golgari": "\u0393\u03BF\u03BB\u03B3\u03AC\u03C1\u03B9",
      "mtg.boros": "\u0392\u03CC\u03C1\u03BF\u03C2",
      "mtg.simic": "\u03A3\u03AF\u03BC\u03B9\u03BA",
      "mtg.strixhaven-college": "\u1F08\u03BA\u03B1\u03B4\u03B7\u03BC\u03AF\u03B1 \u03C4\u03BF\u1FE6 \u03A3\u03C4\u03C1\u03AF\u03BE\u03C7\u03B5\u03CA\u03B2\u03B5\u03BD",
      "mtg.silverquill": "\u03A3\u03AF\u03BB\u03B2\u03B5\u03C1\u03BA\u03BF\u03C5\u03B9\u03BB",
      "mtg.prismari": "\u03A0\u03C1\u03B9\u03C3\u03BC\u03AC\u03C1\u03B9",
      "mtg.witherbloom": "\u039F\u1F50\u03AF\u03B8\u03B5\u03C1\u03B2\u03BB\u03BF\u03C5\u03BC",
      "mtg.lorehold": "\u039B\u03CC\u03C1\u03C7\u03BF\u03BB\u03B4",
      "mtg.quandrix": "\u039A\u03BF\u03C5\u03AC\u03BD\u03B4\u03C1\u03B9\u03BE",
      "mtg.hexhaven-college": "\u1F08\u03BA\u03B1\u03B4\u03B7\u03BC\u03AF\u03B1 \u03C4\u03BF\u1FE6 \u1F19\u03BE\u03C7\u03AD\u03B9\u03B2\u03B5\u03BD",
      "mtg.fatehold": "\u03A6\u03AD\u03B9\u03C4\u03C7\u03BF\u03BB\u03B4",
      "mtg.theorix": "\u0398\u03B5\u03CE\u03C1\u03B9\u03BE",
      "mtg.stingerquill": "\u03A3\u03C4\u03AF\u03B3\u03B3\u03B5\u03C1\u03BA\u03BF\u03C5\u03B9\u03BB",
      "mtg.konstrari": "\u039A\u03BF\u03BD\u03C3\u03C4\u03C1\u03AC\u03C1\u03B9",
      "mtg.vigorbloom": "\u0392\u03AF\u03B3\u03BF\u03C1\u03B2\u03BB\u03BF\u03C5\u03BC",
      "mtg.alara-shard": "\u0398\u03C1\u03B1\u1FE6\u03C3\u03BC\u03B1 \u03C4\u1FC6\u03C2 \u1F08\u03BB\u03AC\u03C1\u03B1\u03C2",
      "mtg.esper": "\u1F1C\u03C3\u03C0\u03B5\u03C1",
      "mtg.grixis": "\u0393\u03C1\u03AF\u03BE\u03B9\u03C2",
      "mtg.jund": "\u03A4\u03B6\u03BF\u1FE6\u03BD\u03B4",
      "mtg.naya": "\u039D\u03AC\u03B3\u03B9\u03B1",
      "mtg.bant": "\u0392\u03AC\u03BD\u03C4",
      "mtg.new-capenna-family": "\u0393\u03AD\u03BD\u03BF\u03C2 \u03C4\u1FC6\u03C2 \u039D\u03AD\u03B1\u03C2 \u039A\u03B1\u03C0\u03AD\u03BD\u03BD\u03B7\u03C2",
      "mtg.obscura": "\u1F48\u03B2\u03C3\u03BA\u03BF\u03CD\u03C1\u03B1",
      "mtg.maestros": "\u039C\u03B1\u03AD\u03C3\u03C4\u03C1\u03BF\u03B9",
      "mtg.riveteers": "\u1FEC\u03B9\u03B2\u03B5\u03C4\u03AF\u03C1\u03C2",
      "mtg.cabaretti": "\u039A\u03B1\u03B2\u03B1\u03C1\u03AD\u03C4\u03C4\u03B9",
      "mtg.brokers": "\u0392\u03C1\u03CC\u03BF\u03C5\u03BA\u03B5\u03C1\u03C2",
      "mtg.tarkir-clan": "\u03A6\u03C5\u03BB\u1F74 \u03C4\u03BF\u1FE6 \u03A4\u03AC\u03C1\u03BA\u03B9\u03C1",
      "mtg.abzan": "\u1F08\u03B2\u03B6\u03AC\u03BD",
      "mtg.jeskai": "\u03A4\u03B6\u03B5\u03C3\u03BA\u03AC\u03B9",
      "mtg.sultai": "\u03A3\u03BF\u03C5\u03BB\u03C4\u03AC\u03B9",
      "mtg.mardu": "\u039C\u03AC\u03C1\u03B4\u03BF\u03C5",
      "mtg.temur": "\u03A4\u03B5\u03BC\u03BF\u03CD\u03C1",
      "mtg.ikoria-triome": "\u03A4\u03C1\u03B9\u1F70\u03C2 \u03C4\u1FC6\u03C2 \u1F38\u03BA\u03BF\u03C1\u03AF\u03B1\u03C2",
      "mtg.indatha": "\u1F38\u03BD\u03B4\u03AC\u03B8\u03B1",
      "mtg.raugrin": "\u1FEC\u03B1\u03CD\u03B3\u03C1\u03B9\u03BD",
      "mtg.zagoth": "\u0396\u03AC\u03B3\u03C9\u03B8",
      "mtg.savai": "\u03A3\u03B1\u03B2\u03AC\u03B9",
      "mtg.ketria": "\u039A\u03B5\u03C4\u03C1\u03AF\u03B1",
      "mtg.apocalypse-wedge": "\u03A3\u03C6\u1F74\u03BD \u03C4\u1FC6\u03C2 \u1F08\u03C0\u03BF\u03BA\u03B1\u03BB\u03CD\u03C8\u03B5\u03C9\u03C2",
      "mtg.necra": "\u039D\u03AD\u03BA\u03C1\u03B1",
      "mtg.raka": "\u1FEC\u03AC\u03BA\u03B1",
      "mtg.ana": "\u1F0C\u03BD\u03B1",
      "mtg.dega": "\u0394\u03AD\u03B3\u03B1",
      "mtg.ceta": "\u039A\u03AD\u03C4\u03B1",
      "mtg.artifice": "\u03A4\u03B5\u03C7\u03BD\u03BF\u03C5\u03C1\u03B3\u03AF\u03B1",
      "mtg.aggression": "\u1F18\u03C0\u03AF\u03B8\u03B5\u03C3\u03B9\u03C2",
      "mtg.chaos": "\u03A7\u03AC\u03BF\u03C2",
      "mtg.altruism": "\u03A6\u03B9\u03BB\u03B1\u03BD\u03B8\u03C1\u03C9\u03C0\u03AF\u03B1",
      "mtg.growth": "\u0391\u1F54\u03BE\u03B7\u03C3\u03B9\u03C2",
      "mtg.nephilim": "\u039D\u03B5\u03C6\u03B9\u03BB\u03AF\u03BC",
      "mtg.yore-tiller": "\u1F08\u03C1\u03BF\u03C4\u1F74\u03C1 \u1F41 \u03C0\u03AC\u03BB\u03B1\u03B9",
      "mtg.glint-eye": "\u03A3\u03C4\u03B9\u03BB\u03B2\u1FF6\u03C8",
      "mtg.dune-brood": "\u0393\u03AD\u03BD\u03BD\u03B1 \u03C4\u1FF6\u03BD \u03B8\u03B9\u03BD\u1FF6\u03BD",
      "mtg.ink-treader": "\u039C\u03B5\u03BB\u03B1\u03BD\u03BF\u03C0\u03AC\u03C4\u03B7\u03C2",
      "mtg.witch-maw": "\u03A3\u03C4\u03CC\u03BC\u03B1 \u03C6\u03B1\u03C1\u03BC\u03B1\u03BA\u03AF\u03B4\u03BF\u03C2",
      "new-deck": "\u039D\u03AD\u03B1 \u03B4\u03AD\u03C3\u03BC\u03B7",
      "name": "\u1F4C\u03BD\u03BF\u03BC\u03B1",
      "name-overlays": "\u1F48\u03BD\u03CC\u03BC\u03B1\u03C4\u03B1 \u1F10\u03C0\u03B9\u03BA\u03B5\u03AF\u03BC\u03B5\u03BD\u03B1",
      "name-overlays.desc": "\u0394\u03B5\u1FD6\u03BE\u03BF\u03BD \u03C4\u1F70 \u1F40\u03BD\u03CC\u03BC\u03B1\u03C4\u03B1 \u03C4\u1FF6\u03BD \u03C7\u03B1\u03C1\u03C4\u1FF6\u03BD \u1F45\u03C0\u03BF\u03C5 \u03C4\u1F78 \u1F44\u03BD\u03BF\u03BC\u03B1 \u03BF\u1F50\u03C7 \u1F41\u03C1\u1FB6\u03C4\u03B1\u03B9",
      "none": "\u039F\u1F50\u03B4\u03AD\u03BD",
      "number": "\u1F08\u03C1\u03B9\u03B8\u03BC\u03CC\u03C2",
      "order-by": "\u03A4\u03AC\u03BE\u03BF\u03BD \u03BA\u03B1\u03C4\u03AC",
      "price": "\u03A4\u03B9\u03BC\u03AE",
      "price.usd": "\u03A4\u03B9\u03BC\u03AE - USD",
      "price.eur": "\u03A4\u03B9\u03BC\u03AE - EUR",
      "price.tix": "\u03A4\u03B9\u03BC\u03AE - TIX",
      "print": "\u1F18\u03BA\u03C4\u03CD\u03C0\u03C9\u03C3\u03B9\u03C2",
      "print.find": "\u0395\u1F51\u03C1\u1F72 \u1F10\u03BA\u03C4\u03C5\u03C0\u03CE\u03C3\u03B5\u03B9\u03C2",
      "print.clear": "\u1F08\u03C0\u03BF\u03BA\u03B1\u03C4\u03AC\u03C3\u03C4\u03B7\u03C3\u03BF\u03BD \u03C4\u1F74\u03BD \u1F10\u03BA\u03C4\u03CD\u03C0\u03C9\u03C3\u03B9\u03BD",
      "quantity": "\u03A0\u03BF\u03C3\u03CC\u03C4\u03B7\u03C2",
      "quantity.increment": "\u0391\u1F54\u03BE\u03B7\u03C3\u03BF\u03BD \u03C4\u1F74\u03BD \u03C0\u03BF\u03C3\u03CC\u03C4\u03B7\u03C4\u03B1",
      "quantity.decrement": "\u039C\u03B5\u03AF\u03C9\u03C3\u03BF\u03BD \u03C4\u1F74\u03BD \u03C0\u03BF\u03C3\u03CC\u03C4\u03B7\u03C4\u03B1",
      "rank": "\u0392\u03B1\u03B8\u03BC\u03CC\u03C2",
      "rank.edhrec": "\u0392\u03B1\u03B8\u03BC\u03CC\u03C2 - EDHREC",
      "rank.penny": "\u0392\u03B1\u03B8\u03BC\u03CC\u03C2 - \u03A0\u03AD\u03BD\u03BD\u03B9 \u0394\u03C1\u03AD\u03B4\u03C6\u03BF\u03C5\u03BB",
      "rarity": "\u03A3\u03C0\u03B1\u03BD\u03B9\u03CC\u03C4\u03B7\u03C2",
      "rarity.common": "\u039A\u03BF\u03B9\u03BD\u03CC\u03BD",
      "rarity.uncommon": "\u1F08\u03C3\u03CD\u03BD\u03B7\u03B8\u03B5\u03C2",
      "rarity.rare": "\u03A3\u03C0\u03AC\u03BD\u03B9\u03BF\u03BD",
      "rarity.mythic": "\u039C\u03C5\u03B8\u03B9\u03BA\u1F78\u03BD \u03C3\u03C0\u03AC\u03BD\u03B9\u03BF\u03BD",
      "rarity.special": "\u1F38\u03B4\u03B9\u03B1\u03AF\u03C4\u03B5\u03C1\u03BF\u03BD",
      "rarity.bonus": "\u03A0\u03C1\u03CC\u03C3\u03B8\u03B5\u03C4\u03BF\u03BD",
      "search": "\u0396\u03AE\u03C4\u03B5\u03B9",
      "search.reset": "\u1F08\u03C0\u03BF\u03BA\u03B1\u03C4\u03AC\u03C3\u03C4\u03B7\u03C3\u03BF\u03BD \u03C4\u1F74\u03BD \u03B6\u03AE\u03C4\u03B7\u03C3\u03B9\u03BD",
      "search.clear": "\u1F18\u03BE\u03AC\u03BB\u03B5\u03B9\u03C8\u03BF\u03BD \u03C4\u1F74\u03BD \u03B6\u03AE\u03C4\u03B7\u03C3\u03B9\u03BD",
      "set": "\u1F1C\u03BA\u03B4\u03BF\u03C3\u03B9\u03C2",
      "show-quantity": "\u0394\u03B5\u1FD6\u03BE\u03BF\u03BD \u03C0\u03BF\u03C3\u03CC\u03C4\u03B7\u03C4\u03B1\u03C2",
      "show-quantity.desc": "\u03A3\u03CD\u03BD\u03B1\u03B3\u03B5 \u03C0\u03BF\u03BB\u03BB\u03BF\u1F7A\u03C2 \u03C7\u03AC\u03C1\u03C4\u03B1\u03C2 \u03B5\u1F30\u03C2 \u1F15\u03BD\u03B1 \u03BA\u03B1\u1F76 \u03B4\u03B5\u1FD6\u03BE\u03BF\u03BD \u03C4\u1F78\u03BD \u1F00\u03C1\u03B9\u03B8\u03BC\u03CC\u03BD",
      "tag": "\u03A3\u03B7\u03BC\u03B5\u1FD6\u03BF\u03BD",
      "tag.none": "\u1F0C\u03BD\u03B5\u03C5 \u03C3\u03B7\u03BC\u03B5\u03AF\u03BF\u03C5",
      "tag.add": "\u03A0\u03C1\u03CC\u03C3\u03B8\u03B5\u03C2 \u03C3\u03B7\u03BC\u03B5\u1FD6\u03BF\u03BD",
      "tags": "\u03A3\u03B7\u03BC\u03B5\u1FD6\u03B1",
      "type": "\u03A4\u03CD\u03C0\u03BF\u03C2",
      "type.all-creature": "\u03A0\u03AC\u03BD\u03C4\u03B5\u03C2 \u03BF\u1F31 \u03C4\u03CD\u03C0\u03BF\u03B9 \u03C0\u03BB\u03B1\u03C3\u03BC\u03AC\u03C4\u03C9\u03BD",
      "type.all-land": "\u03A0\u03AC\u03BD\u03C4\u03B5\u03C2 \u03BF\u1F31 \u03C4\u03CD\u03C0\u03BF\u03B9 \u03B3\u03B1\u03B9\u1FF6\u03BD",
      "type.primary": "\u039A\u03CD\u03C1\u03B9\u03BF\u03C2 \u03C4\u03CD\u03C0\u03BF\u03C2",
      "type.sub": "\u1F59\u03C0\u03CC\u03C4\u03C5\u03C0\u03BF\u03C2",
      "unknown": "\u1F0C\u03B3\u03BD\u03C9\u03C3\u03C4\u03BF\u03BD",
      "unspecified": "\u1F08\u03C0\u03C1\u03BF\u03C3\u03B4\u03B9\u03CC\u03C1\u03B9\u03C3\u03C4\u03BF\u03BD",
      "zone": "\u0396\u03CE\u03BD\u03B7",
      "zone.vanguard": "\u03A0\u03C1\u03BF\u03C6\u03C5\u03BB\u03B1\u03BA\u03AE",
      "zone.conspiracy": "\u03A3\u03C5\u03BD\u03C9\u03BC\u03BF\u03C3\u03AF\u03B1",
      "zone.hero": "\u1F2D\u03C1\u03C9\u03C2",
      "zone.cmdr": "\u03A3\u03C4\u03C1\u03B1\u03C4\u03B7\u03B3\u03CC\u03C2",
      "zone.oathbreaker": "\u1F18\u03C0\u03AF\u03BF\u03C1\u03BA\u03BF\u03C2",
      "zone.cmpn": "\u1F19\u03C4\u03B1\u1FD6\u03C1\u03BF\u03C2",
      "zone.main": "\u0394\u03AD\u03C3\u03BC\u03B7",
      "zone.sb": "\u1F18\u03C6\u03B5\u03B4\u03C1\u03B5\u03AF\u03B1",
      "zone.stickers": "\u0394\u03AD\u03C3\u03BC\u03B7 \u1F10\u03C0\u03B9\u03BA\u03BF\u03BB\u03BB\u03B7\u03BC\u03AC\u03C4\u03C9\u03BD",
      "zone.attractions": "\u0394\u03AD\u03C3\u03BC\u03B7 \u03B8\u03B5\u03B1\u03BC\u03AC\u03C4\u03C9\u03BD",
      "zone.contraptions": "\u0394\u03AD\u03C3\u03BC\u03B7 \u03BC\u03B7\u03C7\u03B1\u03BD\u03B7\u03BC\u03AC\u03C4\u03C9\u03BD",
      "zone.planar": "\u0394\u03AD\u03C3\u03BC\u03B7 \u1F10\u03C0\u03B9\u03C0\u03AD\u03B4\u03C9\u03BD",
      "zone.schemes": "\u0394\u03AD\u03C3\u03BC\u03B7 \u03B2\u03BF\u03C5\u03BB\u03B5\u03C5\u03BC\u03AC\u03C4\u03C9\u03BD",
      "zone.tokens": "\u03A3\u03CD\u03BC\u03B2\u03BF\u03BB\u03B1",
      "zone.mb": "\u1F18\u03BE\u03B5\u03C4\u03B1\u03C3\u03C4\u03AD\u03B1",
      "zone.ab": "\u039A\u03C4\u03B7\u03C4\u03AD\u03B1"
    };
  }
});

// localisation/arabic.ts
var ar;
var init_arabic = __esm({
  "localisation/arabic.ts"() {
    ar = {
      "artist": "\u0627\u0644\u0641\u0646\u0627\u0646",
      "artist.none": "\u0628\u0644\u0627 \u0631\u0633\u0645",
      "by-zone": "\u062D\u0633\u0628 \u0627\u0644\u0645\u0646\u0637\u0642\u0629",
      "card-name": "\u0627\u0633\u0645 \u0627\u0644\u0628\u0637\u0627\u0642\u0629",
      "collector-number": "\u0631\u0642\u0645 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629",
      "color": "\u0627\u0644\u0644\u0648\u0646",
      "color-identity": "\u0647\u0648\u064A\u0629 \u0627\u0644\u0644\u0648\u0646",
      "color.c": "\u0639\u062F\u064A\u0645 \u0627\u0644\u0644\u0648\u0646",
      "color.w": "\u0623\u0628\u064A\u0636",
      "color.u": "\u0623\u0632\u0631\u0642",
      "color.b": "\u0623\u0633\u0648\u062F",
      "color.r": "\u0623\u062D\u0645\u0631",
      "color.g": "\u0623\u062E\u0636\u0631",
      "color.wu": "\u0623\u0628\u064A\u0636 \u0648\u0623\u0632\u0631\u0642",
      "color.ub": "\u0623\u0632\u0631\u0642 \u0648\u0623\u0633\u0648\u062F",
      "color.br": "\u0623\u0633\u0648\u062F \u0648\u0623\u062D\u0645\u0631",
      "color.rg": "\u0623\u062D\u0645\u0631 \u0648\u0623\u062E\u0636\u0631",
      "color.gw": "\u0623\u062E\u0636\u0631 \u0648\u0623\u0628\u064A\u0636",
      "color.wb": "\u0623\u0628\u064A\u0636 \u0648\u0623\u0633\u0648\u062F",
      "color.ur": "\u0623\u0632\u0631\u0642 \u0648\u0623\u062D\u0645\u0631",
      "color.bg": "\u0623\u0633\u0648\u062F \u0648\u0623\u062E\u0636\u0631",
      "color.rw": "\u0623\u062D\u0645\u0631 \u0648\u0623\u0628\u064A\u0636",
      "color.gu": "\u0623\u062E\u0636\u0631 \u0648\u0623\u0632\u0631\u0642",
      "color.wub": "\u0623\u0628\u064A\u0636 \u0648\u0623\u0632\u0631\u0642 \u0648\u0623\u0633\u0648\u062F",
      "color.ubr": "\u0623\u0632\u0631\u0642 \u0648\u0623\u0633\u0648\u062F \u0648\u0623\u062D\u0645\u0631",
      "color.brg": "\u0623\u0633\u0648\u062F \u0648\u0623\u062D\u0645\u0631 \u0648\u0623\u062E\u0636\u0631",
      "color.rgw": "\u0623\u062D\u0645\u0631 \u0648\u0623\u062E\u0636\u0631 \u0648\u0623\u0628\u064A\u0636",
      "color.gwu": "\u0623\u062E\u0636\u0631 \u0648\u0623\u0628\u064A\u0636 \u0648\u0623\u0632\u0631\u0642",
      "color.wbg": "\u0623\u0628\u064A\u0636 \u0648\u0623\u0633\u0648\u062F \u0648\u0623\u062E\u0636\u0631",
      "color.urw": "\u0623\u0632\u0631\u0642 \u0648\u0623\u062D\u0645\u0631 \u0648\u0623\u0628\u064A\u0636",
      "color.bgu": "\u0623\u0633\u0648\u062F \u0648\u0623\u062E\u0636\u0631 \u0648\u0623\u0632\u0631\u0642",
      "color.rwb": "\u0623\u062D\u0645\u0631 \u0648\u0623\u0628\u064A\u0636 \u0648\u0623\u0633\u0648\u062F",
      "color.gur": "\u0623\u062E\u0636\u0631 \u0648\u0623\u0632\u0631\u0642 \u0648\u0623\u062D\u0645\u0631",
      "color.ubrg": "\u063A\u064A\u0631 \u0623\u0628\u064A\u0636",
      "color.brgw": "\u063A\u064A\u0631 \u0623\u0632\u0631\u0642",
      "color.rgwu": "\u063A\u064A\u0631 \u0623\u0633\u0648\u062F",
      "color.gwub": "\u063A\u064A\u0631 \u0623\u062D\u0645\u0631",
      "color.wubr": "\u063A\u064A\u0631 \u0623\u062E\u0636\u0631",
      "color.wubrg": "\u062E\u0645\u0627\u0633\u064A \u0627\u0644\u0623\u0644\u0648\u0627\u0646",
      "color.gold": "\u0630\u0647\u0628\u064A",
      "color.pink": "\u0648\u0631\u062F\u064A",
      "compact-mode": "\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0645\u0636\u063A\u0648\u0637",
      "compact-mode.desc": "\u062A\u0648\u062C\u064A\u0647 \u062C\u0645\u064A\u0639 \u0627\u0644\u0628\u0637\u0627\u0642\u0627\u062A \u0628\u0627\u0644\u0627\u062A\u062C\u0627\u0647 \u0646\u0641\u0633\u0647\u060C \u062D\u062A\u0649 \u0644\u0648 \u0643\u0627\u0646 \u0627\u0644\u0646\u0635 \u062C\u0627\u0646\u0628\u064A\u064B\u0627",
      "condition": "\u0627\u0644\u062D\u0627\u0644\u0629",
      "cond.nm": "\u0634\u0628\u0647 \u062C\u062F\u064A\u062F\u0629",
      "cond.sl": "\u0645\u0633\u062A\u0639\u0645\u0644\u0629 \u0642\u0644\u064A\u0644\u0627\u064B",
      "cond.mp": "\u0645\u0633\u062A\u0639\u0645\u0644\u0629 \u0628\u0634\u0643\u0644 \u0645\u062A\u0648\u0633\u0637",
      "cond.hp": "\u0645\u0633\u062A\u0639\u0645\u0644\u0629 \u0628\u0643\u062B\u0631\u0629",
      "delete": "\u062D\u0630\u0641",
      "error.card.unavailable": "\u0647\u0630\u0647 \u0627\u0644\u0628\u0637\u0627\u0642\u0629 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u0641\u064A {game}",
      "error.card.banned": "\u0647\u0630\u0647 \u0627\u0644\u0628\u0637\u0627\u0642\u0629 \u0645\u062D\u0638\u0648\u0631\u0629 \u0641\u064A {format}",
      "error.card.not-legal": "\u0647\u0630\u0647 \u0627\u0644\u0628\u0637\u0627\u0642\u0629 \u063A\u064A\u0631 \u0645\u0633\u0645\u0648\u062D \u0628\u0647\u0627 \u0641\u064A {format}",
      "error.deck.too-few-cards": "\u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u0642\u0644 \u0639\u062F\u062F \u0627\u0644\u0628\u0637\u0627\u0642\u0627\u062A \u0641\u064A \u0631\u0632\u0645\u062A\u0643 \u0639\u0646 {min} \u0641\u064A {format}",
      "error.deck.too-many-cards": "\u0644\u0627 \u064A\u0645\u0643\u0646 \u0623\u0646 \u064A\u0632\u064A\u062F \u0639\u062F\u062F \u0627\u0644\u0628\u0637\u0627\u0642\u0627\u062A \u0641\u064A \u0631\u0632\u0645\u062A\u0643 \u0639\u0646 {max} \u0641\u064A {format}",
      "error.zone.too-few-cards": "\u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u0642\u0644 \u0639\u062F\u062F \u0627\u0644\u0628\u0637\u0627\u0642\u0627\u062A \u0641\u064A {zone} \u0639\u0646 {min}",
      "error.zone.too-many-cards": "\u0644\u0627 \u064A\u0645\u0643\u0646 \u0623\u0646 \u064A\u0632\u064A\u062F \u0639\u062F\u062F \u0627\u0644\u0628\u0637\u0627\u0642\u0627\u062A \u0641\u064A {zone} \u0639\u0646 {max}",
      "export": "\u062A\u0635\u062F\u064A\u0631",
      "finish": "\u0627\u0644\u0637\u0644\u0627\u0621",
      "fin.nf": "\u063A\u064A\u0631 \u0644\u0627\u0645\u0639",
      "fin.f": "\u0644\u0627\u0645\u0639",
      "fin.et": "\u0645\u062D\u0641\u0648\u0631",
      "format": "\u0627\u0644\u0635\u064A\u063A\u0629",
      "format.standard": "\u0633\u062A\u0627\u0646\u062F\u0631\u062F",
      "format.future": "\u0633\u062A\u0627\u0646\u062F\u0631\u062F \u0627\u0644\u0645\u0633\u062A\u0642\u0628\u0644\u064A",
      "format.historic": "\u062A\u0627\u0631\u064A\u062E\u064A",
      "format.timeless": "\u062E\u0627\u0644\u062F",
      "format.gladiator": "\u0645\u0635\u0627\u0631\u0639",
      "format.pioneer": "\u0628\u0627\u064A\u0648\u0646\u064A\u0631",
      "format.modern": "\u0645\u0648\u062F\u0631\u0646",
      "format.legacy": "\u0644\u064A\u062C\u0633\u064A",
      "format.pauper": "\u0628\u0648\u0628\u0631",
      "format.vintage": "\u0641\u064A\u0646\u062A\u062C",
      "format.penny": "\u0628\u064A\u0646\u064A \u062F\u0631\u064A\u062F\u0641\u0648\u0644",
      "format.commander": "\u0643\u0648\u0645\u0627\u0646\u062F\u0631 (EDH)",
      "format.oathbreaker": "\u0623\u0648\u062B\u0628\u0631\u064A\u0643\u0631",
      "format.standard_brawl": "\u0628\u0631\u0627\u0648\u0644 \u0633\u062A\u0627\u0646\u062F\u0631\u062F",
      "format.brawl": "\u0628\u0631\u0627\u0648\u0644",
      "format.competitive_brawl": "\u0628\u0631\u0627\u0648\u0644 \u062A\u0646\u0627\u0641\u0633\u064A",
      "format.alchemy": "\u0627\u0644\u062E\u064A\u0645\u064A\u0627\u0621",
      "format.pauper_commander": "\u0628\u0648\u0628\u0631 \u0643\u0648\u0645\u0627\u0646\u062F\u0631",
      "format.duel": "\u062F\u064A\u0648\u0644 \u0643\u0648\u0645\u0627\u0646\u062F\u0631",
      "format.oldschool": "\u0623\u0648\u0644\u062F \u0633\u0643\u0648\u0644 93/94",
      "format.premodern": "\u0645\u0627 \u0642\u0628\u0644 \u0627\u0644\u0645\u0648\u062F\u0631\u0646",
      "format.predh": "\u0645\u0627 \u0642\u0628\u0644 EDH",
      "format.tlr": "\u062A\u0627\u064A\u0646\u064A \u0644\u064A\u062F\u0631\u0632: \u0631\u064A\u0628\u0648\u0631\u0646",
      "format.kitchen_table": "\u0637\u0627\u0648\u0644\u0629 \u0627\u0644\u0645\u0637\u0628\u062E",
      "format.kitchen_commander": "\u0643\u0648\u0645\u0627\u0646\u062F\u0631 \u0627\u0644\u0645\u0637\u0628\u062E",
      "game": "\u0627\u0644\u0644\u0639\u0628\u0629",
      "game.paper": "\u0648\u0631\u0642\u064A",
      "game.mtgo": "\u0645\u0627\u062C\u064A\u0643 \u0623\u0648\u0646\u0644\u0627\u064A\u0646",
      "game.arena": "\u0623\u0631\u064A\u0646\u0627",
      "group-by": "\u062A\u062C\u0645\u064A\u0639 \u062D\u0633\u0628",
      "import": "\u0627\u0633\u062A\u064A\u0631\u0627\u062F",
      "keyword": "\u0643\u0644\u0645\u0629 \u0645\u0641\u062A\u0627\u062D\u064A\u0629",
      "keyword.none": "\u0628\u0644\u0627 \u0643\u0644\u0645\u0627\u062A \u0645\u0641\u062A\u0627\u062D\u064A\u0629",
      "language": "\u0627\u0644\u0644\u063A\u0629",
      "lang.en": "\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",
      "lang.es": "\u0627\u0644\u0625\u0633\u0628\u0627\u0646\u064A\u0629",
      "lang.fr": "\u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629",
      "lang.de": "\u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A\u0629",
      "lang.it": "\u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A\u0629",
      "lang.pt": "\u0627\u0644\u0628\u0631\u062A\u063A\u0627\u0644\u064A\u0629",
      "lang.ko": "\u0627\u0644\u0643\u0648\u0631\u064A\u0629",
      "lang.ja": "\u0627\u0644\u064A\u0627\u0628\u0627\u0646\u064A\u0629",
      "lang.ru": "\u0627\u0644\u0631\u0648\u0633\u064A\u0629",
      "lang.zhs": "\u0627\u0644\u0635\u064A\u0646\u064A\u0629 \u0627\u0644\u0645\u0628\u0633\u0637\u0629",
      "lang.zht": "\u0627\u0644\u0635\u064A\u0646\u064A\u0629 \u0627\u0644\u062A\u0642\u0644\u064A\u062F\u064A\u0629",
      "lang.he": "\u0627\u0644\u0639\u0628\u0631\u064A\u0629",
      "lang.la": "\u0627\u0644\u0644\u0627\u062A\u064A\u0646\u064A\u0629",
      "lang.grc": "\u0627\u0644\u064A\u0648\u0646\u0627\u0646\u064A\u0629 \u0627\u0644\u0642\u062F\u064A\u0645\u0629",
      "lang.ar": "\u0627\u0644\u0639\u0631\u0628\u064A\u0629",
      "lang.sa": "\u0627\u0644\u0633\u0646\u0633\u0643\u0631\u064A\u062A\u064A\u0629",
      "lang.ph": "\u0627\u0644\u0641\u064A\u0631\u0643\u0633\u064A\u0629",
      "lang.qya": "\u0627\u0644\u0643\u0648\u064A\u0646\u064A\u0627",
      "lang.dw": "\u0644\u063A\u0629 \u0627\u0644\u0623\u0642\u0632\u0627\u0645",
      "lang.tlh": "\u0627\u0644\u0643\u0644\u064A\u0646\u063A\u0648\u0646\u064A\u0629",
      "mana-value": "\u0642\u064A\u0645\u0629 \u0627\u0644\u0645\u0627\u0646\u0627",
      "mana-value.none": "\u0628\u0644\u0627 \u062A\u0643\u0644\u0641\u0629 \u0645\u0627\u0646\u0627",
      "mtg.land": "\u0623\u0631\u0636",
      "mtg.ravnica-guild": "\u0646\u0642\u0627\u0628\u0629 \u0631\u0627\u0641\u0646\u064A\u0643\u0627",
      "mtg.azorius": "\u0623\u0632\u0648\u0631\u064A\u0648\u0633",
      "mtg.dimir": "\u062F\u064A\u0645\u064A\u0631",
      "mtg.rakdos": "\u0631\u0627\u0643\u062F\u0648\u0633",
      "mtg.gruul": "\u063A\u0631\u0648\u0644",
      "mtg.selesnya": "\u0633\u064A\u0644\u064A\u0633\u0646\u064A\u0627",
      "mtg.orzhov": "\u0623\u0648\u0631\u0632\u0648\u0641",
      "mtg.izzet": "\u0625\u064A\u0632\u064A\u062A",
      "mtg.golgari": "\u063A\u0648\u0644\u063A\u0627\u0631\u064A",
      "mtg.boros": "\u0628\u0648\u0631\u0648\u0633",
      "mtg.simic": "\u0633\u064A\u0645\u064A\u0643",
      "mtg.strixhaven-college": "\u0643\u0644\u064A\u0629 \u0633\u062A\u0631\u064A\u0643\u0633\u0647\u064A\u0641\u0646",
      "mtg.silverquill": "\u0633\u064A\u0644\u0641\u0631\u0643\u0648\u064A\u0644",
      "mtg.prismari": "\u0628\u0631\u064A\u0632\u0645\u0627\u0631\u064A",
      "mtg.witherbloom": "\u0648\u064A\u0630\u0631\u0628\u0644\u0648\u0645",
      "mtg.lorehold": "\u0644\u0648\u0631\u0647\u0648\u0644\u062F",
      "mtg.quandrix": "\u0643\u0648\u0627\u0646\u062F\u0631\u064A\u0643\u0633",
      "mtg.hexhaven-college": "\u0643\u0644\u064A\u0629 \u0647\u064A\u0643\u0633\u0647\u064A\u0641\u0646",
      "mtg.fatehold": "\u0641\u064A\u062A\u0647\u0648\u0644\u062F",
      "mtg.theorix": "\u062B\u064A\u0648\u0631\u064A\u0643\u0633",
      "mtg.stingerquill": "\u0633\u062A\u064A\u0646\u063A\u0631\u0643\u0648\u064A\u0644",
      "mtg.konstrari": "\u0643\u0648\u0646\u0633\u062A\u0631\u0627\u0631\u064A",
      "mtg.vigorbloom": "\u0641\u064A\u063A\u0648\u0631\u0628\u0644\u0648\u0645",
      "mtg.alara-shard": "\u0634\u0638\u064A\u0629 \u0623\u0644\u0627\u0631\u0627",
      "mtg.esper": "\u0625\u0633\u0628\u0631",
      "mtg.grixis": "\u063A\u0631\u064A\u0643\u0633\u064A\u0633",
      "mtg.jund": "\u062C\u0648\u0646\u062F",
      "mtg.naya": "\u0646\u0627\u064A\u0627",
      "mtg.bant": "\u0628\u0627\u0646\u062A",
      "mtg.new-capenna-family": "\u0639\u0627\u0626\u0644\u0629 \u0646\u064A\u0648 \u0643\u0627\u0628\u064A\u0646\u0627",
      "mtg.obscura": "\u0623\u0648\u0628\u0633\u0643\u0648\u0631\u0627",
      "mtg.maestros": "\u0645\u0627\u064A\u0633\u062A\u0631\u0648\u0633",
      "mtg.riveteers": "\u0631\u064A\u0641\u064A\u062A\u064A\u0631\u0632",
      "mtg.cabaretti": "\u0643\u0627\u0628\u0627\u0631\u064A\u062A\u064A",
      "mtg.brokers": "\u0628\u0631\u0648\u0643\u0631\u0632",
      "mtg.tarkir-clan": "\u0639\u0634\u064A\u0631\u0629 \u062A\u0627\u0631\u0643\u064A\u0631",
      "mtg.abzan": "\u0623\u0628\u0632\u0627\u0646",
      "mtg.jeskai": "\u062C\u064A\u0633\u0643\u0627\u064A",
      "mtg.sultai": "\u0633\u0648\u0644\u062A\u0627\u064A",
      "mtg.mardu": "\u0645\u0627\u0631\u062F\u0648",
      "mtg.temur": "\u062A\u064A\u0645\u0648\u0631",
      "mtg.ikoria-triome": "\u062B\u0644\u0627\u062B\u064A\u0629 \u0625\u064A\u0643\u0648\u0631\u064A\u0627",
      "mtg.indatha": "\u0625\u0646\u062F\u0627\u062B\u0627",
      "mtg.raugrin": "\u0631\u0627\u0648\u063A\u0631\u064A\u0646",
      "mtg.zagoth": "\u0632\u0627\u063A\u0648\u062B",
      "mtg.savai": "\u0633\u0627\u0641\u0627\u064A",
      "mtg.ketria": "\u0643\u064A\u062A\u0631\u064A\u0627",
      "mtg.apocalypse-wedge": "\u0625\u0633\u0641\u064A\u0646 \u0623\u0628\u0648\u0643\u0627\u0644\u064A\u0628\u0633",
      "mtg.necra": "\u0646\u064A\u0643\u0631\u0627",
      "mtg.raka": "\u0631\u0627\u0643\u0627",
      "mtg.ana": "\u0622\u0646\u0627",
      "mtg.dega": "\u062F\u064A\u063A\u0627",
      "mtg.ceta": "\u0633\u064A\u062A\u0627",
      "mtg.artifice": "\u0627\u0644\u0635\u0646\u0639\u0629",
      "mtg.aggression": "\u0627\u0644\u0639\u062F\u0648\u0627\u0646\u064A\u0629",
      "mtg.chaos": "\u0627\u0644\u0641\u0648\u0636\u0649",
      "mtg.altruism": "\u0627\u0644\u0625\u064A\u062B\u0627\u0631",
      "mtg.growth": "\u0627\u0644\u0646\u0645\u0648",
      "mtg.nephilim": "\u0627\u0644\u0646\u0641\u064A\u0644\u064A\u0645",
      "mtg.yore-tiller": "\u064A\u0648\u0631-\u062A\u064A\u0644\u0631",
      "mtg.glint-eye": "\u063A\u0644\u064A\u0646\u062A-\u0622\u064A",
      "mtg.dune-brood": "\u062F\u064A\u0648\u0646-\u0628\u0631\u0648\u062F",
      "mtg.ink-treader": "\u0625\u0646\u0643-\u062A\u0631\u064A\u062F\u0631",
      "mtg.witch-maw": "\u0648\u064A\u062A\u0634-\u0645\u0627\u0648",
      "new-deck": "\u0631\u0632\u0645\u0629 \u062C\u062F\u064A\u062F\u0629",
      "name": "\u0627\u0644\u0627\u0633\u0645",
      "name-overlays": "\u0627\u0644\u0623\u0633\u0645\u0627\u0621 \u0641\u0648\u0642 \u0627\u0644\u0628\u0637\u0627\u0642\u0627\u062A",
      "name-overlays.desc": "\u0625\u0638\u0647\u0627\u0631 \u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0628\u0637\u0627\u0642\u0627\u062A \u062D\u064A\u062B \u0644\u0627 \u064A\u0643\u0648\u0646 \u0627\u0644\u0627\u0633\u0645 \u0638\u0627\u0647\u0631\u064B\u0627",
      "none": "\u0644\u0627 \u0634\u064A\u0621",
      "number": "\u0627\u0644\u0631\u0642\u0645",
      "order-by": "\u062A\u0631\u062A\u064A\u0628 \u062D\u0633\u0628",
      "price": "\u0627\u0644\u0633\u0639\u0631",
      "price.usd": "\u0627\u0644\u0633\u0639\u0631 - USD",
      "price.eur": "\u0627\u0644\u0633\u0639\u0631 - EUR",
      "price.tix": "\u0627\u0644\u0633\u0639\u0631 - TIX",
      "print": "\u0627\u0644\u0637\u0628\u0639\u0629",
      "print.find": "\u0627\u0644\u0628\u062D\u062B \u0639\u0646 \u0627\u0644\u0637\u0628\u0639\u0627\u062A",
      "print.clear": "\u0625\u0639\u0627\u062F\u0629 \u062A\u0639\u064A\u064A\u0646 \u0627\u0644\u0637\u0628\u0639\u0629",
      "quantity": "\u0627\u0644\u0643\u0645\u064A\u0629",
      "quantity.increment": "\u0632\u064A\u0627\u062F\u0629 \u0627\u0644\u0643\u0645\u064A\u0629",
      "quantity.decrement": "\u062A\u0642\u0644\u064A\u0644 \u0627\u0644\u0643\u0645\u064A\u0629",
      "rank": "\u0627\u0644\u062A\u0635\u0646\u064A\u0641",
      "rank.edhrec": "\u0627\u0644\u062A\u0635\u0646\u064A\u0641 - EDHREC",
      "rank.penny": "\u0627\u0644\u062A\u0635\u0646\u064A\u0641 - \u0628\u064A\u0646\u064A \u062F\u0631\u064A\u062F\u0641\u0648\u0644",
      "rarity": "\u0627\u0644\u0646\u062F\u0631\u0629",
      "rarity.common": "\u0634\u0627\u0626\u0639\u0629",
      "rarity.uncommon": "\u063A\u064A\u0631 \u0634\u0627\u0626\u0639\u0629",
      "rarity.rare": "\u0646\u0627\u062F\u0631\u0629",
      "rarity.mythic": "\u0646\u0627\u062F\u0631\u0629 \u0623\u0633\u0637\u0648\u0631\u064A\u0629",
      "rarity.special": "\u062E\u0627\u0635\u0629",
      "rarity.bonus": "\u0625\u0636\u0627\u0641\u064A\u0629",
      "search": "\u0628\u062D\u062B",
      "search.reset": "\u0625\u0639\u0627\u062F\u0629 \u062A\u0639\u064A\u064A\u0646 \u0627\u0644\u0628\u062D\u062B",
      "search.clear": "\u0645\u0633\u062D \u0627\u0644\u0628\u062D\u062B",
      "set": "\u0627\u0644\u0625\u0635\u062F\u0627\u0631",
      "show-quantity": "\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0643\u0645\u064A\u0627\u062A",
      "show-quantity.desc": "\u062F\u0645\u062C \u0627\u0644\u0646\u0633\u062E \u0627\u0644\u0645\u062A\u0639\u062F\u062F\u0629 \u0641\u064A \u0628\u0637\u0627\u0642\u0629 \u0648\u0627\u062D\u062F\u0629 \u0648\u0625\u0638\u0647\u0627\u0631 \u0639\u062F\u062F\u0647\u0627",
      "tag": "\u0648\u0633\u0645",
      "tag.none": "\u0628\u0644\u0627 \u0648\u0633\u0645",
      "tag.add": "\u0625\u0636\u0627\u0641\u0629 \u0648\u0633\u0645",
      "tags": "\u0627\u0644\u0648\u0633\u0648\u0645",
      "type": "\u0627\u0644\u0646\u0648\u0639",
      "type.all-creature": "\u062C\u0645\u064A\u0639 \u0623\u0646\u0648\u0627\u0639 \u0627\u0644\u0645\u062E\u0644\u0648\u0642\u0627\u062A",
      "type.all-land": "\u062C\u0645\u064A\u0639 \u0623\u0646\u0648\u0627\u0639 \u0627\u0644\u0623\u0631\u0627\u0636\u064A",
      "type.primary": "\u0627\u0644\u0646\u0648\u0639 \u0627\u0644\u0623\u0633\u0627\u0633\u064A",
      "type.sub": "\u0627\u0644\u0646\u0648\u0639 \u0627\u0644\u0641\u0631\u0639\u064A",
      "unknown": "\u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0641",
      "unspecified": "\u063A\u064A\u0631 \u0645\u062D\u062F\u062F",
      "zone": "\u0627\u0644\u0645\u0646\u0637\u0642\u0629",
      "zone.vanguard": "\u0627\u0644\u0637\u0644\u064A\u0639\u0629",
      "zone.conspiracy": "\u0627\u0644\u0645\u0624\u0627\u0645\u0631\u0629",
      "zone.hero": "\u0627\u0644\u0628\u0637\u0644",
      "zone.cmdr": "\u0627\u0644\u0642\u0627\u0626\u062F",
      "zone.oathbreaker": "\u0646\u0627\u0643\u062B \u0627\u0644\u0642\u0633\u0645",
      "zone.cmpn": "\u0627\u0644\u0631\u0641\u064A\u0642",
      "zone.main": "\u0627\u0644\u0631\u0632\u0645\u0629",
      "zone.sb": "\u0627\u0644\u0631\u0632\u0645\u0629 \u0627\u0644\u062C\u0627\u0646\u0628\u064A\u0629",
      "zone.stickers": "\u0631\u0632\u0645\u0629 \u0627\u0644\u0645\u0644\u0635\u0642\u0627\u062A",
      "zone.attractions": "\u0631\u0632\u0645\u0629 \u0627\u0644\u0645\u0639\u0627\u0644\u0645",
      "zone.contraptions": "\u0631\u0632\u0645\u0629 \u0627\u0644\u0622\u0644\u0627\u062A",
      "zone.planar": "\u0631\u0632\u0645\u0629 \u0627\u0644\u0639\u0648\u0627\u0644\u0645",
      "zone.schemes": "\u0631\u0632\u0645\u0629 \u0627\u0644\u0645\u0643\u0627\u0626\u062F",
      "zone.tokens": "\u0627\u0644\u0631\u0645\u0648\u0632",
      "zone.mb": "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0627\u062D\u062A\u0645\u0627\u0644\u0627\u062A",
      "zone.ab": "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0634\u0631\u0627\u0621"
    };
  }
});

// localisation/sanskrit.ts
var sa;
var init_sanskrit = __esm({
  "localisation/sanskrit.ts"() {
    sa = {
      "artist": "\u091A\u093F\u0924\u094D\u0930\u0915\u093E\u0930\u0903",
      "artist.none": "\u091A\u093F\u0924\u094D\u0930\u0930\u0939\u093F\u0924\u092E\u094D",
      "by-zone": "\u0915\u094D\u0937\u0947\u0924\u094D\u0930\u093E\u0928\u0941\u0938\u093E\u0930\u092E\u094D",
      "card-name": "\u092A\u0924\u094D\u0930\u0928\u093E\u092E",
      "collector-number": "\u0938\u0919\u094D\u0917\u094D\u0930\u0939\u0938\u0919\u094D\u0916\u094D\u092F\u093E",
      "color": "\u0935\u0930\u094D\u0923\u0903",
      "color-identity": "\u0935\u0930\u094D\u0923\u092A\u0930\u093F\u091A\u092F\u0903",
      "color.c": "\u0935\u0930\u094D\u0923\u0939\u0940\u0928\u0903",
      "color.w": "\u0936\u094D\u0935\u0947\u0924\u0903",
      "color.u": "\u0928\u0940\u0932\u0903",
      "color.b": "\u0915\u0943\u0937\u094D\u0923\u0903",
      "color.r": "\u0930\u0915\u094D\u0924\u0903",
      "color.g": "\u0939\u0930\u093F\u0924\u0903",
      "color.wu": "\u0936\u094D\u0935\u0947\u0924\u0928\u0940\u0932\u094C",
      "color.ub": "\u0928\u0940\u0932\u0915\u0943\u0937\u094D\u0923\u094C",
      "color.br": "\u0915\u0943\u0937\u094D\u0923\u0930\u0915\u094D\u0924\u094C",
      "color.rg": "\u0930\u0915\u094D\u0924\u0939\u0930\u093F\u0924\u094C",
      "color.gw": "\u0939\u0930\u093F\u0924\u0936\u094D\u0935\u0947\u0924\u094C",
      "color.wb": "\u0936\u094D\u0935\u0947\u0924\u0915\u0943\u0937\u094D\u0923\u094C",
      "color.ur": "\u0928\u0940\u0932\u0930\u0915\u094D\u0924\u094C",
      "color.bg": "\u0915\u0943\u0937\u094D\u0923\u0939\u0930\u093F\u0924\u094C",
      "color.rw": "\u0930\u0915\u094D\u0924\u0936\u094D\u0935\u0947\u0924\u094C",
      "color.gu": "\u0939\u0930\u093F\u0924\u0928\u0940\u0932\u094C",
      "color.wub": "\u0936\u094D\u0935\u0947\u0924\u0928\u0940\u0932\u0915\u0943\u0937\u094D\u0923\u093E\u0903",
      "color.ubr": "\u0928\u0940\u0932\u0915\u0943\u0937\u094D\u0923\u0930\u0915\u094D\u0924\u093E\u0903",
      "color.brg": "\u0915\u0943\u0937\u094D\u0923\u0930\u0915\u094D\u0924\u0939\u0930\u093F\u0924\u093E\u0903",
      "color.rgw": "\u0930\u0915\u094D\u0924\u0939\u0930\u093F\u0924\u0936\u094D\u0935\u0947\u0924\u093E\u0903",
      "color.gwu": "\u0939\u0930\u093F\u0924\u0936\u094D\u0935\u0947\u0924\u0928\u0940\u0932\u093E\u0903",
      "color.wbg": "\u0936\u094D\u0935\u0947\u0924\u0915\u0943\u0937\u094D\u0923\u0939\u0930\u093F\u0924\u093E\u0903",
      "color.urw": "\u0928\u0940\u0932\u0930\u0915\u094D\u0924\u0936\u094D\u0935\u0947\u0924\u093E\u0903",
      "color.bgu": "\u0915\u0943\u0937\u094D\u0923\u0939\u0930\u093F\u0924\u0928\u0940\u0932\u093E\u0903",
      "color.rwb": "\u0930\u0915\u094D\u0924\u0936\u094D\u0935\u0947\u0924\u0915\u0943\u0937\u094D\u0923\u093E\u0903",
      "color.gur": "\u0939\u0930\u093F\u0924\u0928\u0940\u0932\u0930\u0915\u094D\u0924\u093E\u0903",
      "color.ubrg": "\u0905\u0936\u094D\u0935\u0947\u0924\u0903",
      "color.brgw": "\u0905\u0928\u0940\u0932\u0903",
      "color.rgwu": "\u0905\u0915\u0943\u0937\u094D\u0923\u0903",
      "color.gwub": "\u0905\u0930\u0915\u094D\u0924\u0903",
      "color.wubr": "\u0905\u0939\u0930\u093F\u0924\u0903",
      "color.wubrg": "\u092A\u091E\u094D\u091A\u0935\u0930\u094D\u0923\u0903",
      "color.gold": "\u0938\u094C\u0935\u0930\u094D\u0923\u0903",
      "color.pink": "\u092A\u093E\u091F\u0932\u0903",
      "compact-mode": "\u0938\u0902\u0915\u094D\u0937\u093F\u092A\u094D\u0924\u0926\u0943\u0936\u094D\u092F\u092E\u094D",
      "compact-mode.desc": "\u0938\u0930\u094D\u0935\u093E\u0923\u093F \u092A\u0924\u094D\u0930\u093E\u0923\u093F \u0938\u092E\u0926\u093F\u0936\u093F \u0938\u094D\u0925\u093E\u092A\u092F, \u092F\u0926\u094D\u092F\u092A\u093F \u0932\u0947\u0916\u0903 \u0924\u093F\u0930\u094D\u092F\u0915\u094D \u092D\u0935\u0924\u093F",
      "condition": "\u0905\u0935\u0938\u094D\u0925\u093E",
      "cond.nm": "\u092A\u094D\u0930\u093E\u092F\u0903 \u0928\u0942\u0924\u0928\u092E\u094D",
      "cond.sl": "\u0908\u0937\u0924\u094D\u092A\u094D\u0930\u092F\u0941\u0915\u094D\u0924\u092E\u094D",
      "cond.mp": "\u092E\u0927\u094D\u092F\u092E\u092A\u094D\u0930\u092F\u0941\u0915\u094D\u0924\u092E\u094D",
      "cond.hp": "\u092C\u0939\u0941\u092A\u094D\u0930\u092F\u0941\u0915\u094D\u0924\u092E\u094D",
      "delete": "\u0932\u094B\u092A\u092F",
      "error.card.unavailable": "\u0907\u0926\u0902 \u092A\u0924\u094D\u0930\u0902 {game} \u092E\u0927\u094D\u092F\u0947 \u0928 \u0932\u092D\u094D\u092F\u0924\u0947",
      "error.card.banned": "\u0907\u0926\u0902 \u092A\u0924\u094D\u0930\u0902 {format} \u092E\u0927\u094D\u092F\u0947 \u0928\u093F\u0937\u093F\u0926\u094D\u0927\u092E\u094D",
      "error.card.not-legal": "\u0907\u0926\u0902 \u092A\u0924\u094D\u0930\u0902 {format} \u092E\u0927\u094D\u092F\u0947 \u0928 \u0935\u093F\u0939\u093F\u0924\u092E\u094D",
      "error.deck.too-few-cards": "{format} \u092E\u0927\u094D\u092F\u0947 \u092D\u0935\u0924\u0903 \u092A\u0924\u094D\u0930\u0938\u092E\u0942\u0939\u0947 \u0928\u094D\u092F\u0942\u0928\u093E\u0924\u093F\u0928\u094D\u092F\u0942\u0928\u0902 {min} \u092A\u0924\u094D\u0930\u093E\u0923\u093F \u092D\u0935\u0947\u092F\u0941\u0903",
      "error.deck.too-many-cards": "{format} \u092E\u0927\u094D\u092F\u0947 \u092D\u0935\u0924\u0903 \u092A\u0924\u094D\u0930\u0938\u092E\u0942\u0939\u0947 {max} \u092A\u0924\u094D\u0930\u0947\u092D\u094D\u092F\u0903 \u0905\u0927\u093F\u0915\u093E\u0928\u093F \u0928 \u092D\u0935\u0947\u092F\u0941\u0903",
      "error.zone.too-few-cards": "{zone} \u092E\u0927\u094D\u092F\u0947 \u0928\u094D\u092F\u0942\u0928\u093E\u0924\u093F\u0928\u094D\u092F\u0942\u0928\u0902 {min} \u092A\u0924\u094D\u0930\u093E\u0923\u093F \u092D\u0935\u0947\u092F\u0941\u0903",
      "error.zone.too-many-cards": "{zone} \u092E\u0927\u094D\u092F\u0947 {max} \u092A\u0924\u094D\u0930\u0947\u092D\u094D\u092F\u0903 \u0905\u0927\u093F\u0915\u093E\u0928\u093F \u0928 \u092D\u0935\u0947\u092F\u0941\u0903",
      "export": "\u0928\u093F\u0930\u094D\u092F\u093E\u0924\u0903",
      "finish": "\u092A\u0930\u093F\u0937\u094D\u0915\u093E\u0930\u0903",
      "fin.nf": "\u0905\u0926\u0940\u092A\u094D\u0924\u092E\u094D",
      "fin.f": "\u0926\u0940\u092A\u094D\u0924\u092E\u094D",
      "fin.et": "\u0909\u0924\u094D\u0915\u0940\u0930\u094D\u0923\u092E\u094D",
      "format": "\u092A\u094D\u0930\u093E\u0930\u0942\u092A\u092E\u094D",
      "format.standard": "\u092E\u093E\u0928\u0915\u092E\u094D",
      "format.future": "\u092D\u093E\u0935\u093F\u092E\u093E\u0928\u0915\u092E\u094D",
      "format.historic": "\u0910\u0924\u093F\u0939\u093E\u0938\u093F\u0915\u092E\u094D",
      "format.timeless": "\u0915\u093E\u0932\u093E\u0924\u0940\u0924\u092E\u094D",
      "format.gladiator": "\u0917\u094D\u0932\u0948\u0921\u093F\u090F\u091F\u0930",
      "format.pioneer": "\u092A\u093E\u092F\u094B\u0928\u093F\u092F\u0930",
      "format.modern": "\u092E\u0949\u0921\u0930\u094D\u0928",
      "format.legacy": "\u0932\u0947\u0917\u0947\u0938\u0940",
      "format.pauper": "\u092A\u0949\u092A\u0930",
      "format.vintage": "\u0935\u093F\u0928\u094D\u091F\u0947\u091C",
      "format.penny": "\u092A\u0947\u0928\u0940 \u0921\u094D\u0930\u0947\u0921\u092B\u0941\u0932",
      "format.commander": "\u0915\u092E\u093E\u0923\u094D\u0921\u0930 (EDH)",
      "format.oathbreaker": "\u0913\u0925\u092C\u094D\u0930\u0947\u0915\u0930",
      "format.standard_brawl": "\u092E\u093E\u0928\u0915\u0902 \u092C\u094D\u0930\u0949\u0932",
      "format.brawl": "\u092C\u094D\u0930\u0949\u0932",
      "format.competitive_brawl": "\u0938\u094D\u092A\u0930\u094D\u0927\u093E\u0924\u094D\u092E\u0915\u0902 \u092C\u094D\u0930\u0949\u0932",
      "format.alchemy": "\u0930\u0938\u093E\u092F\u0928\u092E\u094D",
      "format.pauper_commander": "\u092A\u0949\u092A\u0930 \u0915\u092E\u093E\u0923\u094D\u0921\u0930",
      "format.duel": "\u0921\u094D\u092F\u0941\u0905\u0932 \u0915\u092E\u093E\u0923\u094D\u0921\u0930",
      "format.oldschool": "\u0913\u0932\u094D\u0921 \u0938\u094D\u0915\u0942\u0932 \u096F\u0969/\u096F\u096A",
      "format.premodern": "\u092A\u094D\u0930\u0940\u092E\u0949\u0921\u0930\u094D\u0928",
      "format.predh": "\u092A\u094D\u0930\u0940\u0921\u0940\u090F\u091A",
      "format.tlr": "\u091F\u093E\u0907\u0928\u0940 \u0932\u0940\u0921\u0930\u094D\u0938: \u0930\u0940\u092C\u0949\u0930\u094D\u0928",
      "format.kitchen_table": "\u092E\u0939\u093E\u0928\u0938\u092A\u0940\u0920\u092E\u094D",
      "format.kitchen_commander": "\u092E\u0939\u093E\u0928\u0938 \u0915\u092E\u093E\u0923\u094D\u0921\u0930",
      "game": "\u0915\u094D\u0930\u0940\u0921\u093E",
      "game.paper": "\u0915\u0930\u094D\u0917\u0926\u092E\u094D",
      "game.mtgo": "\u092E\u0948\u091C\u093F\u0915 \u0911\u0928\u0932\u093E\u0907\u0928",
      "game.arena": "\u090F\u0930\u0940\u0928\u093E",
      "group-by": "\u0905\u0928\u0941\u0938\u093E\u0930\u0902 \u0935\u0930\u094D\u0917\u0940\u0915\u0941\u0930\u0941",
      "import": "\u0906\u092F\u093E\u0924\u0903",
      "keyword": "\u0915\u0940\u0932\u0936\u092C\u094D\u0926\u0903",
      "keyword.none": "\u0915\u0940\u0932\u0936\u092C\u094D\u0926\u0930\u0939\u093F\u0924\u092E\u094D",
      "language": "\u092D\u093E\u0937\u093E",
      "lang.en": "\u0906\u0919\u094D\u0917\u094D\u0932\u092D\u093E\u0937\u093E",
      "lang.es": "\u0938\u094D\u092A\u0947\u0928\u092D\u093E\u0937\u093E",
      "lang.fr": "\u092B\u094D\u0930\u0947\u091E\u094D\u091A\u092D\u093E\u0937\u093E",
      "lang.de": "\u091C\u0930\u094D\u092E\u0928\u092D\u093E\u0937\u093E",
      "lang.it": "\u0907\u091F\u0932\u0940\u092D\u093E\u0937\u093E",
      "lang.pt": "\u092A\u0941\u0930\u094D\u0924\u0917\u093E\u0932\u0940\u092D\u093E\u0937\u093E",
      "lang.ko": "\u0915\u094B\u0930\u093F\u092F\u093E\u092D\u093E\u0937\u093E",
      "lang.ja": "\u091C\u093E\u092A\u093E\u0928\u092D\u093E\u0937\u093E",
      "lang.ru": "\u0930\u0942\u0938\u092D\u093E\u0937\u093E",
      "lang.zhs": "\u0938\u0930\u0932\u0940\u0915\u0943\u0924\u093E \u091A\u0940\u0928\u092D\u093E\u0937\u093E",
      "lang.zht": "\u092A\u093E\u0930\u092E\u094D\u092A\u0930\u093F\u0915\u0940 \u091A\u0940\u0928\u092D\u093E\u0937\u093E",
      "lang.he": "\u0939\u093F\u092C\u094D\u0930\u0942\u092D\u093E\u0937\u093E",
      "lang.la": "\u0932\u093E\u0924\u093F\u0928\u092D\u093E\u0937\u093E",
      "lang.grc": "\u092A\u094D\u0930\u093E\u091A\u0940\u0928\u092F\u0935\u0928\u092D\u093E\u0937\u093E",
      "lang.ar": "\u0905\u0930\u092C\u0940\u092D\u093E\u0937\u093E",
      "lang.sa": "\u0938\u0902\u0938\u094D\u0915\u0943\u0924\u092E\u094D",
      "lang.ph": "\u092B\u093F\u0930\u0947\u0915\u094D\u0938\u093F\u092F\u093E\u092D\u093E\u0937\u093E",
      "lang.qya": "\u0915\u094D\u0935\u0947\u0928\u094D\u092F\u093E\u092D\u093E\u0937\u093E",
      "lang.dw": "\u0935\u093E\u092E\u0928\u092D\u093E\u0937\u093E",
      "lang.tlh": "\u0915\u094D\u0932\u093F\u0919\u094D\u0917\u094B\u0928\u092D\u093E\u0937\u093E",
      "mana-value": "\u092E\u093E\u0928\u093E\u092E\u0942\u0932\u094D\u092F\u092E\u094D",
      "mana-value.none": "\u092E\u093E\u0928\u093E\u0935\u094D\u092F\u092F\u0930\u0939\u093F\u0924\u092E\u094D",
      "mtg.land": "\u092D\u0942\u092E\u093F\u0903",
      "mtg.ravnica-guild": "\u0930\u093E\u0935\u0928\u093F\u0915\u093E\u0938\u0919\u094D\u0918\u0903",
      "mtg.azorius": "\u0905\u091C\u093C\u094B\u0930\u093F\u092F\u0938",
      "mtg.dimir": "\u0921\u093F\u092E\u093F\u0930",
      "mtg.rakdos": "\u0930\u093E\u0915\u094D\u0921\u094B\u0938",
      "mtg.gruul": "\u0917\u094D\u0930\u0942\u0932",
      "mtg.selesnya": "\u0938\u0947\u0932\u0947\u0938\u094D\u0928\u094D\u092F\u093E",
      "mtg.orzhov": "\u0913\u0930\u094D\u091D\u094B\u0935",
      "mtg.izzet": "\u0907\u091C\u093C\u0947\u091F",
      "mtg.golgari": "\u0917\u094B\u0932\u094D\u0917\u093E\u0930\u0940",
      "mtg.boros": "\u092C\u094B\u0930\u094B\u0938",
      "mtg.simic": "\u0938\u093F\u092E\u093F\u0915",
      "mtg.strixhaven-college": "\u0938\u094D\u091F\u094D\u0930\u093F\u0915\u094D\u0938\u0939\u0947\u0935\u0928\u094D-\u0935\u093F\u0926\u094D\u092F\u093E\u0932\u092F\u0903",
      "mtg.silverquill": "\u0938\u093F\u0932\u094D\u0935\u0930\u0915\u094D\u0935\u093F\u0932",
      "mtg.prismari": "\u092A\u094D\u0930\u093F\u0938\u094D\u092E\u093E\u0930\u093F",
      "mtg.witherbloom": "\u0935\u093F\u0926\u0930\u092C\u094D\u0932\u0942\u092E",
      "mtg.lorehold": "\u0932\u094B\u0930\u0939\u094B\u0932\u094D\u0921",
      "mtg.quandrix": "\u0915\u094D\u0935\u093E\u0928\u094D\u0921\u094D\u0930\u093F\u0915\u094D\u0938",
      "mtg.hexhaven-college": "\u0939\u0947\u0915\u094D\u0938\u0939\u0947\u0935\u0928\u094D-\u0935\u093F\u0926\u094D\u092F\u093E\u0932\u092F\u0903",
      "mtg.fatehold": "\u092B\u0947\u091F\u0939\u094B\u0932\u094D\u0921",
      "mtg.theorix": "\u0925\u093F\u092F\u094B\u0930\u093F\u0915\u094D\u0938",
      "mtg.stingerquill": "\u0938\u094D\u091F\u093F\u0919\u094D\u0917\u0930\u0915\u094D\u0935\u093F\u0932",
      "mtg.konstrari": "\u0915\u0949\u0928\u094D\u0938\u094D\u091F\u094D\u0930\u093E\u0930\u093F",
      "mtg.vigorbloom": "\u0935\u093F\u0917\u0930\u092C\u094D\u0932\u0942\u092E",
      "mtg.alara-shard": "\u0905\u0932\u093E\u0930\u093E\u0916\u0923\u094D\u0921\u0903",
      "mtg.esper": "\u090F\u0938\u094D\u092A\u0930",
      "mtg.grixis": "\u0917\u094D\u0930\u093F\u0915\u094D\u0938\u093F\u0938",
      "mtg.jund": "\u091C\u0923\u094D\u0921",
      "mtg.naya": "\u0928\u093E\u092F\u093E",
      "mtg.bant": "\u092C\u093E\u0928\u094D\u091F",
      "mtg.new-capenna-family": "\u0928\u094D\u092F\u0942-\u0915\u092A\u0947\u0928\u094D\u0928\u093E-\u0915\u0941\u091F\u0941\u092E\u094D\u092C\u092E\u094D",
      "mtg.obscura": "\u0911\u092C\u094D\u0938\u094D\u0915\u094D\u092F\u0941\u0930\u093E",
      "mtg.maestros": "\u092E\u093E\u090F\u0938\u094D\u091F\u094D\u0930\u094B\u0938",
      "mtg.riveteers": "\u0930\u093F\u0935\u0947\u091F\u0940\u092F\u0930\u094D\u0938",
      "mtg.cabaretti": "\u0915\u092C\u093E\u0930\u0947\u0924\u094D\u0924\u0940",
      "mtg.brokers": "\u092C\u094D\u0930\u094B\u0915\u0930\u094D\u0938",
      "mtg.tarkir-clan": "\u0924\u093E\u0930\u094D\u0915\u093F\u0930\u094D-\u0915\u0941\u0932\u092E\u094D",
      "mtg.abzan": "\u0905\u092C\u094D\u091C\u093C\u093E\u0928",
      "mtg.jeskai": "\u091C\u0947\u0938\u094D\u0915\u093E\u0907",
      "mtg.sultai": "\u0938\u0941\u0932\u094D\u0924\u093E\u0907",
      "mtg.mardu": "\u092E\u093E\u0930\u094D\u0921\u0941",
      "mtg.temur": "\u0924\u0947\u092E\u0941\u0930",
      "mtg.ikoria-triome": "\u0907\u0915\u094B\u0930\u093F\u092F\u093E-\u0924\u094D\u0930\u092F\u0940",
      "mtg.indatha": "\u0907\u0928\u094D\u0926\u093E\u0925\u093E",
      "mtg.raugrin": "\u0930\u094C\u0917\u094D\u0930\u093F\u0928\u094D",
      "mtg.zagoth": "\u091C\u093C\u093E\u0917\u094B\u0925\u094D",
      "mtg.savai": "\u0938\u0935\u093E\u0907",
      "mtg.ketria": "\u0915\u0947\u0924\u094D\u0930\u093F\u092F\u093E",
      "mtg.apocalypse-wedge": "\u092A\u094D\u0930\u0932\u092F\u0915\u094B\u0923\u0903",
      "mtg.necra": "\u0928\u0947\u0915\u094D\u0930\u093E",
      "mtg.raka": "\u0930\u093E\u0915\u093E",
      "mtg.ana": "\u0906\u0928\u093E",
      "mtg.dega": "\u0926\u0947\u0917\u093E",
      "mtg.ceta": "\u0938\u0947\u0924\u093E",
      "mtg.artifice": "\u0936\u093F\u0932\u094D\u092A\u092E\u094D",
      "mtg.aggression": "\u0906\u0915\u094D\u0930\u092E\u0923\u092E\u094D",
      "mtg.chaos": "\u0905\u0935\u094D\u092F\u0935\u0938\u094D\u0925\u093E",
      "mtg.altruism": "\u092A\u0930\u094B\u092A\u0915\u093E\u0930\u0903",
      "mtg.growth": "\u0935\u0943\u0926\u094D\u0927\u093F\u0903",
      "mtg.nephilim": "\u0928\u0947\u092B\u093F\u0932\u093F\u092E\u094D",
      "mtg.yore-tiller": "\u092F\u094B\u0930-\u091F\u093F\u0932\u0930",
      "mtg.glint-eye": "\u0917\u094D\u0932\u093F\u0928\u094D\u091F-\u0906\u0907",
      "mtg.dune-brood": "\u0921\u094D\u092F\u0942\u0928-\u092C\u094D\u0930\u0942\u0921",
      "mtg.ink-treader": "\u0907\u0919\u094D\u0915-\u091F\u094D\u0930\u0947\u0921\u0930",
      "mtg.witch-maw": "\u0935\u093F\u091A-\u092E\u0949",
      "new-deck": "\u0928\u0942\u0924\u0928\u0903 \u092A\u0924\u094D\u0930\u0938\u092E\u0942\u0939\u0903",
      "name": "\u0928\u093E\u092E",
      "name-overlays": "\u0909\u092A\u0930\u093F\u0938\u094D\u0925\u0928\u093E\u092E\u093E\u0928\u093F",
      "name-overlays.desc": "\u092F\u0924\u094D\u0930 \u092A\u0924\u094D\u0930\u0928\u093E\u092E \u0928 \u0926\u0943\u0936\u094D\u092F\u0924\u0947 \u0924\u0924\u094D\u0930 \u092A\u0924\u094D\u0930\u0928\u093E\u092E \u0926\u0930\u094D\u0936\u092F",
      "none": "\u0928 \u0915\u093F\u092E\u092A\u093F",
      "number": "\u0938\u0919\u094D\u0916\u094D\u092F\u093E",
      "order-by": "\u0905\u0928\u0941\u0938\u093E\u0930\u0902 \u0915\u094D\u0930\u092E\u092F",
      "price": "\u092E\u0942\u0932\u094D\u092F\u092E\u094D",
      "price.usd": "\u092E\u0942\u0932\u094D\u092F\u092E\u094D - \u092F\u0942\u090F\u0938\u0921\u0940",
      "price.eur": "\u092E\u0942\u0932\u094D\u092F\u092E\u094D - \u092F\u0942\u0930\u094B",
      "price.tix": "\u092E\u0942\u0932\u094D\u092F\u092E\u094D - \u091F\u093F\u0915\u094D\u0938",
      "print": "\u092E\u0941\u0926\u094D\u0930\u0923\u092E\u094D",
      "print.find": "\u092E\u0941\u0926\u094D\u0930\u0923\u093E\u0928\u093F \u0905\u0928\u094D\u0935\u093F\u0937\u094D\u092F",
      "print.clear": "\u092E\u0941\u0926\u094D\u0930\u0923\u0902 \u092A\u0941\u0928\u0903\u0938\u094D\u0925\u093E\u092A\u092F",
      "quantity": "\u092A\u0930\u093F\u092E\u093E\u0923\u092E\u094D",
      "quantity.increment": "\u092A\u0930\u093F\u092E\u093E\u0923\u0902 \u0935\u0930\u094D\u0927\u092F",
      "quantity.decrement": "\u092A\u0930\u093F\u092E\u093E\u0923\u0902 \u0939\u094D\u0930\u093E\u0938\u092F",
      "rank": "\u0938\u094D\u0925\u093E\u0928\u092E\u094D",
      "rank.edhrec": "\u0938\u094D\u0925\u093E\u0928\u092E\u094D - \u0908\u0921\u0940\u090F\u091A\u0930\u0947\u0915",
      "rank.penny": "\u0938\u094D\u0925\u093E\u0928\u092E\u094D - \u092A\u0947\u0928\u0940 \u0921\u094D\u0930\u0947\u0921\u092B\u0941\u0932",
      "rarity": "\u0926\u0941\u0930\u094D\u0932\u092D\u0924\u093E",
      "rarity.common": "\u0938\u093E\u092E\u093E\u0928\u094D\u092F\u092E\u094D",
      "rarity.uncommon": "\u0905\u0938\u093E\u092E\u093E\u0928\u094D\u092F\u092E\u094D",
      "rarity.rare": "\u0926\u0941\u0930\u094D\u0932\u092D\u092E\u094D",
      "rarity.mythic": "\u092A\u094C\u0930\u093E\u0923\u093F\u0915\u0926\u0941\u0930\u094D\u0932\u092D\u092E\u094D",
      "rarity.special": "\u0935\u093F\u0936\u0947\u0937\u092E\u094D",
      "rarity.bonus": "\u0905\u0924\u093F\u0930\u093F\u0915\u094D\u0924\u092E\u094D",
      "search": "\u0905\u0928\u094D\u0935\u0947\u0937\u0923\u092E\u094D",
      "search.reset": "\u0905\u0928\u094D\u0935\u0947\u0937\u0923\u0902 \u092A\u0941\u0928\u0903\u0938\u094D\u0925\u093E\u092A\u092F",
      "search.clear": "\u0905\u0928\u094D\u0935\u0947\u0937\u0923\u0902 \u092E\u093E\u0930\u094D\u091C\u092F",
      "set": "\u0938\u0919\u094D\u0917\u094D\u0930\u0939\u0903",
      "show-quantity": "\u092A\u0930\u093F\u092E\u093E\u0923\u093E\u0928\u093F \u0926\u0930\u094D\u0936\u092F",
      "show-quantity.desc": "\u0905\u0928\u0947\u0915\u093E\u0928\u093F \u092A\u0924\u094D\u0930\u093E\u0923\u093F \u090F\u0915\u0938\u094D\u092E\u093F\u0928\u094D \u0938\u0902\u0917\u0943\u0939\u094D\u092F \u0938\u0919\u094D\u0916\u094D\u092F\u093E\u0902 \u0926\u0930\u094D\u0936\u092F",
      "tag": "\u091A\u093F\u0939\u094D\u0928\u092E\u094D",
      "tag.none": "\u0905\u091A\u093F\u0939\u094D\u0928\u093F\u0924\u092E\u094D",
      "tag.add": "\u091A\u093F\u0939\u094D\u0928\u0902 \u092F\u094B\u091C\u092F",
      "tags": "\u091A\u093F\u0939\u094D\u0928\u093E\u0928\u093F",
      "type": "\u092A\u094D\u0930\u0915\u093E\u0930\u0903",
      "type.all-creature": "\u0938\u0930\u094D\u0935\u0947 \u092A\u094D\u0930\u093E\u0923\u093F\u092A\u094D\u0930\u0915\u093E\u0930\u093E\u0903",
      "type.all-land": "\u0938\u0930\u094D\u0935\u0947 \u092D\u0942\u092E\u093F\u092A\u094D\u0930\u0915\u093E\u0930\u093E\u0903",
      "type.primary": "\u092E\u0941\u0916\u094D\u092F\u092A\u094D\u0930\u0915\u093E\u0930\u0903",
      "type.sub": "\u0909\u092A\u092A\u094D\u0930\u0915\u093E\u0930\u0903",
      "unknown": "\u0905\u091C\u094D\u091E\u093E\u0924\u092E\u094D",
      "unspecified": "\u0905\u0928\u093F\u0930\u094D\u0926\u093F\u0937\u094D\u091F\u092E\u094D",
      "zone": "\u0915\u094D\u0937\u0947\u0924\u094D\u0930\u092E\u094D",
      "zone.vanguard": "\u0905\u0917\u094D\u0930\u0938\u0947\u0928\u093E",
      "zone.conspiracy": "\u0937\u0921\u094D\u092F\u0928\u094D\u0924\u094D\u0930\u092E\u094D",
      "zone.hero": "\u0935\u0940\u0930\u0903",
      "zone.cmdr": "\u0938\u0947\u0928\u093E\u092A\u0924\u093F\u0903",
      "zone.oathbreaker": "\u0936\u092A\u0925\u092D\u091E\u094D\u091C\u0915\u0903",
      "zone.cmpn": "\u0938\u0939\u091A\u0930\u0903",
      "zone.main": "\u092A\u0924\u094D\u0930\u0938\u092E\u0942\u0939\u0903",
      "zone.sb": "\u092A\u093E\u0930\u094D\u0936\u094D\u0935\u0938\u092E\u0942\u0939\u0903",
      "zone.stickers": "\u0938\u094D\u091F\u093F\u0915\u0930\u0938\u092E\u0942\u0939\u0903",
      "zone.attractions": "\u0906\u0915\u0930\u094D\u0937\u0923\u0938\u092E\u0942\u0939\u0903",
      "zone.contraptions": "\u092F\u0928\u094D\u0924\u094D\u0930\u0938\u092E\u0942\u0939\u0903",
      "zone.planar": "\u0932\u094B\u0915\u0938\u092E\u0942\u0939\u0903",
      "zone.schemes": "\u092F\u094B\u091C\u0928\u093E\u0938\u092E\u0942\u0939\u0903",
      "zone.tokens": "\u092A\u094D\u0930\u0924\u0940\u0915\u093E\u0928\u093F",
      "zone.mb": "\u0938\u092E\u094D\u092D\u093E\u0935\u094D\u092F\u0938\u0942\u091A\u0940",
      "zone.ab": "\u0915\u094D\u0930\u0947\u0924\u0935\u094D\u092F\u0938\u0942\u091A\u0940"
    };
  }
});

// localisation/phyrexian.ts
var ph;
var init_phyrexian = __esm({
  "localisation/phyrexian.ts"() {
    ph = {
      "artist": "|artist.",
      "artist.none": "|Fsart.",
      "by-zone": "|by,ZFst.",
      "card-name": "|GvEng,name.",
      "collector-number": "|collector,eLFrZ.",
      "color": "|LopgEht.",
      "color-identity": "|LopgEht,identity.",
      "color.c": "|FsLopgEht.",
      "color.w": "|white.",
      "color.u": "|blue.",
      "color.b": "|iest.",
      "color.r": "|red.",
      "color.g": "|REvv.",
      "color.wu": "|white,bluesF.",
      "color.ub": "|blue,iestsF.",
      "color.br": "|iest,redsF.",
      "color.rg": "|red,REvvsF.",
      "color.gw": "|REvv,whitesF.",
      "color.wb": "|white,iestsF.",
      "color.ur": "|blue,redsF.",
      "color.bg": "|iest,REvvsF.",
      "color.rw": "|red,whitesF.",
      "color.gu": "|REvv,bluesF.",
      "color.wub": "|white,blue,iestsF.",
      "color.ubr": "|blue,iest,redsF.",
      "color.brg": "|iest,red,REvvsF.",
      "color.rgw": "|red,REvv,whitesF.",
      "color.gwu": "|REvv,white,bluesF.",
      "color.wbg": "|white,iest,REvvsF.",
      "color.urw": "|blue,red,whitesF.",
      "color.bgu": "|iest,REvv,bluesF.",
      "color.rwb": "|red,white,iestsF.",
      "color.gur": "|REvv,blue,redsF.",
      "color.ubrg": "|Fswhite.",
      "color.brgw": "|Fsblue.",
      "color.rgwu": "|Fsiest.",
      "color.gwub": "|Fsred.",
      "color.wubr": "|FsREvv.",
      "color.wubrg": "|five,LopgEht.",
      "color.gold": "|gold.",
      "color.pink": "|pink.",
      "compact-mode": "|compact,mode.",
      "compact-mode.desc": "|GvEng,orient,same.",
      "condition": "|condition.",
      "cond.nm": "|near mint.",
      "cond.sl": "|slightly played.",
      "cond.mp": "|medium played.",
      "cond.hp": "|heavily played.",
      "delete": "|CebYD.",
      "error.card.unavailable": "|GvEng,{game},unavailable.",
      "error.card.banned": "|GvEng,{format},banned.",
      "error.card.not-legal": "|GvEng,{format},not,legal.",
      "error.deck.too-few-cards": "|tuhtZFst,{format},{min},GvEng,minimum.",
      "error.deck.too-many-cards": "|tuhtZFst,{format},{max},GvEng,maximum.",
      "error.zone.too-few-cards": "|{zone},{min},GvEng,minimum.",
      "error.zone.too-many-cards": "|{zone},{max},GvEng,maximum.",
      "export": "|export.",
      "finish": "|finish.",
      "fin.nf": "|FsfDhEtl.",
      "fin.f": "|fDhEtl.",
      "fin.et": "|etched.",
      "format": "|format.",
      "format.standard": "|standard.",
      "format.future": "|future standard.",
      "format.historic": "|historic.",
      "format.timeless": "|timeless.",
      "format.gladiator": "|gladiator.",
      "format.pioneer": "|pioneer.",
      "format.modern": "|modern.",
      "format.legacy": "|legacy.",
      "format.pauper": "|pauper.",
      "format.vintage": "|vintage.",
      "format.penny": "|penny dreadful.",
      "format.commander": "|commander edh.",
      "format.oathbreaker": "|oathbreaker.",
      "format.standard_brawl": "|standard brawl.",
      "format.brawl": "|brawl.",
      "format.competitive_brawl": "|competitive brawl.",
      "format.alchemy": "|alchemy.",
      "format.pauper_commander": "|pauper commander.",
      "format.duel": "|duel commander.",
      "format.oldschool": "|old school 93/94.",
      "format.premodern": "|premodern.",
      "format.predh": "|predh.",
      "format.tlr": "|tiny leaders reborn.",
      "format.kitchen_table": "|kitchen table.",
      "format.kitchen_commander": "|kitchen commander.",
      "game": "|game.",
      "game.paper": "|paper.",
      "game.mtgo": "|magic online.",
      "game.arena": "|CebDZFst.",
      "group-by": "|pork.",
      "import": "|import.",
      "keyword": "|keyword.",
      "keyword.none": "|Fskeywords.",
      "language": "|RUDz.",
      "lang.en": "|english.",
      "lang.es": "|spanish.",
      "lang.fr": "|french.",
      "lang.de": "|german.",
      "lang.it": "|italian.",
      "lang.pt": "|portuguese.",
      "lang.ko": "|korean.",
      "lang.ja": "|japanese.",
      "lang.ru": "|russian.",
      "lang.zhs": "|simplified chinese.",
      "lang.zht": "|traditional chinese.",
      "lang.he": "|hebrew.",
      "lang.la": "|latin.",
      "lang.grc": "|ancient greek.",
      "lang.ar": "|arabic.",
      "lang.sa": "|sanskrit.",
      "lang.ph": "|fyrs.",
      "lang.qya": "|quenya.",
      "lang.dw": "|dwarvish.",
      "lang.tlh": "|klingon.",
      "mana-value": "|fcrSenweLFrZ.",
      "mana-value.none": "|FsmeDnSenw.",
      "mtg.land": "|ZFGK.",
      "mtg.ravnica-guild": "|ravnica guild.",
      "mtg.azorius": "|azorius.",
      "mtg.dimir": "|dimir.",
      "mtg.rakdos": "|rakdos.",
      "mtg.gruul": "|gruul.",
      "mtg.selesnya": "|selesnya.",
      "mtg.orzhov": "|orzhov.",
      "mtg.izzet": "|izzet.",
      "mtg.golgari": "|golgari.",
      "mtg.boros": "|boros.",
      "mtg.simic": "|simic.",
      "mtg.strixhaven-college": "|strixhaven college.",
      "mtg.silverquill": "|silverquill.",
      "mtg.prismari": "|prismari.",
      "mtg.witherbloom": "|witherbloom.",
      "mtg.lorehold": "|lorehold.",
      "mtg.quandrix": "|quandrix.",
      "mtg.hexhaven-college": "|hexhaven college.",
      "mtg.fatehold": "|fatehold.",
      "mtg.theorix": "|theorix.",
      "mtg.stingerquill": "|stingerquill.",
      "mtg.konstrari": "|konstrari.",
      "mtg.vigorbloom": "|vigorbloom.",
      "mtg.alara-shard": "|alara shard.",
      "mtg.esper": "|esper.",
      "mtg.grixis": "|grixis.",
      "mtg.jund": "|jund.",
      "mtg.naya": "|naya.",
      "mtg.bant": "|bant.",
      "mtg.new-capenna-family": "|goprept,capenna,hu&n.",
      "mtg.obscura": "|obscura.",
      "mtg.maestros": "|maestros.",
      "mtg.riveteers": "|riveteers.",
      "mtg.cabaretti": "|cabaretti.",
      "mtg.brokers": "|brokers.",
      "mtg.tarkir-clan": "|tarkir clan.",
      "mtg.abzan": "|abzan.",
      "mtg.jeskai": "|jeskai.",
      "mtg.sultai": "|sultai.",
      "mtg.mardu": "|mardu.",
      "mtg.temur": "|temur.",
      "mtg.ikoria-triome": "|ikoria triome.",
      "mtg.indatha": "|indatha.",
      "mtg.raugrin": "|raugrin.",
      "mtg.zagoth": "|zagoth.",
      "mtg.savai": "|savai.",
      "mtg.ketria": "|ketria.",
      "mtg.apocalypse-wedge": "|nETemk,wedge.",
      "mtg.necra": "|necra.",
      "mtg.raka": "|raka.",
      "mtg.ana": "|ana.",
      "mtg.dega": "|dega.",
      "mtg.ceta": "|ceta.",
      "mtg.artifice": "|artifice.",
      "mtg.aggression": "|aggression.",
      "mtg.chaos": "|chaos.",
      "mtg.altruism": "|altruism.",
      "mtg.growth": "|growth.",
      "mtg.nephilim": "|nephilim.",
      "mtg.yore-tiller": "|yore-tiller.",
      "mtg.glint-eye": "|glint-eye.",
      "mtg.dune-brood": "|dune-brood.",
      "mtg.ink-treader": "|ink-treader.",
      "mtg.witch-maw": "|witch-maw.",
      "new-deck": "|tuhtZFst,new.",
      "name": "|name.",
      "name-overlays": "|name,overlays.",
      "name-overlays.desc": "|GvEng,name,hidden,show.",
      "none": "|none.",
      "number": "|eLFrZ.",
      "order-by": "|order by.",
      "price": "|price.",
      "price.usd": "|price,usd.",
      "price.eur": "|price,eur.",
      "price.tix": "|price,tix.",
      "print": "|printing.",
      "print.find": "|printings,find.",
      "print.clear": "|print,reset.",
      "quantity": "|eLFrZ.",
      "quantity.increment": "|eLFrZ,bebYk.",
      "quantity.decrement": "|eLFrZ,decrease.",
      "rank": "|rank.",
      "rank.edhrec": "|rank,edhrec.",
      "rank.penny": "|rank,penny dreadful.",
      "rarity": "|rarity.",
      "rarity.common": "|common.",
      "rarity.uncommon": "|uncommon.",
      "rarity.rare": "|rare.",
      "rarity.mythic": "|mythic rare.",
      "rarity.special": "|special.",
      "rarity.bonus": "|bonus.",
      "search": "|SEDFtLsn.",
      "search.reset": "|SEDFtLsn,reset.",
      "search.clear": "|SEDFtLsn,clear.",
      "set": "|set.",
      "show-quantity": "|eLFrZ,show.",
      "show-quantity.desc": "|GvEng,collapse,eLFrZ,show.",
      "tag": "|tag.",
      "tag.none": "|Fstagged.",
      "tag.add": "|tag,bebYk.",
      "tags": "|tags.",
      "type": "|pOhh.",
      "type.all-creature": "|all,fuDsPOOhh.",
      "type.all-land": "|all,ZFGKPOOhh.",
      "type.primary": "|DEEtApOhh.",
      "type.sub": "|sub,pOhh.",
      "unknown": "|Fsknown.",
      "unspecified": "|unspecified.",
      "zone": "|ZFst.",
      "zone.vanguard": "|vanguard.",
      "zone.conspiracy": "|conspiracy.",
      "zone.hero": "|hero.",
      "zone.cmdr": "|ne%mDYsuC.",
      "zone.oathbreaker": "|oathbreaker.",
      "zone.cmpn": "|companion.",
      "zone.main": "|tuhtZFst.",
      "zone.sb": "|sideboard.",
      "zone.stickers": "|sticker,tuhtZFst.",
      "zone.attractions": "|attraction,tuhtZFst.",
      "zone.contraptions": "|contraption,tuhtZFst.",
      "zone.planar": "|huZFGKtuhtZFst.",
      "zone.schemes": "|scheme,tuhtZFst.",
      "zone.tokens": "|ieDEpZ.",
      "zone.mb": "|maybeboard.",
      "zone.ab": "|acquireboard."
    };
  }
});

// localisation/quenya.ts
var qya;
var init_quenya = __esm({
  "localisation/quenya.ts"() {
    qya = {
      "artist": "\uE02E\uE046\uE011\uE051\uE040\uE000\uE040\uE010\uE04A",
      "artist.none": "\uE001\uE046\uE010 \uE02E\uE046\uE011\uE051\uE040",
      "by-zone": "\uE011\uE02C\uE046\uE010\uE040\uE010\uE046\uE010",
      "card-name": "\uE02E\uE046\uE027\uE046 \uE022\uE040\uE027\uE046\uE02E\uE04A",
      "collector-number": "\uE028\uE04A\uE024\uE000\uE040\uE020\uE04A \uE010\uE02C\uE04A\uE000\uE046",
      "color": "\uE003\uE044\uE022\uE046",
      "color-identity": "\uE003\uE044\uE022\uE046 \uE02E\uE044\uE011\uE051\uE04A",
      "color.c": "\uE02C\uE04C\uE003\uE044\uE022\uE046\uE02E\uE040",
      "color.w": "\uE010\uE044\uE00F\uE046",
      "color.u": "\uE022\uE02A\uE04C\uE010\uE046",
      "color.b": "\uE011\uE04A\uE020\uE046",
      "color.r": "\uE002\uE040\uE014\uE010\uE046",
      "color.g": "\uE022\uE02A\uE040\uE002\uE040",
      "color.wu": "\uE010\uE044\uE00F\uE046 \uE02E\uE040\uE014 \uE022\uE02A\uE04C\uE010\uE046",
      "color.ub": "\uE022\uE02A\uE04C\uE010\uE046 \uE02E\uE040\uE014 \uE011\uE04A\uE020\uE046",
      "color.br": "\uE011\uE04A\uE020\uE046 \uE02E\uE040\uE014 \uE002\uE040\uE014\uE010\uE046",
      "color.rg": "\uE002\uE040\uE014\uE010\uE046 \uE02E\uE040\uE014 \uE022\uE02A\uE040\uE002\uE040",
      "color.gw": "\uE022\uE02A\uE040\uE002\uE040 \uE02E\uE040\uE014 \uE010\uE044\uE00F\uE046",
      "color.wb": "\uE010\uE044\uE00F\uE046 \uE02E\uE040\uE014 \uE011\uE04A\uE020\uE046",
      "color.ur": "\uE022\uE02A\uE04C\uE010\uE046 \uE02E\uE040\uE014 \uE002\uE040\uE014\uE010\uE046",
      "color.bg": "\uE011\uE04A\uE020\uE046 \uE02E\uE040\uE014 \uE022\uE02A\uE040\uE002\uE040",
      "color.rw": "\uE002\uE040\uE014\uE010\uE046 \uE02E\uE040\uE014 \uE010\uE044\uE00F\uE046",
      "color.gu": "\uE022\uE02A\uE040\uE002\uE040 \uE02E\uE040\uE014 \uE022\uE02A\uE04C\uE010\uE046",
      "color.wub": "\uE010\uE044\uE00F\uE046 \uE022\uE02A\uE04C\uE010\uE046 \uE02E\uE040\uE014 \uE011\uE04A\uE020\uE046",
      "color.ubr": "\uE022\uE02A\uE04C\uE010\uE046 \uE011\uE04A\uE020\uE046 \uE02E\uE040\uE014 \uE002\uE040\uE014\uE010\uE046",
      "color.brg": "\uE011\uE04A\uE020\uE046 \uE002\uE040\uE014\uE010\uE046 \uE02E\uE040\uE014 \uE022\uE02A\uE040\uE002\uE040",
      "color.rgw": "\uE002\uE040\uE014\uE010\uE046 \uE022\uE02A\uE040\uE002\uE040 \uE02E\uE040\uE014 \uE010\uE044\uE00F\uE046",
      "color.gwu": "\uE022\uE02A\uE040\uE002\uE040 \uE010\uE044\uE00F\uE046 \uE02E\uE040\uE014 \uE022\uE02A\uE04C\uE010\uE046",
      "color.wbg": "\uE010\uE044\uE00F\uE046 \uE011\uE04A\uE020\uE046 \uE02E\uE040\uE014 \uE022\uE02A\uE040\uE002\uE040",
      "color.urw": "\uE022\uE02A\uE04C\uE010\uE046 \uE002\uE040\uE014\uE010\uE046 \uE02E\uE040\uE014 \uE010\uE044\uE00F\uE046",
      "color.bgu": "\uE011\uE04A\uE020\uE046 \uE022\uE02A\uE040\uE002\uE040 \uE02E\uE040\uE014 \uE022\uE02A\uE04C\uE010\uE046",
      "color.rwb": "\uE002\uE040\uE014\uE010\uE046 \uE010\uE044\uE00F\uE046 \uE02E\uE040\uE014 \uE011\uE04A\uE020\uE046",
      "color.gur": "\uE022\uE02A\uE040\uE002\uE040 \uE022\uE02A\uE04C\uE010\uE046 \uE02E\uE040\uE014 \uE002\uE040\uE014\uE010\uE046",
      "color.ubrg": "\uE02C\uE04C\uE010\uE044\uE00F\uE046",
      "color.brgw": "\uE02C\uE04C\uE022\uE02A\uE04C\uE010\uE046",
      "color.rgwu": "\uE02C\uE04C\uE011\uE04A\uE020\uE046",
      "color.gwub": "\uE02C\uE04C\uE002\uE040\uE014\uE010\uE046",
      "color.wubr": "\uE02C\uE04C\uE022\uE02A\uE040\uE002\uE040",
      "color.wubrg": "\uE022\uE046\uE00D\uE046\uE003\uE044\uE022\uE046\uE02E\uE040",
      "color.gold": "\uE022\uE02B\uE040\uE020\uE046\uE02E\uE040",
      "color.pink": "\uE010\uE044\uE00F\uE044\uE002\uE040\uE014\uE010\uE046",
      "compact-mode": "\uE025\uE040\uE006\uE040 \uE022\uE02C\uE046",
      "compact-mode.desc": "\uE003\uE046\uE020\uE040 \uE02E\uE044\uE022\uE043\uE046 \uE022\uE040\uE027\uE044 \uE015\uE046 \uE02E\uE046\uE014 \uE02C\uE04A\uE011\uE04C \uE000\uE046\uE002\uE044\uE02E\uE046 \uE010\uE02C\uE040 \uE000\uE040\uE014\uE017\uE040",
      "condition": "\uE024\uE02C\uE04A\uE011\uE046",
      "cond.nm": "\uE028\uE040\uE020\uE046 \uE015\uE044\uE010\uE043\uE040",
      "cond.sl": "\uE001\uE044\uE000\uE043\uE040\uE015\uE046 \uE016\uE043\uE04C\uE00A\uE000\uE02A\uE040\uE010\uE040",
      "cond.mp": "\uE02E\uE046\uE004\uE046\uE02E\uE040\uE015\uE046 \uE016\uE043\uE04C\uE00A\uE000\uE02A\uE040\uE010\uE040",
      "cond.hp": "\uE022\uE04C\uE006\uE040\uE015\uE046 \uE016\uE043\uE04C\uE00A\uE000\uE02A\uE040\uE010\uE040",
      "delete": "\uE010\uE040\uE00E\uE040\uE014",
      "error.card.unavailable": "\uE022\uE040\uE027\uE046 \uE025\uE044\uE010\uE040 \uE02E\uE04C\uE02E\uE040 \uE009\uE02C\uE046\uE020\uE044\uE011\uE040 \uE011\uE044 {game}",
      "error.card.banned": "\uE022\uE040\uE027\uE046 \uE025\uE044\uE010\uE040 \uE02E\uE040\uE015\uE040\uE003\uE02C\uE046\uE000\uE044\uE010\uE040 \uE011\uE044 {format}",
      "error.card.not-legal": "\uE022\uE040\uE027\uE046 \uE025\uE044\uE010\uE040 \uE02E\uE04C\uE02E\uE040 \uE022\uE02C\uE040\uE015\uE044\uE010\uE040 \uE011\uE044 {format}",
      "error.deck.too-few-cards": "\uE002\uE04C\uE005\uE046\uE022\uE043\uE040 \uE011\uE02B\uE040\uE016\uE043\uE040 \uE028\uE040\uE020\uE043\uE040 {min} \uE022\uE040\uE027\uE044 \uE02E\uE040\uE014 \uE02E\uE040\uE005\uE046 \uE011\uE044 {format}",
      "error.deck.too-many-cards": "\uE002\uE04C\uE005\uE046\uE022\uE043\uE040 \uE02E\uE04C\uE02E\uE040 \uE001\uE04A\uE022\uE046 \uE028\uE040\uE020\uE043\uE040 \uE02E\uE040\uE005\uE046 {max} \uE022\uE040\uE027\uE044 \uE011\uE044 {format}",
      "error.zone.too-few-cards": "{zone} \uE011\uE02B\uE040\uE016\uE043\uE040 \uE028\uE040\uE020\uE043\uE040 {min} \uE022\uE040\uE027\uE044 \uE02E\uE040\uE014 \uE02E\uE040\uE005\uE046",
      "error.zone.too-many-cards": "{zone} \uE02E\uE04C\uE02E\uE040 \uE001\uE04A\uE022\uE046 \uE028\uE040\uE020\uE043\uE040 \uE02E\uE040\uE005\uE046 {max} \uE022\uE040\uE027\uE044",
      "export": "\uE02E\uE046\uE000\uE046\uE011\uE046\uE00C\uE040",
      "finish": "\uE024\uE02C\uE044\uE022\uE046",
      "fin.nf": "\uE02C\uE04C\uE024\uE02C\uE044\uE022\uE040",
      "fin.f": "\uE024\uE02C\uE044\uE022\uE040",
      "fin.et": "\uE002\uE044\uE020\uE044\uE010\uE040",
      "format": "\uE025\uE040\uE010\uE043\uE046",
      "format.standard": "\uE024\uE000\uE040\uE004\uE040\uE021",
      "format.future": "\uE000\uE04C\uE022\uE04C\uE015\uE040 \uE024\uE000\uE040\uE004\uE040\uE021",
      "format.historic": "\uE028\uE044\uE024\uE000\uE04A\uE020\uE044\uE002",
      "format.timeless": "\uE000\uE02A\uE040\uE011\uE022\uE046\uE024",
      "format.gladiator": "\uE006\uE022\uE040\uE004\uE044\uE02E\uE040\uE000\uE04A\uE014",
      "format.pioneer": "\uE001\uE02A\uE040\uE02E\uE04A\uE010\uE02C\uE044\uE014",
      "format.modern": "\uE011\uE04A\uE004\uE046\uE014\uE010",
      "format.legacy": "\uE022\uE046\uE006\uE040\uE025\uE044",
      "format.pauper": "\uE001\uE02C\uE04A\uE001\uE040\uE014",
      "format.vintage": "\uE015\uE044\uE00C\uE040\uE000\uE043\uE040",
      "format.penny": "\uE001\uE046\uE010\uE051\uE044 \uE004\uE020\uE046\uE000\uE009\uE04C\uE022",
      "format.commander": "\uE002\uE04A\uE011\uE040\uE004\uE040\uE014 \uE02E\uE046\uE004\uE00A",
      "format.oathbreaker": "\uE02C\uE04A\uE008\uE015\uE020\uE02A\uE046\uE002\uE040\uE014",
      "format.standard_brawl": "\uE024\uE000\uE040\uE004\uE040\uE021 \uE005\uE020\uE02C\uE04A\uE022",
      "format.brawl": "\uE005\uE020\uE02C\uE04A\uE022",
      "format.competitive_brawl": "\uE002\uE04A\uE024\uE000\uE046\uE02E\uE040 \uE005\uE020\uE02C\uE04A\uE022",
      "format.alchemy": "\uE02E\uE040\uE022\uE002\uE046\uE011\uE044\uE02E\uE046",
      "format.pauper_commander": "\uE001\uE02C\uE04A\uE001\uE040\uE014 \uE002\uE04A\uE011\uE040\uE004\uE040\uE014",
      "format.duel": "\uE004\uE043\uE04C\uE02E\uE046\uE022 \uE002\uE04A\uE011\uE040\uE004\uE040\uE014",
      "format.oldschool": "\uE02C\uE04A\uE023 \uE024\uE002\uE02C\uE04C\uE022 93/94",
      "format.premodern": "\uE001\uE020\uE02C\uE044\uE011\uE04A\uE004\uE046\uE014\uE010",
      "format.predh": "\uE001\uE020\uE02C\uE044\uE02E\uE046\uE004\uE00A",
      "format.tlr": "\uE000\uE02A\uE040\uE010\uE044 \uE022\uE02C\uE044\uE004\uE040\uE014\uE024 \uE020\uE02C\uE044\uE005\uE04A\uE014\uE010",
      "format.kitchen_table": "\uE002\uE044\uE000\uE025\uE046\uE010 \uE000\uE02A\uE046\uE005\uE046\uE022",
      "format.kitchen_commander": "\uE002\uE044\uE000\uE025\uE046\uE010 \uE002\uE04A\uE011\uE040\uE004\uE040\uE014",
      "game": "\uE000\uE043\uE040\uE022\uE044\uE02E\uE046",
      "game.paper": "\uE028\uE043\uE040\uE022\uE044\uE010",
      "game.mtgo": "\uE011\uE02C\uE040\uE002\uE044\uE002 \uE02E\uE04A\uE010\uE022\uE02A\uE040\uE010",
      "game.arena": "\uE02E\uE040\uE020\uE046\uE010\uE040",
      "group-by": "\uE02E\uE04A\uE002\uE04A\uE011\uE000\uE040",
      "import": "\uE011\uE044\uE010\uE051\uE046\uE011\uE046\uE00C\uE040",
      "keyword": "\uE02E\uE044\uE006\uE040\uE003\uE046\uE000\uE051\uE040",
      "keyword.none": "\uE001\uE046\uE010 \uE02E\uE044\uE006\uE040\uE003\uE046\uE000\uE051\uE040\uE014",
      "language": "\uE022\uE040\uE005\uE046",
      "lang.en": "\uE02E\uE044\uE006\uE022\uE044\uE025\uE040",
      "lang.es": "\uE02E\uE046\uE024\uE001\uE040\uE010\uE043\uE04A\uE022\uE040",
      "lang.fr": "\uE009\uE020\uE040\uE010\uE025\uE046\uE025\uE040",
      "lang.de": "\uE000\uE02A\uE04A\uE000\uE025\uE040",
      "lang.it": "\uE02E\uE044\uE000\uE040\uE022\uE044\uE02E\uE040\uE010\uE040",
      "lang.pt": "\uE001\uE04A\uE014\uE000\uE04C\uE006\uE04C\uE02E\uE046\uE025\uE040",
      "lang.ko": "\uE028\uE040\uE006\uE04C\uE002\uE040",
      "lang.ja": "\uE010\uE044\uE00A\uE04A\uE006\uE04A",
      "lang.ru": "\uE020\uE04C\uE027\uE040",
      "lang.zhs": "\uE000\uE043\uE04C\uE007\uE040 \uE015\uE044\uE010\uE043\uE040",
      "lang.zht": "\uE000\uE043\uE04C\uE007\uE040 \uE016\uE043\uE02C\uE040\uE020\uE040",
      "lang.he": "\uE02E\uE044\uE015\uE020\uE044\uE000",
      "lang.la": "\uE022\uE040\uE000\uE044\uE010\uE040",
      "lang.grc": "\uE016\uE043\uE02C\uE040\uE020\uE040 \uE02E\uE046\uE022\uE051\uE046\uE010\uE044\uE002\uE040",
      "lang.ar": "\uE02E\uE040\uE020\uE040\uE015\uE02C\uE044\uE016\uE043\uE040",
      "lang.sa": "\uE025\uE040\uE010\uE024\uE002\uE020\uE044\uE000\uE040",
      "lang.ph": "\uE009\uE044\uE020\uE046\uE002\uE025\uE044\uE02E\uE040",
      "lang.qya": "\uE003\uE046\uE010\uE043\uE040",
      "lang.dw": "\uE002\uE040\uE025\uE040\uE020\uE044\uE010",
      "lang.tlh": "\uE000\uE022\uE044\uE006\uE040\uE010",
      "mana-value": "\uE011\uE040\uE010\uE040\uE010\uE02C\uE04A\uE000\uE046",
      "mana-value.none": "\uE001\uE046\uE010 \uE011\uE040\uE010\uE040\uE001\uE02A\uE040\uE000\uE043\uE040\uE022\uE046",
      "mtg.land": "\uE010\uE02C\uE04A\uE020\uE046",
      "mtg.ravnica-guild": "\uE010\uE04A\uE027\uE046 \uE020\uE040\uE015\uE010\uE044\uE002\uE040\uE015\uE040",
      "mtg.azorius": "\uE02E\uE040\uE025\uE04A\uE020\uE044\uE02E\uE04C\uE024",
      "mtg.dimir": "\uE004\uE044\uE011\uE044\uE014",
      "mtg.rakdos": "\uE020\uE040\uE002\uE000\uE04A\uE024",
      "mtg.gruul": "\uE006\uE020\uE02C\uE04C\uE022",
      "mtg.selesnya": "\uE025\uE046\uE022\uE046\uE024\uE010\uE043\uE040",
      "mtg.orzhov": "\uE02E\uE04A\uE014\uE025\uE04A\uE015",
      "mtg.izzet": "\uE02E\uE044\uE027\uE046\uE000",
      "mtg.golgari": "\uE006\uE04A\uE022\uE002\uE040\uE020\uE044",
      "mtg.boros": "\uE005\uE04A\uE020\uE04A\uE024",
      "mtg.simic": "\uE025\uE044\uE011\uE044\uE002",
      "mtg.strixhaven-college": "\uE012\uE02C\uE04A\uE022\uE046\uE011\uE040\uE014 \uE024\uE000\uE020\uE044\uE002\uE024\uE00A\uE040\uE015\uE046\uE010\uE017\uE040",
      "mtg.silverquill": "\uE025\uE044\uE022\uE015\uE046\uE014\uE003\uE044\uE022\uE051",
      "mtg.prismari": "\uE001\uE020\uE044\uE024\uE011\uE040\uE020\uE044",
      "mtg.witherbloom": "\uE017\uE044\uE008\uE046\uE014\uE015\uE022\uE02C\uE04C\uE011",
      "mtg.lorehold": "\uE022\uE02C\uE04A\uE014\uE00A\uE04A\uE023",
      "mtg.quandrix": "\uE003\uE040\uE004\uE020\uE044\uE002\uE024",
      "mtg.hexhaven-college": "\uE012\uE02C\uE04A\uE022\uE046\uE011\uE040\uE014 \uE028\uE046\uE002\uE024\uE00A\uE040\uE015\uE046\uE010\uE017\uE040",
      "mtg.fatehold": "\uE009\uE02A\uE046\uE008\uE04A\uE023",
      "mtg.theorix": "\uE008\uE044\uE02E\uE04A\uE020\uE044\uE002\uE024",
      "mtg.stingerquill": "\uE024\uE000\uE044\uE006\uE046\uE014\uE003\uE044\uE022\uE051",
      "mtg.konstrari": "\uE002\uE04A\uE010\uE024\uE000\uE020\uE040\uE020\uE044",
      "mtg.vigorbloom": "\uE015\uE044\uE006\uE04A\uE014\uE015\uE022\uE02C\uE04C\uE011",
      "mtg.alara-shard": "\uE020\uE040\uE00C\uE040 \uE02E\uE040\uE022\uE040\uE020\uE040\uE015\uE040",
      "mtg.esper": "\uE02E\uE046\uE024\uE001\uE046\uE014",
      "mtg.grixis": "\uE006\uE020\uE044\uE002\uE025\uE044\uE024",
      "mtg.jund": "\uE016\uE043\uE04C\uE004",
      "mtg.naya": "\uE010\uE040\uE016\uE043\uE040",
      "mtg.bant": "\uE005\uE040\uE00C",
      "mtg.new-capenna-family": "\uE028\uE044\uE023\uE044 \uE015\uE044\uE010\uE043\uE040 \uE002\uE040\uE001\uE046\uE010\uE051\uE040\uE015\uE040",
      "mtg.obscura": "\uE02E\uE04A\uE001\uE024\uE002\uE04C\uE020\uE040",
      "mtg.maestros": "\uE011\uE040\uE02E\uE046\uE024\uE000\uE020\uE04A\uE024",
      "mtg.riveteers": "\uE020\uE044\uE015\uE046\uE000\uE02C\uE044\uE014\uE024",
      "mtg.cabaretti": "\uE002\uE040\uE005\uE040\uE020\uE046\uE000\uE051\uE044",
      "mtg.brokers": "\uE005\uE020\uE02C\uE04A\uE002\uE040\uE014\uE024",
      "mtg.tarkir-clan": "\uE028\uE04A\uE027\uE046 \uE000\uE040\uE014\uE002\uE044\uE014\uE017\uE040",
      "mtg.abzan": "\uE02E\uE040\uE001\uE025\uE040\uE010",
      "mtg.jeskai": "\uE016\uE043\uE046\uE024\uE002\uE02A\uE040",
      "mtg.sultai": "\uE025\uE04C\uE022\uE000\uE02A\uE040",
      "mtg.mardu": "\uE011\uE040\uE021\uE04C",
      "mtg.temur": "\uE000\uE046\uE011\uE04C\uE014",
      "mtg.ikoria-triome": "\uE000\uE020\uE044\uE02E\uE04A\uE011\uE046 \uE02E\uE044\uE002\uE04A\uE020\uE044\uE02E\uE040\uE015\uE040",
      "mtg.indatha": "\uE02E\uE044\uE004\uE040\uE008\uE040",
      "mtg.raugrin": "\uE020\uE02B\uE040\uE006\uE020\uE044\uE010",
      "mtg.zagoth": "\uE025\uE040\uE006\uE04A\uE008",
      "mtg.savai": "\uE025\uE040\uE015\uE02A\uE040",
      "mtg.ketria": "\uE002\uE046\uE000\uE020\uE044\uE02E\uE040",
      "mtg.apocalypse-wedge": "\uE010\uE046\uE00A\uE000\uE040 \uE02E\uE040\uE001\uE04A\uE002\uE040\uE022\uE044\uE001\uE025\uE046\uE015\uE040",
      "mtg.necra": "\uE010\uE046\uE002\uE020\uE040",
      "mtg.raka": "\uE020\uE040\uE002\uE040",
      "mtg.ana": "\uE02E\uE040\uE010\uE040",
      "mtg.dega": "\uE004\uE046\uE006\uE040",
      "mtg.ceta": "\uE002\uE046\uE000\uE040",
      "mtg.artifice": "\uE002\uE04C\uE020\uE04C",
      "mtg.aggression": "\uE02E\uE04A\uE014\uE011\uE046",
      "mtg.chaos": "\uE020\uE02C\uE04C\uE002\uE044\uE010\uE046",
      "mtg.altruism": "\uE02C\uE04A\uE020\uE040\uE015\uE044\uE02E\uE046",
      "mtg.growth": "\uE02E\uE040\uE022\uE044\uE02E\uE046",
      "mtg.nephilim": "\uE010\uE046\uE009\uE044\uE022\uE044\uE011",
      "mtg.yore-tiller": "\uE016\uE043\uE02C\uE04A\uE014\uE000\uE044\uE022\uE051\uE040\uE014",
      "mtg.glint-eye": "\uE006\uE022\uE044\uE00C\uE02A\uE040",
      "mtg.dune-brood": "\uE004\uE02C\uE04C\uE010 \uE005\uE020\uE02C\uE04C\uE004",
      "mtg.ink-treader": "\uE02E\uE044\uE00E \uE000\uE020\uE046\uE004\uE040\uE014",
      "mtg.witch-maw": "\uE017\uE044\uE000\uE043\uE040 \uE011\uE02C\uE04A",
      "new-deck": "\uE015\uE044\uE010\uE043\uE040 \uE002\uE04C\uE005\uE046",
      "name": "\uE02E\uE046\uE027\uE046",
      "name-overlays": "\uE02E\uE046\uE027\uE044 \uE02E\uE04A\uE014 \uE022\uE040\uE027\uE044",
      "name-overlays.desc": "\uE000\uE040\uE010\uE040 \uE02E\uE046\uE027\uE044 \uE022\uE040\uE027\uE044\uE02E\uE04A\uE010 \uE016\uE043\uE040\uE027\uE046 \uE02E\uE04C\uE02E\uE040\uE014 \uE002\uE02C\uE046\uE010\uE044\uE011\uE046",
      "none": "\uE011\uE04C\uE00C\uE040",
      "number": "\uE010\uE02C\uE04A\uE000\uE046",
      "order-by": "\uE001\uE040\uE014\uE000\uE040",
      "price": "\uE001\uE02A\uE040\uE000\uE043\uE040\uE022\uE046",
      "price.usd": "\uE001\uE02A\uE040\uE000\uE043\uE040\uE022\uE046 \uE02E\uE04C\uE024\uE004",
      "price.eur": "\uE001\uE02A\uE040\uE000\uE043\uE040\uE022\uE046 \uE02B\uE046\uE014",
      "price.tix": "\uE001\uE02A\uE040\uE000\uE043\uE040\uE022\uE046 \uE000\uE044\uE002\uE024",
      "print": "\uE000\uE046\uE002\uE044\uE02E\uE046",
      "print.find": "\uE02C\uE040 \uE028\uE044\uE020\uE046 \uE000\uE046\uE002\uE044\uE02E\uE046\uE014",
      "print.clear": "\uE02C\uE040 \uE02E\uE046\uE010\uE015\uE044\uE010\uE043\uE040\uE000\uE040 \uE000\uE046\uE002\uE044\uE02E\uE046",
      "quantity": "\uE010\uE02C\uE04A\uE000\uE044\uE02E\uE046",
      "quantity.increment": "\uE02C\uE040 \uE010\uE040\uE001\uE040\uE010 \uE010\uE02C\uE04A\uE000\uE044\uE02E\uE046",
      "quantity.decrement": "\uE02C\uE040 \uE010\uE046\uE00A\uE000\uE040 \uE010\uE02C\uE04A\uE000\uE044\uE02E\uE046",
      "rank": "\uE000\uE02C\uE040\uE020\uE044\uE02E\uE046",
      "rank.edhrec": "\uE000\uE02C\uE040\uE020\uE044\uE02E\uE046 \uE02E\uE046\uE004\uE00A\uE020\uE046\uE002",
      "rank.penny": "\uE000\uE02C\uE040\uE020\uE044\uE02E\uE046 \uE001\uE046\uE010\uE051\uE044 \uE004\uE020\uE046\uE000\uE009\uE04C\uE022",
      "rarity": "\uE011\uE02C\uE044\uE020\uE044\uE02E\uE046",
      "rarity.common": "\uE025\uE046\uE010\uE043\uE040",
      "rarity.uncommon": "\uE02C\uE04C\uE025\uE046\uE010\uE043\uE040",
      "rarity.rare": "\uE011\uE044\uE014\uE017\uE040",
      "rarity.mythic": "\uE010\uE043\uE040\uE014\uE010\uE046\uE02E\uE040 \uE011\uE044\uE014\uE017\uE040",
      "rarity.special": "\uE02E\uE046\uE020\uE043\uE040",
      "rarity.bonus": "\uE02E\uE040\uE010\uE051\uE040",
      "search": "\uE002\uE046\uE024\uE000\uE040",
      "search.reset": "\uE02C\uE040 \uE02E\uE046\uE010\uE015\uE044\uE010\uE043\uE040\uE000\uE040 \uE002\uE046\uE024\uE000\uE040",
      "search.clear": "\uE02C\uE040 \uE001\uE02A\uE04A\uE000\uE040 \uE002\uE046\uE024\uE000\uE040",
      "set": "\uE028\uE04A\uE024\uE000\uE040",
      "show-quantity": "\uE000\uE040\uE010\uE040 \uE010\uE02C\uE04A\uE000\uE044",
      "show-quantity.desc": "\uE028\uE04A\uE024\uE000\uE040 \uE022\uE040\uE027\uE044 \uE011\uE044\uE014 \uE02E\uE046\uE014 \uE02E\uE040\uE014 \uE000\uE040\uE010\uE040 \uE010\uE02C\uE04A\uE000\uE046",
      "tag": "\uE000\uE046\uE00A\uE000\uE040",
      "tag.none": "\uE001\uE046\uE010 \uE000\uE046\uE00A\uE000\uE040",
      "tag.add": "\uE02C\uE040 \uE010\uE040\uE001\uE040\uE010 \uE000\uE046\uE00A\uE000\uE040",
      "tags": "\uE000\uE046\uE00A\uE000\uE040\uE014",
      "type": "\uE010\uE04A\uE024\uE000\uE040\uE022\uE046",
      "type.all-creature": "\uE02E\uE044\uE022\uE043\uE046 \uE010\uE04A\uE024\uE000\uE040\uE022\uE046\uE014 \uE02E\uE04A\uE010\uE051\uE044\uE02E\uE04A\uE010",
      "type.all-land": "\uE02E\uE044\uE022\uE043\uE046 \uE010\uE04A\uE024\uE000\uE040\uE022\uE046\uE014 \uE010\uE02C\uE04A\uE020\uE044\uE02E\uE04A\uE010",
      "type.primary": "\uE011\uE044\uE010\uE043\uE040 \uE010\uE04A\uE024\uE000\uE040\uE022\uE046",
      "type.sub": "\uE010\uE04C\uE010\uE04A\uE024\uE000\uE040\uE022\uE046",
      "unknown": "\uE02C\uE04C\uE025\uE044\uE010\uE017\uE040",
      "unspecified": "\uE02C\uE04C\uE003\uE02C\uE046\uE000\uE044\uE010\uE040",
      "zone": "\uE011\uE02C\uE046\uE010\uE040",
      "zone.vanguard": "\uE011\uE044\uE010\uE043\uE040 \uE028\uE04A\uE027\uE046",
      "zone.conspiracy": "\uE010\uE04C\uE014\uE000\uE040\uE022\uE046",
      "zone.hero": "\uE002\uE040\uE022\uE051\uE04A",
      "zone.cmdr": "\uE002\uE02C\uE040\uE010\uE04A",
      "zone.oathbreaker": "\uE015\uE040\uE004\uE040\uE020\uE040\uE002\uE044\uE004\uE04A",
      "zone.cmpn": "\uE011\uE02C\uE040\uE022\uE04A",
      "zone.main": "\uE002\uE04C\uE005\uE046",
      "zone.sb": "\uE001\uE046\uE022\uE051\uE040\uE002\uE04C\uE005\uE046",
      "zone.stickers": "\uE002\uE04C\uE005\uE046 \uE028\uE044\uE00D\uE040\uE000\uE046\uE00A\uE000\uE040\uE020\uE04A\uE010",
      "zone.attractions": "\uE002\uE04C\uE005\uE046 \uE000\uE043\uE040\uE022\uE044\uE02C\uE046\uE020\uE04A\uE010",
      "zone.contraptions": "\uE002\uE04C\uE005\uE046 \uE002\uE040\uE014\uE011\uE040\uE020\uE04A\uE010",
      "zone.planar": "\uE002\uE04C\uE005\uE046 \uE02E\uE040\uE005\uE040\uE020\uE04A\uE010",
      "zone.schemes": "\uE002\uE04C\uE005\uE046 \uE001\uE040\uE010\uE044\uE02C\uE046\uE020\uE04A\uE010",
      "zone.tokens": "\uE000\uE040\uE010\uE051\uE040\uE014",
      "zone.mb": "\uE002\uE02C\uE046\uE002\uE04C\uE005\uE046",
      "zone.ab": "\uE011\uE046\uE020\uE046\uE002\uE04C\uE005\uE046"
    };
  }
});

// localisation/dwarvish.ts
var dw;
var init_dwarvish = __esm({
  "localisation/dwarvish.ts"() {
    dw = {
      "artist": "\u16AA\u16B1\u16CF\u16C1\u16E5",
      "artist.none": "\u16BE\u16A9\u16EB\u16AA\u16B1\u16CF",
      "by-zone": "\u16D2\u16A3\u16EB\u16CB\u16A9\u16BE\u16D6",
      "card-name": "\u16B3\u16AA\u16B1\u16DE\u16EB\u16BE\u16AA\u16D7\u16D6",
      "collector-number": "\u16B3\u16A9\u16DA\u16DA\u16D6\u16B3\u16CF\u16A9\u16B1\u16EB\u16BE\u16A2\u16D7\u16D2\u16D6\u16B1",
      "color": "\u16B3\u16A9\u16DA\u16A9\u16B1",
      "color-identity": "\u16B3\u16A9\u16DA\u16A9\u16B1\u16EB\u16C1\u16DE\u16D6\u16BE\u16CF\u16C1\u16CF\u16A3",
      "color.c": "\u16B3\u16A9\u16DA\u16A9\u16B1\u16DA\u16D6\u16CB\u16CB",
      "color.w": "\u16B9\u16BB\u16C1\u16CF\u16D6",
      "color.u": "\u16D2\u16DA\u16A2\u16D6",
      "color.b": "\u16D2\u16DA\u16AA\u16B3",
      "color.r": "\u16D2\u16AA\u16B1\u16AA\u16CB",
      "color.g": "\u16B7\u16B1\u16D6\u16D6\u16BE",
      "color.wu": "\u16B9\u16BB\u16C1\u16CF\u16D6\u16EB\u16AA\u16BE\u16DE\u16EB\u16D2\u16DA\u16A2\u16D6",
      "color.ub": "\u16D2\u16DA\u16A2\u16D6\u16EB\u16AA\u16BE\u16DE\u16EB\u16D2\u16DA\u16AA\u16B3",
      "color.br": "\u16D2\u16DA\u16AA\u16B3\u16EB\u16AA\u16BE\u16DE\u16EB\u16D2\u16AA\u16B1\u16AA\u16CB",
      "color.rg": "\u16D2\u16AA\u16B1\u16AA\u16CB\u16EB\u16AA\u16BE\u16DE\u16EB\u16B7\u16B1\u16D6\u16D6\u16BE",
      "color.gw": "\u16B7\u16B1\u16D6\u16D6\u16BE\u16EB\u16AA\u16BE\u16DE\u16EB\u16B9\u16BB\u16C1\u16CF\u16D6",
      "color.wb": "\u16B9\u16BB\u16C1\u16CF\u16D6\u16EB\u16AA\u16BE\u16DE\u16EB\u16D2\u16DA\u16AA\u16B3",
      "color.ur": "\u16D2\u16DA\u16A2\u16D6\u16EB\u16AA\u16BE\u16DE\u16EB\u16D2\u16AA\u16B1\u16AA\u16CB",
      "color.bg": "\u16D2\u16DA\u16AA\u16B3\u16EB\u16AA\u16BE\u16DE\u16EB\u16B7\u16B1\u16D6\u16D6\u16BE",
      "color.rw": "\u16D2\u16AA\u16B1\u16AA\u16CB\u16EB\u16AA\u16BE\u16DE\u16EB\u16B9\u16BB\u16C1\u16CF\u16D6",
      "color.gu": "\u16B7\u16B1\u16D6\u16D6\u16BE\u16EB\u16AA\u16BE\u16DE\u16EB\u16D2\u16DA\u16A2\u16D6",
      "color.wub": "\u16B9\u16BB\u16C1\u16CF\u16D6\u16EB\u16D2\u16DA\u16A2\u16D6\u16EB\u16AA\u16BE\u16DE\u16EB\u16D2\u16DA\u16AA\u16B3",
      "color.ubr": "\u16D2\u16DA\u16A2\u16D6\u16EB\u16D2\u16DA\u16AA\u16B3\u16EB\u16AA\u16BE\u16DE\u16EB\u16D2\u16AA\u16B1\u16AA\u16CB",
      "color.brg": "\u16D2\u16DA\u16AA\u16B3\u16EB\u16D2\u16AA\u16B1\u16AA\u16CB\u16EB\u16AA\u16BE\u16DE\u16EB\u16B7\u16B1\u16D6\u16D6\u16BE",
      "color.rgw": "\u16D2\u16AA\u16B1\u16AA\u16CB\u16EB\u16B7\u16B1\u16D6\u16D6\u16BE\u16EB\u16AA\u16BE\u16DE\u16EB\u16B9\u16BB\u16C1\u16CF\u16D6",
      "color.gwu": "\u16B7\u16B1\u16D6\u16D6\u16BE\u16EB\u16B9\u16BB\u16C1\u16CF\u16D6\u16EB\u16AA\u16BE\u16DE\u16EB\u16D2\u16DA\u16A2\u16D6",
      "color.wbg": "\u16B9\u16BB\u16C1\u16CF\u16D6\u16EB\u16D2\u16DA\u16AA\u16B3\u16EB\u16AA\u16BE\u16DE\u16EB\u16B7\u16B1\u16D6\u16D6\u16BE",
      "color.urw": "\u16D2\u16DA\u16A2\u16D6\u16EB\u16D2\u16AA\u16B1\u16AA\u16CB\u16EB\u16AA\u16BE\u16DE\u16EB\u16B9\u16BB\u16C1\u16CF\u16D6",
      "color.bgu": "\u16D2\u16DA\u16AA\u16B3\u16EB\u16B7\u16B1\u16D6\u16D6\u16BE\u16EB\u16AA\u16BE\u16DE\u16EB\u16D2\u16DA\u16A2\u16D6",
      "color.rwb": "\u16D2\u16AA\u16B1\u16AA\u16CB\u16EB\u16B9\u16BB\u16C1\u16CF\u16D6\u16EB\u16AA\u16BE\u16DE\u16EB\u16D2\u16DA\u16AA\u16B3",
      "color.gur": "\u16B7\u16B1\u16D6\u16D6\u16BE\u16EB\u16D2\u16DA\u16A2\u16D6\u16EB\u16AA\u16BE\u16DE\u16EB\u16D2\u16AA\u16B1\u16AA\u16CB",
      "color.ubrg": "\u16BE\u16A9\u16BE\u16EB\u16B9\u16BB\u16C1\u16CF\u16D6",
      "color.brgw": "\u16BE\u16A9\u16BE\u16EB\u16D2\u16DA\u16A2\u16D6",
      "color.rgwu": "\u16BE\u16A9\u16BE\u16EB\u16D2\u16DA\u16AA\u16B3",
      "color.gwub": "\u16BE\u16A9\u16BE\u16EB\u16D2\u16AA\u16B1\u16AA\u16CB",
      "color.wubr": "\u16BE\u16A9\u16BE\u16EB\u16B7\u16B1\u16D6\u16D6\u16BE",
      "color.wubrg": "\u16A0\u16C1\u16A0\u16D6\u16EB\u16B3\u16A9\u16DA\u16A9\u16B1",
      "color.gold": "\u16B7\u16A9\u16DA\u16DE",
      "color.pink": "\u16C8\u16C1\u16BE\u16B3",
      "compact-mode": "\u16B3\u16A9\u16D7\u16C8\u16AA\u16B3\u16CF\u16EB\u16D7\u16A9\u16DE\u16D6",
      "compact-mode.desc": "\u16A9\u16B1\u16C1\u16D6\u16BE\u16CF\u16EB\u16AA\u16DA\u16DA\u16EB\u16B3\u16AA\u16B1\u16DE\u16CB\u16EB\u16A6\u16D6\u16EB\u16CB\u16AA\u16D7\u16D6\u16EB\u16B9\u16AA\u16A3\u16EB\u16D6\u16A0\u16D6\u16BE\u16EB\u16C1\u16A0\u16EB\u16A6\u16D6\u16EB\u16CF\u16D6\u16C9\u16CF\u16EB\u16C1\u16CB\u16EB\u16CB\u16C1\u16DE\u16D6\u16B9\u16AA\u16A3\u16CB",
      "condition": "\u16B3\u16A9\u16BE\u16DE\u16C1\u16CF\u16C1\u16A9\u16BE",
      "cond.nm": "\u16BE\u16E0\u16B1\u16EB\u16D7\u16C1\u16BE\u16CF",
      "cond.sl": "\u16CB\u16DA\u16C1\u16B7\u16BB\u16CF\u16DA\u16A3\u16EB\u16C8\u16DA\u16AA\u16A3\u16D6\u16DE",
      "cond.mp": "\u16D7\u16D6\u16DE\u16C1\u16A2\u16D7\u16EB\u16C8\u16DA\u16AA\u16A3\u16D6\u16DE",
      "cond.hp": "\u16BB\u16E0\u16A0\u16C1\u16DA\u16A3\u16EB\u16C8\u16DA\u16AA\u16A3\u16D6\u16DE",
      "delete": "\u16DE\u16D6\u16DA\u16D6\u16CF\u16D6",
      "error.card.unavailable": "\u16A6\u16C1\u16CB\u16EB\u16B3\u16AA\u16B1\u16DE\u16EB\u16C1\u16CB\u16EB\u16BE\u16A9\u16CF\u16EB\u16AA\u16A0\u16AA\u16C1\u16DA\u16AA\u16D2\u16DA\u16D6\u16EB\u16C1\u16BE\u16EB{game}",
      "error.card.banned": "\u16A6\u16C1\u16CB\u16EB\u16B3\u16AA\u16B1\u16DE\u16EB\u16C1\u16CB\u16EB\u16D2\u16AA\u16BE\u16BE\u16D6\u16DE\u16EB\u16C1\u16BE\u16EB{format}",
      "error.card.not-legal": "\u16A6\u16C1\u16CB\u16EB\u16B3\u16AA\u16B1\u16DE\u16EB\u16C1\u16CB\u16EB\u16BE\u16A9\u16CF\u16EB\u16DA\u16D6\u16B7\u16AA\u16DA\u16EB\u16C1\u16BE\u16EB{format}",
      "error.deck.too-few-cards": "\u16A3\u16A9\u16A2\u16B1\u16EB\u16DE\u16D6\u16B3\u16EB\u16D7\u16A2\u16CB\u16CF\u16EB\u16BB\u16AA\u16A0\u16D6\u16EB\u16AA\u16CF\u16EB\u16DA\u16E0\u16CB\u16CF\u16EB{min}\u16EB\u16B3\u16AA\u16B1\u16DE\u16CB\u16EB\u16C1\u16BE\u16EB{format}",
      "error.deck.too-many-cards": "\u16A3\u16A9\u16A2\u16B1\u16EB\u16DE\u16D6\u16B3\u16EB\u16B3\u16AA\u16BE\u16BE\u16A9\u16CF\u16EB\u16BB\u16AA\u16A0\u16D6\u16EB\u16D7\u16A9\u16B1\u16D6\u16EB\u16A6\u16AA\u16BE\u16EB{max}\u16EB\u16B3\u16AA\u16B1\u16DE\u16CB\u16EB\u16C1\u16BE\u16EB{format}",
      "error.zone.too-few-cards": "\u16A3\u16A9\u16A2\u16B1\u16EB{zone}\u16EB\u16D7\u16A2\u16CB\u16CF\u16EB\u16BB\u16AA\u16A0\u16D6\u16EB\u16AA\u16CF\u16EB\u16DA\u16E0\u16CB\u16CF\u16EB{min}\u16EB\u16B3\u16AA\u16B1\u16DE\u16CB",
      "error.zone.too-many-cards": "\u16A3\u16A9\u16A2\u16B1\u16EB{zone}\u16EB\u16B3\u16AA\u16BE\u16BE\u16A9\u16CF\u16EB\u16BB\u16AA\u16A0\u16D6\u16EB\u16D7\u16A9\u16B1\u16D6\u16EB\u16A6\u16AA\u16BE\u16EB{max}\u16EB\u16B3\u16AA\u16B1\u16DE\u16CB",
      "export": "\u16D6\u16C9\u16C8\u16A9\u16B1\u16CF",
      "finish": "\u16A0\u16C1\u16BE\u16C1\u16CB\u16BB",
      "fin.nf": "\u16BE\u16A9\u16BE\u16EB\u16A0\u16A9\u16C1\u16DA",
      "fin.f": "\u16A0\u16A9\u16C1\u16DA",
      "fin.et": "\u16D6\u16CF\u16B3\u16BB\u16D6\u16DE",
      "format": "\u16A0\u16A9\u16B1\u16D7\u16AA\u16CF",
      "format.standard": "\u16E5\u16AA\u16BE\u16DE\u16AA\u16B1\u16DE",
      "format.future": "\u16A0\u16A2\u16CF\u16A2\u16B1\u16D6\u16EB\u16E5\u16AA\u16BE\u16DE\u16AA\u16B1\u16DE",
      "format.historic": "\u16BB\u16C1\u16E5\u16A9\u16B1\u16C1\u16B3",
      "format.timeless": "\u16CF\u16C1\u16D7\u16D6\u16DA\u16D6\u16CB\u16CB",
      "format.gladiator": "\u16B7\u16DA\u16AA\u16DE\u16C1\u16AA\u16CF\u16A9\u16B1",
      "format.pioneer": "\u16C8\u16C1\u16A9\u16BE\u16D6\u16D6\u16B1",
      "format.modern": "\u16D7\u16A9\u16DE\u16D6\u16B1\u16BE",
      "format.legacy": "\u16DA\u16D6\u16B7\u16AA\u16B3\u16A3",
      "format.pauper": "\u16C8\u16AA\u16A2\u16C8\u16D6\u16B1",
      "format.vintage": "\u16A0\u16C1\u16BE\u16CF\u16AA\u16B7\u16D6",
      "format.penny": "\u16C8\u16D6\u16BE\u16BE\u16A3\u16EB\u16DE\u16B1\u16E0\u16DE\u16A0\u16A2\u16DA",
      "format.commander": "\u16B3\u16A9\u16D7\u16D7\u16AA\u16BE\u16DE\u16D6\u16B1\u16EB(\u16D6\u16DE\u16BB)",
      "format.oathbreaker": "\u16A9\u16AA\u16A6\u16D2\u16B1\u16E0\u16B3\u16D6\u16B1",
      "format.standard_brawl": "\u16E5\u16AA\u16BE\u16DE\u16AA\u16B1\u16DE\u16EB\u16D2\u16B1\u16AA\u16B9\u16DA",
      "format.brawl": "\u16D2\u16B1\u16AA\u16B9\u16DA",
      "format.competitive_brawl": "\u16B3\u16A9\u16D7\u16C8\u16D6\u16CF\u16C1\u16CF\u16C1\u16A0\u16D6\u16EB\u16D2\u16B1\u16AA\u16B9\u16DA",
      "format.alchemy": "\u16AA\u16DA\u16B3\u16BB\u16D6\u16D7\u16A3",
      "format.pauper_commander": "\u16C8\u16AA\u16A2\u16C8\u16D6\u16B1\u16EB\u16B3\u16A9\u16D7\u16D7\u16AA\u16BE\u16DE\u16D6\u16B1",
      "format.duel": "\u16DE\u16A2\u16D6\u16DA\u16EB\u16B3\u16A9\u16D7\u16D7\u16AA\u16BE\u16DE\u16D6\u16B1",
      "format.oldschool": "\u16A9\u16DA\u16DE\u16EB\u16CB\u16B3\u16BB\u16A9\u16A9\u16DA\u16EB93/94",
      "format.premodern": "\u16C8\u16B1\u16D6\u16D7\u16A9\u16DE\u16D6\u16B1\u16BE",
      "format.predh": "\u16C8\u16B1\u16D6\u16DE\u16BB",
      "format.tlr": "\u16CF\u16C1\u16BE\u16A3\u16EB\u16DA\u16E0\u16DE\u16D6\u16B1\u16CB\u16EC\u16B1\u16D6\u16D2\u16A9\u16B1\u16BE",
      "format.kitchen_table": "\u16B3\u16C1\u16CF\u16B3\u16BB\u16D6\u16BE\u16EB\u16CF\u16AA\u16D2\u16DA\u16D6",
      "format.kitchen_commander": "\u16B3\u16C1\u16CF\u16B3\u16BB\u16D6\u16BE\u16EB\u16B3\u16A9\u16D7\u16D7\u16AA\u16BE\u16DE\u16D6\u16B1",
      "game": "\u16B7\u16AA\u16D7\u16D6",
      "game.paper": "\u16C8\u16AA\u16C8\u16D6\u16B1",
      "game.mtgo": "\u16D7\u16AA\u16B7\u16C1\u16B3\u16EB\u16A9\u16BE\u16DA\u16C1\u16BE\u16D6",
      "game.arena": "\u16AA\u16B1\u16D6\u16BE\u16AA",
      "group-by": "\u16B7\u16B1\u16A9\u16A2\u16C8\u16EB\u16D2\u16A3",
      "import": "\u16C1\u16D7\u16C8\u16A9\u16B1\u16CF",
      "keyword": "\u16B3\u16D6\u16A3\u16B9\u16A9\u16B1\u16DE",
      "keyword.none": "\u16BE\u16A9\u16EB\u16B3\u16D6\u16A3\u16B9\u16A9\u16B1\u16DE\u16CB",
      "language": "\u16DA\u16AA\u16DD\u16A2\u16AA\u16B7\u16D6",
      "lang.en": "\u16D6\u16DD\u16DA\u16C1\u16CB\u16BB",
      "lang.es": "\u16CB\u16C8\u16AA\u16BE\u16C1\u16CB\u16BB",
      "lang.fr": "\u16A0\u16B1\u16D6\u16BE\u16B3\u16BB",
      "lang.de": "\u16B7\u16D6\u16B1\u16D7\u16AA\u16BE",
      "lang.it": "\u16C1\u16CF\u16AA\u16DA\u16C1\u16AA\u16BE",
      "lang.pt": "\u16C8\u16A9\u16B1\u16CF\u16A2\u16B7\u16A2\u16D6\u16CB\u16D6",
      "lang.ko": "\u16B3\u16A9\u16B1\u16E0\u16BE",
      "lang.ja": "\u16C4\u16AA\u16C8\u16AA\u16BE\u16D6\u16CB\u16D6",
      "lang.ru": "\u16B1\u16A2\u16CB\u16CB\u16C1\u16AA\u16BE",
      "lang.zhs": "\u16CB\u16C1\u16D7\u16C8\u16DA\u16C1\u16A0\u16C1\u16D6\u16DE\u16EB\u16B3\u16BB\u16C1\u16BE\u16D6\u16CB\u16D6",
      "lang.zht": "\u16CF\u16B1\u16AA\u16DE\u16C1\u16CF\u16C1\u16A9\u16BE\u16AA\u16DA\u16EB\u16B3\u16BB\u16C1\u16BE\u16D6\u16CB\u16D6",
      "lang.he": "\u16BB\u16D6\u16D2\u16B1\u16D6\u16B9",
      "lang.la": "\u16DA\u16AA\u16CF\u16C1\u16BE",
      "lang.grc": "\u16AA\u16BE\u16B3\u16C1\u16D6\u16BE\u16CF\u16EB\u16B7\u16B1\u16D6\u16D6\u16B3",
      "lang.ar": "\u16AA\u16B1\u16AA\u16D2\u16C1\u16B3",
      "lang.sa": "\u16CB\u16AA\u16BE\u16CB\u16B3\u16B1\u16C1\u16CF",
      "lang.ph": "\u16A0\u16A3\u16B1\u16D6\u16C9\u16C1\u16AA\u16BE",
      "lang.qya": "\u16B3\u16B9\u16D6\u16BE\u16A3\u16AA",
      "lang.dw": "\u16B3\u16BB\u16A2\u16CB\u16DE\u16A2\u16DA",
      "lang.tlh": "\u16B3\u16DA\u16C1\u16DD\u16A9\u16BE",
      "mana-value": "\u16D7\u16AA\u16BE\u16AA\u16EB\u16A0\u16AA\u16DA\u16A2\u16D6",
      "mana-value.none": "\u16BE\u16A9\u16EB\u16D7\u16AA\u16BE\u16AA\u16EB\u16B3\u16A9\u16E5",
      "mtg.land": "\u16DA\u16AA\u16BE\u16DE",
      "mtg.ravnica-guild": "\u16B1\u16AA\u16A0\u16BE\u16C1\u16B3\u16AA\u16EB\u16B7\u16A2\u16C1\u16DA\u16DE",
      "mtg.azorius": "\u16AA\u16CB\u16A9\u16B1\u16C1\u16A2\u16CB",
      "mtg.dimir": "\u16DE\u16C1\u16D7\u16C1\u16B1",
      "mtg.rakdos": "\u16B1\u16AA\u16B3\u16DE\u16A9\u16CB",
      "mtg.gruul": "\u16B7\u16B1\u16A2\u16A2\u16DA",
      "mtg.selesnya": "\u16CB\u16D6\u16DA\u16D6\u16CB\u16BE\u16A3\u16AA",
      "mtg.orzhov": "\u16A9\u16B1\u16CB\u16BB\u16A9\u16A0",
      "mtg.izzet": "\u16C1\u16CB\u16CB\u16D6\u16CF",
      "mtg.golgari": "\u16B7\u16A9\u16DA\u16B7\u16AA\u16B1\u16C1",
      "mtg.boros": "\u16D2\u16A9\u16B1\u16A9\u16CB",
      "mtg.simic": "\u16CB\u16C1\u16D7\u16C1\u16B3",
      "mtg.strixhaven-college": "\u16E5\u16B1\u16C1\u16C9\u16BB\u16AA\u16A0\u16D6\u16BE\u16EB\u16B3\u16A9\u16DA\u16DA\u16D6\u16B7\u16D6",
      "mtg.silverquill": "\u16CB\u16C1\u16DA\u16A0\u16D6\u16B1\u16B3\u16B9\u16C1\u16DA\u16DA",
      "mtg.prismari": "\u16C8\u16B1\u16C1\u16CB\u16D7\u16AA\u16B1\u16C1",
      "mtg.witherbloom": "\u16B9\u16C1\u16A6\u16D6\u16B1\u16D2\u16DA\u16A9\u16A9\u16D7",
      "mtg.lorehold": "\u16DA\u16A9\u16B1\u16D6\u16BB\u16A9\u16DA\u16DE",
      "mtg.quandrix": "\u16B3\u16B9\u16AA\u16BE\u16DE\u16B1\u16C1\u16C9",
      "mtg.hexhaven-college": "\u16BB\u16D6\u16C9\u16BB\u16AA\u16A0\u16D6\u16BE\u16EB\u16B3\u16A9\u16DA\u16DA\u16D6\u16B7\u16D6",
      "mtg.fatehold": "\u16A0\u16AA\u16CF\u16D6\u16BB\u16A9\u16DA\u16DE",
      "mtg.theorix": "\u16A6\u16D6\u16A9\u16B1\u16C1\u16C9",
      "mtg.stingerquill": "\u16E5\u16C1\u16DD\u16D6\u16B1\u16B3\u16B9\u16C1\u16DA\u16DA",
      "mtg.konstrari": "\u16B3\u16A9\u16BE\u16E5\u16B1\u16AA\u16B1\u16C1",
      "mtg.vigorbloom": "\u16A0\u16C1\u16B7\u16A9\u16B1\u16D2\u16DA\u16A9\u16A9\u16D7",
      "mtg.alara-shard": "\u16AA\u16DA\u16AA\u16B1\u16AA\u16EB\u16CB\u16BB\u16AA\u16B1\u16DE",
      "mtg.esper": "\u16D6\u16CB\u16C8\u16D6\u16B1",
      "mtg.grixis": "\u16B7\u16B1\u16C1\u16C9\u16C1\u16CB",
      "mtg.jund": "\u16C4\u16A2\u16BE\u16DE",
      "mtg.naya": "\u16BE\u16AA\u16A3\u16AA",
      "mtg.bant": "\u16D2\u16AA\u16BE\u16CF",
      "mtg.new-capenna-family": "\u16BE\u16D6\u16B9\u16EB\u16B3\u16AA\u16C8\u16D6\u16BE\u16BE\u16AA\u16EB\u16A0\u16AA\u16D7\u16C1\u16DA\u16A3",
      "mtg.obscura": "\u16A9\u16D2\u16CB\u16B3\u16A2\u16B1\u16AA",
      "mtg.maestros": "\u16D7\u16AA\u16D6\u16E5\u16B1\u16A9\u16CB",
      "mtg.riveteers": "\u16B1\u16C1\u16A0\u16D6\u16CF\u16D6\u16D6\u16B1\u16CB",
      "mtg.cabaretti": "\u16B3\u16AA\u16D2\u16AA\u16B1\u16D6\u16CF\u16CF\u16C1",
      "mtg.brokers": "\u16D2\u16B1\u16A9\u16B3\u16D6\u16B1\u16CB",
      "mtg.tarkir-clan": "\u16CF\u16AA\u16B1\u16B3\u16C1\u16B1\u16EB\u16B3\u16DA\u16AA\u16BE",
      "mtg.abzan": "\u16AA\u16D2\u16CB\u16AA\u16BE",
      "mtg.jeskai": "\u16C4\u16D6\u16CB\u16B3\u16AA\u16C1",
      "mtg.sultai": "\u16CB\u16A2\u16DA\u16CF\u16AA\u16C1",
      "mtg.mardu": "\u16D7\u16AA\u16B1\u16DE\u16A2",
      "mtg.temur": "\u16CF\u16D6\u16D7\u16A2\u16B1",
      "mtg.ikoria-triome": "\u16C1\u16B3\u16A9\u16B1\u16C1\u16AA\u16EB\u16CF\u16B1\u16C1\u16A9\u16D7\u16D6",
      "mtg.indatha": "\u16C1\u16BE\u16DE\u16AA\u16A6\u16AA",
      "mtg.raugrin": "\u16B1\u16AA\u16A2\u16B7\u16B1\u16C1\u16BE",
      "mtg.zagoth": "\u16CB\u16AA\u16B7\u16A9\u16A6",
      "mtg.savai": "\u16CB\u16AA\u16A0\u16AA\u16C1",
      "mtg.ketria": "\u16B3\u16D6\u16CF\u16B1\u16C1\u16AA",
      "mtg.apocalypse-wedge": "\u16AA\u16C8\u16A9\u16B3\u16AA\u16DA\u16A3\u16C8\u16CB\u16D6\u16EB\u16B9\u16D6\u16DE\u16B7\u16D6",
      "mtg.necra": "\u16BE\u16D6\u16B3\u16B1\u16AA",
      "mtg.raka": "\u16B1\u16AA\u16B3\u16AA",
      "mtg.ana": "\u16AA\u16BE\u16AA",
      "mtg.dega": "\u16DE\u16D6\u16B7\u16AA",
      "mtg.ceta": "\u16B3\u16D6\u16CF\u16AA",
      "mtg.artifice": "\u16AA\u16B1\u16CF\u16C1\u16A0\u16C1\u16B3\u16D6",
      "mtg.aggression": "\u16AA\u16B7\u16B7\u16B1\u16D6\u16CB\u16CB\u16C1\u16A9\u16BE",
      "mtg.chaos": "\u16B3\u16BB\u16AA\u16A9\u16CB",
      "mtg.altruism": "\u16AA\u16DA\u16CF\u16B1\u16A2\u16C1\u16CB\u16D7",
      "mtg.growth": "\u16B7\u16B1\u16A9\u16B9\u16A6",
      "mtg.nephilim": "\u16BE\u16D6\u16A0\u16C1\u16DA\u16C1\u16D7",
      "mtg.yore-tiller": "\u16A3\u16A9\u16B1\u16D6\u16EB\u16CF\u16C1\u16DA\u16DA\u16D6\u16B1",
      "mtg.glint-eye": "\u16B7\u16DA\u16C1\u16BE\u16CF\u16EB\u16D6\u16A3\u16D6",
      "mtg.dune-brood": "\u16DE\u16A2\u16BE\u16D6\u16EB\u16D2\u16B1\u16A9\u16A9\u16DE",
      "mtg.ink-treader": "\u16C1\u16BE\u16B3\u16EB\u16CF\u16B1\u16E0\u16DE\u16D6\u16B1",
      "mtg.witch-maw": "\u16B9\u16C1\u16CF\u16B3\u16BB\u16EB\u16D7\u16AA\u16B9",
      "new-deck": "\u16BE\u16D6\u16B9\u16EB\u16DE\u16D6\u16B3",
      "name": "\u16BE\u16AA\u16D7\u16D6",
      "name-overlays": "\u16BE\u16AA\u16D7\u16D6\u16EB\u16A9\u16A0\u16D6\u16B1\u16DA\u16AA\u16A3\u16CB",
      "name-overlays.desc": "\u16CB\u16BB\u16A9\u16B9\u16EB\u16B3\u16AA\u16B1\u16DE\u16EB\u16BE\u16AA\u16D7\u16D6\u16CB\u16EB\u16B9\u16BB\u16D6\u16B1\u16D6\u16EB\u16A6\u16D6\u16EB\u16B3\u16AA\u16B1\u16DE\u16EB\u16BE\u16AA\u16D7\u16D6\u16EB\u16C1\u16CB\u16EB\u16BE\u16A9\u16CF\u16EB\u16A0\u16C1\u16CB\u16C1\u16D2\u16DA\u16D6",
      "none": "\u16BE\u16A9\u16BE\u16D6",
      "number": "\u16BE\u16A2\u16D7\u16D2\u16D6\u16B1",
      "order-by": "\u16A9\u16B1\u16DE\u16D6\u16B1\u16EB\u16D2\u16A3",
      "price": "\u16C8\u16B1\u16C1\u16B3\u16D6",
      "price.usd": "\u16C8\u16B1\u16C1\u16B3\u16D6\u16EB\u16A2\u16CB\u16DE",
      "price.eur": "\u16C8\u16B1\u16C1\u16B3\u16D6\u16EB\u16D6\u16A2\u16B1",
      "price.tix": "\u16C8\u16B1\u16C1\u16B3\u16D6\u16EB\u16CF\u16C1\u16C9",
      "print": "\u16C8\u16B1\u16C1\u16BE\u16CF\u16C1\u16DD",
      "print.find": "\u16A0\u16C1\u16BE\u16DE\u16EB\u16C8\u16B1\u16C1\u16BE\u16CF\u16C1\u16DD\u16CB",
      "print.clear": "\u16B1\u16D6\u16CB\u16D6\u16CF\u16EB\u16C8\u16B1\u16C1\u16BE\u16CF\u16C1\u16DD",
      "quantity": "\u16B3\u16B9\u16AA\u16BE\u16CF\u16C1\u16CF\u16A3",
      "quantity.increment": "\u16C1\u16BE\u16B3\u16B1\u16E0\u16CB\u16D6\u16EB\u16B3\u16B9\u16AA\u16BE\u16CF\u16C1\u16CF\u16A3",
      "quantity.decrement": "\u16DE\u16D6\u16B3\u16B1\u16E0\u16CB\u16D6\u16EB\u16B3\u16B9\u16AA\u16BE\u16CF\u16C1\u16CF\u16A3",
      "rank": "\u16B1\u16AA\u16BE\u16B3",
      "rank.edhrec": "\u16B1\u16AA\u16BE\u16B3\u16EB\u16D6\u16DE\u16BB\u16B1\u16D6\u16B3",
      "rank.penny": "\u16B1\u16AA\u16BE\u16B3\u16EB\u16C8\u16D6\u16BE\u16BE\u16A3\u16EB\u16DE\u16B1\u16E0\u16DE\u16A0\u16A2\u16DA",
      "rarity": "\u16B1\u16AA\u16B1\u16C1\u16CF\u16A3",
      "rarity.common": "\u16B3\u16A9\u16D7\u16D7\u16A9\u16BE",
      "rarity.uncommon": "\u16A2\u16BE\u16B3\u16A9\u16D7\u16D7\u16A9\u16BE",
      "rarity.rare": "\u16B1\u16AA\u16B1\u16D6",
      "rarity.mythic": "\u16D7\u16A3\u16A6\u16C1\u16B3\u16EB\u16B1\u16AA\u16B1\u16D6",
      "rarity.special": "\u16CB\u16C8\u16D6\u16B3\u16C1\u16AA\u16DA",
      "rarity.bonus": "\u16D2\u16A9\u16BE\u16A2\u16CB",
      "search": "\u16CB\u16E0\u16B1\u16B3\u16BB",
      "search.reset": "\u16B1\u16D6\u16CB\u16D6\u16CF\u16EB\u16CB\u16E0\u16B1\u16B3\u16BB",
      "search.clear": "\u16B3\u16DA\u16E0\u16B1\u16EB\u16CB\u16E0\u16B1\u16B3\u16BB",
      "set": "\u16CB\u16D6\u16CF",
      "show-quantity": "\u16CB\u16BB\u16A9\u16B9\u16EB\u16B3\u16B9\u16AA\u16BE\u16CF\u16C1\u16CF\u16C1\u16D6\u16CB",
      "show-quantity.desc": "\u16B3\u16A9\u16DA\u16DA\u16AA\u16C8\u16CB\u16D6\u16EB\u16D7\u16A2\u16DA\u16CF\u16C1\u16C8\u16DA\u16D6\u16EB\u16B3\u16AA\u16B1\u16DE\u16CB\u16EB\u16C1\u16BE\u16CF\u16A9\u16EB\u16A9\u16BE\u16D6\u16EB\u16AA\u16BE\u16DE\u16EB\u16CB\u16BB\u16A9\u16B9\u16EB\u16AA\u16EB\u16B3\u16A9\u16A2\u16BE\u16CF",
      "tag": "\u16CF\u16AA\u16B7",
      "tag.none": "\u16A2\u16BE\u16CF\u16AA\u16B7\u16B7\u16D6\u16DE",
      "tag.add": "\u16AA\u16DE\u16DE\u16EB\u16AA\u16EB\u16CF\u16AA\u16B7",
      "tags": "\u16CF\u16AA\u16B7\u16CB",
      "type": "\u16CF\u16A3\u16C8\u16D6",
      "type.all-creature": "\u16AA\u16DA\u16DA\u16EB\u16B3\u16B1\u16E0\u16CF\u16A2\u16B1\u16D6\u16EB\u16CF\u16A3\u16C8\u16D6\u16CB",
      "type.all-land": "\u16AA\u16DA\u16DA\u16EB\u16DA\u16AA\u16BE\u16DE\u16EB\u16CF\u16A3\u16C8\u16D6\u16CB",
      "type.primary": "\u16C8\u16B1\u16C1\u16D7\u16AA\u16B1\u16A3\u16EB\u16CF\u16A3\u16C8\u16D6",
      "type.sub": "\u16CB\u16A2\u16D2\u16CF\u16A3\u16C8\u16D6",
      "unknown": "\u16A2\u16BE\u16B3\u16BE\u16A9\u16B9\u16BE",
      "unspecified": "\u16A2\u16BE\u16CB\u16C8\u16D6\u16B3\u16C1\u16A0\u16C1\u16D6\u16DE",
      "zone": "\u16CB\u16A9\u16BE\u16D6",
      "zone.vanguard": "\u16A0\u16AA\u16DD\u16A2\u16AA\u16B1\u16DE",
      "zone.conspiracy": "\u16B3\u16A9\u16BE\u16CB\u16C8\u16C1\u16B1\u16AA\u16B3\u16A3",
      "zone.hero": "\u16BB\u16D6\u16B1\u16A9",
      "zone.cmdr": "\u16A2\u16CB\u16D2\u16AA\u16DE",
      "zone.oathbreaker": "\u16A9\u16AA\u16A6\u16D2\u16B1\u16E0\u16B3\u16D6\u16B1",
      "zone.cmpn": "\u16B3\u16A9\u16D7\u16C8\u16AA\u16BE\u16C1\u16A9\u16BE",
      "zone.main": "\u16DE\u16D6\u16B3",
      "zone.sb": "\u16CB\u16C1\u16DE\u16D6\u16D2\u16A9\u16AA\u16B1\u16DE",
      "zone.stickers": "\u16E5\u16C1\u16B3\u16D6\u16B1\u16EB\u16DE\u16D6\u16B3",
      "zone.attractions": "\u16AA\u16CF\u16CF\u16B1\u16AA\u16B3\u16CF\u16C1\u16A9\u16BE\u16EB\u16DE\u16D6\u16B3",
      "zone.contraptions": "\u16B3\u16A9\u16BE\u16CF\u16B1\u16AA\u16C8\u16CF\u16C1\u16A9\u16BE\u16EB\u16DE\u16D6\u16B3",
      "zone.planar": "\u16C8\u16DA\u16AA\u16BE\u16AA\u16B1\u16EB\u16DE\u16D6\u16B3",
      "zone.schemes": "\u16CB\u16B3\u16BB\u16D6\u16D7\u16D6\u16EB\u16DE\u16D6\u16B3",
      "zone.tokens": "\u16CF\u16A9\u16B3\u16D6\u16BE\u16CB",
      "zone.mb": "\u16D7\u16AA\u16A3\u16D2\u16D6\u16D2\u16A9\u16AA\u16B1\u16DE",
      "zone.ab": "\u16AA\u16B3\u16B3\u16B9\u16C1\u16B1\u16D6\u16D2\u16A9\u16AA\u16B1\u16DE"
    };
  }
});

// localisation/klingon.ts
var tlh;
var init_klingon = __esm({
  "localisation/klingon.ts"() {
    tlh = {
      "artist": "mIllogh chenmoHwI'",
      "artist.none": "mIllogh pagh",
      "by-zone": "mIchmey",
      "card-name": "nav pong",
      "collector-number": "boSwI' mI'",
      "color": "nguv",
      "color-identity": "nguv ngu'ghach",
      "color.c": "nguv Hutlh",
      "color.w": "chIS",
      "color.u": "SuD",
      "color.b": "qIj",
      "color.r": "Doq",
      "color.g": "tI nguv",
      "color.wu": "chIS SuD je",
      "color.ub": "SuD qIj je",
      "color.br": "qIj Doq je",
      "color.rg": "Doq tI nguv je",
      "color.gw": "tI nguv chIS je",
      "color.wb": "chIS qIj je",
      "color.ur": "SuD Doq je",
      "color.bg": "qIj tI nguv je",
      "color.rw": "Doq chIS je",
      "color.gu": "tI nguv SuD je",
      "color.wub": "chIS, SuD qIj je",
      "color.ubr": "SuD, qIj Doq je",
      "color.brg": "qIj, Doq tI nguv je",
      "color.rgw": "Doq, tI nguv chIS je",
      "color.gwu": "tI nguv, chIS SuD je",
      "color.wbg": "chIS, qIj tI nguv je",
      "color.urw": "SuD, Doq chIS je",
      "color.bgu": "qIj, tI nguv SuD je",
      "color.rwb": "Doq, chIS qIj je",
      "color.gur": "tI nguv, SuD Doq je",
      "color.ubrg": "chISbe'",
      "color.brgw": "SuDbe'",
      "color.rgwu": "qIjbe'",
      "color.gwub": "Doqbe'",
      "color.wubr": "tI nguv Hutlh",
      "color.wubrg": "vagh nguv",
      "color.gold": "SuD boch",
      "color.pink": "Doq wov",
      "compact-mode": "mach mIw",
      "compact-mode.desc": "Hoch nav rap lurgh yIlan, ghItlh Sav'eghchugh je",
      "condition": "Dotlh",
      "cond.nm": "chu' rur",
      "cond.sl": "loQ lo'lu'pu'",
      "cond.mp": "lo'lu'pu'",
      "cond.hp": "lo'qu'lu'pu'",
      "delete": "Qaw'",
      "error.card.unavailable": "{game}Daq nav'vam Dalo'laHbe'",
      "error.card.banned": "{format}Daq nav'vam ghImlu'pu'",
      "error.card.not-legal": "{format}Daq nav'vam chaw'be'lu'",
      "error.deck.too-few-cards": "{format}Daq {min} nav ghajnIS navmeylIj",
      "error.deck.too-many-cards": "{format}Daq {max} nav law' ghajlaHbe' navmeylIj",
      "error.zone.too-few-cards": "{min} nav ghajnIS {zone}lIj",
      "error.zone.too-many-cards": "{max} nav law' ghajlaHbe' {zone}lIj",
      "export": "ngeH",
      "finish": "rItlh",
      "fin.nf": "bochbe'",
      "fin.f": "boch",
      "fin.et": "ghItlhlu'pu'",
      "format": "mIw",
      "format.standard": "motlh",
      "format.future": "pIq motlh",
      "format.historic": "qun",
      "format.timeless": "poH Hutlh",
      "format.gladiator": "Hay'wI'",
      "format.pioneer": "wa'DIch ghoSwI'",
      "format.modern": "chu'",
      "format.legacy": "lurDech",
      "format.pauper": "Huch HutlhwI'",
      "format.vintage": "ngo'qu'",
      "format.penny": "Huch mach ghIjwI'",
      "format.commander": "ra'wI' (EDH)",
      "format.oathbreaker": "lay'Ha'wI'",
      "format.standard_brawl": "Suv motlh",
      "format.brawl": "Suv",
      "format.competitive_brawl": "ghoHmeH Suv",
      "format.alchemy": "Hap choHwI'",
      "format.pauper_commander": "Huch HutlhwI' ra'wI'",
      "format.duel": "Hay' ra'wI'",
      "format.oldschool": "DuSaQ ngo' 93/94",
      "format.premodern": "chu'pa'",
      "format.predh": "pIrIDeH",
      "format.tlr": "DevwI'pu' mach: boghqa'pu'",
      "format.kitchen_table": "vutpa' raS",
      "format.kitchen_commander": "vutpa' ra'wI'",
      "game": "Quj",
      "game.paper": "nav",
      "game.mtgo": "'IDnar De'wI'Daq",
      "game.arena": "'arIna'",
      "group-by": "ghom yIchenmoH",
      "import": "Hev",
      "keyword": "mu' potlh",
      "keyword.none": "mu' potlh pagh",
      "language": "Hol",
      "lang.en": "DIvI' Hol",
      "lang.es": "'eSpanya' Hol",
      "lang.fr": "vIraS Hol",
      "lang.de": "DoyIchlan Hol",
      "lang.it": "'Italya' Hol",
      "lang.pt": "potughal Hol",
      "lang.ko": "qorIya' Hol",
      "lang.ja": "nIpon Hol",
      "lang.ru": "roSya' Hol",
      "lang.zhs": "jungwoq Hol nap",
      "lang.zht": "jungwoq Hol ngo'",
      "lang.he": "'IvrIt Hol",
      "lang.la": "latIn Hol",
      "lang.grc": "'elInIq Hol ngo'",
      "lang.ar": "'arabIy Hol",
      "lang.sa": "SanSIqrIt Hol",
      "lang.ph": "vIrIqSIy Hol",
      "lang.qya": "qenya' Hol",
      "lang.dw": "nuv run Hol",
      "lang.tlh": "tlhIngan Hol",
      "mana-value": "HoS mI'",
      "mana-value.none": "HoS DIlbe'lu'",
      "mtg.land": "puH",
      "mtg.ravnica-guild": "ravnIqa' yej",
      "mtg.azorius": "'aSorIyuS",
      "mtg.dimir": "DImIr",
      "mtg.rakdos": "raqDoS",
      "mtg.gruul": "ghurul",
      "mtg.selesnya": "SeleSnIya'",
      "mtg.orzhov": "'orjov",
      "mtg.izzet": "'ISet",
      "mtg.golgari": "gholgharIy",
      "mtg.boros": "boroS",
      "mtg.simic": "SImIq",
      "mtg.strixhaven-college": "SItrIqSeyven DuSaQ",
      "mtg.silverquill": "SIlvIrqIl",
      "mtg.prismari": "pIrISmarIy",
      "mtg.witherbloom": "wIDerbIlum",
      "mtg.lorehold": "lorhol",
      "mtg.quandrix": "qanDIrIq",
      "mtg.hexhaven-college": "HeqSeyven DuSaQ",
      "mtg.fatehold": "veytHol",
      "mtg.theorix": "tIy'orIq",
      "mtg.stingerquill": "SItIngerqIl",
      "mtg.konstrari": "qonSItrarIy",
      "mtg.vigorbloom": "vIghorbIlum",
      "mtg.alara-shard": "'alara' 'ay'",
      "mtg.esper": "'eSper",
      "mtg.grixis": "ghIrIqSIS",
      "mtg.jund": "jun",
      "mtg.naya": "naya'",
      "mtg.bant": "ban",
      "mtg.new-capenna-family": "qapenna' chu' qorDu'",
      "mtg.obscura": "'obSIqura'",
      "mtg.maestros": "may'eStIroS",
      "mtg.riveteers": "rIvItIrIy",
      "mtg.cabaretti": "qabaretIy",
      "mtg.brokers": "boroqerS",
      "mtg.tarkir-clan": "tarqIr tuq",
      "mtg.abzan": "'abSan",
      "mtg.jeskai": "jeSqay",
      "mtg.sultai": "Sultay",
      "mtg.mardu": "marDu'",
      "mtg.temur": "temur",
      "mtg.ikoria-triome": "'IqorIya' wej ghom",
      "mtg.indatha": "'InDatHa'",
      "mtg.raugrin": "rawghIrIn",
      "mtg.zagoth": "Saghot",
      "mtg.savai": "Savay",
      "mtg.ketria": "qetrIya'",
      "mtg.apocalypse-wedge": "'apoqalIpS 'ay'",
      "mtg.necra": "neqra'",
      "mtg.raka": "raqa'",
      "mtg.ana": "'ana'",
      "mtg.dega": "Dega'",
      "mtg.ceta": "Seta'",
      "mtg.artifice": "chenmoHghach",
      "mtg.aggression": "HIvghach",
      "mtg.chaos": "mIS",
      "mtg.altruism": "latlh QaHghach",
      "mtg.growth": "nenghach",
      "mtg.nephilim": "nevIlIm",
      "mtg.yore-tiller": "yor-tIlIr",
      "mtg.glint-eye": "ghIlIn-'ay'",
      "mtg.dune-brood": "Dun-buruD",
      "mtg.ink-treader": "'Inq-tIreDer",
      "mtg.witch-maw": "wIch-maw'",
      "new-deck": "navmey chu'",
      "name": "pong",
      "name-overlays": "pongmey yI'agh",
      "name-overlays.desc": "nav pong yI'agh, nav pong leghlaHbe'lu'DI'",
      "none": "pagh",
      "number": "mI'",
      "order-by": "mIr yIchenmoH",
      "price": "Huch",
      "price.usd": "Huch - USD",
      "price.eur": "Huch - EUR",
      "price.tix": "Huch - TIX",
      "print": "ghItlh",
      "print.find": "ghItlhmey yItu'",
      "print.clear": "ghItlh yIchenmoHqa'",
      "quantity": "'ar",
      "quantity.increment": "'ar yIghur",
      "quantity.decrement": "'ar yInup",
      "rank": "patlh",
      "rank.edhrec": "patlh - EDHREC",
      "rank.penny": "patlh - Huch mach ghIjwI'",
      "rarity": "pIjghach",
      "rarity.common": "motlh",
      "rarity.uncommon": "motlhbe'",
      "rarity.rare": "pIjbe'",
      "rarity.mythic": "pIjbe'qu'",
      "rarity.special": "le'",
      "rarity.bonus": "nob",
      "search": "nej",
      "search.reset": "nej yIchenmoHqa'",
      "search.clear": "nej yIQaw'",
      "set": "ghom",
      "show-quantity": "'ar yI'agh",
      "show-quantity.desc": "navmey rap tlhej wa' yImuv 'ej mI' yI'agh",
      "tag": "per",
      "tag.none": "perbe'lu'pu'",
      "tag.add": "per yIchel",
      "tags": "permey",
      "type": "Segh",
      "type.all-creature": "Hoch Ha'DIbaH Seghmey",
      "type.all-land": "Hoch puH Seghmey",
      "type.primary": "Segh wa'DIch",
      "type.sub": "Segh mach",
      "unknown": "Sovbe'lu'",
      "unspecified": "ngu'be'lu'",
      "zone": "mIch",
      "zone.vanguard": "wa'DIch yo'",
      "zone.conspiracy": "pegh nab",
      "zone.hero": "SuvwI' quv",
      "zone.cmdr": "ra'wI'",
      "zone.oathbreaker": "lay'Ha'wI'",
      "zone.cmpn": "jup",
      "zone.main": "navmey",
      "zone.sb": "retlh navmey",
      "zone.stickers": "per navmey",
      "zone.attractions": "lopmeH navmey",
      "zone.contraptions": "jan navmey",
      "zone.planar": "qo' navmey",
      "zone.schemes": "nab navmey",
      "zone.tokens": "navmey ngeb",
      "zone.mb": "chaq navmey",
      "zone.ab": "SuqmeH navmey"
    };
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
function l10n_attributes(key) {
  if (!key) return {};
  return {
    data_l10n: key,
    lang: Language.detect_font(localise(key))?.code()
  };
}
function l10n_value_attributes(key) {
  if (!key) return {};
  const value = localise(key);
  return {
    value,
    data_l10n_value: key,
    lang: Language.detect_font(value)?.code()
  };
}
function set_l10n_value(input, key, fallback = "") {
  const value = localise(key);
  const lang = Language.detect_font(value);
  if (value) {
    input.value = value;
    input.dataset.l10nValue = key;
  } else {
    input.value = fallback;
    delete input.dataset.l10nValue;
  }
  if (lang) {
    input.setAttribute("lang", lang.code());
  } else {
    input.removeAttribute("lang");
  }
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
    init_english();
    init_spanish();
    init_french();
    init_german();
    init_italian();
    init_portuguese();
    init_korean();
    init_japanese();
    init_traditional_chinese();
    init_simplified_chinese();
    init_russian();
    init_hebrew();
    init_latin();
    init_ancient_greek();
    init_arabic();
    init_sanskrit();
    init_phyrexian();
    init_quenya();
    init_dwarvish();
    init_klingon();
    CURRENT_LANGUAGE = Language.DEFAULT;
    change_language(Language.DEFAULT);
  }
});

// color-set.ts
var ColorSet;
var init_color_set = __esm({
  "color-set.ts"() {
    init_types();
    init_language();
    init_localisation();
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
        bgruw: new _ColorSet(["W", "U", "B", "R", "G"]),
        gold: new _ColorSet([]),
        pink: new _ColorSet([])
      };
      static from(colors) {
        if (colors instanceof _ColorSet) return colors;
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
        name = name.toLowerCase().replaceAll(/[^a-z]/g, "");
        const named_color = {
          "c": this.colors.c,
          "colorless": this.colors.c,
          "colourless": this.colors.c,
          "white": this.colors.w,
          "blue": this.colors.u,
          "black": this.colors.b,
          "red": this.colors.r,
          "green": this.colors.g,
          "azorius": this.colors.uw,
          "dimir": this.colors.bu,
          "rakdos": this.colors.br,
          "gruul": this.colors.gr,
          "selesnya": this.colors.gw,
          "orzhov": this.colors.bw,
          "izzet": this.colors.ru,
          "golgari": this.colors.bg,
          "boros": this.colors.rw,
          "simic": this.colors.gu,
          "fatehold": this.colors.uw,
          "theorix": this.colors.bu,
          "stingerquill": this.colors.br,
          "konstrari": this.colors.gr,
          "vigorbloom": this.colors.gw,
          "silverquill": this.colors.bw,
          "prismari": this.colors.ru,
          "witherbloom": this.colors.bg,
          "lorehold": this.colors.rw,
          "quandrix": this.colors.gu,
          "esper": this.colors.buw,
          "grixis": this.colors.bru,
          "jund": this.colors.bgr,
          "naya": this.colors.grw,
          "bant": this.colors.guw,
          "obscura": this.colors.buw,
          "maestros": this.colors.bru,
          "riveteers": this.colors.bgr,
          "cabaretti": this.colors.grw,
          "brokers": this.colors.guw,
          "abzan": this.colors.bgw,
          "jeskai": this.colors.ruw,
          "sultai": this.colors.bgu,
          "mardu": this.colors.brw,
          "temur": this.colors.gru,
          "indatha": this.colors.bgw,
          "raugrin": this.colors.ruw,
          "zagoth": this.colors.bgu,
          "savai": this.colors.brw,
          "ketria": this.colors.gru,
          "necra": this.colors.bgw,
          "raka": this.colors.ruw,
          "ana": this.colors.bgu,
          "dega": this.colors.brw,
          "ceta": this.colors.gru,
          "artifice": this.colors.bruw,
          "aggression": this.colors.bgru,
          "chaos": this.colors.bgrw,
          "altruism": this.colors.gruw,
          "growth": this.colors.bguw,
          "yoretiller": this.colors.bruw,
          "glinteye": this.colors.bgru,
          "dunebrood": this.colors.bgrw,
          "inktreader": this.colors.gruw,
          "witchmaw": this.colors.bguw,
          "nonwhite": this.colors.bgru,
          "nonblue": this.colors.bgrw,
          "nonblack": this.colors.gruw,
          "nonred": this.colors.bguw,
          "nongreen": this.colors.bruw,
          "allcolor": this.colors.bgruw,
          "allcolour": this.colors.bgruw,
          "allcolors": this.colors.bgruw,
          "allcolours": this.colors.bgruw,
          "fivecolor": this.colors.bgruw,
          "fivecolour": this.colors.bgruw,
          "fivecolors": this.colors.bgruw,
          "fivecolours": this.colors.bgruw,
          "rainbow": this.colors.bgruw,
          "gold": this.colors.gold,
          "pink": this.colors.pink
        }[name.toLowerCase()];
        if (named_color) return named_color;
        const colors = name.toUpperCase();
        if (/^[WUBRG]+$/.test(colors)) {
          return _ColorSet.from([...colors]);
        }
        return null;
      }
      static code(colors) {
        return colors.map((c) => c.toLowerCase()).filter((c) => COLORS.includes(c.toUpperCase())).sort().join("") || "c";
      }
      static index(colors) {
        const index = Object.values(_ColorSet.colors).indexOf(_ColorSet.from(colors));
        return index === -1 ? null : index;
      }
      code(include_funny = false) {
        if (include_funny) {
          return Object.entries(_ColorSet.colors).find(([_, value]) => value === this)[0];
        } else {
          return _ColorSet.code([...this]);
        }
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
      l10n() {
        switch (this) {
          case _ColorSet.colors.gold:
            return "color.gold";
          case _ColorSet.colors.pink:
            return "color.pink";
          default:
            return `color.${this.colors.join("").toLowerCase() || "c"}`;
        }
      }
      name(language = Language.DEFAULT) {
        return localise(this.l10n(), language);
      }
      gradient() {
        switch (this) {
          case _ColorSet.colors.c:
            return ["var(--silver)"];
          case _ColorSet.colors.gold:
            return ["var(--gold)"];
          case _ColorSet.colors.pink:
            return ["var(--pink)"];
          default:
            return this.colors.map((c) => ({
              W: "var(--yellow)",
              U: "var(--blue)",
              B: "var(--purple)",
              R: "var(--red)",
              G: "var(--green)"
            })[c]);
        }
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
            return this.negate !== this.compare(colors.size);
          } else if (this.value === ColorSet.colors.gold) {
            const is_multi = colors.size >= 2;
            const is_gold = colors === ColorSet.colors.gold;
            return this.negate !== {
              "=": is_multi || is_gold,
              "!=": !is_multi && !is_gold,
              "<": !is_multi && !is_gold,
              ">": is_multi && !is_gold,
              "<=": true,
              ">=": is_multi || is_gold
            }[this.current_operator()];
          } else {
            return this.negate !== {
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

// range.ts
function exactly(n) {
  return n;
}
function at_least(n) {
  return [n, Infinity];
}
function range_min(range) {
  return (Array.isArray(range) ? range[0] : range) ?? 0;
}
function range_max(range) {
  return (Array.isArray(range) ? range[1] : range) ?? Infinity;
}
var init_range = __esm({
  "range.ts"() {
  }
});

// format.ts
var Format;
var init_format = __esm({
  "format.ts"() {
    init_designation();
    init_range();
    Format = class _Format extends Designation {
      static prefix = "format";
      static standard = new _Format("standard", { cards: at_least(60), sideboard_limit: 15, copy_limit: 4 });
      static future = new _Format("future", { cards: at_least(60), sideboard_limit: 15, copy_limit: 4 });
      static historic = new _Format("historic", { cards: at_least(60), sideboard_limit: 15, copy_limit: 4 });
      static timeless = new _Format("timeless", { cards: at_least(60), sideboard_limit: 15, copy_limit: 4 });
      static gladiator = new _Format("gladiator", { cards: exactly(100), sideboard_limit: 0, copy_limit: 1 });
      static pioneer = new _Format("pioneer", { cards: at_least(60), sideboard_limit: 15, copy_limit: 4 });
      static modern = new _Format("modern", { cards: at_least(60), sideboard_limit: 15, copy_limit: 4 });
      static legacy = new _Format("legacy", { cards: at_least(60), sideboard_limit: 15, copy_limit: 4 });
      static pauper = new _Format("pauper", { cards: at_least(60), sideboard_limit: 15, copy_limit: 4 });
      static vintage = new _Format("vintage", { cards: at_least(60), sideboard_limit: 15, copy_limit: 4 });
      static penny = new _Format("penny", { cards: at_least(60), sideboard_limit: 15, copy_limit: 4 });
      static commander = new _Format("commander", { cards: exactly(100), sideboard_limit: 0, copy_limit: 1, has_commander: true });
      static oathbreaker = new _Format("oathbreaker", { cards: exactly(60), sideboard_limit: 0, copy_limit: 1, has_oathbreaker: true, has_signature_spell: true });
      static standard_brawl = new _Format("standard_brawl", { cards: exactly(60), sideboard_limit: 0, copy_limit: 1, has_brawler: true });
      static brawl = new _Format("brawl", { cards: exactly(100), sideboard_limit: 0, copy_limit: 1, has_brawler: true });
      static competitive_brawl = new _Format("competitive_brawl", { cards: exactly(100), sideboard_limit: 0, copy_limit: 1, has_brawler: true });
      static alchemy = new _Format("alchemy", { cards: at_least(60), sideboard_limit: 15, copy_limit: 4 });
      static pauper_commander = new _Format("pauper_commander", { cards: exactly(100), sideboard_limit: 0, copy_limit: 1, has_commander: true });
      static duel = new _Format("duel", { cards: at_least(60), sideboard_limit: 15, copy_limit: 4, has_duel_commander: true });
      static oldschool = new _Format("oldschool", { cards: at_least(60), sideboard_limit: 15, copy_limit: 4 });
      static premodern = new _Format("premodern", { cards: at_least(60), sideboard_limit: 15, copy_limit: 4 });
      static predh = new _Format("predh", { cards: exactly(100), sideboard_limit: 0, copy_limit: 1, has_commander: true });
      static tlr = new _Format("tlr", { cards: at_least(60), sideboard_limit: 15, copy_limit: 4 });
      static kitchen_table = new _Format("kitchen_table", { cards: at_least(60), copy_limit: 4, has_scryfall_legality: false });
      static kitchen_commander = new _Format("kitchen_commander", { cards: exactly(100), copy_limit: 1, has_commander: true, has_scryfall_legality: false });
      cards;
      sideboard_limit = Infinity;
      copy_limit;
      has_commander = false;
      has_duel_commander = false;
      has_brawler = false;
      has_oathbreaker = false;
      has_signature_spell = false;
      has_scryfall_legality = true;
      constructor(code, format = {}) {
        super(code);
        Object.assign(this, format);
      }
      min_cards() {
        return range_min(this.cards);
      }
      max_cards() {
        return range_max(this.cards);
      }
      has_command_zone() {
        return this.has_commander || this.has_brawler || this.has_oathbreaker;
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
        return this.negate !== card.is_legal(this.value);
      }
      value_string() {
        return `${this.value.code().replaceAll(/_/g, "")}`;
      }
      to_string() {
        return this.value.has_scryfall_legality ? super.to_string() : null;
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
      static DEFAULT = _Game.paper;
      constructor(name, codes = [name.toLowerCase().replaceAll(/\s/g, "")]) {
        super(name, codes);
      }
      code() {
        return super.code();
      }
      is_default() {
        return this === _Game.DEFAULT;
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
        return this.negate !== card.is_available(this.value);
      }
    };
  }
});

// search/search-term/language-term.ts
var LanguageTerm;
var init_language_term = __esm({
  "search/search-term/language-term.ts"() {
    init_search_term();
    init_language();
    LanguageTerm = class _LanguageTerm extends SearchTerm {
      static keys = ["lang", "language"];
      static operators = [":", "="];
      static any() {
        return new _LanguageTerm(null);
      }
      static parse_value(value) {
        return Language.match(value);
      }
      value_string() {
        return `${this.value ?? "any"}`;
      }
      filter(card) {
        return this.negate !== (!this.value || this.value.code() === card.card.lang);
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
      value_string() {
        if (this.value instanceof RegExp) {
          return `/${this.value}/`;
        } else {
          return /\s/.test(this.value) ? `"${this.value}"` : `${this.value}`;
        }
      }
      static parse_value(value) {
        const regexp_match = value.match(/^\/(.+)\/$/);
        if (regexp_match) {
          return new RegExp(regexp_match[1], "gi");
        }
        return this.strip_quotes(value);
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
      constructor(value, operator = ":", negate = false, key, exact = false) {
        super(value, operator, negate, key);
        this.value = value;
        this.operator = operator;
        this.negate = negate;
        this.key = key;
        this.exact = exact;
      }
      value;
      operator;
      negate;
      key;
      exact;
      static keys = ["name"];
      value_string() {
        return `"${this.value}"`;
      }
      to_string() {
        if (this.exact) {
          return (this.negate ? "-!" : "!") + this.value_string();
        } else {
          return [
            this.negate ? "-" : "",
            this.key,
            this.key && this.operator,
            this.value_string()
          ].filter(Boolean).join("");
        }
      }
      filter(card) {
        return this.negate !== Object.keys(card.name_map()).some((name) => this.value instanceof RegExp ? this.value.test(name) : this.exact ? name.toLowerCase() === this.value.toLowerCase() : name.toLowerCase().includes(this.value.toLowerCase()));
      }
      static parse_naked(term) {
        const match = term.match(new RegExp(`^(?<negate>-)?(?<exact>!)?(?<value>.+)$`, "i"));
        return new _NameTerm(
          this.parse_value(match.groups.value),
          void 0,
          Boolean(match.groups.negate),
          void 0,
          Boolean(match.groups.exact)
        );
      }
    };
  }
});

// search/search-term/oracle-id-term.ts
var OracleIdTerm;
var init_oracle_id_term = __esm({
  "search/search-term/oracle-id-term.ts"() {
    init_search_term();
    OracleIdTerm = class extends SearchTerm {
      static keys = ["oracleid"];
      static operators = [":", "="];
      filter(card) {
        return this.negate !== this.compare(card.card?.oracle_id);
      }
      static parse_value(value) {
        return value;
      }
    };
  }
});

// search/search-term/oracle-term.ts
var OracleTerm;
var init_oracle_term = __esm({
  "search/search-term/oracle-term.ts"() {
    init_regexp_term();
    OracleTerm = class extends RegexpTerm {
      static keys = ["o", "oracle"];
      filter(card) {
        const oracle = card.oracle();
        return this.negate !== (oracle && (this.value instanceof RegExp ? this.value.test(oracle) : oracle.toLowerCase().includes(this.value.toLowerCase())));
      }
    };
  }
});

// search/search-term/power-term.ts
var PowerTerm;
var init_power_term = __esm({
  "search/search-term/power-term.ts"() {
    init_numeric_term();
    PowerTerm = class extends NumericTerm {
      static keys = ["pow", "power"];
      filter(card) {
        return this.negate !== card.all_faces().some((face) => this.compare(NumericTerm.parse_value(face.power())));
      }
    };
  }
});

// search/search-term/toughness-term.ts
var ToughnessTerm;
var init_toughness_term = __esm({
  "search/search-term/toughness-term.ts"() {
    init_numeric_term();
    ToughnessTerm = class extends NumericTerm {
      static keys = ["tou", "toughness"];
      filter(card) {
        return this.negate !== card.all_faces().some((face) => this.compare(NumericTerm.parse_value(face.toughness())));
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
        return this.strip_quotes(value).split(",").map((set) => API.SETS.normalise(set));
      }
      filter(card) {
        return this.negate !== this.value.includes(card.card?.set ?? card.set);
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
        const type_line = card.printed_type_line();
        if (!type_line) return false;
        return this.negate !== (this.value instanceof RegExp ? this.value.test(type_line) : type_line.toLowerCase().includes(this.value.toLowerCase()));
      }
    };
  }
});

// search/search-term/include-term.ts
var IncludeTerm;
var init_include_term = __esm({
  "search/search-term/include-term.ts"() {
    init_search_term();
    IncludeTerm = class extends SearchTerm {
      static keys = ["include"];
      static operators = [":"];
      static parse_value(value) {
        return "extras";
      }
      filter(card) {
        return true;
      }
    };
  }
});

// search/search-term/unique-term.ts
var UniqueTerm;
var init_unique_term = __esm({
  "search/search-term/unique-term.ts"() {
    init_search_term();
    UniqueTerm = class extends SearchTerm {
      static keys = ["unique"];
      static operators = [":"];
      static parse_value(value) {
        return value;
      }
      filter(card) {
        return true;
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
      }
      terms;
      static of(terms) {
        terms = terms.filter(Boolean);
        return terms.length > 1 ? new _Union(terms.flatMap((term) => term instanceof _Union ? term.terms : [term])) : terms[0] ?? null;
      }
      can_filter() {
        return this.terms.some((term) => term.can_filter());
      }
      filter(card) {
        return this.terms.filter((term) => term.can_filter()).some((term) => term.filter(card));
      }
      to_string(bracket = false) {
        const string = this.terms.map((term) => term.to_string()).filter(Boolean).join(" or ");
        return bracket && this.terms.length > 1 ? `(${string})` : string;
      }
    };
  }
});

// search/search-term/set-type-term.ts
var SetTypeTerm;
var init_set_type_term = __esm({
  "search/search-term/set-type-term.ts"() {
    init_search_term();
    SetTypeTerm = class extends SearchTerm {
      static keys = ["st", "settype"];
      static operators = [":", "="];
      filter(card) {
        return this.negate !== this.compare(card.card?.set_type);
      }
    };
  }
});

// search/query.ts
var Query;
var init_query = __esm({
  "search/query.ts"() {
    init_intersection();
    init_collector_number_term();
    init_color_term();
    init_color_identity_term();
    init_format_term();
    init_game_term();
    init_language_term();
    init_name_term();
    init_oracle_id_term();
    init_oracle_term();
    init_power_term();
    init_toughness_term();
    init_set_term();
    init_type_term();
    init_include_term();
    init_unique_term();
    init_value();
    init_union();
    init_search_query();
    init_set_type_term();
    Query = class _Query extends SearchQuery {
      constructor(query = new Intersection()) {
        super();
        this.query = query;
      }
      query;
      negate_next = false;
      or(callback) {
        const union = new _Query(new Union());
        callback(union);
        this.query.terms.push(union.query);
        return this;
      }
      get not() {
        this.negate_next = true;
        return this;
      }
      consume_negate() {
        const negated = this.negate_next;
        this.negate_next = false;
        return negated;
      }
      add_term(term_class, operator_value, ...args) {
        let [
          operator,
          value
        ] = {
          1: [void 0, operator_value[0]],
          2: operator_value
        }[operator_value.length];
        if (typeof value === "string") {
          value = term_class.parse_value(value);
        }
        const negate = this.consume_negate();
        if (!is_nullish(value)) {
          this.query.terms.push(new term_class(
            value,
            operator,
            negate,
            void 0,
            ...args
          ));
        }
        return this;
      }
      collector_number(...args) {
        return this.add_term(
          CollectorNumberTerm,
          args
        );
      }
      color(...args) {
        return this.add_term(
          ColorTerm,
          args
        );
      }
      color_identity(...args) {
        return this.add_term(
          ColorIdentityTerm,
          args
        );
      }
      format(format) {
        return this.add_term(
          FormatTerm,
          [format]
        );
      }
      game(game) {
        return this.add_term(
          GameTerm,
          [game]
        );
      }
      any_language() {
        this.query.terms.push(new LanguageTerm(null));
        return this;
      }
      language(language) {
        return this.add_term(
          LanguageTerm,
          [language]
        );
      }
      name(name, exact = false) {
        return this.add_term(
          NameTerm,
          [name],
          exact
        );
      }
      oracle_id(oracle_id) {
        return this.add_term(
          OracleIdTerm,
          [oracle_id]
        );
      }
      oracle_text(text) {
        return this.add_term(
          OracleTerm,
          [text]
        );
      }
      power(...args) {
        return this.add_term(
          PowerTerm,
          args
        );
      }
      toughness(...args) {
        return this.add_term(
          ToughnessTerm,
          args
        );
      }
      set(...sets) {
        sets = sets.filter(Boolean);
        if (sets.length === 0) return this;
        return this.add_term(
          SetTerm,
          [sets]
        );
      }
      set_type(type) {
        return this.add_term(
          SetTypeTerm,
          [type]
        );
      }
      type(type) {
        return this.add_term(
          TypeTerm,
          [type]
        );
      }
      include(include) {
        return this.add_term(
          IncludeTerm,
          [include]
        );
      }
      unique(unique) {
        return this.add_term(
          UniqueTerm,
          [unique]
        );
      }
      can_filter() {
        return this.query.can_filter();
      }
      filter(card) {
        return this.query.filter(card);
      }
      to_string() {
        return this.query.to_string();
      }
    };
  }
});

// card-cache.ts
var CardCache;
var init_card_cache = __esm({
  "card-cache.ts"() {
    init_cache();
    init_language();
    init_api();
    init_query();
    init_deck_card();
    init_text();
    CardCache = class {
      static CARD_KEY_CACHE = new Cache();
      static CARD_ID_CACHE = new Cache();
      static store(key, card) {
        if (card) {
          const id = card.id;
          this.CARD_KEY_CACHE.put(key, id);
          this.CARD_ID_CACHE.put(id, card);
        } else {
          this.CARD_KEY_CACHE.put(key, null);
        }
      }
      static find(key) {
        const id = this.CARD_KEY_CACHE.get(key);
        return id && this.CARD_ID_CACHE.get(id);
      }
      static async remember(key, get, other_keys) {
        if (key && this.CARD_KEY_CACHE.has(key)) {
          const id = this.CARD_KEY_CACHE.get(key);
          return this.CARD_ID_CACHE.get(id);
        } else {
          const card = await get();
          if (key) this.store(key, card);
          if (other_keys && card) {
            other_keys(card).forEach((key2) => {
              this.store(key2, card);
            });
          }
          return this.store_card(card);
        }
      }
      static store_card(card) {
        if (!card) return null;
        const { set, collector_number, lang } = card;
        const language = Language.match(lang);
        if (language && !language.include_in_search) {
          this.store(`(${set}:${collector_number}:)`, card);
        } else {
          this.store(`(${set}:${collector_number}:${lang})`, card);
        }
        return card;
      }
      static store_cards(cards) {
        cards.forEach((card) => this.store_card(card));
      }
      static find_by_set_number(set, collector_number, language) {
        language = language?.include_in_search ? language : null;
        return this.find(`(${API.SETS.normalise(set)}:${collector_number}:${language ?? ""})`);
      }
      static async remember_by_set_number(set, collector_number, language) {
        language = language?.include_in_search ? language : null;
        return this.remember(
          `(${API.SETS.normalise(set)}:${collector_number}:${language ?? ""})`,
          () => API.card(set, collector_number, language)
        );
      }
      static find_by_name_search(name, game, set, language) {
        set = API.SETS.normalise(set);
        language = language?.include_in_search ? language : null;
        return this.find(`${name} (${game ?? ""}:${set ?? ""}:${language ?? ""})`);
      }
      static async remember_by_name_search(name, game, set, language) {
        set = API.SETS.normalise(set);
        language = language?.include_in_search ? language : null;
        return this.remember(
          `${name} (${game ?? ""}:${set ?? ""}:${language ?? ""})`,
          async () => {
            const query = new Query().name(name).game(game).include("extras");
            if (API.SETS.is_alchemy(set)) {
              query.set_type("alchemy");
            } else {
              query.set(set);
            }
            if (language) {
              query.language(language);
            } else {
              query.any_language();
            }
            const cards = await API.card_search(query.to_string());
            let best_match = null;
            if (cards) {
              let max_similarity = 0;
              cards.data.map((card) => DeckCard.from_card(card)).forEach(
                (card) => Object.keys(card.name_map()).forEach((n) => {
                  const similarity = trigram(
                    normalise(n),
                    normalise(name)
                  );
                  if (similarity > max_similarity) {
                    best_match = card.card;
                    max_similarity = similarity;
                  }
                })
              );
            }
            return best_match;
          },
          (card) => [game, ...card.games].flatMap((game2) => [set, card.set].flatMap((set2) => [language, card.lang].flatMap(
            (language2) => [`${name} (${game2 ?? ""}:${set2 ?? ""}:${language2 ?? ""})`]
          )))
        );
      }
      static find_by_name(name, set) {
        set = API.SETS.normalise(set);
        return this.find(`${name} (:${set ?? ""}:)`);
      }
      static async remember_by_name(name, set) {
        set = API.SETS.normalise(set);
        return this.remember(
          `${name} (:${set ?? ""}:)`,
          () => API.card_named(name, set),
          (card) => [null, ...card.games].flatMap((game) => [set, card.set].flatMap((set2) => [null, card.lang].flatMap(
            (language) => [`${name} (${game ?? ""}:${set2 ?? ""}:${language ?? ""})`]
          )))
        );
      }
      static async remember_by_oracle_ids(oracle_ids, game, set, language) {
        set = API.SETS.normalise(set);
        language = language?.include_in_search ? language : null;
        return this.remember(
          null,
          () => {
            const query = new Query().game(game).set(set).language(language);
            oracle_ids.forEach((id) => {
              query.oracle_id(id);
            });
            return API.first_card(query.to_string());
          }
        );
      }
      static dump() {
        this.CARD_KEY_CACHE.dump();
        this.CARD_ID_CACHE.dump();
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
    init_set_cache();
    init_card_cache();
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
        return this.url(language?.include_in_search ? `cards/${set}/${collector_number}/${language}` : `cards/${set}/${collector_number}`, parameters);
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
        return this.get(this.card_search_url(query)).then((list) => {
          if (list) CardCache.store_cards(list.data);
          return list;
        });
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

// scryfall/catalog.ts
var catalog_exports = {};
__export(catalog_exports, {
  Catalog: () => Catalog
});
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
        "Stickers"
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

// face.ts
var Face;
var init_face = __esm({
  "face.ts"() {
    init_types();
    init_language();
    init_catalog();
    init_color_set();
    init_text();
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
        if (this.is_card()) {
          if (this.card.oracle_id) {
            return [this.card.oracle_id];
          }
          if (this.card.card_faces) {
            return [...new Set(this.card.card_faces.map(({ oracle_id }) => oracle_id).filter(Boolean))];
          }
        } else if (this.face?.oracle_id) {
          return [this.face.oracle_id];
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
        const colors = {
          // 4/4 Gold Dragon Creature Token with Flying
          "eaf318f0-2cad-437c-8162-78462ecbc235": ColorSet.colors.gold,
          // 2/2 Pink Teddy Bear Creature Token
          "3c73c9f4-4b1f-4a8d-ad15-6a7730290cb1": ColorSet.colors.pink,
          // 5/5 Pink Giant Teddy Bear Creature Token
          "d82528ac-88f7-4c38-9b1c-c33e6faea532": ColorSet.colors.pink
        }[this.face?.oracle_id];
        if (colors) return colors;
        if (this.face?.colors) {
          return ColorSet.from(this.face.colors);
        }
        if (this.is_card() && !this.has_main_face() && this.card.card_faces) {
          let colors2 = ColorSet.colors.c;
          this.faces().forEach((face) => {
            colors2 = colors2.plus(face.colors());
          });
          return colors2;
        }
        return this.infer_colors();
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
      printed_type_line() {
        let type_line = this.face?.type_line;
        if (this.is_card() && this.card.card_faces) {
          type_line ??= this.faces().map((face) => face.printed_type_line()).join(" // ");
        }
        return type_line;
      }
      modified_type_line() {
        let type_line = this.printed_type_line();
        if (!type_line.includes(" // ")) {
          const types = this.off_battlefield_overrides()?.type_line?.split(/, | and |, and /gi) ?? [];
          types.forEach((type) => {
            if (Catalog.supertypes.has(type) || Catalog.card_types.has(type)) {
              type_line = `${type} ${type_line}`;
            } else {
              type_line = `${type_line} ${type}`;
            }
          });
        }
        return type_line;
      }
      card_types() {
        return Catalog.card_types.filter((type) => this.is_card_type(type));
      }
      is_supertype(supertype) {
        if (!this.card) return null;
        return new RegExp(`^[a-z ]*\\b${supertype}\\b`, "i").test(this.modified_type_line());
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
      is_printed_type(...types) {
        if (!this.card) return null;
        return types.every(
          (type) => new RegExp(`\\b${type}\\b`, "i").test(this.printed_type_line())
        );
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
      mana_symbols() {
        if (!this.face) return [];
        return [...this.face.mana_cost?.matchAll(/\{(?<symbol>[^}]+)}/g) ?? []].map((match) => match.groups.symbol);
      }
      all_mana_symbols() {
        if (!this.face) return [];
        return [...(this.face.mana_cost + this.face.oracle_text)?.matchAll(/\{(?<symbol>[^}]+)}/g) ?? []].map((match) => match.groups.symbol);
      }
      infer_mana_value() {
        let mana_value = null;
        this.mana_symbols().forEach((symbol) => {
          mana_value ??= 0;
          mana_value += Number.isNaN(Number.parseFloat(symbol)) ? {
            "\xBD": 0.5,
            "HW": 0.5,
            "HU": 0.5,
            "HB": 0.5,
            "HR": 0.5,
            "HG": 0.5,
            "\u221E": Infinity
          }[symbol] ?? 1 : Number.parseFloat(symbol);
        });
        return mana_value;
      }
      mana_value() {
        const mv = this.face?.cmc ?? this.infer_mana_value();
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
      oracle(raw = false) {
        const oracle = this.is_card() && !this.has_main_face() ? this.card.card_faces?.map((face) => face.oracle_text).join("\n") ?? this.card.oracle_text : this.face?.oracle_text;
        if (raw) {
          return oracle;
        } else {
          const name = this.card_name({ name_key: "name" });
          return oracle?.replaceAll(name, "~").replaceAll(name.split(",")[0], "~");
        }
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
      has_unique_name() {
        return !this.is_type("Token") || !this.is_printed_type(this.card_name({ name_key: "name" }));
      }
      token_name(config = { name_key: "name" }) {
        if (!this.card) return null;
        return this.faces().map((face) => {
          const parts = [];
          const name = face.card_name({ name_key: "name" }).replace(/ Token$/, "");
          const [types, subtypes] = face.face.type_line.split(/ — /g);
          const supertypes = [];
          const card_types = [];
          types.split(" ").forEach((type) => {
            if (Catalog.supertypes.has(type)) {
              supertypes.push(type);
            } else {
              card_types.push(type);
            }
          });
          if (supertypes.includes("Legendary")) parts.push("Legendary");
          if (face.power() && face.toughness()) {
            parts.push(`${face.power()}/${face.toughness()}`);
          }
          const colors = face.colors();
          if (colors.size > 0 || !face.is_type("Land")) {
            parts.push(colors.name().replace(" & ", colors.size > 2 ? ", and " : " and "));
          }
          supertypes.forEach((supertype) => {
            if (![
              "Legendary",
              "Token"
            ].includes(supertype)) parts.push(supertype);
          });
          parts.push(subtypes);
          parts.push(...card_types);
          if (supertypes.includes("Token")) parts.push("Token");
          const abilities = [];
          const keyword_abilities = face.card.keywords.filter((kw) => Catalog.keyword_abilities.has(kw));
          const keyword_ability_regexp = new RegExp(`^(${keyword_abilities.join("|")})\\b`, "i");
          face.oracle(true)?.split("\n").forEach((ability) => {
            ability = ability.replace(/\s*\(.+\)$/, "");
            if (ability.match(new RegExp(`^(This [a-z]+|${name}) is all colors.$`))) return;
            if (ability.match(new RegExp(`^(This [a-z]+|${name}) is legendary.$`))) {
              if (!parts.includes("Legendary")) parts.splice(0, 0, "Legendary");
              return;
            }
            const keywords = ability.split(", ");
            let is_keyword_line = keyword_abilities.length > 0 && keywords.every((keyword) => keyword_ability_regexp.test(keyword));
            if (is_keyword_line) {
              abilities.push(...keywords.map(title_case));
            } else if (ability) {
              abilities.push(`"${ability}"`);
            }
          });
          if (abilities.length > 0) {
            let ability_string = "with ";
            abilities.forEach((ability, i) => {
              if (i > 0) {
                ability_string += i < abilities.length - 1 ? ", " : abilities.length > 2 ? ", and " : " and ";
              }
              ability_string += ability;
            });
            parts.push(ability_string);
          }
          let qualified_name = parts.filter(Boolean).join(" ");
          if (config.ligatures) qualified_name = ligate(qualified_name);
          const subtype_name = face.card_name({ ...config, token_name: false, ligatures: false }).replace(/ Token$/, "");
          if (subtype_name === subtypes) {
            return qualified_name;
          } else {
            const token_name = face.card_name({ ...config, token_name: false }).replace(/ Token$/, "");
            const article = /^([aeiou8∞]|18\D)/i.test(qualified_name) ? "an" : "a";
            return `${token_name}, ${article} ${qualified_name}`;
          }
        }).join(" // ");
      }
      card_name(config = { name_key: "name" }) {
        if (config.token_name) {
          return this.token_name(config);
        }
        const keys = [];
        if ([
          "flavor_name",
          "printed_name"
        ].includes(config.name_key)) keys.push(config.name_key);
        keys.push("name");
        for (const name_key of keys) {
          if (this.face?.[name_key]) {
            const name = this.face[name_key];
            if (!name.includes(" // ") || this.is_card()) {
              return config.ligatures ? ligate(name) : name;
            }
          } else if (this.is_card() && this.card.card_faces) {
            const names = this.faces().map((face) => face.card_name({
              ...config,
              name_key
            })).filter(Boolean);
            if (names.length === this.card.card_faces.length) {
              const name = names.join(" // ");
              if (!name.includes(" // ") || this.is_card()) {
                return config.ligatures ? ligate(name) : name;
              }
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
          reverse.post_action();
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
          reverse.post_action();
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
      static replace_for(action) {
        const last = this.past.pop();
        if (!last) return;
        if (last.is_replaceable && action.can_replace(last)) {
          const reverse = last.reverse();
          reverse.execute();
          return true;
        } else {
          this.past.push(last);
          return false;
        }
      }
      static dump() {
        console.log("HISTORY");
        this.past.forEach((action) => {
          console.log(action?.message() ?? "null");
        });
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
      is_replaceable = false;
      is_noop() {
        return false;
      }
      do() {
        const replaced = History.replace_for(this);
        if (!this.is_noop()) {
          this.execute();
          this.post_action();
          History.record(this);
        } else {
          if (replaced) this.post_action();
        }
        return this;
      }
      replaceable() {
        this.is_replaceable = true;
        return this;
      }
      can_replace(action) {
        return false;
      }
      post_action() {
      }
      static do(...parameters) {
        return new this(...parameters).do();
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
        deck.splice(this.index, 1);
      }
      post_action() {
        const { deck, card } = this;
        deck.render_hooks();
        if (card === CardPanel.SELECTED) {
          CardPanel.close();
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
      can_replace(action) {
        return action instanceof _CardEditFields && action.card === this.card && Object.keys(action.fields).join(",") === Object.keys(this.fields).join(",");
      }
      message() {
        return `Set card ${Object.entries(this.fields).map(([key, value]) => `${key} to ${value}`).join(", ")}`;
      }
      execute() {
        const { card, fields } = this;
        this.old_fields = {};
        Object.keys(fields).forEach((key) => this.old_fields[key] = card[key]);
        Object.assign(card, fields);
      }
      post_action() {
        const { card, fields } = this;
        if ([
          "name",
          "set",
          "collector_number",
          "language"
        ].some((field) => field in fields)) {
          card.reload(Deck.CURRENT.game).then(() => card.render_hooks());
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
    init_card_panel();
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
      old_quantity = null;
      message() {
        return `Add card "${this.card.name}"`;
      }
      execute() {
        const { deck, index, match_existing } = this;
        if (match_existing) {
          for (const existing_card of deck) {
            if (match_existing(this.card, existing_card)) {
              this.old_quantity = existing_card.quantity;
              existing_card.quantity += this.card.quantity;
              this.card = existing_card;
              return;
            }
          }
        }
        if (index === null) {
          deck.push(this.card);
        } else {
          deck.splice(index, 0, this.card);
        }
      }
      post_action() {
        this.deck.render_hooks();
        CardPanel.open(this.card);
      }
      reverse() {
        if (this.old_quantity === null) {
          return new DeckDeleteCard(
            this.card
          );
        } else {
          return new CardEditFields(
            this.card,
            { quantity: this.old_quantity }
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
      post_action() {
        this.card.render_hooks();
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
          document.body.classList.add("dragging");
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
                case "search":
                  console.log("remove?");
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

// search/search-term/is-term.ts
var IS_MAP, IsTerm;
var init_is_term = __esm({
  "search/search-term/is-term.ts"() {
    init_search_term();
    IS_MAP = {
      bear: (card) => card.all_faces().some((face) => face.mana_value() === 2 && face.power() === "2" && face.toughness() === "2"),
      hybrid: (card) => card.all_faces().some((face) => face.all_mana_symbols().some((symbol) => /[WUBRG]\/[WUBRG]/.test(symbol))),
      phyrexian: (card) => card.all_faces().some((face) => face.all_mana_symbols().some((symbol) => /[WUBRG]\/P/.test(symbol))),
      split: (card) => card.is_layout("split"),
      flip: (card) => card.is_layout("flip"),
      transform: (card) => card.is_layout("transform"),
      leveler: (card) => card.is_layout("leveler"),
      // dfc:
      mdfc: (card) => card.is_layout("modal_dfc"),
      meld: (card) => card.is_layout("meld"),
      // meldpart:
      // meldresult:
      commander: (card) => card.can_be_commander(),
      duelcommander: (card) => card.can_be_duel_commander(),
      brawler: (card) => card.can_be_brawler(),
      oathbreaker: (card) => card.can_be_oathbreaker(),
      companion: (card) => card.has_keyword("Companion"),
      partner: (card) => card.has_keyword("Partner"),
      gamechanger: (card) => card.card?.game_changer,
      reserved: (card) => card.card?.reserved,
      foil: (card) => card.card?.finishes?.includes("foil"),
      nonfoil: (card) => card.card?.finishes?.includes("nonfoil"),
      etched: (card) => card.card?.finishes?.includes("etched"),
      glossy: (card) => card.card?.promo_types?.includes("glossy"),
      digital: (card) => !card.card?.games?.includes("paper"),
      alchemy: (card) => card.card?.set_type === "alchemy"
    };
    IsTerm = class extends SearchTerm {
      static keys = ["is"];
      static operators = [":", "="];
      static parse_value(value) {
        return value;
      }
      can_filter() {
        return this.value in IS_MAP;
      }
      filter(card) {
        return this.negate !== IS_MAP[this.value](card);
      }
    };
  }
});

// search/search-term/not-term.ts
var NotTerm;
var init_not_term = __esm({
  "search/search-term/not-term.ts"() {
    init_is_term();
    NotTerm = class extends IsTerm {
      static keys = ["not"];
      filter(card) {
        return !super.filter(card);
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
    init_power_term();
    init_toughness_term();
    init_language_term();
    init_oracle_term();
    init_collector_number_term();
    init_include_term();
    init_unique_term();
    init_oracle_id_term();
    init_is_term();
    init_not_term();
    init_set_type_term();
    SearchParser = class _SearchParser {
      static parse(query) {
        const tokens = _SearchParser.tokenise(query);
        return _SearchParser.parse_tokens(tokens);
      }
      static tokenise(query) {
        return [...query.matchAll(new RegExp([
          "-?\\(",
          "\\)",
          "(-?[a-z]+(!=|<=|>=|[:=<>])|!)?(\"[^\"]*\"|'[^']*'|`[^`]*`)",
          "(-?[a-z]+[:=])?(\\\\/([^\\\\\\\\/]|\\\\\\\\.)*\\\\/)",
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
          CollectorNumberTerm,
          ColorIdentityTerm,
          ColorTerm,
          FormatTerm,
          GameTerm,
          IncludeTerm,
          LanguageTerm,
          NameTerm,
          OracleIdTerm,
          OracleTerm,
          PowerTerm,
          SetTerm,
          SetTypeTerm,
          ToughnessTerm,
          TypeTerm,
          IsTerm,
          NotTerm,
          UniqueTerm,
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
    init_search_query();
    init_query();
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
        HTML.input({ id: "search-query", value: `${this.default_query()} ` });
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
        return new Query().format(Deck.CURRENT.format).game(Deck.CURRENT.game).color_identity(Deck.CURRENT.color_identity());
      }
      static async run(string_or_query) {
        let query;
        let string;
        if (string_or_query instanceof SearchQuery) {
          query = string_or_query;
          string = query.to_string();
        } else {
          console.log(string_or_query);
          string = string_or_query.replaceAll(/^\s+|\s+$/g, "").replaceAll(/\s+/g, " ");
          query = SearchParser.parse(string);
        }
        HTML.input({ id: "search-query", value: string });
        if (!string) {
          this.clear();
          return;
        }
        this.HISTORY.delete(string);
        this.HISTORY.add(string);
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
        this.update_current_query(query);
        _Search.RUNNING_QUERY = string;
        const card_list = await API.card_search(string);
        if (_Search.RUNNING_QUERY !== string) return;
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
                can_drag: true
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
          face_id = card.display.face_id,
          is_duplicate = false,
          on_click = null,
          can_drag = false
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
          if (DeckView.card_errors.some((error) => error.cards.includes(card))) {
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
        const face_children = [[], []];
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
              face_children[0].push(HTML.div({
                id: `${id}-face-0-shadow`,
                class: ["face-shadow", "aftermath", `face-${face_id ?? "all"}`],
                style: null
              }));
            } else {
              card_class.add("landscape");
              if (card.card.card_faces.length === 2) {
                face_children[0].push(HTML.div({
                  id: `${id}-face-0-shadow`,
                  class: ["face-shadow", "split", `face-${face_id ?? "all"}`],
                  style: null
                }));
              }
            }
            break;
          case "flip":
            card_class.add("flip");
            if (face_id === 1) card_class.add("invert");
            const is_token = card.is_type("Token");
            face_children[0].push(HTML.div({
              id: `${id}-face-0-shadow`,
              class: ["face-shadow", is_token ? "flip-token" : "flip", `face-${face_id ?? "all"}`],
              style: null
            }));
            break;
          case "adventure":
            face_children[0].push(HTML.div({
              id: `${id}-face-0-shadow`,
              class: ["face-shadow", "adventure", `face-${face_id ?? "all"}`],
              style: null
            }));
            break;
          case "prepare":
            face_children[0].push(HTML.div({
              id: `${id}-face-0-shadow`,
              class: ["face-shadow", "prepare", `face-${face_id ?? "all"}`],
              style: null
            }));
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
            HTML.div({
              id: `${id}-face-0-shadow`,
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
        if (this.show_card_name(card)) {
          face_children[0].push(HTML.div({
            id: `${id}-card-name`,
            class: ["card-name"]
          }, HTML.div(card.name)));
        }
        if (card_class.has("landscape") || card_class.has("landscape-front")) {
          face_children[0].push(HTML.div({
            id: `${id}-card-name`,
            class: ["card-name", "compact-only"]
          }, HTML.div(card.name)));
        }
        [0, 1].forEach((face_id2) => {
          const urls = [];
          const face_class = /* @__PURE__ */ new Set();
          if (face_id2 === 0 || card.is_double_faced()) {
            const face = card.faces()[face_id2];
            urls.push(...face.image_urls());
            let name = card.is_double_faced() && (card.name.split(/\s+\/+\s+/)[face_id2] ?? face.card_name()) || card.name;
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
          } else {
            const back_url = card.back_image_url();
            if (back_url) {
              if (card.has_alternative_back()) {
                card_class.add("transform");
              }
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
          }, face_children[face_id2]));
        });
        let tilt = null;
        return HTML.div(
          {
            id,
            class: [...card_class],
            onpointerdown: can_drag && ((card_view, event) => Dragger.grab(card, card_view, location, event)),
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
      static show_card_name(card) {
        if (!card.card) return false;
        if (card.is_layout("art_series")) {
          return true;
        }
        const cn_string = card.card.collector_number;
        const cn = Number.parseInt(cn_string);
        switch (card.card.set) {
          case "eos":
          case "otp":
            return true;
          case "eoe":
            return 262 <= cn && cn <= 266 || 277 <= cn && cn <= 286 || 367 <= cn && cn <= 382;
          case "lci":
            return 287 <= cn && cn <= 291;
          case "neo":
            return 293 <= cn && cn <= 302;
          case "one":
            return 365 <= cn && cn <= 369;
          case "sld":
            return 138 <= cn && cn <= 142 || 185 <= cn && cn <= 189 || 231 <= cn && cn <= 233 || 321 <= cn && cn <= 324 || 335 <= cn && cn <= 339 || 364 <= cn && cn <= 368 || 415 <= cn && cn <= 419 || 436 <= cn && cn <= 440 || 669 <= cn && cn <= 670 || 740 === cn || 745 <= cn && cn <= 751 || 799 === cn || 811 === cn || 820 === cn || 827 === cn || 881 <= cn && cn <= 886 || 903 === cn || 905 <= cn && cn <= 906 || 1122 <= cn && cn <= 1124 || 1135 <= cn && cn <= 1139 || 1195 <= cn && cn <= 1202 || 1218 <= cn && cn <= 1221 || 1311 <= cn && cn <= 1315 || 1325 <= cn && cn <= 1334 || 1368 <= cn && cn <= 1371 || 1389 <= cn && cn <= 1393 || 1414 <= cn && cn <= 1418 || 1453 <= cn && cn <= 1462 || 1498 <= cn && cn <= 1500 || 1518 <= cn && cn <= 1522 || 1541 <= cn && cn <= 1544 || 1574 <= cn && cn <= 1579 || 1619 <= cn && cn <= 1626 || 1639 <= cn && cn <= 1642 || 1687 <= cn && cn <= 1690 || 1703 <= cn && cn <= 1707 || 1713 <= cn && cn <= 1717 || 1763 <= cn && cn <= 1767 || 1807 === cn || 1816 <= cn && cn <= 1824 || 1873 <= cn && cn <= 1876 || 1945 <= cn && cn <= 1959 || 1964 <= cn && cn <= 1969 || 1995 <= cn && cn <= 1999 || 2010 <= cn && cn <= 2018 || 2028 <= cn && cn <= 2031 || 2071 <= cn && cn <= 2075 || 2116 <= cn && cn <= 2120 || 2144 <= cn && cn <= 2147 || 2175 === cn || 2182 === cn || 2185 <= cn && cn <= 2186 || 2278 <= cn && cn <= 2281 || 2350 <= cn && cn <= 2353 || 2367 <= cn && cn <= 2376 || 2418 <= cn && cn <= 2420 || 2422 === cn || 2441 <= cn && cn <= 2442 || 2505 <= cn && cn <= 2513 || 2540 <= cn && cn <= 2544 || 2562 <= cn && cn <= 2566 || 2611 <= cn && cn <= 2616 || 2668 <= cn && cn <= 2672 || 2754 <= cn && cn <= 2758 || 2729 <= cn && cn <= 2733 || 2845 <= cn && cn <= 2851 || 2883 <= cn && cn <= 2887 || 2902 <= cn && cn <= 2906 || 7023 <= cn && cn <= 7026 || 7028 === cn || 7046 === cn || 7074 <= cn && cn <= 7075 || 7082 === cn || 7103 === cn || 7114 === cn || 7165 === cn || 7207 === cn || "IFIYW-5" === cn_string || "IFIYW-10" === cn_string || "VS" === cn_string;
          case "spg":
            return 119 <= cn && cn <= 128;
          default:
            return false;
        }
      }
    };
  }
});

// ui/dropdown-option.ts
var DropdownOption;
var init_dropdown_option = __esm({
  "ui/dropdown-option.ts"() {
    init_localisation();
    init_xml();
    init_language();
    init_value();
    DropdownOption = class {
      constructor(dropdown, option) {
        this.dropdown = dropdown;
        Object.assign(this, option);
        this.update();
      }
      dropdown;
      label;
      input_value;
      l10n;
      l10n_iv;
      value;
      discouraged;
      disabled;
      element;
      update() {
        this.label = localise(this.l10n) ?? this.label ?? `${this.value}`;
        this.input_value ??= localise(this.l10n_iv);
        if (is_nullish(this.input_value)) {
          this.input_value = this.label;
          this.l10n_iv = this.l10n;
        }
        this.element?.classList.toggle("selected", this.is_selected());
      }
      render(i, split_by) {
        const content = [];
        if (split_by && !this.l10n) {
          this.label.split(split_by).forEach((part, i2) => {
            if (i2 > 0) content.push(split_by);
            content.push(HTML.span(
              { lang: Language.detect_font(part)?.code() },
              part
            ));
          });
        } else {
          content.push(HTML.span(
            l10n_attributes(this.l10n),
            this.label
          ));
        }
        return this.element = HTML.div({
          id: `${this.dropdown.input.id}-dropdown-option-${i}`,
          class: [
            "option",
            this.discouraged && "discouraged",
            this.disabled && "disabled",
            this.is_selected() && "selected"
          ],
          onclick: !this.disabled && (() => this.dropdown.select(this, true))
        }, content);
      }
      is_selected() {
        if (this.input_value === this.dropdown.input.value) {
          return true;
        }
        if (this.l10n_iv) {
          return this.l10n_iv === this.dropdown.input.dataset.l10nValue;
        }
        return false;
      }
    };
  }
});

// ui/dropdown.ts
var Dropdown;
var init_dropdown = __esm({
  "ui/dropdown.ts"() {
    init_xml();
    init_localisation();
    init_dropdown_option();
    Dropdown = class _Dropdown {
      static LAYER = HTML.div({ id: "dropdown-layer" });
      static OPEN = null;
      input;
      dropdown;
      options;
      on_text;
      on_focus;
      on_select;
      changed = false;
      selected = null;
      value = "";
      l10n = null;
      sync_on_focus = false;
      constructor(attributes, options) {
        this.on_text = attributes.ontextsubmit;
        this.on_focus = attributes.onoptionfocus;
        this.on_select = attributes.onoptionselect ?? this.on_focus;
        const split_by = attributes.splitby;
        this.sync_on_focus = attributes.synconfocus;
        delete attributes.ontextsubmit;
        delete attributes.onoptionfocus;
        delete attributes.onoptionselect;
        delete attributes.splitby;
        delete attributes.synconfocus;
        this.input = HTML.input({
          ...attributes,
          ...this.event_listeners()
        });
        this.value = this.input.value ?? "";
        this.l10n = this.input.dataset.l10nValue ?? null;
        this.options = options.map((option) => new DropdownOption(this, option));
        for (const option of this.options) {
          if (option.is_selected()) {
            this.selected = option;
            break;
          }
        }
        this.dropdown = HTML.div({
          id: `${this.input.id}-dropdown`,
          class: "dropdown",
          onpointerdown: () => this.dropdown.classList.add("clicking")
        }, this.options.map((option, i) => option.render(i, split_by)));
        if (!this.dropdown.isConnected) {
          _Dropdown.LAYER.append(this.dropdown);
        }
        document.addEventListener("pointerup", () => {
          this.dropdown.classList.remove("clicking");
        });
        document.addEventListener("pointercancel", () => {
          this.dropdown.classList.remove("clicking");
        });
      }
      event_listeners() {
        return {
          onfocus: (target) => this.open(target, true),
          onclick: (target) => this.open(target, true),
          oninput: (target) => {
            this.open(target, true);
            this.changed = true;
          },
          onblur: () => {
            if (!this.dropdown.classList.contains("clicking")) {
              if (this.changed) {
                this.on_text?.(this.input, this);
              }
              this.close();
            }
          },
          onkeydown: (target, event) => {
            let index = this.options.indexOf(this.selected);
            switch (event.key) {
              case "Enter":
                if (this.selected) {
                  this.select(this.selected, true);
                }
                this.value = this.input.value;
                this.l10n = null;
                target.blur();
                return;
              case "Escape":
                this.close();
                return;
              case "ArrowUp":
                index = index < 0 ? this.options.length - 1 : (index + this.options.length - 1) % this.options.length;
                this.select(this.options[index]);
                this.open(target);
                event.preventDefault();
                return;
              case "ArrowDown":
                index = index < 0 ? 0 : (index + 1) % this.options.length;
                this.select(this.options[index]);
                this.open(target);
                event.preventDefault();
                return;
            }
          }
        };
      }
      select(option, submit = false) {
        this.selected = option;
        if (option.l10n_iv) {
          set_l10n_value(this.input, option.l10n_iv);
        } else {
          this.input.value = option.input_value;
          delete this.input.dataset.l10nValue;
          this.input.removeAttribute("lang");
        }
        this.options.forEach((option2) => option2.update());
        if (submit || this.sync_on_focus) {
          this.value = option.input_value;
          this.l10n = option.l10n_iv;
        }
        if (submit) {
          this.on_select?.(option, this.input, this);
          this.close();
        } else {
          this.on_focus?.(option, this.input, this);
        }
      }
      open(target, initial = false) {
        if (_Dropdown.OPEN?.input !== this.input) {
          _Dropdown.close_any();
          _Dropdown.OPEN = this;
        }
        this.dropdown.classList.remove("clicking");
        if (initial) {
          this.changed = false;
          this.selected = null;
          this.value = this.input.value;
          this.l10n = this.input.dataset.l10nValue;
        }
        this.options.forEach((option) => {
          option.update();
          if (option.is_selected()) {
            this.selected = option;
          }
        });
        if (this.options.filter((option) => !option.is_selected()).length < 1 || this.dropdown.classList.contains("opening") || this.dropdown.classList.contains("open")) return;
        const alignment = target.dataset.alignment ?? (CURRENT_LANGUAGE.is_rtl ? "bottom-left" : "bottom-right");
        const { top, bottom, left, right } = target.getBoundingClientRect();
        delete this.dropdown.style.top;
        delete this.dropdown.style.bottom;
        delete this.dropdown.style.left;
        delete this.dropdown.style.right;
        if (alignment.startsWith("top-")) {
          this.dropdown.style.bottom = `${window.innerHeight - top - 2}px`;
          this.dropdown.style.maxHeight = `${top - 10}px`;
        } else {
          this.dropdown.style.top = `${bottom - 2}px`;
          this.dropdown.style.maxHeight = `${window.innerHeight - bottom - 10}px`;
        }
        if (alignment.endsWith("left")) {
          this.dropdown.style.right = `${window.innerWidth - right}px`;
          this.dropdown.style.maxWidth = `${right - 12}px`;
        } else {
          this.dropdown.style.left = `${left}px`;
          this.dropdown.style.maxWidth = `${window.innerWidth - left - 12}px`;
        }
        this.dropdown.setAttribute("dir", document.body.dir);
        this.dropdown.classList.add("open");
      }
      close() {
        this.dropdown.classList.remove("open");
        if (_Dropdown.OPEN !== this) return;
        _Dropdown.OPEN = null;
        if (!this.sync_on_focus) {
          if (this.l10n) {
            set_l10n_value(this.input, this.l10n);
          } else {
            this.input.value = this.value;
          }
        }
      }
      static close_any() {
        this.OPEN?.close();
      }
    };
  }
});

// history/card-edit-name.ts
var CardEditName;
var init_card_edit_name = __esm({
  "history/card-edit-name.ts"() {
    init_action();
    init_deck();
    CardEditName = class _CardEditName extends Action {
      constructor(card, name, display = card.display) {
        super();
        this.card = card;
        this.name = name;
        this.display = display;
      }
      card;
      name;
      display;
      old_name;
      old_display;
      reset_card;
      can_replace(action) {
        return action instanceof _CardEditName && action.card === this.card;
      }
      message() {
        return `Setting card name to "${this.name}"`;
      }
      execute() {
        const { card, name, display } = this;
        this.reset_card = !(name in card.name_map());
        this.old_name = card.name;
        this.old_display = card.display;
        card.name = name;
        card.display = display;
      }
      post_action() {
        const { card, reset_card } = this;
        if (reset_card) {
          card.reload(Deck.CURRENT.game).then(() => card.render_hooks());
        }
        card.render_hooks();
      }
      reverse() {
        return new _CardEditName(
          this.card,
          this.old_name,
          this.old_display
        );
      }
      is_noop() {
        return this.name === this.card.name;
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
      }
      post_action() {
        this.card.render_hooks();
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
    init_tag();
    init_card_edit_tags();
    init_localisation();
    init_text();
    init_query();
    init_deck();
    CardPanel = class _CardPanel extends Panel {
      static id = "card-panel";
      static SELECTED = null;
      static {
        document.addEventListener("keydown", (event) => {
          const card = this.SELECTED;
          if (!card || event.target instanceof HTMLInputElement || event.target.contentEditable === "true") {
            return;
          }
          switch (event.key) {
            case "Backspace":
            case "Delete":
              DeckDeleteCard.do(card);
              break;
            case "-":
              CardEditFields.do(card, { quantity: card.quantity - 1 }).replaceable();
              break;
            case "+":
              CardEditFields.do(card, { quantity: card.quantity + 1 }).replaceable();
              break;
            // case 'ArrowUp':
            //     DeckMoveCard.do(card, Deck.CURRENT.indexOf(card) - 1);
            //     event.preventDefault();
            //     break;
            // case 'ArrowDown':
            //     DeckMoveCard.do(card, Deck.CURRENT.indexOf(card) + 1);
            //     event.preventDefault();
            //     break;
            default:
              console.log(event.key);
          }
        });
        _CardPanel.element().addEventListener("scroll", () => Dropdown.close_any());
      }
      static open(card = this.SELECTED) {
        if (!card) return;
        DeckView.remove_card_class(this.SELECTED, "select");
        DeckView.add_card_class(card, "select");
        if (window.innerWidth < 848) {
          DeckPanel.close();
        }
        super.open();
        if (card !== this.SELECTED) {
          this.SELECTED = card;
          _CardPanel.element().scrollTo({ top: 0, behavior: "smooth" });
        }
        HTML.div(
          { id: "card-errors" },
          DeckView.card_errors.filter((error) => error.cards.includes(card)).map((error) => HTML.div({
            id: `card-error.${error.type}`,
            class: ["alert", "red", "fade-in"]
          }, error.message))
        );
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
          onclick: () => CardEditFields.do(card, { quantity: card.quantity - 1 }).replaceable()
        });
        HTML.button({
          id: "quantity-increment",
          disabled: card.quantity >= 99,
          onclick: () => CardEditFields.do(card, { quantity: card.quantity + 1 }).replaceable()
        });
        new Dropdown(
          {
            id: "name-input",
            value: card.name || "",
            ontextsubmit: (input) => CardEditName.do(card, input.value || null),
            onoptionfocus: ({ label, value }) => CardEditName.do(card, label, value).replaceable(),
            onoptionselect: ({ label, value }) => CardEditName.do(card, label, value),
            lang: Language.detect_font(card.name)?.code(),
            splitby: " // ",
            synconfocus: true
          },
          Object.entries(card.name_map()).map(([name, face]) => ({
            label: name,
            value: face
          }))
        );
        HTML.input({
          id: "set-input",
          class: card.invalid_set() && "red",
          value: card.set || "",
          onchange: (input) => {
            const set = API.SETS.normalise(input.value);
            CardEditFields.do(card, { set: set || null });
          },
          onkeydown
        });
        HTML.input({
          id: "collector-number-input",
          class: card.invalid_collector_number() && "red",
          value: card.collector_number ?? "",
          onchange: (input) => {
            input.value = format_collector_number(input.value);
            CardEditFields.do(card, { collector_number: input.value || null });
          },
          onkeydown
        });
        HTML.button({
          id: "print-search",
          disabled: !card.name,
          onclick: () => {
            const query = card.print_query();
            if (query) Search.run(query.game(Deck.CURRENT.game));
          }
        });
        HTML.button({
          id: "print-clear",
          disabled: !card.set,
          onclick: () => CardEditFields.do(card, { set: null, collector_number: null })
        });
        HTML.a({
          id: "scryfall-link",
          disabled: !card.card,
          href: card.card?.scryfall_uri,
          target: "_blank"
        });
        new Dropdown(
          {
            id: "language-input",
            class: card.invalid_language() && "red",
            ...l10n_value_attributes(card.language.l10n_key()),
            readonly: true,
            onoptionselect: ({ value }) => CardEditFields.do(card, { language: value })
          },
          Language.all().map((language) => ({
            l10n: language.l10n_key(),
            value: language,
            discouraged: false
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
            ...l10n_value_attributes(card.finish.l10n_key()),
            readonly: true,
            onoptionfocus: ({ value }) => CardEditFields.do(card, { finish: value }).replaceable(),
            onoptionselect: ({ value }) => CardEditFields.do(card, { finish: value })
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
            ...l10n_value_attributes(card.condition?.l10n_key()),
            readonly: true,
            onoptionfocus: ({ value }) => CardEditFields.do(card, { condition: value }).replaceable(),
            onoptionselect: ({ value }) => CardEditFields.do(card, { condition: value }),
            synconfocus: true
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
            class: !card.zone.can_include(card) && "red",
            ...l10n_value_attributes(card.zone.l10n_key()),
            readonly: true,
            onoptionfocus: ({ value }) => CardEditFields.do(card, { zone: value }).replaceable(),
            onoptionselect: ({ value }) => CardEditFields.do(card, { zone: value }),
            synconfocus: true
          },
          Zone.all().filter((zone) => zone.can_include(card)).map((zone) => ({
            l10n: zone.l10n_key(),
            value: zone
          }))
        );
        new Dropdown(
          {
            id: "tag-input",
            ontextsubmit: (input, dropdown) => {
              CardEditTags.do(card, { [input.value]: true });
              input.value = "";
              dropdown.value = "";
            },
            onoptionselect: ({ value }, input, dropdown) => {
              CardEditTags.do(card, { [value.name]: true });
              input.value = "";
              dropdown.value = "";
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
        const query = new Query();
        if (card.name && !(card.set && card.collector_number)) {
          const name = card.card_name({ name_key: "name" });
          if (card.card) {
            query.name(
              name.replace(/^(.+) \/\/ \1$/, "$1"),
              true
            );
          } else {
            new Set(name.split(/\s+/g)).forEach((word) => {
              query.name(word);
            });
          }
        }
        if (card.set) {
          query.set(card.set);
          if (card.collector_number) {
            query.collector_number(card.collector_number);
          }
        }
        query.any_language();
        query.include("extras");
        query.unique("prints");
        const card_list = await API.card_search(query.to_string());
        if (!card_list) return null;
        const languages = {};
        card_list.data.forEach((card2) => languages[card2.lang] = true);
        return languages;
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
    init_rule_break();
    init_language();
    init_zone();
    init_condition();
    init_finish();
    init_tag();
    init_face();
    init_deck_view();
    init_card_panel();
    init_catalog();
    init_color_set();
    init_value();
    init_query();
    init_card_cache();
    DeckCard = class _DeckCard extends Face {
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
      name = null;
      set = null;
      collector_number = null;
      language = Language.DEFAULT;
      quantity = 1;
      finish = Finish.DEFAULT;
      condition = null;
      zone = Zone.DEFAULT;
      tags = /* @__PURE__ */ new Set();
      display = {
        face_id: null,
        name_key: "name",
        token_name: false,
        ligatures: true
      };
      constructor(card = {}) {
        super(card.card);
        Object.assign(this, card);
      }
      static regenerate_line_regexp() {
        this.LINE_REGEXP = new RegExp([
          "^",
          "((?<quantity>\\d{1,3})[x*\xD7]?\\s)?",
          `(?<name>[^([^#*]+?(\\s*\\((d{4}|[^)]*[ '][^)]*|${[...this.BRACKET_WORDS].join("|")})\\))?)?`,
          `(?<set_num>\\([0-9A-Z]{3,6}\\)(\\s*[^)[(#*:\\s]+)?|\\([0-9A-Z]{3,6}:[^)[(#*:\\s]+\\))?`,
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
          const match2 = /\((?<set>[0-9A-Z]{3,6})\)(\s*(?<collector_number>[^)[(#*:\s]+))?/i.exec(set_num) ?? /\((?<set>[0-9A-Z]{3,6}):(?<collector_number>[^)[(#*:\s]+)\)/i.exec(set_num);
          ({
            set = null,
            collector_number = null
          } = match2?.groups ?? {});
        }
        const card = new _DeckCard({
          quantity: Number.parseInt(quantity),
          name,
          set: API.SETS.normalise(set),
          collector_number: format_collector_number(collector_number),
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
          set: API.SETS.normalise(card.set),
          collector_number: card.collector_number,
          language: Language.match(card.lang) ?? Language.DEFAULT,
          finish: Finish.first_for_card(card) ?? Finish.DEFAULT
        }).hydrate(card);
        deck_card.name = deck_card.display_name();
        deck_card.zone = Zone.default_for(deck_card);
        if (/^(.+) \/\/ \1$/.test(deck_card.name)) {
          deck_card.display.face_id = 0;
          deck_card.name = deck_card.display_name();
        }
        return deck_card;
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
      can_bulk_load() {
        return [
          !this.card,
          this.identifier(),
          !/^y\d\d$/i.test(this.set),
          !/\btoken\b|[\dx*+-]+\/[\dx*+-]+/i.test(this.name)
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
          const { name, set, collector_number, language } = this;
          let card = null;
          const is_alchemy_set = API.SETS.is_alchemy(set);
          if (set && collector_number && !is_alchemy_set) {
            card ??= CardCache.find_by_set_number(set, collector_number, language);
          }
          if (name) {
            if (!/[A-Z]/i.test(name) || is_alchemy_set) {
              card ??= CardCache.find_by_name_search(name, game, set, language);
            }
            if (!is_alchemy_set && set) {
              card ??= CardCache.find_by_name(name, set);
            } else {
              card ??= CardCache.find_by_name(name);
            }
          }
          if (!game || card?.games.includes(game.code())) {
            this.card = card;
          }
          this.hydrate();
        }
      }
      async load(game, keep_display = false) {
        this.load_from_cache(game);
        const { name, set, collector_number, language } = this;
        let card = this.card;
        const is_alchemy_set = API.SETS.is_alchemy(set);
        if (set && collector_number && !is_alchemy_set) {
          card ??= await CardCache.remember_by_set_number(set, collector_number, language);
          card ??= await CardCache.remember_by_set_number(set, collector_number);
        }
        if (name) {
          if (this.has_token_name()) {
            card ??= await this.load_token();
          }
          if (!/[A-Z]/i.test(name) || is_alchemy_set || game && !game.is_default()) {
            card ??= await CardCache.remember_by_name_search(name, game, set, language);
          }
          if (!is_alchemy_set) {
            card ??= await CardCache.remember_by_name(name, set);
          }
          card ??= await CardCache.remember_by_name(name);
        }
        if (card && (card.lang !== language.code() && !language.is_default() || game && !card.games.includes(game.code()))) {
          card = await CardCache.remember_by_oracle_ids(
            new Face(card).oracle_ids(),
            game,
            set,
            language
          ) ?? card;
        }
        if (Object.entries({ name, set, collector_number, language }).some(([key, field]) => this[key] !== field)) {
          return;
        }
        return this.hydrate(card, void 0, keep_display);
      }
      async load_token() {
        await Catalog.load();
        const query = this.token_query();
        if (!query) return null;
        if (this.set) {
          query.set(this.set);
        }
        if (this.language.include_in_search) {
          query.language(this.language);
        }
        let cards = await API.card_search(query.to_string());
        if (cards?.total_cards > 0) {
          if (cards.data.length === 1) {
            return cards.data[0];
          }
          let closest_card = null;
          let max_similarity = 0;
          for (const card of cards.data) {
            const deck_card = _DeckCard.from_card(card);
            let card_similarity = 0;
            Object.entries(deck_card.name_map({ token_name: true })).forEach(([card_name, { face_id }]) => {
              const target = face_id === null ? this.name : this.name.split(/\s+\/+\s+/g)[0];
              const similarity = card_name === target ? 1 : trigram(
                normalise(card_name),
                normalise(target)
              );
              if (similarity > card_similarity) {
                card_similarity = similarity;
                return card_similarity === 1;
              }
            });
            if (card_similarity > max_similarity) {
              max_similarity = card_similarity;
              closest_card = card;
            }
          }
          return closest_card;
        }
        return null;
      }
      async reload(game, keep_display = false) {
        return this.flush().load(game, keep_display);
      }
      hydrate_printing(card) {
        this.card = this.face = card;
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
          if (card.lang !== this.language.code() && this.language.is_default()) {
            this.language = Language.match(card.lang);
          }
          if (this.name && !keep_display) {
            let max_similarity = 0;
            Object.entries(this.name_map()).forEach(([name, display]) => {
              const target = display.face_id === null ? this.name : this.name.split(/\s+\/+\s+/g)[0];
              const similarity = name === target ? 1 : trigram(
                normalise(name),
                normalise(target)
              );
              if (similarity > max_similarity) {
                max_similarity = similarity;
                this.display = display;
              }
            });
            if (/\s+\/+\s+/.test(this.name)) {
              this.display.face_id = null;
            }
          }
          this.name ||= this.display_name();
        }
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
        return this.display.face_id !== null && this.faces()[this.display.face_id] || this;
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
      token_name(config = this.display) {
        return super.token_name(config) ?? this.name;
      }
      card_name(config = this.display) {
        return super.card_name(config) ?? this.name;
      }
      all_names(config = this.display) {
        return this.card_name(config)?.split(/\s+\/+\s+/g) ?? [];
      }
      unique_names(config = this.display) {
        return [...new Set(this.card_name(config)?.split(/\s+\/+\s+/g) ?? [])];
      }
      name_map(restrict = {}) {
        const {
          name_key = null,
          token_name = this.is_printed_type("Token") ? null : false,
          ligatures = null
        } = restrict;
        const name_keys = name_key ? [name_key] : [
          "name",
          "printed_name",
          "flavor_name"
        ];
        const token_names = is_nullish(token_name) ? [false, true] : [token_name];
        const ligatures_values = is_nullish(ligatures) ? [false, true] : [ligatures];
        const names = {};
        name_keys.forEach((name_key2) => {
          token_names.forEach((token_name2) => {
            ligatures_values.forEach((ligatures2) => {
              const face_config = {
                name_key: name_key2,
                token_name: token_name2,
                ligatures: ligatures2
              };
              const name = this.card_name(face_config);
              if (name) names[name] ??= {
                ...face_config,
                face_id: null
              };
              this.all_names(face_config).forEach((name2, id) => {
                if (!name2 || this.is_layout("prepare") && id > 0) return;
                names[name2] ??= {
                  ...face_config,
                  face_id: id
                };
              });
            });
          });
        });
        return names;
      }
      display_name() {
        return this.display_face().card_name(this.display) || this.name;
      }
      is_basic_land() {
        return super.is_basic_land() ?? (this.name && _DeckCard.BASIC_LAND_REGEXP.test(this.name));
      }
      can_command(format) {
        return format.has_commander && this.can_be_commander() || format.has_duel_commander && this.can_be_duel_commander() || format.has_brawler && this.can_be_brawler() || format.has_oathbreaker && this.can_be_oathbreaker();
      }
      can_be_commander() {
        const card = this.front_face();
        return Boolean(card.is_type("Legendary") && card.power() && card.toughness()) || /~ can be your commander\./.test(this.oracle());
      }
      can_be_duel_commander() {
        const card = this.front_face();
        return this.can_be_commander() || card.is_type("Legendary", "Spacecraft");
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
            if (name === second.card_name({ name_key: "name" })) {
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
      has_token_name() {
        return /\btoken\b|[\dx*+-]+\/[\dx*+-]+/i.test(this.name);
      }
      token_query() {
        if (!this.has_token_name()) {
          return null;
        }
        const query = new Query();
        const [qualifiers, abilities] = this.name.split(/\s+\/+\s+/)[0].split(/\bwith\b|\bw\/\b/i);
        let has_token_filter = false;
        [
          qualifiers.matchAll(/\S+/g).map(([word]) => word),
          abilities?.matchAll(/"[^"]+"|[^,"&]+/g).flatMap(([word]) => word.includes('"') ? [word] : word.split(/\band\b/g)) ?? []
        ].forEach((word_set, i) => {
          word_set.forEach((word) => {
            word = word.replace(/^\s+|[\s,]+$/gi, "");
            if (/^(.?|an|and|the|with|w\/|named)$/i.test(word)) return;
            if (/^token$/.test(word)) {
              has_token_filter = true;
            }
            const token_match = word.match(/^(?<power>[\dx*+-]+)\/(?<toughness>[\dx*+-]+)$/i);
            if (token_match) {
              const { power, toughness } = token_match.groups;
              query.power(power);
              query.toughness(toughness);
              return;
            }
            if ([
              Catalog.supertypes,
              Catalog.card_types
            ].some((catalog) => catalog.has(word.toLowerCase()))) {
              if (!/^hero$/i.test(word)) {
                query.type(word);
                return;
              }
            }
            if ([
              Catalog.artifact_types,
              Catalog.battle_types,
              Catalog.creature_types,
              Catalog.enchantment_types,
              Catalog.land_types,
              Catalog.planeswalker_types
            ].some((catalog) => catalog.has(word.toLowerCase()))) {
              if (!(/^gold$/i.test(word) && /\bdragon\b/i.test(this.name))) {
                query.or((q) => q.type(word).name(word));
                return;
              }
            }
            const color = ColorSet.from_name(word);
            if (color) {
              query.color(color.size === 0 ? "=" : ">=", color);
              return;
            }
            if (i > 0) {
              if (!/".+"/.test(word)) {
                query.oracle_text(word);
              }
              return;
            }
            if (/[a-z]/i.test(word)) {
              query.name(word);
            }
          });
        });
        if (!has_token_filter) {
          query.type("Token");
        }
        return query;
      }
      print_query() {
        if (!this.name) return null;
        let query = this.card ? null : this.token_query();
        if (!query) {
          query = new Query();
          query.name(
            this.unique_names({ name_key: "name" }).join(" // "),
            !is_nullish(this.card)
          );
          this.display_face().oracle_ids().forEach((id) => {
            query.oracle_id(id);
          });
        }
        if (this.language.include_in_search) {
          query.language(this.language);
        }
        query.include("extras");
        query.unique("prints");
        return query;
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
          }).replace(/^(name)\??$/i, (_, name) => preserve_case(this.name, name)).replace(/^(\/+\s+)(back)$/i, (_, slash, back) => is_nullish(this.display.face_id) ? "" : this.all_names().filter((_2, i) => i !== this.display.face_id).map((face) => slash + preserve_case(face, back)).join("")).replace(/^(set)(\?)?$/i, (_, set, opt) => opt && !(this.card?.set ?? this.set) ? "" : preserve_case(this.card?.set ?? this.set, set))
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
      flatten() {
        return new _CardList(this.flatMap((card) => Array(card.quantity).fill(card)));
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
              type: "card.unavailable",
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
              type: "card.banned",
              message: `These cards are banned in this format`,
              cards: banned_cards
            });
          }
          const illegal_cards = this.deck.zone(...Zone.STANDARD).filter((card) => card.legality(format) === "not_legal");
          if (illegal_cards.count() > 0) {
            errors.push({
              type: "card.not-legal",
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
                type: "deck.too-few-cards",
                message: `You have ${card_count} cards, you need at least ${min_cards}`
              });
            }
          } else if (card_count > format.max_cards() && !this.rulebreaks.some((rulebreak) => rulebreak.breaks_deck_max())) {
            errors.push({
              type: "deck.too-many-cards",
              message: `You have ${card_count} cards, you can have up to ${format.max_cards()}`
            });
          }
          const sideboard = this.deck.zone(Zone.sideboard);
          if (sideboard.count() > format.sideboard_limit) {
            errors.push({
              type: "zone.too-many-cards",
              message: `You have ${sideboard.count()} cards in your sideboard, you can have up to ${format.sideboard_limit}`,
              data: { zone: Zone.sideboard.l10n_key(), max: format.sideboard_limit },
              zone: Zone.sideboard
            });
          }
          if (format.has_command_zone()) {
            const [
              commander_1,
              commander_2
            ] = commanders.flatten();
            const has_legal_pair = commander_count === 2 && (commander_1.allows_second_commander(commander_2, format) || commander_2.allows_second_commander(commander_1, format));
            if (!has_legal_pair) {
              if (commander_count < 1) {
                errors.push({
                  type: "zone.too-few-cards",
                  message: `You must have a commander in this format`,
                  data: { zone: Zone.commander.l10n_key(), min: 1 },
                  zone: Zone.commander
                });
              } else if (commander_count > 1) {
                errors.push({
                  type: "zone.too-many-cards",
                  message: `You cannot have more than one commander`,
                  data: { zone: Zone.commander.l10n_key(), max: 1 },
                  zone: Zone.commander
                });
              } else if (format.has_signature_spell) {
                errors.push({
                  type: "zone.too-few-cards",
                  message: `You must have an oathbreaker and a signature spell`,
                  zone: Zone.commander
                });
              }
              const illegal_commanders = commanders.filter((card) => !card.can_command(format));
              if (illegal_commanders.count() > 0) {
                errors.push({
                  type: "card.illegal-zone",
                  message: `These cards cannot be commanders in this format`,
                  cards: illegal_commanders
                });
              }
            }
          } else {
            if (commander_count > 0) {
              errors.push({
                type: "zone.too-many-cards",
                message: `You cannot have commanders in this format`,
                data: { zone: Zone.commander.l10n_key(), max: 0 },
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
            type: "card.breaks-color-identity",
            message: `This card is not within your commander color identity`,
            cards: color_identity_breaks
          });
        }
        this.deck.zone(...Zone.STANDARD).by_count((count, card) => {
          const max = card.copy_limit(format);
          if (count > max) {
            errors.push({
              type: "card.too-many-copies",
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
              type: "zone.too-few-cards",
              message: `You must have at least ${zone.min_cards()} cards in a ${zone.name.toLowerCase()}`,
              zone
            });
          } else if (zone_cards.count() > zone.max_cards()) {
            errors.push({
              type: "zone.too-many-cards",
              message: `You can only have ${zone.max_cards()} cards in a ${zone.name.toLowerCase()}`,
              zone
            });
          }
          if (zone.copy_limit) {
            const too_many = zone_cards.filter_by_count((count) => count > zone.copy_limit);
            if (too_many.count() > 0) {
              errors.push({
                type: "card.too-many-copies",
                message: `You have only ${zone.copy_limit} copy of each card in a ${zone.name}`,
                cards: too_many
              });
            }
          }
          if (zone.has_filter()) {
            const wrong_type = zone_cards.filter((card) => !zone.can_include(card));
            if (wrong_type.count() > 0) {
              errors.push({
                type: "card.illegal-zone",
                message: `A ${zone.name} can contain only ${zone.card_types.join(" or ")} cards`,
                cards: wrong_type
              });
            }
          }
        });
        const phenomena = this.deck.zone(Zone.planar).filter((card) => card.is_type("Phenomenon"));
        if (phenomena.count() > 2) {
          errors.push({
            type: "card.too-many-copies",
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
              type: "card.breaks-restriction",
              message: `Only ${description} are allowed in a deck with this companion`,
              cards: deck
            }] : [];
          }
          const unique_mana_symbol_match = ability.match(/No card in your starting deck has more than one of the same mana symbol in its mana cost\./);
          if (unique_mana_symbol_match) {
            deck = deck.filter((card2) => card2.card.mana_cost.match(/(\{[^}]+}).*\1/));
            return deck.count() > 0 ? [{
              type: "card.breaks-restriction",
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
                type: "deck.breaks-restriction",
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
                type: "card.breaks-restriction",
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
                type: "card.breaks-restriction",
                message: `${each_card} must have mana value ${mv} or ${dir}`,
                cards: deck
              }] : [];
            }
            const unique_match = quality.match(/has a different name/);
            if (unique_match) {
              deck = deck.filter_by_count((count) => count > 1);
              return deck.count() > 0 ? [{
                type: "card.breaks-restriction",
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
                type: "card.breaks-restriction",
                message: `${each_card} must share a card type`,
                cards: deck
              }] : [];
            }
            const activated_ability_match = quality.match(/has an activated ability/);
            if (activated_ability_match) {
              deck = deck.filter((card2) => !card2.has_activate_ability());
              return deck.count() > 0 ? [{
                type: "card.breaks-restriction",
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
              type: "card.breaks-restriction",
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
    init_card_cache();
    Deck = class _Deck extends CardList {
      static CURRENT = new _Deck();
      raw;
      title = "New Deck";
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
      static clear_current() {
        CardPanel.close();
        History.reset();
        Tag.clear();
        _Deck.CURRENT = new _Deck();
        DeckView.render();
        DeckPanel.update();
        Storage.store_deck();
        return _Deck.CURRENT;
      }
      static async load_current(input, title) {
        CardPanel.close();
        History.reset();
        let invalid_zones = [];
        do {
          Tag.clear();
          _Deck.CURRENT = _Deck.parse(input, title, invalid_zones);
          DeckView.render();
          await _Deck.CURRENT.load();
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
        await _Deck.CURRENT.load();
        return _Deck.CURRENT;
      }
      async load(on_progress = null) {
        if (this === _Deck.CURRENT) {
          on_progress ??= () => {
            if (this === _Deck.CURRENT) {
              DeckView.render();
              DeckPanel.update_background();
              CardPanel.open();
              return true;
            } else {
              return false;
            }
          };
        }
        this.forEach((card) => card.load_from_cache(this.game));
        if (on_progress?.() === false) return;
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
              const card = card_list.data[index];
              CardCache.store_card(card);
              if (!this.game || card.games.includes(this.game.code())) {
                cards.forEach((c) => c.hydrate(card));
              }
              index++;
            }
          }
          if (on_progress?.() === false) return;
        }
        await Promise.all(this.map(async (card) => {
          const sf_card = card.card;
          await card.load(this.game);
          if (card.card !== sf_card) on_progress?.();
        }));
        return this;
      }
      render_hooks() {
        if (this === _Deck.CURRENT) {
          DeckPanel.update();
          DeckView.render();
          CardPanel.open();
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

// designation/zone.ts
var Zone;
var init_zone = __esm({
  "designation/zone.ts"() {
    init_designation();
    init_text();
    init_deck();
    init_range();
    Zone = class _Zone extends Designation {
      constructor(name, codes, config = {}) {
        super(name, codes);
        this.name = name;
        this.codes = codes;
        this.config = config;
        Object.assign(this, config);
        if (this.card_types) {
          this.filters.push((card) => !card.card || this.card_types.some((type) => {
            const [card_type, subtype] = type.split(" - ");
            return (card.is_supertype(card_type) || card.is_card_type(card_type)) && (!subtype || card.is_type(subtype));
          }));
        }
      }
      name;
      codes;
      config;
      static prefix = "zone";
      static vanguard = new _Zone("Vanguard", ["vanguard"], { cards: exactly(1), copy_limit: 1, card_types: ["Vanguard"], expanded: true });
      static conspiracy = new _Zone("Conspiracy", ["conspiracy"], { card_types: ["Conspiracy"], expanded: true });
      static hero = new _Zone("Hero", ["hero"], { cards: exactly(1), copy_limit: 1, card_types: ["Hero"], expanded: true });
      static commander = new _Zone("Commander", ["cmdr", "commanders", "brawlers", "oathbreakers", "signature spells"], { expanded: true });
      static companion = new _Zone("Companion", ["cmpn", "companions"], { expanded: true, filters: [(card) => card.has_keyword("Companion")] });
      static deck = new _Zone("Deck", ["main", "main board", "main deck"]);
      static sideboard = new _Zone("Sideboard", ["sb", "side board", "side"]);
      static stickers = new _Zone("Sticker Deck", ["stickers"], { cards: at_least(10), copy_limit: 1, card_types: ["Stickers"] });
      static attractions = new _Zone("Attraction Deck", ["attractions"], { cards: exactly(10), copy_limit: 1, card_types: ["Artifact - Attraction"] });
      static contraptions = new _Zone("Contraption Deck", ["contraptions"], { cards: at_least(15), copy_limit: 1, card_types: ["Artifact - Contraption"] });
      static planar = new _Zone("Planar Deck", ["planar", "planes"], { cards: at_least(15), copy_limit: 1, card_types: ["Plane", "Phenomenon"] });
      static schemes = new _Zone("Scheme Deck", ["schemes", "archenemy"], { cards: at_least(20), copy_limit: 2, card_types: ["Scheme"] });
      static tokens = new _Zone("Tokens", ["tokens", "emblems", "dungeons"], { card_types: ["Token", "Emblem", "Dungeon", "Card"] });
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
      cards = at_least(0);
      copy_limit = null;
      card_types = null;
      expanded = false;
      filters = [];
      l10n_key() {
        if (this === _Zone.commander && Deck.CURRENT?.format?.has_oathbreaker) {
          return "zone.oathbreaker";
        }
        return super.l10n_key();
      }
      is_default() {
        return this === _Zone.DEFAULT;
      }
      min_cards() {
        return range_min(this.cards);
      }
      max_cards() {
        return range_max(this.cards);
      }
      regexp(code) {
        return new RegExp(`^(${normalise(code).replaceAll(" ", ".?").replaceAll(/s$/g, "s?")})({top})?$`, "i");
      }
      can_include(card) {
        return this.filters.every((filter) => filter(card));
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
      l10n;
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
      static name_l10n = "none";
      static rest_l10n = "unknown";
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
          return card.display.face_id;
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
      static name_l10n = "zone";
      static ZONE_GROUPS = {
        "cmdr": { icon: "public/icon/commander.svg" },
        "cmpn": { icon: "public/icon/companion.svg" }
      };
      groups() {
        return Zone.all().map((zone) => new Group({
          l10n: zone.l10n_key(),
          value: zone.code(),
          cards: this.cards.filter((card) => card.in_zone(zone)),
          ..._Zone.ZONE_GROUPS[zone.code()] ?? {}
        }));
      }
    };
  }
});

// ui/tooltip.ts
var Tooltip;
var init_tooltip = __esm({
  "ui/tooltip.ts"() {
    init_xml();
    init_localisation();
    init_language();
    Tooltip = class _Tooltip {
      constructor(target) {
        this.target = target;
        target.addEventListener("pointerenter", () => this.open());
        target.addEventListener("pointerleave", () => this.close());
        _Tooltip.LAYER.append(this.tooltip);
      }
      target;
      static LAYER = HTML.div({ id: "tooltip-layer" });
      static OPEN = null;
      tooltip = HTML.div({ class: ["tooltip", "hidden"] });
      static target(target) {
        new _Tooltip(target);
        return target;
      }
      open() {
        _Tooltip.close_any();
        const text = this.target.dataset.tooltip ?? localise(this.target.dataset.l10nTooltip);
        if (text) {
          _Tooltip.OPEN = this;
          this.tooltip.innerText = text;
          const font_lang = Language.detect_font(text);
          if (font_lang) {
            this.tooltip.setAttribute("lang", font_lang.code());
          } else {
            this.tooltip.removeAttribute("lang");
          }
          this.tooltip.classList.remove("hidden");
          [
            "red",
            "gold",
            "purple"
          ].forEach((color) => {
            this.tooltip.classList.toggle(color, this.target.classList.contains(color));
          });
          this.tooltip.classList.toggle("disabled", this.target.disabled || false);
          const target_rect = this.target.getBoundingClientRect();
          const { width, height } = this.tooltip.getBoundingClientRect();
          delete this.tooltip.style.top;
          delete this.tooltip.style.bottom;
          delete this.tooltip.style.left;
          delete this.tooltip.style.right;
          if (target_rect.top - height - 4 < 4) {
            this.tooltip.style.top = `${target_rect.bottom + 4}px`;
            this.tooltip.classList.add("down");
          } else {
            this.tooltip.style.bottom = `${window.innerHeight - target_rect.top + 4}px`;
            this.tooltip.classList.remove("down");
          }
          const left = Math.min(
            Math.max(
              target_rect.left + (target_rect.width - width) / 2,
              4
            ),
            window.innerWidth - width - 4
          );
          this.tooltip.style.left = `${left}px`;
          this.tooltip.style.setProperty("--arrow-left", `${target_rect.left + target_rect.width / 2 - left - 4}px`);
        } else {
          this.close();
        }
      }
      close() {
        this.tooltip.classList.add("hidden");
        _Tooltip.OPEN = null;
      }
      static close_any() {
        this.OPEN?.close();
      }
      static initialise() {
        [
          "tooltip",
          "l10n-tooltip"
        ].forEach((data_key) => {
          document.querySelectorAll(`[data-${data_key}]`).forEach((element) => {
            new _Tooltip(element);
          });
        });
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
    init_localisation();
    init_tooltip();
    DeckView = class _DeckView {
      static card_views = /* @__PURE__ */ new WeakMap();
      static errors = [];
      static deck_errors = [];
      static zone_errors = [];
      static card_errors = [];
      static BY_ZONE = true;
      static GROUPING = CardClassifier;
      static ORDERING = CardClassifier;
      static FACE_SELECTOR = FaceSelector.front;
      static DECK_ELEMENT = HTML.div({ id: "deck" });
      static render() {
        const deck = Deck.CURRENT;
        this.errors = new DeckValidator(deck).validate();
        this.deck_errors = this.errors.filter((error) => error.type.startsWith("deck."));
        this.zone_errors = this.errors.filter((error) => error.type.startsWith("zone."));
        this.card_errors = this.errors.filter((error) => error.type.startsWith("card."));
        console.log(this.errors);
        console.log(this.deck_errors);
        _DeckView.card_views = /* @__PURE__ */ new WeakMap();
        HTML.span({
          id: "deck-count",
          class: [this.deck_errors.length > 0 && "red"]
        }, [
          deck.count(),
          deck.format && HTML.span({ id: "format-count" }, deck.format.min_cards())
        ]);
        const show_zones = this.BY_ZONE && (deck.some((card) => !card.zone.is_default()) || this.zone_errors.some((error) => !error.zone.is_default()));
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
        const errors = this.zone_errors.filter((error) => error.zone === zone);
        if (cards.length === 0 && errors.length === 0) return null;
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
            { id: `${id}-label-div` },
            icon && HTML.img({ class: "icon", src: icon }),
            HTML.span({
              style: { font_weight: "bold" },
              ...l10n_attributes(zone.l10n_key())
            }, localise(zone.l10n_key())),
            Tooltip.target(HTML.span({
              id: `${id}-count`,
              class: ["count", errors.length > 0 && "red"],
              data_l10n_tooltip: errors[0] && `error.${errors[0].type}`,
              data_l10n_tooltip_data: errors[0]?.data
            }, ` (${cards.count()})`))
          )),
          this.render_groups(
            cards,
            `${id}-groups`,
            !zone.expanded
          )
        );
      }
      static render_groups(cards, id, collapsed = true) {
        const grouping = new this.GROUPING(cards.copy());
        return HTML.div(
          {
            id,
            class: "groups"
          },
          [
            ...grouping.groups().filter((group) => group?.cards?.length > 0 || group?.groups?.length > 0).map((group, j) => this.render_group(
              group,
              `${id}-group-${j}`,
              collapsed,
              grouping
            )),
            this.render_group(
              new Group({
                l10n: this.GROUPING.rest_l10n,
                cards: cards.filter((card) => !_DeckView.card_views.has(card))
              }),
              `${id}-ungrouped`,
              collapsed
            ),
            cards.length === 0 && HTML.div(
              {
                id: `${id}-empty-group`,
                class: ["group"]
              },
              HTML.div(
                {
                  id: `${id}-empty-stack`,
                  class: ["stack"]
                }
              )
            )
          ]
        );
      }
      static render_group(group, id = 0, collapsed = true, grouping) {
        if (!group) return null;
        const { cards, groups } = group;
        if (!cards?.length && !groups?.length) return null;
        const ordering = new this.ORDERING();
        return HTML.div(
          {
            id,
            class: "group"
          },
          (group.name || group.l10n) && HTML.div(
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
              HTML.span({
                style: { font_weight: "bold" },
                ...l10n_attributes(group.l10n)
              }, localise(group.l10n) ?? group.name),
              ` (${group.count()})`
            )
          ),
          groups && HTML.div(
            {
              id: `${id}-groups`,
              class: "groups"
            },
            groups.map((group2, i) => this.render_group(
              group2,
              `${id}-${i}`,
              collapsed,
              grouping
            )) ?? []
          ),
          cards && HTML.div(
            {
              id: `${id}-stack`,
              class: ["stack", collapsed && "collapsed"]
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
                    can_drag: true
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
      static name_l10n = "type";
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

// card-classifier/color-names.ts
function color_group(colors) {
  const code = colors.code(true);
  let icon_group = ICON[code] ?? {};
  let name_group = NAME[code] ?? {};
  let flavor_group = {
    ...ALLY.ravnica_guild,
    ...ENEMY.ravnica_guild,
    ...SHARD.alara_shard,
    ...WEDGE.tarkir_clan,
    ...FOUR_COLOR.theme
  }[code] ?? {};
  return {
    ...icon_group,
    name: colors.colors.join("") || "C",
    color: colors.gradient(),
    ...name_group,
    ...flavor_group
  };
}
var ICON, NAME, ALLY, ENEMY, SHARD, WEDGE, FOUR_COLOR;
var init_color_names = __esm({
  "card-classifier/color-names.ts"() {
    init_color_set();
    ICON = {
      c: { icon: "public/icon/colorless.svg" },
      w: { icon: "public/icon/white.svg" },
      u: { icon: "public/icon/blue.svg" },
      b: { icon: "public/icon/black.svg" },
      r: { icon: "public/icon/red.svg" },
      g: { icon: "public/icon/green.svg" }
    };
    NAME = Object.fromEntries(Object.entries(ColorSet.colors).map(([code, color]) => [
      code,
      { l10n: color.l10n() }
    ]));
    ALLY = {
      ravnica_guild: {
        uw: { l10n: "mtg.azorius", icon: "public/icon/azorius.svg" },
        bu: { l10n: "mtg.dimir", icon: "public/icon/dimir.svg" },
        br: { l10n: "mtg.rakdos", icon: "public/icon/rakdos.svg" },
        gr: { l10n: "mtg.gruul", icon: "public/icon/gruul.svg" },
        gw: { l10n: "mtg.selesnya", icon: "public/icon/selesnya.svg" }
      },
      hexhaven_college: {
        uw: { l10n: "mtg.fatehold" },
        bu: { l10n: "mtg.theorix" },
        br: { l10n: "mtg.stingerquill" },
        gr: { l10n: "mtg.konstrari" },
        gw: { l10n: "mtg.vigorbloom" }
      }
    };
    ENEMY = {
      ravnica_guild: {
        bw: { l10n: "mtg.orzhov", icon: "public/icon/orzhov.svg" },
        ru: { l10n: "mtg.izzet", icon: "public/icon/izzet.svg" },
        bg: { l10n: "mtg.golgari", icon: "public/icon/golgari.svg" },
        rw: { l10n: "mtg.boros", icon: "public/icon/boros.svg" },
        gu: { l10n: "mtg.simic", icon: "public/icon/simic.svg" }
      },
      strixhaven_college: {
        bw: { l10n: "mtg.silverquill", icon: "public/icon/silverquill.svg" },
        ru: { l10n: "mtg.prismari", icon: "public/icon/prismari.svg" },
        bg: { l10n: "mtg.witherbloom", icon: "public/icon/witherbloom.svg" },
        rw: { l10n: "mtg.lorehold", icon: "public/icon/lorehold.svg" },
        gu: { l10n: "mtg.quandrix", icon: "public/icon/quandrix.svg" }
      }
    };
    SHARD = {
      alara_shard: {
        buw: { l10n: "mtg.esper" },
        bru: { l10n: "mtg.grixis" },
        bgr: { l10n: "mtg.jund" },
        grw: { l10n: "mtg.naya" },
        guw: { l10n: "mtg.bant" }
      },
      new_capenna_family: {
        buw: { l10n: "mtg.obscura", icon: "public/icon/obscura.svg" },
        bru: { l10n: "mtg.maestros", icon: "public/icon/maestros.svg" },
        bgr: { l10n: "mtg.riveteers", icon: "public/icon/riveteers.svg" },
        grw: { l10n: "mtg.cabaretti", icon: "public/icon/cabaretti.svg" },
        guw: { l10n: "mtg.brokers", icon: "public/icon/brokers.svg" }
      }
    };
    WEDGE = {
      tarkir_clan: {
        bgw: { l10n: "mtg.abzan", icon: "public/icon/abzan.svg" },
        ruw: { l10n: "mtg.jeskai", icon: "public/icon/jeskai.svg" },
        bgu: { l10n: "mtg.sultai", icon: "public/icon/sultai.svg" },
        brw: { l10n: "mtg.mardu", icon: "public/icon/mardu.svg" },
        gru: { l10n: "mtg.temur", icon: "public/icon/temur.svg" }
      },
      ikoria_triome: {
        bgw: { l10n: "mtg.indatha" },
        ruw: { l10n: "mtg.raugrin" },
        bgu: { l10n: "mtg.zagoth" },
        brw: { l10n: "mtg.savai" },
        gru: { l10n: "mtg.ketria" }
      },
      apocalypse_wedge: {
        bgw: { l10n: "mtg.necra" },
        ruw: { l10n: "mtg.raka" },
        bgu: { l10n: "mtg.ana" },
        brw: { l10n: "mtg.dega" },
        gru: { l10n: "mtg.ceta" }
      }
    };
    FOUR_COLOR = {
      theme: {
        bruw: { l10n: "mtg.artifice" },
        bgru: { l10n: "mtg.aggression" },
        bgrw: { l10n: "mtg.chaos" },
        gruw: { l10n: "mtg.altruism" },
        bguw: { l10n: "mtg.growth" }
      },
      nephilim: {
        bruw: { l10n: "mtg.yore-tiller" },
        bgru: { l10n: "mtg.glint-eye" },
        bgrw: { l10n: "mtg.dune-brood" },
        gruw: { l10n: "mtg.ink-treader" },
        bguw: { l10n: "mtg.witch-maw" }
      }
    };
  }
});

// card-classifier/color.ts
var Color3;
var init_color = __esm({
  "card-classifier/color.ts"() {
    init_color_set();
    init_card_classifier();
    init_type();
    init_group();
    init_color_names();
    Color3 = class extends CardClassifier {
      static name_l10n = "color";
      split_by_face = true;
      groups() {
        return this.group_by_face(
          (face) => face.is_type("Land") ? 0 : ColorSet.index(face.colors()) + 1,
          void 0,
          [
            new Group({
              l10n: "mtg.land",
              value: 0,
              ...Type.TYPE_GROUPS["Land"]
            }),
            ...Object.values(ColorSet.colors).map((colors, index) => new Group({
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
      static name_l10n = "color-identity";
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
      static name_l10n = "mana-value";
      static rest_l10n = "mana-value.none";
      split_by_face = true;
      groups() {
        return this.group_by_face(
          (face) => face.is_type("Land") ? -1 : face.mana_value(),
          (mv) => mv < 0 ? {
            l10n: "mtg.land",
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
      static name_l10n = "set";
      static rest_l10n = "unspecified";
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
    init_card_classifier();
    init_group();
    RARITIES = {
      common: { l10n: "rarity.common" },
      uncommon: { l10n: "rarity.uncommon", color: ["var(--silver)"] },
      rare: { l10n: "rarity.rare", color: ["var(--gold)"] },
      mythic: { l10n: "rarity.mythic", color: ["var(--red)"] },
      special: { l10n: "rarity.special", color: ["var(--purple)"] },
      bonus: { l10n: "rarity.bonus", color: ["var(--orange)"] }
    };
    Rarity = class extends CardClassifier {
      static name_l10n = "rarity";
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
      static name_l10n = "tag";
      static rest_l10n = "tag.none";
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
      static name_l10n = "card-name";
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
      static name_l10n = "price.usd";
      compare(a, b) {
        return this.compare_card_number(a, b, (card) => Number.parseFloat(card.card?.prices?.usd));
      }
    };
    PriceEUR = class extends CardClassifier {
      static name_l10n = "price.eur";
      compare(a, b) {
        return this.compare_card_number(a, b, (card) => Number.parseFloat(card.card?.prices?.eur));
      }
    };
    PriceTIX = class extends CardClassifier {
      static name_l10n = "price.tix";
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
      static name_l10n = "rank.edhrec";
      compare(a, b) {
        return this.compare_card_number(a, b, (card) => card.card?.edhrec_rank);
      }
    };
    RankPenny = class extends CardClassifier {
      static name_l10n = "rank.penny";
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
    init_deck_view();
    init_group();
    Subtype = class _Subtype extends CardClassifier {
      static name_l10n = "type.sub";
      static SUBTYPE_ORDER = [
        "Plains",
        "Island",
        "Swamp",
        "Mountain",
        "Forest"
      ];
      static SUBTYPE_GROUPS = {
        "Plains": { icon: "public/icon/white.svg", color: ["var(--yellow)"] },
        "Island": { icon: "public/icon/blue.svg", color: ["var(--blue)"] },
        "Swamp": { icon: "public/icon/black.svg", color: ["var(--purple)"] },
        "Mountain": { icon: "public/icon/red.svg", color: ["var(--red)"] },
        "Forest": { icon: "public/icon/green.svg", color: ["var(--green)"] }
      };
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
                l10n: `type.all-${type}`,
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
      static name_l10n = "keyword";
      static rest_l10n = "keyword.none";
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
      static name_l10n = "artist";
      static rest_l10n = "artist.none";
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
      static name_l10n = "type.primary";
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
      }
      post_action() {
        const { deck, field } = this;
        deck.render_hooks();
        if (field === "game") {
          deck.load();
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
    init_color();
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
        const file_input = HTML.input({
          id: "deck-file-input",
          oninput: (input) => {
            const file = input.files[0];
            const [title] = file.name.split(".");
            file.text().then((input2) => Deck.load_current(input2, title));
          }
        });
        HTML.button({
          id: "deck-collapse",
          onclick: () => this.toggle()
        });
        HTML.button({
          id: "deck-new",
          onclick: () => Deck.clear_current()
        });
        HTML.button({
          id: "deck-upload",
          onclick: () => file_input.click()
        });
        HTML.button({
          id: "deck-download",
          onclick: () => {
            console.log(Deck.CURRENT.to_string());
          }
        });
        new Dropdown(
          {
            id: "language",
            value: CURRENT_LANGUAGE.code().toUpperCase(),
            data_alignment: "top-left",
            onoptionfocus: ({ value }, input, dropdown) => {
              change_language(value);
              dropdown.value = value.code().toUpperCase();
              input.style.width = `${value.code().length}ch`;
              document.body.setAttribute("dir", value.is_rtl ? "rtl" : "ltr");
            },
            splitby: " - "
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
            ...l10n_value_attributes(DeckView.GROUPING.name_l10n),
            readonly: true,
            onoptionfocus: ({ value }) => {
              DeckView.GROUPING = value;
              DeckView.render();
            },
            synconfocus: true
          },
          this.CARD_GROUPINGS.map((grouping) => ({
            l10n: grouping.name_l10n,
            value: grouping
          }))
        );
        new Dropdown(
          {
            id: "order-by",
            ...l10n_value_attributes(DeckView.ORDERING.name_l10n),
            readonly: true,
            onoptionfocus: ({ value }) => {
              DeckView.ORDERING = value;
              DeckView.render();
            },
            synconfocus: true
          },
          this.CARD_ORDERINGS.map((ordering) => ({
            l10n: ordering.name_l10n,
            value: ordering
          }))
        );
        new Dropdown(
          {
            id: "deck-format",
            value: "",
            ...l10n_value_attributes(Deck.CURRENT.format?.l10n_key()),
            readonly: true,
            onoptionfocus: ({ value }) => DeckEditField.do("format", value).replaceable(),
            onoptionselect: ({ value }) => DeckEditField.do("format", value),
            synconfocus: true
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
            ...l10n_value_attributes(Deck.CURRENT.game?.l10n_key()),
            readonly: true,
            onoptionfocus: ({ value }) => DeckEditField.do("game", value).replaceable(),
            onoptionselect: ({ value }) => DeckEditField.do("game", value),
            synconfocus: true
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
        HTML.input({
          id: "show-quantity",
          onchange: (input) => {
            HTML.div({ id: "deck-cards" }).classList.toggle("show-quantity", input.checked);
          }
        });
        HTML.input({
          id: "compact-mode",
          onchange: (input) => {
            HTML.div({ id: "deck-cards" }).classList.toggle("compact", input.checked);
          }
        });
        HTML.input({
          id: "name-overlays",
          onchange: (input) => {
            HTML.div({ id: "deck-cards" }).classList.toggle("show-name-overlays", input.checked);
          }
        });
      }
      static update() {
        HTML.h2({ id: "deck-title" }, Deck.CURRENT.title);
        set_l10n_value(HTML.input({ id: "deck-format" }), Deck.CURRENT.format?.l10n_key(), "");
        set_l10n_value(HTML.input({ id: "deck-game" }), Deck.CURRENT.game?.l10n_key(), "");
        this.update_background();
      }
      static update_background() {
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
  Tooltip.initialise();
}
var init_initialise_ui = __esm({
  "ui/initialise-ui.ts"() {
    init_deck_panel();
    init_search();
    init_tooltip();
  }
});

// main.js
var require_main = __commonJS({
  "main.js"(exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    var initialise_ui_1 = (init_initialise_ui(), __toCommonJS(initialise_ui_exports));
    var deck_1 = (init_deck(), __toCommonJS(deck_exports));
    var storage_1 = (init_storage(), __toCommonJS(storage_exports));
    var catalog_1 = (init_catalog(), __toCommonJS(catalog_exports));
    (0, initialise_ui_1.initialise_ui)();
    storage_1.Storage.load_deck();
    if (deck_1.Deck.CURRENT.length === 0) {
      deck_1.Deck.load_current(`
        Lightning Bolt
        Grizzly Bears *F*
        Etali, Primal Conqueror *ET*
    `);
    }
    catalog_1.Catalog.load();
  }
});
export default require_main();
