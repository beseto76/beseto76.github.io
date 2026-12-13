---
title: "0201 tombstoning: how to tell whether it's the paste"
description: "Paste, powder and stencil all changed at once, and now chips are standing up. Here's how to untangle it without guessing."
topic: SMT defects
tags: [tombstoning, "0201", SPI, reflow, troubleshooting]
date: 2026-12-12
---

Picture a line where about 1 in 500 tiny 0201 chips stands up on one end after reflow. The team recently changed the paste, the powder type and the stencil, all in one move. They suspect the paste.

Are they right? Nobody can know yet. Three things changed together, so one before-and-after comparison can't separate them. And it cuts both ways: **a paste that meets its spec can still be part of the cause.**

*"0201" here is the imperial size, about 0.6 × 0.3 mm. The same part is called 0603 in metric, so confirm which one people mean.*

## What tombstoning is

It's a tug-of-war. When the solder at one end of the chip wets first, or pulls harder, its surface tension lifts the other end before that joint can hold it down. An 0201 capacitor weighs about 0.3 mg, so its own weight does almost nothing to stop it ([Raravikar and colleagues, Intel](https://s3.wp.wsu.edu/uploads/sites/238/2014/10/Tombstone-Initiation-Model-for-Small.pdf)).

Three things feed the imbalance:

- **Force.** More solder on one pad usually pulls harder. Contact angle, pad size and termination width matter too.
- **Timing.** The pad that melts first usually wets first. But melting and wetting aren't the same event: flux activity and the solderability of the pad and part also decide when wetting starts.
- **Placement.** An off-center part overlaps one deposit more than the other.

## Why tiny parts are so touchy

An 0201 deposit is so small that a volume swing you'd ignore on a bigger part is a large share of it.

Release is harder too. The area ratio, which is the aperture's opening divided by its wall area, should be above 0.66 as a guideline. In [one 0201 study](https://www.ipc.org/system/files/technical_resource/E9%26S07_02.pdf), a 0.30 mm square pad with a 0.125 mm stencil works out to 0.60, and only about 60% of the paste released. Work out the ratio for your own aperture instead of assuming it.

## Three questions to ask before talking about paste

1. **What changed, and when did it start?** A board lot, component lot, stencil, paste lot, profile, line or oven? If it started on a date, whatever changed then is the first thing to check. It isn't yet the cause, because a change can expose a weakness that was already there.
2. **Is it random or patterned?** The same end of the same part, every time, points to something local: copper, pad design, a damaged aperture or a placement offset. Failures scattered across all the 0201s point more to process or materials. Ten failures can look random by chance.
3. **What data exists?** Paste volume, height and position for each pad, pad type and size, aperture size, stencil thickness and placement offsets. If there's no paste inspection data, getting it comes first.

## Two heating patterns to look for

| Pattern | What happens | What you'd see | How strong is the evidence? |
|---|---|---|---|
| **Copper imbalance**: one pad ties into a ground plane, the other to a thin trace | The plane draws heat away, so the trace side melts first and pulls | The plane-side end lifts, on the same part each time | Good. [Indium](https://www.indium.com/blog/minimizing-tombstoning/) describes the same mechanism |
| **Oven direction**: the chip points along the conveyor | The leading pad gets hot air first | The trailing end lifts | Mixed for 0201s |

Don't lean on oven direction for parts this small. The Intel paper says the effect held for larger parts but may no longer hold for 0201s. [Another study](https://www.assemblymag.com/articles/84121-optimizing-reflow-of-0201s) found it with some pastes and atmospheres, and not with others.

Neither pattern clears the paste. They show that heating is involved, but a faster-wetting paste can make the same heating gap worse.

## The number worth calculating

Don't look at paste volume on its own. For each chip, calculate the **signed difference between its two pads**:

> (volume A − volume B) ÷ the average of the two

Always use the same end as pad A. Then compare the failing chips with the passing ones. The sign tells you whether the heavier pad stayed down or lifted.

Be careful with published limits. A figure of 0.0102 mm³ comes up for the pad-to-pad difference that makes tombstoning likely. It goes back to [this paper](https://www.emerald.com/ssmt/article/23/4/211/374152/The-solder-paste-printing-process-critical), where it comes from **a single tombstoned resistor**, and a larger 0603 at that. A whole 0201 deposit can be smaller than 0.0102 mm³. Never use it as an 0201 limit.

If failing and passing chips show the same imbalance, volume probably isn't what separates them. That still doesn't clear the print, because height, offset and shape remain open. It doesn't clear the paste either, because inspection can't see wetting speed.

## Untangling three changes at once

Each change can move tombstoning by itself:

- **Paste chemistry** changes how fast and how hard the solder wets. Seven lead-free pastes in the 0201 study above ranged from almost no partial tombstones to several hundred per million (read from a chart, so approximate).
- **Powder type** changes release from small apertures. It doesn't change the alloy's melting point.
- **The stencil** changes volume, and how consistent it is.

They also interact. A faster-wetting paste may only fail with the new stencil. So run all four combinations:

| | Old stencil | New stencil |
|---|---|---|
| **Old paste** | Baseline | Stencil effect |
| **New paste** | Paste effect | Current process |

Use the same board lot, component lot, profile and line, and mix up the run order.

This test has one limit. The powder type moves with the paste, so it can't separate flux from powder. For that you'd need the same flux made with both powders.

## How many parts is enough?

More than you'd think. Count chips placed, not boards.

| Goal, starting from 1 in 500 | Chips per combination |
|---|---|
| First screening (about 10 failures expected) | 5,000 |
| Confirm a 90% drop | about 5,300 |
| Confirm a 75% drop | about 8,700 |
| Confirm a 50% drop | about 23,500 |

*Calculated for this page, not taken from a source, for 80% power and 5% significance, assuming each placement is independent. Chips on one board share conditions, so spread each run over many boards.*

Small runs mislead. Ten failures in 5,000 could mean a true rate anywhere from about 960 to 3,700 per million.

## In short

Three things changed together, so the paste can't be ruled in or out yet. Map the failures first, because that's free. Then run both pastes on both stencils.

For the wider picture, see [solder paste defects by process stage](/knowledge/solder-paste-defects-by-process/). If you see a mistake, [send a message](/contact/).
