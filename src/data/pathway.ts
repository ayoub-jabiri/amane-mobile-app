import type { Translatable } from "@/lib/i18n";
import type { PathwayStep } from "@/types";

const helpLabel: Translatable<string> = {
  ar: "من يمكنه مساعدتكِ",
  ary: "شكون يقدر يعاونك",
  zgh: "ⵎⴰⴷ ⴰⵎ ⵉⵣⵎⵔⵏ ⴰⴷ ⵉⵏⴼⵄ",
  en: "Who can help you",
  fr: "Qui peut vous aider",
};

// Official 6-step "Parcours de prise en charge" (Projet Aïcha, Béni Mellal-Khénifra).
// zgh text needs native review; institution names without a reliable Tifinagh form stay in French.
export const pathwaySteps: Translatable<PathwayStep>[] = [
  {
    id: "ps-1",
    order: 1,
    title: {
      ar: "الاستقبال والاستماع",
      ary: "الاستقبال والاستماع",
      zgh: "ⴰⵙⵏⵓⴱⴳ ⴷ ⵓⵙⴼⵍⴷ",
      en: "Reception and listening",
      fr: "L’accueil et l’écoute",
    },
    description: {
      ar: "استقبال أولي يُصغى فيه إليكِ ويساعدكِ على فهم احتياجاتكِ، دون إلزامكِ بتقديم شكاية.",
      ary: "أول استقبال كيتسمعو فيه ليك وكيعاونك تفهمي شنو محتاجة، بلا ما تكوني مجبورة تديري شكاية.",
      zgh: "ⴰⵙⵏⵓⴱⴳ ⴷ ⵓⵙⴼⵍⴷ ⵉⵣⵎⵔⵏ ⴰⴷ ⴰⵎ ⵉⵄⴰⵡⵏ ⴰⴷ ⵜⵙⵙⵏⴷ ⵎⴰⴷ ⴰⵎ ⵉⵍⴰⵇⵏ, ⴱⵍⴰ ⵎⴰ ⵉⵍⴰⵇ ⴰⴷ ⵜⴰⵡⵉⴷ ⵜⴰⵛⴽⴰⵢⵜ.",
      en: "A first welcome where someone listens to you and helps you understand your needs, without any obligation to file a complaint.",
      fr: "Un premier accueil où l’on vous écoute et où l’on vous aide à comprendre vos besoins, sans vous obliger à porter plainte.",
    },
    helpLabel,
    helpText: {
      ar: "التعاون الوطني (المراكز والفضاءات متعددة الوظائف: الاستقبال)، وخلايا الاستماع التابعة لمديرية قطاع الشباب، وجمعيات المجتمع المدني.",
      ary: "التعاون الوطني (المراكز والفضاءات المتعددة الوظائف: الاستقبال)، وخلايا الإنصات ديال مديرية قطاع الشباب، وجمعيات المجتمع المدني.",
      zgh: "Entraide Nationale (centres et espaces multifonctionnels), ⵜⵉⵡⵏⴰ ⵏ ⵓⵙⴼⵍⴷ ⵏ Direction du secteur Jeunesse, ⴷ ⵜⵉⵎⵓⵙⵙⵓⵏⵉⵏ (associations de la société civile).",
      en: "Entraide Nationale (multifunctional centres and spaces: reception), the listening units of the Youth sector directorate, and civil-society associations.",
      fr: "L’Entraide Nationale (centres et espaces multifonctionnels : accueil), les cellules d’écoute de la Direction du secteur Jeunesse et les associations de la société civile.",
    },
  },
  {
    id: "ps-2",
    order: 2,
    title: {
      ar: "التوجيه",
      ary: "التوجيه",
      zgh: "ⴰⵙⵏⵎⴰⵍ",
      en: "Guidance",
      fr: "L’orientation",
    },
    description: {
      ar: "يساعدكِ التوجيه على معرفة الجهة أو الخدمة الأنسب لوضعكِ، بالوتيرة التي تناسبكِ.",
      ary: "التوجيه كيعاونك تعرفي شنو هي الجهة ولا الخدمة اللي كتناسب الحالة ديالك، على حساب الوقت اللي يناسبك.",
      zgh: "ⴰⵙⵏⵎⴰⵍ ⵉⵣⵎⵔ ⴰⴷ ⴰⵎ ⵉⵄⴰⵡⵏ ⴰⴷ ⵜⵙⵙⵏⴷ ⵎⴰⵏⵉ ⵜⵣⵎⵔⴷ ⴰⴷ ⵜⵔⵣⵓⴷ ⵜⴰⵡⵉⵙⵉ ⵍⵍⵉ ⵉⵍⴰⵇⵏ ⴳ ⵓⴷⴷⴰⴷ ⵏⵏⵎ, ⵙ ⵓⵖⵓⵍ ⵍⵍⵉ ⴽⵎ ⵢⵓⵏⵏⵓⴼⵏ.",
      en: "Guidance helps you find the body or service best suited to your situation, at the pace that suits you.",
      fr: "L’orientation vous aide à identifier la structure ou le service le mieux adapté à votre situation, à votre rythme.",
    },
    helpLabel,
    helpText: {
      ar: "المجلس الجهوي لحقوق الإنسان بني ملال-خنيفرة (CRDH: التظلم والتوجيه)، والجمعيات (التوجيه القانوني)، وخلايا الاستماع، والبوابة الوطنية www.chikaya.ma للتبليغ أو تقديم شكاية عبر الإنترنت.",
      ary: "المجلس الجهوي لحقوق الإنسان ببني ملال-خنيفرة (CRDH: التظلم والتوجيه)، الجمعيات (التوجيه القانوني)، خلايا الإنصات، والبوابة الوطنية www.chikaya.ma باش تبلّغي ولا تديري شكاية عبر الأنترنيت.",
      zgh: "Conseil régional des droits de l’homme (CRDH) Béni Mellal-Khénifra, ⵜⵉⵎⵓⵙⵙⵓⵏⵉⵏ (ⴰⵙⵏⵎⴰⵍ ⴰⵣⵔⴼⴰⵏ), ⵜⵉⵡⵏⴰ ⵏ ⵓⵙⴼⵍⴷ, ⴷ portail national www.chikaya.ma (signalement et plainte en ligne).",
      en: "The Regional Human Rights Council of Béni Mellal-Khénifra (CRDH: recourse and guidance), associations (legal guidance), listening units, and the national portal www.chikaya.ma for online reports and complaints.",
      fr: "Le Conseil régional des droits de l’homme (CRDH) Béni Mellal-Khénifra (recours et orientation), les associations (orientation juridique), les cellules d’écoute et le portail national www.chikaya.ma (signalement et plainte en ligne).",
    },
  },
  {
    id: "ps-3",
    order: 3,
    title: {
      ar: "المواكبة والتكفل الطبي والنفسي",
      ary: "المرافقة والتكفل الطبي والنفسي",
      zgh: "ⴰⵎⵓⵏ « médical » ⴷ ⴰⵏⴼⵙⴰⵏ",
      en: "Medical and psychological support and care",
      fr: "L’accompagnement et la P.E.C médicale et psychologique",
    },
    description: {
      ar: "رعاية طبية ونفسية تساعدكِ على الاهتمام بصحتكِ وراحتكِ، ويمكن أن تشمل توثيق ما لحق بكِ من أذى إن رغبتِ في ذلك.",
      ary: "رعاية طبية ونفسية كتعاونك تهتمي بصحتك وراحتك، وتقدر تشمل توثيق الأذى اللي وقع ليك إلا بغيتي.",
      zgh: "ⴰⵎⵓⵏ « médical » ⴷ ⴰⵏⴼⵙⴰⵏ ⵉⵣⵎⵔ ⴰⴷ ⴰⵎ ⵉⵄⴰⵡⵏ ⵅⴼ ⵜⴷⵓⵙⵉ ⵏⵏⵎ.",
      en: "Medical and psychological care to look after your health and well-being. It can include documenting any harm you have suffered, if you wish.",
      fr: "Une prise en charge médicale et psychologique pour prendre soin de votre santé et de votre bien-être, qui peut inclure la constatation des préjudices subis si vous le souhaitez.",
    },
    helpLabel,
    helpText: {
      ar: "خلايا التكفل داخل المستشفيات. الفحوصات والشهادات الطبية القانونية مجانية للنساء ضحايا العنف.",
      ary: "خلايا التكفل فالسبيطارات. الفحوصات والشهادات الطبية القانونية ببلاش للنساء ضحايا العنف.",
      zgh: "ⵜⵉⵡⵏⴰ ⵏ ⵓⵎⵓⵏ ⴳ ⵉⵙⴱⵉⵟⴰⵔⵏ (cellules de prise en charge dans les hôpitaux). Les examens et certificats médico-légaux sont gratuits pour les femmes victimes de violence.",
      en: "Support units in hospitals. Forensic medical examinations and certificates are free of charge for women who are victims of violence.",
      fr: "Les cellules de prise en charge dans les hôpitaux. Les examens et certificats médico-légaux sont gratuits pour les femmes victimes de violence.",
    },
  },
  {
    id: "ps-4",
    order: 4,
    title: {
      ar: "المواكبة والتكفل القانوني والقضائي",
      ary: "المرافقة والتكفل القانوني والقضائي",
      zgh: "ⴰⵎⵓⵏ ⴰⵣⵔⴼⴰⵏ ⴷ « judiciaire »",
      en: "Legal and judicial support and care",
      fr: "L’accompagnement et la P.E.C juridique et judiciaire",
    },
    description: {
      ar: "يساعدكِ على فهم خياراتكِ، وإن اخترتِ ذلك، على تقديم شكاية ومتابعة الإجراءات، دون وعد بأي نتيجة.",
      ary: "كيعاونك تفهمي الاختيارات ديالك، وإلا ختاريتي، تديري شكاية وتتبّعي الإجراءات، بلا ما يتعطى شي وعد بنتيجة معينة.",
      zgh: "ⵉⵣⵎⵔ ⴰⴷ ⴰⵎ ⵉⵄⴰⵡⵏ ⴰⴷ ⵜⵙⵙⵏⴷ ⵎⴰⴷ ⵜⵣⵎⵔⴷ ⴰⴷ ⵜⴳⴷ, ⴷ ⵎⴽ ⵜⵙⵜⵉⴷ, ⴰⴷ ⵜⴰⵡⵉⴷ ⵜⴰⵛⴽⴰⵢⵜ ⴷ ⴰⴷ ⵜⴹⴼⵓⵔⴷ ⵜⵉⴳⴰⵡⵉⵏ ⵍⵍⵉ ⵉⵍⴰⵇⵏ, sans promesse de résultat.",
      en: "Support to understand your options and, if you choose, to file a complaint and follow the procedures, without any promise of a particular outcome.",
      fr: "Un accompagnement pour comprendre vos options et, si vous le choisissez, déposer plainte et suivre les procédures, sans aucune promesse de résultat.",
    },
    helpLabel,
    helpText: {
      ar: "الأمن الوطني / الشرطة القضائية (المجال الحضري، 19)، والدرك الملكي (المجال القروي، 177)، وخلايا التكفل لدى النيابة العامة بالمحاكم الابتدائية ومحاكم الاستئناف، وتقديم الشكاية عبر الإنترنت على www.chikaya.ma.",
      ary: "الأمن الوطني / الشرطة القضائية (فالمدينة، 19)، الدرك الملكي (فالبادية، 177)، خلايا التكفل عند النيابة العامة فالمحاكم الابتدائية ومحاكم الاستئناف، والشكاية أونلاين فـ www.chikaya.ma.",
      zgh: "Sûreté nationale / police judiciaire (zone urbaine, 19), ⵜⴰⵊⴰⵏⴷⴰⵔⵎⵉⵜ ⵜⴰⴳⵍⴷⴰⵏⵜ (zone rurale, 177), cellules de prise en charge ⴳ ⵜⵏⴰⵢⴱⵜ ⵜⴰⵎⴰⵜⴰⵢⵜ ⵏ ⵉⵙⵓⴳⵓⵔⵏ (TPI ⴷ cours d’appel), ⴷ ⵜⴰⵛⴽⴰⵢⵜ ⵙ ⵓⵏⵜⵔⵏⵉⵜ ⵅⴼ www.chikaya.ma.",
      en: "National Security / judicial police (urban areas, 19), Royal Gendarmerie (rural areas, 177), support units at the public prosecutor’s offices of the courts of first instance and courts of appeal, and online complaints at www.chikaya.ma.",
      fr: "La Sûreté nationale / police judiciaire (zone urbaine, 19), la Gendarmerie Royale (zone rurale, 177), les cellules de prise en charge au Parquet des tribunaux (TPI et cours d’appel) et la plainte en ligne sur www.chikaya.ma.",
    },
  },
  {
    id: "ps-5",
    order: 5,
    title: {
      ar: "المواكبة والتكفل الاجتماعي",
      ary: "المرافقة والتكفل الاجتماعي",
      zgh: "ⴰⵎⵓⵏ « social »",
      en: "Social support and care",
      fr: "L’accompagnement et la P.E.C sociale",
    },
    description: {
      ar: "دعم اجتماعي يشمل الإيواء والمساندة بحسب حاجتكِ.",
      ary: "دعم اجتماعي كيشمل الإيواء والمساندة على حساب شنو محتاجة.",
      zgh: "ⴰⵎⵓⵏ « social » (hébergement ⴷ aide), ⵙ ⵎⴰⴷ ⴰⵎ ⵉⵍⴰⵇⵏ.",
      en: "Social support that includes accommodation and assistance, according to your needs.",
      fr: "Un accompagnement social qui comprend l’hébergement et l’aide, selon vos besoins.",
    },
    helpLabel,
    helpText: {
      ar: "التعاون الوطني (الإيواء الاستعجالي، المراكز والفضاءات متعددة الوظائف)، والجمعيات (المواكبة).",
      ary: "التعاون الوطني (الإيواء المستعجل، المراكز والفضاءات المتعددة الوظائف)، والجمعيات (المواكبة).",
      zgh: "Entraide Nationale (hébergement d’urgence, centres et espaces multifonctionnels), ⴷ ⵜⵉⵎⵓⵙⵙⵓⵏⵉⵏ (ⴰⵎⵓⵏ).",
      en: "Entraide Nationale (emergency accommodation, multifunctional centres and spaces) and associations (support).",
      fr: "L’Entraide Nationale (hébergement d’urgence, centres et espaces multifonctionnels) et les associations (accompagnement).",
    },
  },
  {
    id: "ps-6",
    order: 6,
    title: {
      ar: "التتبع وإعادة التأهيل وإعادة الإدماج",
      ary: "المتابعة وإعادة التأهيل وإعادة الإدماج",
      zgh: "ⴰⴹⴼⴰⵕ, « réhabilitation » ⴷ « réintégration »",
      en: "Follow-up, rehabilitation and reintegration",
      fr: "Le suivi, la réhabilitation et la réintégration",
    },
    description: {
      ar: "مواكبة على المدى الطويل لمساعدتكِ على إعادة بناء حياتكِ، بالتكوين والإدماج وإعادة الإدماج.",
      ary: "مواكبة على المدى الطويل باش تعاونك تعاودي تبني حياتك، بالتكوين والإدماج وإعادة الإدماج.",
      zgh: "ⴰⵎⵓⵏ ⵉⵜⵜⴽⵎⵎⵉⵍⵏ ⵉ ⵓⴹⴼⴰⵕ ⴷ « réhabilitation » ⴷ « réintégration », ⵙ « formation » ⴷ « insertion / réinsertion ».",
      en: "Longer-term support to help you rebuild your life, through training, integration and reintegration.",
      fr: "Un accompagnement dans la durée pour vous aider à reconstruire votre vie, par la formation et l’insertion ou la réinsertion.",
    },
    helpLabel,
    helpText: {
      ar: "التعاون الوطني (التكوين، الإدماج وإعادة الإدماج)، والجمعيات (المواكبة)، والمجلس الجهوي لحقوق الإنسان.",
      ary: "التعاون الوطني (التكوين، الإدماج وإعادة الإدماج)، الجمعيات (المواكبة)، والمجلس الجهوي لحقوق الإنسان.",
      zgh: "Entraide Nationale (formation, insertion / réinsertion), ⵜⵉⵎⵓⵙⵙⵓⵏⵉⵏ (ⴰⵎⵓⵏ), ⴷ CRDH.",
      en: "Entraide Nationale (training, integration / reintegration), associations (support) and the Regional Human Rights Council (CRDH).",
      fr: "L’Entraide Nationale (formation, insertion / réinsertion), les associations (accompagnement) et le CRDH.",
    },
  },
];
