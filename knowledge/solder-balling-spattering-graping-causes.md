---
title: "Solder balling, spattering and graping: how to tell them apart"
description: "All three leave stray or lumpy solder after reflow, but they start in different places, and the fix for one can make another worse."
topic: SMT defects
tags: [solder balling, spatter, graping, moisture, flux, reflow]
date: 2026-12-31
---

A board comes out of reflow with solder where it shouldn't be, or a joint that looks like a bunch of grapes. Three defects get mixed up here, and there's a handy line for remembering them: *strings make balls, steam makes spatter, and spent flux makes grapes.*

The line comes from [this one-minute animation](https://www.youtube.com/shorts/WwXbKpOhGRs), which shows all three defects forming. It gives one cause for each. This page checks them against published sources.

The line is a good memory aid. As a diagnosis, it holds up unevenly:

| The line | Support | Why |
|---|---|---|
| Spent flux makes grapes | **Strong** | Two suppliers point to flux or oxide trouble. But flux can also fail by draining away from the powder |
| Steam makes spatter | **Partial** | Moisture is a real risk, but one production test points to flux vapor instead |
| Strings make balls | **Weak** | Stringing is well documented. That it leaves loose balls after reflow is not |

## Solder balling: loose balls near the joint

**Stiff paste and a fast stencil release do cause strings.** In [Intel's tests](https://www.researchgate.net/publication/398218029_Rheology_and_Wetting_Characterizations_of_Flux_and_Solder_Paste_for_Bga_Packages), the pastes that took longest to break at a 10 mm/s pull were the ones that strung. Most broke much faster at 1 mm/s.

**The step from strings to loose balls is less certain.** [ASC International](https://ascinternational.com/blog/common-solder-paste-defects), which sells inspection equipment, says that shape defects, strings among them, can lead to solder balls. It gives no data. The idea is plausible, but no source found for this page shows it happening.

These causes have better support:

- **Oxidized powder.** Particles that can't merge are left as separate balls ([AIM](https://aimsolder.com/wp-content/uploads/SMT_ts.pdf)). Finer powder [oxidizes more easily](https://fctsolder.com/solder-paste-type-3-vs-type-4-vs-type-5/).
- **A dirty stencil underside.** It prints stray particles onto the board ([Indium, in Dataweek](https://www.dataweek.co.za/21343r)).
- **Weak flux, or heating too fast.** Both are on the list from a [CircuitNet expert panel](https://www.circuitnet.com/experts/87416.html).

**Solder beading is a different defect.** Beads sit beside chip parts and are usually larger. AIM links them to too much paste, a ramp that is too slow, or oxidation.

## Spattering: solder and flux thrown across the board

**A cold jar does take on water.** If you open it before it reaches room temperature, water condenses on the paste, and [Indium](https://www.indium.com/blog/humidity-and-solder-paste-do-not-mix/) lists spatter as one possible result.

**Whether moisture is the main cause is disputed.** Indium's own publications don't agree:

| Source | What it says |
|---|---|
| [Dataweek article](https://www.dataweek.co.za/21343r), introduction | Moisture is the main cause |
| Same article, production-line test | No spatter at a 205 °C peak, which is below the solder's melting point. Heavy spatter at 245 °C. The authors blame flux squeezed out as the powder merges |
| [Indium blog, 2009](https://www.indium.com/blog/solderspatter-solder-paste-in-unexpected-places/) | No link to humidity, paste type or time in air. The board lot and the oxygen level mattered |

The production test used one paste on one customer's board. The authors also allow that moisture may have escaped gently before the solder melted. So the test weakens the moisture explanation without ruling it out.

Timing points the same way. Water boils near 100 °C, and SAC305 starts to melt at about 217 °C. Most free water should be gone before there is any molten solder to burst out of. *(This is reasoning made for this page, not a finding from a source.)*

A safer version of the line: **something in the paste boils too fast.** It could be trapped flux, or water from a jar opened cold.

## Graping: half-fused spheres on the joint

Flux has to clear the oxide off every particle. If it can't, the particles never flow together into one smooth joint. [Indium's guide](https://www.indium.com/blog/minimizing-graping/) adds four things that the short version leaves out:

- **Flux can be in the wrong place, not used up.** As it thins, it flows down and outward. Particles at the top lose their cover and oxidize.
- **Small deposits are worse.** They expose more powder surface and hold less flux.
- **Longer total heating is worse.** A soak profile usually grapes more than a straight ramp to peak.
- **Water-soluble paste is more prone to it.** It lacks the resin that shields the powder.

## Telling them apart

Start with the cheapest check: **look at a printed board under a magnifier before it goes into the oven.**

| What you see | Look at |
|---|---|
| Stray particles already there after printing | Stencil underside, cleaning of misprinted boards |
| Clean after printing, stray solder only after reflow | Spatter: reflow profile, flux, moisture |
| Balls only on the printed area | Weak flux, oxidized powder, fast ramp |
| Balls away from any pad | Spatter, poor stencil seal, stencil cleaning |
| Larger balls beside chip parts | Solder beading |
| Half-fused spheres still on the joint | Graping |

*The first two rows are based on the Dataweek article. The next two come from David Bao of Metallic Resources, on the CircuitNet panel. The last two are from AIM.*

## The fixes can work against each other

| Defect | Profile change that helped or is advised | Possible side effect |
|---|---|---|
| **Spatter** | More time at about 200–210 °C. In the Dataweek test, 25 seconds cut spatter by about 80%, and 40 seconds nearly ended it | More heating, so more risk of graping |
| **Graping** | Less total oven time, with a ramp of about 1 °C/s straight to peak (Indium) | Less time for flux to escape, so more risk of spatter |
| **Beading** | A ramp of 1.5–2.5 °C/s (AIM) | Heating too fast can cause spatter and balling |

*The changes come from the sources. Setting them against each other is this page's reasoning.*

Suppliers don't fully agree on graping either. Indium advises less total heat. AIM warns that too aggressive a ramp can cause graping too, by driving the flux off too quickly. So confirm any profile change against your paste's datasheet.

Two habits carry no such conflict: let the jar reach room temperature before opening it, and slow the stencil release if the paste strings.

## In short

Name the defect before you touch the oven. Check a printed board first, then look at where the stray solder sits. Only then change the profile, one step at a time.

Most of the sources here are suppliers writing about their own field, so treat their numbers as a starting point, not a rule.

For the wider picture, see [solder paste defects by process stage](/knowledge/solder-paste-defects-by-process/). If you see a mistake, [send a message](/contact/).
