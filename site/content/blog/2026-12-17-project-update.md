---
title: "Project update, 17 December 2026: final electronics files, firmware release candidate"
layout: "blog"
showInNav: false
publishAt: "2026-12-17T00:00:00.000Z"
navGroup: "Blog"
---

A short status update on the hardware and the firmware, dated 17 December 2026.

## Electronics

The final electronics files have been identified. In the last revision, only the main board (`BB_RPI_shield_V1`) changed: one real-time-clock line and the user button moved to other pins of the microcontroller. The other boards are unchanged.

These boards are being ordered. They have not been manufactured or tested yet. The revised main-board files are on the `main` branch of the [Hardware repository](https://github.com/Open-BeatBox/Open-BeatBox_Hardware).

## Firmware and PC application

A release candidate, `V0.0.rc`, is on the `main` branch of the [Software repository](https://github.com/Open-BeatBox/Open-BeatBox_Software). It is meant for extensive testing and is not a validated release. The manual describes what it changes.

## Mechanics

The mechanical design is not final: a last revision pass is in progress.

## Quantity planner

The manual has a new page that gives the boards and components needed for 1, 4, 8 or 12 boxes: [How many boards and parts for 4, 8 or 12 boxes](/docs/manual/build/quantities.html). Quantities are exact multiples, without spares.

## In preparation

- A step-by-step tutorial for ordering the boards from JLCPCB. An order cannot be shared between JLCPCB accounts, so each lab places its own order from the manufacturing files.
- The fab lab's review of the component list.

Questions are welcome in the [Discussions](https://github.com/Open-BeatBox/Open-BeatBox.github.io/discussions).
