---
title: "Major Defects by Process Stage and Their Solder-Paste Root Causes"
type: synthesis
tags: [defects, root-cause, stencil-printing, spi, pick-and-place, reflow, reliability]
sources: [43-thesolderpasteprintingprocess-criticalparameters-defectscenarios-specifications-andcostreduction-, e39-s05-03-timothy-o-neil-pdf, rehology-wetting-characterizations-flux-smta-pdf, ipc-smt-pick-and-place-process-and-troubleshooting, differences-between-lead-free-and-leaded-solder-paste-in-smt-manufacturing, differences-between-water-soluble-and-no-clean-solder-paste, solder-paste-wikipedia, solder-paste-inspection-spi-a-complete-guide-to-process-control-in-smt-assembly, solder-paste-working-with-fine-pitch-components-and-their-application-aivon-pcb, solder-paste-storage-handling-best-practices-indium-corporation, solder-paste-type-3-vs-type-4-vs-type-5, solder-paste-sierra-circuits, how-to-select-solder-paste-flux-pcbcart, low-temperature-solder-paste-a-practical-sn-bi-guide-jlcpcb, effect-of-flux-activator-reflow-flux-residue-climatic-reliability-springer-2023, solder-paste-type-3-vs-type-4-vs-type-5-pcbcart, troubleshooting-reflow-soldering-defects-a-practical-guide-for-engineers-allpcb]
last_updated: 2026-12-12
---

# Major Defects by Process Stage and Their Solder-Paste Root Causes

**Question answered:** What are the major defects per each process and their root causes coming from solder paste?

**Short answer:** Most paste-related defects start at **stencil printing** or show up at **reflow**. SPI detects defects but doesn't create them. Placement errors mostly come from the machine and setup, though low tack or slump can let a part move. Almost every defect below also has causes that aren't the paste. **A defect that involves paste is not proof that the paste is bad.**

## First, what kind of cause is it?

| Type of cause | Example | Who can fix it |
|---|---|---|
| **Paste material** | Flux loses its activity too early in reflow | Paste supplier |
| **Paste degradation** | Opened cold, re-refrigerated, or left too long on the stencil | Storage and line handling, or shipping |
| **Process or fit** | Stencil separates too fast; powder too coarse for the aperture | Process engineer, with supplier advice |
| **Design or component** | Package warpage, unbalanced pads, non-coplanar leads | Board or package designer |

*These categories are an engineering framework, not taken from an ingested source.*

Before assigning a cause, check the shipment, the lot, the jar's condition and the line environment. A defect that goes away with a different paste doesn't prove the first paste was defective. The new one may just tolerate a weak process better ([[0201-tombstoning-diagnosis]], [[qfp-bridging-shift-drift]]).

## 1. Stencil printing: where most paste-related defects start

Industry estimates put **50–70% of soldering defects** at printing ([[43-thesolderpasteprintingprocess-criticalparameters-defectscenarios-specifications-andcostreduction-]], citing industry reports). Others say over 60% ([[solder-paste-inspection-spi-a-complete-guide-to-process-control-in-smt-assembly]]) or 50–90% ([[solder-paste-wikipedia]]). These are informal estimates, possibly repeating one another, not three independent measurements. Use a customer's own defect data where it exists.

| Defect | Paste-side causes | Other causes | Evidence and limits |
|---|---|---|---|
| **Bridging** | Low viscosity, slump ([[SolderPasteRheology]]) | Too much paste; squeegee pressure; aperture shape; NSMD pads sealing poorly; fine pitch ([[StencilPrinting]]) | 70% of all defects in one study of ~23,000 boards (Huang et al., 2011). That is one factory's mix, not an industry figure. |
| **Stringing** | Low-shear viscosity too high; paste slow to break when stretched | Stencil separates too fast | Pastes that took long to break at 10 mm/s strung in production; most broke much faster at 1 mm/s ([[rehology-wetting-characterizations-flux-smta-pdf]]). |
| **Insufficient solder** | Powder too coarse for the aperture; paste thickened by age | Low area ratio; high squeegee pressure; clogged apertures ([[StencilPrinting]], [[SolderPowderParticleSize]]) | Low volume isn't the only route to an open joint. See "Opens" in section 3. |
| **Low or irregular first prints** | Air blisters in freshly loaded paste | Startup routine | The first two boards had significantly less paste; the paper advises at least two test prints (Huang et al., 2011). One study, so confirm the number on each line. |
| **Volume change after a pause** | Poor response-to-pause | Pause length; temperature and humidity; aperture shape | A named paste property ([[SolderPasteRheology]]). Compare pastes using the same pause and conditions. |
| **Aperture clogging** | Oversized or irregular particles; dried or oxidized paste | Aperture too small for the powder; poor stencil cleaning *(cleaning: unsourced)* | Match powder type to aperture ([[SolderPowderParticleSize]], [[solder-paste-type-3-vs-type-4-vs-type-5-pcbcart]]). |

## 2. SPI: a detection gate, not a defect source

Two effects make NSMD (copper-defined) pads read higher than SMD (mask-defined) pads. Don't confuse them:
- **Measurement error.** One SPI system read SMD pads about **0.01 mm too thin**, because its algorithm took the mask height as the pad height (Huang et al., 2011; [[SolderPasteInspection]]). Check the offset on each machine; don't apply 0.01 mm everywhere.
- **Real difference.** With the aperture the same size as the pad, NSMD pads do get more paste, and the amount varies more ([[e39-s05-03-timothy-o-neil-pdf]]).

**A clean SPI doesn't clear the paste.** SPI measures volume, area and position. It can't see flux activity, wetting, or slump that happens after inspection ([[qfp-bridging-shift-drift]]).

## 3. Pick-and-place: mostly not paste

**Not caused by paste:** wrong part in the feeder, feeder-advance errors, unreadable fiducials, and bent or non-coplanar leads ([[PickAndPlace]]). One operator-training video ([[ipc-smt-pick-and-place-process-and-troubleshooting]]) calls incorrect feeder loading the biggest source of errors. It gives no data, so don't quote it as a ranking.

**Where paste can matter:** *(corrected 2026-12-12: this page used to say none of these defects trace to paste)*
- **Tack** holds the part in place until reflow. If tack is low, or the paste has been exposed past its **tack life**, parts can move during handling ([[solder-paste-wikipedia]], [[SolderPasteRheology]]).
- **Slump** can move or merge deposits under a part. Too much placement force can also squeeze paste out. *(Unsourced.)*
- Other causes of shifted or skewed parts include worn machine parts, nozzle misalignment and poor board quality ([[PickAndPlace]]).

**Opens:** six open pads in Huang et al. (2011) had no less paste than good pads. The authors suggest poor solderability of the component ends or uneven leads as *possible* causes. They didn't prove it.

## 4. Reflow: where paste properties show up in the joint

| Defect | Paste-side causes | Other causes | Evidence and limits |
|---|---|---|---|
| **Tombstoning** | Wetting speed and force ([[0201-tombstoning-diagnosis]]) | Uneven paste volume between the pads; uneven heating; pad design ([[solder-paste-working-with-fine-pitch-components-and-their-application-aivon-pcb]]) | Likely at a pad-to-pad difference of 0.0102 mm³ on one 0603 resistor (Huang et al., 2011). Only ten tombstoned parts in total, so it isn't an SPI limit. |
| **Head-in-pillow (HiP)**, BGA | Flux loses oxide-removal capacity before the ball arrives | Package or socket warpage; reflow profile | Pre-heating the paste 20 s raised wetting time 50%. After 5 s of pre-heat at 232 °C, one paste had lost over 90% of its wetting force and another hadn't changed; by 30 s that second paste had lost about a third ([[rehology-wetting-characterizations-flux-smta-pdf]], Table 4). Only [[solder-paste-wikipedia]] says HiP rose with lead-free. |
| **Non-wet open (NWO)**, BGA corners | Paste sticks to the ball more than to the pad | Warpage; reflow settings; the ball itself | Pre-baking the balls gave no NWO in 50 units, against a 10% rate unbaked (one ball supplier). **This explains the mechanism; it isn't a recommended fix** ([[bga-corner-hip-vs-nwo]]). |
| **Solder balling** | Moisture in the paste; oxidized powder; slump *(slump: unsourced)* | Heating too fast; opening paste cold; aperture design on chip parts | [[solder-paste-wikipedia]], [[cold-paste-condensation-solder-balling]], [[solder-paste-sierra-circuits]]. The cause list in [[troubleshooting-reflow-soldering-defects-a-practical-guide-for-engineers-allpcb]] was lost in scraping. |
| **Graping** *(added 2026-12-12)* | Powder oxide; flux burning out before the powder merges; finer powder | Long time at high reflow temperature; very small deposits *(deposit size: unsourced)* | [[solder-paste-type-3-vs-type-4-vs-type-5]], [[how-to-select-solder-paste-flux-pcbcart]], [[PostReflowDefects]] |
| **Voiding** *(added 2026-12-12)* | Gas released by the flux | Large, low parts that trap gas; soak too short; one large aperture instead of a window-pane | [[low-temperature-solder-paste-a-practical-sn-bi-guide-jlcpcb]]. The wiki has no controlled paste-to-paste voiding data. |
| **Non-wetting, dewetting** *(added 2026-12-12)* | Flux too weak or used up ([[FluxChemistry]]) | Contaminated or oxidized pads and leads; surface finish | Dewetting (solder wets, then pulls back) is **unsourced** in the wiki. |

*Corrected 2026-12-12:* the HiP row used to say the better paste "barely changed after 30 s". Table 4 gives its normalized wetting force as 0.95 fresh, 0.96 after 5 s and 0.61 after 30 s.

*Corrected 2026-12-12:* the HiP row also used to say paste delay cut wetting force "far more" than reflowing the ball (~10% vs. ~6%). The 10% included the ball's 6%, so the delay alone was about 5%. The clear difference is in wetting time.

## 5. In service: reliability failures, not assembly defects

A board can pass SPI, AOI and electrical test and still fail later. These need reliability tests ([[ReliabilityTesting]]).

**Joint cracking, lead-free vs. tin-lead.** *Corrected 2026-12-12: this page used to say lead-free joints fail 15–30% more after thermal cycling. The source says that about **impact tests**.*
- **Strength and impact:** one vendor blog gives lead-free joints 25–35% more strength but 15–30% more failures in impact tests. It cites no data, so don't quote these figures to customers ([[differences-between-lead-free-and-leaded-solder-paste-in-smt-manufacturing]]).
- **Thermal cycling:** neither alloy family always wins. NASA/JPL reports that lead-free life "may be better or worse than tin-lead", depending on package and cycle. At −40 to 125 °C, a 256-ball PBGA lasted about twice as long in lead-free, and a leadless ceramic part about half to two-thirds as long ([Ghaffarian, JPL, IPC-9701A comments, Appendix A](https://nepp.nasa.gov/files/14835/06_075a_Ghaffarian_Guideline%20Doc%20for%201000%20Pin%20pkg.pdf); external, not ingested).
- **What to say:** "It depends on the package and the temperature range. Let's test it on your assembly."

**Electrochemical migration** *(added 2026-12-12)*. Metal grows between conductors and causes leakage or a short. It needs moisture, ionic residue and a voltage.
- **Paste side:** the activator left in the residue. At 60 °C and 98% RH, a halogen-containing no-clean paste failed this way, while a paste combining an organic acid, an amine and a halide leaked least. So the activator package matters, not just whether it contains a halide ([[effect-of-flux-activator-reflow-flux-residue-climatic-reliability-springer-2023]]).
- **Other causes:** humidity, close spacing, and partial cleaning that breaks up no-clean residue ([[flux-oxide-removal-vs-prevention]]).

## Paste causes that cut across stages

- **Rheology.** Too thick at rest gives stringing; too thin gives bridging. It shifts with age, temperature and working ([[SolderPasteRheology]]). A thicker paste isn't automatically a better one.
- **Powder size.** It must match the aperture. Finer powder isn't automatically better: it oxidizes faster and has a shorter shelf life ([[SolderPowderParticleSize]]).
- **Storage and handling.** Transit heat, opening cold, and overrunning stencil life all degrade paste. Indium says never re-refrigerate an opened container; follow the paste's own datasheet ([[solder-paste-storage-handling-best-practices-indium-corporation]], [[StorageHandling]]).
- **Flux residue.** No-clean paste needs clean pads. One vendor source warns that leftover *particles* can hurt joints on pads under 0.3 mm. That is about cleanliness and print accuracy, not a size limit for no-clean flux ([[differences-between-water-soluble-and-no-clean-solder-paste]]). Water-soluble residue must be washed off or it can corrode ([[FluxChemistry]]).
- **Alloy.** SAC alloys need hotter reflow than tin-lead and wet less easily. Sn-Bi is the low-temperature exception on heat ([[LowTemperatureSolder]], [[RoHS]]).

## Changes from review (2026-12-12)

An outside fact-check of this page was compared with the raw sources.

**Accepted:** separate paste from non-paste causes; add tack and slump at placement; treat the 50–70% figure as informal; limit single-study figures to their conditions; add graping, voiding, dewetting and migration; split assembly defects from service failures; neither alloy family is always more reliable.

**Not accepted, because the raw sources confirm them:**
- bridging at 70% of defects, the first-two-boards effect, and the 0.01 mm SPI offset and its cause (Huang et al., 2011)
- more, and more variable, paste on NSMD pads (O'Neill)
- the 20 s pre-heat result and the 0-in-50 vs. 10% NWO result (Intel)

**Also not adopted:**
- The reviewer's replacement text, which dropped these figures and the source links.
- The calculators, return-on-investment model and property matrix, which the reviewer labels as illustrations.
- Two NASA citations that don't support the alloy claim. The 2008 JPL/Celestica paper doesn't rank lead-free against tin-lead. The 2025 HALT guide says only that early lead-free alloys *aimed* for tin-lead-like cycling life.

**Found during the check, not raised by the reviewer:** the impact-test and wetting-force errors corrected above.

## Data gaps
- Dewetting, slump during placement, and placement force have no ingested source.
- No controlled comparison of voiding between pastes.
- The JPL life ratios come from an appendix figure. The exact values should be read from the original before they are quoted.

## Sources
- [[PostReflowDefects]], [[StencilPrinting]], [[SolderPasteInspection]], [[PickAndPlace]], [[SolderPasteRheology]], [[WettingBehavior]], [[SolderPowderParticleSize]], [[IntermetallicCompounds]], [[ReliabilityTesting]], [[StorageHandling]], [[FluxChemistry]], [[SolderPaste]]
- [[43-thesolderpasteprintingprocess-criticalparameters-defectscenarios-specifications-andcostreduction-]] (Huang et al., 2011)
- [[e39-s05-03-timothy-o-neil-pdf]]
- [[rehology-wetting-characterizations-flux-smta-pdf]] (Intel)
- [[ipc-smt-pick-and-place-process-and-troubleshooting]]
- [[differences-between-lead-free-and-leaded-solder-paste-in-smt-manufacturing]]
- [[differences-between-water-soluble-and-no-clean-solder-paste]]
- [[solder-paste-wikipedia]]
- [[solder-paste-inspection-spi-a-complete-guide-to-process-control-in-smt-assembly]]
- [[solder-paste-working-with-fine-pitch-components-and-their-application-aivon-pcb]]
- [[solder-paste-storage-handling-best-practices-indium-corporation]]
- [[solder-paste-type-3-vs-type-4-vs-type-5]], [[solder-paste-sierra-circuits]], [[how-to-select-solder-paste-flux-pcbcart]], [[low-temperature-solder-paste-a-practical-sn-bi-guide-jlcpcb]]
- [[effect-of-flux-activator-reflow-flux-residue-climatic-reliability-springer-2023]]
- [[solder-paste-type-3-vs-type-4-vs-type-5-pcbcart]]
- [[troubleshooting-reflow-soldering-defects-a-practical-guide-for-engineers-allpcb]]
