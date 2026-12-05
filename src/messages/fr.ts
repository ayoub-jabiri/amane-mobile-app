import type { Messages } from "@/lib/i18n";

/** French UI copy. Must match the shape of `ar.ts` (checked by TypeScript). */
export const fr: Messages = {
  brand: {
    name: "Amane",
    tagline: "À vos côtés, pas à pas",
    footerTitle:
      "Amane — Mieux comprendre, et un pas de plus vers la sécurité.",
    logoAlt: "Amane",
  },
  meta: {
    title: "Amane",
    description: "Guide d'information et de soutien.",
    chat: {
      title: "Demandez à Amane",
      description:
        "Un espace pour poser vos questions et obtenir des informations simplifiées, avec leurs sources.",
    },
    pathway: {
      title: "Parcours de soutien",
      description:
        "Des options possibles d'aide et d'accompagnement, à votre rythme.",
    },
    violence: {
      title: "Formes de violence",
      description:
        "Des guides simplifiés pour reconnaître les formes de violence et leurs signes.",
    },
    sources: {
      title: "Sources",
      description:
        "Les sources officielles et institutionnelles utilisées par Amane.",
    },
    map: {
      title: "Carte du harcèlement",
      description:
        "Une carte anonyme qui présente les témoignages de harcèlement par zones approximatives (environ 150 m) au Maroc, sans noms ni positions exactes. Les zones sont affichées par tranches approximatives, jamais par chiffres exacts.",
    },
    mapReport: {
      title: "Témoignage anonyme",
      description:
        "Partagez anonymement une expérience de harcèlement : uniquement un lieu approximatif (environ 150 m), le type de harcèlement et le moment, sans nom, téléphone ni position exacte.",
    },
    services: {
      title: "Services",
      description:
        "Annuaire des structures d'écoute et d'accompagnement au Maroc.",
    },
    privacy: {
      title: "Confidentialité",
      description: "Comment Amane protège votre vie privée.",
    },
    rights: {
      title: "Mes droits",
      description:
        "Explications simplifiées de la loi 103.13, avec renvoi au texte officiel.",
    },
  },
  common: {
    discoverMore: "En savoir plus",
    skipToContent: "Aller au contenu",
    quickExit: "Sortie rapide",
    quickExitHint: "Appuyez trois fois sur Esc pour une sortie rapide",
    menuOpen: "Ouvrir le menu",
    menuClose: "Fermer le menu",
    mainNav: "Navigation principale",
    language: "Langue",
    source: "Source",
    lastReviewed: "Dernière révision",
    pendingReview: "En attente de validation",
    pendingVerification: "En attente de vérification par Amane",
    readOfficialText: "Lire le texte officiel",
    officialText: "Texte officiel",
    breadcrumb: "Fil d'Ariane",
    home: "Accueil",
    backTo: "Retour à",
    notAdvice: "Informations de sensibilisation, et non un conseil juridique.",
    opensNewTab: "(s'ouvre dans un nouvel onglet)",
    chatShortcut: "Demandez à Amane",
    chatShortcutHint: "Discutez avec l'assistante, sans inscription et sans rien enregistrer",
  },
  community: {
    metaTitle: "Communauté",
    metaDescription: "Un espace anonyme pour lire et partager des histoires et des mots de soutien, sans compte.",
    eyebrow: "Espace communauté",
    titleLines: ["Vous n'êtes pas seule,", "vos mots comptent."],
    titleHighlight: "vos mots comptent.",
    lead: "Lisez ce que d'autres femmes ont partagé, ou partagez votre histoire, un conseil ou un mot doux. Anonymement, sans créer de compte.",
    anonymous: {
      title: "100 % anonyme",
      body: "Pas de compte, pas d'e-mail, pas de suivi. Rien ne relie ce que vous écrivez à qui vous êtes.",
    },
    guidelines: {
      title: "Pour que cet espace reste sûr",
      items: [
        "Ne partagez jamais de vrais noms, de numéros de téléphone ni d'adresses exactes, les vôtres ou ceux d'autres personnes.",
        "Soyez bienveillante : ni jugement, ni reproche. Chaque vécu mérite d'être entendu.",
        "Si quelque chose vous blesse ou vous semble déplacé, utilisez le bouton « Signaler ».",
      ],
    },
    emergency: {
      text: "En danger immédiat ? N'attendez pas : appelez la police (19) ou la gendarmerie (177).",
      call19: "Appeler le 19",
      call177: "Appeler le 177",
    },
    share: "Partager mon histoire",
    categories: {
      all: "Tous",
      experience: "Témoignage",
      advice: "Conseil",
      healing: "Guérison",
      question: "Question",
      encouragement: "Encouragement",
    },
    categoriesLabel: "Filtrer par type",
    sort: { label: "Trier par", recent: "Plus récents", popular: "Plus soutenus" },
    search: { label: "Rechercher des histoires", placeholder: "Rechercher…" },
    post: {
      anonymous: "Anonyme",
      reactionsLabel: "Montrer votre soutien",
      heart: "Soutien",
      strength: "Courage",
      hug: "Solidarité",
      comments: "Messages ({count})",
      flag: "Signaler",
      flagged: "Signalé",
      readThread: "Lire et répondre",
      untitled: "Une histoire partagée",
    },
    composer: {
      title: "Partager mon histoire",
      category: "Que souhaitez-vous partager ?",
      alias: "Pseudo (facultatif)",
      aliasHelp: "Pas votre vrai nom. Laissez vide pour rester « Anonyme ».",
      aliasPlaceholder: "ex. une amie",
      titleField: "Titre (facultatif)",
      body: "Votre message",
      bodyPlaceholder: "Écrivez à votre rythme. Vous pouvez vous arrêter quand vous le souhaitez.",
      counter: "{count} / {max}",
      reminder: "Ne partagez ni vrai nom, ni numéro de téléphone, ni adresse exacte. Les messages qui en contiennent ne peuvent pas être envoyés.",
      submit: "Partager",
      submitting: "Envoi…",
      cancel: "Annuler",
      published: "Merci d'avoir partagé. Votre histoire est maintenant visible.",
      pending: "Merci d'avoir partagé. Votre histoire apparaîtra après relecture.",
      errors: {
        tooShort: "Écrivez au moins {min} caractères.",
        contact: "Retirez les numéros de téléphone et les adresses e-mail : cet espace est anonyme.",
        rateLimited: "Vous avez beaucoup partagé en peu de temps. Réessayez un peu plus tard.",
        unavailable: "L'espace est momentanément indisponible. Votre texte est conservé ici, réessayez dans un instant.",
        invalid: "Une partie de votre texte n'a pas pu être acceptée. Vérifiez-la et réessayez.",
      },
    },
    thread: {
      back: "Retour aux histoires",
      commentsTitle: "Messages de soutien",
      empty: "Pas encore de message. Soyez la première à laisser un mot doux.",
      placeholder: "Écrire un message de soutien…",
      aliasPlaceholder: "Pseudo (facultatif)",
      send: "Envoyer",
      sending: "Envoi…",
      reply: "Répondre",
      replyingTo: "Réponse à {alias}",
      cancelReply: "Annuler la réponse",
      sent: "Votre message a été envoyé. Merci.",
      notFound: "Cette histoire n'est plus disponible.",
      backToFeed: "Voir toutes les histoires",
    },
    flagDialog: {
      title: "Signaler ce contenu",
      body: "Merci de nous aider à garder cet espace bienveillant. Après plusieurs signalements, le contenu est masqué en attendant une relecture.",
      reason: "Qu'est-ce qui ne va pas ? (facultatif)",
      confirm: "Signaler",
      cancel: "Annuler",
      done: "Merci. Ce contenu sera relu.",
      already: "Vous avez déjà signalé ce contenu.",
    },
    states: {
      loading: "Chargement…",
      empty: "Rien ici pour l'instant. Votre histoire pourrait être la première.",
      error: "Impossible de charger les histoires. Veuillez réessayer.",
      retry: "Réessayer",
      loadMore: "Voir plus",
      rateLimited: "Trop de demandes. Réessayez dans un instant.",
    },
    homeCta: {
      badge: "Espace communauté",
      title: "Lire, partager, se soutenir",
      lead: "Des histoires, des conseils et des mots doux d'autres femmes, partagés anonymement. Pas besoin de compte, et vous décidez de ce que vous partagez.",
      read: "Lire les histoires",
      share: "Partager mon histoire",
    },
  },
  footer: {
    disclaimer:
      "Informations de sensibilisation, et non un conseil juridique ni un service d'urgence.",
    lastUpdate: "Dernière mise à jour du design :",
    privacy: "Confidentialité",
    sources: "Sources",
    cta: {
      badge: "Espace sûr",
      titleLines: ["Faites dès aujourd'hui votre premier pas vers la sécurité"],
      titleHighlight: "sécurité",
      lead: "Des connaissances plus claires, des options plus proches, et une décision qui vous appartient.",
      imageAlt:
        "Des femmes discutant calmement dans le patio d'un riad marocain",
      button: "Demandez à Amane",
    },
    about:
      "Amane est un guide de sensibilisation qui aide les femmes au Maroc à comprendre la violence, à connaître leurs droits et à accéder aux structures d'écoute et d'accompagnement, en toute confidentialité et sans jugement.",
    navLabel: "Liens du pied de page",
    legalLabel: "Confidentialité et sources",
  },
  whatsapp: {
    title: "Amane sur WhatsApp",
    body: "Scannez le code avec l'appareil photo de votre téléphone pour discuter avec Amane sur WhatsApp.",
    button: "Ouvrir WhatsApp",
    qrAlt: "Code QR de la discussion WhatsApp d'Amane",
    privacy:
      "Sur WhatsApp, Amane voit votre numéro de téléphone. Pour une discussion entièrement anonyme, utilisez le chat de ce site.",
  },
  home: {
    titleLines: ["Connaissez vos droits,", "vivez en sécurité."],
    titleHighlight: "en sécurité",
    heroBadge: "Nouveau : la carte anonyme du harcèlement",
    lead: "Un espace sûr pour s'informer et trouver du soutien. Comprenez la violence et vos droits au Maroc, et découvrez grâce à une carte anonyme que le harcèlement n'est pas une expérience isolée.",
    askCta: "Demandez à Amane",
    exploreCta: "En savoir plus",
    mapCta: "Explorer la carte du harcèlement",
    reportCta: "Faire un signalement anonyme",
    reassurance:
      "Sans jugement, à votre rythme. Ni noms, ni adresses, ni positions exactes.",
    map: {
      eyebrow: "Carte anonyme • Données de démonstration",
      titleLines: ["Que se passe-t-il", "à travers le Maroc ?"],
      titleHighlight: "Maroc",
      body: "Le harcèlement dans la rue, les transports, au travail ou pendant les études n'est pas une expérience isolée. Amane regroupe des témoignages anonymes par zones approximatives (environ 150 m) pour montrer la situation d'ensemble, sans révéler aucune identité.",
      summaryLabel: "Résumé de la carte",
      regions: "Villes représentées",
      bands: "Tranches approximatives au lieu de chiffres",
      categories: "Types de harcèlement",
      minimum: "Nombre minimum de signalements pour afficher une zone",
      explore: "Explorer la carte",
      report: "Faire un signalement anonyme",
      privacyNote:
        "Ni noms, ni adresses, ni positions exactes : chaque témoignage est arrondi à une zone d'environ 150 m. La carte ne désigne pas de lieux « dangereux ».",
      linksTitle: "Comprendre et agir",
    },
    heroImageAlt:
      "Des femmes qui discutent et sourient autour d'une table à thé dans le patio d'un riad marocain",
    statsNote:
      "Ces chiffres décrivent le contenu du guide ; ce ne sont pas des statistiques sur la prévalence de la violence.",
    statsLabel: "Le contenu du guide en chiffres",
    showcase: {
      titleLines: [
        "Comprenez. Protégez-vous.",
        "Choisissez votre prochaine étape.",
      ],
      body: "Il peut être difficile de mettre un nom sur ce que l'on vit. Nous commençons par une information simple, et nous expliquons les droits et les options sans vous imposer de décision.",
      emphasis: "Le savoir vous appartient, et la décision aussi.",
      link: "Découvrir le parcours de soutien",
      stepNumber: "01",
      stepLabel: "Une étape à la fois",
      imageAlt1: "Trois femmes qui lisent et discutent dans un café",
      imageAlt2: "Deux femmes qui parlent calmement dans un patio traditionnel",
    },
    start: {
      title: "Commencez par ce dont vous avez besoin aujourd'hui.",
      lead: "Quatre points d'entrée clairs, et une seule étape à la fois.",
    },
    chatCta: {
      title: "Une question ? Amane est là.",
      body: "Des réponses simplifiées, avec leurs sources, sans partager d'informations qui révèlent votre identité.",
      button: "Commencer la conversation",
    },
  },
  violence: {
    eyebrow: "Comprendre ce qui se passe",
    titleLines: [
      "La violence a plusieurs formes.",
      "Chaque question a son espace.",
    ],
    titleHighlight: "espace",
    lead: "Toute souffrance ne laisse pas de trace visible. Ces guides vous aident à reconnaître les comportements nuisibles, sans reproche ni jugement.",
    searchLabel: "Rechercher dans les guides",
    searchPlaceholder:
      "Rechercher dans les guides : menaces, contrôle, messages…",
    filterAll: "Tout",
    filtersLabel: "Filtrer par forme",
    resultsSuffix: "guides simplifiés",
    resultsHint: "Choisissez le sujet le plus proche de votre expérience.",
    emptyTitle: "Aucun résultat correspondant",
    emptyBody: "Essayez un autre mot ou choisissez « Tout ».",
    cta: {
      title: "Vous n'avez pas besoin de tout nommer maintenant.",
      body: "Si vous ressentez de la peur ou un malaise, vous pouvez parler à une structure d'écoute de confiance. La décision vous appartient.",
      button: "Découvrir le parcours de soutien",
      deviceTitle: "Votre appareil est-il sûr ?",
      deviceBody:
        "Si vous craignez d'être surveillée, utilisez un appareil de confiance pour demander de l'aide. La sortie rapide n'efface pas l'historique de navigation.",
    },
  },
  guide: {
    badge: "Guide simplifié",
    readingTime: "min de lecture",
    whatIs: "Qu'est-ce que",
    questionMark: " ?",
    signsTitle: "Des signes qui méritent attention",
    exampleTitle: "Un exemple de la vie quotidienne au Maroc",
    whatToDoTitle: "Que puis-je faire ?",
    reminderTitle: "À retenir",
    tocTitle: "Dans ce guide",
    toc: {
      definition: "Définition",
      signs: "Signes d'alerte",
      example: "Exemple illustratif",
      next: "Votre prochaine étape",
    },
    cta: "Explorer le parcours de soutien",
    reviewNote:
      "Une relecture par des spécialistes est nécessaire avant la publication du contenu.",
    designUpdate: "Mise à jour du design :",
    notFound: "Ce guide est introuvable.",
  },
  rights: {
    eyebrow: "Mes droits au Maroc",
    titleLines: ["Vos droits,", "dans des mots plus proches de vous."],
    titleHighlight: "Vos droits",
    lead: "Des explications simplifiées de la loi 103.13 relative à la lutte contre les violences faites aux femmes, toujours en renvoyant au texte officiel.",
    disclaimerTitle:
      "Informations de sensibilisation, et non un conseil juridique.",
    disclaimerBody:
      "Chaque situation a ses particularités. Cette page ne promet aucune issue judiciaire et ne remplace pas la consultation d'une avocate ou d'un avocat. Ce contenu est une maquette qui nécessite une relecture juridique avant publication.",
    referenceTitle:
      "Source de référence : portail Adala — Ministère de la Justice",
    referenceBody:
      "Dahir n° 1.18.19 du 22 février 2018 portant promulgation de la loi 103.13. Bulletin officiel n° 6655 du 12 mars 2018.",
    stepsTitle: "Étapes pratiques",
    allRights: "Tous les sujets",
    notFound: "Ce sujet est introuvable.",
  },
  pathway: {
    eyebrow: "Parcours de soutien",
    titleLines: ["Votre prochaine étape,", "à votre rythme."],
    titleHighlight: "prochaine étape",
    lead: "Le parcours officiel de prise en charge en six étapes. Ceci est un guide des options, et non un ordre obligatoire ni une recette unique pour toutes.",
    safetyTitle: "Votre sécurité passe avant toute démarche.",
    safetyBody:
      "Si le danger est immédiat, rendez-vous dans un lieu sûr et demandez une aide urgente aux autorités compétentes. Ne retardez pas votre demande d'aide pour rassembler des documents.",
    beforeTitle: "Avant de prendre contact",
    beforeBody:
      "Le moment et l'appareil sont-ils sûrs ? Choisissez le moyen de contact qui vous convient, et renseignez-vous sur la confidentialité avant de donner des détails.",
    bringTitle: "Emportez avec vous, si possible",
    bringItems: [
      "Une pièce d'identité disponible",
      "Des documents ou messages conservés en lieu sûr",
      "Les questions que vous souhaitez poser",
      "Une personne de confiance, si vous le souhaitez",
    ],
    bringNote:
      "Ce sont des exemples, et non des conditions générales pour obtenir de l'aide.",
    findService: "Trouver un service",
    stepsLabel: "Étapes du parcours de soutien",
    closingTitle:
      "Vous pouvez demander des précisions, faire une pause ou recommencer.",
    closingBody:
      "Amane vous aide à comprendre les options. L'écoute et le soutien ne signifient pas que l'on décide à votre place.",
  },
  services: {
    eyebrow: "Annuaire des services",
    titleLines: ["Le soutien est plus proche", "que vous ne le pensez."],
    titleHighlight: "soutien",
    lead: "Trouvez une structure d'écoute ou d'accompagnement adaptée à vos besoins. Vérifiez les horaires et les services avant de vous déplacer.",
    filters: {
      label: "Filtrer les services",
      region: "Région",
      city: "Ville",
      type: "Type de service",
      allRegions: "Toutes les régions",
      all: "Tout",
    },
    resultsSuffix: "structures de référence",
    national: "National",
    viewCards: "Afficher les fiches",
    viewMap: "Afficher la carte",
    viewLabel: "Mode d'affichage",
    mapTitle: "Carte des villes — à titre indicatif",
    mapNote:
      "Les provinces de la région Béni Mellal-Khénifra, à titre indicatif ; ce n'est pas une carte des adresses des services ni un outil de localisation.",
    call: "Appeler",
    sourcePrefix: "Source :",
    sourceTypes: {
      official_source: "Vérifié par la source",
      institutional: "Source institutionnelle",
      in_law: "Structure prévue par la loi",
    },
    emptyTitle: "Aucune structure correspondante",
    emptyBody: "Essayez une autre région ou ville, ou choisissez « Tout ».",
    reset: "Réinitialiser les filtres",
    verificationTitle: "Que signifie le badge de vérification ?",
    verificationBody:
      "Données publiées par une source officielle ou institutionnelle, sans garantie de disponibilité du service. Aucune vérification par téléphone n'a été effectuée. Renseignez-vous directement auprès de la structure sur la confidentialité, les horaires et le coût de l'appel.",
    verificationSources: "Sources de l'annuaire :",
  },
  chat: {
    eyebrow: "Demandez à Amane • Assistance par intelligence artificielle",
    titleLines: ["Un espace pour votre question,", "un pas vers la clarté."],
    titleHighlight: "clarté",
    lead: "Vous pouvez commencer par une question simple. Amane vous aide à comprendre les informations, sans décider à votre place.",
    windowTitle: "Amane",
    newConversation: "Nouvelle conversation",
    you: "Vous",
    assistant: "Amane",
    emptyTitle: "Bienvenue, je suis Amane.",
    emptyBody:
      "Écrivez votre question en arabe, en darija, en français ou en anglais. Chaque conversation repart de zéro et n'est pas enregistrée sur cet appareil. Je peux vous aider à :",
    startersLabel: "Vous pouvez commencer par",
    starters: [
      "Quels sont les signes de la violence psychologique ?",
      "Comment me préparer à contacter un centre d'écoute ?",
      "Que faire si je subis du harcèlement dans la rue ?",
      "Comment déposer une plainte ?",
    ],
    inputLabel: "Votre question",
    placeholder: "Écrivez votre question, sans informations personnelles…",
    send: "Envoyer",
    inputHint: "Entrée pour envoyer, Maj + Entrée pour aller à la ligne.",
    counter: "{count} / {max} caractères",
    typing: "Amane écrit…",
    retry: "Réessayer",
    cooldown: "Vous pourrez renvoyer un message dans {seconds} s.",
    errors: {
      network: "Impossible de joindre Amane. Vérifiez votre connexion internet puis réessayez.",
      invalid: "Le message est vide ou trop long. Votre question doit faire moins de {max} caractères.",
      rateLimited: "Vous avez envoyé beaucoup de messages en peu de temps. Patientez un instant puis réessayez.",
      unavailable:
        "Amane est momentanément indisponible. Réessayez dans un instant. En attendant, vous pouvez trouver une structure de soutien ou appeler une ligne d'écoute.",
      generic: "Une erreur inattendue s'est produite. Veuillez réessayer.",
    },
    voice: {
      start: "Enregistrer un message vocal",
      stop: "Arrêter l'enregistrement",
      cancel: "Annuler",
      requesting: "Autorisez le micro pour commencer l'enregistrement…",
      recording: "Enregistrement {time}",
      remaining: "Encore {seconds} s",
      transcribing: "Transcription de votre voix…",
      ready: "Votre message est dans la zone de saisie. Relisez-le, puis envoyez-le.",
      privacy: "Votre voix sert uniquement à écrire votre message et n'est pas conservée.",
      errors: {
        permissionDenied:
          "L'accès au micro est bloqué. Autorisez-le via l'icône de cadenas près de la barre d'adresse (ou dans les réglages du navigateur), puis réessayez.",
        noMicrophone: "Aucun micro n'a été détecté. Branchez-en un, ou écrivez votre question.",
        unsupported: "Ce navigateur ne permet pas les messages vocaux. Veuillez écrire votre question.",
        tooShort: "L'enregistrement est trop court. Parlez une fois le minuteur lancé, un peu plus longtemps.",
        tooLarge: "L'enregistrement est trop long. Limitez-le à {max} secondes.",
        failed: "Impossible de transcrire l'enregistrement. Réessayez dans un endroit plus calme, ou écrivez votre question.",
        rateLimited: "Vous avez envoyé beaucoup de messages vocaux en peu de temps. Patientez un instant, ou écrivez votre question.",
        unavailable: "Les messages vocaux sont momentanément indisponibles. Vous pouvez écrire votre question.",
        network: "Les messages vocaux nécessitent une connexion internet. Vérifiez votre connexion puis réessayez.",
      },
    },
    disclaimer:
      "Amane peut se tromper. Vérifiez les sources et demandez l'avis de spécialistes si nécessaire. Ce n'est ni un service d'urgence ni un conseil juridique.",
    languageNotice:
      "Les réponses d'Amane peuvent être moins précises dans cette langue. Pour les questions juridiques, écrivez de préférence en arabe, en darija ou en français.",
    location: {
      share: "Partager ma position pour trouver le centre le plus proche",
      locating: "Recherche de votre position…",
      stop: "Arrêter de partager ma position",
      shared:
        "Votre position approximative est envoyée avec vos messages pour qu'Amane propose le centre le plus proche. Elle n'est pas conservée.",
      privacy: "Facultatif. Votre position sert uniquement à trouver le centre le plus proche et n'est pas conservée.",
      errors: {
        denied:
          "L'accès à la position est bloqué. Vous pouvez l'autoriser dans les réglages du navigateur, ou simplement dire à Amane dans quelle ville ou commune vous êtes.",
        unavailable:
          "Votre position n'a pas pu être trouvée. Vous pouvez simplement dire à Amane dans quelle ville ou commune vous êtes.",
      },
    },
    emergencyTitle: "En danger immédiat ?",
    emergencyBody:
      "Mettez-vous en lieu sûr et demandez une aide urgente aux autorités compétentes. Amane ne peut pas vous envoyer de secours.",
    privacyTitle: "Votre vie privée d'abord",
    privacyBody:
      "Utilisez un appareil aussi sûr que possible. Ne partagez pas votre vrai nom, votre adresse ni des photos sensibles. La sortie rapide n'efface pas l'historique de navigation.",
    helpItems: [
      "Comprendre un comportement qui vous inquiète",
      "Simplifier une information juridique",
      "Connaître les étapes du soutien",
      "Trouver une structure à contacter",
    ],
    supportTitle: "Structures et ressources de soutien",
    servicesLink: "Annuaire des services",
    mapLink: "Carte anonyme du harcèlement",
    conversationLabel: "Conversation",
  },
  harassmentMap: {
    eyebrow: "Carte anonyme",
    titleLines: [
      "Le harcèlement n'est pas une expérience isolée.",
      "Vous n'êtes pas seule.",
    ],
    titleHighlight: "Vous n'êtes pas seule.",
    lead: "Une carte qui rassemble des témoignages anonymes de harcèlement dans les rues et les quartiers, arrondis à des zones d'environ 150 m, sans noms, adresses ni positions exactes. Son but est de montrer que le harcèlement est une réalité partagée, et non de désigner des lieux « dangereux ».",
    demoNotice:
      "Données de démonstration uniquement — elles ne représentent ni de vrais signalements ni l'ampleur du harcèlement au Maroc.",
    privacyTitle: "Comment protégeons-nous la vie privée ?",
    privacyPoints: [
      "Chaque lieu est arrondi sur votre appareil à une zone d'environ 150 m, et la position exacte est supprimée immédiatement.",
      "Les zones sont affichées uniquement par tranches approximatives, jamais avec des chiffres ou des positions exacts.",
      "Nous affichons des tranches approximatives (de 1 à 2, de 3 à 5, de 6 à 10, et 11 ou plus) au lieu de chiffres exacts.",
      "Ni noms, ni données personnelles, ni dates, ni texte libre, et aucune position n'est enregistrée dans le lien ou le navigateur.",
    ],
    limitationsTitle: "Ce que la carte ne vous dit pas",
    limitationsBody:
      "La carte ne reflète que les personnes qui ont choisi de témoigner. L'absence de signalements ne signifie pas qu'un lieu est sûr, et leur nombre élevé ne signifie pas qu'il est dangereux.",
    filters: {
      label: "Filtrer la carte",
      category: "Type de harcèlement",
      allCategories: "Tous les types",
      period: "Moment des faits",
      allPeriods: "Tous les moments",
    },
    view: { label: "Mode d'affichage", map: "Carte", list: "Liste" },
    mapTitle: "Villes représentées sur la carte du Maroc",
    live: {
      zoomNote:
        "Chaque cercle représente une zone approximative d'environ 150 m, et non un lieu précis. La recherche et le bouton « Ma position » déplacent seulement la carte ; rien n'est enregistré ni envoyé à Amane.",
      error: "Impossible de charger la carte interactive.",
      loading: "Chargement de la carte…",
      mapLabel: "Carte interactive des zones représentées",
      approximateNotice:
        "La carte affiche des zones approximatives, et non des lieux précis",
      emptyView: "Aucune zone affichée dans cette partie de la carte.",
      clusterSuffix: "zones proches — appuyez pour zoomer",
      addReport: {
        button: "Ajouter un signalement",
        hint: "Faites glisser l'épingle ou appuyez sur la carte pour choisir le lieu. Il sera arrondi à une zone d'environ 150 m.",
        confirm: "Continuer avec ce lieu",
        cancel: "Annuler",
        pinLabel:
          "Épingle du lieu approximatif ; faites-la glisser ou utilisez les flèches pour l'ajuster",
        outside: "Ce lieu se trouve hors du Maroc. Choisissez un autre lieu.",
      },
      search: {
        label: "Rechercher une ville ou un lieu au Maroc",
        placeholder: "Par exemple : Dakhla, Béni Mellal…",
        submit: "Rechercher",
        results: "Résultats de recherche",
        searching: "Recherche en cours…",
        empty: "Aucun lieu portant ce nom n'a été trouvé au Maroc.",
        error:
          "La recherche est impossible pour le moment. Veuillez réessayer.",
      },
      locate: {
        label: "Ma position",
        locating: "Localisation en cours…",
        here: "Vous êtes ici — cette position n'est ni enregistrée ni envoyée.",
        unsupported:
          "Votre navigateur ne prend pas en charge la géolocalisation.",
        denied:
          "Impossible de déterminer votre position. Vérifiez les autorisations du navigateur.",
      },
      fullscreen: {
        enter: "Afficher la carte en plein écran",
        exit: "Quitter le plein écran",
        exitShort: "Fermer",
        dialogLabel: "Carte du harcèlement en plein écran",
        title: "Carte du harcèlement",
        opened: "Carte ouverte en plein écran",
        closed: "Mode plein écran fermé",
        filters: "Filtres",
        showList: "Afficher la liste",
      },
    },
    resultsSuffix: "zones représentées",
    inViewSuffix: "dans cette partie de la carte",
    sharedReports: "signalements publiés",
    legend: {
      title: "Légende des tranches",
      bands: {
        "1-2": "1 à 2 signalements",
        "3-5": "3 à 5 signalements",
        "6-10": "6 à 10 signalements",
        "11+": "11 signalements ou plus",
      },
      hidden:
        "Les zones sont affichées par tranches approximatives, et les nouveaux témoignages apparaissent sur la carte dès leur publication.",
    },
    detail: {
      emptyTitle: "Choisissez une zone",
      emptyBody:
        "Choisissez un cercle sur la carte ou dans la liste pour voir la tranche de signalements, leurs types et leurs moments, sans aucun détail individuel.",
      unnamed: "Zone approximative",
      approximate: "Zone approximative d'environ 150 m",
      sharedReports: "Signalements publiés dans cette zone",
      byCategory: "Types les plus mentionnés",
      byPeriod: "Moments les plus mentionnés",
      close: "Fermer les détails",
      reportHere: "Ajouter un signalement ici",
      flag: "Signaler une erreur concernant cette zone",
      flagging: "Envoi en cours…",
      flagged: "Merci. Cette zone sera examinée.",
      alreadyFlagged: "Vous avez déjà signalé cette zone.",
      flagError: "L'envoi a échoué. Veuillez réessayer.",
      flagRateLimited: "Vous avez envoyé plusieurs signalements en peu de temps. Veuillez réessayer plus tard.",
      flagUnavailable: "Le service est momentanément indisponible. Veuillez réessayer dans un instant.",
    },
    listTitle: "Liste des zones",
    states: {
      loading: "Mise à jour de la carte…",
      emptyTitle: "Pas assez de données pour ce filtre",
      emptyBody:
        "Aucune zone ne correspond encore à ce filtre. Essayez un autre type ou un autre moment.",
      reset: "Réinitialiser les filtres",
      errorTitle: "Impossible de charger la carte",
      errorBody:
        "Une erreur s'est produite lors du chargement des données agrégées. Veuillez réessayer.",
      retry: "Réessayer",
      connectionTitle: "La carte est injoignable pour le moment",
      connectionBody: "Vérifiez votre connexion internet, ou le service est peut-être momentanément indisponible. Veuillez réessayer.",
      rateLimitedTitle: "Trop de demandes pour la carte",
      rateLimitedBody: "La carte a été mise à jour de nombreuses fois en peu de temps. Patientez un instant puis réessayez.",
      rateLimitedWait: "Vous pourrez réessayer dans {seconds} s.",
      viewNotice: "Cette partie de la carte n'a pas pu être mise à jour. Elle affiche les dernières zones chargées.",
      dismissNotice: "Fermer ce message",
    },
    reportCta: {
      title:
        "Vous avez subi du harcèlement ? Vous pouvez témoigner sans révéler votre identité.",
      body: "Quelques étapes courtes : uniquement un lieu approximatif, le type de harcèlement et le moment. Pas de nom, pas de numéro de téléphone, pas de texte libre.",
      button: "Faire un signalement anonyme",
    },
    nextTitle: "Des étapes qui peuvent vous aider",
  },
  mapView: {
    zoomIn: "Zoom avant",
    zoomOut: "Zoom arrière",
    resetBearing:
      "Faites glisser pour faire pivoter la carte, appuyez pour remettre le nord en haut",
    toggleAttribution: "Afficher les sources de la carte",
    marker: "Repère sur la carte",
    closePopup: "Fermer",
    tileError:
      "Impossible de charger les images de la carte. Vérifiez votre connexion, puis réessayez.",
    retry: "Réessayer",
  },
  mapReport: {
    eyebrow: "Témoignage anonyme",
    titleLines: [
      "Partagez ce qui s'est passé,",
      "sans révéler votre identité.",
    ],
    titleHighlight: "sans révéler votre identité.",
    lead: "Nous demandons seulement un lieu approximatif, le type de harcèlement et le moment, et vous pouvez vous arrêter à tout instant. Votre témoignage ajoute une voix à la situation d'ensemble.",
    demoNotice:
      "Version de démonstration : votre témoignage reste uniquement sur cette page et n'est envoyé à aucun serveur.",
    neverAskTitle: "Ce que nous ne vous demanderons jamais",
    neverAsk: [
      "Votre nom, numéro de téléphone ou compte",
      "Votre adresse ou position exacte (nous arrondissons le lieu à environ 150 m)",
      "Des photos ou un texte décrivant ce qui s'est passé",
      "Des informations sur l'auteur du harcèlement",
    ],
    formLabel: "Formulaire de témoignage anonyme",
    stepLabel: "Étape",
    of: "sur",
    steps: ["Lieu", "Type et moment", "Consentement"],
    position: {
      legend: "Où cela s'est-il passé, approximativement ?",
      hint: "Choisissez le lieu de la manière qui vous convient. Il sera automatiquement arrondi à une zone d'environ 150 m, et la position exacte sera supprimée immédiatement.",
      selected: "Zone sélectionnée",
      approximate: "Zone approximative (environ 150 m)",
      change: "Changer de lieu",
      listTitle: "Choisir dans une liste",
      city: "Ville",
      cityPlaceholder: "Choisissez la ville",
      area: "Zone",
      areaPlaceholder: "Choisissez la zone",
      mapTitle: "Ou indiquez-le sur la carte",
      mapConsent:
        "Les images de la carte sont chargées depuis OpenFreeMap, ce qui implique l'envoi de l'adresse IP de votre appareil à ce service.",
      openMap: "Ouvrir la carte",
      mapLabel: "Carte pour choisir le lieu approximatif",
      useMapPosition: "Utiliser ce lieu",
      locate: "Utiliser ma position actuelle",
      locating: "Localisation en cours…",
      locateHint:
        "Facultatif : l'autorisation n'est demandée que si vous appuyez ; la position est arrondie immédiatement et la position exacte n'est pas enregistrée.",
      locateError:
        "Impossible de déterminer votre position. Choisissez le lieu dans la liste.",
      outside: "Ce lieu se trouve hors du Maroc. Choisissez un autre lieu.",
    },
    category: {
      legend: "De quel type de harcèlement s'agit-il ?",
      hint: "Choisissez ce qui se rapproche le plus de ce qui s'est passé. Aucun détail n'est nécessaire.",
    },
    period: {
      legend: "À quel moment de la journée ?",
    },
    consent: {
      legend: "Avant l'envoi",
      summaryTitle: "Ce qui sera partagé",
      notSpecified: "Non précisé",
      points: [
        "Le lieu est arrondi à une zone d'environ 150 m, et la position exacte n'est pas enregistrée.",
        "Votre témoignage est ajouté automatiquement à la carte sous forme de zone approximative, affichée uniquement par tranche.",
        "Ceci n'est pas une plainte officielle, et aucune autorité n'est informée.",
      ],
      checkbox:
        "Je comprends que ce témoignage est anonyme et ne constitue pas une plainte officielle, et j'accepte qu'il soit ajouté à la carte agrégée.",
    },
    next: "Suivant",
    back: "Précédent",
    submit: "Envoyer anonymement",
    submitting: "Envoi en cours…",
    cancel: "Annuler et effacer les réponses",
    required: "Veuillez choisir une réponse pour continuer.",
    positionRequired: "Veuillez choisir un lieu approximatif pour continuer.",
    consentRequired: "Veuillez confirmer votre consentement pour continuer.",
    submitError:
      "L'envoi a échoué. Rien n'a été enregistré. Veuillez réessayer.",
    rateLimited:
      "Vous avez envoyé plusieurs témoignages en peu de temps. Celui-ci n'a pas été enregistré ; veuillez réessayer dans un moment.",
    invalid:
      "Ce témoignage n'a pas pu être accepté. Vérifiez le lieu (au Maroc), le type et le moment, puis réessayez.",
    unavailable:
      "Le service est momentanément indisponible. Rien n'a été enregistré. Veuillez réessayer dans un instant.",
    cancelled: "Vos réponses ont été effacées. Rien n'a été envoyé.",
    confirmation: {
      title: "Votre témoignage a bien été reçu.",
      body: "Il apparaîtra sur la carte, sous forme de zone approximative, dès sa publication.",
      facts: [
        "La position exacte a été supprimée ; seule la zone approximative a été conservée.",
        "Aucune autorité ni aucun organisme officiel n'a été contacté, et aucun appel d'urgence n'est déclenché.",
        "Le témoignage n'est lié à aucun compte, aucune conversation ni aucun fichier.",
        "Ceci n'est pas une plainte officielle. Pour connaître les démarches de signalement, consultez le parcours de soutien.",
      ],
      nextTitle: "Des étapes qui peuvent vous aider maintenant",
      again: "Faire un autre témoignage",
      backToMap: "Retour à la carte",
    },
  },
  mapCallout: {
    eyebrow: "Carte anonyme",
    title: "Vous n'êtes pas seule.",
    body: "Découvrez comment se répartissent les témoignages anonymes de harcèlement par zones approximatives dans les villes marocaines, ou partagez ce qui s'est passé sans révéler votre identité.",
    explore: "Explorer la carte",
    report: "Faire un signalement anonyme",
  },
  states: {
    loading: "Chargement…",
    errorTitle: "Une erreur inattendue s'est produite.",
    errorBody:
      "Nous n'avons pas pu afficher cette page pour le moment. Veuillez réessayer.",
    retry: "Réessayer",
    notFoundTitle: "Page introuvable.",
    notFoundBody: "Le lien a peut-être changé ou n'est plus disponible.",
    backHome: "Retour à l'accueil",
  },
  privacy: {
    eyebrow: "Confidentialité",
    titleLines: ["Votre vie privée", "fait partie de votre sécurité."],
    titleHighlight: "sécurité",
    lead: "Amane a été conçue pour collecter le moins d'informations possible.",
    points: [
      {
        title: "Ni compte ni suivi",
        body: "Vous n'avez pas besoin de créer de compte, et nous n'utilisons aucun outil d'analyse ni de publicité tiers. Nous enregistrons seulement la langue que vous choisissez dans un cookie sur votre appareil.",
      },
      {
        title: "Sortie rapide",
        body: "Le bouton « Sortie rapide » ou trois appuis sur Esc vous redirigent immédiatement vers un site neutre. Cela n'efface toutefois pas l'historique de navigation ; utilisez la navigation privée si possible.",
      },
      {
        title: "La conversation",
        body: "Ne partagez pas votre vrai nom, votre adresse ni des photos sensibles. La conversation actuelle est une démonstration et n'est envoyée à aucun serveur.",
      },
      {
        title: "Carte anonyme du harcèlement",
        body: "Le témoignage demande uniquement un lieu approximatif, le type de harcèlement et le moment, sans nom, téléphone ni texte libre. Le lieu est arrondi sur votre appareil à une zone d'environ 150 m et la position exacte est supprimée immédiatement ; les zones ne sont affichées que par tranches approximatives. La version actuelle est une démonstration et n'envoie rien. La carte interactive envoie votre adresse IP à OpenFreeMap (images de la carte) et à OpenStreetMap (recherche). La recherche et la géolocalisation sont facultatives et ne sont pas enregistrées.",
      },
    ],
  },
  sources: {
    eyebrow: "Sources",
    titleLines: ["D'où viennent", "les informations ?"],
    titleHighlight: "informations",
    lead: "Nous nous appuyons sur des textes officiels et des sources institutionnelles, et nous citons la source à côté de chaque information.",
  },
};
