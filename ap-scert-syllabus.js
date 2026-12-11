/* ==========================================================================
   AI SMART LEARN - OFFICIAL AP SCERT CLASS-WISE SYLLABUS DATABASE (CLASS 1-10)
   Board: Andhra Pradesh State Council of Educational Research and Training
   Note: Strictly follows verified AP SCERT textbooks. Any chapter or unit
   that could not be verified from official AP SCERT sources is marked
   verified: false ("Content Verification Pending").
   ========================================================================== */

(function (global) {
  "use strict";

  function makeConcept(name, nameTe, explanation, explanationTe, simpleExample, realLifeExample, extra = {}) {
    return {
      name,
      nameTe,
      explanation,
      explanationTe,
      simpleExample,
      realLifeExample,
      diagramNote: extra.diagramNote || "",
      grammarNote: extra.grammarNote || "",
      formulaHint: extra.formulaHint || ""
    };
  }

  function makeTopic(title, titleTe, subTopics, concepts) {
    return { title, titleTe, subTopics, concepts };
  }

  function detectSubjectCategory(subjectLabel) {
    const s = String(subjectLabel || "").toLowerCase();
    if (s.includes("math")) return "math";
    if (s.includes("phy") || s.includes("bio") || s.includes("science") || s.includes("evs")) return "science";
    if (s.includes("social")) return "social";
    if (s.includes("telugu") || s.includes("తెలుగు")) return "telugu";
    if (s.includes("hindi") || s.includes("हिन्द") || s.includes("हिंदी")) return "hindi";
    return "english";
  }

  function isFixedHindiConfig(cat, grade) {
    return cat === "hindi" && Number(grade) >= 6 && Number(grade) <= 10;
  }

  function getTeluguCategoryName(cat) {
    if (cat === "telugu") return "తెలుగు";
    if (cat === "math") return "గణితం";
    if (cat === "science") return "సైన్స్";
    if (cat === "social") return "సాంఘిక శాస్త్రం";
    return "ఆంగ్లం";
  }

  function toHindiSemester(sem) {
    const s = String(sem || "").trim();
    if (/semester\s*1|first/i.test(s)) return "प्रथम सेमेस्टर";
    if (/semester\s*2|second/i.test(s)) return "द्वितीय सेमेस्टर";
    if (!s || /annual/i.test(s)) return "वार्षिक";
    return s;
  }

  function buildSubjectTopicBundle(cfg, sub1List, sub2List) {
    const { title, titleTe, grade, subjectLabel, concept1, concept1Te, simpleEx1, realEx1, concept2, concept2Te, simpleEx2, realEx2 } = cfg;
    const cat = detectSubjectCategory(subjectLabel);
    const isFixedHindi = isFixedHindiConfig(cat, grade);
    const subjTeName = getTeluguCategoryName(cat);
    const primarySub = sub1List[0] || title;
    const secondarySub = sub1List[1] || sub2List[0] || title;
    const thirdSub = sub2List[0] || sub1List[sub1List.length - 1] || title;
    const fourthSub = sub2List[1] || sub1List[1] || (isFixedHindi ? `${title} अभ्यास` : `${title} Practice`);
    const primarySubTe = /[\u0C00-\u0C7F]/.test(primarySub) ? primarySub : titleTe;

    const c1Base = concept1 || (isFixedHindi
      ? `कक्षा ${grade} की हिंदी पाठ्यपुस्तक के पाठ "${title}" में ${sub1List.join(", ")} के माध्यम से विषय की मुख्य भावना और भाषा-कौशल को समझाया गया है।`
      : `In Class ${grade} AP SCERT ${subjectLabel}, "${title}" examines ${sub1List.join(", ")} using textbook activities and guided examples.`);
    const c1TeBase = concept1Te || (isFixedHindi
      ? c1Base
      : `${grade}వ తరగతి ${subjTeName} పాఠ్యపుస్తకంలోని "${titleTe}" పాఠం "${primarySubTe}" గురించి స్పష్టంగా మరియు ఉదాహరణలతో వివరిస్తుంది.`);
    const exBase = simpleEx1 || (isFixedHindi
      ? `"${title}" पाठ से "${primarySub}" का सरल हिंदी उदाहरण एवं भावार्थ समझें।`
      : `Review how ${primarySub} works step by step in "${title}".`);
    const rxBase = realEx1 || (isFixedHindi
      ? `दैनिक जीवन, परिवार और विद्यालय के अनुभवों से "${title}" पाठ के संदेश को जोड़कर देखें।`
      : `Observe ${title} in everyday school and home life in Andhra Pradesh.`);

    if (cat === "math") {
      return [
        makeTopic(`${title} — Concepts & Formulas (${primarySub})`, `${titleTe} — భావనలు & సూత్రాలు`, sub1List, [
          makeConcept(
            primarySub,
            `${titleTe} — ${primarySub}`,
            `${c1Base} Understanding "${primarySub}" means knowing each symbol, term, and rule clearly before solving numericals. Always verify given values, units, and conditions from the problem statement first.`,
            `${c1TeBase} "${primarySub}" లోని ప్రతి చిహ్నం, పదం మరియు నియమాన్ని స్పష్టంగా అర్థం చేసుకుని లెక్కలు సాధించాలి. ముందుగా ఇచ్చిన విలువలను మరియు ప్రమాణాలను తనిఖీ చేయండి.`,
            exBase,
            rxBase,
            { formulaHint: `Check the core rule / identity used in "${primarySub}" before substituting numbers.` }
          ),
          makeConcept(
            secondarySub,
            `${titleTe} — ${secondarySub}`,
            `In "${secondarySub}", students apply logical properties and step-by-step transformations learned in "${title}". Writing each intermediate line neatly prevents sign mistakes and makes final verification easy.`,
            `"${secondarySub}" లోని లక్షణాలను దశలవారీగా రాయడం వల్ల చిహ్నాల తప్పులు రాకుండా ఖచ్చితమైన జవాబు వస్తుంది.`,
            simpleEx2 || `Substitute sample numbers step by step into the rule for ${secondarySub} and verify both sides.`,
            realEx2 || rxBase
          )
        ]),
        makeTopic(`${title} — Problem Solving & Applications (${thirdSub})`, `${titleTe} — సమస్యల సాధన & అనువర్తనాలు`, sub2List, [
          makeConcept(
            thirdSub,
            `${titleTe} — ${thirdSub}`,
            concept2 || `Word problems on "${thirdSub}" translate real situations (measurements, cost, distance, or time) into clean mathematical expressions. Underline what is asked, write the formula, calculate carefully, and state the final unit.`,
            concept2Te || `"${thirdSub}" కు సంబంధించిన పద సమస్యలను ముందుగా గణిత సమీకరణాలుగా మార్చి, దశలవారీగా సాధించి చివరి ప్రమాణాన్ని రాయాలి.`,
            exBase,
            rxBase
          ),
          makeConcept(
            fourthSub,
            `${titleTe} — ${fourthSub}`,
            `To master Class ${grade} AP SCERT assessments on "${title}", check answers by substituting results back or estimating magnitude. Practising both straightforward sums and word problems builds fluency.`,
            `"${titleTe}" లో నైపుణ్యం సాధించడానికి వచ్చిన జవాబును తిరిగి సమీకరణంలో పెట్టి సరిచూసుకోవడం మంచి అలవాటు.`,
            `Estimate whether your computed answer for ${title} is reasonable before moving to the next exercise.`,
            rxBase
          )
        ])
      ];
    }

    if (cat === "science") {
      return [
        makeTopic(`${title} — Scientific Principles (${primarySub})`, `${titleTe} — శాస్త్రీయ సూత్రాలు`, sub1List, [
          makeConcept(
            primarySub,
            `${titleTe} — ${primarySub}`,
            `${c1Base} Studying "${primarySub}" involves observing cause and effect carefully, understanding exact scientific definitions, and explaining how materials or organisms behave under changing conditions.`,
            `${c1TeBase} "${primarySub}" ను శాస్త్రీయంగా అర్థం చేసుకోవడానికి పరిశీలన, కారణం మరియు ఫలితం మధ్య సంబంధాన్ని గమనించాలి.`,
            exBase,
            rxBase,
            { diagramNote: `Visual Sketch Guide: Draw and neatly label key parts, arrows, or states involved in "${primarySub}" (${sub1List.join(", ")}).` }
          ),
          makeConcept(
            secondarySub,
            `${titleTe} — ${secondarySub}`,
            `Building on ${primarySub}, "${secondarySub}" highlights textbook observations, experimental evidence, and safety/care practices emphasized in Class ${grade} AP SCERT Science.`,
            `${primarySub} ఆధారంగా "${secondarySub}" లోని ప్రయోగ పరిశీలనలు మరియు ముఖ్య నియమాలను విద్యార్థులు గమనిస్తారు.`,
            simpleEx2 || `Compare normal behaviour vs changed conditions in a classroom activity on ${secondarySub}.`,
            realEx2 || rxBase,
            { diagramNote: `Observation Note: Record initial state → change applied → final observation for ${secondarySub}.` }
          )
        ]),
        makeTopic(`${title} — Experiments & Daily Life (${thirdSub})`, `${titleTe} — ప్రయోగాలు & నిత్యజీవితం`, sub2List, [
          makeConcept(
            thirdSub,
            `${titleTe} — ${thirdSub}`,
            concept2 || `In "${thirdSub}", textbook activities connect classroom science directly to health, environment, agriculture, and technology around Andhra Pradesh. Always identify variables kept constant and what changes.`,
            concept2Te || `"${thirdSub}" ద్వారా పాఠశాల సైన్స్ భావనలను ఆరోగ్యం, పర్యావరణం మరియు దైనందిన జీవితంతో అనుసంధానించి తెలుసుకుంటాము.`,
            exBase,
            rxBase
          ),
          makeConcept(
            fourthSub,
            `${titleTe} — ${fourthSub}`,
            `Reviewing labelled diagrams, cause-effect reasoning, and key scientific terms in "${title}" prepares students for short-answer, reasoning, and diagram-based textbook exercises.`,
            `"${titleTe}" లోని చిత్రపటాల భాగాలు మరియు శాస్త్రీయ కారణాలను పునఃశ్చరణ చేయడం పరీక్షలకు ఎంతో ఉపయోగకరం.`,
            `Sketch the process shown in "${title}" and label at least 3 key parts accurately.`,
            rxBase
          )
        ])
      ];
    }

    if (cat === "social") {
      return [
        makeTopic(`${title} — Core Historical & Geographical Context`, `${titleTe} — ప్రధాన చారిత్రక & భౌగోళిక అంశాలు`, sub1List, [
          makeConcept(
            primarySub,
            `${titleTe} — ${primarySub}`,
            `${c1Base} In Social Studies, examining "${primarySub}" helps students understand key timelines, geographic regions, constitutional institutions, or economic links shaping society in Andhra Pradesh, India, and the world.`,
            `${c1TeBase} సాంఘిక శాస్త్రంలో "${primarySub}" ద్వారా ముఖ్య సంఘటనలు, ప్రాంతాలు, సంస్థలు మరియు సమాజంపై వాటి ప్రభావాన్ని అర్థం చేసుకుంటాము.`,
            exBase,
            rxBase
          ),
          makeConcept(
            secondarySub,
            `${titleTe} — ${secondarySub}`,
            `"${secondarySub}" connects primary causes to long-term outcomes for farmers, citizens, workers, and communities—teaching students to analyse sources, maps, and civic responsibilities critically.`,
            `"${secondarySub}" ద్వారా చారిత్రక లేదా భౌగోళిక కారణాలు ప్రజల జీవన విధానాన్ని ఎలా మార్చాయో తెలుసుకుంటాము.`,
            simpleEx2 || `Trace one cause and its social/geographical outcome from "${secondarySub}".`,
            realEx2 || rxBase
          )
        ]),
        makeTopic(`${title} — Civic & Regional Connections (${thirdSub})`, `${titleTe} — పౌర & ప్రాంతీయ అంశాలు`, sub2List, [
          makeConcept(
            thirdSub,
            `${titleTe} — ${thirdSub}`,
            concept2 || `Applying "${thirdSub}" involves reading maps/charts accurately, comparing timelines, and understanding how public institutions, resources, or movements affect everyday life in Andhra Pradesh.`,
            concept2Te || `"${thirdSub}" లో పటాలు, కాలరేఖలు మరియు ప్రజా సంస్థల పాత్రను ఆంధ్రప్రదేశ్ మరియు భారతదేశ నేపథ్యంలో పరిశీలిస్తాము.`,
            exBase,
            rxBase
          )
        ])
      ];
    }

    if (isFixedHindi) {
      const hiConcept1 = `${c1Base} "${title}" पाठ को ध्यानपूर्वक पढ़ने से कक्षा ${grade} के विद्यार्थियों को मुख्य भाव, पात्रों की भावनाएँ, काव्य-सौंदर्य तथा नैतिक संदेश सहज एवं शुद्ध हिंदी में समझ में आते हैं।`;
      const hiConcept2 = `"${secondarySub}" के अंतर्गत पाठ के प्रमुख वाक्यों, पद्यांशों और संवादों का सरल भावार्थ समझाया गया है, जिससे बोधात्मक प्रश्नों के उत्तर शुद्ध और स्पष्ट हिंदी में लिखे जा सकें।`;
      const hiGrammar = concept2 || `"${thirdSub}" से संबंधित भाषिक अभ्यास कक्षा ${grade} की हिंदी पाठ्यपुस्तक के अनुसार शब्द-भंडार, वाक्य-रचना, व्याकरण नियमों और रचनात्मक लेखन को सुदृढ़ बनाते हैं।`;
      return [
        makeTopic(`${title} — पाठ का भाव और सारांश (${primarySub})`, `${title} — पाठ का भाव और सारांश (${primarySub})`, sub1List, [
          makeConcept(
            primarySub,
            `${title} — ${primarySub}`,
            hiConcept1,
            hiConcept1,
            exBase,
            rxBase,
            { grammarNote: `शब्दार्थ एवं भाषा बोध: "${primarySub}" से नए शब्द, पर्यायवाची, विलोम शब्द तथा भावपूर्ण अभिव्यक्तियों का अभ्यास करें।` }
          ),
          makeConcept(
            secondarySub,
            `${title} — ${secondarySub}`,
            hiConcept2,
            hiConcept2,
            simpleEx2 || `"${title}" की एक प्रमुख पंक्ति या संवाद को सरल हिंदी शब्दों में लिखकर उसका अर्थ स्पष्ट कीजिए।`,
            realEx2 || rxBase
          )
        ]),
        makeTopic(`${title} — भाषा-कौशल एवं व्याकरण (${thirdSub})`, `${title} — भाषा-कौशल एवं व्याकरण (${thirdSub})`, sub2List, [
          makeConcept(
            thirdSub,
            `${title} — ${thirdSub}`,
            hiGrammar,
            hiGrammar,
            exBase,
            rxBase,
            { grammarNote: `व्याकरण प्रयोग: सार्थक हिंदी वाक्यों में "${thirdSub}" की पहचान और सही प्रयोग का अभ्यास करें।` }
          )
        ])
      ];
    }

    // Languages: Telugu, English, Hindi (Class 1-5)
    const langDisplay = cat === "telugu" ? "Telugu" : cat === "hindi" ? "Hindi" : "English";
    return [
      makeTopic(`${title} — Lesson Meaning & Theme (${primarySub})`, `${titleTe} — పాఠ్య భావం & సారాంశం`, sub1List, [
        makeConcept(
          primarySub,
          `${titleTe} — ${primarySub}`,
          `${c1Base} Reading "${title}" carefully helps Class ${grade} ${langDisplay} students grasp the main theme, characters' feelings, poetic imagery, and moral message in natural expression.`,
          `${c1TeBase} "${titleTe}" పాఠాన్ని శ్రద్ధగా చదవడం వల్ల ముఖ్య భావం, పాత్రల స్వభావం మరియు సందేశం స్పష్టంగా అర్థమవుతాయి.`,
          exBase,
          rxBase,
          { grammarNote: `Vocabulary & Meaning Focus: Note new textbook words, synonyms, and expressive phrases from "${primarySub}".` }
        ),
        makeConcept(
          secondarySub,
          `${titleTe} — ${secondarySub}`,
          `Exploring "${secondarySub}" highlights key lines, dialogues, or stanzas in the textbook and guides students on answering comprehension questions in clear, grammatical sentences.`,
          `"${secondarySub}" లోని ముఖ్య వాక్యాలు, పద్యాలు లేదా సంభాషణల అర్థాన్ని సొంత మాటల్లో రాయడం సాధన చేయాలి.`,
          simpleEx2 || `Paraphrase one important line or stanza from "${title}" in simple, clear words.`,
          realEx2 || rxBase
        )
      ]),
      makeTopic(`${title} — Language Skills & Grammar (${thirdSub})`, `${titleTe} — భాషాంశాలు & వ్యాకరణం`, sub2List, [
        makeConcept(
          thirdSub,
          `${titleTe} — ${thirdSub}`,
          concept2 || `Language exercises on "${thirdSub}" strengthen Class ${grade} ${langDisplay} vocabulary, sentence structure, grammar rules, and creative writing directly aligned with the AP SCERT textbook.`,
          concept2Te || `"${thirdSub}" అభ్యాసాలు ${grade}వ తరగతి పదసంపద, వ్యాకరణ నియమాలు మరియు సృజనాత్మక రచన నైపుణ్యాన్ని పెంచుతాయి.`,
          exBase,
          rxBase,
          { grammarNote: `Grammar Application: Practise identifying and using ${thirdSub} inside meaningful sentences.` }
        )
      ])
    ];
  }

  /**
   * Normalizes a chapter entry and ensures all required learning fields exist.
   */
  function ch(cfg) {
    const isVerified = cfg.verified !== false;
    const title = cfg.title;
    const subjectLabel = cfg.subjectLabel || "";
    const grade = cfg.grade || 1;
    const cat = detectSubjectCategory(subjectLabel);
    const isFixedHindi = isFixedHindiConfig(cat, grade);
    const titleTe = isFixedHindi ? title : (cfg.titleTe || cfg.title);
    const unverifiedNote = isFixedHindi
      ? "विषय सत्यापन लंबित: इस इकाई के सटीक आधिकारिक एपी एससीईआरटी (AP SCERT) पाठ्यपुस्तक विवरणों का नवीनतम आधिकारिक पाठ्यपुस्तक पीडीएफ से सत्यापन किया जाना शेष है।"
      : "Content Verification Pending: Exact official AP SCERT textbook chapter details for this unit need verification against the latest cse.ap.gov.in PDF.";
    const unverifiedNoteTe = isFixedHindi
      ? unverifiedNote
      : "విషయ ధృవీకరణ పెండింగ్‌లో ఉంది: అధికారిక cse.ap.gov.in పాఠ్యపుస్తకం ద్వారా ఈ పాఠం వివరాలు నిర్ధారించబడాలి.";

    const sub1List = cfg.subTopics1 && cfg.subTopics1.length
      ? cfg.subTopics1
      : (isFixedHindi ? ["मुख्य पाठ्य बिंदु", "मूल नियम एवं शब्दार्थ"] : ["Key Textbook Concept", "Core Rules & Definitions"]);
    const sub2List = cfg.subTopics2 && cfg.subTopics2.length
      ? cfg.subTopics2
      : (isFixedHindi ? ["उदाहरण एवं अभ्यास", "दैनिक जीवन में उपयोग"] : ["Worked Examples & Practice", "Real-Life Application"]);

    const defaultTopics = cfg.topics || (isVerified
      ? buildSubjectTopicBundle(cfg, sub1List, sub2List)
      : [
          makeTopic(
            isFixedHindi ? "सत्यापन स्थिति: विषय सत्यापन लंबित" : "Verification Status: Content Verification Pending",
            isFixedHindi ? "सत्यापन स्थिति: विषय सत्यापन लंबित" : "ధృవీకరణ స్థితి: విషయ ధృవీకరణ పెండింగ్‌లో ఉంది",
            [isFixedHindi ? "आधिकारिक पाठ्यपुस्तक सत्यापन लंबित" : "Official AP SCERT Textbook Verification Pending"],
            [
              makeConcept(
                isFixedHindi ? "विषय सत्यापन लंबित" : "Content Verification Pending",
                isFixedHindi ? "विषय सत्यापन लंबित" : "విషయ ధృవీకరణ పెండింగ్‌లో ఉంది",
                unverifiedNote,
                unverifiedNoteTe,
                isFixedHindi ? "विषय सत्यापन लंबित" : "Content Verification Pending",
                isFixedHindi ? "विषय सत्यापन लंबित" : "Content Verification Pending"
              )
            ]
          )
        ]);

    const c1Clean = cfg.concept1 || (isFixedHindi
      ? `कक्षा ${grade} की हिंदी पाठ्यपुस्तक के पाठ "${title}" में ${sub1List.join(", ")} को सरल उदाहरणों और अभ्यासों सहित समझाया गया है।`
      : `${title} (${sub1List.join(", ")}) in Class ${grade} AP SCERT ${subjectLabel}.`);
    const exClean = cfg.simpleEx1 || (isFixedHindi
      ? `"${title}" पाठ से "${sub1List[0] || title}" का पाठ्यपुस्तक उदाहरण ध्यान से समझिए।`
      : `Study the worked textbook illustration for ${sub1List[0] || title}.`);
    const rxClean = cfg.realEx1 || (isFixedHindi
      ? `"${title}" की सीख और भाषा-प्रयोग को आंध्र प्रदेश के विद्यार्थियों के दैनिक जीवन से जोड़कर देखिए।`
      : `Relate "${title}" to everyday activities in Andhra Pradesh.`);

    const defaultDefinitions = cfg.definitions || (isVerified
      ? (isFixedHindi
          ? [
              {
                term: sub1List[0] || title,
                termTe: `${title} — ${sub1List[0] || "प्रमुख बिंदु"}`,
                definition: c1Clean,
                definitionTe: c1Clean
              },
              ...(sub1List[1] ? [{
                term: sub1List[1],
                termTe: sub1List[1],
                definition: `"${title}" पाठ की प्रमुख अवधारणा, जो सीधे ${sub1List[0]} से जुड़ी हुई है (${exClean})।`,
                definitionTe: `"${title}" पाठ की प्रमुख अवधारणा, जो सीधे ${sub1List[0]} से जुड़ी हुई है।`
              }] : [])
            ]
          : [
              {
                term: sub1List[0] || title,
                termTe: `${titleTe} — ${sub1List[0] || "ప్రధాన పదం"}`,
                definition: c1Clean,
                definitionTe: cfg.concept1Te || `${titleTe} పాఠంలో "${sub1List[0] || titleTe}" ఒక ప్రధాన పాఠ్యాంశం.`
              },
              ...(sub1List[1] ? [{
                term: sub1List[1],
                termTe: sub1List[1],
                definition: `Key textbook concept in "${title}" building directly on ${sub1List[0]} (${exClean}).`,
                definitionTe: `"${titleTe}" లో ${sub1List[0]} తో అనుసంధానమై ఉండే ముఖ్యమైన భావన.`
              }] : [])
            ])
      : []);

    const defaultFormulas = cfg.formulas || (isVerified && (cat === "math" || cat === "science")
      ? [
          {
            name: `${title} — Key Principle / Rule`,
            nameTe: `${titleTe} — ముఖ్య సూత్రం / నియమం`,
            expression: exClean,
            meaning: c1Clean,
            meaningTe: cfg.concept1Te || `${titleTe} లోని ప్రధాన నియమం.`
          }
        ]
      : []);

    const defaultWorkedExamples = cfg.stepByStepExamples || (isVerified
      ? (isFixedHindi
          ? [
              {
                title: `अभ्यास उदाहरण: ${sub1List[0] || title}`,
                titleTe: `अभ्यास उदाहरण: ${sub1List[0] || title}`,
                problem: exClean,
                problemTe: exClean,
                steps: [
                  `चरण 1 — "${title}" (${sub1List[0] || title}) से मुख्य भाव तथा संदर्भ को पहचानिए।`,
                  `चरण 2 — पाठ के नियम और मूल अर्थ को समझकर लागू कीजिए: ${c1Clean}`,
                  `चरण 3 — प्राप्त उत्तर या भावार्थ को उदाहरण से मिलाइए: ${exClean}`
                ],
                stepsTe: [
                  `चरण 1 — "${title}" (${sub1List[0] || title}) से मुख्य भाव तथा संदर्भ को पहचानिए।`,
                  `चरण 2 — पाठ के नियम और मूल अर्थ को समझकर लागू कीजिए: ${c1Clean}`,
                  `चरण 3 — प्राप्त उत्तर या भावार्थ को उदाहरण से मिलाइए: ${exClean}`
                ],
                finalAnswer: exClean,
                finalAnswerTe: exClean
              }
            ]
          : [
              {
                title: `Worked Example: ${sub1List[0] || title}`,
                titleTe: `దశలవారీ ఉదాహరణ: ${titleTe}`,
                problem: exClean,
                problemTe: `${titleTe} లోని ముఖ్య అంశంపై నమూనా అభ్యాసం.`,
                steps: [
                  `Step 1 — Identify the main idea or given data from "${title}" (${sub1List[0] || title}).`,
                  `Step 2 — Apply the textbook rule/principle: ${c1Clean}`,
                  `Step 3 — Check the worked outcome: ${exClean}`
                ],
                stepsTe: [
                  `దశ 1 — "${titleTe}" పాఠంలోని ముఖ్య సమాచారం మరియు నియమాన్ని గుర్తించండి.`,
                  `దశ 2 — పాఠ్యపుస్తక సూత్రాన్ని/భావాన్ని వర్తింపజేయండి: ${exClean}`,
                  `దశ 3 — వచ్చిన ఫలితాన్ని ఉదాహరణతో సరిచూసుకోండి.`
                ],
                finalAnswer: exClean,
                finalAnswerTe: exClean
              }
            ])
      : []);

    const defaultRevisionNotes = cfg.revisionNotes || (isVerified
      ? (isFixedHindi
          ? [
              `मुख्य विचार: ${c1Clean}`,
              `शामिल प्रमुख बिंदु: ${[...sub1List, ...sub2List].join(" • ")}`,
              `महत्वपूर्ण उदाहरण: ${exClean}`,
              `दैनिक जीवन से संबंध: ${rxClean}`
            ]
          : [
              `Core Idea: ${c1Clean}`,
              `Key Topics Covered: ${[...sub1List, ...sub2List].join(" • ")}`,
              `Remember Example: ${exClean}`,
              `Daily Life Link: ${rxClean}`
            ])
      : [unverifiedNote]);

    const defaultShortAnswers = cfg.shortAnswers || (isVerified
      ? (isFixedHindi
          ? [
              {
                question: `अध्याय ${cfg.number}: "${title}" में किन मुख्य बिंदुओं की शिक्षा दी गई है?`,
                answer: c1Clean,
                explanation: `कक्षा ${grade} की हिंदी पाठ्यपुस्तक का अध्याय ${cfg.number} ("${title}") विद्यार्थियों को ${sub1List.join(", ")} तथा ${sub2List.join(", ")} का क्रमबद्ध ज्ञान कराता है।`
              },
              {
                question: `"${title}" पाठ का एक सरल उदाहरण या दैनिक जीवन में उपयोग बताइए।`,
                answer: `${exClean} (${rxClean})`,
                explanation: `पाठ्यपुस्तक का उदाहरण विषय को स्पष्ट करता है (${exClean}), और व्यावहारिक उपयोग (${rxClean}) समझ को पक्का बनाता है।`
              }
            ]
          : [
              {
                question: `What are the main concepts taught in Chapter ${cfg.number}: ${title}?`,
                answer: c1Clean,
                explanation: `Chapter ${cfg.number} ("${title}") systematically teaches ${sub1List.join(", ")} and connects them to ${sub2List.join(", ")} in Class ${grade} AP SCERT ${subjectLabel}.`
              },
              {
                question: `Give a worked example or real-life application for "${title}".`,
                answer: `${exClean} (${rxClean})`,
                explanation: `Textbook example shows the concept clearly (${exClean}), while its everyday application (${rxClean}) reinforces understanding.`
              }
            ])
      : [
          {
            question: isFixedHindi ? `"${title}" की सत्यापन स्थिति क्या है?` : `Verification status of "${title}"`,
            answer: unverifiedNote,
            explanation: unverifiedNote
          }
        ]);

    const chapterSemester = isFixedHindi ? toHindiSemester(cfg.semester || "Annual") : (cfg.semester || "Annual");
    const isFixedTelugu = cat === "telugu";
    const subjTeName = getTeluguCategoryName(cat);
    const sub1TeSafe = /[\u0C00-\u0C7F]/.test(sub1List[0] || "") ? sub1List[0] : titleTe;
    const sub2TeSafe = /[\u0C00-\u0C7F]/.test(sub2List[0] || "") ? sub2List[0] : "అభ్యాసాలు";

    if (isFixedHindi || isFixedTelugu) {
      defaultTopics.forEach((tp) => {
        if (isFixedHindi) tp.forceHindi = true;
        if (isFixedTelugu) tp.forceTelugu = true;
        (tp.concepts || []).forEach((co) => {
          if (isFixedHindi) co.forceHindi = true;
          if (isFixedTelugu) co.forceTelugu = true;
        });
      });
    }

    return {
      id: cfg.id,
      classId: `class-${grade}`,
      subjectId: cfg.subjectId || "",
      chapterId: cfg.id,
      number: cfg.number,
      forceHindi: isFixedHindi,
      forceTelugu: isFixedTelugu,
      title: isVerified ? title : (isFixedHindi ? `${title} (विषय सत्यापन लंबित)` : `${title} (Content Verification Pending)`),
      titleTe: isVerified ? titleTe : (isFixedHindi ? `${title} (विषय सत्यापन लंबित)` : `${titleTe} (విషయ ధృవీకరణ పెండింగ్‌లో ఉంది)`),
      semester: chapterSemester,
      verified: isVerified,
      verificationLabel: isVerified ? "Verified AP SCERT" : "Content Verification Pending",
      verificationLabelHi: isFixedHindi
        ? (isVerified ? "सत्यापित एपी एससीईआरटी (AP SCERT)" : "विषय सत्यापन लंबित")
        : undefined,
      learningObjectives: cfg.objectives || (isVerified
        ? (isFixedHindi
            ? [
                `"${title}" पाठ में आए "${sub1List[0] || title}" और प्रमुख शब्दों का अर्थ समझना।`,
                `पाठ की मुख्य अवधारणाओं (${sub1List.slice(0, 2).join(", ")}) को उदाहरणों में लागू करना।`,
                `"${title}" की सीख को व्यावहारिक व दैनिक जीवन से जोड़ना (${sub2List[0] || "पाठ्य अभ्यास"})।`,
                `पाठ के प्रश्नों, परिभाषाओं और बहुविकल्पीय प्रश्नों के उत्तर स्पष्ट तर्क के साथ देना।`
              ]
            : [
                `Understand ${sub1List[0] || title} and key terminology in "${title}".`,
                `Apply textbook concepts (${sub1List.slice(0, 2).join(", ")}) to worked examples.`,
                `Relate "${title}" to practical daily-life situations (${sub2List[0] || "AP SCERT activities"}).`,
                `Answer textbook exercises, definitions, and MCQs with clear reasoning.`
              ])
        : [unverifiedNote]),
      introduction: cfg.intro || (isVerified
        ? (isFixedHindi
            ? `अध्याय ${cfg.number} "${title}" कक्षा ${grade} की एपी एससीईआरटी (AP SCERT) हिंदी (द्वितीय भाषा) पाठ्यपुस्तक (${chapterSemester}) का एक निर्धारित पाठ है। इस पाठ में ${sub1List.join(", ")} के साथ-साथ ${sub2List.join(", ")} का अभ्यास कराया गया है। ${c1Clean}`
            : `Chapter ${cfg.number}, "${title}", is a prescribed lesson in the Class ${grade} AP SCERT ${subjectLabel} textbook (${cfg.semester || "Annual"}). It explores ${sub1List.join(", ")} alongside ${sub2List.join(", ")}. ${c1Clean}`)
        : unverifiedNote),
      introductionTe: isFixedHindi
        ? (cfg.intro || (isVerified
            ? `अध्याय ${cfg.number} "${title}" कक्षा ${grade} की एपी एससीईआरटी (AP SCERT) हिंदी (द्वितीय भाषा) पाठ्यपुस्तक (${chapterSemester}) का एक निर्धारित पाठ है। इस पाठ में ${sub1List.join(", ")} के साथ-साथ ${sub2List.join(", ")} का अभ्यास कराया गया है। ${c1Clean}`
            : unverifiedNote))
        : (cfg.introTe || (isVerified
            ? `అధ్యాయం ${cfg.number} ("${titleTe}") ${grade}వ తరగతి ${subjTeName} పాఠ్యపుస్తకంలోనిది. ఈ పాఠం "${sub1TeSafe}" మరియు ${sub2TeSafe} గురించి స్పష్టంగా వివరిస్తుంది.`
            : unverifiedNoteTe)),
      topics: defaultTopics,
      definitions: defaultDefinitions,
      formulas: defaultFormulas,
      stepByStepExamples: defaultWorkedExamples,
      realLifeApplications: cfg.realLifeApplications || (isVerified ? [rxClean] : []),
      importantPoints: cfg.points || (isVerified
        ? (isFixedHindi
            ? [
                `${sub1List[0] || title}: ${c1Clean}`,
                `मुख्य उप-विषयों का अभ्यास: ${sub1List.join(", ")}।`,
                `पाठ्य उदाहरण समझें: ${exClean}`,
                `जीवन से जुड़ाव: ${rxClean}`
              ]
            : [
                `${sub1List[0] || title}: ${c1Clean}`,
                `Master key sub-topics: ${sub1List.join(", ")}.`,
                `Practise worked example: ${exClean}`,
                `Real-life connection: ${rxClean}`
              ])
        : [isFixedHindi
            ? "विषय सत्यापन लंबित — आधिकारिक एपी एससीईआरटी पाठ्यपुस्तक से मिलान शेष है।"
            : "Content Verification Pending — verify against official cse.ap.gov.in textbook PDF."]),
      practiceQuestions: cfg.practice || (isVerified
        ? (isFixedHindi
            ? [
                `"${sub1List[0] || title}" का अर्थ और मुख्य भाव 3–4 स्पष्ट हिंदी वाक्यों में लिखिए।`,
                `"${title}" पाठ के उदाहरण (${exClean}) को क्रमबद्ध रूप से समझाइए।`,
                `अपने घर या विद्यालय के परिवेश से "${title}" का एक व्यावहारिक उदाहरण (${rxClean}) लिखिए।`
              ]
            : [
                `Define and explain "${sub1List[0] || title}" in 3–4 clear sentences.`,
                `Work through the example from "${title}" (${exClean}) step by step.`,
                `Describe one real-life application of "${title}" seen around your home or school (${rxClean}).`
              ])
        : [unverifiedNote]),
      mcqs: cfg.mcqs || (isVerified
        ? (isFixedHindi
            ? [
                {
                  question: `कक्षा ${grade} हिंदी अध्याय ${cfg.number} "${title}" में कौन-सा प्रमुख विषय पढ़ाया गया है?`,
                  options: [
                    sub1List[0],
                    "असंबंधित उच्च गणितीय प्रमेय",
                    "अन्य राज्य का बाहरी पाठ्यक्रम",
                    "इनमें से कोई नहीं"
                  ],
                  correctIndex: 0,
                  explanation: `"${sub1List[0]}" कक्षा ${grade} की हिंदी पाठ्यपुस्तक के अध्याय ${cfg.number} ("${title}") का मुख्य उप-विषय है।`
                },
                {
                  question: `"${title}" पाठ के लिए इनमें से कौन-सा कथन या उदाहरण सबसे उपयुक्त है?`,
                  options: [
                    "इसका विद्यालयी अध्ययन से कोई संबंध नहीं है",
                    exClean.slice(0, 120),
                    "यह पाठ्यपुस्तक में शामिल नहीं है",
                    "इसमें शब्दार्थ और अभ्यास छोड़ दिए गए हैं"
                  ],
                  correctIndex: 1,
                  explanation: `अध्याय ${cfg.number} में ${sub1List.join(", ")} को इस स्पष्ट उदाहरण के माध्यम से समझाया गया है: ${exClean}`
                }
              ]
            : [
                {
                  question: `Which core topic is taught in Class ${grade} ${subjectLabel} Chapter ${cfg.number}: "${title}"?`,
                  options: [
                    sub1List[0],
                    "Unrelated college-level astrophysics",
                    "Foreign state curriculum only",
                    "None of the above"
                  ],
                  correctIndex: 0,
                  explanation: `"${sub1List[0]}" is a verified key sub-topic in Class ${grade} AP SCERT ${subjectLabel} Chapter ${cfg.number} ("${title}").`
                },
                {
                  question: `Which worked insight best reflects "${title}"?`,
                  options: [
                    "It has no connection to school learning",
                    exClean.slice(0, 120),
                    "It is omitted from AP SCERT textbooks",
                    "It skips definitions and examples"
                  ],
                  correctIndex: 1,
                  explanation: `Chapter ${cfg.number} explains ${sub1List.join(", ")} using clear worked examples such as: ${exClean}`
                }
              ])
        : []),
      shortAnswers: defaultShortAnswers,
      longAnswers: cfg.longAnswers || [],
      importantQuestions: cfg.importantQuestions || [],
      detailedExplanation: cfg.detailedExplanation || "",
      detailedExplanationTe: cfg.detailedExplanationTe || "",
      learningObjectivesTe: cfg.learningObjectivesTe || [],
      importantPointsTe: cfg.importantPointsTe || [],
      realLifeApplicationsTe: cfg.realLifeApplicationsTe || [],
      practiceExercises: cfg.practiceExercises || [],
      wordMeanings: cfg.wordMeanings || [],
      grammarFocus: cfg.grammarFocus || null,
      readingComprehension: cfg.readingComprehension || null,
      writingExercise: cfg.writingExercise || null,
      experimentNote: cfg.experimentNote || null,
      timelineEvents: cfg.timelineEvents || [],
      diagramSpec: cfg.diagramSpec || null,
      bilingualHelper: cfg.bilingualHelper || null,
      quickRevisionNotes: defaultRevisionNotes,
      quickRevisionNotesTe: cfg.revisionNotesTe || [],
      summary: cfg.summary || (isVerified
        ? (isFixedHindi
            ? `अध्याय ${cfg.number} ("${title}") कक्षा ${grade} के विद्यार्थियों को ${sub1List.join(", ")} तथा ${sub2List.join(", ")} का सुव्यवस्थित अभ्यास कराता है और पाठ्य उदाहरणों (${exClean}) को दैनिक जीवन (${rxClean}) से जोड़ता है।`
            : `Chapter ${cfg.number} ("${title}") gives Class ${grade} students structured command over ${sub1List.join(", ")} and ${sub2List.join(", ")}, linking textbook concepts (${exClean}) with everyday life (${rxClean}).`)
        : unverifiedNote),
      summaryTe: isFixedHindi
        ? (cfg.summary || (isVerified
            ? `अध्याय ${cfg.number} ("${title}") कक्षा ${grade} के विद्यार्थियों को ${sub1List.join(", ")} तथा ${sub2List.join(", ")} का सुव्यवस्थित अभ्यास कराता है और पाठ्य उदाहरणों (${exClean}) को दैनिक जीवन (${rxClean}) से जोड़ता है।`
            : unverifiedNote))
        : (cfg.summaryTe || (isVerified
            ? `అధ్యాయం ${cfg.number} ("${titleTe}") ${grade}వ తరగతి విద్యార్థులకు ${titleTe} లోని ప్రధాన భావనలు, ఉదాహరణలు మరియు అభ్యాస ప్రశ్నలను స్పష్టంగా అందిస్తుంది.`
            : "విషయ ధృవీకరణ పెండింగ్‌లో ఉంది."))
    };
  }

  /**
   * Helper to build concise topic-rich verified chapters for a subject.
   * Each entry in `items` provides exact chapter number, title, titleTe, semester,
   * topics list (each with title, subTopics, concept explanation, examples), points, mcqs, shortAnswers.
   */
  function buildChapters(grade, subjectLabel, idPrefix, items) {
    return items.map((item, idx) => {
      const num = item.n || idx + 1;
      const topics = (item.t || []).map((tp) => {
        const subTopics = tp.s || [];
        const concepts = (tp.c || []).map((co) =>
          makeConcept(co.n, co.nTe || co.n, co.e, co.eTe || co.e, co.ex, co.rx, co)
        );
        return makeTopic(tp.h, tp.hTe || tp.h, subTopics, concepts);
      });
      return ch({
        id: `${idPrefix}-ch${num}`,
        subjectId: idPrefix,
        number: num,
        grade,
        subjectLabel,
        title: item.title,
        titleTe: item.titleTe,
        semester: item.sem || "Annual",
        verified: item.verified !== false,
        objectives: item.obj,
        intro: item.intro,
        introTe: item.introTe,
        topics: topics.length ? topics : undefined,
        subTopics1: item.sub1,
        subTopics2: item.sub2,
        concept1: item.c1,
        concept1Te: item.c1Te,
        simpleEx1: item.ex1,
        realEx1: item.rx1,
        concept2: item.c2,
        concept2Te: item.c2Te,
        simpleEx2: item.ex2,
        realEx2: item.rx2,
        definitions: item.defs,
        formulas: item.formulas,
        stepByStepExamples: item.worked,
        realLifeApplications: item.apps,
        points: item.pts,
        practice: item.prac,
        mcqs: item.mcqs,
        shortAnswers: item.sa,
        revisionNotes: item.rev,
        summary: item.sum,
        summaryTe: item.sumTe,
        detailedExplanation: item.detailed,
        detailedExplanationTe: item.detailedTe,
        learningObjectivesTe: item.objTe,
        importantPointsTe: item.ptsTe,
        realLifeApplicationsTe: item.appsTe,
        longAnswers: item.la,
        importantQuestions: item.iq,
        practiceExercises: item.pracEx,
        revisionNotesTe: item.revTe,
        wordMeanings: item.meanings,
        grammarFocus: item.grammar,
        readingComprehension: item.comprehension,
        writingExercise: item.writing,
        experimentNote: item.experiment,
        timelineEvents: item.timeline,
        diagramSpec: item.diagram,
        bilingualHelper: item.helper
      });
    });
  }

  const AP_SCERT_SYLLABUS = {};

  /* ========================================================================
     CLASS 1 — AP SCERT OFFICIAL CURRICULUM
     Subjects: Telugu (Telugu Thota - 1), English (Blossoms - 1),
               Mathematics (Maths Magic - 1)
     ======================================================================== */
  AP_SCERT_SYLLABUS[1] = {
    grade: 1,
    stage: "Foundational Stage (Class 1)",
    stageTe: "పునాది దశ (1వ తరగతి)",
    board: "AP SCERT (Andhra Pradesh State Board)",
    academicYear: "2024–25 / 2025–26",
    subjects: [
      {
        id: "c1-telugu",
        name: "Telugu",
        nameTe: "తెలుగు తోట - 1",
        forceTelugu: true,
        icon: "🪶",
        textbookTitle: "తెలుగు తోట - 1 (Telugu Thota - 1)",
        textbookTitleTe: "తెలుగు తోట - 1",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "బాలగేయాలు, వర్ణమాల (అచ్చులు, హల్లులు), చిత్రపటాలు మరియు సరళమైన పదాలు.",
        descriptionTe: "బాలగేయాలు, వర్ణమాల మరియు పదాలు.",
        chapters: buildChapters(1, "Telugu", "c1-tel", [
          {
            title: "బాలగేయాలు (Children's Rhymes)",
            titleTe: "బాలగేయాలు",
            sem: "Semester 1",
            t: [
              {
                h: "Listening & Reciting Action Songs",
                hTe: "అభినయ గేయాలు పాడటం",
                s: ["Rhythm and Action", "Picture Observation"],
                c: [
                  {
                    n: "Rhythmic Telugu Rhymes",
                    nTe: "లయబద్ధమైన బాలగేయాలు",
                    e: "Young learners listen to playful Telugu rhymes, repeat sounds with hand actions, and match words to textbook pictures.",
                    eTe: "పిల్లలు సరదాగా అభినయ గేయాలను పాడుతూ తెలుగు శబ్దాలను, పదాలను గుర్తిస్తారు.",
                    ex: "Singing simple rhyme lines together while clapping hands to the beat.",
                    rx: "Singing morning songs or lullabies with parents and grandparents at home."
                  }
                ]
              },
              {
                h: "Speaking Simple Familiar Words",
                hTe: "పరిచిత పదాలను పలకడం",
                s: ["Family Words", "Nature Words"],
                c: [
                  {
                    n: "Everyday Telugu Vocabulary",
                    nTe: "నిత్యజీవిత తెలుగు పదాలు",
                    e: "Children name objects seen in illustrations—such as mother, moon, boat, tree, and animals—in clear Telugu.",
                    eTe: "చిత్రాలలోని అమ్మ, చందమామ, పడవ, చెట్టు వంటి పదాలను స్పష్టంగా పలుకుతారు.",
                    ex: "Pointing to a picture of a moon and saying 'చందమామ'.",
                    rx: "Naming fruits, birds, and toys in Telugu around the house."
                  }
                ]
              }
            ],
            mcqs: [
              {
                question: "What is the main focus of 'బాలగేయాలు' in Class 1 Telugu Thota?",
                options: ["Complex grammar rules", "Playful listening, rhythm, and action songs", "Algebra equations", "World history"],
                correctIndex: 1,
                explanation: "బాలగేయాలు introduces Telugu sounds and joy of reading through action rhymes."
              }
            ]
          },
          { title: "అమ్మ చిత్రం (Mother's Picture)", titleTe: "అమ్మ చిత్రం", sem: "Semester 1", sub1: ["చిత్ర పఠనం (Picture Reading)", "కుటుంబ సంభాషణ (Family Conversation)"], sub2: ["'అ' శబ్ద గుర్తింపు (Identifying 'అ' Sound)", "ఇంటి విశేషాలు (Speaking About Home)"], c1: "Observing the picture of mother and family helps children connect spoken words with feelings and letter shapes.", ex1: "అమ్మ చిత్రాన్ని చూసి ఆమె ఏమి చేస్తోందో సరళ తెలుగులో చెప్పడం.", rx1: "Talking kindly with mother and family members at home." },
          { title: "అక్షర గేయాలు (Alphabet Songs)", titleTe: "అక్షర గేయాలు", sem: "Semester 1", sub1: ["అచ్చు శబ్దాలు (Vowel Sounds)", "హల్లు శబ్దాలు (Consonant Sounds)"], sub2: ["అక్షర–శబ్ద జతపరచడం (Matching Sound to Letter)"], c1: "Alphabet songs pair each Telugu letter with an easy rhythmic line so children remember the sound naturally.", ex1: "'అ అంటే అమ్మ' అని పాడుతూ 'అ' అక్షరాన్ని గుర్తించడం.", rx1: "Spotting Telugu letters on school boards and storybooks." },
          { title: "వర్ణమాల (Telugu Varnamala)", titleTe: "వర్ణమాల", sem: "Semester 1", sub1: ["అచ్చులు (అ – అః)", "హల్లులు (క – ఱ)"], sub2: ["అక్షరాల రాత (Writing Strokes)", "అక్షర గుర్తింపు (Letter Recognition)"], c1: "Telugu Varnamala consists of Achulu (vowels) and Hallulu (consonants) which form the building blocks of all Telugu words.", ex1: "అ, ఆ, ఇ, ఈ మరియు క, ఖ, గ, ఘ అక్షరాలను స్పష్టంగా చదివి రాయడం.", rx1: "Reading Telugu signboards and shop names using Varnamala letters." },
          { title: "అక్షర పరిచయం చిత్రాలు (Alphabet Pictures)", titleTe: "అక్షర పరిచయం చిత్రాలు", sem: "Semester 1", sub1: ["చిత్రం–అక్షరం అనుసంధానం", "తొలి అక్షరం గుర్తింపు"], sub2: ["రంగులు & జతపరచడం"], c1: "Connecting letters to colorful pictures makes letter recognition fast and memorable.", ex1: "'ఉ' తో ఉడత మరియు 'క' తో కలం వంటి పదాలను చిత్రాలతో జతపరచడం.", rx1: "Pointing to household items and naming their starting Telugu letter." },
          { title: "ఆడుకుందాం – వర్ణమాల ఆట (Alphabet Game)", titleTe: "ఆడుకుందాం – వర్ణమాల ఆట", sem: "Semester 1", sub1: ["అక్షర ఆటలు & జతపరచడం", "పదాల నిర్మాణం"], sub2: ["రెండక్షరాల పదాలు"], c1: "Interactive letter games help children join two simple letters into real words like అల, కల, పలక.", ex1: "ప + ల + క కలిపి 'పలక' అని చదవడం.", rx1: "Playing word-building games with letter flashcards." },
          { title: "పడవ – చందమామ రావె (Boat & Moon Rhymes)", titleTe: "పడవ – చందమామ రావె", sem: "Semester 2", sub1: ["పడవ గేయం", "చందమామ రావె గేయం"], sub2: ["ప్రాస పదాలు", "చిన్న వాక్యాలు"], c1: "Classic Telugu rhymes like 'పడవ' and 'చందమామ రావె' build imagination, listening fluency, and letter-word reading.", ex1: "కాగితపు పడవ చేస్తూ 'పడవ' గేయాన్ని లయబద్ధంగా పాడటం.", rx1: "Watching rain puddles and paper boats during monsoon." },
          { title: "మేలుకొలుపు – ఉడత ఉడత హూచ్ (Wake-up & Squirrel Rhyme)", titleTe: "మేలుకొలుపు – ఉడత ఉడత హూచ్", sem: "Semester 2", sub1: ["ఉదయపు అలవాట్లు గేయం", "జంతువుల పరిశీలన"], sub2: ["పదాల దిద్దుబాటు"], c1: "Teaches morning habits and joyful observation of small animals like the squirrel through short rhymes.", ex1: "పాఠంలోని 'ఉడత' పదాన్ని గుర్తించి స్పష్టంగా పలకడం.", rx1: "Waking up early and watching squirrels in trees." },
          { title: "తకధిమితోం – అరక (Rhythm & Plow)", titleTe: "తకధిమితోం – అరక", sem: "Semester 2", sub1: ["లయబద్ధ గేయం", "వ్యవసాయ పనిముట్లు (అరక)"], sub2: ["అక్షర సాధన"], c1: "Introduces rural Andhra life, rhythm, and simple consonant-vowel words through the 'అరక' (plow) rhyme.", ex1: "అరక, తల, కల వంటి సరళ పదాలను చదవడం.", rx1: "Learning how farmers prepare fields to grow rice and food." },
          { title: "ఊహల ఊయల – బావా బావా పన్నీరు (Imagination Swing)", titleTe: "ఊహల ఊయల – బావా బావా పన్నీరు", sem: "Semester 2", sub1: ["ఊహాశక్తి ఆటలు", "జానపద బాలగేయం"], sub2: ["అక్షరాల కలయిక"], c1: "Classic Telugu folk rhymes encourage joyful group singing and recognition of simple words.", ex1: "'బావా బావా పన్నీరు' గేయాన్ని చప్పట్లతో అందరూ కలిసి పాడటం.", rx1: "Playing traditional outdoor games with friends." },
          { title: "ఆట (Play)", titleTe: "ఆట", sem: "Semester 2", sub1: ["ఆటల పదాలు", "చిన్న వాక్యాలు"], sub2: ["పద పఠనం"], c1: "Focuses on simple action words and games children play together.", ex1: "'ఆట ఆడుకుందాం' అనే వాక్యాన్ని పాఠ్యపుస్తకంలో చదవడం.", rx1: "Sharing toys and taking turns during school playtime." },
          { title: "జడ – దండ (Braid & Garland)", titleTe: "జడ – దండ", sem: "Semester 2", sub1: ["జ, డ, ద అక్షరాల పదాలు", "పద పఠనం"], sub2: ["చిత్రం–పదం జతపరచడం"], c1: "Uses familiar objects like జడ (braid) and దండ (garland) to strengthen reading of simple two- and three-letter words.", ex1: "జడ, దండ, గడప వంటి పదాలను స్పష్టంగా చదవడం.", rx1: "Making flower garlands during festivals." },
          { title: "ఇల్లు ఈగ – ఎలుకమ్మ (House, Fly & Little Mouse)", titleTe: "ఇల్లు ఈగ – ఎలుకమ్మ", sem: "Semester 2", sub1: ["హ్రస్వ – దీర్ఘ అచ్చులు (ఇ-ఈ, ఎ-ఏ)", "ధ్వని వ్యత్యాసం"], sub2: ["కథా క్రమం"], c1: "Contrasts short and long vowels like ఇ (ఇల్లు) and ఈ (ఈగ) through engaging animal characters.", ex1: "ఇల్లు (హ్రస్వ 'ఇ') మరియు ఈగ (దీర్ఘ 'ఈ') మధ్య భేదాన్ని గుర్తించడం.", rx1: "Keeping our home clean so flies stay away." }
        ])
      },
      {
        id: "c1-english",
        name: "English",
        nameTe: "ఆంగ్ల భాష (Blossoms - 1)",
        icon: "🔤",
        textbookTitle: "Blossoms - 1 (English Reader)",
        textbookTitleTe: "బ్లాసమ్స్ - 1 (ఇంగ్లీష్)",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "Thematic picture units, phonics, alphabet tracing, greetings, family, colours, fruits, and calendar words.",
        descriptionTe: "అక్షరాలు, పదాలు, చిత్ర కథలు మరియు ప్రాథమిక ఇంగ్లీష్.",
        chapters: buildChapters(1, "English", "c1-eng", [
          {
            title: "Me & Myself (I Am Special, My Body Parts)",
            titleTe: "నేను మరియు నా గురించి",
            sem: "Semester 1",
            t: [
              {
                h: "Introducing Yourself",
                hTe: "నన్ను నేను పరిచయం చేసుకోవడం",
                s: ["Greeting Others", "Saying Your Name"],
                c: [
                  {
                    n: "Self-Introduction",
                    nTe: "స్వీయ పరిచయం",
                    e: "Children learn polite greetings ('Hello', 'Good morning') and how to say 'I am ___' and 'I am special'.",
                    eTe: "పిల్లలు 'Hello', 'Good morning' అని పలకరించడం మరియు తమ పేరును చెప్పడం నేర్చుకుంటారు.",
                    ex: "'Hello! I am Ravi. I am in Class 1.'",
                    rx: "Greeting teachers and classmates every morning at school."
                  }
                ]
              },
              {
                h: "My Body Parts",
                hTe: "నా శరీర భాగాలు",
                s: ["Head, Eyes, Ears, Nose, Hands, Legs", "Letter Sounds A–D"],
                c: [
                  {
                    n: "Naming Body Parts",
                    nTe: "శరీర భాగాల పేర్లు",
                    e: "Identifies basic body parts and what each part helps us do—eyes to see, ears to hear, hands to write and hold.",
                    eTe: "కళ్ళు చూడటానికి, చెవులు వినడానికి, చేతులు రాయడానికి ఉపయోగపడతాయని నేర్చుకుంటారు.",
                    ex: "Pointing and saying: 'These are my two hands.'",
                    rx: "Washing hands cleanly before eating meals."
                  }
                ]
              }
            ],
            mcqs: [
              {
                question: "Which body part helps us see colorful pictures?",
                options: ["Ears", "Eyes", "Hands", "Feet"],
                correctIndex: 1,
                explanation: "We see the world around us with our eyes."
              }
            ]
          },
          { title: "My Family", titleTe: "నా కుటుంబం", sem: "Semester 1", sub1: ["Mother, Father, Sister, Brother", "Grandparents"], sub2: ["Polite Words at Home"], c1: "Introduces family member vocabulary (mother, father, brother, sister, grandfather, grandmother) through Ammu's family story.", ex1: "Saying 'This is my father. This is my mother.'", rx1: "Helping parents and grandparents with small tasks at home." },
          { title: "Actions & Fun (My Fun, My Actions)", titleTe: "క్రియలు & వినోదం", sem: "Semester 1", sub1: ["Action Words: Jump, Run, Clap, Sing", "Following Instructions"], sub2: ["Alphabet Practice"], c1: "Teaches common action verbs—jump, run, sit, stand, clap, read, write—through classroom action games.", ex1: "Doing the action when the teacher says 'Clap your hands!'", rx1: "Playing 'Simon Says' or action games with friends." },
          { title: "Numbers & Colours", titleTe: "సంఖ్యలు & రంగులు", sem: "Semester 1", sub1: ["Number Words 1–10", "Basic Colours (Red, Blue, Green, Yellow)"], sub2: ["Matching Colour Words"], c1: "Pairs number words (one to ten) with primary colours so children describe objects like 'two red apples'.", ex1: "Counting 'three yellow bananas'.", rx1: "Naming colours of school bags, crayons, and traffic lights." },
          { title: "Healthy Eating (Fruits & Vegetables)", titleTe: "ఆరోగ్యకరమైన ఆహారం (పండ్లు & కూరగాయలు)", sem: "Semester 2", sub1: ["Common Fruits (Mango, Banana, Apple)", "Common Vegetables (Tomato, Carrot, Potato)"], sub2: ["Good Food Habits"], c1: "Builds vocabulary for everyday fruits and vegetables and encourages healthy eating habits.", ex1: "Saying 'I like mangoes.'", rx1: "Identifying fresh vegetables at the local market with parents." },
          { title: "My Surroundings (Birds & Animals Around Us)", titleTe: "మన పరిసరాలు (పక్షులు & జంతువులు)", sem: "Semester 2", sub1: ["Domestic & Wild Animals", "Common Birds & Sounds"], sub2: ["Naming Living Creatures"], c1: "Introduces names and sounds of familiar birds and animals (crow, parrot, cow, dog, cat, lion).", ex1: "Matching 'cow' with 'moo' and 'crow' with 'caw'.", rx1: "Spotting sparrows, crows, dogs, and cows in your neighbourhood." },
          { title: "Play & Dance (Play Time, Dancing Time)", titleTe: "ఆట & నృత్యం", sem: "Semester 2", sub1: ["Toy Names", "Group Play & Rhythm"], sub2: ["Simple Action Sentences"], c1: "Encourages joyful group speaking using toy names (ball, bat, kite, doll) and dance rhymes.", ex1: "Saying 'I have a red ball.'", rx1: "Playing ball and kite games in an open playground." },
          { title: "Calendar (Days of the Week, Months of the Year)", titleTe: "క్యాలెండర్ (వారాలు & నెలలు)", sem: "Semester 2", sub1: ["7 Days of the Week", "12 Months of the Year"], sub2: ["Yesterday, Today, Tomorrow"], c1: "Introduces the seven days from Sunday to Saturday and the twelve months from January to December.", ex1: "Reciting 'Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday'.", rx1: "Checking today's day and month on a wall calendar at home." }
        ])
      },
      {
        id: "c1-math",
        name: "Mathematics",
        nameTe: "గణితం (Maths Magic - 1)",
        icon: "🔢",
        textbookTitle: "Maths Magic - 1 (Semester 1 & 2)",
        textbookTitleTe: "గణితం - 1 (సెమిస్టర్ 1 & 2)",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "Pre-number concepts, counting 0–99, addition, subtraction, Indian money, non-standard measurement, time, patterns, and counting data.",
        descriptionTe: "సంఖ్యలు, కూడిక, తీసివేత, డబ్బు, కొలతలు, సమయం మరియు నమూనాలు.",
        chapters: buildChapters(1, "Mathematics", "c1-math", [
          {
            title: "Numbers (0 – 9)",
            titleTe: "సంఖ్యలు (0 – 9)",
            sem: "Semester 1",
            t: [
              {
                h: "Pre-Number Concepts",
                hTe: "పూర్వ గణిత భావనలు",
                s: ["Big and Small", "Tall and Short", "Inside and Outside"],
                c: [
                  {
                    n: "Comparing Size and Position",
                    nTe: "పరిమాణం & స్థానం పోలిక",
                    e: "Before counting, students compare objects using words like big/small, tall/short, heavy/light, and inside/outside.",
                    eTe: "పెద్ద–చిన్న, పొడవు–పొట్టి, లోపల–బయట వంటి పోలికలను వస్తువుల ద్వారా నేర్చుకుంటారు.",
                    ex: "An elephant is BIG; an ant is SMALL.",
                    rx: "Comparing a tall tree outside school with a small potted plant."
                  }
                ]
              },
              {
                h: "Counting and Writing 0 to 9",
                hTe: "0 నుండి 9 వరకు లెక్కించడం",
                s: ["One-to-One Counting", "Zero (0) Concept", "Before, After, Between"],
                c: [
                  {
                    n: "Number Sense (0–9)",
                    nTe: "0 నుండి 9 సంఖ్యల అవగాహన",
                    e: "Each digit from 1 to 9 represents an exact count of objects. Zero (0) means 'nothing' or an empty group.",
                    eTe: "1 నుండి 9 వరకు ప్రతి అంకె ఒక నిర్దిష్ట సంఖ్యను సూచిస్తుంది. సున్నా (0) అంటే ఏమీ లేకపోవడం.",
                    ex: "3 apples on a plate; if you eat all 3, 0 apples are left.",
                    rx: "Counting fingers on one hand (5) and plates on a dining table."
                  }
                ]
              }
            ],
            mcqs: [
              {
                question: "If a basket has 4 mangoes and you take out all 4, how many mangoes remain?",
                options: ["4", "1", "0", "2"],
                correctIndex: 2,
                explanation: "When nothing is left in the basket, the count is zero (0)."
              },
              {
                question: "Which number comes just after 6?",
                options: ["5", "7", "8", "4"],
                correctIndex: 1,
                explanation: "Counting forward: 5, 6, 7."
              }
            ],
            shortAnswers: [
              { question: "What does zero (0) mean?", answer: "Zero means none or an empty collection of objects." },
              { question: "Give one pair of Big and Small objects.", answer: "A school bus is big, and a pencil is small." }
            ]
          },
          {
            title: "Addition",
            titleTe: "కూడిక",
            sem: "Semester 1",
            t: [
              {
                h: "Putting Groups Together",
                hTe: "రెండు సమూహాలను కలపడం",
                s: ["Using '+' Sign", "Adding with Zero", "Horizontal & Vertical Addition"],
                c: [
                  {
                    n: "Single-Digit Addition",
                    nTe: "ఒక అంకె కూడిక",
                    e: "Addition means combining two groups to find the total (sum). The symbol '+' means 'plus' and '=' means 'equals'. Adding 0 keeps the number unchanged.",
                    eTe: "కూడిక అంటే రెండు సమూహాలను కలిపి మొత్తం కనుగొనడం. '+' గుర్తు కలపడాన్ని సూచిస్తుంది.",
                    ex: "3 pencils + 2 pencils = 5 pencils. Also 4 + 0 = 4.",
                    rx: "Counting total laddus when Grandma gives 2 more to your 3 laddus."
                  }
                ]
              },
              {
                h: "Adding on Fingers & Word Stories",
                hTe: "వేళ్ళతో కూడిక & కథా లెక్కలు",
                s: ["Counting Forward", "Simple Addition Stories"],
                c: [
                  {
                    n: "Counting Forward to Add",
                    nTe: "ముందుకు లెక్కించి కూడడం",
                    e: "Start from the bigger number and count forward by the smaller number to add quickly.",
                    eTe: "పెద్ద సంఖ్య నుండి ముందుకు లెక్కించడం ద్వారా వేగంగా కూడిక చేయవచ్చు.",
                    ex: "For 6 + 2, start at 6 and count 7, 8.",
                    rx: "Adding total crayons from two boxes."
                  }
                ]
              }
            ],
            mcqs: [
              { question: "What is 5 + 3?", options: ["7", "8", "9", "2"], correctIndex: 1, explanation: "Counting 3 steps forward from 5 gives 6, 7, 8." }
            ]
          },
          {
            title: "Subtraction",
            titleTe: "తీసివేత",
            sem: "Semester 1",
            t: [
              {
                h: "Taking Away",
                hTe: "తీసివేయడం",
                s: ["Using '-' Sign", "Counting Backward", "Subtracting Zero"],
                c: [
                  {
                    n: "Single-Digit Subtraction",
                    nTe: "ఒక అంకె తీసివేత",
                    e: "Subtraction means taking away some objects from a group to find how many are left. The symbol '-' means minus.",
                    eTe: "తీసివేత అంటే ఒక సమూహం నుండి కొన్ని వస్తువులను తీసివేసి మిగిలినవి లెక్కించడం.",
                    ex: "7 balloons - 2 balloons = 5 balloons left.",
                    rx: "Eating 2 biscuits out of 6 biscuits and counting the remaining 4."
                  }
                ]
              },
              {
                h: "Backward Counting & Subtraction Stories",
                hTe: "వెనక్కి లెక్కింపు & కథా లెక్కలు",
                s: ["Counting Backward", "Finding How Many More"],
                c: [
                  {
                    n: "Counting Backward to Subtract",
                    nTe: "వెనక్కి లెక్కించి తీసివేయడం",
                    e: "Start from the total number and count backward to see how many items remain.",
                    eTe: "మొత్తం సంఖ్య నుండి వెనక్కి లెక్కిస్తూ మిగిలిన సంఖ్యను కనుగొనవచ్చు.",
                    ex: "For 9 - 2, start at 9 and count back 8, 7.",
                    rx: "Checking how many pages remain to finish a 9-page picture book."
                  }
                ]
              }
            ],
            mcqs: [
              { question: "If there are 8 birds on a branch and 3 fly away, how many are left?", options: ["11", "6", "5", "4"], correctIndex: 2, explanation: "8 - 3 = 5 birds left." }
            ]
          },
          { title: "Money", titleTe: "డబ్బు (నాణేలు & నోట్లు)", sem: "Semester 1", sub1: ["Indian Coins (₹1, ₹2, ₹5, ₹10)", "Currency Notes (₹10, ₹20, ₹50, ₹100)"], sub2: ["Simple Buying & Adding"], c1: "Students recognize Indian coins and notes used in everyday life and combine small amounts to pay for items.", ex1: "One ₹5 coin + one ₹2 coin = ₹7.", rx1: "Buying a ₹5 pencil or ₹10 notebook at a stationery shop." },
          { title: "Numbers from 10 to 99", titleTe: "10 నుండి 99 వరకు సంఖ్యలు", sem: "Semester 2", sub1: ["Bundling in Tens", "Tens and Ones Place Value"], sub2: ["Comparing Two-Digit Numbers"], c1: "Grouping objects into bundles of 10 makes counting up to 99 easy. For example, 24 has 2 tens and 4 ones.", ex1: "3 bundles of ten sticks + 5 loose sticks = 35.", rx1: "Counting crayons in packs of 10 and loose crayons." },
          { title: "Measurements", titleTe: "కొలతలు", sem: "Semester 2", sub1: ["Length (Handspan, Footspan, Pace)", "Weight (Heavier / Lighter)"], sub2: ["Capacity (Holds More / Less)"], c1: "Class 1 introduces measurement using non-standard body units (handspan, cubit, footspan) and simple balance comparisons.", ex1: "Measuring your study table width using handspans.", rx1: "Checking whether a bucket holds more water than a glass." },
          { title: "Time", titleTe: "సమయం", sem: "Semester 2", sub1: ["Morning, Afternoon, Evening, Night", "Sequence of Daily Events"], sub2: ["Faster vs Slower Activities"], c1: "Children sequence daily activities from waking up in the morning to sleeping at night and compare activities that take more or less time.", ex1: "Brushing teeth takes less time than sleeping at night.", rx1: "Following your daily school timetable." },
          { title: "Patterns", titleTe: "నమూనాలు", sem: "Semester 2", sub1: ["Shape Patterns", "Colour & Number Patterns"], sub2: ["Completing Next Item"], c1: "A pattern is an arrangement that repeats in a predictable order, such as circle-triangle-circle-triangle.", ex1: "▲ ● ▲ ● ▲ ___ → next shape is ●.", rx1: "Spotting repeating border designs on sarees or floor tiles (muggulu)." },
          { title: "How Many?", titleTe: "ఎన్ని ఉన్నాయి? (దత్తాంశ నిర్వహణ)", sem: "Semester 2", sub1: ["Sorting Objects by Group", "Counting & Recording"], sub2: ["Reading Simple Picture Lists"], c1: "Data handling starts by sorting items (fruits, shapes, toys) and counting how many belong to each group.", ex1: "Counting 4 red flowers and 3 yellow flowers in a garden picture.", rx1: "Counting how many boys and girls are present in your row." }
        ])
      }
    ]
  };

  /* ========================================================================
     CLASS 2 — AP SCERT OFFICIAL CURRICULUM
     Subjects: Telugu (Telugu Thota - 2), English (Blossoms - 2),
               Mathematics (Maths Magic - 2)
     ======================================================================== */
  AP_SCERT_SYLLABUS[2] = {
    grade: 2,
    stage: "Foundational Stage (Class 2)",
    stageTe: "పునాది దశ (2వ తరగతి)",
    board: "AP SCERT (Andhra Pradesh State Board)",
    academicYear: "2024–25 / 2025–26",
    subjects: [
      {
        id: "c2-telugu",
        name: "Telugu",
        nameTe: "తెలుగు తోట - 2",
        forceTelugu: true,
        icon: "🪶",
        textbookTitle: "తెలుగు తోట - 2 (Telugu Thota - 2)",
        textbookTitleTe: "తెలుగు తోట - 2",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "గేయాలు, కథలు, గుణింతపు గుర్తులు, ద్విత్వాక్షరాలు, సంయుక్తాక్షరాలు (ఒత్తులు).",
        descriptionTe: "తెలుగు తోట - 2: గుణింతాలు, ఒత్తులు మరియు కథలు.",
        chapters: buildChapters(2, "Telugu", "c2-tel", [
          { title: "వాన, చిలకల్లారా చిలకల్లారా! (Rain & Oh Parrots!)", titleTe: "వాన, చిలకల్లారా చిలకల్లారా!", sem: "Semester 1", sub1: ["గుణింతపు గుర్తులు (దీర్ఘం, గుడి)", "ప్రకృతి గేయాలు"], sub2: ["పద నిర్మాణం"], c1: "Introduces nature rhymes about rain and parrots while reinforcing vowel signs (దీర్ఘం ా, గుడి ి) in simple words.", ex1: "వా + న = వాన, చి + ల + క = చిలక.", rx1: "Watching rain showers and green parrots in trees." },
          { title: "పూచినపూలు, పరుగు పందెం (Blossomed Flowers & Running Race)", titleTe: "పూచినపూలు, పరుగు పందెం", sem: "Semester 1", sub1: ["కొమ్ము, కొమ్ము దీర్ఘం (ు, ూ)", "కథ చెప్పడం"], sub2: ["సరళ వాక్యాలు"], c1: "Builds reading fluency with ు and ూ vowel signs through flower poems and a lively animal race story.", ex1: "పూ + లు = పూలు, ప + రు + గు = పరుగు.", rx1: "Taking part in sports day running races at school." },
          { title: "కొంటెకోతి, ఏ ఊరెళదాం (Naughty Monkey & Which Village)", titleTe: "కొంటెకోతి, ఏ ఊరెళదాం", sem: "Semester 1", sub1: ["ఎత్వం, ఏత్వం, ఐత్వం", "కథా భావం"], sub2: ["ప్రశ్న-జవాబులు"], c1: "Teaches vowel signs ె, ే, ై through amusing stories of a naughty monkey and village travel.", ex1: "కో + తి = కోతి, ఎ + ల = ఎల.", rx1: "Visiting neighboring villages by bus during holidays." },
          { title: "అప్పడాలు-బజ్జీలు, సబ్బుబిళ్ళ (Papads-Bajjis & Soap Bar)", titleTe: "అప్పడాలు-బజ్జీలు, సబ్బుబిళ్ళ", sem: "Semester 1", sub1: ["ద్విత్వాక్షరాలు (Double Consonants)", "పొట్టి, పొడుగు శబ్దాలు"], sub2: ["శుభ్రత అలవాట్లు"], c1: "Introduces double consonants (ఒత్తులు: ప్ప, బ్బు, ళ్ళ) using favorite snacks and cleanliness habits.", ex1: "అప్పడాలు (ప ఒత్తు), సబ్బుబిళ్ళ (బ, ళ ఒత్తులు).", rx1: "Washing hands with soap before eating snacks." },
          { title: "చిచ్చుబుడ్డి, అరటి చెట్టు (Sparkler & Banana Tree)", titleTe: "చిచ్చుబుడ్డి, అరటి చెట్టు", sem: "Semester 2", sub1: ["చ, ట ఒత్తు పదాలు", "ప్రకృతి ప్రయోజనాలు"], sub2: ["వాక్య నిర్మాణం"], c1: "Practices consonant conjuncts like చ్చు and ట్టు while learning the many uses of a banana tree.", ex1: "చిచ్చుబుడ్డి, అరటి చెట్టు.", rx1: "Eating meals on banana leaves during family celebrations." },
          { title: "అద్దాలబస్సు, కొయ్యగుర్రం (Glass Bus & Wooden Horse)", titleTe: "అద్దాలబస్సు, కొయ్యగుర్రం", sem: "Semester 2", sub1: ["ద, స, య, ర ఒత్తులు", "బొమ్మల కథలు"], sub2: ["పదజాలం"], c1: "Strengthens reading of conjuncts like ద్ద, స్సు, య్య, ర్ర through joyful toy and bus themes.", ex1: "అద్దాలబస్సు, కొయ్యగుర్రం.", rx1: "Observing traditional wooden toys like Kondapalli toys." },
          { title: "మొక్కజొన్న, అమ్మమ్మగారిల్లు (Maize & Grandma's House)", titleTe: "మొక్కజొన్న, అమ్మమ్మగారిల్లు", sem: "Semester 2", sub1: ["క, న, మ, ల ఒత్తులు", "కుటుంబ అనుబంధం"], sub2: ["కథా సారాంశం"], c1: "Celebrates family love at grandmother's home while practicing క, న, మ, ల ottulu.", ex1: "మొక్కజొన్న, అమ్మమ్మ, ఇల్లు.", rx1: "Visiting grandparents' village during summer vacation." },
          { title: "పాపనవ్వు, ఒత్తులబుట్ట (Baby's Smile & Basket of Ottulu)", titleTe: "పాపనవ్వు, ఒత్తులబుట్ట", sem: "Semester 2", sub1: ["వ, త, ప ఒత్తులు", "ఒత్తుల పునఃశ్చరణ"], sub2: ["సరైన ఉచ్చారణ"], c1: "Consolidates all major Telugu ottulu (conjunct letters) through joyful word baskets and baby-smile rhymes.", ex1: "నవ్వు, బుట్ట, చెట్టు, గుడ్డు.", rx1: "Reading short Telugu storybooks independently." },
          { title: "మ్యావ్ మ్యావ్!, కాలచక్రం (Meow Meow! & Cycle of Time)", titleTe: "మ్యావ్ మ్యావ్!, కాలచక్రం", sem: "Semester 2", sub1: ["సంయుక్తాక్షరాలు", "వారాలు & నెలలు తెలుగులో"], sub2: ["కాలం విలువ"], c1: "Introduces days of the week and seasons in Telugu along with mixed consonant conjuncts.", ex1: "ఆదివారం, సోమవారం... and కాలచక్రం.", rx1: "Understanding morning, noon, evening, and seasonal changes." }
        ])
      },
      {
        id: "c2-english",
        name: "English",
        nameTe: "ఆంగ్ల భాష (Blossoms - 2)",
        icon: "🔤",
        textbookTitle: "Blossoms - 2 (English Reader)",
        textbookTitleTe: "బ్లాసమ్స్ - 2 (ఇంగ్లీష్)",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "Short stories, polite dialogues, singular-plural, prepositions, festivals, community helpers, and daily routines.",
        descriptionTe: "కథలు, సంభాషణలు, ప్రాథమిక వ్యాకరణం మరియు దినచర్య.",
        chapters: buildChapters(2, "English", "c2-eng", [
          { title: "School and Play (Welcome to School, Let's Play)", titleTe: "బడి మరియు ఆటలు", sem: "Semester 1", sub1: ["School Objects & Classroom Words", "Action & Play Vocabulary"], sub2: ["Polite Greetings"], c1: "Students talk about classroom items (desk, chalk, board, bag) and playground games in simple sentences.", ex1: "'May I come in?' and 'Let's play together.'", rx1: "Greeting teachers and playing safely on the school ground." },
          { title: "I and My House (May I Help You?, My House)", titleTe: "నేను మరియు నా ఇల్లు", sem: "Semester 1", sub1: ["Rooms in a House", "Polite Requests ('May I help you?')"], sub2: ["Helping at Home"], c1: "Teaches names of rooms (kitchen, bedroom, living room) and polite helping phrases.", ex1: "'May I help you, Mother?' / 'There is a table in the room.'", rx1: "Keeping books and shoes neatly in their proper place." },
          { title: "Food and Habits (What Am I?, I Am Perfect)", titleTe: "ఆహారం మరియు అలవాట్లు", sem: "Semester 1", sub1: ["Healthy Food & Riddles", "Clean Habits"], sub2: ["Describing Words"], c1: "Uses fun riddles ('What Am I?') to describe fruits/foods and promotes healthy hygiene habits.", ex1: "'I am yellow and sweet. Monkeys love me. Who am I? Banana!'", rx1: "Brushing twice a day and eating fresh home-cooked meals." },
          { title: "Gardening (Let's Plant, Colourful Garden)", titleTe: "తోటపని", sem: "Semester 1", sub1: ["Parts of a Plant", "Colours of Flowers"], sub2: ["Singular & Plural"], c1: "Explores planting seeds, watering plants, and naming flower colours while practicing singular and plural forms (flower/flowers).", ex1: "One red rose; five yellow sunflowers.", rx1: "Watering a small tulsi or marigold plant at home." },
          { title: "Our Celebrations (Our Festivals, Ravi's Birthday)", titleTe: "మన పండుగలు & వేడుకలు", sem: "Semester 2", sub1: ["Festivals of India & AP", "Birthday Vocabulary"], sub2: ["Greeting Wishes"], c1: "Celebrates Sankranti, Diwali, Eid, Christmas, and birthdays while teaching polite wishes.", ex1: "'Happy Sankranti!' / 'Thank you for the gift!'", rx1: "Making colourful rangoli and sharing sweets with neighbours." },
          { title: "Our Community and People (My Grandpa's Village, Our Helpers)", titleTe: "మన గ్రామం & సహాయకులు", sem: "Semester 2", sub1: ["Community Helpers (Doctor, Teacher, Farmer, Postman)", "Village Life"], sub2: ["Naming Occupations"], c1: "Introduces people who help society every day and compares village and town surroundings.", ex1: "'A farmer grows crops. A doctor treats sick people.'", rx1: "Thanking the school bus driver, sanitation worker, or shopkeeper." },
          { title: "Things and Vehicles (Our Fair, My Talking Car)", titleTe: "వస్తువులు & వాహనాలు", sem: "Semester 2", sub1: ["Transport (Bus, Train, Bicycle, Boat)", "Prepositions (in, on, under)"], sub2: ["Describing Travel"], c1: "Teaches vehicle names and simple position words (in, on, under) through stories about a village fair and a talking car.", ex1: "'The bag is ON the seat. The ball is UNDER the chair.'", rx1: "Looking both ways before crossing a road." },
          { title: "Time (My Routine)", titleTe: "సమయం & నా దినచర్య", sem: "Semester 2", sub1: ["Telling Daily Time", "Routine Sentences"], sub2: ["Simple Present Verbs"], c1: "Helps students describe their daily schedule from morning wake-up to bedtime using clear time phrases.", ex1: "'I wake up at 6 o'clock. I go to school at 9 o'clock.'", rx1: "Packing the school bag on time every evening." }
        ])
      },
      {
        id: "c2-math",
        name: "Mathematics",
        nameTe: "గణితం (Maths Magic - 2)",
        icon: "🔢",
        textbookTitle: "Maths Magic - 2 (Semester 1 & 2)",
        textbookTitleTe: "గణితం - 2 (సెమిస్టర్ 1 & 2)",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "3-digit numbers, addition & subtraction with regrouping, introduction to multiplication & division, 3D/2D shapes, calendar, and measurement.",
        descriptionTe: "మూడంకెల సంఖ్యలు, కూడిక, తీసివేత, గుణకారం, భాగహారం, ఆకారాలు మరియు కొలతలు.",
        chapters: buildChapters(2, "Mathematics", "c2-math", [
          { title: "Shall we count", titleTe: "లెక్కిద్దామా", sem: "Semester 1", sub1: ["Counting in Groups of 10", "Reading 2-Digit & 3-Digit Numbers"], sub2: ["Number Names & Place Value"], c1: "Moves from two-digit numbers to hundreds by bundling tens into hundreds (10 tens = 1 hundred).", ex1: "100 + 20 + 5 = 125.", rx1: "Counting bundles of 100 tickets or beads." },
          { title: "Let us Add", titleTe: "కూడుదాం", sem: "Semester 1", sub1: ["Adding 2-Digit Numbers", "Addition with Carry Over (Regrouping)"], sub2: ["Word Problems"], c1: "Explains column addition of tens and ones, including carrying 10 ones into the tens column.", ex1: "28 + 15: 8+5=13 (write 3, carry 1 ten) → 43.", rx1: "Adding total cost of two notebooks at a shop." },
          { title: "How much Left", titleTe: "ఇంకా ఎంత మిగిలింది", sem: "Semester 1", sub1: ["2-Digit Subtraction", "Borrowing (Regrouping)"], sub2: ["Comparing Differences"], c1: "Teaches subtraction with borrowing when the top ones digit is smaller than the bottom ones digit.", ex1: "42 - 17 = 25 (borrow 1 ten = 10 ones so 12 - 7 = 5).", rx1: "Finding change left after paying ₹50 for a ₹35 toy." },
          { title: "Play with Numbers", titleTe: "సంఖ్యలతో ఆడుకుందాం", sem: "Semester 1", sub1: ["3-Digit Numbers up to 999", "Expanded Form & Ordering"], sub2: ["Even & Odd Patterns"], c1: "Explores hundreds, tens, and ones up to 999, comparing numbers using <, >, and =.", ex1: "346 = 300 + 40 + 6; 412 > 389.", rx1: "Reading house numbers or bus route numbers." },
          { title: "How many Times?", titleTe: "ఎన్ని సార్లు? (గుణకారం)", sem: "Semester 2", sub1: ["Repeated Addition", "Multiplication Symbol '×'"], sub2: ["Tables 2 to 5"], c1: "Introduces multiplication as fast repeated addition of equal groups.", ex1: "4 + 4 + 4 = 3 × 4 = 12.", rx1: "Counting wheels on 5 bicycles: 5 × 2 = 10 wheels." },
          { title: "Share it", titleTe: "పంచుకుందాం (భాగహారం)", sem: "Semester 2", sub1: ["Equal Sharing", "Repeated Subtraction"], sub2: ["Division Symbol '÷'"], c1: "Introduces division as sharing items equally among friends or making equal groups.", ex1: "12 chocolates shared equally among 3 friends = 12 ÷ 3 = 4 each.", rx1: "Distributing crayons equally among 4 classmates." },
          { title: "Shapes around us", titleTe: "మన చుట్టూ ఉన్న ఆకారాలు", sem: "Semester 2", sub1: ["Flat Shapes (Circle, Square, Triangle, Rectangle)", "Solid Shapes (Cube, Cuboid, Cylinder, Sphere, Cone)"], sub2: ["Rolling vs Sliding"], c1: "Distinguishes flat 2D shapes from 3D solid objects and checks which solids roll (sphere/cylinder) or slide (cube).", ex1: "A ball is a sphere (rolls); a book is a cuboid (slides).", rx1: "Spotting cylinders (water bottle) and cones (birthday cap) at home." },
          { title: "My Diary", titleTe: "నా డైరీ (కాలం & క్యాలెండర్)", sem: "Semester 2", sub1: ["Days, Weeks, Months", "Reading a Calendar"], sub2: ["Reading Hour & Half-Hour on Clock"], c1: "Connects daily diaries to calendar dates, days of the week, and basic clock reading.", ex1: "7 days make 1 week; 12 months make 1 year.", rx1: "Marking school holidays and birthdays on a calendar." },
          { title: "Let us Measure", titleTe: "కొలుద్దాం", sem: "Semester 2", sub1: ["Length (cm, m)", "Weight & Capacity Comparisons"], sub2: ["Choosing the Right Tool"], c1: "Moves from handspans to standard length hints (centimetres and metres) and compares weights and liquid capacities.", ex1: "A pencil is measured in centimetres; a classroom wall in metres.", rx1: "Seeing milk packets sold in litres/millilitres and rice in kilograms." }
        ])
      }
    ]
  };

  /* ========================================================================
     CLASS 3 — AP SCERT OFFICIAL CURRICULUM
     Subjects: Telugu (Telugu Thota - 3), English (Blossoms - 3),
               Mathematics (Maths Magic - 3), EVS (Our World - 3)
     ======================================================================== */
  AP_SCERT_SYLLABUS[3] = {
    grade: 3,
    stage: "Preparatory Stage (Class 3)",
    stageTe: "ప్రాథమిక దశ (3వ తరగతి)",
    board: "AP SCERT (Andhra Pradesh State Board)",
    academicYear: "2024–25 / 2025–26",
    subjects: [
      {
        id: "c3-telugu",
        name: "Telugu",
        nameTe: "తెలుగు తోట - 3",
        forceTelugu: true,
        icon: "🪶",
        textbookTitle: "తెలుగు తోట - 3 (Telugu Thota - 3)",
        textbookTitleTe: "తెలుగు తోట - 3",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "తెలుగు తల్లి గేయం, నీతి కథలు, పొడుపు కథలు, పద్యరత్నాలు మరియు తెలుగు వ్యాకరణం పరిచయం.",
        descriptionTe: "గేయాలు, కథలు, పద్యాలు మరియు భాషాంశాలు.",
        chapters: buildChapters(3, "Telugu", "c3-tel", [
          { title: "తెలుగు తల్లి (Telugu Talli Poem)", titleTe: "తెలుగు తల్లి", sub1: ["గేయ భావం", "సంయుక్తాక్షర పదాలు"], sub2: ["మాతృభాషా ప్రేమ"], c1: "Celebrates the sweetness and cultural richness of the Telugu language and Andhra heritage.", ex1: "గేయాన్ని రాగంతో, భావంతో పాడటం.", rx1: "Speaking politely in Telugu at home and school." },
          { title: "మర్యాద చేద్దాం (Let's Give Respect)", titleTe: "మర్యాద చేద్దాం", sub1: ["మంచి ప్రవర్తన", "పెద్దలను గౌరవించడం"], sub2: ["సంభాషణ నైపుణ్యం"], c1: "Teaches politeness, respect toward elders, and good manners through a moral story.", ex1: "అతిథులు వచ్చినప్పుడు నమస్కరించి ఆహ్వానించడం.", rx1: "Respecting teachers, parents, and elders every day." },
          { title: "మంచి బాలుడు (The Good Boy)", titleTe: "మంచి బాలుడు", sub1: ["నిజాయితీ & సాయం", "విరామ చిహ్నాలు"], sub2: ["నామవాచకాలు పరిచయం"], c1: "Shows how honesty, kindness, and helping others make someone a good student and citizen.", ex1: "కథలోని ప్రధాన పాత్ర మంచి గుణాలను గుర్తించడం.", rx1: "Helping a classmate who dropped their books." },
          { title: "నా బాల్యం (My Childhood)", titleTe: "నా బాల్యం", sub1: ["బాల్య జ్ఞాపకాలు", "క్రియ పదాలు"], sub2: ["స్వీయ అనుభవాలు రాయడం"], c1: "Encourages children to describe joyful childhood games, nature, and school memories.", ex1: "నాకు ఇష్టమైన ఆట గురించి 4 వాక్యాలు రాయడం.", rx1: "Sharing childhood stories with grandparents." },
          { title: "పొడుపు విడుపు (Riddles)", titleTe: "పొడుపు విడుపు", sub1: ["తెలుగు పొడుపు కథలు", "తార్కిక ఆలోచన"], sub2: ["పదజాల విస్తరణ"], c1: "Traditional Telugu riddles sharpen thinking and introduce clever wordplay.", ex1: "తెల్లని పొలంలో నల్లని విత్తనాలు – ఏమిటి? (కాగితం, అక్షరాలు!).", rx1: "Asking riddles with friends during leisure time." },
          { title: "మేమే మేక పిల్ల (We Are the Goat Kids)", titleTe: "మేమే మేక పిల్ల", sub1: ["జంతువుల కథ", "సమైక్యత బలం"], sub2: ["ఏకవచనం – బహువచనం"], c1: "An animal story teaching alertness, teamwork, and how staying united keeps us safe.", ex1: "మేక – మేకలు, పిల్ల – పిల్లలు (ఏకవచన, బహువచన రూపాలు).", rx1: "Working together as a team during school group activities." },
          { title: "పద్యరత్నాలు (Poetic Gems)", titleTe: "పద్యరత్నాలు", sub1: ["వేమన & సుమతి శతక పద్యాలు", "పద్య భావాలు"], sub2: ["నీతి బోధన"], c1: "Short classic Telugu sataka poems teach timeless values like truth, charity, and friendship.", ex1: "'అల్పుడెపుడు పల్కు నాడంబరముగాను' పద్య భావం నేర్చుకోవడం.", rx1: "Practicing humility and kindness in daily life." },
          { title: "మా ఊరి ఏరు (The Stream of Our Village)", titleTe: "మా ఊరి ఏరు", sub1: ["గ్రామ ప్రకృతి", "నీటి వనరుల సంరక్షణ"], sub2: ["విశేషణాలు"], c1: "Describes the beauty of a village stream, crops, and why keeping rivers and water clean matters.", ex1: "చల్లని నీరు, పచ్చని పొలాలు వంటి విశేషణాలు గుర్తించడం.", rx1: "Keeping local ponds and canals free of plastic waste." },
          { title: "తొలిపండుగ (The First Festival)", titleTe: "తొలిపండుగ", sub1: ["ఉగాది పండుగ విశేషాలు", "షడ్రుచులు"], sub2: ["తెలుగు సంవత్సరాది"], c1: "Explains Ugadi, the Telugu New Year, including Ugadi pachadi's six tastes symbolizing life's experiences.", ex1: "తీపి, పులుపు, కారం, ఉప్పు, వగరు, చేదు (షడ్రుచులు).", rx1: "Celebrating Ugadi with family and elders." }
        ])
      },
      {
        id: "c3-english",
        name: "English",
        nameTe: "ఆంగ్ల భాష (Blossoms - 3)",
        icon: "📖",
        textbookTitle: "Blossoms - 3 (English Reader)",
        textbookTitleTe: "బ్లాసమ్స్ - 3 (ఇంగ్లీష్)",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "8 classic stories and fables with comprehension, nouns, verbs, adjectives, punctuation, and guided writing.",
        descriptionTe: "కథలు, పదజాలం మరియు ప్రాథమిక ఇంగ్లీష్ గ్రామర్.",
        chapters: buildChapters(3, "English", "c3-eng", [
          { title: "Tenali Rama and Thieves", titleTe: "తెనాలి రామ మరియు దొంగలు", sub1: ["Presence of Mind", "Story Comprehension"], sub2: ["Nouns & Opposites"], c1: "Tenali Rama uses cleverness instead of fear to trick thieves into watering his garden all night.", ex1: "Opposite words: clever × foolish, full × empty.", rx1: "Staying calm and thinking smartly when facing a problem." },
          { title: "The Recipe Book", titleTe: "వంటకాల పుస్తకం", sub1: ["Sequencing Instructions", "Kitchen Vocabulary"], sub2: ["Imperative Verbs"], c1: "Teaches step-by-step instruction words (wash, cut, mix, boil) through a fun cooking story.", ex1: "First wash the fruits, then slice them neatly.", rx1: "Reading simple recipe steps or craft instructions." },
          { title: "The Loyal Mongoose", titleTe: "విశ్వాసమైన ముంగిస", sub1: ["Think Before You Act", "Story Moral"], sub2: ["Past Tense Verbs"], c1: "A Panchatantra tale warning against acting in anger without checking the truth first.", ex1: "Past tense: go → went, see → saw, save → saved.", rx1: "Checking facts calmly before blaming someone." },
          { title: "Help Me Please", titleTe: "దయచేసి సహాయం చేయండి", sub1: ["Polite Requests", "Kindness to Animals/Friends"], sub2: ["Pronouns"], c1: "Highlights polite phrases ('Please', 'Excuse me', 'Thank you') and helping those in need.", ex1: "'Could you please pass the book?'", rx1: "Offering your seat or helping someone carry a heavy bag." },
          { title: "The Good Samaritan", titleTe: "మంచి సమరయుడు", sub1: ["Compassion & Empathy", "Helping Strangers Safely"], sub2: ["Adjectives"], c1: "Shows that true kindness means helping anyone in distress regardless of differences.", ex1: "Adjectives: kind man, injured traveller, helpful friend.", rx1: "Helping an injured classmate get first aid at school." },
          { title: "Do Good and Reap Good", titleTe: "మంచి చేస్తే మంచే జరుగుతుంది", sub1: ["Kindness Returns", "Cause & Effect"], sub2: ["Punctuation Marks"], c1: "Illustrates how good deeds come back to help us when we least expect it.", ex1: "Using capital letters, full stops (.), and question marks (?).", rx1: "Being helpful to neighbours and classmates." },
          { title: "The Lazy Grasshopper", titleTe: "సోమరి మిడత", sub1: ["Hard Work vs Laziness", "Planning Ahead"], sub2: ["Ants & Seasons Vocabulary"], c1: "Contrasts the hardworking ants who store food for winter with the carefree grasshopper.", ex1: "Singular/Plural: ant → ants, leaf → leaves.", rx1: "Completing homework regularly instead of waiting until exam night." },
          { title: "King Sibi and the Dove", titleTe: "శిబి చక్రవర్తి మరియు పావురం", sub1: ["Protecting the Weak", "Sacrifice & Justice"], sub2: ["Question Framing"], c1: "Narrates King Sibi's noble promise to protect a frightened dove from a hungry eagle with fairness to both.", ex1: "Framing questions with Who, What, Where, Why.", rx1: "Standing up fairly for younger children and animals." }
        ])
      },
      {
        id: "c3-math",
        name: "Mathematics",
        nameTe: "గణితం (Maths Magic - 3)",
        icon: "📐",
        textbookTitle: "Maths Magic - 3 (Semester 1 & 2)",
        textbookTitleTe: "గణితం - 3 (సెమిస్టర్ 1 & 2)",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "3-digit & 4-digit numbers, addition, subtraction, multiplication, division, measurement, clock time, data handling, and patterns.",
        descriptionTe: "సంఖ్యలు, నాలుగు ప్రాథమిక ప్రక్రియలు, కొలతలు, సమయం మరియు నమూనాలు.",
        chapters: buildChapters(3, "Mathematics", "c3-math", [
          { title: "Let's Recall", titleTe: "పునఃశ్చరణ", sem: "Semester 1", sub1: ["Reviewing 2-Digit Operations", "Shapes & Patterns"], sub2: ["Mental Math"], c1: "Refreshes Class 2 counting, addition, subtraction, and basic shapes before moving to larger numbers.", ex1: "45 + 23 = 68; 70 - 25 = 45.", rx1: "Quickly adding marks scored in two small class tests." },
          { title: "Numbers", titleTe: "సంఖ్యలు", sem: "Semester 1", sub1: ["3-Digit & 4-Digit Numbers", "Place Value & Face Value"], sub2: ["Ascending & Descending Order"], c1: "Expands place value to Thousands, Hundreds, Tens, and Ones and teaches ordering numbers.", ex1: "In 472, place value of 7 is 70 and face value is 7.", rx1: "Reading page numbers in thick storybooks or price tags." },
          { title: "Additions", titleTe: "కూడికలు", sem: "Semester 1", sub1: ["3-Digit Addition with Regrouping", "Word Problems"], sub2: ["Estimating Sums"], c1: "Practices adding 3-digit numbers accurately with carry-over across ones, tens, and hundreds.", ex1: "248 + 135 = 383.", rx1: "Calculating total students across three sections of Class 3." },
          { title: "Subtraction", titleTe: "తీసివేతలు", sem: "Semester 1", sub1: ["3-Digit Subtraction with Borrowing", "Checking with Addition"], sub2: ["Word Problems"], c1: "Solves 3-digit subtraction problems and verifies answers using reverse addition.", ex1: "504 - 238 = 266 (Check: 266 + 238 = 504).", rx1: "Finding how many more kilometres remain on a road trip." },
          { title: "Multiplication", titleTe: "గుణకారం", sem: "Semester 1", sub1: ["Tables 1 to 10", "2-Digit × 1-Digit Multiplication"], sub2: ["Properties of 0 and 1"], c1: "Teaches multiplication tables up to 10 and multiplying 2-digit numbers step by step. Any number × 0 = 0; × 1 = same number.", ex1: "24 × 3 = (20 × 3) + (4 × 3) = 60 + 12 = 72.", rx1: "Finding cost of 6 notebooks at ₹15 each." },
          { title: "Let's Share (Division)", titleTe: "పంచుకుందాం (భాగహారం)", sem: "Semester 2", sub1: ["Equal Grouping", "Division as Inverse of Multiplication"], sub2: ["Quotient & Remainder"], c1: "Connects division with multiplication tables and introduces dividend, divisor, quotient, and remainder.", ex1: "29 ÷ 4 gives quotient 7 and remainder 1.", rx1: "Sharing 20 marbles equally among 5 friends." },
          { title: "Measurement", titleTe: "కొలతలు", sem: "Semester 2", sub1: ["Length (cm, m)", "Weight (g, kg)", "Capacity (mL, L)"], sub2: ["Choosing Standard Units"], c1: "Introduces standard metric units: centimetres/metres for length, grams/kilograms for weight, and millilitres/litres for liquids.", ex1: "1 metre = 100 centimetres; 1 kg = 1000 grams.", rx1: "Buying 1 kg of sugar and 500 mL of milk." },
          { title: "Time", titleTe: "సమయం", sem: "Semester 2", sub1: ["Reading Hours & Minutes on Analog Clock", "a.m. vs p.m. Ideas"], sub2: ["Calendar Calculations"], c1: "Teaches reading the hour hand and minute hand (multiples of 5 minutes) and counting days in months.", ex1: "Hour hand near 4 and minute hand on 6 means 4:30.", rx1: "Checking the wall clock for school assembly and lunch break." },
          { title: "Data Handling", titleTe: "దత్తాంశ నిర్వహణ", sem: "Semester 2", sub1: ["Tally Marks", "Pictographs"], sub2: ["Interpreting Simple Tables"], c1: "Organizes raw counts into neat tally charts and picture graphs (pictographs) to answer comparison questions.", ex1: "If 1 star picture = 2 students, 4 stars = 8 students.", rx1: "Recording favorite fruits of classmates in a class chart." },
          { title: "Patterns", titleTe: "నమూనాలు", sem: "Semester 2", sub1: ["Growing Number Patterns", "Geometric & Symmetry Patterns"], sub2: ["Tiling (Tessellation) Ideas"], c1: "Identifies arithmetic rules in growing number sequences and repeating geometric patterns.", ex1: "5, 10, 15, 20, ___ → add 5 each time, so next is 25.", rx1: "Observing brick wall patterns and Rangoli symmetry." }
        ])
      },
      {
        id: "c3-evs",
        name: "Environmental Studies (EVS)",
        nameTe: "పరిసరాల విజ్ఞానం (Our World - 3)",
        icon: "🌱",
        textbookTitle: "Our World - 3 (EVS)",
        textbookTitleTe: "మన ప్రపంచం - 3 (EVS)",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "Family, plants, animals, body parts, food, water, shelter, travel, community, games, and directions.",
        descriptionTe: "కుటుంబం, మొక్కలు, జంతువులు, ఆహారం, నీరు, నివాసం మరియు దిక్కులు.",
        chapters: buildChapters(3, "Environmental Studies (EVS)", "c3-evs", [
          { title: "Family (Rani's Happy Family)", titleTe: "కుటుంబం", sub1: ["Nuclear & Joint Families", "Family Relationships & Care"], sub2: ["Helping One Another"], c1: "Explains how family members love, care, and share responsibilities in nuclear and joint families.", ex1: "Parents, grandparents, and children sharing chores.", rx1: "Helping elders and keeping family photos or family trees." },
          { title: "Plants Around Us", titleTe: "మన చుట్టూ ఉన్న మొక్కలు", sub1: ["Herbs, Shrubs, Trees, Climbers & Creepers", "Parts of a Plant"], sub2: ["Uses of Plants"], c1: "Classifies plants by stem thickness and height—trees, shrubs, herbs, climbers, and creepers—and lists uses of plants.", ex1: "Mango is a tree; rose is a shrub; mint is a herb; grapevine is a climber.", rx1: "Observing neem, tulsi, and coconut trees in your village or town." },
          { title: "Animals Around Us", titleTe: "మన చుట్టూ ఉన్న జంతువులు", sub1: ["Land, Water & Tree Animals", "Food Habits (Herbivores, Carnivores, Omnivores)"], sub2: ["Caring for Animals"], c1: "Groups animals by habitat and food habits and teaches kindness to pets and wildlife.", ex1: "Cow eats grass (herbivore); lion eats meat (carnivore).", rx1: "Providing water bowls for birds on hot summer days." },
          { title: "Our Body Parts", titleTe: "మన శరీర భాగాలు", sub1: ["External Organs & Sense Organs", "Personal Hygiene"], sub2: ["Good Posture"], c1: "Explores the five sense organs (eyes, ears, nose, tongue, skin) and daily cleanliness habits.", ex1: "Tongue helps us taste sweet, sour, salty, and bitter.", rx1: "Bathing daily and trimming nails regularly." },
          { title: "Food Keeps Us Fit and Healthy", titleTe: "ఆరోగ్యకరమైన ఆహారం", sub1: ["Plant & Animal Food Sources", "Balanced Meals & Clean Water"], sub2: ["Avoid Junk Food"], c1: "Explains why we need nutritious food for energy, growth, and protection from illness.", ex1: "Rice and millets give energy; pulses build muscles; fruits protect health.", rx1: "Eating colourful vegetables and seasonal fruits daily." },
          { title: "Water – The Gift from Nature", titleTe: "నీరు – ప్రకృతి వరం", sub1: ["Sources of Water", "Uses & Conservation of Water"], sub2: ["Clean Drinking Water"], c1: "Lists natural water sources (rain, rivers, lakes, wells) and explains why every drop must be saved.", ex1: "Turning off the tap while brushing saves buckets of water.", rx1: "Boiling or filtering water before drinking." },
          { title: "Shelter for All", titleTe: "అందరికీ నివాసం", sub1: ["Types of Houses (Hut, Pucca House, Apartment)", "Animal Shelters"], sub2: ["Keeping Houses Clean"], c1: "Compares different human houses and animal homes (nest, kennel, shed, burrow) suited to local weather.", ex1: "Sloping roofs help rainwater slide off in rainy regions.", rx1: "Keeping rooms airy, bright, and clean." },
          { title: "Let's Travel Together", titleTe: "కలిసి ప్రయాణిద్దాం", sub1: ["Land, Water & Air Transport", "Road Safety Rules"], sub2: ["Traffic Signals"], c1: "Categorizes vehicles by travel medium and teaches zebra crossings and traffic signal colours.", ex1: "Red means Stop, Yellow means Wait/Ready, Green means Go.", rx1: "Using footpaths and looking left-right before crossing." },
          { title: "Together with Everyone", titleTe: "అందరితో కలిసి", sub1: ["Our Neighbourhood & Community", "Festivals & Sharing"], sub2: ["Respecting Diversity"], c1: "Shows how neighbours, schools, hospitals, and post offices support everyone in a community.", ex1: "Sharing festival sweets with neighbours.", rx1: "Participating in school Clean & Green drives." },
          { title: "Games and Recreation", titleTe: "ఆటలు & వినోదం", sub1: ["Indoor vs Outdoor Games", "Traditional Games of AP"], sub2: ["Team Spirit"], c1: "Distinguishes indoor games (chess, carrom) from outdoor games (kabaddi, kho-kho, cricket) and stresses teamwork.", ex1: "Playing Kabaddi improves stamina and teamwork.", rx1: "Playing outdoors every evening instead of excessive screen time." },
          { title: "This is the Way", titleTe: "ఇదే దారి (దిక్కులు)", sub1: ["Four Cardinal Directions (East, West, North, South)", "Reading Simple Landmarks"], sub2: ["Left & Right Orientation"], c1: "Teaches how to find East, West, North, and South using the rising sun and simple sketch maps.", ex1: "Facing the rising sun means facing East; West is behind you, North is to your left, South is to your right.", rx1: "Giving clear directions to reach your school from home." }
        ])
      }
    ]
  };

  /* ========================================================================
     CLASS 4 — AP SCERT OFFICIAL CURRICULUM
     Subjects: Telugu (Telugu Thota - 4), English (Blossoms - 4),
               Mathematics (Maths Magic - 4), EVS (Our World - 4)
     ======================================================================== */
  AP_SCERT_SYLLABUS[4] = {
    grade: 4,
    stage: "Preparatory Stage (Class 4)",
    stageTe: "ప్రాథమిక దశ (4వ తరగతి)",
    board: "AP SCERT (Andhra Pradesh State Board)",
    academicYear: "2024–25 / 2025–26",
    subjects: [
      {
        id: "c4-telugu",
        name: "Telugu",
        nameTe: "తెలుగు తోట - 4",
        forceTelugu: true,
        icon: "🪶",
        textbookTitle: "తెలుగు తోట - 4 (Telugu Thota - 4)",
        textbookTitleTe: "తెలుగు తోట - 4",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "గాంధీ మహాత్ముడు, దేశమును ప్రేమించుమన్నా, పద్యరత్నాలు, జానపద కళలు మరియు తెలుగు వ్యాకరణం.",
        descriptionTe: "కథలు, గేయాలు, పద్యాలు మరియు భాషాంశాలు.",
        chapters: buildChapters(4, "Telugu", "c4-tel", [
          { title: "గాంధీ మహాత్ముడు (Mahatma Gandhi)", titleTe: "గాంధీ మహాత్ముడు", sub1: ["సత్యం – అహింస", "గేయ భావం"], sub2: ["పర్యాయపదాలు"], c1: "Honours Mahatma Gandhi's values of truth, non-violence, and simplicity through poetic verses.", ex1: "గాంధీజీ సత్యం, అహింస మార్గాలను అనుసరించారు.", rx1: "Always speaking the truth even when it is difficult." },
          { title: "గోపాల్ తెలివి (Gopal's Wisdom)", titleTe: "గోపాల్ తెలివి", sub1: ["సమయస్ఫూర్తి", "సంభాషణలు"], sub2: ["నామవాచకం, సర్వనామం"], c1: "Shows how quick wit and logical thinking solve tricky problems fairly.", ex1: "గోపాల్ తెలివిగా సమస్యను పరిష్కరించాడు.", rx1: "Thinking calmly before answering tricky riddles or questions." },
          { title: "దేశమును ప్రేమించుమన్నా… (Love the Nation)", titleTe: "దేశమును ప్రేమించుమన్నా…", sub1: ["గురజాడ అప్పారావు గేయం", "దేశభక్తి & ఐక్యత"], sub2: ["క్రియ – విశేషణం"], c1: "Gurajada Apparao's famous song teaches that true patriotism means serving people, working hard, and staying united.", ex1: "'దేశమంటే మట్టి కాదోయ్, దేశమంటే మనుషులోయ్'.", rx1: "Keeping public places clean and helping fellow citizens." },
          { title: "పరివర్తన (Transformation)", titleTe: "పరివర్తన", sub1: ["మంచి మార్పు", "నిజజీవిత నీతి"], sub2: ["వ్యతిరేక పదాలు"], c1: "A story about how patience and kindness bring positive change in someone's behaviour.", ex1: "మంచి అలవాట్లు మన జీవితాన్ని అందంగా మారుస్తాయి.", rx1: "Turning a bad habit like wasting time into a good study habit." },
          { title: "సత్యమహిమ (Greatness of Truth)", titleTe: "సత్యమహిమ", sub1: ["నిజాయితీ ఫలితం", "కథా నిర్మాణం"], sub2: ["విభక్తులు పరిచయం"], c1: "Illustrates that truth always triumphs and earns everyone's trust.", ex1: "నిజాయితీగా ఉండటం వల్ల గౌరవం పెరుగుతుంది.", rx1: "Admitting a mistake honestly to parents or teachers." },
          { title: "ముగ్గుల్లో సంక్రాంతి (Sankranti in Rangoli)", titleTe: "ముగ్గుల్లో సంక్రాంతి", sub1: ["సంక్రాంతి పండుగ విశేషాలు", "ఆంధ్ర సంస్కృతి"], sub2: ["జానపద పాటలు"], c1: "Celebrates Andhra's harvest festival Sankranti—Bhogi, Makara Sankranti, Kanuma, colourful muggulu, and farmers' joy.", ex1: "సంక్రాంతి పండుగలో గంగిరెద్దులు, హరిదాసులు, ముగ్గులు.", rx1: "Drawing geometric muggulu with rice flour during Sankranti." },
          { title: "పద్యరత్నాలు (Poetic Gems)", titleTe: "పద్యరత్నాలు", sub1: ["శతక పద్యాలు", "భావం & నీతి"], sub2: ["పద్య పఠనం"], c1: "Classic Telugu poems teach compassion, value of education, and respect for hard work.", ex1: "పద్యాన్ని రాగయుక్తంగా చదివి భావాన్ని సొంత మాటల్లో చెప్పడం.", rx1: "Respecting learning tools and teachers." },
          { title: "బారిష్టర్ పార్వతీశం (Barrister Parvateesam)", titleTe: "బారిష్టర్ పార్వతీశం", sub1: ["హాస్య సాహిత్యం", "మొక్కుబడి ప్రయాణం"], sub2: ["హాస్య సన్నివేశాలు"], c1: "A humorous classic excerpt by Mokkapati Narasimha Sastri describing Parvateesam's funny travel experiences.", ex1: "హాస్యభరితమైన సంభాషణలను ఆస్వాదించడం.", rx1: "Reading clean humorous stories with family." },
          { title: "రాజు-కవి (The King and the Poet)", titleTe: "రాజు-కవి", sub1: ["కళలకు గౌరవం", "తెలుగు సాహిత్యం"], sub2: ["సమానార్థక పదాలు"], c1: "Highlights the respect given to poets and scholars in royal courts and the power of thoughtful words.", ex1: "కవి రాజు – సాహిత్య పోషణ.", rx1: "Appreciating poetry, music, and art in school competitions." }
        ])
      },
      {
        id: "c4-english",
        name: "English",
        nameTe: "ఆంగ్ల భాష (Blossoms - 4)",
        icon: "📖",
        textbookTitle: "Blossoms - 4 (English Reader)",
        textbookTitleTe: "బ్లాసమ్స్ - 4 (ఇంగ్లీష్)",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "Inspiring biographies, moral tales, poems, grammar (tenses, degrees, prepositions), and creative writing.",
        descriptionTe: "కథలు, జీవిత చరిత్రలు, పద్యాలు మరియు ఇంగ్లీష్ గ్రామర్.",
        chapters: buildChapters(4, "English", "c4-eng", [
          { title: "Three Butterflies", titleTe: "మూడు సీతాకోకచిలుకలు", sub1: ["True Friendship & Unity", "Story Comprehension"], sub2: ["Nouns & Verbs"], c1: "Three colourful butterflies refuse to leave each other in the rain, proving true friendship stays together in hard times.", ex1: "'We will stay together, rain or shine!'", rx1: "Standing by friends when they need support." },
          { title: "Major Dhyan Chand", titleTe: "మేజర్ ధ్యాన్ చంద్", sub1: ["Hockey Wizard of India", "Dedication & Sportsmanship"], sub2: ["Past Tense Forms"], c1: "Biography of hockey legend Major Dhyan Chand, showing how discipline and practice bring Olympic glory.", ex1: "India celebrates National Sports Day on August 29 in his honour.", rx1: "Practicing sports regularly with team spirit." },
          { title: "A Trip of Memories", titleTe: "జ్ఞాపకాల ప్రయాణం", sub1: ["Travel Diary & Places", "Descriptive Adjectives"], sub2: ["Writing Short Letters"], c1: "Follows a joyful family journey, teaching travel vocabulary and how to describe memorable sights.", ex1: "Adjectives: scenic hills, cool breeze, historical fort.", rx1: "Writing a short diary entry after a school picnic." },
          { title: "Swami Vivekananda", titleTe: "స్వామి వివేకానంద", sub1: ["Courage & Self-Belief", "Childhood Incidents"], sub2: ["Helping Verbs"], c1: "Shares inspiring incidents from Swami Vivekananda's life teaching concentration, fearlessness, and service.", ex1: "'Arise, awake, and stop not till the goal is reached.'", rx1: "Concentrating fully while studying one topic at a time." },
          { title: "The Magic Fish", titleTe: "మాయా చేప", sub1: ["Contentment vs Greed", "Dialogue Reading"], sub2: ["Adverbs"], c1: "A folktale teaching that greed leads to losing what we already have, while gratitude brings peace.", ex1: "Adverbs: politely, greedily, quietly.", rx1: "Being thankful for what our family provides." },
          { title: "The Rain", titleTe: "వర్షం (పద్యం)", sub1: ["Poetry Appreciation", "Rhyming Words"], sub2: ["Imagery of Monsoon"], c1: "A lyrical poem celebrating raindrops, cool breezes, and how rain refreshes the Earth.", ex1: "Rhyming pairs: rain–lane, fall–all, green–seen.", rx1: "Observing rainbows and puddles after a monsoon shower." },
          { title: "The Seed of Truth", titleTe: "సత్యపు విత్తనం", sub1: ["Honesty Rewarded", "Character Analysis"], sub2: ["Suffixes & Prefixes"], c1: "Pingala brings an empty pot of boiled seeds to the king, winning the throne through complete honesty.", ex1: "honest → honesty; boiled seed cannot sprout.", rx1: "Doing your own project work honestly instead of copying." },
          { title: "Birbal Caught the Thief", titleTe: "బీర్బల్ దొంగను పట్టుకున్నాడు", sub1: ["Clever Investigation", "Reasoning"], sub2: ["Wh-Questions"], c1: "Birbal uses a smart psychological trick with equal sticks to make the guilty thief expose himself.", ex1: "'The thief's stick will grow by two inches!'", rx1: "Using observation and logic to solve puzzles." },
          { title: "The Tree and the River", titleTe: "చెట్టు మరియు నది", sub1: ["Protecting Nature", "Interdependence"], sub2: ["Conjunctions (and, but, because)"], c1: "Explores how trees and rivers sustain life and why humans must stop cutting forests and polluting water.", ex1: "Trees hold soil together AND keep the air fresh.", rx1: "Planting a sapling on World Environment Day." }
        ])
      },
      {
        id: "c4-math",
        name: "Mathematics",
        nameTe: "గణితం (Maths Magic - 4)",
        icon: "📐",
        textbookTitle: "Maths Magic - 4 (Semester 1 & 2)",
        textbookTitleTe: "గణితం - 4 (సెమిస్టర్ 1 & 2)",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "Large numbers up to 10,000+, 4-digit addition & subtraction, multi-digit multiplication & division, geometry, data handling, fractions, and measurements.",
        descriptionTe: "పెద్ద సంఖ్యలు, భిన్నాలు, జ్యామితి, కొలతలు మరియు దత్తాంశ నిర్వహణ.",
        chapters: buildChapters(4, "Mathematics", "c4-math", [
          { title: "Let's Recall", titleTe: "పునఃశ్చరణ", sem: "Semester 1", sub1: ["3-Digit Operations Review", "Basic Shapes & Measurements"], sub2: ["Mental Calculation"], c1: "Reviews Class 3 arithmetic, shapes, and money problems to prepare for 4-digit numbers.", ex1: "365 + 125 = 490.", rx1: "Checking total monthly grocery expenses." },
          { title: "Large Numbers", titleTe: "పెద్ద సంఖ్యలు", sem: "Semester 1", sub1: ["4-Digit & 5-Digit Numbers", "Expanded Form & Comparison"], sub2: ["Indian Place Value System"], c1: "Extends place value to Thousands and Ten Thousands, including number names and rounding.", ex1: "6,482 = 6000 + 400 + 80 + 2.", rx1: "Reading population of a town or price of a bicycle." },
          { title: "Addition", titleTe: "కూడిక", sem: "Semester 1", sub1: ["4-Digit Addition with Regrouping", "Properties of Addition"], sub2: ["Multi-Step Word Problems"], c1: "Adds 4-digit numbers cleanly and uses commutative property (a + b = b + a).", ex1: "2,468 + 1,754 = 4,222.", rx1: "Adding total books in two school library cupboards." },
          { title: "Subtraction", titleTe: "తీసివేత", sem: "Semester 1", sub1: ["4-Digit Subtraction with Borrowing", "Subtracting Across Zeros"], sub2: ["Addition-Subtraction Verification"], c1: "Solves 4-digit subtractions including borrowing across zeros like 4000 - 1256.", ex1: "4000 - 1256 = 2744.", rx1: "Calculating remaining savings after buying school supplies." },
          { title: "Multiplication", titleTe: "గుణకారం", sem: "Semester 1", sub1: ["3-Digit × 1-Digit & 2-Digit × 2-Digit", "Lattice / Column Method"], sub2: ["Word Problems"], c1: "Builds fluency in multiplying 2-digit and 3-digit numbers step by step.", ex1: "34 × 12 = (34 × 10) + (34 × 2) = 340 + 68 = 408.", rx1: "Finding total seats in 18 rows with 24 seats per row." },
          { title: "Division", titleTe: "భాగహారం", sem: "Semester 2", sub1: ["3-Digit ÷ 1-Digit Long Division", "Quotient, Remainder & Check"], sub2: ["Dividing by 10"], c1: "Teaches long division step-by-step and checks results using Dividend = Divisor × Quotient + Remainder.", ex1: "145 ÷ 4 → Quotient = 36, Remainder = 1.", rx1: "Packing 100 laddus into boxes of 8 each." },
          { title: "Geometry", titleTe: "జ్యామితి", sem: "Semester 2", sub1: ["Points, Line Segments, Rays & Angles", "Perimeter & Symmetry"], sub2: ["Circle Centre & Radius"], c1: "Introduces lines, rays, corners/angles, line of symmetry, and boundary (perimeter) of rectangles/squares.", ex1: "Perimeter of a square of side 5 cm = 5 + 5 + 5 + 5 = 20 cm.", rx1: "Measuring ribbon needed to border a square chart paper." },
          { title: "Data Handling", titleTe: "దత్తాంశ నిర్వహణ", sem: "Semester 2", sub1: ["Smart Tables", "Bar Graphs & Pictographs"], sub2: ["Comparing Frequencies"], c1: "Uses bar graphs and smart charts to visualize and compare quantities at a glance.", ex1: "Finding the tallest bar in a class attendance bar graph.", rx1: "Tracking daily rainfall or book reading counts over a week." },
          { title: "Fractions", titleTe: "భిన్నాలు", sem: "Semester 2", sub1: ["Half (1/2), Quarter (1/4), Three-Quarters (3/4)", "Numerator & Denominator"], sub2: ["Equivalent Fractions Intro"], c1: "A fraction represents equal parts of a whole. Top number is numerator; bottom number is denominator.", ex1: "Dividing a chapati into 4 equal pieces and eating 1 piece is 1/4.", rx1: "Sharing a chocolate bar or dosa equally among friends." },
          { title: "Measurements", titleTe: "కొలతలు", sem: "Semester 2", sub1: ["km, m, cm Conversions", "kg & g; L & mL"], sub2: ["Adding & Subtracting Measurements"], c1: "Converts between kilometres/metres, kilograms/grams, and litres/millilitres and solves measurement problems.", ex1: "2 km 350 m = 2350 m; 1 L = 1000 mL.", rx1: "Reading distance signboards between two towns in AP." }
        ])
      },
      {
        id: "c4-evs",
        name: "Environmental Studies (EVS)",
        nameTe: "పరిసరాల విజ్ఞానం (Our World - 4)",
        icon: "🌱",
        textbookTitle: "Our World - 4 (EVS)",
        textbookTitleTe: "మన ప్రపంచం - 4 (EVS)",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "Family changes, green plants, biodiversity, sense organs, community eating, water conservation, professions, transport, communication, and maps.",
        descriptionTe: "కుటుంబం, హరిత ప్రపంచం, జ్ఞానేంద్రియాలు, నీరు, రవాణా మరియు కమ్యూనికేషన్.",
        chapters: buildChapters(4, "Environmental Studies (EVS)", "c4-evs", [
          { title: "Family (Changing Family Structure)", titleTe: "కుటుంబం", sub1: ["Changes in Families Over Time", "Adoption & Care"], sub2: ["Family Values"], c1: "Explores how families grow and change with births, marriages, or job moves while keeping love strong.", ex1: "Grandparents' childhood home vs modern apartment.", rx1: "Making a three-generation family tree." },
          { title: "Green World", titleTe: "హరిత ప్రపంచం", sub1: ["Roots, Stems, Leaves & Flowers", "Photosynthesis Intro"], sub2: ["Protecting Trees"], c1: "Explains functions of roots (absorb water), stems (support & carry), and green leaves (make food with sunlight).", ex1: "Taproot (carrot) vs fibrous root (grass).", rx1: "Growing a bean seed in cotton to watch root and shoot growth." },
          { title: "Animals Around Us", titleTe: "మన చుట్టూ ఉన్న జంతువులు", sub1: ["Animals with Ears & Skin Hair (Viviparous)", "Egg-laying Animals (Oviparous)"], sub2: ["Living in Groups (Herds)"], c1: "Classifies animals that give birth to young ones vs lay eggs, and shows how elephants/bees live in groups.", ex1: "Birds, snakes, and frogs lay eggs; cows and dogs give birth to babies.", rx1: "Watching ant trails carrying food together." },
          { title: "Sense Organs", titleTe: "జ్ఞానేంద్రియాలు", sub1: ["Eyes, Ears, Nose, Tongue, Skin", "Caring for Sense Organs"], sub2: ["Respecting Differently-Abled People"], c1: "Explains how the five sense organs send signals to the brain and how Braille helps visually impaired readers.", ex1: "Reading in bright light protects our eyes; Braille uses raised dots.", rx1: "Avoiding loud earphones to protect hearing." },
          { title: "Eat Together", titleTe: "కలిసి భోజనం చేద్దాం", sub1: ["Mid-Day Meals & Community Feasts", "Food Hygiene & Avoiding Waste"], sub2: ["Nutrients in Food"], c1: "Highlights sharing meals during festivals and school mid-day meals and avoiding food wastage.", ex1: "Take only as much food on your plate as you can finish.", rx1: "Checking expiry dates on packaged food items." },
          { title: "Water", titleTe: "నీరు", sub1: ["Tanks, Canals & Rainwater Harvesting", "Water Cycle Intro"], sub2: ["Water Purification"], c1: "Covers village tanks (cheruvulu), evaporation and condensation in the water cycle, and rainwater harvesting.", ex1: "Heat turns pond water into vapour, which cools into clouds and rain.", rx1: "Collecting rainwater from roofs into recharge pits." },
          { title: "Professions and Services", titleTe: "వృత్తులు మరియు సేవలు", sub1: ["Skilled Artisans (Potter, Weaver, Carpenter)", "Public Institutions (Bank, Post Office, Hospital)"], sub2: ["Dignity of Labour"], c1: "Shows respect for all professions—farmers, potters, weavers, doctors, teachers—and explains community services.", ex1: "Kalamkari and Mangalgiri weaving artisans of Andhra Pradesh.", rx1: "Visiting a local post office or bank with parents." },
          { title: "Transportation", titleTe: "రవాణా", sub1: ["Evolution of Transport (Wheel to Metro)", "Road, Rail, Water & Air Routes"], sub2: ["Fuel Conservation"], c1: "Traces transport from bullock carts to trains and airplanes and promotes public transport to save fuel.", ex1: "Using bicycles for short distances keeps air clean.", rx1: "Identifying Andhra Pradesh ports like Visakhapatnam." },
          { title: "Communication", titleTe: "సమాచార ప్రసారం", sub1: ["Letters, Telephone, Radio, TV, Internet", "Postal PIN Codes"], sub2: ["Safe Digital Use"], c1: "Compares old and modern ways of sending messages—from pigeons and postcards to instant video calls.", ex1: "Every area in India has a 6-digit PIN code for letters.", rx1: "Writing a postcard with full address and PIN code." },
          { title: "Let us Visit", titleTe: "సందర్శిద్దాం", sub1: ["Historical Monuments & Heritage", "Andhra Pradesh Tourist Places"], sub2: ["Protecting Monuments"], c1: "Introduces famous monuments, forts, and temples and stresses never scribbling on heritage walls.", ex1: "Lepakshi, Amaravati, Undavalli Caves, and Araku Valley.", rx1: "Keeping tourist parks clean during family trips." },
          { title: "Where are we?", titleTe: "మనం ఎక్కడ ఉన్నాం?", sub1: ["Map Symbols & Scale Intro", "District, State (AP), Country (India)"], sub2: ["Compass Directions"], c1: "Teaches map reading using symbols, legends, and nested locations from village/town → district → Andhra Pradesh → India.", ex1: "Amaravati is the capital region; Bay of Bengal lies to the East of AP.", rx1: "Locating your district on an Andhra Pradesh map." }
        ])
      }
    ]
  };

  /* ========================================================================
     CLASS 5 — AP SCERT OFFICIAL CURRICULUM
     Subjects: Telugu (Telugu Thota - 5), English (Blossoms - 5),
               Mathematics (Maths Magic - 5), EVS (Our World - 5)
     ======================================================================== */
  AP_SCERT_SYLLABUS[5] = {
    grade: 5,
    stage: "Preparatory Stage (Class 5)",
    stageTe: "ప్రాథమిక దశ (5వ తరగతి)",
    board: "AP SCERT (Andhra Pradesh State Board)",
    academicYear: "2024–25 / 2025–26",
    subjects: [
      {
        id: "c5-telugu",
        name: "Telugu",
        nameTe: "తెలుగు తోట - 5",
        forceTelugu: true,
        icon: "🪶",
        textbookTitle: "తెలుగు తోట - 5 (Telugu Thota - 5)",
        textbookTitleTe: "తెలుగు తోట - 5",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "ఏ దేశమేగినా, సాయం, కొండవాగు, జయగీతం, తోలుబొమ్మలాట, కూచిపూడి నృత్యం, కలమళ్ళ శాసనం మరియు వ్యాకరణం.",
        descriptionTe: "తెలుగు సాహిత్యం, కళలు, శాసనాలు మరియు వ్యాకరణం.",
        chapters: buildChapters(5, "Telugu", "c5-tel", [
          { title: "ఏ దేశమేగినా (Wherever We Go)", titleTe: "ఏ దేశమేగినా", sub1: ["రాయప్రోలు సుబ్బారావు గేయం", "భారతీయ గౌరవం"], sub2: ["తత్సమ – తద్భవ పరిచయం"], c1: "Rayaprolu Subbarao's iconic patriotic poem inspires pride in India's heritage wherever we travel in the world.", ex1: "'ఏ దేశమేగినా ఎందు కాలిడినా... పొగడరా నీ తల్లి భూమి భారతిని!'.", rx1: "Celebrating Independence Day and Republic Day with pride." },
          { title: "సాయం (Help)", titleTe: "సాయం", sub1: ["మానవత్వం & కరుణ", "కథా విశ్లేషణ"], sub2: ["భాషా భాగాలు"], c1: "Teaches selfless help and kindness toward animals and people in trouble.", ex1: "ఆపదలో ఉన్నవారికి తోచిన సహాయం చేయడం.", rx1: "Sharing stationery or lunch with a needy classmate." },
          { title: "జయగీతం (Victory Song)", titleTe: "జయగీతం", sub1: ["ఆశావాదం & కృషి", "గేయ సారాంశం"], sub2: ["పర్యాయ పదాలు"], c1: "Encourages confidence, hard work, and unity to achieve victory in life.", ex1: "శ్రమతో ఏ లక్ష్యాన్నైనా సాధించవచ్చు.", rx1: "Preparing steadily for school exams." },
          { title: "చిక్కు ప్రశ్న - వివేకవంతమైన జవాబు (Tricky Question - Wise Answer)", titleTe: "చిక్కు ప్రశ్న - వివేకవంతమైన జవాబు", sub1: ["తెలివైన ఆలోచన", "కథా సంభాషణలు"], sub2: ["సంధి పరిచయం"], c1: "Demonstrates how wisdom and calm reasoning solve difficult questions effortlessly.", ex1: "ప్రశ్నను జాగ్రత్తగా విని తార్కికంగా జవాబు చెప్పడం.", rx1: "Thinking before speaking in debates and quizzes." },
          { title: "తోలు బొమ్మలాట - ఒక జానపద కళ (Leather Puppet Show)", titleTe: "తోలు బొమ్మలాట - ఒక జానపద కళ", sub1: ["ఆంధ్ర జానపద కళ", "నిమ్మలపూడి/బొమ్మలాట కళాకారులు"], sub2: ["విభక్తి ప్రత్యయాలు"], c1: "Introduces Andhra Pradesh's famous traditional shadow-puppet theatre, its storytelling from epics, and artisan craft.", ex1: "తోలుబొమ్మలాటలో తెర వెనుక దీపాల సహాయంతో నీడల నృత్యం.", rx1: "Appreciating local folk arts and handicrafts of AP." },
          { title: "కూచిపూడి నృత్యం - ఒక సంప్రదాయ కళ (Kuchipudi Dance)", titleTe: "కూచిపూడి నృత్యం - ఒక సంప్రదాయ కళ", sub1: ["సిద్ధేంద్ర యోగి & కూచిపూడి గ్రామం", "శాస్త్రీయ నృత్యం"], sub2: ["కళాకారుల పరిచయం"], c1: "Explores Kuchipudi—Andhra Pradesh's world-renowned classical dance form originating in Kuchipudi village of Krishna district.", ex1: "కూచిపూడి నృత్యంలో అభినయం, తరంజం ముఖ్య అంశాలు.", rx1: "Learning about AP's cultural pride in school cultural events." },
          { title: "పెన్నేటి పాట (Song of River Penna)", titleTe: "పెన్నేటి పాట", sub1: ["విద్వాన్ విశ్వం కవిత్వం", "రాయలసీమ జీవనం"], sub2: ["ప్రకృతి వర్ణన"], c1: "Portrays the life, seasons, and resilience along the Penna river in Andhra Pradesh.", ex1: "నదులు, వర్షాలు రైతుల జీవితంతో ఎలా ముడిపడి ఉన్నాయో తెలుసుకోవడం.", rx1: "Learning the major rivers of Andhra Pradesh (Godavari, Krishna, Penna)." },
          { title: "మూడు చేపల కథ (Story of Three Fishes)", titleTe: "మూడు చేపల కథ", sub1: ["అనాగత విధాత, ప్రత్యుత్పన్నమతి, యద్భవిష్యుడు", "దూరదృష్టి"], sub2: ["కథా నీతి"], c1: "A classic fable showing why planning ahead and acting promptly saves us, whereas laziness invites trouble.", ex1: "ఆపద రాకముందే జాగ్రత్తపడటం తెలివైన పని.", rx1: "Studying daily rather than leaving everything for the last day." },
          { title: "పద్య రత్నాలు (Poetic Gems)", titleTe: "పద్య రత్నాలు", sub1: ["శతక నీతి పద్యాలు", "తాత్పర్యం"], sub2: ["పద్య కంఠస్థం"], c1: "Memorizing and understanding moral verses on knowledge, friendship, and truthfulness.", ex1: "పద్య భావాన్ని సులభ తెలుగులో రాయడం.", rx1: "Applying proverbs and moral sayings in essays." },
          { title: "కలమళ్ళ శాసనం (Kalamalla Inscription)", titleTe: "కలమళ్ళ శాసనం", sub1: ["తొలి తెలుగు శాసనం (575 AD)", "రేనాటి చోళులు"], sub2: ["తెలుగు భాషా చరిత్ర"], c1: "Teaches about the Kalamalla Inscription in Kadapa district—the earliest known inscription written completely in Telugu.", ex1: "కలమళ్ళ శాసనం వైఎస్ఆర్ కడప జిల్లాలో ఉంది.", rx1: "Visiting local museums or learning regional AP history." },
          { title: "మన పండుగలు (Our Festivals & Unity)", titleTe: "పండుగలు", sub1: ["సమైక్యత & పండుగలు", "సామాజిక సామరస్యం"], sub2: ["లేఖా రచన పరిచయం"], c1: "Celebrates diverse festivals across Andhra communities, fostering mutual respect and brotherhood.", ex1: "అన్ని మతాల పండుగలను గౌరవించడం.", rx1: "Wishing friends warmly on every festival." }
        ])
      },
      {
        id: "c5-english",
        name: "English",
        nameTe: "ఆంగ్ల భాష (Blossoms - 5)",
        icon: "📖",
        textbookTitle: "Blossoms - 5 (English Reader)",
        textbookTitleTe: "బ్లాసమ్స్ - 5 (ఇంగ్లీష్)",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "8 inspiring units including Mallika Goes to School, The Necklace, Kalam with Children, and Kabaddi, plus grammar & writing.",
        descriptionTe: "పాఠాలు, వ్యాకరణం, లేఖా రచన మరియు అవగాహన.",
        chapters: buildChapters(5, "English", "c5-eng", [
          { title: "Mallika Goes to School!", titleTe: "మల్లిక బడికి వెళ్ళింది!", sub1: ["Inclusive Education & Determination", "Overcoming Barriers"], sub2: ["Compound Words & Nouns"], c1: "Tells how Mallika, despite physical challenges, gets a wheelchair bridge built with community help so she can attend school.", ex1: "Compound words: wheel + chair = wheelchair; foot + path = footpath.", rx1: "Making school spaces welcoming and accessible for all children." },
          { title: "My Sweet Memories", titleTe: "నా మధుర జ్ఞాపకాలు", sub1: ["Nostalgia & Village Holidays", "Describing Past Events"], sub2: ["Simple Past Tense"], c1: "Explores warm childhood memories, family gatherings, and diary writing in the simple past tense.", ex1: "'We visited our grandfather's farm last summer.'", rx1: "Keeping a holiday memory journal." },
          { title: "The Necklace", titleTe: "నెక్లెస్ (హారం)", sub1: ["Contentment & Honesty", "Story Twist"], sub2: ["Degrees of Comparison"], c1: "Adapted classic story reminding readers to be truthful and content rather than losing peace over borrowed luxury.", ex1: "Adjective degrees: bright, brighter, brightest.", rx1: "Returning borrowed items carefully and speaking honestly if something breaks." },
          { title: "Kalam with Children", titleTe: "పిల్లలతో కలాం", sub1: ["Dr. A.P.J. Abdul Kalam's Q&A", "Curiosity & Dreaming Big"], sub2: ["Direct Questions & Answers"], c1: "Captures Dr. Kalam answering students' questions on science, failure, courage, and dreaming big.", ex1: "'Dream, dream, dream. Dreams transform into thoughts and thoughts result in action.'", rx1: "Asking curious questions in science class." },
          { title: "The Wondrous Women", titleTe: "అద్భుత మహిళలు", sub1: ["Inspiring Indian Women Achievers", "Biographical Reading"], sub2: ["Prepositions of Time & Place"], c1: "Celebrates pioneering Indian women in science, sports, and social service.", ex1: "Kalpana Chawla, P.V. Sindhu, and Savitribai Phule.", rx1: "Reading biographies of role models in the school library." },
          { title: "The Wise Judgement", titleTe: "తెలివైన తీర్పు", sub1: ["Fairness & Truthfulness", "Courtroom Logic"], sub2: ["Reported Speech Intro"], c1: "Shows how a wise judge uses careful reasoning and evidence to deliver fair justice.", ex1: "Checking proof carefully before deciding who is right.", rx1: "Resolving playground disagreements fairly." },
          { title: "Kabaddi… Kabaddi…", titleTe: "కబడ్డీ… కబడ్డీ…", sub1: ["Traditional Indian Sport", "Rules & Teamwork"], sub2: ["Action Verbs & Adverbs"], c1: "Explains the rules, breath-control ('kabaddi-kabaddi' cant), raiding, and defending in Kabaddi.", ex1: "Raider must touch defenders and return safely in one breath.", rx1: "Playing Kabaddi in school sports competitions." },
          { title: "A Birthday Letter", titleTe: "పుట్టినరోజు లేఖ", sub1: ["Nehru's Letter to Indira", "Informal Letter Format"], sub2: ["Courage & Freedom Values"], c1: "Teaches informal letter writing and moral courage through Jawaharlal Nehru's birthday letter to young Indira.", ex1: "Parts of a letter: Date, Greeting, Body, Closing, Signature.", rx1: "Writing a thoughtful birthday letter to a friend or cousin." }
        ])
      },
      {
        id: "c5-math",
        name: "Mathematics",
        nameTe: "గణితం (Maths Magic - 5)",
        icon: "📐",
        textbookTitle: "Maths Magic - 5",
        textbookTitleTe: "గణితం - 5",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "Lakhs & crores, multi-digit operations, factors & multiples (HCF/LCM intro), angles & geometry, smart charts, fractions, measurements & time.",
        descriptionTe: "లక్షలు–కోట్లు, కారణాంకాలు–గుణిజాలు, జ్యామితి, దత్తాంశం, భిన్నాలు, కొలతలు మరియు కాలం.",
        chapters: buildChapters(5, "Mathematics", "c5-math", [
          { title: "Let's Recall", titleTe: "పునఃశ్చరణ", sub1: ["4-Digit Operations", "Shapes & Fractions Review"], sub2: ["Word Problems"], c1: "Consolidates Class 4 arithmetic, division, and measurement conversions.", ex1: "1250 + 750 = 2000.", rx1: "Calculating change and totals during shopping." },
          { title: "My Number World", titleTe: "నా సంఖ్యా ప్రపంచం", sub1: ["5-Digit & 6-Digit Numbers (Lakhs)", "Rounding & Estimation"], sub2: ["Comparing Large Numbers"], c1: "Introduces Lakhs (1,00,000) in the Indian Place Value System with proper comma placement.", ex1: "4,52,810 = 4 Lakhs + 52 Thousands + 8 Hundreds + 1 Ten.", rx1: "Reading district populations or vehicle prices." },
          { title: "Additions and Subtractions", titleTe: "కూడికలు మరియు తీసివేతలు", sub1: ["5-Digit & 6-Digit Addition", "5-Digit Subtraction"], sub2: ["Profit, Loss & Budget Problems"], c1: "Solves multi-step addition and subtraction word problems involving large numbers.", ex1: "45,600 - 18,750 = 26,850.", rx1: "Planning a school annual day budget." },
          { title: "Multiplications & Divisions", titleTe: "గుణకారాలు & భాగహారాలు", sub1: ["3-Digit × 2-Digit Multiplication", "Division by 2-Digit Divisors"], sub2: ["Unitary Method Intro"], c1: "Extends multiplication and long division to 2-digit multipliers/divisors and solves unitary method problems.", ex1: "If 12 pens cost ₹144, 1 pen costs 144 ÷ 12 = ₹12.", rx1: "Finding unit price per item in a pack." },
          { title: "Multiples and Factors", titleTe: "గుణిజాలు మరియు కారణాంకాలు", sub1: ["Factors & Prime/Composite Intro", "Multiples & Common Multiples"], sub2: ["Divisibility Rules (2, 5, 10)"], c1: "Factors divide a number exactly; multiples come from multiplying the number by 1, 2, 3....", ex1: "Factors of 12: 1, 2, 3, 4, 6, 12. Multiples of 4: 4, 8, 12, 16...", rx1: "Arranging 24 chairs in equal rows." },
          { title: "Geometry", titleTe: "జ్యామితి", sub1: ["Types of Angles (Acute, Right, Obtuse)", "Protractor Measurement"], sub2: ["Perimeter & Area of Squares/Rectangles"], c1: "Measures angles in degrees using a protractor (90° = right angle) and finds area by counting unit squares (Length × Breadth).", ex1: "Area of 6 cm × 4 cm rectangle = 24 sq cm.", rx1: "Checking 90° corners on doors, books, and carrom boards." },
          { title: "Data Handling", titleTe: "దత్తాంశ నిర్వహణ", sub1: ["Bar Graphs with Scale", "Tally Charts & Pie Charts Intro"], sub2: ["Drawing Conclusions from Data"], c1: "Represents larger datasets cleanly using scaled bar graphs and interprets trends.", ex1: "1 unit on vertical axis = 10 students.", rx1: "Tracking monthly electricity units or attendance." },
          { title: "Fractions", titleTe: "భిన్నాలు", sub1: ["Equivalent Fractions", "Comparing & Ordering Fractions"], sub2: ["Adding Like Fractions & Decimals Intro"], c1: "Shows that 1/2 = 2/4 = 3/6 are equivalent fractions and teaches adding/subtracting like fractions.", ex1: "2/5 + 1/5 = 3/5.", rx1: "Measuring half-metre cloth or quarter-kilogram spices." },
          { title: "Measurements", titleTe: "కొలతలు", sub1: ["Length Conversion (mm, cm, m, km)", "Weight (g, kg) & Capacity (mL, L)"], sub2: ["Real-Life Word Problems"], c1: "Converts metric units consistently: 1 km = 1000 m, 1 m = 100 cm, 1 kg = 1000 g, and 1 L = 1000 mL.", ex1: "2 km 450 m = 2450 m; 3 L 250 mL = 3250 mL.", rx1: "Measuring cloth, vegetables, milk, and walking distances between villages." },
          { title: "Time", titleTe: "కాలం", sub1: ["12-Hour vs 24-Hour Clock", "Elapsed Time, Calendar & Days Calculation"], sub2: ["Schedule Word Problems"], c1: "Reads both 12-hour (a.m./p.m.) and 24-hour railway timetables and computes duration between start and end times.", ex1: "From 8:30 a.m. to 2:15 p.m. is 5 hours 45 minutes; 15:40 hrs = 3:40 p.m.", rx1: "Reading APSRTC bus/train schedules and planning daily study hours." }
        ])
      },
      {
        id: "c5-evs",
        name: "Environmental Studies (EVS)",
        nameTe: "పరిసరాల విజ్ఞానం (Our World - 5)",
        icon: "🌱",
        textbookTitle: "Our World - 5 (EVS)",
        textbookTitleTe: "మన ప్రపంచం - 5 (EVS)",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "Migration, climate change, clothes, human organ systems, agriculture, water, community services, world wonders, safety, freedom struggle, and space.",
        descriptionTe: "వలసలు, వాతావరణ మార్పు, అవయవ వ్యవస్థలు, వ్యవసాయం, స్వాతంత్ర్య పోరాటం మరియు అంతరిక్షం.",
        chapters: buildChapters(5, "Environmental Studies (EVS)", "c5-evs", [
          { title: "Migration of People", titleTe: "ప్రజల వలసలు", sub1: ["Reasons for Migration", "Impact on Families & Schooling"], sub2: ["Empathy for Migrants"], c1: "Explains why families move for jobs, education, or floods/droughts and how schools welcome migrating children.", ex1: "Seasonal farm workers moving between districts.", rx1: "Welcoming new transfer students warmly in class." },
          { title: "Climate Change", titleTe: "వాతావరణ మార్పు", sub1: ["Global Warming & Deforestation", "Reducing Plastic & Pollution"], sub2: ["Eco-Friendly Habits"], c1: "Shows how cutting trees and burning fossil fuels warm the Earth, and how planting trees and saving energy protect our planet.", ex1: "Planting trees absorbs carbon dioxide and cools surroundings.", rx1: "Carrying cloth bags instead of single-use plastic bags." },
          { title: "Clothes We Wear", titleTe: "మనం ధరించే దుస్తులు", sub1: ["Natural Fibres (Cotton, Silk, Wool) vs Synthetic", "Clothes by Season & Region"], sub2: ["Weaving Heritage of AP"], c1: "Connects clothing materials to seasons and highlights AP's handloom weavers (Pochampally/Uppada/Mangalagiri).", ex1: "Cotton keeps us cool in summer; wool keeps us warm in winter.", rx1: "Taking care of school uniforms cleanly." },
          { title: "Know Our Organ System", titleTe: "మన అవయవ వ్యవస్థలను తెలుసుకుందాం", sub1: ["Digestive, Respiratory & Circulatory Systems", "Skeletal & Nervous System Intro"], sub2: ["Healthy Habits for Organs"], c1: "Explains how internal organs work together: stomach digests food, lungs breathe oxygen, heart pumps blood, brain controls all.", ex1: "Chewing food well helps the digestive system.", rx1: "Deep breathing and daily exercise strengthen lungs and heart." },
          { title: "Agriculture", titleTe: "వ్యవసాయం", sub1: ["Steps of Farming (Ploughing to Harvesting)", "Kharif & Rabi Crops in AP"], sub2: ["Organic Farming & Soil Care"], c1: "Follows how farmers grow paddy, millets, and pulses across Andhra Pradesh, from seed sowing to grain storage.", ex1: "Paddy, cotton, chillies, and sugarcane are major AP crops.", rx1: "Respecting farmers and never wasting cooked rice." },
          { title: "Every Drop is Precious", titleTe: "ప్రతి నీటి చుక్క విలువైనదే", sub1: ["Rivers of AP (Godavari, Krishna, Penna)", "Dams, Drip Irrigation & Conservation"], sub2: ["Preventing Water Pollution"], c1: "Explores freshwater scarcity, irrigation methods, and river conservation in Andhra Pradesh.", ex1: "Drip irrigation delivers water directly to plant roots without waste.", rx1: "Using leftover drinking water to water garden plants." },
          { title: "Who Serves Us?", titleTe: "మనకు ఎవరు సేవ చేస్తారు?", sub1: ["Local Government (Gram Panchayat, Municipality)", "Public Services & Rights"], sub2: ["Citizen Duties"], c1: "Explains how Gram Panchayats, Municipalities, police, and health centres keep villages and towns safe and clean.", ex1: "Gram Panchayat maintains village streetlights and drinking water.", rx1: "Using dustbins to help sanitation workers." },
          { title: "Let Us See an Amazing World", titleTe: "అద్భుత ప్రపంచాన్ని చూద్దాం", sub1: ["Continents & Oceans", "Wonders & Cultures of the World"], sub2: ["Reading a World Map"], c1: "Takes students on a tour of the 7 continents, 5 oceans, and famous world landmarks.", ex1: "Asia is the largest continent; India lies in South Asia.", rx1: "Finding India and the Indian Ocean on a globe." },
          { title: "Alert Today Alive Tomorrow", titleTe: "నేడు అప్రమత్తత – రేపు భద్రత", sub1: ["First Aid Box", "Disaster Safety (Cyclone, Flood, Fire)"], sub2: ["Emergency Numbers (100, 101, 108)"], c1: "Teaches practical safety during coastal AP cyclones, floods, electrical hazards, and basic first aid.", ex1: "Dial 108 for medical ambulance emergency; 101 for fire.", rx1: "Knowing safe assembly spots during heavy storms." },
          { title: "The Journey of India for Freedom", titleTe: "భారత స్వాతంత్ర్య ప్రయాణం", sub1: ["1857 Revolt to 1947 Independence", "Freedom Fighters of India & AP"], sub2: ["Alluri Sitarama Raju, Tanguturi Prakasam, Pingali Venkayya"], c1: "Introduces India's freedom struggle and Andhra leaders including Alluri Sitarama Raju, Tanguturi Prakasam Pantulu, and flag designer Pingali Venkayya.", ex1: "India gained independence on 15 August 1947.", rx1: "Saluting the National Flag designed by Pingali Venkayya." },
          { title: "Earth to Space", titleTe: "భూమి నుండి అంతరిక్షం వరకు", sub1: ["Solar System (Sun, 8 Planets, Moon)", "ISRO & Sriharikota (SHAR)"], sub2: ["Day-Night & Seasons"], c1: "Explores the Solar System, Earth's rotation (day/night) and revolution (seasons), and India's spaceport at Sriharikota in Andhra Pradesh!", ex1: "ISRO launches rockets from Satish Dhawan Space Centre, Sriharikota (AP).", rx1: "Watching the Moon's changing phases in the night sky." }
        ])
      }
    ]
  };

  global.AP_SCERT_SYLLABUS = AP_SCERT_SYLLABUS;
  global._AP_SCERT_HELPERS = { makeConcept, makeTopic, buildChapters };
})(window);
