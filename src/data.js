// Tout le contenu du portfolio est ici : modifiez ce fichier pour mettre à jour le site.

export const profile = {
  name: 'Célia Marie-Louise',
  shortName: 'Célia M-L.',
  role: 'Étudiante en cybersécurité · Marseille',
  email: 'celia.marie-louise@epitech.eu',
  github: 'https://github.com/celiacml',
  linkedin: 'https://www.linkedin.com/in/célia-marie-louise-7b38283a0',
  availability: "Recherche un stage de 3 mois à partir d'avril 2027",
}

export const about = {
  paragraphs: [
    "Je me forme à Epitech Marseille (2025–2028) avec une spécialité cybersécurité. Mes projets couvrent la détection d'intrusion, le pentest et la sécurité des modèles de langage.",
    "Je cherche un stage de 3 mois à partir d'avril 2027, en cybersécurité ou dans un autre domaine de l'informatique, idéalement suivi d'une alternance d'un an.",
  ],
  info: [
    { title: 'Langues', text: 'Français (langue maternelle) · Anglais (B2)' },
    { title: 'Qualités', text: 'Curiosité · Autonomie · Travail en équipe · Réactivité' },
    { title: "Centres d'intérêt", text: 'Cybersécurité · Voyages (Londres, Italie) · Lecture (thriller)' },
  ],
}

// Ajoutez `link: 'https://github.com/celiacml/...'` sur un projet pour afficher « Code source ». 
export const projects = [
  {
    kind: "01 · Détection d'intrusion",
    title: "SentinelX — Supervision et détection d'intrusion",
    points: [
      "Déploiement de Wazuh sous Docker pour superviser une application web",
      "Écriture de règles de détection personnalisées (brute force SSH, injection SQL)",
      "Validation des règles sur plusieurs scénarios d'attaque simulés",
    ],
    tags: ['Wazuh', 'Docker', 'SIEM', 'Linux'],
    link: '',
  },
  {
    kind: "02 · Sécurité de l'IA",
    title: 'Codename — Sécurité des modèles de langage (LLM)',
    points: [
      "Tests de vulnérabilité de LLM : injection de prompt, contournement des consignes (Override, Roleplay, Multilingue)",
      "Conception de protections via la configuration des modèles (Modelfile, Ollama)",
    ],
    tags: ['Ollama', 'Prompt injection', 'Modelfile'],
    link: '',
  },
  {
    kind: '03 · Pentest',
    title: "Exegol — Pentest en environnement d'entraînement",
    points: [
      "Audit de systèmes et d'applications vulnérables : reconnaissance (Nmap, Netcat), exploitation et élévation de privilèges sous Linux",
      "Rédaction de rapports de pentest sur des scénarios de difficulté croissante",
    ],
    tags: ['Exegol', 'Nmap', 'Netcat', 'Privilege escalation'],
    link: '',
  },
  {
    kind: '04 · Chatbot',
    title: 'StudyBuddy — Chatbot éducatif sur Discord',
    points: [
      "Un chatbot éducatif sur Discord qui aide les élèves du collège et du lycée dans leurs leçons",
    ],
    tags: ['Discord', 'Chatbot'],
    link: '',
  },
]

export const skills = [
  { title: 'Sécurité', items: ['Wazuh', 'Burp Suite', 'Nmap'] },
  { title: 'Développement', items: ['Python, Java, PHP', 'SQL, Supabase', 'HTML / CSS, React'] },
  { title: 'IA & LLM', items: ['Ollama', 'LM Studio', 'Tests de prompt injection'] },
  { title: 'Systèmes & DevOps', items: ['Linux', 'Docker', 'Git / GitHub'] },
  { title: 'Automatisation', items: ['Power Automate (Microsoft)', 'n8n', 'Postman'] },
  { title: 'Organisation', items: ['Trello', 'Figma', 'Canva'] },
]
export const timeline = [
  {
    date: 'Juin — juil. 2026',
    title: 'Stage en informatique · CEPAC, Marseille',
    text: "Conception et mise en place de scripts d'automatisation avec le pack Microsoft (Power Automate) pour optimiser des tâches récurrentes et réduire le temps de traitement des rapports.",
  },
  {
    date: 'Juil. — août 2025',
    title: 'Conseillère de vente · Auchan, Marseille',
    text: "Accueil et conseil client, gestion du rayon dans le respect strict des procédures d'hygiène.",
  },
  {
    date: '2025 — 2028',
    title: 'Bachelor Informatique (cybersécurité) · Epitech, Marseille',
    text: '2e année en cours.',
  },
  {
    date: '2022 — 2025',
    title: 'Baccalauréat STMG · Lycée Charles Péguy, Marseille',
  },
]
