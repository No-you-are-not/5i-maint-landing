import type { Dictionary } from "./en";

export const de: Dictionary = {
  // Header
  nav: {
    platform: "Plattform",
    ai: "KI",
    reliability: "Zuverlässigkeit",
    pricing: "Preise",
    signIn: "Anmelden",
    startFreeTrial: "Kostenlos testen",
  },

  // Hero
  hero: {
    badge: "CMMS für Werke & Liegenschaften",
    headingLead: "Aus jeder Störung wird ein",
    headingHighlight: "geschlossener Kreislauf.",
    subheading:
      "5thIndustry macht aus Melden → Triage → Reparatur → Dokumentation → Lernen ein strukturiertes System rund um Ihre Anlagen — mit einem KI-Assistenten, der Ihre Maschinen kennt, und einer lückenlosen Historie für Ihren ISO-Auditor.",
    ctaPrimary: "14 Tage kostenlos testen",
    ctaSecondary: "Plattform ansehen",
    trustChecks: {
      free: "Melder sind immer kostenfrei",
      noCard: "Keine Kreditkarte",
      live: "In einem Tag live",
    },
    stickerAi: {
      label: "KI-Assistent",
      message: "Lösungsvorschlag aus dem Handbuch erstellt",
    },
    stickerMetrics: {
      mttr: "MTTR",
      mttrValue: "2,4h",
      mttrDelta: "↓12%",
      sla: "SLA",
      slaValue: "96%",
    },
  },

  // Industry strip
  industry: {
    label: "Gemacht für die Teams, die alles am Laufen halten",
    tags: [
      "Diskrete Fertigung",
      "Prozess- & Chemieindustrie",
      "Logistik & Lager",
      "Energie & Versorgung",
      "Facility Management",
      "Öffentliche Infrastruktur",
    ],
  },

  // Maintenance loop
  loop: {
    eyebrow: "Der Wartungs-Kreislauf",
    heading: "Etwas ist kaputt. Was jetzt?",
    subheading:
      "In den meisten Werken läuft das immer noch über Tabellen, Papier und WhatsApp-Gruppen — dieselbe Pumpe fällt zweimal aus und niemand erinnert sich beim ersten Mal. 5thIndustry strukturiert den gesamten Kreislauf und macht ihn durchsuchbar.",
    steps: [
      { stepLabel: "Schritt 1", title: "Melden", description: "Anlage öffnen, Foto knipsen, absenden." },
      { stepLabel: "Schritt 2", title: "Triage", description: "Landet auf dem Board, priorisiert und zugewiesen." },
      { stepLabel: "Schritt 3", title: "Reparieren", description: "Techniker arbeitet die Checkliste ab, dokumentiert Teile." },
      { stepLabel: "Schritt 4", title: "Dokumentieren", description: "Jede Änderung in der Anlagen-Timeline gespeichert." },
      { stepLabel: "Schritt 5", title: "Lernen", description: "KI zeigt ähnliche Vorfälle, damit derselbe Fehler nicht zweimal passiert." },
    ],
  },

  // Showcase A — Triage
  showcaseTriage: {
    eyebrow: "Melden & Triage",
    heading: "Vom Shopfloor zum Auftrag — in einem Board.",
    subheading:
      "Bediener melden in Sekunden. Planer sehen die ganze Warteschlange auf einen Blick. Kein „hat das jemand übernommen?“ mehr.",
    bullets: [
      {
        title: "Melden in unter 30 Sekunden.",
        description: "Anlage wählen, Foto anhängen, absenden. Melder belegen nie einen kostenpflichtigen Platz.",
      },
      {
        title: "Kanban — oder Ihre eigenen Spalten.",
        description: "„Triage“, „Wartet — Teile“, „QS“ — Ihre Spalten, abgebildet auf vier kanonische Zustände.",
      },
      {
        title: "Filter, die bleiben.",
        description: "Board-Ansicht pro Team, Anlage oder Priorität speichern — beim nächsten Öffnen ist sie wieder da.",
      },
    ],
  },

  // Showcase B — AI
  showcaseAi: {
    eyebrow: "KI-Assistent",
    heading: "Fragen, wie man's repariert. Fragen, was ausfällt.",
    subheading:
      "Kein generischer Chatbot, der drangeklebt wurde. Der Assistent ist in Ihren Daten verankert — Handbüchern, Fotos, Dokumenten und der Historie jeder Maschine.",
    bullets: [
      {
        title: "„Wie repariere ich das?“",
        description: "Antworten aus den Handbüchern der Anlage und ähnlichen Tickets — nicht aus dem offenen Internet.",
      },
      {
        title: "Fragen Sie Ihre Daten alles.",
        description:
          "„Welche Anlage fiel auf Linie 3 letzten Monat am häufigsten aus?“ — beantwortet aus Ihren Datensätzen, mit einer „So habe ich gerechnet“-Erklärung.",
      },
      {
        title: "Gescopt & sicher.",
        description: "Jede Abfrage ist org-gescopt und serverseitig validiert. Die KI sieht Ihre Daten — sonst niemand.",
      },
    ],
    insight: {
      label: "KI-Assistent",
      message:
        "T-2847 hat in den letzten 90 Tagen 3 ähnliche Tickets — vermutlich dieselbe Ursache an der Hauptdichtung.",
    },
  },

  // Reliability
  reliability: {
    eyebrow: "Berichte & Zuverlässigkeit",
    heading: "Kennen Sie Ihre MTTR, bevor Ihr Auditor fragt.",
    subheading:
      "Feste Dashboards für die vier Zahlen, die zählen, Ad-hoc-Analytik für alles andere, und CSV-Export aus jeder Listen-Ansicht.",
    metrics: [
      { value: "2,4h", label: "Ø MTTR", delta: "↓12%" },
      { value: "96%", label: "SLA-Erfüllung" },
      { value: "91%", label: "PM-Abschlussquote" },
      { value: "348", label: "Erledigt / Monat", delta: "+9%" },
    ],
  },

  // Feature grid
  features: {
    eyebrow: "Ein System, nicht fünf Tools",
    heading: "Alles, was Ihre Wartung am Laufen hält",
    items: [
      {
        title: "Anlagen-Hierarchie",
        description: "Beliebig tiefe Bäume, lazy geladen. Anlagen umhängen, Gruppierung vererben, Dokumente pro Knoten verwalten.",
      },
      {
        title: "Wiederkehrende Pläne",
        description:
          "Zeit-basiert („jeden 1. Montag“) oder zählerbasiert („alle 10.000 Zyklen“). PM-Tickets erstellen sich selbst.",
      },
      {
        title: "Ersatzteile & Inventar",
        description:
          "Materialstämme, Bestände pro Lagerort, Min-/Max-Bestände. Verbrauch wird automatisch am Ticket gebucht.",
      },
      {
        title: "Checklisten",
        description: "Schritt-für-Schritt-Anleitungen auf jedem Ticket. Vorlagen für geplante PM — jedes Mal gleich ausgeführt.",
      },
      {
        title: "Audit-fertiges Aktivitätsprotokoll",
        description: "Jeder Erstellungs-, Änderungs- und Löschvorgang auf jeder Entität — die Spur, die ISO-Prüfer und Stillstandsberichte brauchen.",
      },
      {
        title: "Dateien, die die KI liest",
        description: "Handbücher, Fotos und Dokumente werden im Hintergrund vektorisiert, damit der Assistent sie später abrufen kann.",
        ai: true,
      },
    ],
  },

  // Use cases
  useCases: {
    eyebrow: "Für wen es ist",
    heading: "Gemacht für Ihren Shopfloor — oder Ihre Gebäude",
    items: [
      {
        title: "Produktion",
        description: "Schichtübergaben koordinieren, ungeplante Stillstände reduzieren, Historie für jede Maschine an der Linie.",
        tags: ["CNC & Pressen", "Förderer", "Abfüller & Roboter"],
      },
      {
        title: "Facility Management",
        description: "Gebäude und Infrastruktur aus einem Dashboard betreiben. Aufträge an interne Teams oder externe Dienstleister.",
        tags: ["HLK", "Aufzüge", "Generatoren & Brandschutz"],
      },
      {
        title: "Mehrere Standorte & Schichten",
        description: "Eine Org, viele Teams und Werke. Anlagen und Tickets pro Standort scopen, mit Team-Filtern.",
        tags: ["5 Rollen", "Google SSO", "Team-Filter"],
      },
    ],
  },

  // How it works
  howItWorks: {
    eyebrow: "Schnellstart",
    heading: "In einem Tag live, nicht in einem Quartal",
    subheading:
      "Org einrichten, erste Anlagen registrieren, das erste Ticket landen sehen. Keine monatelangen Implementierungsprojekte.",
    steps: [
      {
        number: "01",
        title: "Org einrichten",
        description: "Organisation anlegen, Arbeitszeiten und Locale setzen, Team einladen.",
      },
      {
        number: "02",
        title: "Anlagen anlegen",
        description: "Equipment registrieren, Handbücher hochladen, Ersatzteile verknüpfen.",
      },
      {
        number: "03",
        title: "Das erste Ticket sehen",
        description: "Ein Ticket aufgeben und sehen, wie es auf dem Board landet. Der Kreislauf läuft — Ihr Team ist live.",
      },
    ],
  },

  // Pricing
  pricing: {
    eyebrow: "Preise",
    heading: "Sie zahlen für Instandhalter. Melder sind kostenfrei.",
    subheading:
      "Je mehr Menschen Probleme melden, desto mehr Wert bekommen Sie — daher berechnen wir das nie. Sie zahlen nur für die, die reparieren.",
    freePill: {
      bold: "Melder: immer kostenfrei.",
      rest: "Beliebig viele Bediener, die Tickets aufgeben und verfolgen — 0 €.",
    },
    mostPopular: "Beliebt",
    pricePeriod: "/ Platz / Monat",
    note: "14 Tage kostenlos auf vollem Advanced — jeder Sitz, kein KI-Limit. Jederzeit mit einmaligen KI-Credit-Paketen aufstocken.",
    plans: [
      {
        name: "Basic",
        price: "30 €",
        tagline: "Das Kern-CMMS für Teams, die Tabellen hinter sich lassen.",
        features: [
          "Tickets, Kanban- & Listenansicht",
          "Anlagen, Hierarchie & QR-Tags",
          "Ersatzteile & Pläne",
          "Berichte & CSV-Export",
        ],
        cta: "Kostenlos testen",
        variant: "ghost",
      },
      {
        name: "Standard",
        price: "40 €",
        tagline: "Alles aus Basic plus der KI-Assistent.",
        features: [
          { kind: "check", text: "Alles aus Basic" },
          { kind: "sparkles", text: "KI-Troubleshooting über Ihre Handbücher" },
          { kind: "sparkles", text: "Ad-hoc-Analytik — fragen Sie Ihre Daten" },
          { kind: "check", text: "Monatliches faires KI-Kontingent" },
        ],
        cta: "Kostenlos testen",
        variant: "popular",
      },
      {
        name: "Advanced",
        price: "50 €",
        tagline: "Für Teams auf dem Weg zur vorausschauenden Wartung.",
        features: [
          { kind: "check", text: "Alles aus Standard" },
          { kind: "trending", text: "Frühzugang zur vorausschauenden Wartung" },
          { kind: "zap", text: "Größeres KI-Kontingent" },
          { kind: "check", text: "Priority-Support" },
        ],
        cta: "Vertrieb kontaktieren",
        variant: "ghost",
      },
    ],
  },

  // Final CTA
  finalCta: {
    heading: "Schluss mit Wartung in Tabellen.",
    subheading:
      "Der ganze Kreislauf — Melden bis Reparatur bis Lernen — diese Woche live. Melder sind kostenfrei, die Audit-Spur startet ab Tag eins.",
    ctaPrimary: "14 Tage kostenlos testen",
    ctaSecondary: "Vertrieb kontaktieren",
    note: "Keine Kreditkarte · jederzeit kündbar · ISO-Audit-fertig ab Tag eins",
  },

  // Footer
  footer: {
    tagline:
      "Das CMMS, das aus jeder Störung einen geschlossenen Kreislauf macht — für die Teams, die alles am Laufen halten.",
    columns: {
      platform: {
        heading: "Plattform",
        links: [
          { label: "Melden & Triage", href: "#platform" },
          { label: "KI-Assistent", href: "#ai" },
          { label: "Berichte", href: "#reliability" },
          { label: "Preise", href: "#pricing" },
        ],
      },
      company: {
        heading: "Unternehmen",
      },
      legal: {
        heading: "Rechtliches",
        privacy: "Datenschutz",
        terms: "AGB",
        impressum: "Impressum",
      },
    },
    contact: "Kontakt",
    signIn: "Anmelden",
    copyright: "Alle Rechte vorbehalten.",
    madeFor: "Für den Shopfloor gebaut.",
  },
};
