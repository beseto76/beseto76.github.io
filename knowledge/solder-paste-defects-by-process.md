---
title: "Solder paste defects by process stage, and what causes them"
description: "Most paste-related defects start at printing or show up at reflow. But a defect that involves paste is not proof that the paste is bad."
topic: SMT defects
tags: [solder paste, stencil printing, SPI, reflow, root cause]
date: 2026-12-12
---

When a board fails, the solder paste is an easy suspect. It touches every joint, and it's the one material that changes between the jar and the oven. This page takes each process step in turn and asks: what goes wrong here, and how much of it can the paste really explain?

The short answer:

- **Stencil printing** is where most paste-related defects start.
- **Paste inspection (SPI)** finds defects. It doesn't create them.
- **Pick-and-place** errors mostly come from the machine and its setup.
- **Reflow** is where the paste's own properties show up in the joint.

Almost every defect below also has causes that aren't the paste.

## First, ask what kind of cause it is

Before naming a cause, it helps to know who could fix it. This grouping was made for this page and isn't taken from a source.

| Type of cause | Example | Who can fix it |
|---|---|---|
| **Paste material** | Flux loses its activity too early in reflow | Paste supplier |
| **Paste degradation** | Opened cold, put back in the fridge, or left too long on the stencil | Storage, shipping and line handling |
| **Process or fit** | Stencil separates too fast, or the powder is too coarse for the aperture | Process engineer, with supplier advice |
| **Design or component** | Package warpage, unbalanced pads, uneven leads | Board or package designer |

One trap: a defect that disappears with a different paste doesn't prove the first paste was faulty. The new one may just tolerate a weak process better.

## 1. Stencil printing: where most of it starts

You'll often read that 50–70% of soldering defects come from printing. [Huang and colleagues](https://www.emerald.com/ssmt/article/23/4/211/374152/The-solder-paste-printing-process-critical) pass on that range from industry reports. Treat it as an informal estimate, and use your own line's defect data if you have it.

| Defect | What the paste can do | What else can do it |
|---|---|---|
| **Bridging** | Low viscosity, slump | Too much paste, squeegee pressure, aperture shape, fine pitch |
| **Stringing** | Too stiff at low shear, slow to break when stretched | Stencil separates too fast |
| **Insufficient solder** | Powder too coarse for the aperture, paste thickened with age | Low area ratio, high squeegee pressure, clogged apertures |
| **Light first prints** | Air blisters in freshly loaded paste | Startup routine |
| **Change after a pause** | Paste recovers poorly after standing | Length of the pause, temperature, humidity |
| **Clogged apertures** | Oversized particles, dried or oxidized paste | Aperture too small for the powder |

Some evidence behind that table:

- **Bridging** made up 70% of all defects in the Huang study, which covered about 23,000 boards. That's one factory's mix, not an industry figure.
- **First prints:** in the same study, the first two boards had significantly less paste. The authors advise at least two test prints before a run.
- **Stringing:** in [Intel's tests](https://www.researchgate.net/publication/398218029_Rheology_and_Wetting_Characterizations_of_Flux_and_Solder_Paste_for_Bga_Packages), the pastes that took longest to break at a 10 mm/s pull were the ones that strung in production. Most broke much faster at 1 mm/s.

## 2. SPI: a gate, not a source

SPI measures volume, area and position. It can't see flux activity, wetting, or slump that happens after inspection. **A clean SPI result doesn't clear the paste.**

It also helps to know two things about pad types. On an NSMD pad the copper sets the pad's edge. On an SMD pad the solder mask does. NSMD pads tend to read higher, for two separate reasons:

1. **A measurement error.** One SPI system in the Huang study read SMD pads about 0.01 mm too thin, because it took the mask height as the pad height. Check the offset on your own machine instead of borrowing that number.
2. **A real difference.** With the aperture the same size as the pad, NSMD pads do get more paste, and the amount varies more ([O'Neill and colleagues, AIM](https://smta.kglmeridian.com/view/journals/regional/8/3/article-reKGBXV18604.xml)).

## 3. Pick-and-place: mostly not the paste

A wrong part in the feeder, a feeder that doesn't advance, an unreadable fiducial, a bent lead: none of these come from the paste.

Paste matters here in one main way, which is **tack**. It holds the part in place until reflow. If tack is low, or the paste has sat out past its tack life, parts can move during handling.

## 4. Reflow: where the paste shows itself

| Defect | What the paste can do | What else can do it |
|---|---|---|
| **Tombstoning** | Wetting speed and force | Uneven paste volume, uneven heating, pad design |
| **Head-in-pillow** (BGA) | Flux loses its oxide-removing capacity before the ball arrives | Package or socket warpage, reflow profile |
| **Non-wet open** (BGA corners) | Paste sticks to the ball more than to the pad | Warpage, reflow settings, the ball itself |
| **Solder balling** | Moisture in the paste, oxidized powder | Heating too fast, opening the paste cold, aperture design |
| **Graping** | Oxidized powder, flux used up too early, finer powder | Long time at high reflow temperature |
| **Voiding** | Gas released by the flux | Large low parts that trap gas, soak too short |
| **Non-wetting** | Flux too weak or used up | Contaminated or oxidized pads and leads |

Tombstoning deserves its own page: [how to tell whether the paste caused it](/knowledge/diagnosing-0201-tombstoning/).

**Head-in-pillow shows how different two pastes can be.** Intel heated printed paste at 232 °C before touching it with a solder ball, to copy the delay a warped package causes:

| Pre-heat time | Best paste | Worst paste |
|---|---|---|
| None | 0.95 | 0.92 |
| 5 seconds | 0.96 | 0.07 |
| 30 seconds | 0.61 | Not reported |

*Normalized wetting force. Higher is better.*

With no delay the two looked the same. After five seconds, one had lost over 90% of its wetting force and the other hadn't changed. Even the best paste had lost about a third by 30 seconds. A fresh-paste test would have missed all of it.

**Non-wet opens hold a surprise.** In the same Intel paper, baking the solder balls first, which oxidizes them, gave no failures in 50 units. The authors take this as a sign that the oxide made the paste less likely to cling to the ball instead of the pad. It points to the mechanism. It isn't a recommended fix.

## 5. In service: a different kind of failure

A board can pass SPI, optical inspection and electrical test, and still fail in the field. Two examples:

- **Joint cracking.** Neither lead-free nor tin-lead always lasts longer in thermal cycling. [NASA's Jet Propulsion Laboratory](https://nepp.nasa.gov/files/14835/06_075a_Ghaffarian_Guideline%20Doc%20for%201000%20Pin%20pkg.pdf) reports that it depends on the package and the temperature cycle. So test your own assembly.
- **Electrochemical migration.** Metal grows between conductors and causes leakage or a short. It needs moisture, ionic residue and a voltage. In a [2023 study](https://link.springer.com/article/10.1007/s10854-023-10708-z) of no-clean pastes at 60 °C and 98% humidity, the result depended on the whole activator package, not just on whether it contained a halide.

## Paste causes that cut across every stage

- **Rheology.** Too thick at rest gives stringing, and too thin gives bridging. Thicker isn't automatically better.
- **Powder size.** It has to match the aperture. Finer isn't automatically better either: finer powder [oxidizes more easily](https://fctsolder.com/solder-paste-type-3-vs-type-4-vs-type-5/) and can cause more random solder balls and graping.
- **Storage.** Heat in transit, opening the jar cold and overrunning stencil life all degrade paste. Indium's advice is [not to re-refrigerate an opened container](https://www.indium.com/blog/solder-paste-storage-handling-best-practices/). Your paste's datasheet has the final word.

## In short

When someone says "it's the paste", the useful reply isn't yes or no. It's "which stage, and what else changed?" Check the shipment, the lot, the state of the jar and the line before deciding.

If you see a mistake, [send a message](/contact/).
