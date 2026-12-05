import type {
  GuidanceLink,
  HarassmentCategory,
  HarassmentCity,
  HarassmentPeriod,
  ReportBand,
} from "@/types";
import type { Translatable } from "@/lib/i18n";

// Static, translated reference data of the harassment map (categories, times of day, cities and
// broad landmarks used to name cells, guidance links). There are no reports here: every cell shown
// comes from the backend's `GET /public/harassment/cells`.

export const reportBands: ReportBand[] = ["1-2", "3-5", "6-10", "11+"];

export const harassmentCategories: Translatable<HarassmentCategory>[] = [
  {
    id: "verbal",
    label: {
      ar: "تعليقات أو ألفاظ",
      ary: "تعليقات ولا كلام خايب",
      zgh: "ⵉⵡⴰⵍⵏ ⵏⵖ ⵜⵉⵏⵏⵉⵡⵉⵏ",
      en: "Comments or remarks",
      fr: "Remarques ou propos",
    },
    description: {
      ar: "تعليقات أو ألفاظ أو صفير غير مرغوب فيه في الفضاء العام.",
      ary: "تعليقات ولا كلام ولا تصفار ما بغيتيهش فالبلايص العامة.",
      zgh: "ⵉⵡⴰⵍⵏ, ⵜⵉⵏⵏⵉⵡⵉⵏ ⵏⵖ ⴰⵙⴼⴼⵔⵔⵓ (sifflements) ⵓⵔ ⵜⵔⵉⴷ ⴳ ⵉⴷⵖⴰⵔⵏ ⵉⵎⴰⵜⴰⵢⵏ.",
      en: "Unwanted comments, remarks or whistling in public spaces.",
      fr: "Commentaires, propos ou sifflements non désirés dans l'espace public.",
    },
  },
  {
    id: "following",
    label: {
      ar: "ملاحقة أو تتبّع",
      ary: "التبعان ولا الملاحقة",
      zgh: "ⴰⴹⴼⴼⵓⵕ ⵏⵖ ⴰⵙⵙⴰⴹⴼⵓⵕ",
      en: "Following or stalking",
      fr: "Suivi ou filature",
    },
    description: {
      ar: "تتبّع في الشارع أو وسائل النقل أو محاولة اعتراض الطريق.",
      ary: "شي حد كيتبعك فالزنقة ولا فالطوبيس والترانسبور، ولا كيحاول يقطع عليك الطريق.",
      zgh: "ⴰⴹⴼⴼⵓⵕ ⴳ ⵓⵖⴰⵔⴰⵙ ⵏⵖ ⴳ ⵓⵙⵎⵓⵜⵜⵉ ⴰⵎⴰⵜⴰⵢ (transport public), ⵏⵖ ⴰⵔⵎ ⵏ ⵓⴳⴷⴰⵍ ⵏ ⵓⴱⵔⵉⴷ.",
      en: "Being followed in the street or on public transport, or having your way blocked.",
      fr: "Être suivie dans la rue ou dans les transports, ou se voir barrer le passage.",
    },
  },
  {
    id: "unwanted-contact",
    label: {
      ar: "لمس غير مرغوب",
      ary: "اللمس اللي ما بغيتيهش",
      zgh: "ⴰⵏⵍⵎⴰⵙ ⵓⵔ ⵉⵜⵜⵓⵔⴰⵏ",
      en: "Unwanted touching",
      fr: "Contact non désiré",
    },
    description: {
      ar: "اقتراب أو لمس جسدي دون موافقة.",
      ary: "شي حد كيقرّب ليك بزاف ولا كيقيسك فجسمك بلا رضاك.",
      zgh: "ⴰⵎⵎⴰⵍⴰⵍ ⵏⵖ ⴰⵏⵍⵎⴰⵙ ⵏ ⵜⴼⵉⴽⵜ ⴱⵍⴰ ⴰⵎⵙⴰⵙⴰ.",
      en: "Physical closeness or touching without consent.",
      fr: "Rapprochement ou contact physique sans consentement.",
    },
  },
  {
    id: "work-study",
    label: {
      ar: "في العمل أو الدراسة",
      ary: "فالخدمة ولا فالقراية",
      zgh: "ⴳ ⵜⵡⵓⵔⵉ ⵏⵖ ⴳ ⵓⵖⵔⵉ",
      en: "At work or school",
      fr: "Au travail ou aux études",
    },
    description: {
      ar: "تحرش في مكان العمل أو الدراسة أو التدريب.",
      ary: "التحرش فبلاصة الخدمة ولا القراية ولا التكوين.",
      zgh: "ⴰⵙⵙⵓⵇⵙ (harcèlement) ⴳ ⵓⴷⵖⴰⵔ ⵏ ⵜⵡⵓⵔⵉ, ⵏ ⵓⵖⵔⵉ ⵏⵖ ⵏ ⵓⵙⵎⵓⵜⵜⵉ (formation).",
      en: "Harassment at work, in education or in training.",
      fr: "Harcèlement sur le lieu de travail, d'études ou de formation.",
    },
  },
];

export const harassmentPeriods: Translatable<HarassmentPeriod>[] = [
  {
    id: "morning",
    label: {
      ar: "صباحاً",
      ary: "فالصباح",
      zgh: "ⵜⵉⴼⴰⵡⵜ",
      en: "Morning",
      fr: "Matin",
    },
  },
  {
    id: "afternoon",
    label: {
      ar: "بعد الظهر",
      ary: "فالعشية",
      zgh: "ⴷⴼⴼⵉⵔ ⵓⵣⴰⵍ",
      en: "Afternoon",
      fr: "Après-midi",
    },
  },
  {
    id: "evening",
    label: {
      ar: "مساءً",
      ary: "مع المغرب",
      zgh: "ⵜⴰⴷⴳⴳⵡⴰⵜ",
      en: "Evening",
      fr: "Soir",
    },
  },
  {
    id: "night",
    label: {
      ar: "ليلاً",
      ary: "فالليل",
      zgh: "ⵉⴹ",
      en: "Night",
      fr: "Nuit",
    },
  },
];

/** Cities and broad public areas. */
export const harassmentCities: Translatable<HarassmentCity>[] = [
  {
    id: "casablanca",
    name: {
      ar: "الدار البيضاء",
      ary: "الدار البيضاء",
      zgh: "ⴰⵏⴼⴰ",
      en: "Casablanca",
      fr: "Casablanca",
    },
    lat: 33.5731,
    lng: -7.5898,
    areas: [
      {
        id: "casablanca-centre",
        label: {
          ar: "وسط المدينة",
          ary: "وسط المدينة (السونطر)",
          zgh: "ⴰⵏⴰⵎⵎⴰⵙ ⵏ ⵜⵎⴷⵉⵏⵜ",
          en: "City centre",
          fr: "Centre-ville",
        },
        lat: 33.5928,
        lng: -7.6192,
      },
      {
        id: "casablanca-station",
        label: {
          ar: "محيط محطة القطار الدار البيضاء المسافرين",
          ary: "حدا لاڭار ديال الدار البيضاء المسافرين",
          zgh: "ⵜⵉⵙⴳⴰ ⵏ ⵜⴰⵏⵙⴰ ⵏ ⵓⵎⴰⵙⵙⴰⵢ Casa-Voyageurs",
          en: "Around Casa-Voyageurs train station",
          fr: "Abords de la gare Casa-Voyageurs",
        },
        lat: 33.5893,
        lng: -7.5906,
      },
      {
        id: "casablanca-maarif",
        label: {
          ar: "حي المعاريف",
          ary: "حومة المعاريف",
          zgh: "ⵜⴰⵎⵏⴰⴹⵜ ⵏ ⵎⴰⵄⴰⵔⵉⴼ",
          en: "Maârif district",
          fr: "Quartier Maârif",
        },
        lat: 33.5793,
        lng: -7.6366,
      },
      {
        id: "casablanca-corniche",
        label: {
          ar: "الكورنيش",
          ary: "الكورنيش",
          zgh: "ⵍⴽⵓⵔⵏⵉⵛ",
          en: "Corniche",
          fr: "Corniche",
        },
        lat: 33.5947,
        lng: -7.6766,
      },
      {
        id: "casablanca-market",
        label: {
          ar: "محيط سوق درب السلطان",
          ary: "حدا سوق درب السلطان",
          zgh: "ⵜⵉⵙⴳⴰ ⵏ ⵓⵙⵓⵇ ⵏ ⴷⵔⴱ ⵙⵙⵓⵍⵟⴰⵏ",
          en: "Around Derb Sultan market",
          fr: "Abords du marché de Derb Sultan",
        },
        lat: 33.5763,
        lng: -7.6035,
      },
    ],
  },
  {
    id: "rabat",
    name: {
      ar: "الرباط",
      ary: "الرباط",
      zgh: "ⵕⵕⴱⴰⵟ",
      en: "Rabat",
      fr: "Rabat",
    },
    lat: 34.0209,
    lng: -6.8416,
    areas: [
      {
        id: "rabat-centre",
        label: {
          ar: "شارع محمد الخامس",
          ary: "شارع محمد الخامس",
          zgh: "ⴰⵖⴰⵔⴰⵙ ⵏ ⵎⵓⵃⵎⵎⴷ ⵡⵉⵙ ⵙⵎⵎⵓⵙ",
          en: "Mohammed V Avenue",
          fr: "Avenue Mohammed V",
        },
        lat: 34.0185,
        lng: -6.835,
      },
      {
        id: "rabat-agdal",
        label: {
          ar: "محيط محطة أكدال",
          ary: "حدا لاڭار ديال أكدال",
          zgh: "ⵜⵉⵙⴳⴰ ⵏ ⵜⴰⵏⵙⴰ ⵏ ⵓⵎⴰⵙⵙⴰⵢ ⵏ ⴰⴳⴷⴰⵍ",
          en: "Around Agdal station",
          fr: "Abords de la gare de l'Agdal",
        },
        lat: 34.0003,
        lng: -6.8566,
      },
      {
        id: "rabat-medina",
        label: {
          ar: "المدينة القديمة",
          ary: "المدينة القديمة",
          zgh: "ⵜⴰⵎⴷⵉⵏⵜ ⵜⴰⵇⴱⵓⵔⵜ",
          en: "Old medina",
          fr: "Ancienne médina",
        },
        lat: 34.0249,
        lng: -6.8333,
      },
      {
        id: "rabat-university",
        label: {
          ar: "محيط الحي الجامعي",
          ary: "حدا الحي الجامعي",
          zgh: "ⵜⵉⵙⴳⴰ ⵏ ⵓⵖⵔⵎ ⴰⵙⴷⴰⵡⴰⵏ",
          en: "Around the university campus",
          fr: "Abords de la cité universitaire",
        },
        lat: 33.9925,
        lng: -6.8625,
      },
    ],
  },
  {
    id: "marrakech",
    name: {
      ar: "مراكش",
      ary: "مراكش",
      zgh: "ⵎⵕⵕⴰⴽⵛ",
      en: "Marrakesh",
      fr: "Marrakech",
    },
    lat: 31.6295,
    lng: -7.9811,
    areas: [
      {
        id: "marrakech-square",
        label: {
          ar: "محيط ساحة جامع الفنا",
          ary: "حدا ساحة جامع الفنا",
          zgh: "ⵜⵉⵙⴳⴰ ⵏ ⵓⵙⴰⵢⵙ ⵏ ⵊⴰⵎⵄ ⵍⴼⵏⴰ",
          en: "Around Jemaa el-Fnaa square",
          fr: "Abords de la place Jemaa el-Fna",
        },
        lat: 31.6258,
        lng: -7.9891,
      },
      {
        id: "marrakech-gueliz",
        label: {
          ar: "حي جيليز",
          ary: "حومة جيليز",
          zgh: "ⵜⴰⵎⵏⴰⴹⵜ ⵏ ⴳⵉⵍⵉⵣ",
          en: "Gueliz district",
          fr: "Quartier Guéliz",
        },
        lat: 31.6367,
        lng: -8.0094,
      },
      {
        id: "marrakech-station",
        label: {
          ar: "محيط محطة القطار",
          ary: "حدا لاڭار",
          zgh: "ⵜⵉⵙⴳⴰ ⵏ ⵜⴰⵏⵙⴰ ⵏ ⵓⵎⴰⵙⵙⴰⵢ",
          en: "Around the train station",
          fr: "Abords de la gare",
        },
        lat: 31.6302,
        lng: -8.0167,
      },
    ],
  },
  {
    id: "fes",
    name: { ar: "فاس", ary: "فاس", zgh: "ⴼⴰⵙ", en: "Fez", fr: "Fès" },
    lat: 34.0331,
    lng: -5.0003,
    areas: [
      {
        id: "fes-centre",
        label: {
          ar: "وسط المدينة الجديدة",
          ary: "وسط المدينة الجديدة (لاڤيل نوڤيل)",
          zgh: "ⴰⵏⴰⵎⵎⴰⵙ ⵏ ⵜⵎⴷⵉⵏⵜ ⵜⴰⵎⴰⵢⵏⵓⵜ",
          en: "Ville Nouvelle centre",
          fr: "Centre de la Ville Nouvelle",
        },
        lat: 34.0372,
        lng: -4.9998,
      },
      {
        id: "fes-station",
        label: {
          ar: "محيط محطة القطار",
          ary: "حدا لاڭار",
          zgh: "ⵜⵉⵙⴳⴰ ⵏ ⵜⴰⵏⵙⴰ ⵏ ⵓⵎⴰⵙⵙⴰⵢ",
          en: "Around the train station",
          fr: "Abords de la gare",
        },
        lat: 34.0466,
        lng: -4.9927,
      },
      {
        id: "fes-medina",
        label: {
          ar: "محيط باب بوجلود",
          ary: "حدا باب بوجلود",
          zgh: "ⵜⵉⵙⴳⴰ ⵏ ⴱⴰⴱ ⴱⵓⵊⵍⵓⴷ",
          en: "Around Bab Boujloud",
          fr: "Abords de Bab Boujloud",
        },
        lat: 34.0617,
        lng: -4.984,
      },
    ],
  },
  {
    id: "tangier",
    name: {
      ar: "طنجة",
      ary: "طنجة",
      zgh: "ⵜⴰⵏⵊⴰ",
      en: "Tangier",
      fr: "Tanger",
    },
    lat: 35.7595,
    lng: -5.834,
    areas: [
      {
        id: "tangier-socco",
        label: {
          ar: "محيط السوق البراني",
          ary: "حدا السوق البراني",
          zgh: "ⵜⵉⵙⴳⴰ ⵏ ⵓⵙⵓⵇ ⴰⵎⵇⵔⴰⵏ (Grand Socco)",
          en: "Around the Grand Socco",
          fr: "Abords du Grand Socco",
        },
        lat: 35.7849,
        lng: -5.8128,
      },
      {
        id: "tangier-boulevard",
        label: {
          ar: "شارع باستور",
          ary: "شارع باستور",
          zgh: "ⴰⵖⴰⵔⴰⵙ ⵏ ⴱⴰⵙⵜⵓⵔ",
          en: "Boulevard Pasteur",
          fr: "Boulevard Pasteur",
        },
        lat: 35.7772,
        lng: -5.8104,
      },
      {
        id: "tangier-station",
        label: {
          ar: "محيط محطة طنجة المدينة",
          ary: "حدا لاڭار ديال طنجة المدينة",
          zgh: "ⵜⵉⵙⴳⴰ ⵏ ⵜⴰⵏⵙⴰ ⵏ ⵓⵎⴰⵙⵙⴰⵢ Tanger Ville",
          en: "Around Tanger Ville station",
          fr: "Abords de la gare de Tanger Ville",
        },
        lat: 35.7724,
        lng: -5.7865,
      },
    ],
  },
  {
    id: "agadir",
    name: {
      ar: "أكادير",
      ary: "أكادير",
      zgh: "ⴰⴳⴰⴷⵉⵔ",
      en: "Agadir",
      fr: "Agadir",
    },
    lat: 30.4278,
    lng: -9.5981,
    areas: [
      {
        id: "agadir-corniche",
        label: {
          ar: "الكورنيش",
          ary: "الكورنيش",
          zgh: "ⵍⴽⵓⵔⵏⵉⵛ",
          en: "Corniche",
          fr: "Corniche",
        },
        lat: 30.4176,
        lng: -9.6081,
      },
      {
        id: "agadir-souk",
        label: {
          ar: "محيط سوق الأحد",
          ary: "حدا سوق الحد",
          zgh: "ⵜⵉⵙⴳⴰ ⵏ ⵙⵙⵓⵇ ⵍⵃⴰⴷ",
          en: "Around Souk El Had",
          fr: "Abords de Souk El Had",
        },
        lat: 30.4097,
        lng: -9.5784,
      },
      {
        id: "agadir-centre",
        label: {
          ar: "وسط المدينة",
          ary: "وسط المدينة (السونطر)",
          zgh: "ⴰⵏⴰⵎⵎⴰⵙ ⵏ ⵜⵎⴷⵉⵏⵜ",
          en: "City centre",
          fr: "Centre-ville",
        },
        lat: 30.422,
        lng: -9.5937,
      },
    ],
  },
  {
    id: "beni-mellal",
    name: {
      ar: "بني ملال",
      ary: "بني ملال",
      zgh: "ⴱⵏⵉ ⵎⵍⵍⴰⵍ",
      en: "Beni Mellal",
      fr: "Béni Mellal",
    },
    lat: 32.3373,
    lng: -6.3498,
    areas: [
      {
        id: "beni-mellal-centre",
        label: {
          ar: "وسط المدينة",
          ary: "وسط المدينة (السونطر)",
          zgh: "ⴰⵏⴰⵎⵎⴰⵙ ⵏ ⵜⵎⴷⵉⵏⵜ",
          en: "City centre",
          fr: "Centre-ville",
        },
        lat: 32.3394,
        lng: -6.3608,
      },
      {
        id: "beni-mellal-bus",
        label: {
          ar: "محيط محطة الحافلات",
          ary: "حدا محطة الكيران",
          zgh: "ⵜⵉⵙⴳⴰ ⵏ ⵜⴰⵏⵙⴰ ⵏ ⵉⴽⴰⵕⵏ (gare routière)",
          en: "Around the bus station",
          fr: "Abords de la gare routière",
        },
        lat: 32.33,
        lng: -6.355,
      },
    ],
  },
  {
    id: "meknes",
    name: {
      ar: "مكناس",
      ary: "مكناس",
      zgh: "ⴰⵎⴽⵏⴰⵙ",
      en: "Meknes",
      fr: "Meknès",
    },
    lat: 33.8935,
    lng: -5.5473,
    areas: [
      {
        id: "meknes-centre",
        label: {
          ar: "حمرية - وسط المدينة",
          ary: "حمرية - وسط المدينة (السونطر)",
          zgh: "ⵃⴰⵎⵔⵉⵢⴰ - ⴰⵏⴰⵎⵎⴰⵙ ⵏ ⵜⵎⴷⵉⵏⵜ",
          en: "Hamria - City centre",
          fr: "Hamria - Centre-ville",
        },
        lat: 33.895,
        lng: -5.536,
      },
      {
        id: "meknes-square",
        label: {
          ar: "محيط ساحة الهديم",
          ary: "حدا ساحة الهديم",
          zgh: "ⵜⵉⵙⴳⴰ ⵏ ⵓⵙⴰⵢⵙ ⵏ ⵍⵀⴷⵉⵎ",
          en: "Around El Hedim square",
          fr: "Abords de la place El Hedim",
        },
        lat: 33.8935,
        lng: -5.566,
      },
    ],
  },
  {
    id: "oujda",
    name: { ar: "وجدة", ary: "وجدة", zgh: "ⵡⵊⴷⴰ", en: "Oujda", fr: "Oujda" },
    lat: 34.6814,
    lng: -1.9086,
    areas: [
      {
        id: "oujda-centre",
        label: {
          ar: "وسط المدينة",
          ary: "وسط المدينة (السونطر)",
          zgh: "ⴰⵏⴰⵎⵎⴰⵙ ⵏ ⵜⵎⴷⵉⵏⵜ",
          en: "City centre",
          fr: "Centre-ville",
        },
        lat: 34.682,
        lng: -1.907,
      },
      {
        id: "oujda-station",
        label: {
          ar: "محيط محطة القطار",
          ary: "حدا لاڭار",
          zgh: "ⵜⵉⵙⴳⴰ ⵏ ⵜⴰⵏⵙⴰ ⵏ ⵓⵎⴰⵙⵙⴰⵢ",
          en: "Around the train station",
          fr: "Abords de la gare",
        },
        lat: 34.6866,
        lng: -1.904,
      },
    ],
  },
  {
    id: "tetouan",
    name: {
      ar: "تطوان",
      ary: "تطوان",
      zgh: "ⵜⵉⵟⵟⴰⵡⵉⵏ",
      en: "Tetouan",
      fr: "Tétouan",
    },
    lat: 35.5785,
    lng: -5.3684,
    areas: [
      {
        id: "tetouan-centre",
        label: {
          ar: "وسط المدينة",
          ary: "وسط المدينة (السونطر)",
          zgh: "ⴰⵏⴰⵎⵎⴰⵙ ⵏ ⵜⵎⴷⵉⵏⵜ",
          en: "City centre",
          fr: "Centre-ville",
        },
        lat: 35.5711,
        lng: -5.3724,
      },
    ],
  },
  {
    id: "laayoune",
    name: {
      ar: "العيون",
      ary: "العيون",
      zgh: "ⵍⵄⵢⵓⵏ",
      en: "Laayoune",
      fr: "Laâyoune",
    },
    lat: 27.1536,
    lng: -13.2033,
    areas: [
      {
        id: "laayoune-centre",
        label: {
          ar: "وسط المدينة",
          ary: "وسط المدينة (السونطر)",
          zgh: "ⴰⵏⴰⵎⵎⴰⵙ ⵏ ⵜⵎⴷⵉⵏⵜ",
          en: "City centre",
          fr: "Centre-ville",
        },
        lat: 27.153,
        lng: -13.201,
      },
    ],
  },
];


/** Guidance shown next to the map and after a report. */
export const harassmentGuidanceLinks: Translatable<GuidanceLink>[] = [
  {
    id: "understand",
    href: "/violence/harassment",
    title: {
      ar: "فهم التحرش",
      ary: "نفهمو التحرش",
      zgh: "ⴰⵙⵙⵏ ⵏ ⵓⵙⵙⵓⵇⵙ (harcèlement)",
      en: "Understanding harassment",
      fr: "Comprendre le harcèlement",
    },
    description: {
      ar: "علامات وأمثلة تساعدكِ على تسمية ما حدث.",
      ary: "علامات وأمثلة باش تقدري تسمّي داكشي اللي وقع ليك.",
      zgh: "ⵜⵉⵎⴰⵜⴰⵔⵉⵏ ⴷ ⵉⵎⴷⵢⴰⵜⵏ ⴰⴷ ⴽⵎ ⵄⴰⵡⵏⵏ ⴰⴷ ⵜⵙⵎⵎⵉⵜ ⴰⵢⵏⵏⴰ ⵉⵊⵔⴰⵏ.",
      en: "Signs and examples to help you put a name to what happened.",
      fr: "Des signes et des exemples pour vous aider à nommer ce qui s'est passé.",
    },
  },
  {
    id: "rights",
    href: "/rights/harassment",
    title: {
      ar: "حقوقي أمام التحرش",
      ary: "الحقوق ديالي قدام التحرش",
      zgh: "ⵉⵣⵔⴼⴰⵏ ⵉⵏⵓ ⵎⵏⴷ ⵓⵙⵙⵓⵇⵙ",
      en: "My rights against harassment",
      fr: "Mes droits face au harcèlement",
    },
    description: {
      ar: "ما يقوله القانون 103.13 بلغة مبسّطة.",
      ary: "شنو كيقول القانون 103.13 بكلام ساهل.",
      zgh: "ⵎⴰⵢⴷ ⵉⵏⵏⴰ ⵓⵣⵔⴼ 103.13 ⵙ ⵜⵓⵜⵍⴰⵢⵜ ⵉⴼⵙⵓⵙⵏ.",
      en: "What Law 103.13 says, in plain language.",
      fr: "Ce que dit la loi 103.13, en termes simples.",
    },
  },
  {
    id: "pathway",
    href: "/pathway",
    title: {
      ar: "مسار التبليغ والدعم",
      ary: "الطريق باش تبلّغي وتلقاي الدعم",
      zgh: "ⴰⴱⵔⵉⴷ ⵏ ⵓⵙⵎⵎⴰⵍ ⴷ ⵜⵡⵉⵙⵉ",
      en: "Reporting and support pathway",
      fr: "Parcours de signalement et de soutien",
    },
    description: {
      ar: "خطوات ممكنة للاستماع والتبليغ الرسمي، بالوتيرة التي تناسبكِ.",
      ary: "خطوات تقدري تديريهم باش يسمعو ليك وتبلّغي بشكل رسمي، على حسابك وبلا زربة.",
      zgh: "ⵉⵙⵓⵔⵉⴼⵏ ⵉⵣⵎⵔⵏ ⵏ ⵓⵙⴼⵍⴷ ⴷ ⵓⵙⵎⵎⴰⵍ ⴰⵏⴰⵎⵓⵙ, ⵙ ⵜⴰⵖⴰⵡⵍⴰ ⵍⵍⵉ ⵜⵔⵉⴷ.",
      en: "Possible steps towards listening support and formal reporting, at your own pace.",
      fr: "Des étapes possibles vers l'écoute et le signalement officiel, à votre rythme.",
    },
  },
  {
    id: "services",
    href: "/services",
    title: {
      ar: "خدمات دعم موثّقة",
      ary: "خدمات الدعم اللي متأكدين منها",
      zgh: "ⵜⵉⵏⴰⴼⵓⵜⵉⵏ ⵏ ⵜⵡⵉⵙⵉ ⵉⵜⵜⵓⵙⵏⵜⵎⵏ (documentés)",
      en: "Documented support services",
      fr: "Services de soutien documentés",
    },
    description: {
      ar: "جهات استماع ومواكبة يمكنكِ التواصل معها.",
      ary: "جهات كتسمع ليك وكتواكبك، تقدري تتواصلي معاهم.",
      zgh: "ⵜⵉⵏⴰⴼⵓⵜⵉⵏ ⵏ ⵓⵙⴼⵍⴷ ⴷ ⵜⵡⵉⵙⵉ ⵍⵍⵉ ⵜⵣⵎⵔⵜ ⴰⴷ ⵜⵎⵢⴰⵡⴰⴹⵜ ⴷⵉⴳⵙⵏⵜ.",
      en: "Listening and support services you can contact.",
      fr: "Des structures d'écoute et d'accompagnement que vous pouvez contacter.",
    },
  },
];
