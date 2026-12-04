import type { Localized, Translatable } from "@/lib/i18n";
import type { LegalSource, RightTopic } from "@/types";

// PLACEHOLDER – simplified explanations drafted for the prototype. They require
// legal review before publication (lastReviewedAt is intentionally undefined).

const ADALA_URL = "https://adala.justice.gov.ma";

const law = (reference: Localized): Translatable<LegalSource> => ({
  label: {
    ar: "وزارة العدل — بوابة عدالة",
    ary: "وزارة العدل — بوابة عدالة",
    zgh: "ⵜⴰⵎⴰⵡⴰⵙⵜ ⵏ ⵜⵏⵣⵣⴰⵔⴼⵓⵜ — ⵜⴰⵡⵡⵓⵔⵜ Adala",
    en: "Ministry of Justice — Adala portal",
    fr: "Ministère de la Justice — portail Adala",
  },
  reference,
  url: ADALA_URL,
});

const law10313Source: Localized = {
  ar: "المصدر: القانون 103.13",
  ary: "المصدر: القانون 103.13",
  zgh: "ⴰⵖⴱⴰⵍⵓ: ⴰⵣⵔⴼ 103.13",
  en: "Source: Law 103.13",
  fr: "Source : Loi 103.13",
};

export const rightTopics: Translatable<RightTopic>[] = [
  {
    id: "rt-1",
    slug: "what-the-law-covers",
    order: 1,
    category: {
      ar: "التعريف",
      ary: "شنو كيعني",
      zgh: "ⴰⵙⵙⵏⵜⵍ",
      en: "Definition",
      fr: "Définition",
    },
    title: {
      ar: "ما الذي يشمله القانون؟",
      ary: "شنو كيشمل القانون؟",
      zgh: "ⵎⴰⵢⴷ ⵉⵙⴽⵛⴰⵎ ⵓⵣⵔⴼ?",
      en: "What does the law cover?",
      fr: "Que couvre la loi ?",
    },
    summary: {
      ar: "يعرّف القانون 103.13 أشكالاً من العنف ضد النساء، منها الجسدي والنفسي والجنسي والاقتصادي. فهم التعريف لا يغني عن تقييم الحالة.",
      ary: "القانون 103.13 كيعرّف بزاف ديال الأشكال ديال العنف ضد النساء، منها الجسدي والنفسي والجنسي والاقتصادي. فهم التعريف ما كيغنيش على تقييم الحالة ديالك.",
      zgh: "ⴰⵣⵔⴼ 103.13 ⵉⵙⵙⵏⵜⵍ ⴽⵔⴰ ⵏ ⵜⵍⵖⵉⵡⵉⵏ ⵏ ⵓⵙⵓⵔⵙ ⵖⴼ ⵜⵎⵖⴰⵔⵉⵏ, ⴳⵉⵙⵏⵜ ⴰⵙⵓⵔⵙ ⵏ ⵜⴼⵉⴽⵜ, ⴰⵏⴼⵙⴰⵏ, ⴰⵙⵓⵔⴰⴳ ⴷ ⵓⴷⴰⵎⵙⴰⵏ. ⴰⵙⵙⵏ ⵏ ⵓⵙⵙⵏⵜⵍ ⵓⵔ ⵉⵙⵏⴼⵍ ⴰⵙⵙⵉⴹⵏ ⵏ ⵡⴰⴷⴷⴰⴷ ⵏⵏⵎ.",
      en: "Law 103.13 defines several forms of violence against women, including physical, psychological, sexual and economic violence. Understanding the definition does not replace an assessment of your situation.",
      fr: "La loi 103.13 définit plusieurs formes de violence à l’égard des femmes, notamment physique, psychologique, sexuelle et économique. Comprendre la définition ne remplace pas l’évaluation de votre situation.",
    },
    body: [
      {
        ar: "يعتبر القانون 103.13 أن العنف ضد المرأة هو كل فعل مادي أو معنوي أو امتناع أساسه التمييز بسبب الجنس، يترتب عليه ضرر جسدي أو نفسي أو جنسي أو اقتصادي.",
        ary: "القانون 103.13 كيعتبر بلي العنف ضد المرأة هو أي فعل مادي ولا معنوي، ولا امتناع، اللي الأساس ديالو هو التمييز بسبب الجنس، وكيخلّي ضرر جسدي ولا نفسي ولا جنسي ولا اقتصادي.",
        zgh: "ⵉⵙⵙⵏⵜⵍ ⵓⵣⵔⴼ 103.13 ⴰⵙⵓⵔⵙ ⵖⴼ ⵜⵎⵖⴰⵔⵜ ⵙ ⴽⵓ ⵜⵉⴳⴰⵡⵜ ⵜⴰⵏⴰⵎⴰⵙⵜ ⵏⵖ ⵜⴰⵏⴰⵎⴽⵜ, ⵏⵖ ⴰⴳⴷⴰⵍ ⵏ ⵓⵙⴽⴰⵔ, ⵍⵍⵉ ⵉⴱⴷⴷⴰⵏ ⵖⴼ ⵓⵙⵎⵢⵉⵣ ⵙ ⵓⵏⴰⵡ (discrimination fondée sur le sexe), ⵢⵓⵡⵉⵏ ⴰⴹⵓⵕⵕⵓ ⵏ ⵜⴼⵉⴽⵜ, ⴰⵏⴼⵙⴰⵏ, ⴰⵙⵓⵔⴰⴳ ⵏⵖ ⴰⴷⴰⵎⵙⴰⵏ.",
        en: "Law 103.13 defines violence against women as any act, physical or moral, or any omission, based on gender discrimination that causes physical, psychological, sexual or economic harm.",
        fr: "La loi 103.13 considère comme violence à l’égard des femmes tout acte matériel ou moral, ou toute abstention, fondé sur la discrimination liée au sexe et entraînant un préjudice physique, psychologique, sexuel ou économique.",
      },
      {
        ar: "هذا يعني أن الأذى لا يقتصر على الضرب. التهديد، والإهانة، والحرمان من الموارد قد تدخل أيضاً في نطاق القانون حسب الوقائع.",
        ary: "هادشي كيعني بلي الأذى ماشي غير الضرب. التهديد، والإهانة، والحرمان من الموارد، حتى هوما يقدرو يدخلو فالقانون على حساب الوقائع.",
        zgh: "ⴰⵢⴰ ⵉⵙⵙⴽⴰⵏ ⵉⵙ ⴰⴹⵓⵕⵕⵓ ⵓⵔ ⵉⴳⵉ ⵖⴰⵙ ⴰⴽⵓⵜ. ⴰⵙⵓⴳⴷ (menaces), ⵉⵡⴰⵍⵏ ⵉⵅⵛⵏⵏ (insultes) ⴷ ⵓⵙⴳⴷⵍ ⵙⴳ ⵉⵖⴱⵓⵍⴰ (privation de ressources) ⵣⵎⵔⵏ ⴰⴷ ⴽⵛⵎⵏ ⵓⵍⴰ ⵏⵜⵜⵏⵉ ⴳ ⵓⵣⵔⴼ, ⵙ ⵜⵉⵎⵏⵉⴷ ⵏ ⵜⵉⴳⴰⵡⵉⵏ ⵍⵍⵉ ⵊⵔⴰⵏⵉⵏ.",
        en: "This means harm is not limited to physical blows. Threats, insults and being deprived of resources may also fall within the scope of the law, depending on the facts.",
        fr: "Cela signifie que le préjudice ne se limite pas aux coups. Les menaces, les insultes et la privation de ressources peuvent aussi relever de la loi, selon les faits.",
      },
      {
        ar: "التعريف يساعدكِ على تسمية ما تعيشينه، لكن التكييف القانوني لكل حالة يحتاج إلى مختصة أو مختص.",
        ary: "التعريف كيعاونك تسمّي داكشي اللي عايشاه، ولكن التكييف القانوني ديال كل حالة خاصو مختصة ولا مختص.",
        zgh: "ⴰⵙⵙⵏⵜⵍ ⴰⴷ ⴽⵎ ⵉⵄⴰⵡⵏ ⴰⴷ ⵜⵙⵎⵎⵉⵜ ⴰⵢⵏⵏⴰ ⵜⴷⵔⵜ, ⵎⴰⵛ ⴰⵙⵎⵉⴽⵙⵍ ⴰⵣⵔⴼⴰⵏ (qualification juridique) ⵏ ⴽⵓ ⴰⴷⴷⴰⴷ ⵉⵔⴰ ⵜⴰⵎⵥⵍⴰⵢⵜ ⵏⵖ ⴰⵎⵥⵍⴰⵢ.",
        en: "The definition can help you put a name to what you are going through, but the legal qualification of each situation requires a professional.",
        fr: "La définition vous aide à nommer ce que vous vivez, mais la qualification juridique de chaque situation nécessite l’avis d’une ou d’un spécialiste.",
      },
    ],
    source: law({
      ar: "المادة 1 • قانون 103.13",
      ary: "المادة 1 • القانون 103.13",
      zgh: "ⴰⴼⵚⵍ 1 • ⴰⵣⵔⴼ 103.13",
      en: "Article 1 • Law 103.13",
      fr: "Article 1 • Loi 103.13",
    }),
  },
  {
    id: "rt-2",
    slug: "harassment",
    order: 2,
    category: {
      ar: "التحرش",
      ary: "التحرش",
      zgh: "ⴰⵙⵙⵓⵇⵙ",
      en: "Harassment",
      fr: "Harcèlement",
    },
    title: {
      ar: "التحرش ليس أمراً عادياً",
      ary: "التحرش ماشي حاجة عادية",
      zgh: "ⴰⵙⵙⵓⵇⵙ (harcèlement) ⵓⵔ ⵉⴳⵉ ⴽⵔⴰ ⵏ ⵜⵖⴰⵡⵙⴰ ⵜⴰⵎⴰⵙⵙⴰⵏⵜ",
      en: "Harassment is not normal",
      fr: "Le harcèlement n’est pas normal",
    },
    summary: {
      ar: "يتضمن الإطار القانوني أحكاماً بشأن التحرش الجنسي، بما فيه بعض الأفعال عبر الوسائل الإلكترونية. تختلف الشروط حسب الوقائع.",
      ary: "الإطار القانوني فيه أحكام على التحرش الجنسي، حتى بعض الأفعال اللي كتوقع عبر التيليفون والأنترنيت. الشروط كتختالف على حساب الوقائع.",
      zgh: "ⴰⵙⵖⵔⴰⴼ ⴰⵣⵔⴼⴰⵏ ⵉⵍⴰ ⵜⵉⵏⴱⴹⴰⵡⵉⵏ ⵖⴼ ⵓⵙⵙⵓⵇⵙ ⴰⵙⵓⵔⴰⴳ (harcèlement sexuel), ⴳⵉⵙⵏ ⴽⵔⴰ ⵏ ⵜⵉⴳⴰⵡⵉⵏ ⵙ ⵉⵎⴰⵙⵙⵏ ⵉⵍⵉⴽⵜⵕⵓⵏⵉⵢⵏ. ⵜⵉⵡⵜⵉⵍⵉⵏ ⵎⵢⴰⵔⴰⵏⵜ ⵙ ⵜⵉⵎⵏⵉⴷ ⵏ ⵜⵉⴳⴰⵡⵉⵏ.",
      en: "The legal framework includes provisions on sexual harassment, including some acts committed through electronic means. The conditions vary depending on the facts.",
      fr: "Le cadre juridique comporte des dispositions relatives au harcèlement sexuel, y compris certains actes commis par voie électronique. Les conditions varient selon les faits.",
    },
    body: [
      {
        ar: "أدرج القانون 103.13 أحكاماً تجرّم التحرش الجنسي في الفضاءات العمومية، وعبر الرسائل المكتوبة أو الهاتفية أو الإلكترونية أو الصور.",
        ary: "القانون 103.13 زاد أحكام كتجرّم التحرش الجنسي فالبلايص العمومية، وحتى بالرسائل المكتوبة ولا فالتيليفون ولا فالأنترنيت ولا بالتصاور.",
        zgh: "ⵉⵙⴽⵛⵎ ⵓⵣⵔⴼ 103.13 ⵜⵉⵏⴱⴹⴰⵡⵉⵏ ⵍⵍⵉ ⵉⵙⵙⵓⴳⴷⴰⵍⵏ ⴰⵙⵙⵓⵇⵙ ⴰⵙⵓⵔⴰⴳ ⴳ ⵉⴷⵖⴰⵔⵏ ⵉⵎⴰⵜⴰⵢⵏ, ⴷ ⵙ ⵜⵉⵣⵏⴰⵇⵉⵏ ⵉⵜⵜⵓⵢⴰⵔⵓⵏ, ⵙ ⵜⵉⵍⵉⴼⵓⵏ, ⵙ ⵜⵉⵣⵏⴰⵇⵉⵏ ⵜⵉⵍⵉⴽⵜⵕⵓⵏⵉⵢⵉⵏ ⵏⵖ ⵙ ⵜⵡⵍⴰⴼⵉⵏ.",
        en: "Law 103.13 introduced provisions criminalising sexual harassment in public spaces, as well as through written, telephone or electronic messages, or images.",
        fr: "La loi 103.13 a introduit des dispositions incriminant le harcèlement sexuel dans les espaces publics, ainsi que par messages écrits, téléphoniques ou électroniques, ou par images.",
      },
      {
        ar: "تُشدَّد العقوبة في بعض الحالات، مثلاً عندما يكون الفاعل زميلاً في العمل أو شخصاً له سلطة على الضحية.",
        ary: "العقوبة كتولّي أقسح فبعض الحالات، بحال إلا كان اللي دار الفعل زميل فالخدمة ولا شي واحد عندو سلطة على الضحية.",
        zgh: "ⵜⵜⵓⵙⵙⵓⵔⵖⴰⵍ ⵜⵎⵓⵜⵜⵓⵔⵜ (peine aggravée) ⴳ ⴽⵔⴰ ⵏ ⵉⴷⴷⴰⴷⵏ, ⴰⵎⴷⵢⴰ ⵉⴳ ⵉⴳⴰ ⵓⵎⴳⴳⴰⵢ ⴰⵎⴷⴷⴰⴽⵍ ⴳ ⵜⵡⵓⵔⵉ ⵏⵖ ⴽⵔⴰ ⵏ ⵢⴰⵏ ⵉⵍⴰⵏ ⵜⴰⵏⴱⴰⴹⵜ ⵖⴼ ⵜⵎⵙⵙⵓⵍⵜ.",
        en: "Penalties are increased in some cases, for example when the perpetrator is a work colleague or someone with authority over the victim.",
        fr: "La peine est aggravée dans certains cas, par exemple lorsque l’auteur est un collègue de travail ou une personne ayant autorité sur la victime.",
      },
    ],
    steps: [
      {
        ar: "دوّني ما حدث: التاريخ، المكان، والشهود إن وُجدوا.",
        ary: "كتبي داكشي اللي وقع: التاريخ، البلاصة، والشهود إلا كانو.",
        zgh: "ⴰⵔⵓ ⴰⵢⵏⵏⴰ ⵉⵊⵔⴰⵏ: ⴰⵙⴰⴽⵓⴷ, ⴰⴷⵖⴰⵔ ⴷ ⵉⵏⴰⴳⴰⵏ ⵎⴽ ⵍⵍⴰⵏ.",
        en: "Write down what happened: the date, the place, and any witnesses.",
        fr: "Notez ce qui s’est passé : la date, le lieu et les témoins éventuels.",
      },
      {
        ar: "احتفظي بالرسائل أو لقطات الشاشة في مكان آمن.",
        ary: "خبّي الميساجات ولا لقطات الشاشة (السكرين) فبلاصة آمنة.",
        zgh: "ⵃⴹⵓ ⵜⵉⵣⵏⴰⵇⵉⵏ ⵏⵖ ⵜⵉⵡⵍⴰⴼⵉⵏ ⵏ ⵓⴳⴷⵉⵍ (captures d'écran) ⴳ ⵢⴰⵏ ⵓⴷⵖⴰⵔ ⵉⵖⵓⴷⴰⵏ ⵉⵍⴰⵏ ⴰⵙⵜⵜⴰⵢ.",
        en: "Keep messages or screenshots in a safe place.",
        fr: "Conservez les messages ou les captures d’écran en lieu sûr.",
      },
      {
        ar: "استفسري لدى جهة استماع أو خلية تكفل عن إمكانية تقديم شكاية.",
        ary: "سوّلي شي جهة ديال الاستماع ولا شي خلية ديال التكفل واش تقدري تقدّمي شكاية.",
        zgh: "ⵙⵇⵙⴰ ⵢⴰⵜ ⵜⵏⴰⴼⵓⵜ ⵏ ⵓⵙⴼⵍⴷ ⵏⵖ ⵢⴰⵜ ⵜⵡⵏⵜ ⵏ ⵓⵎⵓⵏ (cellule de prise en charge) ⵖⴼ ⵜⵖⵓⵔⵉ ⵏ ⵓⵙⵙⵓⴼⵖ ⵏ ⵜⵛⴽⴰⵢⵜ (plainte).",
        en: "Ask a listening service or a support unit about the possibility of filing a complaint.",
        fr: "Renseignez-vous auprès d’un service d’écoute ou d’une cellule de prise en charge sur la possibilité de porter plainte.",
      },
    ],
    source: law(law10313Source),
  },
  {
    id: "rt-3",
    slug: "privacy",
    order: 3,
    category: {
      ar: "الخصوصية",
      ary: "الخصوصية ديالك",
      zgh: "ⵜⵓⴷⵔⵜ ⵜⵓⵙⵍⵉⴳⵜ",
      en: "Privacy",
      fr: "Vie privée",
    },
    title: {
      ar: "حماية الحياة الخاصة",
      ary: "الحماية ديال الحياة الخاصة ديالك",
      zgh: "ⴰⵃⴹⴰ ⵏ ⵜⵓⴷⵔⵜ ⵜⵓⵙⵍⵉⴳⵜ",
      en: "Protecting your private life",
      fr: "Protection de la vie privée",
    },
    summary: {
      ar: "قد يكون تسجيل أو نشر محتوى خاص دون موافقة مشمولاً بأحكام جنائية. اسألي مختصاً عن القواعد المنطبقة على حالتكِ.",
      ary: "التسجيل ولا النشر ديال شي محتوى خاص بلا رضاك يقدر يدخل فأحكام جنائية. سوّلي شي مختص على القواعد اللي كتطبّق على الحالة ديالك.",
      zgh: "ⴰⵙⵎⵎⴰⵔⵓ ⵏⵖ ⴰⵙⵙⵓⴼⵖ ⵏ ⵓⴳⴰⴼⵓ ⵓⵙⵍⵉⴳ ⴱⵍⴰ ⴰⵎⵙⴰⵙⴰ ⵉⵣⵎⵔ ⴰⴷ ⵉⴽⵛⵎ ⴳ ⵜⵉⵏⴱⴹⴰⵡⵉⵏ ⵜⵉⵏⵥⵕⴰⴼⵉⵏ (dispositions pénales). ⵙⵇⵙⴰ ⴰⵎⵥⵍⴰⵢ ⵖⴼ ⵜⵉⵍⴳⴰⵎⵉⵏ ⵍⵍⵉ ⵉⵍⴰⵇⵏ ⴰⴷⴷⴰⴷ ⵏⵏⵎ.",
      en: "Recording or sharing private content without consent may be covered by criminal provisions. Ask a professional about the rules that apply to your situation.",
      fr: "Enregistrer ou diffuser un contenu privé sans consentement peut relever de dispositions pénales. Interrogez un spécialiste sur les règles applicables à votre situation.",
    },
    body: [
      {
        ar: "أضاف القانون 103.13 إلى القانون الجنائي أحكاماً تتعلق بالتقاط أو تسجيل أو بث أقوال أو صور شخص دون موافقته.",
        ary: "القانون 103.13 زاد فالقانون الجنائي أحكام على اللي كيلتاقط ولا كيسجّل ولا كينشر الكلام ولا التصاور ديال شي واحد بلا رضاه.",
        zgh: "ⵉⵔⵏⴰ ⵓⵣⵔⴼ 103.13 ⵖⵔ ⵓⵙⵎⴰⴳ ⴰⵏⵥⵕⴰⴼ (Code pénal) ⵜⵉⵏⴱⴹⴰⵡⵉⵏ ⵖⴼ ⵓⵟⵟⴰⴼ, ⴰⵙⵎⵎⴰⵔⵓ ⵏⵖ ⴰⵙⵙⵓⴼⵖ ⵏ ⵉⵡⴰⵍⵏ ⵏⵖ ⵜⵡⵍⴰⴼⵉⵏ ⵏ ⵢⴰⵏ ⴱⵍⴰ ⴰⵎⵙⴰⵙⴰ ⵏⵏⵙ.",
        en: "Law 103.13 added provisions to the Penal Code on capturing, recording or broadcasting a person’s words or images without their consent.",
        fr: "La loi 103.13 a ajouté au Code pénal des dispositions relatives à la captation, l’enregistrement ou la diffusion des propos ou des images d’une personne sans son consentement.",
      },
      {
        ar: "كما يشمل ذلك في بعض الحالات تركيب أو نشر ادعاءات أو وقائع كاذبة بقصد المس بالحياة الخاصة أو التشهير.",
        ary: "وفبعض الحالات، كيدخل حتى التركيب ولا النشر ديال ادعاءات ولا وقائع كاذبة باش يمسّو بالحياة الخاصة ولا باش يشهّرو بشي واحد.",
        zgh: "ⴳ ⴽⵔⴰ ⵏ ⵉⴷⴷⴰⴷⵏ, ⵉⴽⵛⵎ ⴳⵉⵙ ⵓⵍⴰ ⴰⵙⵓⵖⵍ ⵏⵖ ⴰⵙⵙⵓⴼⵖ ⵏ ⵉⵡⴰⵍⵏ ⵏⵖ ⵜⵉⴳⴰⵡⵉⵏ ⵜⵉⴽⵔⴰⴷⵉⵏ (allégations mensongères) ⵙ ⵓⵏⵡⴰⵢ ⵏ ⵓⵙⵙⵓⵅⵙⵔ ⵏ ⵜⵓⴷⵔⵜ ⵜⵓⵙⵍⵉⴳⵜ ⵏⵖ ⴰⵙⵙⵓⴹⵏ ⵏ ⵢⵉⵙⵎ (diffamation).",
        en: "In some cases, this also covers fabricating or spreading false allegations or facts with the intent to violate someone’s private life or defame them.",
        fr: "Dans certains cas, cela couvre aussi le montage ou la diffusion d’allégations ou de faits mensongers dans le but de porter atteinte à la vie privée ou de diffamer.",
      },
    ],
    steps: [
      {
        ar: "لا تحذفي الأدلة إذا كان الاحتفاظ بها آمناً.",
        ary: "ما تمسحيش الأدلة إلا كان الاحتفاظ بيهم ما فيه حتى خطر عليك.",
        zgh: "ⵓⵔ ⵜⵙⵙⵓⴼⵓⴷ ⵉⵏⵖⵎⵉⵙⵏ (preuves) ⵎⴽ ⵉⴳⴰ ⵓⵃⵟⵟⵓ ⵏⵏⵙⵏ ⵓⵔ ⵉⵍⵉ ⵖⵓⵔⵙ ⴰⵙⵜⵜⴰⵢ.",
        en: "Don’t delete evidence if it is safe to keep it.",
        fr: "Ne supprimez pas les preuves s’il est sans danger de les conserver.",
      },
      {
        ar: "اطلبي من المنصة حذف المحتوى عبر أدوات الإبلاغ المتاحة.",
        ary: "طلبي من المنصة تمسح المحتوى بالأدوات ديال التبليغ اللي عندها.",
        zgh: "ⵜⵜⵔ ⵙⴳ ⵜⵙⵓⵜⵔⵉⵜ (plateforme) ⴰⴷ ⵜⴽⴽⵙ ⴰⴳⴰⴼⵓ ⵙ ⵉⵎⴰⵙⵙⵏ ⵏ ⵓⵙⵎⵎⴰⵍ ⵍⵍⵉ ⵖⵓⵔⵙ ⵉⵍⵍⴰⵏ.",
        en: "Ask the platform to remove the content using its reporting tools.",
        fr: "Demandez à la plateforme de supprimer le contenu via les outils de signalement disponibles.",
      },
      {
        ar: "استشيري مختصة أو مختصاً حول الخيارات القانونية.",
        ary: "شاوري مع شي مختصة ولا مختص على الاختيارات القانونية اللي عندك.",
        zgh: "ⵙⵇⵙⴰ ⵜⴰⵎⵥⵍⴰⵢⵜ ⵏⵖ ⴰⵎⵥⵍⴰⵢ ⵖⴼ ⵜⵉⴼⵔⴰⵜ ⵜⵉⵣⵔⴼⴰⵏⵉⵏ ⵍⵍⵉ ⵖⵓⵔⵎ.",
        en: "Consult a professional about your legal options.",
        fr: "Consultez une ou un spécialiste sur les options juridiques.",
      },
    ],
    source: law({
      ar: "القانون الجنائي • تعديلات 103.13",
      ary: "القانون الجنائي • التعديلات ديال 103.13",
      zgh: "ⴰⵙⵎⴰⴳ ⴰⵏⵥⵕⴰⴼ (Code pénal) • ⵉⵙⵏⴼⵍⵏ ⵏ ⵓⵣⵔⴼ 103.13",
      en: "Penal Code • Law 103.13 amendments",
      fr: "Code pénal • Modifications de la loi 103.13",
    }),
  },
  {
    id: "rt-4",
    slug: "filing-a-complaint",
    order: 4,
    category: {
      ar: "التبليغ",
      ary: "التبليغ والشكاية",
      zgh: "ⴰⵙⵎⵎⴰⵍ",
      en: "Reporting",
      fr: "Signalement",
    },
    title: {
      ar: "كيف أفهم خيار الشكاية؟",
      ary: "كيفاش نفهم الاختيار ديال الشكاية؟",
      zgh: "ⵎⴰⵎⵏⴽ ⴰⴷ ⵙⵙⵏⵖ ⵜⴰⴼⵔⵉⵜ ⵏ ⵜⵛⴽⴰⵢⵜ (plainte)?",
      en: "Understanding the option of filing a complaint",
      fr: "Comprendre l’option de la plainte",
    },
    summary: {
      ar: "يمكن طلب التوجيه حول تقديم شكاية لدى الجهات المختصة. الشروط والوثائق والمسار تختلف باختلاف الحالة.",
      ary: "تقدري تطلبي التوجيه على كيفاش تقدّمي شكاية عند الجهات المختصة. الشروط والوثائق والطريق كيتبدلو على حساب كل حالة.",
      zgh: "ⵜⵣⵎⵔⵜ ⴰⴷ ⵜⵜⵔⵜ ⴰⵙⵏⵎⴰⵍ ⵖⴼ ⵓⵙⵙⵓⴼⵖ ⵏ ⵜⵛⴽⴰⵢⵜ (plainte) ⵖⵔ ⵜⵏⴱⴹⴰⵏ ⵉⵎⵥⵍⴰⵢⵏ. ⵜⵉⵡⵜⵉⵍⵉⵏ, ⵉⵙⵎⵉⵍ ⴷ ⵓⴱⵔⵉⴷ ⵎⵢⴰⵔⴰⵏ ⵙ ⵜⵉⵎⵏⵉⴷ ⵏ ⴽⵓ ⴰⴷⴷⴰⴷ.",
      en: "You can ask for guidance on filing a complaint with the competent authorities. The conditions, documents and process vary from case to case.",
      fr: "Vous pouvez demander à être orientée pour déposer une plainte auprès des autorités compétentes. Les conditions, les documents et la procédure varient selon les cas.",
    },
    body: [
      {
        ar: "يمكن تقديم شكاية لدى النيابة العامة أو لدى الشرطة أو الدرك الملكي. خلايا التكفل بالنساء يمكنها الاستقبال والتوجيه.",
        ary: "تقدري تقدّمي شكاية عند النيابة العامة ولا عند البوليس (الشرطة) ولا الدرك الملكي. خلايا التكفل بالنساء تقدر تستقبلك وتوجّهك.",
        zgh: "ⵜⵣⵎⵔⵜ ⴰⴷ ⵜⵙⵙⵓⴼⵖⵜ ⵜⴰⵛⴽⴰⵢⵜ ⵖⵔ ⵜⵏⴰⵢⴱⵜ ⵜⴰⵎⴰⵜⴰⵢⵜ (Ministère public), ⵖⵔ ⴱⵓⵍⵉⵙ (police) ⵏⵖ ⵖⵔ ⵜⴰⵊⴰⵏⴷⴰⵔⵎⵉⵜ ⵜⴰⴳⵍⴷⴰⵏⵜ (Gendarmerie royale). ⵜⵉⵡⵏⴰ ⵏ ⵓⵎⵓⵏ ⵏ ⵜⵎⵖⴰⵔⵉⵏ ⵣⵎⵔⵏⵜ ⴰⴷ ⴽⵎ ⵙⵏⵓⴱⴳⵏⵜ ⵙⵎⵎⵍⵏⵜ ⴰⵎ ⴰⴱⵔⵉⴷ.",
        en: "A complaint can be filed with the Public Prosecutor’s Office, the police or the Royal Gendarmerie. Support units for women can receive you and guide you.",
        fr: "Une plainte peut être déposée auprès du Ministère public, de la police ou de la Gendarmerie royale. Les cellules de prise en charge des femmes peuvent vous accueillir et vous orienter.",
      },
      {
        ar: "تقديم الشكاية قرار شخصي. يمكنكِ أولاً طلب المعلومة دون الالتزام بأي خطوة.",
        ary: "تقديم الشكاية قرار ديالك بوحدك. تقدري تسوّلي وتاخدي المعلومة لوّل بلا ما تلتازمي بحتى خطوة.",
        zgh: "ⴰⵙⵙⵓⴼⵖ ⵏ ⵜⵛⴽⴰⵢⵜ ⵉⴳⴰ ⵜⴰⴳⵜⵜⴰ ⵏⵏⵎ ⵜⵓⵏⵥⵉⵖⵜ. ⵜⵣⵎⵔⵜ ⴰⴷ ⵜⵙⵇⵙⴰⵜ ⵖⴼ ⵜⵉⵍⵖⵉⵜ ⵣⵓⵔ ⵓⵔ ⵜⴽⵛⵉⵎⵜ ⴳ ⴽⵔⴰ ⵏ ⵓⵙⵓⵔⵉⴼ.",
        en: "Filing a complaint is a personal decision. You can first ask for information without committing to any step.",
        fr: "Porter plainte est une décision personnelle. Vous pouvez d’abord vous informer sans vous engager dans aucune démarche.",
      },
    ],
    steps: [
      {
        ar: "حددي الجهة الأقرب والأكثر أماناً بالنسبة لكِ.",
        ary: "شوفي شمن جهة قريبة ليك وفيها أمان كثر.",
        zgh: "ⵙⵜⵉ ⵜⴰⵏⴰⴼⵓⵜ ⵍⵍⵉ ⴽⵎ ⵉⵇⵔⴱⵏ ⵓⴳⴳⴰⵔ ⵓ ⵍⵍⵉ ⴳⵉⵙ ⵓⴳⴳⴰⵔ ⵏ ⵜⵏⴼⵍⵉⵜ.",
        en: "Identify the nearest and safest place for you.",
        fr: "Repérez l’instance la plus proche et la plus sûre pour vous.",
      },
      {
        ar: "جهّزي ما هو متاح من وثائق دون تعريض نفسكِ للخطر.",
        ary: "وجّدي الوثائق اللي عندك بلا ما تعرّضي راسك للخطر.",
        zgh: "ⵙⵡⵓⴷⴷⵓ ⵉⵙⵎⵉⵍ ⵍⵍⵉ ⵉⵍⵍⴰⵏ ⴱⵍⴰ ⵎⴰ ⵜⵙⵙⵓⴼⵖⵜ ⵉⵅⴼ ⵏⵏⵎ ⵖⵔ ⵓⵙⵜⵜⴰⵢ.",
        en: "Gather whatever documents are available without putting yourself at risk.",
        fr: "Rassemblez les documents disponibles sans vous mettre en danger.",
      },
      {
        ar: "اسألي عن رقم الشكاية وطريقة تتبعها.",
        ary: "سوّلي على النمرة ديال الشكاية وكيفاش تتبّعيها.",
        zgh: "ⵙⵇⵙⴰ ⵖⴼ ⵓⵟⵟⵓⵏ ⵏ ⵜⵛⴽⴰⵢⵜ ⴷ ⵎⴰⵎⵏⴽ ⴰⴷ ⵜⴹⴼⵕⵜ ⴰⴱⵔⵉⴷ ⵏⵏⵙ.",
        en: "Ask for the complaint number and how to follow up on it.",
        fr: "Demandez le numéro de la plainte et la manière d’en assurer le suivi.",
      },
    ],
    source: {
      label: {
        ar: "وزارة العدل",
        ary: "وزارة العدل",
        zgh: "ⵜⴰⵎⴰⵡⴰⵙⵜ ⵏ ⵜⵏⵣⵣⴰⵔⴼⵓⵜ",
        en: "Ministry of Justice",
        fr: "Ministère de la Justice",
      },
      reference: {
        ar: "المصدر: وزارة العدل",
        ary: "المصدر: وزارة العدل",
        zgh: "ⴰⵖⴱⴰⵍⵓ: ⵜⴰⵎⴰⵡⴰⵙⵜ ⵏ ⵜⵏⵣⵣⴰⵔⴼⵓⵜ",
        en: "Source: Ministry of Justice",
        fr: "Source : Ministère de la Justice",
      },
      url: ADALA_URL,
    },
  },
  {
    id: "rt-5",
    slug: "support-units",
    order: 5,
    category: {
      ar: "التكفل",
      ary: "التكفل والمواكبة",
      zgh: "ⴰⵎⵓⵏ ⴷ ⵜⵡⵉⵙⵉ",
      en: "Support",
      fr: "Prise en charge",
    },
    title: {
      ar: "خلايا مخصصة للمواكبة",
      ary: "خلايا خاصة باش تواكبك",
      zgh: "ⵜⵉⵡⵏⴰ ⵉⵜⵜⵓⵙⵡⵓⴷⴷⵓⵏ ⵉ ⵓⵎⵓⵏ",
      en: "Dedicated support units",
      fr: "Des cellules dédiées à l’accompagnement",
    },
    summary: {
      ar: "ينص القانون على خلايا للتكفل بالنساء ضحايا العنف لدى قطاعات معنية، للمساعدة في الاستقبال والتوجيه والمواكبة.",
      ary: "القانون كينص على خلايا ديال التكفل بالنساء ضحايا العنف فالقطاعات المعنية، باش يعاونو فالاستقبال والتوجيه والمواكبة.",
      zgh: "ⵉⵏⵏⴰ ⵓⵣⵔⴼ ⵉⵙ ⵍⵍⴰⵏⵜ ⵜⵉⵡⵏⴰ ⵏ ⵓⵎⵓⵏ ⵏ ⵜⵎⵖⴰⵔⵉⵏ ⵜⵉⵎⵙⵙⵓⵍⵉⵏ ⵏ ⵓⵙⵓⵔⵙ (femmes victimes de violence) ⴳ ⵉⴳⵔⴰⵏ ⵉⵎⵙⵜⴰⵢⵏ, ⴰⴷ ⵄⴰⵡⵏⵏⵜ ⴳ ⵓⵙⵏⵓⴱⴳ, ⴰⵙⵏⵎⴰⵍ ⴷ ⵓⵎⵓⵏ.",
      en: "The law provides for units supporting women victims of violence within the relevant sectors, to help with reception, guidance and accompaniment.",
      fr: "La loi prévoit des cellules de prise en charge des femmes victimes de violence au sein des secteurs concernés, pour aider à l’accueil, à l’orientation et à l’accompagnement.",
    },
    body: [
      {
        ar: "نص القانون 103.13 على إحداث خلايا للتكفل بالنساء ضحايا العنف بالمحاكم وبالمصالح المركزية واللاممركزة لعدد من القطاعات، ومنها الصحة والأمن الوطني والدرك الملكي.",
        ary: "القانون 103.13 نص على إحداث خلايا ديال التكفل بالنساء ضحايا العنف فالمحاكم وفالمصالح المركزية واللاممركزة ديال بزاف ديال القطاعات، منها الصحة والأمن الوطني والدرك الملكي.",
        zgh: "ⵉⵏⵏⴰ ⵓⵣⵔⴼ 103.13 ⴰⴷ ⵜⵜⵓⵙⵏⴼⵍⵏⵜ ⵜⵉⵡⵏⴰ ⵏ ⵓⵎⵓⵏ ⵏ ⵜⵎⵖⴰⵔⵉⵏ ⵜⵉⵎⵙⵙⵓⵍⵉⵏ ⵏ ⵓⵙⵓⵔⵙ ⴳ ⵉⵙⵓⴳⵓⵔⵏ (tribunaux) ⴷ ⵜⵏⴰⴼⵓⵜⵉⵏ ⵜⵉⵏⴰⵎⵎⴰⵙⵉⵏ ⴷ ⵜⵉⵏⵎⵏⴰⴹⵉⵏ (services centraux et déconcentrés) ⵏ ⴽⵔⴰ ⵏ ⵉⴳⵔⴰⵏ, ⴳⵉⵙⵏ ⵜⴰⴷⵓⵙⵉ (santé), ⵍⴰⵎⵏ ⴰⵏⴰⵎⵓⵔ (Sûreté nationale) ⴷ ⵜⴰⵊⴰⵏⴷⴰⵔⵎⵉⵜ ⵜⴰⴳⵍⴷⴰⵏⵜ (Gendarmerie royale).",
        en: "Law 103.13 provides for the creation of units supporting women victims of violence in the courts and in the central and decentralised services of several sectors, including health, the National Security services and the Royal Gendarmerie.",
        fr: "La loi 103.13 prévoit la création de cellules de prise en charge des femmes victimes de violence au sein des tribunaux et des services centraux et déconcentrés de plusieurs secteurs, dont la santé, la Sûreté nationale et la Gendarmerie royale.",
      },
      {
        ar: "تقوم هذه الخلايا بالاستقبال والاستماع والتوجيه والمواكبة.",
        ary: "هاد الخلايا كتستقبلك، كتسمع ليك، كتوجّهك وكتواكبك.",
        zgh: "ⵜⵉⵡⵏⴰ ⴰⴷ ⵙⵏⵓⴱⴳⵏⵜ, ⵙⴼⵍⴷⵏⵜ, ⵙⵎⵎⵍⵏⵜ ⴰⴱⵔⵉⴷ ⴷ ⵎⵓⵏⵏⵜ.",
        en: "These units provide reception, listening, guidance and accompaniment.",
        fr: "Ces cellules assurent l’accueil, l’écoute, l’orientation et l’accompagnement.",
      },
    ],
    source: law(law10313Source),
  },
  {
    id: "rt-6",
    slug: "protection-measures",
    order: 6,
    category: {
      ar: "الحماية",
      ary: "الحماية ديالك",
      zgh: "ⴰⵃⴹⴰ (protection)",
      en: "Protection",
      fr: "Protection",
    },
    title: {
      ar: "هل توجد تدابير للحماية؟",
      ary: "واش كاينين تدابير ديال الحماية؟",
      zgh: "ⵉⵙ ⵍⵍⴰⵏⵜ ⵜⵉⵎⵙⴽⵉⵍⵉⵏ ⵏ ⵓⵃⴹⴰ (mesures de protection)?",
      en: "Are there protection measures?",
      fr: "Existe-t-il des mesures de protection ?",
    },
    summary: {
      ar: "قد تُتخذ تدابير وفق الشروط والإجراءات القانونية. ليست تلقائية؛ تساعدكِ المواكبة القانونية على فهم ما يمكن طلبه.",
      ary: "يقدرو يتّاخدو تدابير على حساب الشروط والإجراءات القانونية. ماشي أوتوماتيكيين؛ المواكبة القانونية كتعاونك تفهمي شنو تقدري تطلبي.",
      zgh: "ⵣⵎⵔⵏⵜ ⴰⴷ ⵜⵜⵓⵟⵟⴰⴼⵏⵜ ⵜⵉⵎⵙⴽⵉⵍⵉⵏ ⵙ ⵜⵉⵡⵜⵉⵍⵉⵏ ⴷ ⵜⵉⴳⴰⵡⵉⵏ ⵜⵉⵣⵔⴼⴰⵏⵉⵏ. ⵓⵔ ⵜⴳⵉⵏ ⵜⵉⵡⵓⵔⵎⴰⵏⵉⵏ (automatiques); ⴰⵎⵓⵏ ⴰⵣⵔⴼⴰⵏ ⴰⴷ ⴽⵎ ⵉⵄⴰⵡⵏ ⴰⴷ ⵜⵙⵙⵏⵜ ⵎⴰⴷ ⵜⵣⵎⵔⵜ ⴰⴷ ⵜⵜⵔⵜ.",
      en: "Measures may be taken under the legal conditions and procedures. They are not automatic; legal support can help you understand what you can request.",
      fr: "Des mesures peuvent être prises selon les conditions et procédures légales. Elles ne sont pas automatiques ; un accompagnement juridique vous aide à comprendre ce que vous pouvez demander.",
    },
    body: [
      {
        ar: "يتضمن القانون تدابير حمائية يمكن أن تأمر بها الجهات القضائية، مثل منع الشخص المعتدي من الاقتراب من الضحية أو التواصل معها.",
        ary: "القانون فيه تدابير ديال الحماية اللي تقدر تأمر بيها الجهات القضائية، بحال المنع ديال الشخص المعتدي باش ما يقرّبش من الضحية ولا يتواصل معاها.",
        zgh: "ⵉⵍⴰ ⵓⵣⵔⴼ ⵜⵉⵎⵙⴽⵉⵍⵉⵏ ⵏ ⵓⵃⴹⴰ ⵍⵍⵉ ⵣⵎⵔⵏⵜ ⵜⵏⴱⴹⴰⵏ ⵏ ⵜⵏⵣⵣⴰⵔⴼⵓⵜ (autorités judiciaires) ⴰⴷ ⵜⵏⵜ ⴰⵡⵉⵏⵜ, ⴰⵎ ⵓⴳⴷⴰⵍ ⵖⴼ ⵓⵏⵏⴰ ⵉⵙⴽⵔⵏ ⴰⵙⵓⵔⵙ (agresseur) ⴰⴷ ⵉⵇⵔⴱ ⵖⵔ ⵜⵎⵙⵙⵓⵍⵜ ⵏⵖ ⴰⴷ ⵉⵎⵢⴰⵡⴰⴹ ⴷⵉⴳⵙ.",
        en: "The law includes protective measures that the judicial authorities can order, such as prohibiting the aggressor from approaching or contacting the victim.",
        fr: "La loi prévoit des mesures de protection que les autorités judiciaires peuvent ordonner, comme l’interdiction pour l’agresseur de s’approcher de la victime ou d’entrer en contact avec elle.",
      },
      {
        ar: "هذه التدابير تخضع لشروط وإجراءات، ويُستحسن طلب المواكبة لفهم ما يناسب وضعكِ.",
        ary: "هاد التدابير عندها شروط وإجراءات، ومزيان تطلبي المواكبة باش تفهمي شنو اللي مناسب للوضعية ديالك.",
        zgh: "ⵜⵉⵎⵙⴽⵉⵍⵉⵏ ⴰⴷ ⵖⵓⵔⵙⵏⵜ ⵜⵉⵡⵜⵉⵍⵉⵏ ⴷ ⵜⵉⴳⴰⵡⵉⵏ; ⵉⴼⵓⵍⴽⵉ ⴰⴷ ⵜⵜⵔⵜ ⴰⵎⵓⵏ ⴰⴷ ⵜⵙⵙⵏⵜ ⵎⴰⴷ ⵉⵍⴰⵇⵏ ⴰⴷⴷⴰⴷ ⵏⵏⵎ.",
        en: "These measures are subject to conditions and procedures, so it is a good idea to seek support to understand what suits your situation.",
        fr: "Ces mesures sont soumises à des conditions et à des procédures ; il est conseillé de demander un accompagnement pour comprendre ce qui convient à votre situation.",
      },
    ],
    source: law(law10313Source),
  },
];

export const legalReferenceLinks = [
  { label: "adala.justice.gov.ma", url: ADALA_URL },
  { label: "sgg.gov.ma", url: "https://www.sgg.gov.ma" },
];
