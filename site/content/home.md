---
title: "Open — Behavioural and Autonomous operant Box (Open-BEATBox)"
layout: "page"
showInNav: false
navOrder: 1
slug: "/"
sections:
  - type: "brandShowcase"
    title: "Open-BEATBox"
    subtitle: "Open — BEhavioural and AuTonomous operant Box"
    kicker: "Open-source 24/7 home-cage operant conditioning that preserves natural rhythms while improving reproducibility."
    logo: "/images/beatbox-logo.png"
    video: "/assets/gifs/BEATBOX.5.compressed.mp4"
    poster: "/images/beatbox_V3.png"
  - type: "quickLinks"
    variant: "emoji"
    items:
      - label: "Manual"
        href: "/docs/manual/"
        image: "/images/open-book.png"
        alt: "Documentation manual"
        icon: "📘"
      - label: "Build your own"
        href: "/docs/manual/build/"
        image: "/images/list.png"
        alt: "Build your own"
        icon: "✅"
      - label: "Software & GUI"
        href: "/docs/manual/software/pc-app.html"
        image: "/images/web.png"
        alt: "Software and GUI"
        icon: "🖥️"
      - label: "GitHub"
        href: "https://github.com/Open-BeatBox"
        image: "/images/github.png"
        alt: "Open-BEATBox GitHub Organization"
        icon: "<>"
  - type: "stats"
    items:
      - value: "24/7"
        label: "Autonomous access"
        body: "Animals can engage across day-night cycles."
      - value: "Home"
        label: "Cage context"
        body: "Designed to reduce repeated handling and preserve natural rhythms."
      - value: "Open"
        label: "Source build"
        body: "Hardware, software, CAD, firmware, and docs are [all accessible](https://github.com/Open-BeatBox)."
      - value: "Modular"
        label: "Task panels"
        body: "Feeder, screen, tunnel, lighting, and sensor modules."
      - value: "Low-cost"
        label: "Accessible fabrication"
        body: "For reproducible deployments, approximately 600€ for one system (provisional estimate)."
  - type: "cards"
    title: "Why it matters"
    variant: "accent"
    cards:
      - title: "Less handling, less stress"
        body: "Autonomous engagement reduces the need to move animals into separate testing rooms and limits stress-related behavioral bias."
      - title: "More behavioral data per subject"
        body: "Continuous access can increase trial density and reveal circadian, motivational, and learning dynamics that short sessions may miss."
      - title: "Better reproducibility"
        body: "Standardized hardware, task timing, and data logs reduce experimenter variability and make protocols easier to share."
      - title: "3Rs alignment"
        body: "Richer within-subject datasets can improve statistical power and may reduce animal numbers when study designs support it."
      - title: "Autonomous Experiments "
        body: "Less human supervision: operant events are triggered and logged automatically, saving time for data analysis and science."
      - title: "Integrated modules"
        body: "Feeder, screens, nosepokes, IR barriers, lighting, tunnels, and wall panels create configurable behavioral workflows."
  - type: "mediaGrid"
    title: "System Overview"
    subtitle: "Open-source 24/7 home-cage operant conditioning."
    items:
      - image: "/images/real-build-electronics.jpg"
        title: "High-throughput longitudinal cohort studies"
        body: "A modular system built for repeated, long-duration behavioral acquisition."
      - image: "/images/beatbox_V3_clear.png"
        title: "Robust module-to-module communication"
        body: "Every module has its own small computer, and they talk over a shared CAN bus — the same kind of robust network used in cars. See [how it works](/docs/manual/how-it-works.html)."
      - image: "/images/BB_V3_Material.jpg"
        title: "Modularity and adaptability"
        body: "Easy to build, adapt, and replicate."
  - type: "gallery"
    title: "Gallery"
    subtitle: "Selected Open-BEATBox renders, build photos, modules, electronics, and GUI screens."
    ctaLabel: "Open full gallery"
    ctaHref: "/gallery/"
    items:
      - src: "/images/BB_Full-1.jpg"
        alt: "Completed Open-BEATBox front view"
        caption: "Completed Open-BEATBox."
      - src: "/images/BB_Full-2.jpg"
        alt: "Completed Open-BEATBox side view"
        caption: "Completed Open-BEATBox side view."
      - src: "/images/real-build-setup.jpg"
        alt: "Real Open-BEATBox setup"
        caption: "Real build setup."
      - src: "/images/BB_V3_Material.jpg"
        alt: "V3 material set"
        caption: "V3 materials."
      - src: "/images/beatbox_V3.png"
        alt: "Open-BEATBox V3 render"
        caption: "Full enclosure render."
      - src: "/images/beatbox_V3_clear.png"
        alt: "Transparent Open-BEATBox V3 render"
        caption: "Transparent enclosure render."
      - src: "/images/master_module_V3_1.png"
        alt: "Master module render"
        caption: "Master module."
      - src: "/images/feeder__V3_1.png"
        alt: "Feeder render"
        caption: "Feeder render."
      - src: "/images/Feeder.jpg"
        alt: "Feeder module"
        caption: "Feeder module."
      - src: "/images/Tunnel.jpg"
        alt: "Tunnel module"
        caption: "Tunnel module."
      - src: "/images/Light_top.jpg"
        alt: "Lighting module top"
        caption: "Lighting module top."
      - src: "/images/Light_bottom.jpg"
        alt: "Lighting module bottom"
        caption: "Lighting module bottom."
      - src: "/images/software/window-monitoring_multiple.png"
        alt: "GUI monitoring screen"
        caption: "GUI monitoring screen."
      - src: "/images/software/window-performance.png"
        alt: "GUI performance screen"
        caption: "GUI performance screen."
      - src: "/images/electronics/photo-circuit-all.jpg"
        alt: "Electronics overview"
        caption: "Electronics overview."
  - type: "mediaSplit"
    title: "Video examples"
    eyebrow: "In-lab recording"
    body: "Short real-life Bonsai-RX tracking and desktop monitoring demo recorded alongside an Open-BEATBox session."
    media:
      - src: "/images/beatbox-modules-demo.mp4"
        alt: "Bonsai-RX live overhead tracking and monitoring demo"
        caption: "Bonsai-RX live overhead tracking workflow demo."
  - type: "viewer"
    title: "System Presentation"
    subtitle: "Inline deck preview with a direct download link."
    sourcePath: "/presentations/BeatBox-long-presentation_byLizbethMG.pptx"
    downloadLabel: "Download the Open-BEATBox system overview (PPTX)"
    downloadHref: "/presentations/BeatBox-long-presentation_byLizbethMG.pptx"
    note: "If the viewer fails, use the download link."
  - type: "text"
    title: "Contact"
    body: |
      [eric.burguiere@cnrs.fr](mailto:eric.burguiere@cnrs.fr)

      Centre de Recherche en Neurosciences de Lyon (CRNL)
      Located in: Centre Hospitalier Le Vinatier
      Address: CRNL - CH Le Vinatier - [Bâtiment 462 - Neurocampus, 95 Bd Pinel, 69500 Bron](https://www.openstreetmap.org/search?query=95+Boulevard+Pinel+69500+Bron+France)
  - type: "columns"
    title: "Credits"
    columns:
      - heading: "Leadership & science"
        body: |
          **Project Lead and Vision**
          - Eric Burguiere

          **Scientific Conception and Contributions**
          - Eric Burguiere
          - Marine Euvrard
          - Daniela Domingues
          - Nabil Benzina
      - heading: "Engineering & platform"
        body: |
          **Software & Firmware**
          - Zenneddine Ajili
          - Guillaume Penderia
          - Charlie Rousseau

          **Electronics**
          - Pierre Tissier
          - Pierre Pavlov

          **Mechanical Design**
          - Pierre Tissier
          - Lucile Lebegue
      - heading: "Documentation, web & validation"
        body: |
          **Documentation & Open Repository**
          - [Damien Huzard](https://www.neuronautix.com)

          **Website and Github**
          - [Damien Huzard](https://github.com/dhuzard/)
          - [Lizbeth Mondragon-Gonzalez](https://github.com/LizbethMG)

          **Graphic Design**
          - [Lizbeth Mondragon-Gonzalez](https://lizbeth-mg.me/)

          **Validation & Beta Testing**
          - Marine Euvrard
          - Daniela Domingues
          - Eliana Lousada
          - Oriana Lavielle
          - Anne Lorenz
          - Youenn Travert
          - Christiane Schreiweis

          \*All versions included
  - type: "text"
    title: "How to cite"
    body: |
      Each repository carries a `CITATION.cff` file, so GitHub's **Cite this repository** button gives you APA and BibTeX directly.

      The reference preprint is on bioRxiv: [doi.org/10.64898/2026.11.07.765109](https://doi.org/10.64898/2026.11.07.765109). Please cite it together with the Zenodo record of the release you used; the full citation and the DOIs are on the [community page](/community).
  - type: "faq"
    title: "Q&A"
    items:
      - question: "What is Open-BEATBox designed for?"
        answer: "Open-BEATBox is designed for 24/7 home-cage operant conditioning, longitudinal behavioral monitoring, and modular task development."
      - question: "How is Open-BEATBox different from other operant or home-cage systems?"
        answer: "Open-BEATBox brings together features usually found only separately in other systems. It runs autonomous 24/7 operant conditioning directly inside the home cage, preserving natural day-night rhythms and minimizing handling stress. It is open-source (hardware, CAD, firmware, software, and documentation), low-cost (approximately 600€ per system, provisional estimate), and modular (feeders, screens, nosepokes, IR barriers, lighting, and tunnels). Its open CAN bus and CSV outputs are designed to facilitate custom extensions alongside other open neuroscience tools rather than locking labs into a closed ecosystem."
      - question: "Can I build Open-BEATBox myself?"
        answer: "Yes. Start with the [step-by-step build guide](/docs/manual/build/), review the [Master BOM](/docs/manual/build/bom.html), and follow the six module-level tutorials (or the [interactive bench checklist](/docs/beatbox-assembly-tutorial.html)). Cost and build-time estimates remain provisional until the current BOM and final production boards are formally validated."
      - question: "Does Open-BEATBox reduce daily experimenter intervention?"
        answer: "Yes. Animals can live in the Open-BEATBox for weeks and engage voluntarily with tasks, while events, rewards, sensors, and performance data are logged automatically. You can track everything from your home/desk computer without interfering with experiments."
      - question: "What can be customized?"
        answer: "The system is modular: feeders, screens, nosepokes, IR barriers, lighting, tunnels, and sensor workflows can be adapted to different behavioral protocols. All new customizations and protocols are invited to be shared with the Open-BEATBox community here: [https://github.com/Open-BeatBox/Open-BeatBox.github.io/discussions](https://github.com/Open-BeatBox/Open-BeatBox.github.io/discussions)."
      - question: "Where can I find the GUI and software resources?"
        answer: "The PC control application, the module firmware and a command-line test tool are in the [Open-BeatBox_Software repository](https://github.com/Open-BeatBox/Open-BeatBox_Software). The manual explains how to [install](/docs/manual/software/install.html) and [use](/docs/manual/software/pc-app.html) the application; it is still a development version. Its `main` branch holds a release candidate, `V0.0.rc`, which is being tested."
      - question: "Why is a longitudinal approach more respectful of naturalistic behaviors?"
        answer: "Longitudinal home-cage testing lets animals engage with tasks voluntarily across their own day-night rhythms, instead of being repeatedly handled and moved into short experimenter-controlled sessions. This preserves more natural motivation, activity timing, and adaptation while reducing avoidable disturbance."
      - question: "Which other open-source systems can be incorporated into the Open-BEATBox environment?"
        answer: "Open-BEATBox is built on open hardware (RP2040 + CAN bus) and plain CSV outputs so labs can extend it alongside external tools such as overhead cameras or Bonsai tracking workflows. In the current public release (`biorxiv-v1` / `V0.0.rc`), external video or TTL synchronisation is not built in and must be added by the user; see [Status and open points](/docs/manual/project/status.html)."
---
Open-BEATBox is an open-source platform for ecological home-cage behavioral experiments.
