---
title: "Resources"
layout: "page"
showInNav: false
navOrder: 3
slug: "/resources"
hero:
  title: "Open-Source Resources"
  subtitle: "Everything you need to build, customize, and extend Open-BEATBox."
  primaryCta:
    label: "Browse the repositories"
    href: "https://github.com/Open-BeatBox"
sections:
  - type: "text"
    title: "What's included"
    body: "Open-BEATBox is maintained as dedicated repositories — hardware, software, firmware, documentation and build guides — each carrying the open licence that suits its layer. The manual explains how they fit together."
  - type: "cards"
    title: "Resource categories"
    cards:
      - title: "Hardware"
        body: "CAD, enclosure, eight KiCad circuit boards with manufacturing files, and mechanical designs (V2 and V3), as release `biorxiv-v1`. The confirmed production electronics revision (`ded4b8e`, with JLCPCB ordering settings) is on `main`, and the mechanical design is still being revised. Licensed CERN-OHL-S-2.0."
      - title: "Firmware (pointer)"
        body: "The MicroPython module firmware lives in `Open-BeatBox_Software/micropython/` under **AGPL-3.0-or-later**. The separate `Open-BeatBox_Firmware` repository is a pointer only."
      - title: "Software & Firmware"
        body: "The PC control application, the MicroPython module firmware and a command-line test tool. The `main` branch holds the `V0.0.rc` release candidate, for testing. Licensed AGPL-3.0-or-later."
      - title: "Documentation"
        body: "The Sphinx manual: how it works, build guide, hardware, software, firmware and CAN protocol, troubleshooting. Licensed CC-BY-4.0."
      - title: "Build guides"
        body: "Assembly, calibration, and validation steps for deployments. Held in the documentation repository."
      - title: "Assets"
        body: "Figures, renders, and diagrams for presentations and papers. Held in the documentation repository."
  - type: "links"
    title: "Direct links"
    links:
      - label: "All repositories"
        href: "https://github.com/Open-BeatBox"
      - label: "Hardware — CAD and PCB"
        href: "https://github.com/Open-BeatBox/Open-BeatBox_Hardware"
      - label: "Firmware (reserved repository)"
        href: "https://github.com/Open-BeatBox/Open-BeatBox_Firmware"
      - label: "Software — PC application, firmware and tools"
        href: "https://github.com/Open-BeatBox/Open-BeatBox_Software"
      - label: "Documentation — the manual"
        href: "/docs/manual/"
      - label: "How the repositories fit together"
        href: "/docs/manual/project/repositories.html"
      - label: "Status and open points"
        href: "/docs/manual/project/status.html"
      - label: "Build guides"
        href: "/docs/manual/build/assembly-tutorials/tutorials_index.html"
      - label: "Assembly tutorial source"
        href: "https://github.com/Open-BeatBox/Open-BeatBox_Documentation/tree/main/source/build/assembly-tutorials"
      - label: "Master BOM"
        href: "/docs/manual/build/bom.html"
      - label: "Figures and renders"
        href: "https://github.com/Open-BeatBox/Open-BeatBox_Documentation"
---

If you publish derivatives or improvements, please link back to these repositories so others can reproduce and extend your work.
