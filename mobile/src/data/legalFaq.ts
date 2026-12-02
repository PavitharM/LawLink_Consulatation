/**
 * Predefined questions and answers for the LawLink legal assistant.
 *
 * General information about Sri Lankan law, written for laypeople. It is not legal
 * advice: every answer closes by pointing to a verified lawyer for the person's own facts.
 *
 * Copy of frontend/src/data/legalFaq.js (the web app's version); change both together.
 */

export const DISCLAIMER =
  'General information about Sri Lankan law, not legal advice. For your own situation, speak to a verified lawyer.';

export const GREETING =
  "Hello! I'm the LawLink legal assistant. Pick a topic below, or type a question, and I'll share general information about Sri Lankan law.";

export const FALLBACK =
  "I don't have a ready answer for that one. Try one of the topics below, or file a complaint so a verified lawyer can look at your situation.";

export type FaqQuestion = { id: string; q: string; keywords: string[]; a: string[] };
export type FaqTopic = { id: string; label: string; questions: FaqQuestion[] };
export type MatchedQuestion = FaqQuestion & { topicId: string };

export const topics: FaqTopic[] = [
  {
    id: 'family',
    label: 'Family Law',
    questions: [
      {
        id: 'family-divorce',
        q: 'How do I get a divorce in Sri Lanka?',
        keywords: ['divorce', 'separation', 'marriage', 'husband', 'wife', 'spouse'],
        a: [
          'Under the general law, a divorce is granted by the District Court. The main grounds are adultery, malicious desertion, and incurable impotence at the time of marriage. A divorce can also follow a long separation, including a separation order that has run for the required period.',
          'Muslim marriages are dissolved by a Quazi under the Muslim Marriage and Divorce Act, and Kandyan marriages have their own procedure.',
          'A family lawyer can tell you which law applies to you and what evidence you will need.',
        ],
      },
      {
        id: 'family-maintenance',
        q: 'How can I claim maintenance for my child?',
        keywords: ['maintenance', 'child', 'support', 'alimony', 'children', 'father', 'mother', 'son', 'daughter', 'ex', 'neglect'],
        a: [
          'Under the Maintenance Act No. 37 of 1999, a parent who neglects or refuses to support a child can be ordered to pay a monthly allowance. Spouses and, in some cases, elderly parents can claim too.',
          'Apply to the Magistrate’s Court for the area where you or the child live. Bring the birth certificate and any proof of the other parent’s income.',
        ],
      },
      {
        id: 'family-custody',
        q: 'Who gets custody of the children after separation?',
        keywords: ['custody', 'guardian', 'guardianship', 'visitation', 'access', 'kids'],
        a: [
          'The court decides custody based on the best interests of the child. It looks at the child’s age, welfare, schooling and who has been caring for them. Neither parent has an automatic right.',
          'The parent without custody is usually given access (visitation). Custody orders can be changed later if circumstances change.',
        ],
      },
      {
        id: 'family-age',
        q: 'What is the legal age of marriage?',
        keywords: ['age', 'marry', 'minor', 'underage', 'eighteen', '18'],
        a: [
          'Under the general law (the Marriage Registration Ordinance), both parties must be at least 18 years old. Kandyan law also follows this age.',
          'Different rules apply to marriages under the Muslim Marriage and Divorce Act.',
        ],
      },
    ],
  },
  {
    id: 'property',
    label: 'Property & Land',
    questions: [
      {
        id: 'property-deed',
        q: 'How do I legally transfer land?',
        keywords: ['land', 'deed', 'transfer', 'buy', 'sell', 'notary', 'gift', 'registry'],
        a: [
          'Under the Prevention of Frauds Ordinance, a sale, gift or mortgage of land must be in writing and signed before a notary and two witnesses. Otherwise it is not legally valid.',
          'The deed should then be registered at the Land Registry for the area. Before you buy, have a lawyer check the title (usually going back 30 years) and the survey plan.',
        ],
      },
      {
        id: 'property-prescription',
        q: 'Can someone claim my land by living on it?',
        keywords: ['prescription', 'possession', 'encroach', 'encroachment', 'squatter', 'occupy', 'boundary', 'wall', 'fence', 'neighbour', 'neighbor'],
        a: [
          'Yes. Under the Prescription Ordinance, a person who has possessed land undisturbed and adversely to the owner for 10 years can claim title by prescription.',
          'Do not let an encroachment drag on. Act early through a written demand, a Mediation Board, or a District Court action. A boundary dispute that threatens the peace can also go before the Primary Court.',
        ],
      },
      {
        id: 'property-tenant',
        q: 'Can my landlord evict me?',
        keywords: ['landlord', 'tenant', 'rent', 'evict', 'eviction', 'lease', 'house'],
        a: [
          'It depends on the premises and the agreement. Some premises are protected by the Rent Act No. 7 of 1972, which allows eviction only on grounds such as unpaid rent or the landlord’s reasonable need. Other tenancies mostly follow the lease terms.',
          'A landlord generally needs a court order to evict you. Cutting off water or electricity, or changing the locks, is not a lawful substitute.',
        ],
      },
      {
        id: 'property-will',
        q: 'How do I make a valid will?',
        keywords: ['will', 'wills', 'inheritance', 'inherit', 'estate', 'testament', 'succession', 'death', 'died'],
        a: [
          'Under the Wills Ordinance, a will must be in writing and signed by you. It must be attested either by five witnesses, or by a notary and two witnesses, all present together.',
          'After death, the will is proved in the District Court through a testamentary action. If there is no will, the property passes under the rules of intestate succession that apply to the deceased.',
        ],
      },
    ],
  },
  {
    id: 'labour',
    label: 'Employment',
    questions: [
      {
        id: 'labour-dismissal',
        q: 'What can I do if I was unfairly dismissed?',
        keywords: ['dismissed', 'fired', 'terminated', 'termination', 'dismissal', 'job', 'sacked'],
        a: [
          'You can apply to a Labour Tribunal within six months of the termination. The Tribunal can order reinstatement or compensation.',
          'If you were dismissed for a non-disciplinary reason, such as redundancy, the Termination of Employment of Workmen (Special Provisions) Act may apply. It requires the employer to get your consent or the approval of the Commissioner General of Labour.',
          'Keep your appointment letter, payslips and termination letter.',
        ],
      },
      {
        id: 'labour-epf',
        q: 'How much EPF and ETF should my employer pay?',
        keywords: ['epf', 'etf', 'provident', 'trust', 'fund', 'contribution', 'salary', 'pension'],
        a: [
          'EPF: you contribute 8% of your gross earnings and your employer contributes at least 12%. ETF: your employer alone pays 3%.',
          'If your employer is not paying, complain to the nearest Labour Office. You can check your EPF balance with the Central Bank’s EPF department.',
        ],
      },
      {
        id: 'labour-gratuity',
        q: 'Am I entitled to gratuity?',
        keywords: ['gratuity', 'resign', 'resignation', 'retire', 'retirement', 'leaving'],
        a: [
          'Under the Payment of Gratuity Act No. 12 of 1983, if your employer has 15 or more workers and you have at least five years of continuous service, you are entitled to gratuity when you leave. This applies whether you resign, retire or are dismissed.',
          'It is calculated at half a month’s salary (based on your last salary) for each completed year of service, and must be paid within 30 days.',
        ],
      },
      {
        id: 'labour-maternity',
        q: 'How much maternity leave am I entitled to?',
        keywords: ['maternity', 'pregnant', 'pregnancy', 'baby', 'leave', 'birth'],
        a: [
          'For the first and second child, women employees are entitled to 84 working days of paid maternity leave. Shop and office workers have this right under the Shop and Office Employees Act, and most other workers under the Maternity Benefits Ordinance.',
          'An employer may not dismiss you because you are pregnant or on maternity leave.',
        ],
      },
    ],
  },
  {
    id: 'criminal',
    label: 'Police & Criminal',
    questions: [
      {
        id: 'criminal-arrest',
        q: 'What are my rights if I am arrested?',
        keywords: ['arrest', 'arrested', 'police', 'custody', 'detained', 'detention', 'rights'],
        a: [
          'Under Article 13 of the Constitution, you must be told the reason for your arrest. You must be produced before a Magistrate within 24 hours, not counting travel time. You may not be tortured or treated inhumanely.',
          'You may ask to contact a lawyer and a family member. If your fundamental rights are violated, you can petition the Supreme Court within one month.',
        ],
      },
      {
        id: 'criminal-bail',
        q: 'How does bail work?',
        keywords: ['bail', 'remand', 'release', 'jail', 'prison'],
        a: [
          'Under the Bail Act No. 30 of 1997, bail is the rule and refusal is the exception. The court can refuse bail only on specific grounds, such as a risk that the suspect will flee, interfere with witnesses or reoffend.',
          'For some serious offences, bail is decided by the High Court, and special laws may restrict it. A lawyer can apply for bail on your behalf.',
        ],
      },
      {
        id: 'criminal-complaint',
        q: 'How do I make a police complaint?',
        keywords: ['complaint', 'report', 'station', 'crime', 'theft', 'assault', 'fir'],
        a: [
          'Go to the police station for the area where the incident happened and give a statement. Make sure it is recorded, and ask for the complaint number (CIB or RIB) as proof.',
          'If the police do not act, you can complain to a senior officer, the National Police Commission or the Human Rights Commission. You can also file a private plaint in the Magistrate’s Court.',
        ],
      },
      {
        id: 'criminal-cyber',
        q: 'What can I do about online harassment or fraud?',
        keywords: ['online', 'cyber', 'harassment', 'facebook', 'scam', 'fraud', 'hacked', 'social', 'media'],
        a: [
          'Report it to the Sri Lanka Police Cyber Crime Division, or to Sri Lanka CERT for help with hacked accounts. Keep screenshots, links, usernames and transaction records.',
          'Online harassment, hacking and fraud are offences under laws such as the Computer Crimes Act and the Penal Code. A lawyer can also advise you on civil remedies.',
        ],
      },
    ],
  },
  {
    id: 'consumer',
    label: 'Consumer & Money',
    questions: [
      {
        id: 'consumer-defect',
        q: 'I bought a faulty product. What are my rights?',
        keywords: ['faulty', 'defective', 'product', 'refund', 'warranty', 'shop', 'consumer', 'overcharged', 'broken', 'damaged', 'bought', 'purchase', 'phone', 'seller'],
        a: [
          'Under the Consumer Affairs Authority Act No. 9 of 2003, you can complain to the Consumer Affairs Authority (CAA) about defective goods, poor services, overcharging or misleading claims. Their hotline is 1977.',
          'Keep the receipt and the warranty card. The CAA can order a replacement, a repair or a refund.',
        ],
      },
      {
        id: 'consumer-cheque',
        q: 'Someone gave me a cheque that bounced. What can I do?',
        keywords: ['cheque', 'bounced', 'dishonoured', 'loan', 'debt', 'money', 'owe', 'recover'],
        a: [
          'You can sue to recover the money in the District Court. Under the Debt Recovery (Special Provisions) Act, a dishonoured cheque can also be an offence for which the issuer is prosecuted.',
          'Send a letter of demand through a lawyer first. Keep the cheque and the bank’s return memo.',
        ],
      },
      {
        id: 'consumer-mediation',
        q: 'Do I have to go to a Mediation Board before court?',
        keywords: ['mediation', 'board', 'settle', 'settlement', 'dispute', 'small'],
        a: [
          'For many smaller-value civil disputes and certain minor offences, yes. Under the Mediation Boards Act, these must first go to the Community Mediation Board for your area.',
          'If mediation fails, the Board issues a certificate of non-settlement, and you can then file the case in court.',
        ],
      },
      {
        id: 'consumer-contract',
        q: 'Does a contract have to be in writing?',
        keywords: ['contract', 'agreement', 'written', 'verbal', 'oral', 'sign', 'business'],
        a: [
          'Many contracts are valid even if made orally, but they are much harder to prove. Some contracts must be in writing, including contracts about land, which must also be notarially executed, and guarantees.',
          'For anything important, put it in writing, have both parties sign it, and keep copies.',
        ],
      },
    ],
  },
  {
    id: 'lawlink',
    label: 'Using LawLink',
    questions: [
      {
        id: 'lawlink-how',
        q: 'How does LawLink work?',
        keywords: ['lawlink', 'how', 'works', 'start', 'register', 'account', 'use', 'platform'],
        a: [
          'It takes four steps. Create a free account, file a complaint describing your legal issue, choose a consultation package, and a verified lawyer is assigned to your case.',
          'You can follow progress, upload documents and get notifications from your dashboard.',
        ],
      },
      {
        id: 'lawlink-cost',
        q: 'How much does a consultation cost?',
        keywords: ['cost', 'price', 'fee', 'fees', 'package', 'pay', 'payment', 'charge', 'lkr', 'free'],
        a: [
          'Creating an account and filing a complaint are free. You then choose a package that suits your matter, with prices shown in LKR before you pay.',
          'If you cannot afford a lawyer, the Legal Aid Commission of Sri Lanka also provides free legal aid to eligible people.',
        ],
      },
      {
        id: 'lawlink-verified',
        q: 'Are the lawyers on LawLink verified?',
        keywords: ['verified', 'verify', 'genuine', 'trust', 'qualified', 'attorney', 'lawyer'],
        a: [
          'Yes. Lawyers apply with their professional details, and our admin team verifies them before they can take cases. A lawyer who has not been verified cannot be assigned to your complaint.',
        ],
      },
      {
        id: 'lawlink-privacy',
        q: 'Are my documents kept private?',
        keywords: ['private', 'privacy', 'confidential', 'documents', 'secure', 'safe', 'upload'],
        a: [
          'Your complaint and documents are visible only to you, the lawyer assigned to your case, and LawLink administrators. They are never shown publicly.',
        ],
      },
    ],
  },
];

const allQuestions: MatchedQuestion[] = topics.flatMap((t) => t.questions.map((q) => ({ ...q, topicId: t.id })));

export const findQuestion = (id: string) => allQuestions.find((q) => q.id === id);

const STOP = new Set(
  'a an the i me my we our you your is are am be was were do does did can could should would how what when where who why which to of in on for with at by from and or if it this that there have has had get got about any some'.split(' ')
);

const tokens = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP.has(w));

const sameStem = (a: string, b: string) => {
  const [short, long] = a.length <= b.length ? [a, b] : [b, a];
  return short.length >= 4 && long.length - short.length <= 3 && long.startsWith(short);
};

/** Best predefined question for free text, or null when nothing is close enough. */
export function matchQuestion(text: string): MatchedQuestion | null {
  // A leading "will" is the auxiliary ("will I get bail?"), not a testament.
  const words = tokens(text.replace(/^\s*will\s+/i, ''));
  if (!words.length) return null;
  let best: MatchedQuestion | null = null;
  let bestScore = 0;
  for (const q of allQuestions) {
    const qWords = new Set(tokens(q.q));
    let score = 0;
    for (const w of words) {
      // Keyword hits count double, including close word forms ("divorced" ~ "divorce")
      // but not different words that share a prefix ("landlord" vs "land").
      if (q.keywords.some((k) => k === w || sameStem(k, w))) score += 2;
      else if (qWords.has(w)) score += 1;
    }
    if (score > bestScore) {
      best = q;
      bestScore = score;
    }
  }
  return bestScore >= 2 ? best : null;
}

/** Up to `n` other questions from the same topic, for follow-up suggestions. */
export function relatedQuestions(question: MatchedQuestion, n = 3): FaqQuestion[] {
  const topic = topics.find((t) => t.id === question.topicId);
  return (topic?.questions ?? []).filter((q) => q.id !== question.id).slice(0, n);
}
