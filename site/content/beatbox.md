---
title: "What is Open-BEATBox?"
layout: "page"
showInNav: false
navOrder: 2
slug: "/beatbox"
hero:
  title: "Ecological, automated operant-conditioning in the home cage."
  subtitle: "Continuous behavioral experiments with reduced handling, improved welfare, and richer data."
sections:
  - type: "text"
    title: "Open-BEATBox in a nutshell"
    body: |
      Open-BEATBox is an ecological, automated operant-conditioning and home-cage monitoring device for mice. It enables continuous (24/7) behavioral experiments directly in the animal’s living environment.

      By allowing mice to self-engage in tasks at any time over weeks, Open-BEATBox both refines welfare conditions and improves the statistical power of experiments.
  - type: "list"
    title: "Core problems Open-BEATBox addresses"
    items:
      - "Short, stressful, experimenter-dependent sessions"
      - "Limited task flexibility in classical operant chambers"
      - "Poor standardization across labs and platforms"
  - type: "pipeline"
    title: "How it works"
    steps:
      - "The mouse walks through a tunnel, looks at two screens, touches one, and collects a food pellet."
      - "Each module (feeder, screens, tunnel, lighting, nosepoke) has its own small computer that reads its sensors and drives its motor, screen or LEDs."
      - "The modules talk to each other over a shared cable, the CAN bus, and announce events by themselves."
      - "One main module connects the box to your computer and forwards messages."
      - "The control application on the computer runs the training protocol and shows the animal's progress."
      - "Every event and every trial is saved to CSV files, ready for Excel, R or Python."
  - type: "columns"
    title: "Hardware and Software"
    columns:
      - heading: "Hardware design"
        body: |
          Open-BEATBox is built from independent modules in a laser-cut plexiglass enclosure with 3D-printed parts: a **feeder**, two **touch/response screens**, a **photobeam gate (tunnel)**, a **lighting** module with white, red and infrared LEDs, and a **main module** that links the box to your PC. An optional **nosepoke** module is also available.

          Every module has a custom circuit board built around an **RP2040** microcontroller and a **CAN bus** controller. Eight board designs (KiCad) and the mechanical design (CAD, V3) are published as release `biorxiv-v1`. The confirmed production electronics revision (with the main-board pin update and JLCPCB part-number corrections) is on the `main` branch of the Hardware repository, with confirmed fabrication and assembly settings in the [PCB ordering guide](/docs/manual/hardware/ordering-pcbs.html); boards from this revision have not been manufactured or tested yet. The mechanical design is still being revised. The box runs from a single 12 V supply.

          See the [hardware chapter of the manual](/docs/manual/hardware/index.html).
      - heading: "Software stack"
        body: |
          The firmware of each module is written in **MicroPython**. A **PC application** (Python, with a graphical interface) runs the training protocol — five stages from "collect a pellet" to "choose the correct screen" — and writes the results to **CSV files**. A small **command-line tool** lets you test every module without the application.

          The software is a development version. A release candidate, `V0.0.rc`, is on the `main` branch of the Software repository for extensive testing; it is not a validated release. See the [software chapter of the manual](/docs/manual/software/index.html) and the [open points](/docs/manual/project/status.html).
  - type: "roadmap"
    title: "Versions & status"
    items:
      - label: "biorxiv-v1 – Public release"
        description: "Hardware, Software and Documentation as described in the preprint, archived on Zenodo."
      - label: "V0.0.rc – Firmware and PC application release candidate"
        description: "On the `main` branch of the Software repository for extensive testing. Not a validated release."
      - label: "Final circuit boards – ready to order"
        description: "The production electronics revision (`ded4b8e`) and JLCPCB ordering settings are confirmed and published on `main`. Boards from this revision are not manufactured or tested yet."
      - label: "Mechanics – revision in progress"
        description: "The mechanical design is not final."
---

