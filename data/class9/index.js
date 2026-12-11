/* AI SMART LEARN — CLASS 9 (AP SCERT) MODULAR EDUCATIONAL CONTENT */
(function (global) {
  "use strict";
  const CLASS9_PACKS = {
    "c9-tel-ch1": {
      poemModule: {
        sourceStatus: "AP SCERT 'తెలుగు పరిమళం - 9' మొదటి పాఠం ('ధర్మబోధ' — ప్రాచీన తెలుగు కవుల సత్య–ధర్మ నిష్ఠ పద్యాలు ఆధారం).",
        poetIntro: "తెలుగు మహాభారత కవిత్రయం మరియు ప్రాచీన శతక/ఇతిహాస కవులు మానవ జీవితానికి మార్గదర్శకమైన ధర్మ సూక్ష్మాలను పద్య రూపంలో అందించారు.",
        padartha: [
          { word: "ధర్మము", meaning: "న్యాయం, సత్యం మరియు సమాజ శ్రేయస్సు కలిగించే సత్ప్రవర్తన" },
          { word: "అహింస", meaning: "మనసా వాచా కర్మణా ఏ ప్రాణికీ హాని తలపెట్టకపోవడం" },
          { word: "విచక్షణ", meaning: "మంచి–చెడుల మధ్య తేడాను సరిగ్గా ఆలోచించి నిర్ణయించే జ్ఞానం" }
        ],
        pratiPadaBhavam: [
          "ధర్మ మార్గంలో నడిచే వారిని ఎల్లప్పుడూ సత్యమే రక్షిస్తుంది — తాత్కాలిక కష్టాలు వచ్చినా తుది విజయం సత్యానిదే.",
          "కోపాన్ని అదుపులో ఉంచుకొని, దయ, ఓర్పు మరియు నిజాయితీలతో వ్యవహరించడమే ఉత్తమ పౌరుని లక్షణం."
        ],
        poorthiBhavam: "'ధర్మబోధ' పాఠం విద్యార్థులకు కేవలం మార్కుల చదువే కాకుండా జీవితంలో నిజాయితీ, మాటపై నిలబడటం, ఇతరుల పట్ల కరుణ కలిగి ఉండటం ఎంత అవసరమో ఉదాహరణలతో వివరిస్తుంది.",
        moral: "ధర్మో రక్షతి రక్షితః — ధర్మాన్ని మనం కాపాడితే అది మనల్ని కాపాడుతుంది.",
        dailyApplication: "పరీక్షలలో నిజాయితీగా రాయడం మరియు మిత్రులతో నిజం చెప్పడం.",
        synonymsAntonyms: "పర్యాయపదాలు: సత్యం = నిజం, ఋతం; దయ = కరుణ, కృప • వ్యతిరేకపదాలు: ధర్మం × అధర్మం."
      }
    },
    "c9-hin-ch1": {
      hindiModule: {
        authorIntro: "शैलेंद्र कुमार (१९२३–१९६६) हिंदी साहित्य और भारतीय चित्रपट जगत् के अत्यंत संवेदनशील गीतकार थे। उनकी भाषा सहज, गेय तथा मानवीय मूल्यों से परिपूर्ण है।",
        paryayvachi: "गंगा = भागीरथी, सुरसरि; मेहमान = अतिथि, पाहुन; देश = राष्ट्र, वतन; दिल = हृदय, मन।",
        vilom: "सच्चाई × झूठ; प्यारा × घृणित; अपना × पराया; जीवन × मरण।",
        bhavarth: "कविता का भावार्थ: जिस देश में पावन गंगा बहती है, वहाँ के निवासी सत्यवादी, निष्कपट, संतोषी और अतिथि-प्रेमी होते हैं। भारत सभी राष्ट्रों को मिल-जुलकर रहने और विश्व-शांति का संदेश देता है।"
      }
    },
    "c9-math-ch1": {
      vocabulary: [
        { word: "Rational Number", meaning: "Number expressible as p/q with integers p, q and q ≠ 0", simpleExplanation: "Has either terminating or non-terminating repeating decimal expansion.", exampleSentence: "3/8 = 0.375 and 1/3 = 0.333... are rational numbers.", teluguMeaning: "అకరణీయ సంఖ్య", pronunciation: "RASH-uh-nul" },
        { word: "Irrational Number", meaning: "Real number not expressible as p/q (non-terminating, non-repeating)", simpleExplanation: "Includes √2, √3, √5 and π.", exampleSentence: "The diagonal of a 1 m × 1 m square measures √2 m (irrational).", teluguMeaning: "కరణీయ సంఖ్య", pronunciation: "ir-RASH-uh-nul" },
        { word: "Rationalising Factor", meaning: "Surd expression multiplied to remove root from denominator", simpleExplanation: "Multiply numerator and denominator by conjugate a ∓ √b.", exampleSentence: "To rationalise 1/(2+√3), multiply top & bottom by (2−√3).", teluguMeaning: "అకరణీకరణ గుణకం", pronunciation: "RASH-uh-nuh-ly-zing" },
        { word: "Law of Radicals", meaning: "Rules linking n-th roots and fractional exponents (a^(1/n) = ⁿ√a)", simpleExplanation: "√(ab) = √a × √b for positive reals a, b.", exampleSentence: "√50 = √(25×2) = 5√2.", teluguMeaning: "కరణుల నియమాలు", pronunciation: "RAD-i-kulz" }
      ]
    }
  };
  if (global._AP_SCERT_ENHANCER && global.AP_SCERT_SYLLABUS) {
    global._AP_SCERT_ENHANCER.hydrateClassContent(global.AP_SCERT_SYLLABUS, 9, CLASS9_PACKS);
  }
  global.AP_SCERT_CLASS9_PACKS = CLASS9_PACKS;
})(window);
