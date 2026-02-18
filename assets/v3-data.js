window.KANU_V3_DATA = {
  meta: {
    programName: "KANU.ai — DigiFemmes Entrepreneurs",
    sourceDocs: [
      "Projet/KANU_ai_Cahier_des_Charges_Complet.docx",
      "Projet/Playbook DF Entrepreneures v3.xlsx"
    ],
    programStart: "2026-03-02"
  },
  objectives: [
    "Digitaliser un parcours entrepreneurial complet de 26 semaines (12 modules, 12 bootcamps, 12 sprints).",
    "Automatiser la production de livrables clés via un Studio Agentic IA (VPC, BMC, Pitch Deck, Business Plan).",
    "Fournir un tuteur IA contextuel pour guider chaque bénéficiaire selon sa progression réelle.",
    "Offrir un monitoring temps réel aux Program Managers, formateurs, coachs et mentors.",
    "Donner aux partenaires et bailleurs un accès KPI/impact avec rapports automatisés.",
    "Préparer une architecture scalable multi-programme et multi-pays."
  ],
  perimeter: [
    { domain: "Espace Bénéficiaire", components: "Roadmap, cours, livrables, chat IA, studio", priority: "P0" },
    { domain: "Espace Formation", components: "Modules, bootcamps, sprints, templates", priority: "P0" },
    { domain: "IA Navigation", components: "Tuteur contextuel, recommandations de parcours", priority: "P0" },
    { domain: "IA Chat (RAG)", components: "Assistant conversationnel sur base documentaire", priority: "P0" },
    { domain: "Studio Agentic", components: "Génération assistée de chaque livrable", priority: "P1" },
    { domain: "Espace Admin / PM", components: "Monitoring cohortes, suivi individuel, alertes", priority: "P0" },
    { domain: "Espace Formateur", components: "Planning, contenus, évaluation", priority: "P0" },
    { domain: "Espace Coach / Mentor", components: "Sessions, notes, feedback", priority: "P1" },
    { domain: "Espace Partenaire / Bailleur", components: "Dashboards impact, rapports, KPIs", priority: "P1" },
    { domain: "Analytics & Reporting", components: "Tableaux de bord, exports, indicateurs ODD", priority: "P2" }
  ],
  roles: [
    { role: "Super Admin", desc: "Administration globale plateforme, configuration système, gestion multi-programmes." },
    { role: "Program Manager", desc: "Gestion opérationnelle d'un programme: cohortes, planning, suivi, reporting." },
    { role: "Formateur", desc: "Création et animation des modules (cours en ligne + bootcamps)." },
    { role: "Coach", desc: "Accompagnement individuel, suivi progression, feedback livrables." },
    { role: "Mentor / EIR", desc: "Mentorat stratégique, guidance marché, retour d'expérience." },
    { role: "Bénéficiaire", desc: "Suit le parcours, produit les livrables, utilise les outils IA." },
    { role: "Partenaire", desc: "Contribution de contenus/sessions + accès dashboards impact." },
    { role: "Bailleur", desc: "Suivi impact financier/social avec KPIs et rapports." }
  ],
  modules: [
    { id: "M1", title: "Qui est le client et quel est le vrai problème ?", theme: "Customer Discovery" },
    { id: "M2", title: "Qu'est-ce qui déclenche la décision du client ?", theme: "Value Proposition" },
    { id: "M3", title: "Qu'est-ce qui peut tuer rapidement le projet ?", theme: "Business Model & Risques" },
    { id: "M4", title: "Continuer, pivoter ou arrêter ?", theme: "Décision stratégique" },
    { id: "M5", title: "Prototypage 101 (MVP vs Prototype)", theme: "MVP & Prototypage" },
    { id: "M6", title: "Gérer son entreprise avec le digital", theme: "Digitalisation & Comptabilité" },
    { id: "M7", title: "Comprendre la croissance", theme: "Growth & Finance" },
    { id: "M8", title: "Maîtriser le web pour être visible", theme: "Digital & Réseaux sociaux" },
    { id: "M9", title: "Positionner son produit sur le marché", theme: "Brand Positioning" },
    { id: "M10", title: "Vendre avec le marketing digital (part 1)", theme: "Stratégie de vente" },
    { id: "M11", title: "Vendre avec le marketing digital (part 2)", theme: "Funnels & Paiement" },
    { id: "M12", title: "L'art du pitch", theme: "Pitch & Présentation" }
  ],
  deliverables: [
    { id: 1, name: "Problem Statement", format: "PPTX", slot: "Sprint 1", template: "1-Problem_statement" },
    { id: 2, name: "Fiche Buyer Persona", format: "PPTX", slot: "Bootcamp 1", template: "-" },
    { id: 3, name: "Experiment Report - Problem Discovery", format: "DOCX", slot: "Sprint 1", template: "3-Experiment_report" },
    { id: 4, name: "VPC Simplifié", format: "PPTX", slot: "Bootcamp 2", template: "4-VPC_simplifié" },
    { id: 5, name: "Solution Opportunity Navigator", format: "XLSX", slot: "Bootcamp 2", template: "Template SON" },
    { id: 6, name: "Value Proposition Sentence", format: "PPTX", slot: "Bootcamp 2", template: "-" },
    { id: 7, name: "Business Metrics List", format: "DOCX", slot: "Bootcamp 2", template: "-" },
    { id: 8, name: "Experiment Report - Customer Discovery", format: "DOCX", slot: "Sprint 2", template: "3-Experiment_report" },
    { id: 9, name: "Business Model Canvas", format: "DOCX", slot: "Bootcamp 3", template: "9-BMC" },
    { id: 10, name: "Ranked Business Hypothesis", format: "XLSX", slot: "Bootcamp 3", template: "10-Ranked_Hypothesis" },
    { id: 11, name: "Experiment Report - Derisking", format: "DOCX", slot: "Sprint 3", template: "11-Experiment_report" },
    { id: 12, name: "Market Opportunity Navigator", format: "XLSX", slot: "Bootcamp 4", template: "-" },
    { id: 13, name: "Business One-Pager", format: "DOCX", slot: "Bootcamp 4", template: "13-Business_one_Pager" },
    { id: 14, name: "Experiment Report - MVP Sheet", format: "DOCX", slot: "Sprint 4", template: "14-MVP_Sheet" },
    { id: 15, name: "Digital Accounting Report", format: "DOCX", slot: "Sprint 5", template: "15-Activity_Report" },
    { id: 16, name: "Sales Hypothesis & Financial Forecast", format: "XLSX", slot: "Sprint 6", template: "16-17_Sales_Forecast" },
    { id: 17, name: "Digital Channels Links", format: "DOCX", slot: "Sprint 7", template: "18-Activity_Report" },
    { id: 18, name: "Brand Book", format: "PPTX", slot: "Sprint 8", template: "-" },
    { id: 19, name: "My AARRR Funnel", format: "PPTX", slot: "Sprint 9", template: "-" },
    { id: 20, name: "Marketing Report", format: "XLSX", slot: "Sprint 10", template: "-" },
    { id: 21, name: "Pitch Deck", format: "PPTX", slot: "Sprint 11", template: "22-Pitch_deck_Templates" },
    { id: 22, name: "Business Plan Narratif", format: "DOCX + XLSX", slot: "Sprint 11", template: "23-modele_business_plan" }
  ],
  aiLayers: [
    {
      name: "IA Navigation",
      purpose: "Tuteur contextuel personnalisé",
      bullets: [
        "Recommande le prochain contenu selon progression et blocages.",
        "Détecte l'inactivité et propose des actions ciblées.",
        "Rappels intelligents deadlines / sessions / retards.",
        "Scoring d'engagement multi-facteurs + parcours adaptatif."
      ]
    },
    {
      name: "IA Chat RAG",
      purpose: "Assistant conversationnel sourcé",
      bullets: [
        "Corpus: modules, frameworks, templates, FAQ, ressources validées.",
        "Pipeline: ingestion -> embedding -> retrieval k=5 -> rerank -> generation.",
        "Contexte multi-niveaux: utilisateur, conversation, programme, mémoire long terme.",
        "Guardrails: confiance > 0.7, scope programme, audit log, feedback loop."
      ]
    },
    {
      name: "Studio Agentic",
      purpose: "Usine de génération des livrables",
      bullets: [
        "Architecture LangGraph: orchestrateur + agent spécialisé + agent qualité + formatage.",
        "Workflow utilisateur en 8 étapes: sélection, briefing, collecte, génération, review, itération, export, soumission.",
        "14 agents spécialisés alignés aux livrables du programme.",
        "Exports cibles: DOCX / PPTX / XLSX / PDF."
      ]
    }
  ],
  agents: [
    { name: "Problem Statement Agent", output: "PPTX", workflow: "Questions guidées -> génération -> itération" },
    { name: "Buyer Persona Agent", output: "PPTX", workflow: "Interview simulée -> synthèse -> fiche" },
    { name: "VPC Agent", output: "PPTX", workflow: "Canvas interactif -> export" },
    { name: "BMC Agent", output: "DOCX", workflow: "Bloc par bloc -> cohérence -> export" },
    { name: "Experiment Report Agent", output: "DOCX", workflow: "Template -> questions -> rédaction" },
    { name: "Hypothesis Ranking Agent", output: "XLSX", workflow: "Liste -> scoring -> matrice" },
    { name: "Business One-Pager Agent", output: "DOCX", workflow: "Données projet -> rédaction -> design" },
    { name: "MVP Sheet Agent", output: "DOCX", workflow: "Brainstorm -> priorisation -> fiche" },
    { name: "Financial Forecast Agent", output: "XLSX", workflow: "Hypothèses -> modèle -> graphiques" },
    { name: "Brand Book Agent", output: "PPTX", workflow: "Brief -> propositions -> book" },
    { name: "AARRR Funnel Agent", output: "PPTX", workflow: "Métriques -> stratégie -> plan" },
    { name: "Marketing Report Agent", output: "XLSX", workflow: "Données -> analyse -> recommandations" },
    { name: "Pitch Deck Agent", output: "PPTX", workflow: "Storytelling -> slides -> design" },
    { name: "Business Plan Agent", output: "DOCX + XLSX", workflow: "Section par section -> compilation" }
  ],
  phases: [
    { phase: "Phase 0", name: "Discovery & Setup", duration: "4 semaines", period: "Mars 2026", key: "Infra cloud, CI/CD, auth, DB, design system, prototypes UX" },
    { phase: "Phase 1", name: "MVP Core", duration: "10 semaines", period: "Avr-Juin 2026", key: "Espaces bénéficiaire/formateur/admin, modules, roadmap, sprints, livrables" },
    { phase: "Phase 2", name: "IA Integration", duration: "8 semaines", period: "Juin-Août 2026", key: "Chat RAG, IA Navigation, ingestion docs, guardrails" },
    { phase: "Phase 3", name: "Studio Agentic", duration: "8 semaines", period: "Août-Oct 2026", key: "14 agents, génération livrables, coaching/mentorat, workflow review" },
    { phase: "Phase 4", name: "Analytics & Partenaires", duration: "6 semaines", period: "Oct-Nov 2026", key: "Dashboards impact, KPIs ODD, rapports automatisés" },
    { phase: "Phase 5", name: "Optimisation & Scale", duration: "Continu", period: "Déc 2026+", key: "Fine-tuning IA, multi-programme, multi-pays, mobile" }
  ],
  budgetMonthlyUsd: [
    { item: "AWS (ECS, RDS, S3, CloudFront)", cost: "1 500 - 3 000", notes: "Scaling selon trafic" },
    { item: "Anthropic API (Claude)", cost: "500 - 2 000", notes: "Selon volume conversations" },
    { item: "OpenAI API (Embeddings)", cost: "200 - 500", notes: "Vectorisation + fallback" },
    { item: "Pinecone (Vector DB)", cost: "70 - 250", notes: "Selon volume d'index" },
    { item: "Monitoring (Grafana Cloud)", cost: "50 - 200", notes: "Métriques et logs" },
    { item: "Domaine + SSL + CDN", cost: "50 - 100", notes: "kanu.ai + sous-domaines" },
    { item: "Divers (email, SMS, etc.)", cost: "100 - 300", notes: "Notifications transactionnelles" }
  ],
  nfr: [
    "API REST: < 200ms P95.",
    "Chat IA: < 3s au premier token (streaming).",
    "Génération livrable complet: < 60s.",
    "FCP frontend: < 2s.",
    "Capacité cible: 500 utilisateurs simultanés minimum.",
    "SLA: 99,5% / RTO < 4h / RPO < 1h.",
    "Accessibilité: WCAG 2.1 AA, mobile-first.",
    "Observabilité: Loki + Grafana + OpenTelemetry + alerting."
  ]
};
