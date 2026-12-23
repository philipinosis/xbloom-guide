/* xBloom recipe engine. Pure logic: no DOM, no storage, no network.
   Spec: BRIEF_v8_factor_engine.md section 3. Test: qa-evidence/engine_test.js.
   Grind numbers are Studio steps. "+" is coarser. */
(function () {
  "use strict";

  const ORIGINS=[
    [/\b(ethiopia|ethiopian|yirgacheffe|guji|sidamo|sidama)\b/, "Floral and bright up front, with peach and lemon. The body is light and tea-like."],
    [/\bkenya\b/, "Blackcurrant and tomato-leaf brightness with a juicy body."],
    [/\bcolombia[n]?\b/, "Red apple and caramel, with a soft nutty finish."],
    [/\bbrazil(ian)?\b/, "Peanut and cocoa, with heavy sweetness. Low acidity."],
    [/\bguatemala[n]?\b/, "Cocoa and orange over a firm body. It finishes dry."],
    [/\bcosta\s*rica[n]?\b/, "Apricot and cane sugar, with a crisp finish."],
    [/\bhondura[ns]\b/, "Milk chocolate and dried apricot. Mild acidity."],
    [/\bel\s*salvador\b/, "Almond and red apple, with soft caramel."],
    [/\bnicaragua[n]?\b/, "Toffee and walnut with a gentle citrus edge."],
    [/\bmexic(o|an)\b/, "Brown sugar and cocoa, with a light nutty edge. Easy body."],
    [/\bperu(vian)?\b/, "Mild cocoa and hazelnut with soft citrus."],
    [/\b(rwanda[n]?|burundi)\b/, "Red berry and orange peel over a silky body."],
    [/\b(sumatra[n]?|indonesia[n]?|sulawesi)\b/, "Earthy cedar and dark chocolate. Heavy body, low acidity."],
    [/\b(panama|gei?sha)\b/,"Jasmine and bergamot with papaya. The body is very light."],
    [/\byemen(i)?\b/, "Dried fruit and spice over cocoa. Wild and heavy."],
    [/\bindia[n]?\b/, "Spice and cocoa over a thick, low-acid body."],
    [/\buganda[n]?\b/, "Dark fruit and cocoa with a dense body."],
    [/\becuador(ian)?\b/, "Cane sugar and stone fruit, with a round body."],
    [/\bbolivia[n]?\b/, "Caramel and orange over a clean, light body."],
    [/\btanzania[n]?\b/, "Black tea and citrus with a crisp finish."],
    [/\b(papua|png)\b/, "Sweet tobacco and cocoa. Heavy body."],
    [/\bvietnam(ese)?\b/, "Dark cocoa and roasted nut. Very low acidity."],
    [/\b(yunnan|chin(a|ese))\b/, "Dried longan and cocoa, with gentle acidity."],
    [/\b(congo|drc)\b/, "Plum and cocoa over a syrupy body."],
    [/\bblend\b/, "Built for balance: chocolate sweetness and a steady body."]
  ];
  const PROCESS_NOTE={
    natural:"Natural process brings berry and winey sweetness. Look for fruit, not ferment funk.",
    honey:"Honey process adds syrupy sweetness, halfway between clean and fruity.",
    washed:"Washed process keeps it clean. Acidity and clarity lead."
  };
  const ROAST_NOTE={
    light:"Bright and juicy, with the sweetness arriving late.",
    medium:"Sweetness sits in the middle with a clean finish.",
    dark:"Toast and molasses, with the roast sitting on top."
  };
  const ROAST_LOOK={
    light:"Brightness should read as juice, not as sourness.",
    medium:"The body should come out round, with no bitter edge.",
    "medium-dark":"Expect cocoa and caramel. Harshness means you pulled too much.",
    dark:"Smoke should show without ash. Harshness means you pulled too much."
  };
  // Chip labels, in the order of ORIGINS.
  const ORIGIN_LABEL = ["Ethiopia", "Kenya", "Colombia", "Brazil", "Guatemala", "Costa Rica",
    "Honduras", "El Salvador", "Nicaragua", "Mexico", "Peru", "Rwanda or Burundi", "Indonesia",
    "Panama or Gesha", "Yemen", "India", "Uganda", "Ecuador", "Bolivia", "Tanzania",
    "Papua New Guinea", "Vietnam", "China", "Congo", "Blend"];
  const NOTE_ANAEROBIC = "Anaerobic ferment pushes bold fruit and spice. Back off if it turns boozy.";
  const NOTE_EXPERIMENTAL = "Experimental process brings loud fruit and some funk.";
  const NOTE_WET_HULLED = "Wet hulling adds earth and spice over a heavy body.";
  const NOTE_ICED = "Over ice it tastes crisp, and the sweetness shows as the ice melts.";

  const RATIOS = { lighter: 17, standard: 16, stronger: 15 };
  const ICED_RATIOS = { lighter: 16, standard: 15, stronger: 14 };
  const SAY = { lighter: "A lighter cup is", standard: "Standard strength is", stronger: "A stronger cup is" };
  const BAND = { studio: [30, 75], original: [10, 30] };

  // shape: offsets from T for the bloom, the second pour and the last pour.
  const BRIGHT = [-1, 1, -1], STEADY = [1, 0, -1], FALLING = [2, 1, -1];
  const ROASTS = {
    light: { temp: 3, grind: -2, shape: BRIGHT, note: "light" },
    "medium-light": { temp: 2, grind: -1, shape: BRIGHT, note: "light" },
    medium: { temp: 0, grind: 0, shape: STEADY, note: "medium" },
    "medium-dark": { temp: -1, grind: 2, shape: BRIGHT, note: "dark" },
    dark: { temp: -2, grind: 3, shape: BRIGHT, note: "dark" }
  };
  const PROCS = {
    washed: { temp: 0, grind: 0 },
    natural: { temp: -1, grind: 0 },
    honey: { temp: -1, grind: 0 },
    experimental: { temp: -2, grind: 1 },
    unsure: { temp: 0, grind: 0 }
  };
  // slope: how much each later pour shrinks, in percent of the first one.
  const GOALS = {
    clean: { rpm: 120, rpmGrind: 0, pours: 4, bloom: 3.7, slope: 18 },
    balanced: { rpm: 100, rpmGrind: -1, pours: 4, bloom: 3.3, slope: 8 },
    full: { rpm: 80, rpmGrind: -2, pours: 5, bloom: 3, slope: 0 }
  };

  const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
  const round5 = x => Math.round(x / 5) * 5;
  const awayFromZero = x => Math.sign(x) * Math.round(Math.abs(x));
  const pick = (table, v, dflt) => typeof v === "string" && Object.prototype.hasOwnProperty.call(table, v) ? v : dflt;
  const whole = x => Number.isFinite(x) ? Math.round(x) : 0;
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const lower = text => typeof text === "string" ? text.slice(0, 200).toLowerCase() : "";

  /** Whole UTC days since 1970 for a real "YYYY-MM-DD" date, else null. */
  function dayNumber(v) {
    if (typeof v !== "string" || !/^\d{4}-\d\d-\d\d$/.test(v)) return null;
    const d = new Date(v);
    // The round trip rejects February 30. A year before 2000 is a slip.
    return v < "2000" || isNaN(d) || d.toISOString().slice(0, 10) !== v ? null : d / 864e5;
  }

  const todayNumber = v => dayNumber(v) || Math.floor(Date.now() / 864e5);

  // A roast in the coffee text. "Light to medium body" is a tasting phrase.
  const ROAST_TO = "[-–\\s/]+(?:to[-–\\s]+)?";
  const ROAST_PAIR = "(?:med(?:ium)?" + ROAST_TO + "(?:light|dark)|(?:light|dark)" + ROAST_TO + "med(?:ium)?)";
  const ROAST_IN = (() => {
    const level = "roast(?:ed)?(?:\\s+level)?\\s*:?\\s*";
    const taste = "(?![-–\\s]+(?:body|bodied|acidity|chocolate|cocoa|sweetness|fruits?|cherr(?:y|ies)|finish|mouthfeel)\\b)";
    return new RegExp("\\b(?:(?:" + level + ")?" + ROAST_PAIR + "\\b" + taste + "(?:[- ]?roast(?:ed)?)?"
      + "|(?:light(?:ly)?|medium|dark|french|italian|vienna|nordic|blonde?)[- ]?roast(?:ed)?"
      + "|full[- ]city\\+?(?:[- ]roast(?:ed)?)?|city\\+(?:[- ]roast)?|(?:city|cinnamon|espresso)[- ]roast"
      + "|" + level + "(?:light|medium|dark)\\b" + taste + "(?!" + ROAST_TO + "(?:med(?:ium)?|light|dark)\\b))(?!\\w)", "i");
  })();
  // "Light roast" beats any other roast word, such as "dark-roasted almond".
  const ROAST_STATED = new RegExp("\\b(?:" + ROAST_PAIR + "|light|medium|dark)[- ]?roast\\b");

  function readRoast(low) {
    const words = (ROAST_STATED.exec(low) || ROAST_IN.exec(low) || [""])[0];
    const side = /dark|french|italian|vienna|full|espresso/.test(words) ? "dark"
      : /light|nordic|blond|cinnamon|city[- ]roast/.test(words) ? "light" : "";
    return /med|city|espresso/.test(words) ? "medium" + (side && "-" + side) : side;
  }

  // "1,900 masl", "1 900 m", "1.700-1.900 msnm", "6,200 ft", "altitude 1800".
  const METRES = "[1-9][,. ]\\d{3}|\\d{3,4}";
  const ALTITUDE_IN = (() => {
    const unit = "(?:m(?:ts|et(?:er|re)s?|\\.?s\\.?n\\.?m)?|ft|feet)(?:\\.?\\s*a\\.?s\\.?l|\\s+above\\s+sea\\s+level)?\\b\\.?";
    const word = "\\b(?:(?:(?:high|low)[- ])?(?:altitude|elevation)(?:\\W{1,2}" + unit + ")?|masl)\\W{0,3}(?:of\\s+)?";
    const range = no => {
      const num = no + "(?:" + METRES + ")\\+?";
      return num + "(?:(?:\\s*(?:" + unit + ")?\\s*(?:[-–—~/]|to)\\s*|\\s*" + unit + "\\s*\\()" + num + ")?";
    };
    // With no unit, "2025" and "2020 harvest" are years and "340 g" is a weight.
    const year = "(?!20[1-3][1-9]\\b|(?:19|20)\\d\\d\\s+(?:harvest|crop)\\b)";
    return new RegExp("(?:^|[^\\d.,])(?:(?:" + word + ")?" + range("") + "\\s*" + unit + "\\)?|" + word + range(year) + "(?!\\d|\\s*(?:g|grams?|oz)\\b))", "gi");
  })();
  const NOT_ALTITUDE = /\b(?:lot|batch|harvest(?:ed)?|crop|est(?:ablished)?|since|no)\W*$/;

  function readAltitude(low) {
    for (const found of low.matchAll(ALTITUDE_IN)) {
      const m = found[0], all = [...m.matchAll(new RegExp("(" + METRES + ")\\+?\\s*([mf]?)", "g"))];
      const unit = all[all.length - 1][2] || (/f[te]/.test(m) ? "f" : "m");
      // "Lot 1100 - 1,800 masl": the first number is a label.
      if (all[1] && /^\d+$/.test(all[0][1]) && !all[0][2] && NOT_ALTITUDE.test(low.slice(0, found.index + 1))) all.shift();
      // Metres beside feet: the bag's own metres count.
      const metric = all.filter(x => (x[2] || unit) === "m");
      const [a, b = a] = (metric[0] ? metric : all).map(x => x[1].replace(/\D/, "") * (metric[0] ? 1 : 0.3048));
      // A pair that is no range keeps the second.
      const metres = Math.round(a > b || a < 300 ? b : (a + b) / 2);
      if (metres >= 300 && metres <= 3000) return metres;
    }
    return null;
  }

  // A roast date: "roasted on Dec 20", "roast date 12/20/2026", "roasted 3 days ago", "9 days off roast".
  // A date with no roast word beside it is a lot or a harvest.
  const MONTHS = "jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec";
  const ROASTED_IN = (() => {
    const level = "(?:(?:" + ROAST_PAIR + "|light(?:ly)?|medium|dark|fresh(?:ly)?)[- ]?)?";
    const cue = "\\b" + level + "(?:roasted|roast\\s+date)[\\s:(]*(?:on\\s+)?";
    const month = "(" + MONTHS + ")(?:uary|ruary|ch|il|e|y|ust|t|tember|ober|ember)?\\.?\\s*";
    // "Dec 20 2000 m" and "Dec 20, 2025 harvest" hold no roast year.
    const year = "(?:,?\\s+(20\\d\\d)(?![-–\\d]|\\s*(?:m(?:asl|snm|et\\w+)?|ft|feet|harvest|crop)\\b))?";
    const span = "(\\d{1,3})[-\\s]*(?:day|week)s?\\s+";
    return new RegExp(cue + "(?:(today|yesterday)\\b|" + span + "ago\\b|(\\d{4}-\\d\\d-\\d\\d)(?!\\d)"
      + "|" + month + "(\\d\\d?)(?:st|nd|rd|th)?(?!\\d)" + year
      + "|(\\d\\d?)/(\\d\\d?)(?:/((?:20)?\\d\\d))?(?![\\d/]))"
      + "|(?:^|[^\\d.])" + span + "off[-\\s]+roast\\b", "i");
  })();

  // The roast date as "YYYY-MM-DD", or null. A future date, or one over two years back, is a slip.
  function readRoasted(low, today) {
    const m = ROASTED_IN.exec(low);
    if (!m) return null;
    const [, word, ago, iso, month, monthDay, monthYear, slashMonth, slashDay, slashYear, off] = m;
    const text = day => new Date(day * 864e5).toISOString().slice(0, 10);
    const two = x => ("0" + x).slice(-2);
    let day;
    if (word) day = word === "today" ? today : today - 1;
    else if (ago || off) day = today - (ago || off) * (/week/.test(m[0]) ? 7 : 1);
    else if (iso) day = dayNumber(iso);
    else {
      const monthNo = month ? MONTHS.indexOf(month) / 4 + 1 : slashMonth;
      const inYear = y => dayNumber(y + "-" + two(monthNo) + "-" + two(monthDay || slashDay));
      const year = monthYear || slashYear, now = +text(today).slice(0, 4);
      day = inYear(year ? "20" + year.slice(-2) : now);
      // With no year, the date is the last one that has passed.
      if (!year && (day === null || day > today)) day = inYear(now - 1);
    }
    return day !== null && day <= today && today - day <= 730 ? text(day) : null;
  }

  // "Iced tea" is a tasting phrase.
  const ICED = /\b(iced(?![- ](\w+ )?tea\b)|over ice)\b/;

  const TASTING = /(\b(notes?|hints?|tast(es?|ing)|flavou?rs?|sweetness)|-like)\b/;
  const VARIETY = /\b(caturra|catuai|bourbon|typica|castillo|pacamara|heirloom|sl ?\d\d)\b/;

  // The process in the coffee text. "Notes of honey" is a tasting phrase.
  function readProcess(low) {
    if (/\b(anaerobic|carbonic|co[- ]?ferment(ed|ation)?|infused(?![- ]notes?\b)|thermal[- ]shock(ed)?)\b/.test(low)) return "experimental";
    const text = low.replace(/\b(semi|non)[- ](washed|dry|wet)\b|\bnatural (?=sweet|sugar)/g, " ")
      .replace(/\bpulped[- ]natural\b/g, "honey process")
      .replace(/\bdry[- ]process/g, "natural process").replace(/\bwet[- ]process(ed)?\b/g, "washed")
      .replace(/\b(black|red|yellow|white|gold)[- ]honey\b/g, "$1_honey")
      .replace(/\bhoney(?=[- ](like|sweetness|notes?(?! of)|flavou?rs?)\b)/g, " ")
      .replace(new RegExp(TASTING.source + "[^.;|]*", "g"), x => x.replace(/\bhoney\b(?![- ]process)/g, " "))
      // "Costa Rica, honey, Caturra": honey beside an origin or a variety is a process.
      .replace(/([^\s,]* ?[^\s,]*), honey(?=, ([a-z][^,]*))/g, (x, before, after) => !TASTING.test(low)
        && [[VARIETY], ...ORIGINS].some(o => o[0].test(before + "," + after)) ? x : before + " ")
      .replace(/\bhoney (and|&) (?!washed|natural|dry|wet)|\b(?!washed|natural|process)[^\s,]+ (and|&) honey\b(?![- ]process)/g, " ");
    // A stated process beats a bare word.
    return (/(natural|honey)[- ]process(ed)?\b/.exec(text) || [])[1]
      || ["washed", "natural", "honey"].find(x => new RegExp("(\\b|_)" + x + "\\b").test(text));
  }

  // Decaf by name or by method. "Sugarcane sweetness" is a tasting phrase.
  const DECAF = /\b(de-?caf(f?einated)?|descafeinad[oa]|caffeine[- ]free|swiss[- ]water|swp|mountain[- ]water|ethyl[- ]acetate|e\.a\.|ea[- ]process(ed)?|sugar ?cane\W{1,3}(ea|process(ed)?|decaf))(?!\w)/;

  const WET_HULLED = /\b(wet[- ]hulled|giling basah)\b/;

  /**
   * Find brewing facts in the coffee text. Only keys that were found are present.
   * @param {string} text
   * @param {string} [today] "YYYY-MM-DD", else the clock
   * @returns {{roast?:string, process?:string, wet_hulled?:true, decaf?:true,
   *   altitude_m?:number, roasted?:string, serve?:"iced", ethiopian?:true, origin?:string}}
   */
  function read(text, today) {
    const low = lower(text), out = {};
    const roast = readRoast(low);
    if (roast) out.roast = roast;
    const process = readProcess(low);
    if (process) out.process = process;
    if (WET_HULLED.test(low)) out.wet_hulled = true;
    if (DECAF.test(low)) out.decaf = true;
    // Without the date, so "Dec 2 900 m" is not 2,900 m.
    const altitude = readAltitude(low.replace(ROASTED_IN, " "));
    if (altitude !== null) out.altitude_m = altitude;
    const roasted = readRoasted(low, todayNumber(today));
    if (roasted) out.roasted = roasted;
    if (ICED.test(low)) out.serve = "iced";
    const at = ORIGINS.findIndex(x => x[0].test(low));
    if (at >= 0) out.origin = ORIGIN_LABEL[at];
    if (ORIGINS[0][0].test(low) || /\b(heirloom|landrace|74110|74112)\b/.test(low)) out.ethiopian = true;
    return out;
  }

  /**
   * Tasting note, one to four lines.
   * @param {string} text coffee text
   * @param {string} roast one of the five roasts
   * @param {string} [process] the resolved process
   * @param {{iced?:boolean}} [extra]
   * @returns {string}
   */
  function notes(text, roast, process, extra) {
    const low = lower(text);
    const r = pick(ROASTS, roast, "medium"), key = ROASTS[r].note;
    const origin = (ORIGINS.find(x => x[0].test(low)) || ["", ""])[1];
    const iced = extra && extra.iced;
    const special = [
      WET_HULLED.test(low) && NOTE_WET_HULLED,
      process === "experimental" && (/\b(anaerobic|co-?ferment(ed)?)\b/.test(low) ? NOTE_ANAEROBIC
        : NOTE_EXPERIMENTAL + (iced ? "" : " Cooler water keeps it in check."))
    ].filter(Boolean).join(" ");
    const proc = special || PROCESS_NOTE[pick(PROCESS_NOTE, process, "")] || "";
    // The origin or the process may have described the body already.
    const look = r === "medium" && /\bbody\b/.test(origin + proc) ? "" : ROAST_LOOK[r] || ROAST_LOOK[key];
    const bright = /bright|floral|jasmine|blackcurrant|citrus|berry|juicy|tea-like|acidity/i;
    const lines = r === "dark" && bright.test((origin + " " + proc).replace(/low acidity/i, ""))
      ? [special ? "" : ROAST_NOTE.dark,
        "The roast covers most of the origin here. Expect cocoa and toast ahead of fruit.",
        special, look]
      : origin ? [origin, proc, look] : [ROAST_NOTE[key], special, look];
    if (iced) lines.push(NOTE_ICED);
    return lines.filter(Boolean).join("\n");
  }

  /** Split the water into pours: the bloom first, then shrinking shares of the rest. */
  function buildPours(o) {
    const rest = o.total - o.bloom;
    const split = later => {
      const weights = Array.from({ length: later }, (_, i) => 100 - o.slope * i);
      const sum = weights.reduce((a, b) => a + b, 0);
      const mls = weights.map(w => Math.ceil(rest * w / (sum * 5)) * 5);
      mls[later - 1] = rest - mls.slice(0, -1).reduce((a, b) => a + b, 0);
      return mls;
    };
    let count = o.count;
    while (count < 9 && Math.max(...split(count - 1)) > 160) count++;
    const [first, second, last] = o.shape;
    return [o.bloom, ...split(count - 1)].map((ml, i) => {
      const offset = i === 0 ? first : second + (last - second) * (i - 1) / (count - 2);
      return {
        label: i === 0 ? "Bloom" : "Pour " + (i + 1),
        ml,
        pause_s: i === 0 ? o.bloomPause : i === count - 1 ? 0 : 15,
        shake_before: false,
        shake_after: i === 0,
        temp_c: clamp(o.temp + awayFromZero(offset), 85, 95)
      };
    });
  }

  /** Grams of ice in an iced drink of `total` (water and ice together). */
  const iceFor = total => round5(total * 0.37);

  /** Brew time range in seconds: [lo, hi]. */
  function brewTime(pours, flow) {
    const sum = key => pours.reduce((a, x) => a + x[key], 0);
    const seconds = sum("ml") / flow + sum("pause_s");
    return [round5(seconds + 30), round5(seconds + 60)];
  }

  /**
   * Scale pours to a new water total. Count, pauses, shakes and temperatures stay.
   * A pour that would pass 160 ml becomes two.
   */
  function rescale(pours, total) {
    const old = pours.reduce((a, x) => a + x.ml, 0), later = pours.slice(1).map(x => x.ml);
    const spread = a => Math.max(...a) - Math.min(...a);
    // Even pours share alike, or they drift apart. The last one may have been short.
    const even = later.length > 2 && (spread(later) <= 5 || !spread(later.slice(0, -1)));
    const out = pours.map((x, i) => ({ ...x,
      ml: Math.max(5, round5((even && i ? (old - pours[0].ml) / later.length : x.ml) * total / old)) }));
    // Add from pour 2 on, or take from the last pour back. The odd ml go on the last pour or the
    // bloom. So no pour outgrows the one before it.
    const n = out.length, odd = total % 5;
    let d = total - odd - out.reduce((a, x) => a + x.ml, 0);
    for (let i = 1; d > 0; i++, d -= 5) out[i % n].ml += 5;
    for (let i = n - 1; d < 0 && out.some(x => x.ml > 5); i = (i || n) - 1)
      if (out[i].ml > 5) { out[i].ml -= 5; d += 5; }
    out[out[n - 1].ml + odd <= out[n - 2]?.ml ? n - 1 : 0].ml += odd;
    for (let i; (i = out.findIndex(x => x.ml > 160)) >= 0;) {
      const x = out[i], half = Math.ceil(x.ml / 10) * 5;
      if (out.length > 8) { // the machine takes nine pours
        out.reduce((a, y) => y.ml < a.ml ? y : a).ml += x.ml - 160;
        x.ml = 160;
        continue;
      }
      out.splice(i, 1, { ...x, ml: half, pause_s: Math.max(15, x.pause_s) },
        { ...x, label: "Pour 0", ml: x.ml - half, shake_before: false, shake_after: false });
      out.forEach((y, k) => { if (/^Pour \d+$/.test(y.label)) y.label = "Pour " + (k + 1); });
    }
    return out;
  }

  /**
   * Build a recipe. Any missing or malformed field takes its default (spec 3.1).
   * @param {object} p {model, coffee, roast, process, cups, strength, goal, serve, roasted,
   *   altitude_m, touched, tune, today}
   * @returns {object} the recipe, without `name` and `adjust`, which the page adds
   */
  function recipe(p) {
    p = p && typeof p === "object" ? p : {};
    const text = read(p.coffee, p.today);
    const touched = name => Array.isArray(p.touched) && p.touched.includes(name);
    const original = p.model === "original";
    const iced = p.serve === "iced";
    const strength = pick(RATIOS, p.strength, "standard");
    const goalName = pick(GOALS, p.goal, "balanced"), goal = GOALS[goalName];

    const roastName = (!touched("roast") && text.roast) || pick(ROASTS, p.roast, "medium");
    const roast = ROASTS[roastName];
    const formProcess = pick(PROCS, p.process, "unsure");
    const process = formProcess === "unsure" && !touched("process") && text.process || formProcess;
    const proc = PROCS[process];

    const formAltitude = Number.isInteger(p.altitude_m) && p.altitude_m >= 0 && p.altitude_m <= 3000;
    const altitude = formAltitude ? p.altitude_m
      : !touched("altitude") && text.altitude_m !== undefined ? text.altitude_m : null;
    const dense = altitude !== null && !["medium-dark", "dark"].includes(roastName);
    const high = dense && altitude >= 1700, low = dense && altitude < 1200;

    const today = todayNumber(p.today);
    const roastedDay = dayNumber(p.roasted || text.roasted);
    const age = roastedDay === null || roastedDay > today ? null : today - roastedDay;
    const veryFresh = age !== null && age < 7, fresh = age !== null && age < 14, old = age > 42;

    // Temperature, 3.4
    const altitudeTemp = high && !fresh ? 1 : low ? -1 : 0;
    const ageTemp = veryFresh ? -2 : fresh ? -1 : 0;

    // Grind, 3.5
    const fines = text.ethiopian || text.decaf;
    const altitudeGrind = high ? -1 : low ? 1 : 0;
    const dose = !original && Number(p.cups) === 2 ? 18 : 15;
    const doseGrind = Math.round((dose - 15) * 2 / 3);
    const count = iced ? 3 : clamp(goal.pours + (veryFresh ? -1 : old ? 1 : 0), 3, 5);

    // Factors, 3.7: add one at a time, then read the machine's numbers.
    // An effect names what moved in them, so rounding and limits never leave a false claim.
    let bean = 0, other = original ? 0 : GOALS.balanced.rpmGrind, heat = 0;
    const settings = () => {
      const core = 56 + clamp(bean, -6, 6) + other;
      return {
        grind: original ? clamp(Math.round(26 + (core - 59.5) / 2.7), 10, 30) : clamp(core, 30, 75),
        temp_c: 91 + clamp(heat, -5, 4)
      };
    };
    let now = settings();
    const factors = [], causes = [];
    const moveTo = (next, label, cause, ...more) => {
      const dGrind = next.grind - now.grind, dTemp = next.temp_c - now.temp_c;
      const effect = [
        dGrind ? (dGrind < 0 ? "finer grind" : "coarser grind") : "",
        dTemp ? Math.abs(dTemp) + " °C " + (dTemp > 0 ? "hotter" : "cooler") : "",
        ...more
      ].filter(Boolean).join(", ");
      if (effect) factors.push({ label, effect });
      if ((dGrind || dTemp) && !causes.includes(cause)) causes.push(cause);
      now = next;
    };
    const factor = (label, cause, dBean, dOther, dHeat, ...more) => {
      bean += dBean;
      other += dOther;
      heat += dHeat;
      moveTo(settings(), label, cause, ...more);
    };
    const onHot = s => iced ? "" : s;
    const pourChange = iced ? 0 : count - goal.pours;
    const height = high ? "high altitude" : "low altitude";
    factor(cap(roastName) + " roast", roastName + " roast", roast.grind, 0, roast.temp);
    factor(cap(process) + " process", (process === "experimental" ? "an " : "a ") + process + " process", proc.grind, 0, proc.temp);
    factor("Decaf", "decaf", 0, 0, text.decaf ? -2 : 0);
    factor("Beans that shed fine dust", text.ethiopian ? "beans that shed fine dust" : "decaf", fines ? 2 : 0, 0, 0);
    factor("Wet-hulled", "wet hulling", text.wet_hulled ? 1 : 0, 0, 0);
    factor(cap(height), height, altitudeGrind, 0, altitudeTemp);
    factor(age + (age === 1 ? " day" : " days") + " off roast", "fresh beans", 0, 0, ageTemp,
      pourChange < 0 ? "one pour fewer" : pourChange > 0 ? "one pour more" : "",
      fresh ? onHot("longer bloom") : "");
    factor("Bigger dose", "a bigger dose", 0, doseGrind, 0);
    // A goal is measured against balanced, the default.
    if (goalName !== "balanced") {
      const clean = goalName === "clean";
      factor(clean ? "Clean cup" : "Full body", clean ? "a clean cup" : "a full body",
        0, original ? 0 : goal.rpmGrind - GOALS.balanced.rpmGrind, 0,
        original ? "" : clean ? "faster grinder" : "slower grinder",
        onHot(clean ? "bigger bloom" : "one pour more"));
    }
    if (iced) factor("Iced", "iced brewing", 0, -4, 2, "less water");

    const tune = p.tune && typeof p.tune === "object" ? p.tune : {};
    const base = now;
    const grind = clamp(base.grind + whole(tune.grind), ...BAND[original ? "original" : "studio"]);
    const temp = clamp(base.temp_c + whole(tune.temp), 86, 95);
    moveTo({ grind, temp_c: temp }, "Your past corrections", "your past corrections");

    // Pours, 3.6
    const ratio = (iced ? ICED_RATIOS : RATIOS)[strength];
    const ice = iced ? iceFor(dose * ratio) : 0;
    const total = dose * ratio - ice;
    const pours = buildPours({
      total, count, temp,
      bloom: iced ? 2 * dose : round5(dose * goal.bloom),
      slope: iced ? GOALS.balanced.slope : goal.slope,
      bloomPause: iced ? 30 : veryFresh ? 45 : fresh ? 40 : 30,
      shape: process === "experimental" ? FALLING : roast.shape
    });

    const tips = [];
    if (veryFresh) tips.push("This coffee is very fresh. It will taste better after about 10 days of rest.");
    if (age > 84) tips.push("This coffee is past its best. It may taste flat.");
    if (iced) tips.push("Put " + ice + " g of ice in the cup before the brew.");

    // Only what moved grind or heat is a cause. With nothing moved, the roast set the numbers.
    if (!causes.length) causes.push(roastName + " roast");
    const lastCause = causes.length > 3 ? "more" : causes.length > 1 ? causes.pop() : "";
    const why = cap(causes.slice(0, lastCause === "more" ? 2 : 3).join(", ")) + (lastCause && " and " + lastCause)
      + ", so grind " + grind + " at " + temp + " °C.\n"
      + SAY[strength] + " 1:" + ratio + ", so " + dose + " g "
      + (iced ? "takes " + total + " ml of water and " + ice + " g of ice." : "makes " + total + " ml.");

    const out = {
      model: original ? "original" : "studio",
      dose_g: dose, ratio, total_ml: total,
      grind, rpm: original ? null : goal.rpm, temp_c: temp, flow_ml_s: 3.0,
      pattern: "spiral", cup: "omni", pours,
      time_s: brewTime(pours, 3),
      factors, tips, base, why,
      tasting_notes: notes(p.coffee, roastName, process, { iced }),
      roast: roastName, process
    };
    if (iced) out.ice_g = ice;
    return out;
  }

  /**
   * Valid taste-memory entries from an untrusted value, five per machine at most (3.8).
   * @returns {{m: string, g: number, t: number}[]}
   */
  function corrections(list) {
    if (!Array.isArray(list)) return [];
    const good = list.filter(x => x && ["studio", "original"].includes(x.m) && Number.isFinite(x.g) && Number.isFinite(x.t))
      .map(x => ({ m: x.m, g: clamp(Math.round(x.g), -50, 50), t: clamp(Math.round(x.t), -20, 20) }));
    return good.filter((x, i) => good.slice(i + 1).filter(y => y.m === x.m).length < 5);
  }

  /**
   * The `tune` for a machine: the median correction, or half of the only one.
   * @returns {{grind: number, temp: number} | null}
   */
  function tune(list, model) {
    const own = corrections(list).filter(x => x.m === model), n = own.length;
    if (!n) return null;
    const mid = (key, limit) => {
      const v = own.map(x => x[key]).sort((a, b) => a - b);
      const median = Math.trunc((v[(n - 1) >> 1] + v[n >> 1]) / 2);
      return clamp(n === 1 ? Math.trunc(median / 2) : median, -limit, limit) || 0; // no -0
    };
    const grind = mid("g", model === "original" ? 2 : 6), temp = mid("t", 2);
    return grind || temp ? { grind, temp } : null;
  }

  /** What the page says is remembered for a machine. Empty when nothing is, for either machine. */
  function tuneNote(list, model) {
    const all = corrections(list), t = tune(all, model);
    if (!all.length) return "";
    if (!all.some(x => x.m === model)) return "Only your other machine has past corrections.";
    if (!t) return "Your past brews do not change this machine's recipes yet.";
    const ways = [t.grind && (t.grind < 0 ? "finer" : "coarser"), t.temp && (t.temp < 0 ? "cooler" : "hotter")];
    return "Your past brews move this machine's recipes " + ways.filter(Boolean).join(" and ") + ".";
  }

  const XENG = { read, recipe, corrections, tune, tuneNote, notes, iceFor, brewTime, rescale, BAND, ROAST_IN, ROASTED_IN, ALTITUDE_IN, day: dayNumber };
  if (typeof window !== "undefined") window.XENG = XENG;
  if (typeof module !== "undefined") module.exports = XENG;
})();
