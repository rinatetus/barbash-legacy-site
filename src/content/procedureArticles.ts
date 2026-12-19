// Plain-language articles for patients and families.
// Every number on these pages comes from the source listed with it.

export interface ArticleText {
  title: string;
  summary: string;
  what: string[];
  who: string[];
  replaces: string[];
  numbers: string[];
  numbersNote?: string;
  how: string[];
}

export interface ArticleSource {
  label: string;
  url: string;
}

export interface ProcedureArticle {
  slug: string;
  category: "diagnostic" | "coronary" | "structural" | "hemodynamic" | "peripheral";
  itemIndex: number;
  en: ArticleText;
  he: ArticleText;
  sources: ArticleSource[];
}

export const articleLabels = {
  en: {
    back: "Back to procedures",
    what: "What is it?",
    who: "Who is it for?",
    replaces: "What does it replace?",
    numbers: "What does it improve? The numbers",
    how: "How is it done?",
    sources: "Sources",
    disclaimer:
      "This page explains the procedure in general terms. It is not medical advice. Whether a procedure fits a specific patient is decided together with the treating cardiologist and the heart team.",
    readMore: "Read the explanation",
    articlesLabel: "Patient guides",
    articlesHeading: "Procedures explained in plain language",
  },
  he: {
    back: "חזרה לפרוצדורות",
    what: "מה זה?",
    who: "למי זה מיועד?",
    replaces: "את מה זה מחליף?",
    numbers: "מה זה משפר? המספרים",
    how: "איך זה נעשה?",
    sources: "מקורות",
    disclaimer:
      "הדף מסביר את הפרוצדורה באופן כללי ואינו ייעוץ רפואי. ההחלטה אם פרוצדורה מתאימה למטופל מסוים מתקבלת יחד עם הקרדיולוג המטפל וצוות הלב.",
    readMore: "להסבר המלא",
    articlesLabel: "מדריכים למטופלים",
    articlesHeading: "הפרוצדורות בשפה פשוטה",
  },
};

export const procedureArticles: ProcedureArticle[] = [
  {
    slug: "tavi",
    category: "structural",
    itemIndex: 0,
    en: {
      title: "TAVI: replacing the aortic valve without open-heart surgery",
      summary:
        "A new heart valve is delivered through a thin tube, usually from the groin, and opened inside the old, narrowed valve.",
      what: [
        "The aortic valve is the door between the heart and the body's main artery. With age it can become stiff and narrow (aortic stenosis), so the heart has to push much harder.",
        "In TAVI (also called TAVR), the doctor guides a folded artificial valve through a catheter (a thin flexible tube) to the heart and opens it inside the old valve. The new valve starts working right away.",
      ],
      who: [
        "People with severe aortic stenosis who have symptoms such as shortness of breath, chest pain, fatigue or fainting.",
        "At first TAVI was offered only to patients too sick for surgery. Large trials have since tested it in lower-risk patients as well. The choice between TAVI and surgery is made by the heart team.",
      ],
      replaces: [
        "Surgical aortic valve replacement: open-heart surgery in which the chest bone is opened and the patient is connected to a heart-lung machine.",
      ],
      numbers: [
        "PARTNER 3 trial, 1,000 low-risk patients (New England Journal of Medicine, 2019), TAVI compared with surgery:",
        "Death, stroke or return to hospital within one year: 8.5% with TAVI vs 15.1% with surgery.",
        "Stroke within 30 days: 0.6% vs 2.4%.",
        "New irregular heartbeat (atrial fibrillation) within 30 days: 5.0% vs 39.5%.",
        "Typical hospital stay: 3 days vs 7 days.",
        "After five years, death, stroke or return to hospital: 22.8% with TAVI vs 27.2% with surgery. The researchers found this difference was not statistically significant, meaning the two treatments performed similarly over time.",
      ],
      how: [
        "Usually done in the catheterization lab with sedation rather than full anesthesia.",
        "The catheter enters through an artery in the groin. Imaging (X-ray and ultrasound) guides the valve into place, where it is expanded inside the old valve.",
        "When the groin arteries are too small, other routes exist, such as transcaval access.",
      ],
    },
    he: {
      title: "TAVI: החלפת המסתם האאורטלי בלי ניתוח לב פתוח",
      summary: "מסתם חדש מוחדר בצינורית דקה, בדרך כלל דרך המפשעה, ונפתח בתוך המסתם הישן והמוצר.",
      what: [
        "המסתם האאורטלי הוא הדלת שבין הלב לבין העורק הראשי של הגוף (אבי העורקים). עם הגיל הוא עלול להתקשות ולהיצר (היצרות מסתם אאורטלי), והלב נאלץ לעבוד קשה הרבה יותר.",
        "ב‑TAVI (נקרא גם TAVR) הרופא מוביל מסתם מלאכותי מקופל בתוך צנתר (צינורית דקה וגמישה) אל הלב, ופותח אותו בתוך המסתם הישן. המסתם החדש מתחיל לעבוד מיד.",
      ],
      who: [
        "אנשים עם היצרות קשה של המסתם האאורטלי שיש להם תסמינים כמו קוצר נשימה, כאבים בחזה, עייפות או עילפון.",
        "בתחילה TAVI הוצע רק למטופלים שמצבם לא אפשר ניתוח. מאז נבדק במחקרים גדולים גם במטופלים בסיכון נמוך. הבחירה בין TAVI לניתוח נעשית על ידי צוות הלב.",
      ],
      replaces: [
        "ניתוח להחלפת המסתם האאורטלי: ניתוח לב פתוח שבו פותחים את עצם החזה ומחברים את המטופל למכונת לב‑ריאה.",
      ],
      numbers: [
        "מחקר PARTNER 3, ‏1,000 מטופלים בסיכון נמוך (New England Journal of Medicine, ‏2019), השוואה בין TAVI לניתוח:",
        "מוות, שבץ או אשפוז חוזר בתוך שנה: 8.5% ב‑TAVI לעומת 15.1% בניתוח.",
        "שבץ בתוך 30 יום: 0.6% לעומת 2.4%.",
        "הפרעת קצב חדשה (פרפור פרוזדורים) בתוך 30 יום: 5.0% לעומת 39.5%.",
        "משך אשפוז אופייני: 3 ימים לעומת 7 ימים.",
        "אחרי חמש שנים, מוות, שבץ או אשפוז חוזר: 22.8% ב‑TAVI לעומת 27.2% בניתוח. החוקרים מצאו שההבדל אינו מובהק סטטיסטית, כלומר לאורך זמן שתי השיטות הראו תוצאות דומות.",
      ],
      how: [
        "בדרך כלל במעבדת הצנתורים, בהרדמה קלה (טשטוש) ולא בהרדמה מלאה.",
        "הצנתר נכנס דרך עורק במפשעה. הדמיה (רנטגן ואולטרסאונד) מכוונת את המסתם למקומו, ושם הוא נפתח בתוך המסתם הישן.",
        "כשעורקי המפשעה צרים מדי יש דרכי גישה אחרות, למשל גישה טרנס‑קבאלית.",
      ],
    },
    sources: [
      { label: "Mack MJ et al. PARTNER 3, NEJM 2019. Summary by the American College of Cardiology", url: "https://www.acc.org/latest-in-cardiology/clinical-trials/2019/03/15/18/29/partner-3" },
      { label: "PARTNER 3 five-year results, TCT 2023. American College of Cardiology", url: "https://www.acc.org/latest-in-cardiology/articles/2023/10/19/22/29/tues-5pm-combined-partner3-tct-2023" },
    ],
  },
  {
    slug: "transcaval-access",
    category: "structural",
    itemIndex: 1,
    en: {
      title: "Transcaval access: a route to TAVI when the leg arteries are too small",
      summary:
        "The catheter enters through a vein, crosses into the aorta, and the opening is sealed at the end with a small plug.",
      what: [
        "Most TAVI valves are delivered through the large artery in the groin. In some patients that artery is too narrow, calcified or twisted.",
        "In transcaval access the doctor enters through the large vein in the groin, makes a tiny controlled passage from that vein into the neighboring aorta, delivers the valve, and closes the passage with a small closure device.",
      ],
      who: ["Patients who need TAVI but cannot have it through the usual groin artery route."],
      replaces: [
        "Access through the chest: through a cut between the ribs into the tip of the heart, or into the aorta, which is a more invasive operation.",
      ],
      numbers: [
        "First large study, 100 high-risk patients who could not have the usual groin route (Journal of the American College of Cardiology, 2017):",
        "Successful access: 99 of 100 patients. Valve successfully implanted: 98 of 99.",
        "Life-threatening bleeding: 7%.",
        "Survival at 30 days: 92%. These were very high-risk patients (average predicted surgical risk 9.6%).",
      ],
      how: [
        "Done in the catheterization lab. The crossing from vein to aorta is made with a fine electrified wire under X-ray guidance.",
        "After the valve is in place, a closure device seals the small opening in the aorta.",
      ],
    },
    he: {
      title: "גישה טרנס‑קבאלית: דרך לבצע TAVI כשעורקי הרגליים צרים מדי",
      summary: "הצנתר נכנס דרך וריד, עובר אל אבי העורקים, ובסוף הפתח נסגר בפקק קטן.",
      what: [
        "רוב המסתמים ב‑TAVI מוחדרים דרך העורק הגדול במפשעה. אצל חלק מהמטופלים העורק הזה צר, מסוידן או מפותל מדי.",
        "בגישה טרנס‑קבאלית הרופא נכנס דרך הווריד הגדול במפשעה, יוצר מעבר זעיר ומבוקר מהווריד אל אבי העורקים הסמוך, מעביר את המסתם וסוגר את המעבר בהתקן סגירה קטן.",
      ],
      who: ["מטופלים שזקוקים ל‑TAVI אבל אי אפשר לבצע אותו אצלם דרך עורק המפשעה הרגיל."],
      replaces: [
        "גישה דרך בית החזה: חתך בין הצלעות אל קצה הלב או אל אבי העורקים, שהיא פעולה פולשנית יותר.",
      ],
      numbers: [
        "המחקר הגדול הראשון, 100 מטופלים בסיכון גבוה שלא יכלו לעבור את הגישה הרגילה (Journal of the American College of Cardiology, ‏2017):",
        "גישה מוצלחת: 99 מתוך 100. השתלת מסתם מוצלחת: 98 מתוך 99.",
        "דימום מסכן חיים: 7%.",
        "הישרדות אחרי 30 יום: 92%. מדובר במטופלים בסיכון גבוה מאוד (סיכון ניתוחי ממוצע צפוי של 9.6%).",
      ],
      how: [
        "מתבצע במעבדת הצנתורים. המעבר מהווריד לאבי העורקים נעשה בעזרת חוט דק מחושמל בהנחיית רנטגן.",
        "אחרי השתלת המסתם, התקן סגירה אוטם את הפתח הקטן באבי העורקים.",
      ],
    },
    sources: [
      { label: "Greenbaum AB et al. Transcaval access for TAVR, JACC 2017 (abstract)", url: "https://pesquisa.bvsalud.org/brasil/resource/pt/mdl-27989885" },
    ],
  },
  {
    slug: "basilica",
    category: "structural",
    itemIndex: 2,
    en: {
      title: "BASILICA: protecting the heart's arteries during valve replacement",
      summary:
        "Just before TAVI, a leaflet of the old valve is split with an electrified wire so it cannot block blood flow to the heart muscle.",
      what: [
        "When a new valve is opened inside an old one, the old leaflets are pushed aside. In some patients a pushed leaflet can cover the opening of a coronary artery, the artery that feeds the heart muscle itself.",
        "BASILICA splits that leaflet down the middle with a fine electrified wire, so it opens like a curtain instead of becoming a wall.",
      ],
      who: [
        "Patients who need TAVI, often inside a valve placed in an earlier surgery, when the CT scan shows a high risk of blocking a coronary artery.",
      ],
      replaces: [
        "For these patients the alternatives were a repeat open-heart operation, or TAVI with a high risk of a dangerous blockage.",
      ],
      numbers: [
        "Coronary blockage after TAVI is rare: about 0.7% overall and 2.3% when the valve is placed inside an old surgical valve. When it happens, about 41% of patients die within 30 days.",
        "BASILICA study, 30 patients (JACC: Cardiovascular Interventions, 2019):",
        "Leaflet successfully crossed: 35 of 37 leaflets (95%). Procedure success: 93%.",
        "No patient had a coronary blockage (100%).",
        "Alive at 30 days: 29 of 30. Stroke: 3 of 30, one of them disabling.",
      ],
      how: [
        "Done in the same session as TAVI, through blood vessels in the groin.",
        "A wire crosses the old leaflet, a short burst of electricity splits it, and then the new valve is implanted.",
      ],
    },
    he: {
      title: "BASILICA: הגנה על עורקי הלב בזמן החלפת מסתם",
      summary: "רגע לפני TAVI, עלה של המסתם הישן נחצה בחוט מחושמל כדי שלא יחסום את זרימת הדם לשריר הלב.",
      what: [
        "כשמסתם חדש נפתח בתוך מסתם ישן, העלים הישנים נדחקים הצידה. אצל חלק מהמטופלים עלה כזה עלול לכסות את פתח העורק הכלילי, העורק שמזין את שריר הלב עצמו.",
        "ב‑BASILICA חוצים את העלה לאורכו בחוט דק מחושמל, כך שהוא נפתח כמו וילון במקום להפוך לקיר.",
      ],
      who: [
        "מטופלים שזקוקים ל‑TAVI, לעיתים קרובות בתוך מסתם שהושתל בניתוח קודם, כשבדיקת CT מראה סיכון גבוה לחסימת עורק כלילי.",
      ],
      replaces: [
        "החלופות למטופלים אלה היו ניתוח לב פתוח חוזר, או TAVI עם סיכון גבוה לחסימה מסוכנת.",
      ],
      numbers: [
        "חסימה של עורק כלילי אחרי TAVI נדירה: כ‑0.7% באופן כללי, ו‑2.3% כשהמסתם מושתל בתוך מסתם ניתוחי ישן. כשהיא קורית, כ‑41% מהמטופלים נפטרים בתוך 30 יום.",
        "מחקר BASILICA, ‏30 מטופלים (JACC: Cardiovascular Interventions, ‏2019):",
        "חציית העלה הצליחה: 35 מתוך 37 עלים (95%). הצלחת הפעולה: 93%.",
        "אף מטופל לא סבל מחסימה של עורק כלילי (100%).",
        "בחיים אחרי 30 יום: 29 מתוך 30. שבץ: 3 מתוך 30, אחד מהם עם נכות.",
      ],
      how: [
        "מתבצע באותו טיפול עם ה‑TAVI, דרך כלי דם במפשעה.",
        "חוט חוצה את העלה הישן, זרם חשמלי קצר מפצל אותו, ולאחר מכן מושתל המסתם החדש.",
      ],
    },
    sources: [
      { label: "Khan JM et al. BASILICA trial, JACC: Cardiovascular Interventions 2019 (PubMed Central)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6669893" },
    ],
  },
  {
    slug: "sesame",
    category: "structural",
    itemIndex: 3,
    en: {
      title: "SESAME: making room inside the heart without surgery",
      summary:
        "A thickened wall of heart muscle is cut from inside with an electrified wire, opening a path for blood and making room for a new valve.",
      what: [
        "The wall between the two lower heart chambers (the septum) can be thick enough to narrow the path blood takes out of the heart. A new mitral valve implanted by catheter can narrow that path even further.",
        "SESAME uses a fine electrified wire, passed through blood vessels, to make a controlled cut along the inside of that wall so the path widens.",
      ],
      who: [
        "Mainly patients who need a catheter-based mitral valve replacement but whose outflow path is too narrow for it.",
        "Selected patients with hypertrophic cardiomyopathy (an inherited thickening of the heart muscle) who are not candidates for surgery.",
      ],
      replaces: [
        "Surgical myectomy: open-heart surgery to remove part of the thickened muscle. In some patients, alcohol septal ablation is another option.",
      ],
      numbers: [
        "First study, 76 patients (Journal of the American College of Cardiology, 2024):",
        "Technical success: 100%. Survived the procedure: 97.4%.",
        "In 11 patients with hypertrophic cardiomyopathy, the pressure blocking the outflow fell from 54 to 29 mmHg at rest.",
        "Complications: a hole in the septum 3.9%, a tear in the outer heart wall 3.9%, need for a pacemaker 5.3%.",
      ],
      numbersNote:
        "SESAME is new and done in a small number of centers. The authors state that its long-term benefit is not yet known.",
      how: [
        "Done in the catheterization lab through blood vessels in the groin, under imaging guidance.",
        "The wire is steered into the septum, electrified briefly, and pulled to score the muscle along its length.",
      ],
    },
    he: {
      title: "SESAME: יצירת מקום בתוך הלב בלי ניתוח",
      summary: "דופן מעובה של שריר הלב נחתכת מבפנים בחוט מחושמל, נפתח מעבר לדם ונוצר מקום למסתם חדש.",
      what: [
        "הדופן שבין שני חדרי הלב התחתונים (המחיצה) יכולה להיות עבה עד כדי היצרות של הדרך שבה הדם יוצא מהלב. מסתם מיטרלי חדש שמושתל בצנתור עלול להצר את הדרך הזאת עוד יותר.",
        "ב‑SESAME מעבירים חוט דק מחושמל דרך כלי הדם, ויוצרים חתך מבוקר לאורך הצד הפנימי של הדופן כדי להרחיב את המעבר.",
      ],
      who: [
        "בעיקר מטופלים שזקוקים להחלפת מסתם מיטרלי בצנתור, אבל דרך היציאה מהלב צרה מדי בשביל זה.",
        "מטופלים נבחרים עם קרדיומיופתיה היפרטרופית (עיבוי תורשתי של שריר הלב) שאינם מתאימים לניתוח.",
      ],
      replaces: [
        "כריתה ניתוחית של חלק מהשריר המעובה (מיאקטומיה) בניתוח לב פתוח. אצל חלק מהמטופלים, הזרקת אלכוהול למחיצה היא אפשרות נוספת.",
      ],
      numbers: [
        "המחקר הראשון, 76 מטופלים (Journal of the American College of Cardiology, ‏2024):",
        "הצלחה טכנית: 100%. שרדו את הפעולה: 97.4%.",
        "ב‑11 מטופלים עם קרדיומיופתיה היפרטרופית, הלחץ שחוסם את היציאה ירד מ‑54 ל‑29 מ״מ כספית במנוחה.",
        "סיבוכים: חור במחיצה 3.9%, קרע בדופן החיצונית של הלב 3.9%, צורך בקוצב 5.3%.",
      ],
      numbersNote: "SESAME היא שיטה חדשה שמבוצעת במספר קטן של מרכזים. החוקרים כותבים שהתועלת שלה לטווח ארוך עדיין אינה ידועה.",
      how: [
        "מתבצע במעבדת הצנתורים דרך כלי דם במפשעה, בהנחיית הדמיה.",
        "החוט מכוון אל תוך המחיצה, מחושמל לרגע ונמשך כדי לחרוץ את השריר לאורכו.",
      ],
    },
    sources: [
      { label: "Greenbaum AB et al. SESAME, JACC 2024. Journal scan by the American College of Cardiology", url: "https://www.acc.org/latest-in-cardiology/journal-scans/2024/04/03/16/38/transcatheter-myotomy-to-reduce" },
      { label: "NIH Intramural Research Program: Open SESAME", url: "https://irp.nih.gov/accomplishments/open-sesame-heart-surgery-without-the-surgery" },
    ],
  },
  {
    slug: "mitraclip-teer",
    category: "structural",
    itemIndex: 5,
    en: {
      title: "MitraClip (TEER): fixing a leaking mitral valve with a clip",
      summary:
        "A small clip, delivered through a vein in the groin, joins the two leaflets of a leaking mitral valve so less blood flows backward.",
      what: [
        "The mitral valve separates the left upper and lower chambers of the heart. When it does not close fully, blood leaks backward with every beat (mitral regurgitation). This causes breathlessness and heart failure.",
        "In TEER (transcatheter edge-to-edge repair) a clip is attached to the edges of both leaflets, holding them together at the point of the leak.",
      ],
      who: [
        "Patients with severe mitral regurgitation and symptoms, especially those at high risk for surgery.",
        "Patients with heart failure whose valve leaks because the heart is enlarged, and who still have symptoms despite full medical treatment.",
      ],
      replaces: [
        "Open-heart mitral valve repair or replacement. For heart failure patients in the COAPT trial, the comparison was medicines alone.",
      ],
      numbers: [
        "COAPT trial, 614 heart failure patients (New England Journal of Medicine, 2018), clip plus medicines vs medicines alone, over two years:",
        "Hospitalized for heart failure: 35.8% vs 67.9%.",
        "Death: 29.1% vs 46.1%.",
        "Free of device-related complications at one year: 96.6%.",
      ],
      how: [
        "Usually under general anesthesia. The catheter enters through a vein in the groin and crosses to the left side of the heart.",
        "Ultrasound through the esophagus guides the clip into position. One or more clips may be placed.",
      ],
    },
    he: {
      title: "MitraClip ‏(TEER): תיקון דליפה במסתם המיטרלי בעזרת תפס",
      summary: "תפס קטן, שמוחדר דרך וריד במפשעה, מחבר את שני עלי המסתם הדולף כך שפחות דם זורם אחורה.",
      what: [
        "המסתם המיטרלי מפריד בין החדר העליון לחדר התחתון בצד שמאל של הלב. כשהוא לא נסגר עד הסוף, דם דולף אחורה בכל פעימה (אי ספיקה מיטרלית). זה גורם לקוצר נשימה ולאי ספיקת לב.",
        "ב‑TEER (תיקון קצה לקצה בצנתור) מצמידים תפס לשולי שני העלים ומחזיקים אותם יחד במקום הדליפה.",
      ],
      who: [
        "מטופלים עם אי ספיקה מיטרלית קשה ותסמינים, במיוחד אלה שבסיכון גבוה לניתוח.",
        "מטופלים עם אי ספיקת לב שהמסתם שלהם דולף בגלל הגדלה של הלב, ושעדיין סובלים מתסמינים למרות טיפול תרופתי מלא.",
      ],
      replaces: [
        "תיקון או החלפה של המסתם המיטרלי בניתוח לב פתוח. במחקר COAPT, אצל חולי אי ספיקת לב, ההשוואה הייתה לטיפול בתרופות בלבד.",
      ],
      numbers: [
        "מחקר COAPT, ‏614 חולי אי ספיקת לב (New England Journal of Medicine, ‏2018), תפס יחד עם תרופות לעומת תרופות בלבד, לאורך שנתיים:",
        "אשפוז בגלל אי ספיקת לב: 35.8% לעומת 67.9%.",
        "מוות: 29.1% לעומת 46.1%.",
        "ללא סיבוכים הקשורים להתקן אחרי שנה: 96.6%.",
      ],
      how: [
        "בדרך כלל בהרדמה כללית. הצנתר נכנס דרך וריד במפשעה ועובר לצד השמאלי של הלב.",
        "אולטרסאונד דרך הוושט מכוון את התפס למקומו. אפשר להשתיל תפס אחד או יותר.",
      ],
    },
    sources: [
      { label: "Stone GW et al. COAPT, NEJM 2018. Summary by the American College of Cardiology", url: "https://www.acc.org/latest-in-cardiology/clinical-trials/2018/09/21/20/12/coapt" },
    ],
  },
  {
    slug: "pfo-asd-closure",
    category: "structural",
    itemIndex: 7,
    en: {
      title: "PFO and ASD closure: sealing a hole between the heart's upper chambers",
      summary:
        "A small folding device, delivered through a vein, closes an opening between the two upper chambers of the heart.",
      what: [
        "A PFO (patent foramen ovale) is a small flap-like opening between the two upper heart chambers that normally closes after birth but stays open in some adults. An ASD (atrial septal defect) is a true hole in the same wall.",
        "Through such an opening a small clot can pass from the right side of the heart to the left and travel to the brain. A large ASD can also overload the right side of the heart.",
        "Closure places a device made of two small discs on both sides of the opening, sealing it. Heart tissue grows over the device with time.",
      ],
      who: [
        "PFO: mainly younger adults who had a stroke for which no other cause was found.",
        "ASD: patients whose hole is large enough to strain the heart.",
      ],
      replaces: [
        "For PFO: long-term blood-thinning medication alone. For ASD: open-heart surgery to close the hole with a patch.",
      ],
      numbers: [
        "CLOSE trial, 663 patients aged 16 to 60 after a stroke linked to a PFO, followed for about 5.3 years (New England Journal of Medicine, 2017):",
        "Repeat stroke: 0 patients after closure vs 14 patients on antiplatelet medication alone.",
        "New irregular heartbeat (atrial fibrillation) was more common after closure: 4.6% vs 0.9%.",
      ],
      how: [
        "Done in the catheterization lab through a vein in the groin, guided by X-ray and ultrasound.",
        "The device is folded inside the catheter, opened across the hole and released.",
      ],
    },
    he: {
      title: "סגירת PFO ו‑ASD: איטום פתח בין חדרי הלב העליונים",
      summary: "התקן קטן ומתקפל, שמוחדר דרך וריד, סוגר פתח בין שני החדרים העליונים של הלב.",
      what: [
        "PFO ‏(פורמן אובלה פתוח) הוא פתח קטן דמוי דש בין שני החדרים העליונים של הלב. בדרך כלל הוא נסגר אחרי הלידה, אבל אצל חלק מהמבוגרים הוא נשאר פתוח. ASD ‏(פגם במחיצה בין העליות) הוא חור של ממש באותה דופן.",
        "דרך פתח כזה קריש דם קטן יכול לעבור מהצד הימני של הלב לשמאלי ולהגיע למוח. ASD גדול יכול גם להעמיס על הצד הימני של הלב.",
        "בסגירה מציבים התקן שבנוי משתי דסקיות קטנות משני צידי הפתח, והוא אוטם אותו. עם הזמן רקמת הלב גדלה מעל ההתקן.",
      ],
      who: [
        "PFO: בעיקר מבוגרים צעירים יחסית שעברו שבץ שלא נמצאה לו סיבה אחרת.",
        "ASD: מטופלים שהחור שלהם גדול מספיק כדי להעמיס על הלב.",
      ],
      replaces: [
        "ב‑PFO: טיפול ממושך בתרופות לדילול דם בלבד. ב‑ASD: ניתוח לב פתוח לסגירת החור בטלאי.",
      ],
      numbers: [
        "מחקר CLOSE, ‏663 מטופלים בגילי 16 עד 60 אחרי שבץ שקשור ל‑PFO, במעקב של כ‑5.3 שנים (New England Journal of Medicine, ‏2017):",
        "שבץ חוזר: 0 מטופלים אחרי סגירה לעומת 14 מטופלים שקיבלו תרופות נוגדות טסיות בלבד.",
        "הפרעת קצב חדשה (פרפור פרוזדורים) הייתה שכיחה יותר אחרי סגירה: 4.6% לעומת 0.9%.",
      ],
      how: [
        "מתבצע במעבדת הצנתורים דרך וריד במפשעה, בהנחיית רנטגן ואולטרסאונד.",
        "ההתקן מקופל בתוך הצנתר, נפתח משני צידי החור ומשוחרר.",
      ],
    },
    sources: [
      { label: "Mas JL et al. CLOSE, NEJM 2017. Summary by the American College of Cardiology", url: "https://www.acc.org/latest-in-cardiology/clinical-trials/2017/09/14/11/45/close" },
    ],
  },
  {
    slug: "laao-watchman",
    category: "structural",
    itemIndex: 8,
    en: {
      title: "Left atrial appendage closure (Watchman): stroke prevention without lifelong blood thinners",
      summary:
        "A small plug seals the pouch in the heart where most clots form in atrial fibrillation.",
      what: [
        "In atrial fibrillation, an irregular heartbeat, blood can pool and clot in a small pouch of the left upper chamber called the left atrial appendage. A clot that leaves the heart can cause a stroke.",
        "Closure places a small umbrella-like device at the mouth of the pouch, sealing it off.",
      ],
      who: [
        "Patients with atrial fibrillation who are at risk of stroke but cannot safely take blood thinners for the long term, for example because of serious bleeding.",
      ],
      replaces: ["Lifelong blood-thinning medication (anticoagulants)."],
      numbers: [
        "Combined five-year results of the PROTECT AF and PREVAIL trials, 1,114 patients, device vs warfarin (Journal of the American College of Cardiology, 2017):",
        "Strokes caused by bleeding in the brain: about 80% fewer with the device.",
        "Significantly fewer disabling or fatal strokes, fewer deaths from heart or unexplained causes, fewer deaths overall, and less major bleeding.",
        "The overall rate of stroke or clots elsewhere in the body was similar in both groups.",
      ],
      how: [
        "Done in the catheterization lab, usually under general anesthesia, through a vein in the groin.",
        "The catheter crosses to the left side of the heart, and the device is opened at the mouth of the appendage under ultrasound guidance.",
      ],
    },
    he: {
      title: "סגירת הזיז העלייתי השמאלי (Watchman): מניעת שבץ בלי תרופות לדילול דם לכל החיים",
      summary: "פקק קטן אוטם את הכיס בלב שבו נוצרים רוב הקרישים בפרפור פרוזדורים.",
      what: [
        "בפרפור פרוזדורים, הפרעת קצב שבה הלב פועם באופן לא סדיר, הדם עלול לעמוד ולהיקרש בכיס קטן בעלייה השמאלית שנקרא הזיז העלייתי השמאלי. קריש שיוצא מהלב עלול לגרום לשבץ.",
        "בסגירה מציבים התקן קטן דמוי מטרייה בפתח הכיס, והוא אוטם אותו.",
      ],
      who: [
        "מטופלים עם פרפור פרוזדורים שנמצאים בסיכון לשבץ, אבל אינם יכולים לקחת תרופות לדילול דם לאורך זמן בבטחה, למשל בגלל דימומים קשים.",
      ],
      replaces: ["טיפול לכל החיים בתרופות לדילול דם (נוגדי קרישה)."],
      numbers: [
        "תוצאות משולבות לחמש שנים של מחקרי PROTECT AF ו‑PREVAIL, ‏1,114 מטופלים, התקן לעומת קומדין (Journal of the American College of Cardiology, ‏2017):",
        "שבץ שנגרם מדימום במוח: כ‑80% פחות עם ההתקן.",
        "פחות שבץ עם נכות או שבץ קטלני, פחות מוות מסיבות לבביות או לא מוסברות, פחות מוות מכל סיבה ופחות דימומים משמעותיים, וכל ההבדלים מובהקים.",
        "השיעור הכולל של שבץ או קרישים במקומות אחרים בגוף היה דומה בשתי הקבוצות.",
      ],
      how: [
        "מתבצע במעבדת הצנתורים, בדרך כלל בהרדמה כללית, דרך וריד במפשעה.",
        "הצנתר עובר לצד השמאלי של הלב, וההתקן נפתח בפתח הזיז בהנחיית אולטרסאונד.",
      ],
    },
    sources: [
      { label: "Reddy VY et al. PROTECT AF and PREVAIL five-year results, JACC 2017. American College of Cardiology", url: "https://www.acc.org/latest-in-cardiology/articles/2017/10/27/13/34/thurs-1130am-prevail-tct-2017" },
    ],
  },
  {
    slug: "coronary-angiography",
    category: "diagnostic",
    itemIndex: 0,
    en: {
      title: "Coronary angiography: an X-ray map of the heart's arteries",
      summary:
        "Contrast dye is injected through a thin tube into the arteries of the heart, so narrowings show clearly on X-ray.",
      what: [
        "The coronary arteries carry blood to the heart muscle. Angiography (also called cardiac catheterization) shows whether they are narrowed or blocked, where, and how badly.",
        "A catheter is guided from the wrist or groin to the openings of the coronary arteries. A small amount of contrast dye makes them visible on X-ray.",
      ],
      who: [
        "People with chest pain or shortness of breath suspected to come from the heart, an abnormal stress test, or a heart attack.",
      ],
      replaces: [
        "Angiography is a test, not a treatment. It remains the reference test for seeing the coronary arteries, and when a narrowing is found it can often be treated with a stent in the same session.",
      ],
      numbers: [
        "Review of the risks of coronary angiography (published in PubMed Central):",
        "Major complications: under 2%.",
        "Death: 0.08%. Stroke: 0.07%.",
        "Access through the wrist (radial artery) lowers the risk of bleeding compared with the groin.",
      ],
      how: [
        "Local anesthetic at the wrist or groin. The patient is awake.",
        "The catheter is advanced to the heart, dye is injected, and X-ray images are recorded from several angles.",
      ],
    },
    he: {
      title: "צנתור אבחנתי: מפת רנטגן של עורקי הלב",
      summary: "חומר ניגוד מוזרק דרך צינורית דקה לעורקי הלב, וכך היצרויות נראות בבירור ברנטגן.",
      what: [
        "העורקים הכליליים מספקים דם לשריר הלב. צנתור אבחנתי (אנגיוגרפיה) מראה אם הם מוצרים או חסומים, איפה ובאיזו מידה.",
        "צנתר מוכנס מפרק כף היד או מהמפשעה אל פתחי העורקים הכליליים. כמות קטנה של חומר ניגוד הופכת אותם לנראים ברנטגן.",
      ],
      who: [
        "אנשים עם כאבים בחזה או קוצר נשימה שמקורם בלב לפי החשד, עם מבחן מאמץ חריג, או אחרי התקף לב.",
      ],
      replaces: [
        "צנתור אבחנתי הוא בדיקה ולא טיפול. הוא נשאר בדיקת הייחוס לראיית העורקים הכליליים, וכשמתגלה היצרות אפשר לעיתים קרובות לטפל בה בתומכן (סטנט) באותו טיפול.",
      ],
      numbers: [
        "סקירה על הסיכונים של צנתור אבחנתי (פורסמה ב‑PubMed Central):",
        "סיבוכים משמעותיים: פחות מ‑2%.",
        "מוות: 0.08%. שבץ: 0.07%.",
        "גישה דרך פרק כף היד (העורק הרדיאלי) מפחיתה את הסיכון לדימום בהשוואה למפשעה.",
      ],
      how: [
        "הרדמה מקומית בפרק כף היד או במפשעה. המטופל ער.",
        "הצנתר מתקדם אל הלב, מוזרק חומר ניגוד ותמונות רנטגן מצולמות מכמה זוויות.",
      ],
    },
    sources: [
      { label: "Tavakol M et al. Risks and complications of coronary angiography: a comprehensive review, Global Journal of Health Science 2012 (PubMed Central)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4777042/" },
    ],
  },
  {
    slug: "ffr-ifr",
    category: "diagnostic",
    itemIndex: 2,
    en: {
      title: "FFR and iFR: measuring whether a narrowing really matters",
      summary:
        "A pressure wire measures how much a narrowing actually limits blood flow, so stents go only where they help.",
      what: [
        "On an X-ray, a moderate narrowing can look worse or better than it really is. FFR (fractional flow reserve) and iFR (instantaneous wave-free ratio) measure the blood pressure before and after the narrowing with a very thin wire.",
        "If the pressure drops enough, the narrowing limits blood flow and treatment helps. If not, the artery can usually be left without a stent.",
      ],
      who: ["Patients whose angiogram shows narrowings of uncertain importance."],
      replaces: ["Deciding on a stent by how the narrowing looks on X-ray alone."],
      numbers: [
        "FAME trial, 1,005 patients with narrowings in several arteries (New England Journal of Medicine, 2009), stenting guided by FFR vs by X-ray alone:",
        "Death, heart attack or need for a repeat procedure within one year: 13.2% vs 18.3%.",
        "Fewer stents per patient: 1.9 vs 2.7.",
        "Less contrast dye: 272 vs 302 mL. The procedure did not take longer.",
      ],
      how: [
        "Done during angiography. The pressure wire is passed beyond the narrowing and readings are taken in a few minutes.",
        "FFR uses a medication to increase blood flow during the reading. iFR measures at rest, without that medication.",
      ],
    },
    he: {
      title: "FFR ו‑iFR: מדידה שקובעת אם היצרות באמת משמעותית",
      summary: "חוט מדידת לחץ בודק כמה היצרות באמת מגבילה את זרימת הדם, כך שתומכנים מושתלים רק היכן שהם עוזרים.",
      what: [
        "בצילום רנטגן, היצרות בינונית יכולה להיראות חמורה יותר או פחות ממה שהיא באמת. FFR ו‑iFR מודדים את לחץ הדם לפני ההיצרות ואחריה בעזרת חוט דק מאוד.",
        "אם הלחץ יורד מספיק, ההיצרות מגבילה את זרימת הדם וטיפול יעזור. אם לא, בדרך כלל אפשר להשאיר את העורק בלי תומכן.",
      ],
      who: ["מטופלים שהצנתור שלהם מראה היצרויות שחשיבותן אינה ברורה."],
      replaces: ["החלטה על תומכן לפי מראה ההיצרות ברנטגן בלבד."],
      numbers: [
        "מחקר FAME, ‏1,005 מטופלים עם היצרויות בכמה עורקים (New England Journal of Medicine, ‏2009), השתלת תומכנים לפי FFR לעומת לפי רנטגן בלבד:",
        "מוות, התקף לב או צורך בפעולה חוזרת בתוך שנה: 13.2% לעומת 18.3%.",
        "פחות תומכנים למטופל: 1.9 לעומת 2.7.",
        "פחות חומר ניגוד: 272 לעומת 302 מ״ל. משך הפעולה לא התארך.",
      ],
      how: [
        "מתבצע במהלך הצנתור. חוט הלחץ מועבר אל מעבר להיצרות והמדידה נמשכת דקות ספורות.",
        "ב‑FFR נותנים תרופה שמגבירה את זרימת הדם בזמן המדידה. ב‑iFR המדידה נעשית במנוחה, בלי התרופה.",
      ],
    },
    sources: [
      { label: "Tonino PA et al. FAME, NEJM 2009. Summary by the American College of Cardiology", url: "https://www.acc.org/latest-in-cardiology/clinical-trials/2010/02/23/19/06/fame" },
    ],
  },
  {
    slug: "drug-eluting-stent",
    category: "coronary",
    itemIndex: 0,
    en: {
      title: "Drug-eluting stent (PCI): opening a narrowed heart artery",
      summary:
        "A balloon opens the narrowed artery and a tiny mesh tube coated with medicine stays in place to keep it open.",
      what: [
        "PCI (percutaneous coronary intervention) treats a narrowed or blocked coronary artery from the inside. A balloon is inflated at the narrowing, and a stent, a small metal mesh tube, is left to hold the artery open.",
        "A drug-eluting stent slowly releases medicine that keeps scar tissue from growing inside it and narrowing the artery again.",
      ],
      who: [
        "Patients whose narrowed coronary arteries cause chest pain or limit daily life, and patients having a heart attack, when opening the artery quickly saves heart muscle.",
      ],
      replaces: [
        "For many patients, coronary bypass surgery. The choice between a stent and bypass depends on the number and pattern of narrowings and is made by the heart team.",
        "It also replaced older methods: a balloon alone and stents without medicine, both of which narrowed again much more often.",
      ],
      numbers: [
        "Rate of the artery narrowing again (review of stent studies, 2012):",
        "Balloon alone: about 32%. Bare-metal stent: about 22%. Drug-eluting stent: about 3.2% to 3.4%.",
        "In the SIRIUS trial, narrowing inside the stent at 9 months: 3% with a drug-eluting stent vs 35% with a bare-metal stent.",
      ],
      how: [
        "Usually done in the same way as angiography, through the wrist or groin, with local anesthetic. The patient is awake.",
        "A thin wire crosses the narrowing, the balloon and stent are advanced over it, and the stent is expanded against the artery wall.",
      ],
    },
    he: {
      title: "תומכן מצופה תרופה (PCI): פתיחת עורק לב מוצר",
      summary: "בלון פותח את העורק המוצר, וצינורית רשת זעירה מצופה תרופה נשארת במקום ושומרת עליו פתוח.",
      what: [
        "PCI ‏(צנתור טיפולי בעורקים הכליליים) מטפל בעורק לב מוצר או חסום מבפנים. מנפחים בלון במקום ההיצרות, ומשאירים תומכן (סטנט), צינורית קטנה של רשת מתכת, שמחזיק את העורק פתוח.",
        "תומכן מצופה תרופה משחרר לאט תרופה שמונעת מרקמת צלקת לגדול בתוכו ולהצר שוב את העורק.",
      ],
      who: [
        "מטופלים שהיצרות בעורקי הלב גורמת להם לכאבים בחזה או מגבילה את חיי היום יום, ומטופלים בזמן התקף לב, כשפתיחה מהירה של העורק מצילה שריר לב.",
      ],
      replaces: [
        "אצל מטופלים רבים, ניתוח מעקפים. הבחירה בין תומכן למעקפים תלויה במספר ההיצרויות ובמיקומן, וההחלטה מתקבלת על ידי צוות הלב.",
        "הוא החליף גם שיטות ישנות יותר: בלון בלבד ותומכנים ללא תרופה, ששתיהן הובילו להיצרות חוזרת לעיתים קרובות הרבה יותר.",
      ],
      numbers: [
        "שיעור ההיצרות החוזרת של העורק (סקירה של מחקרי תומכנים, 2012):",
        "בלון בלבד: כ‑32%. תומכן מתכת ללא תרופה: כ‑22%. תומכן מצופה תרופה: כ‑3.2% עד 3.4%.",
        "במחקר SIRIUS, היצרות בתוך התומכן אחרי 9 חודשים: 3% בתומכן מצופה תרופה לעומת 35% בתומכן ללא תרופה.",
      ],
      how: [
        "בדרך כלל באותה דרך כמו צנתור אבחנתי, דרך פרק כף היד או המפשעה, בהרדמה מקומית. המטופל ער.",
        "חוט דק חוצה את ההיצרות, הבלון והתומכן מתקדמים עליו, והתומכן נפתח ונצמד לדופן העורק.",
      ],
    },
    sources: [
      { label: "Townsend JC et al. Everolimus-eluting stents in interventional cardiology, Vascular Health and Risk Management 2012 (PubMed Central)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3402052" },
    ],
  },
];

export function getArticle(slug: string) {
  return procedureArticles.find((a) => a.slug === slug);
}

export function getArticleFor(category: ProcedureArticle["category"], itemIndex: number) {
  return procedureArticles.find((a) => a.category === category && a.itemIndex === itemIndex);
}
