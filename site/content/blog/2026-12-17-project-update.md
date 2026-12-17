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

These boards are being ordered. They have not been manufactured or tested yet, and the revised main-board files are not in the public [Hardware repository](https://github.com/Open-BeatBox/Open-BeatBox_Hardware) yet.

## Firmware and PC application

A release candidate, `V0.0.rc`, has been tagged in the development repository. It is meant for extensive testing and is not a validated release. It is not in the public [Software repository](https://github.com/Open-BeatBox/Open-BeatBox_Software) yet, which still holds the development version.

## Mechanics

The mechanical design is not final: a last revision pass is in progress.

## In preparation

- A step-by-step tutorial for ordering the boards from JLCPCB. An order cannot be shared between JLCPCB accounts, so each lab places its own order from the manufacturing files.
- A quantity planner for building 4, 8 or 12 boxes.

Questions are welcome in the [Discussions](https://github.com/Open-BeatBox/Open-BeatBox.github.io/discussions).
