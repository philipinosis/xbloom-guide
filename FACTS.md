# xBloom fact sheet

Updated 2026-12-22. First compiled 2026-09-01. Every number below carries the URL it came from. Numbering in
brackets points to the Sources list at the end. Anything I could not confirm from a
fetched page is marked UNVERIFIED.

A note on the help centre. The pages at `tbdxsupport.zendesk.com/hc/...` return 403 to
plain fetchers. I read them through the public Help Center API instead [32]. The
article URLs cited are the human-readable pages for the same content.

---

## Models

Both models are listed for sale on xbloom.com today.

| | xBloom Original | xBloom Studio |
|---|---|---|
| Price (xbloom.com, 2026-09-01) | $799.00 [21] | $599.00 [20] |
| Grinder | 48 mm conical steel burrs, 30 settings [28] | 48 mm burrs, 80 settings, 18.75 µm per step [1] |
| Grinder RPM control | UNVERIFIED. No source shows a control, but xBloom's hub lists an RPM on Original recipes [33] | 60-120 RPM, 10 RPM steps, default 120 [1] |
| Water temperature | Up to 95 °C / 203 °F. UNVERIFIED lower bound [see note] | 40-98 °C / 104-208 °F at the spout, plus RT and BP [1][2] |
| Water tank | 700 ml / 23.67 oz [28] | 946 ml / 32 oz [1] |
| Plumb-in water line | Not documented [28] | Yes. Tank or tap, switchable in the app [3][10] |
| Built-in scale | No [27] | Yes. 2 kg max, 0.1 g under 1 kg, 1 g from 1-2 kg [1] |
| Pouring mechanism | Solid-state electrostatic nodes [27] | Mechanical rotating nozzle [27] |
| Physical controls | App plus a rear button and the dock [27] | Three knobs and an LED matrix [1] |
| Vibration/agitation | Dock arm vibration exists; amplitude set in app [7] | Dock arm vibration, amplitude set in app [7] |
| Dose in the app recipe editor | Fixed at 15 g [7] | 5-18 g recommended by the dripper spec [1][16] |
| Cup/carafe limit | UNVERIFIED | Carafe over 300 ml, height under 100 mm (3.93 in) [2]. Omni Dripper 2 page says cup height 105 mm or less [16] |
| Connectivity | Bluetooth and Wi-Fi [17][27] | Bluetooth 5.0 or below in the spec table [1]; the app page claims Wi-Fi and Bluetooth for both [17] |

Note on the Original's temperature floor. Retail and review pages give the ceiling
(95 °C / 203 °F) but no floor [28]. Treat the Original's minimum as UNVERIFIED.

Which is current. The Studio is the newer machine and costs less. xBloom has not
published a discontinuation notice for the Original that I could find, and both product
pages return live inventory [20][21]. The app supports both [30]. UNVERIFIED: whether
xBloom still manufactures the Original.

Hardware facts that shape a recipe:

- Omni Dripper 2 holds 160 ml of liquid and 5-18 g of grounds [1][16]. A recipe over
  ~160 ml needs several pours, not one big one.
- The Studio's brewer module tops out at 500 ml of water per brew when driven from the
  app, and defaults to 250 ml when driven from the knobs [2].
- Grinding sessions should stay under 30 seconds with 60 seconds between them [2].
- Storage and operating temperature: 5-38 °C [1].

---

## Recipe parameters

The app's real field names, taken from the share-page JavaScript bundle [31]:
`dose`, `grandWater` (total water), `pourCount`, `pourList`, `volume`, `pausing`,
`pattern`, `temperature`, `isEnableVibrationBefore`, `isEnableVibrationAfter`,
`cupType`, `adaptedModel`, `roast`, `flavor`, `varietal`, `producer`, `elevation`,
`teaRecipePerVolumn`. Useful if the form should round-trip a shared recipe.

| Parameter | Original range | Studio range | Unit | Notes | Source |
|---|---|---|---|---|---|
| Dose | Fixed 15 g in Recipe-Edit | 5-18 g | g | Original's lock is from a 2024 release note; UNVERIFIED whether still true. Studio's 5-18 g is the Omni Dripper 2 spec, not a stated app limit. One reviewer says the app slider stops at 18 g and 25 g needs a workaround | [7][1][16][25] |
| Grind size | 1-30 | 1-80 | integer step | Studio: 1 = fine (espresso), 80 = coarse (French press, cold brew). 18.75 µm per step, about 180 µm at 1 and 1050 µm at 80. The two figures do not agree: 79 steps of 18.75 µm is 1,481 µm, not 870. One of them is wrong. Work in steps, not microns | [28][1][2][24][41] |
| Grind on/off | Yes ("Grinding Off") | Yes. Turn left knob fully right to show OFF | boolean | Lets you brew pre-ground coffee | [9][2] |
| Grinder RPM | UNVERIFIED (Unknown 10) | 60-120, step 10 | RPM | Default 120. Low RPM = wider particle spread and more body. High RPM = cleaner cup | [1][23][25] |
| Water temperature | up to 95 | 40-98, plus RT and BP | °C | Step is 1 °C. RT = room temperature, BP = boiling point. Heater itself runs 40-100 °C. Set per pour, not just per recipe | [28][1][2][25] |
| Number of pours | Supported since app v1.0.15 | up to 9 | count | A v1.0.14 release note reads "Limit recipe to a maximum of 9 pours". One review says 10. Treat 9 as the documented cap | [9][8][27] |
| Per-pour volume | UNVERIFIED | UNVERIFIED min/max | ml or g | Real recipes show 30-120 ml per pour. Total is capped by the 500 ml brewer limit and by dripper headroom | [26][2] |
| Total water (`grandWater`) | UNVERIFIED | up to 500 from the app | ml | 250 ml default from the knobs | [2] |
| Ratio | Adjustable | Adjustable | 1:N | Set before brewing. Changing it moves the difference into the final pour unless you edit the pours | [25] |
| Flow rate | UNVERIFIED | 3.0-3.5, step 0.1 | ml/s | App only. The knobs cannot set it. A review wished for 2-8 ml/s; that is not a spec | [2][25][26] |
| Pour pattern | Yes | Centered / Spiral / Circular | enum | Centered = straight down in one spot. Spiral = centre outward, then outer edge inward. Circular = largest radius only | [2] |
| Pause after pour (`pausing`) | UNVERIFIED | UNVERIFIED min/max | s | Real recipes show 0, 17, 21 and 26 s. Sources disagree on the bloom rest: 11-12 s in xBloom's presets [5], 22 s in its Poma recipe [34], 30-45 s in its blog [22] and The Basic Barista's guide [23] | [26][23][22][5][34] |
| Agitation before pour | Available | `isEnableVibrationBefore` | boolean | The dock arm shakes the dripper side to side | [31][25] |
| Agitation after pour | Available | `isEnableVibrationAfter` | boolean | Same mechanism | [31][25] |
| Vibration amplitude | Set in app | Set in app | UNVERIFIED scale | "Set dock arm vibration amplitude" added in app v1.0.11 / v1.0.15. It is a machine-level setting, not a per-pour one. The number of levels is UNVERIFIED | [7] |
| Bloom | First pour | First pour | - | There is no separate bloom object. The first pour in `pourList` is the bloom. Give it its own volume, temperature and pause | [25][4] |
| Pouring radius | UNVERIFIED | Adjustable | - | Machine setting under Advance Features, matched to the dripper's radius. xBloom says leave it at default. Too wide and water spills | [3] |
| Cup type | - | Omni Dripper vs other dripper | enum | Changes the overflow threshold. Set it wrong and the machine stalls with WAIT | [14] |
| Tea recipe | UNVERIFIED | Steep up to 360 s, multi-temperature | s | Separate recipe type added in app 2.1.0 / firmware V12.0D.400 | [11][30] |
| Grind-only mode | Yes | Yes (FreeSolo grinder module) | - | Standalone | [2] |
| Brew-only mode | Yes | Yes (FreeSolo brewer module) | - | Standalone. Weigh with the scale module | [2] |

Recipe-builder cautions for the developer:

- Temperature is not a plain number. The scale is `RT`, then 40-98 in 1 °C steps, then
  `BP`. Model it as an enum with a numeric middle, not as an integer input [2].
- Flow rate has a very narrow real range (3.0-3.5 ml/s). A slider from 1 to 10 would be
  wrong [2].
- Grind scale differs by model: 1-30 on the Original, 1-80 on the Studio [28][1]. Since
  2026-12-22 the pages offer the Studio only.
- Dose may be locked at 15 g on the Original [7].
- Order matters: xBloom's own instructions are set global specs first (grind, ratio,
  dose), then add pours one at a time until the water is fully distributed, then save [4].

---

## How recipes get to the machine

Five routes. The first four are documented [2]:

1. **NFC recipe card.** Tap a physical card on top of the machine. The machine reads the
   grind and brew parameters off the NFC chip. This works with no internet and no phone
   [2][19]. xPod bags ship with a card; the reusable Omni Dripper ships with a
   rewritable card that holds up to 18 profiles [16 sibling article, see 25 note].
2. **Bluetooth from the app.** Pair the phone, pick a recipe, tap Start. The app pushes
   the recipe to the machine. Since the December 2024 firmware you no longer need to
   scan a card first [2][10]. The Studio's spec table lists Bluetooth 5.0 [1].
3. **Auto Mode (Studio only).** The machine stores three recipes on board, slots A, B and
   C, and brews them with one press. No phone, no card. Ships with light, medium and dark
   roast presets. You replace any slot from the app: Settings, Auto Mode, Auto Mode
   Recipe, replace, Sync. Needs app v2.0.0 or later. Toggle Auto Mode and Pro Mode by
   pressing the middle knob three times [5][6][12].
4. **On-machine editing.** The knobs adjust grind size and coffee:water ratio mid-recipe.
   Everything else (grind speed, temperature, pour pattern, pour count) is app-only
   [2][5].
5. **Bluetooth from this site.** See the Bluetooth protocol section.

- **Cloud push from this site.** `cloud.js` can put a recipe in your app library through
  xBloom's own API. See the Cloud API (community sources) section.

**Sharing.** Yes, recipes are shareable between users. The app has "How do I share
recipes?" and "How do I save recipes shared by others" articles [18]. Sharing produces a
public link of the form `https://share-h5.xbloom.com/?id=<token>`. xBloom publishes its
own three Auto Mode presets this way [5]:

- Light roast: `https://share-h5.xbloom.com/?id=yt6qpBQfZwsB0100lMbbkQ%3D%3D`
- Medium roast: `https://share-h5.xbloom.com/?id=BJvMmnDQ1wSW04sBNKjiDg%3D%3D`
- Dark roast: `https://share-h5.xbloom.com/?id=Pb2cpZRS0buoBuAaQxPueQ%3D%3D`

The share page is a single-page app that reads the recipe from
`https://client-api.xbloom.com/RecipeDetail.html`. The `id` in the URL is an encoded
token, not a plain recipe id. UNVERIFIED: whether the app also generates QR codes.
Recipes can also be pinned or removed in the list [and the list has search and trending
sections since app v2.0.0] [6].

**Offline.** The app caches recipes. You can edit a recipe and send it to the machine
with no internet [17]. The machine reads NFC recipes with no internet at all [19].

**One machine, several phones.** Supported. Pressing the rear/right knob three times
disconnects the current user so a new phone can pair [1].

---

## Starting recipes

### xBloom's own Auto Mode presets

xBloom ships three presets keyed to roast level: A light, B medium, C dark [12]. The three
share links above decode to grind 63, 65 and 68 at 120 RPM [5]. All use 15 g, 1:16 and four
pours. They are tagged for the xPod, so the Omni may need different numbers.

xBloom's recipe hub: 13 of its hot 15 g Studio recipes for the Omni dripper have a median grind of 56 [33].

### The Basic Barista's filter baseline (Copilot mode)

From The Basic Barista, a retailer [23]. Its grind is much finer than xBloom's own recipes
above. This site used it until v8:

- Dose 15 g
- Ratio 1:16, so 240 ml total water
- Grind 35-40
- Temperature 90-93 °C
- Grinder 90 RPM
- Pour pattern spiral
- Three pours: bloom 45 ml with a 30-45 s rest, then 100 ml, then 95 ml

### A real published Studio recipe, for shape

Colombia Finca Milan, as shown in the app [26]:

- Dose 15 g, grind 60, 60 RPM, 95 °C, ratio 1:17, total 255 ml
- Pour 1: 45 ml, then pause 17 s
- Pour 2: 30 ml, then pause 21 s
- Pour 3: 120 ml, then pause 26 s
- Pour 4: 60 ml, no pause

### Grind starting points by method (Studio 1-80 scale) [24]

| Method | Microns | Studio setting |
|---|---|---|
| Espresso | 180-380 | 1-11 |
| V60 | 400-700 | 12-28 |
| Pour-over, general | 410-930 | 13-40 |
| French press | 690-1050 | 27-80 |
| Cold brew | 800-1050 | 33-80 |

CoffeeGeek reports the chart printed under the Studio's water tank cap as espresso 1-15,
Aeropress 15-40, pour-over 30-70, French press 55-80 [26]. The two charts disagree.
xBloom's own 15 g Studio recipes for the Omni run 51-70 [33], which fits the on-machine chart and not
The Basic Barista's.

### Roast-level grind adjustment [24]

- Light roasts are denser. Go 2-3 settings finer.
- Dark roasts give up solubles easily. Go coarser to stay clean.

### Ratios [22]

xBloom's own guidance: 1:16 standard, 1:15 or 1:14 for a stronger cup, 1:17 or 1:18 for
a lighter one. The common specialty band is 1:15 to 1:17.

### Recipe formula (v8)

The engine is `engine.js`. Eleven golden cases for its tests are in the plan,
`BRIEF_v8_factor_engine.md`, which is not in the public repo.

**Baseline.** Studio, medium roast, 15 g, 1:16, 91 °C, grind 56 at 120 RPM. The grind is the hub
median [33]. The default speed is 100 RPM, so the default grind is 55.

**Factors.** Grind is in Studio steps. "+" is coarser. Grade A is measured or peer-reviewed. B is
consistent practice from named professionals or xBloom. C is a single opinion or our own
inference. "B/C" means the direction is B and the size is C.

| Factor | Grind | Temperature | Other effect | Grade |
|---|---|---|---|---|
| Light roast | -2 | +3 °C | | B [5] |
| Medium-light roast | -1 | +2 °C | | C, between presets [5] |
| Medium-dark roast | +2 | -1 °C | | C, between presets [5] |
| Dark roast | +3 | -2 °C | | B [5] |
| Natural or honey | 0 | -1 °C | | C [39] |
| Experimental (anaerobic, co-ferment and similar) | +1 | -2 °C | Replaces the natural offset. Heat falls through the brew | Heat B [37], grind C |
| Wet-hulled | +1 | 0 | | C [39] |
| Decaf | +2 | -2 °C | | Grind B/C [38], heat C [39] |
| Ethiopian | +2 | 0 | Counts once with decaf | B/C [38]. One lab study found no origin effect [43] |
| Grown at 1,700 m or higher | -1 | +1 °C | Light to medium only. No extra heat under 14 days off roast | C [39][40] |
| Grown under 1,200 m | +1 | -1 °C | Light to medium only | C [39][40] |
| Under 7 days off roast | 0 | -2 °C | One pour fewer, 45 s bloom rest | B/C [36], rest C |
| 7 to 13 days off roast | 0 | -1 °C | 40 s bloom rest | B/C [36], rest C |
| Over 42 days off roast | 0 | 0 | One pour more | B [36] |
| 18 g dose | +2 | 0 | | B/C [38] |
| Clean, balanced or full cup | 0, -1, -2 | 0 | 120, 100 or 80 RPM | C [25] |
| Iced | -4 | +2 °C | 37% of the water is ice | Ice B [35], grind and heat B/C [35] |

**Caps.** The heat offsets sum to -5 to +4 °C at most, and the result stays at 86-95 °C. The bean
offsets for grind sum to ±6 at most. Dose, RPM and iced come on top. Final grind stays at 30-75 on
the Studio and 10-30 on the Original. The caps are our choice (C).

**Original.** Original grind = 26 + (Studio grind - 59.5) / 2.7, rounded. The formula ties the two
machines' xPod medians together [33]. The 2.7 is our inference (C). The dose and RPM offsets do not apply.
`engine.js` keeps this formula, but the page no longer offers the Original.

**Pours.**

- Hot recipes have four pours, or five for a full cup [42]. Age moves the count by one, within 3-5.
- The bloom is 3.3 times the dose: 50 ml for 15 g. A clean cup uses 3.7 and a full cup 3.0.
- The bloom gets one shake and rests 30 s. Later pours shrink, except in a full cup, and rest 15 s.
- Flow is 3.0 ml/s and the pattern is spiral.
- Each pour has its own temperature, set against the recipe temperature. The bloom, second pour
  and last pour shift by -1, +1, -1 °C for light and dark roasts, +1, 0, -1 for medium, and
  +2, +1, -1 for experimental coffees.

**Iced.** 37% of the total water is ice in the cup. Three pours carry the rest, and the bloom is twice
the dose.

**Strength.** 1:17 lighter, 1:16 standard, 1:15 stronger. Iced uses 1:16, 1:15 and 1:14, ice included.

**Taste memory.** When you press "Just right" after a taste correction, the page stores how far you
moved grind and heat. The next recipe starts from the median of your last five
corrections, or half of the only one.

---

## Brewing theory for beginners

Short version, all of it mainstream specialty-coffee consensus and all of it echoed by
xBloom's blog [22] and The Basic Barista [23][24].

**Extraction.** Hot water dissolves solids out of ground coffee. Pull too little and the
cup is sour, thin and salty. Pull too much and it is bitter, harsh and drying. Everything
below is a lever on how much you pull.

**Grind size.** The biggest lever [23]. Finer grounds have more surface area and slow the
water down, so they extract more. Coarser grounds extract less and drain faster. Change
grind before you change anything else.

**Water temperature.** Hotter water dissolves more, faster. The Basic Barista's baseline is
90-93 °C [23]; xBloom's blog says about 93 °C [22]. Lower it 2-3 °C to soften a harsh cup.

**Bloom.** Fresh coffee holds carbon dioxide from roasting. That gas pushes water away
and makes extraction uneven. Wetting the grounds with roughly twice their weight in water
and waiting 30-45 seconds lets the gas escape [22]. xBloom's own presets use a bigger bloom and
wait only 11-12 seconds [5]. On the xBloom this is simply the
first pour in the recipe.

**Agitation.** Stirring or shaking the bed mixes water through the grounds and raises
extraction. The xBloom does it by vibrating the dock arm before or after a pour [25].
Use it sparingly. Too much agitation packs fines into the filter and stalls the brew.

**Ratio.** Coffee weight to water weight. 1:16 means 15 g of coffee to 240 g of water.
Ratio sets strength. Grind and temperature set extraction. They are separate knobs.

**Fresh beans and a scale.** Coffee stales within weeks of roasting, and stale coffee
does not bloom. Volume measures are unreliable because grind size changes how much
coffee fits in a scoop. Weigh everything. The Studio has a scale built in [1]; the
Original does not [27].

---

## Dial-in and troubleshooting rules

### Taste-driven rules, from The Basic Barista [23][24]

| Symptom | Cause | Fix |
|---|---|---|
| Sour, sharp, thin | Under-extracted | Grind 3-5 settings finer, or raise the temperature |
| Bitter, harsh, drying | Over-extracted | Grind 3-5 settings coarser, or drop the temperature 2-3 °C |
| Flat, weak, no sweetness | Ratio too wide | Try 1:15 instead of 1:16 before touching grind |
| Muddy, heavy, unclear | Too many fines, or over-agitation | Grind coarser, raise RPM toward 120, cut agitation |
| Too thin in body | Grind too clean | Drop RPM toward 60 for a wider particle spread |

Change one variable at a time, and move 3-5 grind settings per step [24].

### Brew-behaviour problems

**Channeling.** Water carves a fast path through the bed and skips the rest, so the cup
tastes both sour and bitter at once. xBloom's advice is to keep the pour even and
consistent [22]. On the machine, switch the pour pattern from centered to spiral or
circular so the water lands over the whole bed [2]. Level the bed before brewing. Reduce
agitation.

**Stalled drawdown.** The bed does not drain. Grind coarser, cut agitation, and lower the
dose so the bed is shallower. On the Studio a stall often trips the overflow protection:
the panel shows WAIT and pouring pauses until it is safe [15][14].

**WAIT or "Paused, Resume On Device".** This is overflow protection, not a fault [15].
xBloom's checklist [14]: remove the scale's factory tape, put the cup down before
grinding starts, keep the cup off the machine wall, never lift the cup mid-brew, and set
the correct cup type in the app so the machine uses the right threshold. Do not use an
espresso grind for pour-over [13].

**Grinding error.** Check for a jammed bean or foreign object, restart with three quick
presses of the right knob, then recalibrate the grinder [13].

**Grinder overload.** Very hard beans. xBloom advises against espresso-grinding anything
above Agtron +100 [13].

**Scale drifting or overloading.** Keep the load under 2 kg. Remove the factory tape.
Plug the machine straight into the wall, not a power strip, because ungrounded
neighbours upset the scale. Then run scale calibration [13].

**Brewing error.** Check the tank and lines have water, then descale [13].

**Grinder overheating.** Keep each grind under 30 seconds with a 60-second gap [2][13].

---

## Sources

Every URL below was fetched. Items 1-19 are xBloom help centre articles read through the
Help Center API (item 32) because the HTML pages return 403.

1. https://tbdxsupport.zendesk.com/hc/en-us/articles/25198204646939-Getting-started — the Studio user manual, section 1.4 holds the full spec table
2. https://tbdxsupport.zendesk.com/hc/en-us/articles/25198266531355-Three-Creative-Modes — Autopilot, Copilot, FreeSolo; grind, temperature, pour pattern and flow-rate ranges
3. https://tbdxsupport.zendesk.com/hc/en-us/articles/25198572238875-Settings — units, water source, pouring radius, calibration
4. https://tbdxsupport.zendesk.com/hc/en-us/articles/27094427432987-How-do-I-create-a-new-recipe
5. https://tbdxsupport.zendesk.com/hc/en-us/articles/31951971970459-What-Is-Auto-Mode-and-How-Do-You-Use-It — includes the three preset share links
6. https://tbdxsupport.zendesk.com/hc/en-us/articles/32242135059611-Update-Overview-iOS-V2-0-0-Android-V2-0-2
7. https://tbdxsupport.zendesk.com/hc/en-us/articles/28699759710875-Update-Overview-iOS-V1-0-11-Android-V1-0-15 — Original dose locked at 15 g; vibration amplitude setting
8. https://tbdxsupport.zendesk.com/hc/en-us/articles/28133576076827-Update-Overview-iOS-V1-0-10-Android-V1-0-14 — 9-pour cap
9. https://tbdxsupport.zendesk.com/hc/en-us/articles/30078405464859-Update-Overview-iOS-V1-0-13-Android-V1-0-17
10. https://tbdxsupport.zendesk.com/hc/en-us/articles/32241113958555-Firmware-Update-Summary-December-2024
11. https://tbdxsupport.zendesk.com/hc/en-us/articles/38554558508955-V12-0D-400-Firmware-Update-Summary
12. https://tbdxsupport.zendesk.com/hc/en-us/articles/32193387828891-V12-0D-210-Firmware-Update-Summary
13. https://tbdxsupport.zendesk.com/hc/en-us/articles/28666127699867-xBloom-Studio-Troubleshooting-Tips
14. https://tbdxsupport.zendesk.com/hc/en-us/articles/26644507176859-What-does-WAIT-on-the-machine-panel-mean
15. https://tbdxsupport.zendesk.com/hc/en-us/articles/21630735783707-What-does-Paused-Resume-On-Device-mean
16. https://tbdxsupport.zendesk.com/hc/en-us/articles/25915864027675-How-do-I-brew-my-favorite-coffee-beans-with-the-Omni-Dripper-2
17. https://tbdxsupport.zendesk.com/hc/en-us/articles/25198423801115-Using-the-xBloom-App
18. https://tbdxsupport.zendesk.com/hc/en-us/articles/29118404822299-How-do-I-share-recipes
19. https://tbdxsupport.zendesk.com/hc/en-us/articles/13127092123163-Can-I-use-the-xBloom-machine-without-it-being-connected-to-the-internet
20. https://xbloom.com/products/xbloom-studio.json — official Shopify product record, $599.00
21. https://xbloom.com/products/xbloom-original.json — official Shopify product record, $799.00
22. https://xbloom.com/blogs/news/mastering-pour-over-coffee-tips-for-consistency-and-precision — xBloom's own ratio, temperature and bloom guidance
23. https://thebasicbarista.com/en-us/blogs/article/how-to-dial-in-your-xbloom-studio-using-copilot-mode — baseline recipe and taste-driven fixes
24. https://thebasicbarista.com/en-us/blogs/article/xbloom-studio-grind-size-guide — grind chart by method and micron
25. https://nucleuscoffee.com/en/blogs/focus-xbloom-studio/focus-xbloom-studio-2-variables-de-controle — roaster's variable-by-variable breakdown
26. https://coffeegeek.co/equipment/coffee-machines/pour-over/test-xbloom-studio — a real four-pour recipe with pause times; the under-cap grind chart
27. https://www.wholelattelove.com/blogs/reviews/xbloom-studio-review — Original vs Studio comparison table
28. https://www.wholelattelove.com/products/xbloom-original — Original spec table, 30 grind settings, 23.67 oz tank, 48 mm conical burrs
29. https://www.baristamagazine.com/test-drive-the-xbloom-studio/ — confirms 1-80 grind, 60-120 RPM, 40-98 °C
30. https://apps.apple.com/us/app/xbloom-coffee/id6473127142 — app version history, supported machines, tea recipes
31. https://share-h5.xbloom.com/assets/Home-N9kunfWn.js — the share page's own JavaScript; source of the real API field names
32. https://tbdxsupport.zendesk.com/api/v2/help_center/en-us/articles.json — the API used to read all 107 help centre articles
33. https://collective.xbloom.com/ (xBloom's recipe hub; one page of 50 official recipes, read 2026-12-21)
34. https://xbloom.com/blogs/news/poma-coffee-cold-washed-h1-denmark-xbloom (a Studio recipe with a 22 s bloom rest)
35. https://xbloom.com/blogs/news/iced-coffee-brewing-methods (xBloom's iced ratio, ice share and temperature)
36. https://lacabra.com/pages/resting-coffee (a roaster's recipes by days off roast)
37. https://perfectdailygrind.com/2022/11/should-you-brew-experimentally-processed-coffees-differently/ (Onyx and ONA on anaerobic coffee)
38. https://www.scottrao.com/blog/how-to-choose-a-grind-setting (dose, RPM, Ethiopian and decaf grind)
39. https://avshyz.github.io/brewlingo/recipe.html (temperature by altitude and process; anonymous, cites nothing)
40. https://www.papelespresso.com/?p=36844 (altitude and density; no numbers)
41. https://honestcoffeeguide.com/xbloom-studio-grind-settings/ (repeats the 180-1050 µm range)
42. https://honestcoffeeguide.com/brew-recipes/tetsu-kasuya-4-6-method/ (pour count and strength, second-hand)
43. https://www.ebi.ac.uk/europepmc/webservices/rest/PMC4834475/fullTextXML (Uman et al. 2016, particle size of four coffees)
44. https://apps.apple.com/us/app/bluefy-web-ble-browser/id1492822055 (Bluefy: price, version, iOS floor)
45. https://github.com/WebKit/standards-positions/issues/570 (WebKit opposes Web Bluetooth)
46. https://stackoverflow.com/questions/77009493 (the `bluefy://open?url=` form)
47. https://help.vcc.healthdirect.org.au/en_US/remote-physiological-monitoring/real-time-monitoring (the same form in public use)
48. https://github.com/lorbachmaximilian-bit/MLTRI-APP/pull/18 (Bluefy writes that never settle)
49. https://github.com/boardhang/boardhang-app/pull/192 (writes from an iPhone in Bluefy, and errors that are bare numbers)
50. https://github.com/SmartParksOrg/ble-settings-app (says Bluefy lacks `writeValueWithoutResponse`)
51. https://github.com/daphtdazz/WebBLE/blob/master/WBCore/WBDevice.swift (how another iOS browser picks a write type)
52. https://github.com/PhotomancerArt/lightplayer/blob/main/docs/defects/2026-10-02-bluefy-writes-a-views-whole-buffer.ai.md (Bluefy sends a view's whole buffer)
53. https://github.com/khromov/supvan-katasymbol-printer-web-ui (a printer with the same service id, used from Bluefy)
54. https://github.com/HandHeldLegend/hhl-gamepad-config (link encoding is undocumented)

Blocked, for the record. `manuals.plus/xbloom/fw-01a-coffee-machine-manual` and
`device.report/manuals/xBloom-coffee-machine-user-manual` both return 403 to fetchers.
Both claim to hold the xBloom Original (model FW-01A) manual, which would settle the
Original's temperature floor and app-side ranges. FOR PHILIP: opening either in a normal
browser would close several of the gaps below.

---

## Recipe backends

Compiled 2026-09-27. This section describes how `recipe.html` gets a recipe. The page tries
three paths in the order below and uses the first one that answers.

| Order | Path | Needs | Card label |
| --- | --- | --- | --- |
| 1 | Claude on claude.ai | nothing from you, but only in the Artifact copy | "Written by Claude on claude.ai." |
| 2 | Claude Opus 5.6 with your key | an Anthropic API key under Settings, Claude | "Written by Claude Opus 5.6." |
| 3 | Rules in the page | nothing | starts "Built from xBloom's rules." |

### 1. Claude on claude.ai

This path works only in the Artifact copy of the page at
https://claude.ai/code/artifact/3eef3cf4-15f6-479e-9149-8fa8983eb65f. The page calls the
Artifact `sample` capability with `modelTier: "complex"`. You supply nothing.

### 2. Claude Opus 5.6 with your key

The Claude block under Settings stores an Anthropic API key in this browser's localStorage,
under `xbloom.anthropic`. It works only in a secure context: https or localhost. A local file
also counts, but any other local file can read the key, so prefer a spend-capped key.

The page sends the request straight from the browser.

| Item | Value |
| --- | --- |
| Endpoint | `POST https://api.anthropic.com/v1/messages` |
| Headers | `x-api-key`, `anthropic-version: 2023-06-01`, `anthropic-dangerous-direct-browser-access: true` |
| Model | `claude-opus-5-6` |
| `max_tokens` | 8000 |
| Timeout | 60 s |
| Prompt | the same TEMPLATE the server uses |
| Reply | clamped by the page's `normalize()` |

The key goes to api.anthropic.com and nowhere else. The page never writes it into a URL or a
saved recipe. Clear removes it. If the API rejects the key (401 or 403), the page shows
"Anthropic rejected this key." and moves on to the next path.

The taste panel uses this path too. It sends Claude the previous recipe and your feedback. If
Claude does not answer, the `applyTaste` rules adjust the recipe instead. `normalize()` clamps
the result either way.

### 3. Rules in the page

If no model answers, `engine.js` builds the recipe in the page. See Recipe formula (v8).

### The recipe server (not used by the page)

`server/` and `cloud.js` remain in the repo, but the page has not used them since 2026-12-21. The
page ignores a server address, server key or app login stored earlier.

The server (`server/xbloom_api.py`) picks its upstream once, at startup:

| Condition | Upstream |
| --- | --- |
| `ANTHROPIC_API_KEY` set | Anthropic Messages API, `claude-opus-5-6` |
| else `CLAUDE_BIN` is an executable | Claude Code CLI, `claude -p --model opus --output-format json` |
| else | the openclaw gateway (a GPT-5-family model) |

`GET /upstream` reports which one it picked. `server/README.md` has the setup.

### Honesty

Every card names the backend that wrote it, under "Details and sharing". A rules recipe never claims to come from a model.
Recipes saved before v7, or written by the recipe server, carry no backend line.

### UNVERIFIED

- The page has not yet made a live call to api.anthropic.com in this repo. Tests use a fake
  fetch only.
- The server's Claude Code CLI upstream has not run against the real CLI. Tests use a fake
  script only.
- The openclaw path is the only one proven live on Jeeves so far.

---

## Bluetooth protocol (reverse-engineered, community sources)

Not from xBloom. Six community repos, three of them with independent encoders, are listed at
the end of this section. Where they differ, the split is recorded below. The protocol was
captured and tested on Studio firmware V12.0D.500. `ble.js` in this repo implements it for
Chrome and Bluefy. It can load a recipe and write the Auto Mode slots. It cannot commit, start or cancel a
brew, and it cannot start or stop the grinder: those opcodes throw.

### GATT

- Service `0000e0ff-3c17-d293-8e48-14fe2e4da212`
- Write `0000ffe1-0000-1000-8000-00805f9b34fb`
- Notify `0000ffe2-0000-1000-8000-00805f9b34fb`

Write without response. A write with response is rejected with CBATTError 14. No pairing.

### Command frame

```
58 01 TYPE | CMD u16 LE | LEN u32 LE | 01 | DATA | CRC16 u16 LE
```

`LEN` counts the whole frame and equals 12 plus the length of DATA. `TYPE` is `0x01` for
normal commands and `0x02` for the mode switch and slot writes. The `01` at offset 9 is a
sub-type byte the app's builder always sends. Emit it once. A builder that adds the byte to
a payload that already starts with `01` makes a frame one byte too long, and the machine
rejects it.

The CRC is CRC-16/KERMIT: polynomial 0x8408, initial value 0, no final XOR, over bytes 0 to
LEN-3. It gives `0x2189` over `123456789`.

Command ids are u16 little endian, so 8100 (`0x1FA4`) goes on the wire as `A4 1F`.

| Id | Hex | Name | DATA |
| --- | --- | --- | --- |
| 8100 | `0x1FA4` | session handshake | two u32 LE, 185 and 1 |
| 8022 | `0x1F56` | back to home | empty |
| 8102 | `0x1FA6` | bypass and dose | three u32 LE, 0, 0 and the dose in grams |
| 8104 | `0x1FA8` | cup weight range | two f32 LE, max then min |
| 8001 | `0x1F41` | recipe with grinding | the recipe blob |
| 8004 | `0x1F44` | recipe without grinding | the recipe blob |
| 11511 | `0x2CF7` | mode switch, type 2 | `00000000` Pro, `91327856` Auto |
| 11510 | `0x2CF6` | slot write, type 2 | slot, flags, then the blob |

Captured frames: handshake `580101A41F1400000001B900000001000000BDD1`, home
`580101561F0C00000001C015`, dose 16 g `580101A61F1800000001000000000000000010000000088C`,
cup 200/80 `580101A81F1400000001000048430000A0422A0F`, Pro mode
`580102F72C1000000001000000002A90`, Auto mode `580102F72C100000000191327856FF58`.

The cup range is 110/90 for the Omni dripper and 200/80 for anything else. Only those two are
HCI-confirmed. brAzzi64 marks the xPod and tea values as untested defaults, and Janczykkkko
hard-codes 110/90 for every cup.

### Recipe blob

```
LEN u8 (bytes of all segments) | segments | grind u8 | ratio u8
```

Each pour is one 8-byte segment:

```
ml | temp_c | pattern | vib | (256 - pause_s) & 0xFF | 0x00 | rpm | flow x 10
```

- Pattern: `0x00` centered, `0x01` circular, `0x02` spiral.
- Vib: `0x01` shake before the pour, `0x02` shake after, `0x03` both, `0x00` neither.
- RPM rides on the first pour only. Later pours carry 0.
- A pour over 127 ml splits. Each full 127 ml gets a 4-byte lead `127, temp, pattern, vib`.
  The remainder gets the 8-byte segment that carries the pause, RPM and flow. A remainder of
  0 leaves the last 127 ml as the 8-byte segment.
- The ratio byte is `round(total_ml / dose_g * 10)`, which is what matthewnitschke and
  Janczykkkko both write. The sources split on who checks it.
  matthewnitschke and Janczykkkko say the machine validates the byte against the sum of the
  pours divided by the dose and rejects a load that does not match. brAzzi64 `PROTOCOL.md`
  lines 632-635 puts the check in the app, in `RecipeDetailActivity`, and says the firmware
  appears to ignore the byte, and the app's own check is an exact equality, not a rounding. We
  derive the byte from the pours either way. Never copy it from an example.
- Temperature is the number in Celsius. The app sends 98 for BP. RT has no known byte, so
  this site refuses to send an RT recipe.
- Pause is stored as a negated count, so the byte stops reading as a pause above 127 s. brAzzi64
  caps it at 59. matthewnitschke and Janczykkkko allow 0 to 255 and name a practical cap near
  99. `ble.js` caps at 127, the last value the byte still carries.
- Grind `0xFE` is the no-grind wire sentinel for pre-ground coffee (matthewnitschke,
  Janczykkkko). A literal `0` grinds at the finest setting instead. Every recipe from this site
  grinds, so `ble.js` refuses grind 0 and always sends command `0x1F41`.

`ble.js` refuses a recipe outside these ranges: dose 1-18 g as a whole number, grind 1-80,
temperature 40-98 C, RPM 0 or 60-120, flow 3.0-3.5 ml/s, pour 1-255 ml, pause 0-127 s, ratio
byte at most 255, blob body at most 255 bytes.

### Load sequence

Five frames, in this order, with a pause after each write. The sequence arms the machine. It
does not brew. A human presses the knob.

1. Session `0x1FA4`, wait 500 ms
2. Home `0x1F56`, wait 2000 ms
3. Dose `0x1FA6`, wait 400 ms
4. Cup `0x1FA8`, wait 400 ms
5. Recipe `0x1F41`, wait 400 ms, then wait for state `0x1F` armed

The 2 s settle after Home is load-bearing. A fresh session will not arm without it.

Pace the writes. Do not wait for an ack between them. Both hardware-tested clients say so. Wait
for the machine only where a state is listed above.

### Auto Mode slot sequence

1. Session `0x1FA4`, wait 500 ms
2. Pro mode `0x2CF7` with `00000000`, wait 1000 ms, expect state `0x01` idle
3. Slot A `0x2CF6`, wait 1000 ms
4. Slot B, the same
5. Slot C, the same, then expect state `0x25` slots saved
6. Auto mode `0x2CF7` with `91327856`, wait 1000 ms

The 1000 ms waits come from saya6k, which found type 2 writes need at least 0.8 s between them.
A 0.3 s gap fails and 0.8 s or more succeeds, confirmed on hardware.

Slot DATA is `slot | flags | blob`, where slot 0, 1 and 2 are A, B and C, and flags `0x12`
means the scale is on and the grinder is on.

Two constraints. Write all three slots or the machine hangs at state `0x43` and shows RETRY.
Write them in Pro mode only, because Auto mode parks the machine at state `0x41` and refuses.

### Status notifications

A status frame reads `58 02 07 57 1F 10 00 00 00 C1 <state> 00 00 00 CRC`. That is 16 bytes in
every captured vector, but `ble.js` does not depend on the length. Read the frame by byte 0
`0x58`, byte 3 `0x57` and byte 9 `0xC1`. The state is byte 10. An ack has the same shape with
byte 3 echoing the command's low byte. Match on byte 3 alone. matthewnitschke's prose calls byte 4 a
constant `0x07`, but its own captured slot ack carries `0x2C` there, so what the sources
support is that byte 4 echoes the command's high byte. Byte 3 is right either way. Several notifications can arrive
in one value, so split on the u32 LE length at offset 5.

States: `0x01` idle, `0x0C` no water, `0x1D` loading, `0x1F` armed, `0x43` saving slots,
`0x25` slots saved. State `0x41` is where the machine parks in Auto mode. matthewnitschke
calls it complete, the Auto-mode selector; Janczykkkko calls it the Auto-mode park.

### Where the sources disagree, and what this repo does

1. **Ratio byte.** brAzzi64 truncates `ratio x 10`; matthewnitschke and Janczykkkko round it.
   This repo rounds, with the other two. They agree on every whole ratio.
2. **Notification byte 4.** matthewnitschke's prose calls byte 4 a constant `0x07` sub-type.
   Janczykkkko's captured frames hold `0x1F` there, and matthewnitschke's own captured slot ack
   holds `0x2C`. Every capture matches the command's high byte. This repo never tests byte 4 and
   keys on bytes 0, 3 and 9 instead. Captures beat prose.
3. **Byte 3 of a pour segment.** matthewnitschke and Janczykkkko read it as an agitation code
   coupled to the pattern, and both emit `0x01` for a centered pour with no shake. brAzzi64's
   `_vibration_code`, taken from the decompiled app, emits `0x00`. We follow brAzzi64.
   matthewnitschke's own legacy section agrees with it (`recipe-payload.md` line 104: 0 none,
   1 before, 2 after, 3 both). A centered pour with no shake is the one page input where the
   two readings differ, and nobody has tested it on hardware.
4. **Command 11512, recipe order.** brAzzi64 says the app sends it after the three slot
   writes. matthewnitschke says any trailing frame leaves the machine hung at state `0x43`
   showing RETRY. Janczykkkko's `save_slots`, which was run on hardware, omits it. We omit it.
   Command 40525 is inbound only, so it never comes up.
5. **Pause cap.** brAzzi64's validator stops at 59 s. matthewnitschke and Janczykkkko allow
   0 to 255 and name a practical cap near 99 s. This repo caps at 127, because the byte is a
   negated count and stops reading as one above that.

One smaller split. matthewnitschke reads command `0x1FA8` as stage temperatures 110 and 90.
brAzzi64 reads the same bytes as a cup weight range. We send the captured bytes and leave the
meaning open.

### UNVERIFIED

- The protocol on firmware newer than V12.0D.500, and on an xBloom Original. Nothing here was
  run on an Original.
- The RT temperature byte. No source has one.
- BP as 98 C. It is a docstring claim in brAzzi64's encoder, not a capture.
- The pattern mapping against what the machine's display shows. The cloud JSON uses 2 and 3,
  BLE uses 0, 1 and 2, and nobody has published the link.
- That Chrome's device picker surfaces the machine at all. No scan was run, by rule.
- What command `0x1FA8` really sets, cup weight or stage temperature. matthewnitschke gives a
  third set of numbers in `recipe-setup.md`, 90 and 40, which contradicts the 110 and 90 in its
  own `load-sequence.md`. We send the HCI capture, 110/90 for the Omni dripper.
- RPM 0 on a spiral first pour. This site's Original recipes carry no RPM, so we send 0. matthewnitschke
  says RPM 0 is valid only with a centered pattern, and Janczykkkko's validator rejects it
  outright.
- Pour temperatures from 96 to 98 C. Only brAzzi64's range reaches that high.
  matthewnitschke and Janczykkkko both stop at 95.
- Whether commands 8102 and 8104 echo an ack at all. Neither appears in brAzzi64's `CMD_NAMES`
  or saya6k's response list, while matthewnitschke says every command echoes. `ble.js` treats
  acks as advisory and never blocks on one.

### Corrections to earlier sections of this file

From `research/PORTING.md`:

- `grandWater` is the ratio denominator, not millilitres. Light Roast is dose 15,
  `grandWater` 16, pour sum 240 ml.
- The share bundle rotated. The entry is `assets/main-DgnhqKwz.js`, the recipe view is still
  `assets/Home-N9kunfWn.js`, and the HTTP layer is `assets/api-B5uAdcd7.js`.
- The share page calls `POST https://client-api.xbloom.com/RecipeDetail.html` with the JSON
  body `{"tableIdOfRSA": "<token>", "interfaceVersion": 19700101, "skey": "testskey"}`. No
  auth.
- Unknown 6 is closed. The three Auto Mode presets are decoded in
  `research/angle_share_link.md` section 4.
- Unknown 7 is closed as far as public sources allow. There is no QR code anywhere in
  xBloom's corpus.
- The NFC card holds the whole recipe, about 128 bytes, ISO 15693, no NDEF. That is why the
  machine brews from a card with no phone and no internet.

### Repos read

Every file is mirrored under `research/fetched/ble/` at the commit listed.

- brAzzi64/xbloom-ble @ 840a1974c1e28629083b954c74c506bd64b463db. HCI captures and a
  decompiled app. Wins any tie.
- matthewnitschke/xbloom-api-doc @ 0d4cba8b779fd1646907475ccf5b8ac8221326d7. Clean-room docs
  and a Swift CLI.
- Janczykkkko/xbloom-ble @ c8712a46821016affe752277e62db11e4c9039c0. A third encoder, the load
  and slot client, and the notification test vectors.
- Lui35/Xbloom @ 53f6efe9019f5550074a06c6c431c0a0f2e4e7ef. A working `navigator.bluetooth`
  client.
- saya6k/hacs-xbloom @ 3000c0f02b487d45df4eddf6ef4f66b10a88ece8. Command ids, and the 0.8 s
  minimum gap between type 2 writes.
- fhenwood/PyBloom @ a4438abe2b2f428a397ff6150dd43d0a420a3555. Cross-check only.

### iPhone: Bluefy

Updated 2026-12-22. Safari has no Web Bluetooth, and WebKit opposes it [45]. Bluefy is a free iPhone browser
that has it: https://apps.apple.com/us/app/bluefy-web-ble-browser/id1492822055 [44]. The recipe
page links to it with `bluefy://open?url=` plus the host and path, without `https://` [46][47].

`ble.js` makes three allowances for Bluefy:

1. **Write time limit.** A write may never settle [48]. `ble.js` waits at most 1500 ms, then goes on.
   It never sends a frame twice.
2. **Errors.** Bluefy can reject with a bare number such as `2` [49]. `ble.js` turns any thrown value
   into an `Error` with readable text.
3. **Write call.** One project says Bluefy has no `writeValueWithoutResponse` [50]; another
   uses it from an iPhone [49]. If it is missing, `ble.js` calls `writeValue` only when the
   characteristic allows write without response and nothing else. Another iOS browser picks the
   write type from those same properties [51].

Bluefy sends the whole buffer behind a typed array [52], so `ble.js` passes a copy of each frame.

UNVERIFIED:

- That Bluefy can drive an xBloom. No report says so. The nearest is a label printer with the
  same service id [53].
- That the machine advertises the `e0ff` service, which the filtered list needs. "Show all
  devices" covers the case where it does not.
- Which write type Bluefy's `writeValue` uses.
- Whether the address in the `bluefy://` link needs percent-encoding [54].
- Whether saved recipes survive a Bluefy relaunch.

## Cloud API (community sources)

Not from xBloom. Three community ports of the phone app's REST API agree on the calls below.
Nothing here is official documentation. `cloud.js` in this repo implements the read call and the
create call for the browser. The create call needs your own app login. No server of ours sits in
the middle.

### Read, no login

Two endpoints answer with no credentials. Both take plain JSON.

| Endpoint | Body | Answers |
| --- | --- | --- |
| `POST https://client-api.xbloom.com/tRecipeDetail.thtml` | `{"tableId": 39703, "interfaceVersion": 19700101, "skey": "testskey"}` | one recipe, with `pourList` as an array |
| `POST https://client-api.xbloom.com/RecipeDetail.html` | `{"tableIdOfRSA": "<share token>", "interfaceVersion": 19700101, "skey": "testskey"}` | the same shape, from a share link |

### Create

`POST https://client-api.xbloom.com/tuRecipeAdd.tuhtml`, header
`content-type: application/json; charset=utf-8`. The body is a bare base64 string, not JSON. All
three ports do this. Keep it.

Build the body in six steps:

1. Build one flat JSON object: the envelope fields plus the recipe fields.
2. Serialise it compactly, then encode it as UTF-8.
3. Split the bytes into 117-byte chunks.
4. Encrypt each chunk with RSA-1024 PKCS#1 v1.5. Each chunk gives exactly 128 bytes.
5. Concatenate the blocks, then base64 the result.
6. POST that string.

The decoded body is always `128 * ceil(length / 117)` bytes. A length that is not a multiple of
128 is a bug. PKCS#1 v1.5 padding is random, so two sends of one recipe never match. Never cache
or compare a body.

The public key is an X.509 SPKI, 1024-bit modulus, exponent 65537. The same base64 sits in all
three ports:

```
MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQC4LF40GZ72SdhMyl765K/i4nY5CPcHz2Q1IKWKZ9S79xmK7G8pUhbVf4EZLvnNF1+9IvOFQUKV5Z7ZNNviqSpnql9tAT+8+J/He0R7pcirvVSxgdr2i9V/C/gmqAEZ5qVTzRnd3uWdFoKzPdEBxP0IporJ1VBbCv90yBSOhVxO+QIDAQAB
```

The DER is 162 bytes. Its sha256 is
`298ed009fbca82e00be9654d81a8b293f81517115b2a9c614fbb70317a7d7f0a`.

### Envelope fields

Seven fields, identical in all three ports.

| Field | Value |
| --- | --- |
| `interfaceVersion` | `20240918` |
| `skey` | `"testskey"` |
| `phoneType` | `"Android"` |
| `clientType` | `2` |
| `languageType` | `1` |
| `memberId` | int, from your login |
| `token` | string, from your login |

### Recipe fields

| Field | What this site sends |
| --- | --- |
| `theName` | the recipe name, 40 characters at most |
| `dose` | the dose in grams, as a float |
| `grandWater` | the ratio denominator, not millilitres. 16 means 1:16 |
| `grinderSize` | the grind number, as a float |
| `rpm` | the grinder RPM. An Original recipe sends 120 |
| `cupType` | 1 xPod, 2 Omni or xdripper, 3 other, 4 tea. This site sends 2 |
| `adaptedModel` | `1` |
| `isEnableBypassWater` | `2`, bypass off |
| `isSetGrinderSize` | `1`, grind on |
| `theColor` | `"#C9D5B8"` |
| `theSubsetId` | `0` |
| `bypassTemp` | `85.0` |
| `bypassVolume` | `5.0` |
| `subSetType` | `2`, user-made |
| `appPlace` | `[4]`, the My recipes section |
| `createTimeStamp` | milliseconds since the epoch |
| `isShortcuts` | `2`, a normal recipe |
| `pourDataJSONStr` | the pour list as a JSON string, not an array |

A read never returns `appPlace` or `pourDataJSONStr`. It returns `pourList` instead.

### Pour fields

Eight fields per pour, in order.

| Field | Value |
| --- | --- |
| `theName` | the pour label, "Bloom", "Pour 2" and so on |
| `volume` | millilitres, float |
| `temperature` | Celsius, float |
| `flowRate` | millilitres per second, float |
| `pattern` | 1 centered, 2 circular, 3 spiral |
| `pausing` | seconds, int |
| `isEnableVibrationBefore` | 1 shake before the pour, 2 no shake |
| `isEnableVibrationAfter` | 1 shake after the pour, 2 no shake |

The three ports give three different pattern tables. This site follows the one that matches the
Bluetooth enum read as 1-based. It is still unconfirmed.

### Auth

- The credential pair is `memberId` and `token`. Both ride inside the encrypted body.
- Both come from the `tMemberLogin.thtml` response. `token` is the string, `memberId` is
  `member.tableId`.
- `skey` stays the literal `testskey` on every call, even an authenticated one. It is a key built
  into the app, not a session key.
- `interfaceVersion` is `20240918` on the create call and `19700101` on the two reads.

### The host answers a browser

Checked from the live GitHub Pages page on 2026-09-11. Evidence:
`qa-evidence/cloud_cors.json`.

```
access-control-allow-origin: *
access-control-allow-headers: Accept, Origin, X-Requested-With, Content-Type,Last-Modified,device,token
access-control-allow-methods: GET, HEAD, POST, PUT, DELETE, OPTIONS
access-control-allow-credentials: true
access-control-max-age: 3600
```

`POST tRecipeDetail.thtml` answered 200 and returned the Light Roast preset. The preflight for
`tuRecipeAdd.tuhtml` answered 200. Nothing was written. So the page calls the API itself.

### How this page handles your key

- Save puts it in `localStorage["xbloom.skey"]`, on that device only.
- Storage belongs to the page's origin, not to the file. On `philipinosis.github.io` every
  site published under that account can read it, so do not publish a Pages site that runs
  untrusted script. Opened from disk in Chrome, every other local HTML file can read it.
- The page hides "Connect the xBloom app" and never reads a stored key on a plain `http:`
  origin (the Jeeves copy at `95.216.221.95:8018`). Paste the key only on the `https:` page.
- It never goes into a URL, a log, the Copy text, Recent or the Auto Mode slots.
- It leaves the browser only inside the encrypted body, and only to `client-api.xbloom.com`.
- Forget deletes it.

### Capture the key

1. Install Proxyman and trust its certificate on the phone.
2. Add `client-api.xbloom.com` on port 443 to SSL Proxying.
3. Start recording, then open the xBloom app and log in.
4. Find `POST /tMemberLogin.thtml` in the list.
5. Open its Response tab and copy the whole JSON.
6. Paste it under "Connect the xBloom app" on the recipe page.
7. Ignore the request body. Base64 gibberish there is normal.
8. Never send that JSON to anyone.

### UNVERIFIED

- Whether the server takes the raw base64 body, a quoted one, or both. Nobody captured the app's
  own request.
- Which pattern code means which pour shape. Three sources give three tables.
- Whether `adaptedModel: 2` works for a Studio, or hides the recipe.
- The accepted `grinderSize` range. 1 to 80, 40 to 120 and 1 to 150 are all claimed.
- What `rpm` an Original recipe should carry. No source shows an RPM control
  on that machine. xBloom's hub lists an RPM on Original recipes, 120 on 17 of 21 [33]. We send 120.
- Whether `cupType: 2` shows as Omni. Every readable preset is `cupType: 1`.
- Whether `theSubsetId: 0`, `subSetType: 2` and `appPlace: [4]` are right for a user recipe. No
  read echoes any of the three.
- Whether `isShortcuts` should be 1 or 2. The two read endpoints answer differently for one
  recipe.
- Whether a pour at 96 to 98 C is accepted. Two ports document 40 to 95.
- The maximum pour count. Every preset has 4. This site allows 9.
- Whether the `token` expires, and after how long.
- What `theVersion` is in the create response.
- Whether a pushed recipe appears under My recipes. Nobody in this project has seen one yet.

### Repos read

- Janczykkkko/xbloom-ble @ c8712a46821016affe752277e62db11e4c9039c0. The Python client, the
  wrapping, and the field map.
- denull0/xbloom-agent @ 79e55c78bdb0448b695bcf62566866f0ffc4d604. A TypeScript port, and the
  failure-message keys.
- cryptofishbug/xbloom-recipe-cli @ f0e9dc0ce66cdfff25ed24d38cc428f55787063b. The origin of the
  other two. Built from a HAR capture and a decompiled APK.


## Unknowns

Ranked by how much they matter to the recipe-builder form.

1. **Per-pour volume min and max.** No published limit. Observed values run 30-120 ml.
   The practical ceiling is the Omni Dripper 2's 160 ml headroom and the brewer's 500 ml
   total. Suggest the form accept 5-160 ml per pour and validate the sum against 500 ml.
2. **Pause duration min and max.** No published limit. Observed 0-45 s. The right bloom rest is
   also open: sources run from 11 to 45 s [5][34][22][23]. Tea recipes go to
   360 s, so the firmware clearly handles long waits [11].
3. **Vibration amplitude scale.** Documented as a feature, never as a set of values.
   Number of levels, units and default all unknown [7].
4. **Dose min and max as enforced by the app.** The 5-18 g figure is the dripper's
   recommendation, not a stated slider range [1][16]. One roaster reports the app stops
   at 18 g [25].
5. **The Original's temperature floor**, and whether its recipe editor still locks dose at
   15 g in current app versions. The lock is from a 2024 release note [7].
6. **The three Auto Mode presets' actual parameter values.** Closed. See Starting recipes.
7. **QR code sharing.** Share links exist. Whether the app renders them as QR codes is
   unconfirmed.
8. **Max pour count on the Original**, and whether the Studio's cap is 9 or 10 [8][27].
9. **Whether the Original is still in production**, as opposed to still in stock.
10. **Grinder RPM control on the Original.** No source says it exists. xBloom's hub lists an RPM on
    Original recipes, which may be a filler value [33].
11. **Microns per grind step.** The 18.75 µm step and the 180-1050 µm range cannot both be right
    [1][24][41].
