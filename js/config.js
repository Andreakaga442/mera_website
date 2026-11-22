/*
 * js/config.js — Toutes les informations modifiables du site de présentation du Laboratoire d'Innovation MERA.
 * Modifiez librement ces valeurs : texte, photos, projets, membres, liens sociaux, etc.
 *
 * Photos :
 *  - `images/*` — les photos originales (sources de vérité) — ajoutez vos photos ici.
 *  - `assets/images/*.webp` — variantes optimisées — régénérez-les après modifications
 *    avec `python gen_webp.py`.
 * Toutes les valeurs ci-dessous sont modifiables sans coder.
 */
(function () {
  'use strict';

  function P(f) { return 'images/' + f; }   // chemin source — photo JPEG dans images/

  window.MERA_CONFIG = {

    labName: "Laboratoire d'Innovation MERA",
    labShortName: "MERA",
    university: "Beijing Normal University (BNU)",
    footerText: "Établissement universitaire · Laboratoire d'Innovation MERA",
    year: "2026",

    /* --- Hero (gabarit d'accueil — NE PAS MODIFIER LES IDS) --- */
    hero: {
      eyebrow: "Laboratoire d'Innovation",          // badge en haut de l'H1
      headline: "What robots can do.",              // H1 principal
      accentWord: "robots",                          // un mot mis en accent (couleur cyan)
      subheadline: "Discover practical robotics solutions designed to tackle today's and tomorrow's toughest automation challenges.",
      ctaPrimary: "Découvrir nos projets",          // → projects.html
      ctaPrimaryHref: "projects.html",
      ctaSecondary: "Explorer notre laboratoire",   // → #labour
      ctaSecondaryHref: "#labour",
      teamPhoto: P("WhatsApp Image 2026-11-14 at 13.27.16.jpeg"),
      teamPhotoAlt: "Équipe du laboratoire — photographie",
      domainsRow: [                                  // icônes affichées au-dessous du hero (desktop)
        { icon: "heart", label: "Santé" },
        { icon: "tree", label: "Climat" },
        { icon: "chip", label: "IA" },
        { icon: "monitor", label: "Numérique" }
      ]
    },

    /* --- À propos (2 colonnes — gauche : texte ; droite : grille 2×2 de chiffres clés) --- */
    about: {
      text: "Laboratoire d'Innovation MERA, écosystème d'innovation technologique et scientistique développé par une équipe d'étudiantes de l'École Nationale Supérieure Polytechnique de Douala (ENSP), au Cameroun. Nous construisons des solutions durables au service de la santé, de l'environnement et de l'humanité, en associant ingénierie, robotique et intelligence artificielle.",
      figures: [
        { icon: "medaille", number: 1, label: "Gold Award (GCD4F 2026)" },
        { icon: "users", number: 3, label: "Membres (ENSP Douala)" },
        { icon: "grid", number: 4, label: "Domaines d'intervention" },
        { icon: "globe", number: 2026, label: "Finale mondiale (Pékin)" }
      ]
    },

    /* --- Notre laboratoire : galerie photographique (carrousel) --- */
    labour: {
      text: "Notre laboratoire accueille les équipes de recherche et les projets d'innovation, avec des espaces équipés : laboratoires, ateliers de prototypage, salles de démonstration. Il joue un rôle central dans l'accompagnement des projets d'innovation depuis la conception jusqu'à la validation technique.",
      photos: [
        P("WhatsApp Image 2026-11-14 at 13.26.45.jpeg"),
        P("WhatsApp Image 2026-11-14 at 13.26.50.jpeg"),
        P("WhatsApp Image 2026-11-14 at 13.26.53.jpeg"),
        P("WhatsApp Image 2026-11-14 at 13.26.57.jpeg"),
        P("WhatsApp Image 2026-11-14 at 13.27.04.jpeg"),
        P("WhatsApp Image 2026-11-14 at 13.27.05.jpeg")
      ]
    },

    /* --- Mission / Vision / Approche (3 cartes) --- */
    missionVisionApproche: [
      { icon: "lightbulb", title: "Mission", text: "Accompagner les projets d'innovation technologique au service de l'humain et de son environnement : ingénierie, robotique, intelligence artificielle, innovation durable et impact social." },
      { icon: "eye", title: "Vision", text: "Devenir le laboratoire de référence en innovation technologique et en excellence scientifique, reconnu internationalement." },
      { icon: "scale", title: "Approche", text: "Multidisciplinaire : recherche appliquée, prototypage itératif, démonstration rapide et validation terrain, pour transformer des idées en solutions concrètes." }
    ],

    /* --- Nos domaines d'intervention (grille de cartes, icônes SVGs) --- */
    domaines: [
      { id: "health", title: "Health & Medical Technology", desc: "Technologies de santé, surveillance préventive, dispositifs médicaux intelligents et solutions d'assistance.", icon: "heart" },
      { id: "climate", title: "Climate Change & Environment", desc: "Solutions technologiques face aux défis climatiques, protection de l'environnement et innovation durable.", icon: "tree" },
      { id: "ai", title: "Artificial Intelligence", desc: "Machine learning, deep learning, vision par ordinateur, analyse intelligente et systèmes prédictifs.", icon: "chip" },
      { id: "tech", title: "Technology & Digital Innovation", desc: "Développement de solutions numériques, systèmes connectés et technologies émergentes.", icon: "monitor" },
      { id: "recycling", title: "Recycling & Circular Economy", desc: "Valorisation des déchets, recyclage, réutilisation des matériaux et conception durable.", icon: "recycle" },
      { id: "human", title: "Human Care & Social Impact", desc: "Solutions technologiques centrées sur l'humain, inclusion, accessibilité et amélioration des conditions de vie.", icon: "users" },
      { id: "engineering", title: "Engineering & Robotics", desc: "Électronique, IoT, robotique, conception mécanique, prototypage et systèmes embarqués.", icon: "gear" }
    ],

    /* --- Projet à l'honore (Featured Projects) --- */
    featured: {
      name: "MERA",
      subtitle: "Medical Evaluation and Robotic Assistance",
      description: "MERA est un robot médical intelligent de surveillance préventive de la santé : collecte des paramètres physiologiques et identification précoire de risques grâce à l'IA. Il combine robotique, systèmes embarqués, capteurs médicaux et interaction homme-machine.",
      photos: [
        P("WhatsApp Image 2026-11-14 at 13.27.16.jpeg"),
        P("WhatsApp Image 2026-11-19 at 16.07.24.jpeg"),
        P("WhatsApp Image 2026-11-14 at 13.26.47.jpeg")
      ],
      cards: [
        {
          number: "01",
          title: "Le robot médical",
          text: "MERA est un robot médical mobile conçu pour la surveillance préventive de la santé et la collecte de paramètres physiologiques : architecture mécanique modulaire, capteurs médicaux, alimentation électrique et documentation technique du prototype.",
          photo: P("WhatsApp Image 2026-11-14 at 13.26.47.jpeg")
        },
        {
          number: "02",
          title: "L'application compagnon (médecin et parent/tuteur)",
          text: "Application compagnon (PWA) avec deux interfaces séparées : suivi des patients pour le médecin et dialogue / alerte avec le parent/tuteur. Alertes simultanées graduées selon la gravité et partage sécurisé des paramètres collectés.",
          photo: P("WhatsApp Image 2026-11-14 at 13.26.53.jpeg")
        },
        {
          number: "03",
          title: "L'IA de prédiction et d'aide à la décision",
          text: "IA : prédiction des risques à partir des paramètres en temps réel, suggestions de traitement préventif affichées à côté des prescriptions du médecin, assistant vocal pour recueillir les symptômes et analyse oculaire intégrée.",
          photo: P("WhatsApp Image 2026-11-14 at 13.27.04.jpeg")
        }
      ],
      specs: [
        { title: "Constantes vitales", text: "Température sans contact (thermomètre infrarouge), rythme cardiaque / oxygénation, tension artérielle (systolique, diastolique, pouls), poids via balance connectée (BLE). Un robot à base d'ESP32 envoie ces données au backend." },
        { title: "Application compagnon (PWA)", text: "Deux interfaces séparées : médecin et parent/tuteur. Alertes simultanées graduées selon la gravité ; partage des données sécurisées." },
        { title: "IA de prédiction et d'aide à la décision", text: "Modèles de machine learning pour prédiction de maladies à partir des paramètres en temps réel ; suggestions de traitement préventif affichées à côté des prescriptions curatives du médecin ; assistant conversationnel vocal et analyse oculaire." },
        { title: "Sécurité et pharmacopée africaine", text: "Pharmacopée africaine intégrée, sécurité des données renforcée. L'aide à la décision de MERA : le médecin reste responsable du diagnostic et du traitement — MERA ne promet rien de médical et ne remplace pas un professionnel de santé." }
      ]
    },

    /* --- Réalisations & distinctions (GCD4F 2026 — Gold Award) --- */
    realisations: {
      achievements: [
        {
          id: "gcd4f-2026",
          name: "GLOBAL COMPETITION ON DESIGN FOR FUTURES — GCD4F 2026",
          text: "Notre équipe (Team 72) a remporté le GOLD AWARD dans la catégorie Higher Education Track du Global Competition on Design for Futures (GCD4F) 2026, à la finale mondiale qui s'est tenue du 23 au 25 octobre 2026 à Beijing Normal University, à Pékin, en Chine.",
          photos: [
            P("WhatsApp Image 2026-11-19 at 16.07.24.jpeg"),
            P("WhatsApp Image 2026-11-14 at 13.27.19.jpeg")
          ],
          team: "Team 72",
          counter: 1
        }
      ]
    },

    /* --- Équipe (3 membres — fonctions/photos vides si non fournies) --- */
    team: [
      { name: "Kaga Marie Andrea", function: "", photo: "", links: { linkedin: "", email: "", whatsapp: "" } },
      { name: "Egoume Ayouma Marie Daphnée", function: "", photo: "", links: { linkedin: "", email: "", whatsapp: "" } },
      { name: "Djogukameni Darelle Charenta", function: "", photo: "", links: { linkedin: "", email: "", whatsapp: "" } }
    ],
    teamNote: "Complétez les fonctions, photos et liens de chaque membre dans js/config.js.",

    /* --- Contact --- */
    contact: {
      ctaText: "Nous écrire",
      // email : "laboratoire@domaine.fr" -> href="mailto:laboratoire@domaine.fr"
      // instagram/linkedin/facebook/youtube/tiktok/x/github : URL du profil
      links: { email: "", whatsapp: "", phone: "", instagram: "", linkedin: "", facebook: "", youtube: "", tiktok: "", x: "", github: "" }
    },

    /* --- Footer --- */
    footer: {
      copyright: "© 2026 Laboratoire d'Innovation MERA — Tous droits réservés.",
      rightText: "Fait avec ♥ par l'équipe MERA"
    },

    /* --- SEO --- */
    seo: {
      index: {
        title: "Laboratoire d'Innovation MERA",
        description: "Écosystème d'innovation technologique et scientistique du Laboratoire d'Innovation MERA : équipe, domaines d'expertise, projets (MERA) et distinctions GCD4F 2026."
      },
      projects: {
        title: "MERA — Medical Evaluation and Robotic Assistance — Laboratoire d'Innovation MERA",
        description: "Fiche projet MERA — robot médical intelligent, application compagnon, IA de prédiction et d'aide à la décision — Laboratoire d'Innovation MERA."
      }
    }
  };
})();
