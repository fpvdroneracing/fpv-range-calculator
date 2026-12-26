# FPV Range Calculator

FPV range calculator: theoretical line-of-sight range from frequency, power, antennas and receiver sensitivity, with Fresnel zone and EIRP.

This is the maths behind the free [FPV range calculator](https://fpvdrone.racing/tools/fpv-range-calculator) on fpvdrone.racing, published as plain TypeScript with tests so anyone can read it, check it and reuse it. Texts and number formats are available in English and Romanian.

**Use it online:** <https://fpvdrone.racing/tools/fpv-range-calculator>

## Estimates only

This calculator gives a theoretical estimate only, not a safe flying distance. Keep within the legal power limits and the visual line of sight rules where you fly. fpvdrone.racing accepts no liability for decisions or results based on these numbers.

Real range can be much shorter. It depends on:

- Obstacles and terrain: trees, buildings, hills and the ground itself block or reflect the signal.
- Antenna orientation, polarisation and condition, and your body or the frame blocking the antenna.
- Interference from other transmitters, Wi-Fi and other pilots on nearby channels.
- The real output power and receiver sensitivity, which can differ from the datasheet and change with temperature.
- Weather, humidity and the height of both antennas above the ground.
- The fade margin you choose: a smaller margin gives a bigger number but a less reliable link.
- The law: the calculator does not check the power limits of your country, and in the EU you must keep the drone within visual line of sight (with FPV goggles, through an observer).

Any app built on this code should show this list and the note next to the numbers, as the site does. `report()` returns both.

## Use it

The package is not on npm. Clone and build:

```sh
git clone https://github.com/fpvdroneracing/fpv-range-calculator.git
cd fpv-range-calculator
npm install
npm run build
node examples/run.mjs
```

```js
import { report } from "./dist/index.js";

const r = report({ freqMhz: 5800, txPowerMw: 25 });
for (const row of r.rows) console.log(`${row.label}: ${row.value}`);
console.log(r.disclaimer);
```

Output:

```
Allowed path loss: 98.0 dB
Theoretical line-of-sight range: 0.33 km (≈ 326 m)
First Fresnel zone radius at mid-path: 2.1 m
60 % of that radius (keep this clear): 1.2 m
EIRP: 39.6 mW
This calculator gives a theoretical estimate only, not a safe flying distance. Keep within the legal power limits and the visual line of sight rules where you fly. fpvdrone.racing accepts no liability for decisions or results based on these numbers.
```

`report(input, locale)` checks the input, runs the maths and returns the values, the formatted lines, the factors and the note. `locale` is `"en"` (default) or `"ro"`. If the input is not valid, `ok` is `false` and `message` says what to fix; no number is returned.

### Input

| Field | Type | Meaning |
|---|---|---|
| `freqMhz` | number | Frequency, MHz |
| `txPowerMw` | number | Transmitter power, mW |
| `txGainDbi` | number, optional | Transmitter antenna gain, dBi. Default 2 |
| `rxGainDbi` | number, optional | Receiver antenna gain, dBi. Default 2 |
| `rxSensitivityDbm` | number, optional | Receiver sensitivity, dBm. Default -90 |
| `fadeMarginDb` | number, optional | Fade margin, dB. Default 10 |

`computeRange(input)` returns the raw values without rounding. The single formulas in [`src/range.ts`](src/range.ts) are pure functions with no dependencies.

## How it works

- Free-space path loss in dB is 20·log10(distance in km) + 20·log10(frequency in MHz) + 32.45 (ITU-R P.525). It grows by 6 dB every time the distance doubles.
- The link works while transmitter power + both antenna gains − path loss stays above the receiver sensitivity plus a fade margin. The calculator solves this for the distance.
- The first Fresnel zone is the oval space around the straight line between the antennas; at mid-path its radius is about 8.65 × √(distance in km ÷ frequency in GHz) metres, and at least 60 % of it should stay clear (ITU-R P.530). Ground, trees or buildings inside it weaken the signal.

Sources:

- [ITU-R P.525: free-space attenuation](https://www.itu.int/dms_pubrec/itu-r/rec/p/R-REC-P.525-5-202411-I!!PDF-E.pdf)
- [ITU-R P.530: Fresnel zone clearance](https://www.itu.int/dms_pubrec/itu-r/rec/p/R-REC-P.530-16-201507-S!!PDF-E.pdf)
- [CEPT ERC/REC 70-03 (short range devices)](https://docdb.cept.org/download/4635)
- [ANCOM RO-IR 01 (Romania)](https://www.ancom.ro/wp-content/uploads/ancom/links_files/RO-IR01-SRD-nespecifice_RED_ro_V2.pdf)
- [Campbell Scientific: link budget](https://s.campbellsci.com/documents/us/technical-papers/link-budget.pdf)

## How the numbers are checked

```sh
npm test
```

- `src/range.test.ts` checks the formulas against published reference values.
- `test/site.test.ts` compares the package with the live calculator: `test/site-fixtures.json` holds the result lines that fpvdrone.racing showed for these inputs in each language, and the package must return the same lines, character for character.

## Related

All nine calculators, an MCP server for AI assistants and a Chrome extension live in [fpv-calculators](https://github.com/fpvdroneracing/fpv-calculators). The other calculators on their own:

- [ND Filter Calculator for Drone Video](https://github.com/fpvdroneracing/nd-filter-calculator)
- [GSD Calculator for Drone Mapping](https://github.com/fpvdroneracing/gsd-calculator)
- [Drone Flight Time Calculator](https://github.com/fpvdroneracing/drone-flight-time-calculator)
- [Motor KV Calculator: KV to RPM and Tip Speed](https://github.com/fpvdroneracing/motor-kv-calculator)
- [LiPo Battery Calculator](https://github.com/fpvdroneracing/lipo-battery-calculator)
- [Thrust-to-Weight Ratio Calculator for Drones](https://github.com/fpvdroneracing/thrust-to-weight-calculator)
- [FPV Frequency & IMD Calculator](https://github.com/fpvdroneracing/fpv-imd-calculator)
- [Motor Noise & RPM Filter Calculator](https://github.com/fpvdroneracing/motor-noise-filter-calculator)
- [FPV Line of Sight Map](https://github.com/fpvdroneracing/fpv-line-of-sight)

## Privacy

The code runs where you run it. It makes no network requests, reads no files and stores nothing.

## Licence

[MIT](LICENSE)
