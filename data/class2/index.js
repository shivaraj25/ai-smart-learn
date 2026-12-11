/* AI SMART LEARN — CLASS 2 (AP SCERT) MODULAR EDUCATIONAL CONTENT */
(function (global) {
  "use strict";
  const CLASS2_PACKS = {
    "c2-tel-ch1": {
      poemModule: {
        sourceStatus: "AP SCERT 'తెలుగు తోట - 2' (వాన, చిలకల్లారా చిలకల్లారా!) ఆధారిత గేయ పాఠం.",
        poetIntro: "ప్రకృతి సౌందర్యాన్ని — వాన జల్లులు, పచ్చని చెట్లు మరియు చిలకల కిలకిలారావాలను పిల్లల మనసులకు హత్తుకునేలా రచించిన బాలగేయ పాఠం.",
        padartha: [
          { word: "వాన", meaning: "ఆకాశం నుండి కురిసే వర్షం" },
          { word: "చిలకలు", meaning: "ఆకుపచ్చని రంగు, ఎర్రని ముక్కు గల పక్షులు" },
          { word: "పంటలు", meaning: "భూమిలో రైతులు పండించే ధాన్యపు మొక్కలు" }
        ],
        pratiPadaBhavam: [
          "వర్షం కురవగానే నేల చల్లబడి మొక్కలు పచ్చగా చిగురిస్తాయి; పిల్లలు ఆనందంతో కాగితపు పడవలు వదులుతారు.",
          "చిలుకలు పొలాలు, మామిడి తోటల చుట్టూ ఎగురుతూ ప్రకృతిని ఆనందమయం చేస్తాయి."
        ],
        poorthiBhavam: "వాన నీరు సమస్త జీవులకు ప్రాణాధారం. ప్రకృతిలోని పక్షులను, మొక్కలను ప్రేమిస్తూ వాన నీటిని పొదుపుగా వాడుకోవాలని ఈ గేయం నేర్పుతుంది.",
        moral: "వర్షపు నీటిని వృథా చేయక మొక్కలు నాటాలి, పక్షులను ప్రేమించాలి.",
        dailyApplication: "వాన నీరు కురిసినప్పుడు చెట్ల కింద నీరు నిలిచేలా చేయడం మరియు పక్షులకు నీటి గిన్నె పెట్టడం.",
        synonymsAntonyms: "పర్యాయపదాలు: వాన = వర్షం, జల్లు • వ్యతిరేకపదాలు: ఆనందం × విచారం; చల్లని × వేడి."
      }
    },
    "c2-eng-ch1": {
      authorIntro: "AP SCERT 'Blossoms - 2' Unit 1 helps young learners converse warmly about school rooms, playground games, and polite sharing.",
      vocabulary: [
        { word: "Classroom", meaning: "Room where students learn together", simpleExplanation: "A cheerful space with desks, books, and chalkboard.", exampleSentence: "We keep our classroom neat and clean.", teluguMeaning: "తరగతి గది", pronunciation: "KLAS-room" },
        { word: "Share", meaning: "Let friends use or enjoy something with you", simpleExplanation: "Sharing crayons and stories builds friendship.", exampleSentence: "I share my coloured pencils with my classmate.", teluguMeaning: "పంచుకోవడం", pronunciation: "SHAIR" },
        { word: "Polite", meaning: "Using kind respectful words", simpleExplanation: "Saying 'Please', 'Sorry', and 'Thank you'.", exampleSentence: "A polite student greets teachers warmly.", teluguMeaning: "మర్యాదగల", pronunciation: "puh-LITE" },
        { word: "Playground", meaning: "Open outdoor space at school for games", simpleExplanation: "Children play skipping, kho-kho, and ball games here.", exampleSentence: "We run safely on the school playground.", teluguMeaning: "ఆట స్థలం", pronunciation: "PLAY-ground" }
      ]
    }
  };
  if (global._AP_SCERT_ENHANCER && global.AP_SCERT_SYLLABUS) {
    global._AP_SCERT_ENHANCER.hydrateClassContent(global.AP_SCERT_SYLLABUS, 2, CLASS2_PACKS);
  }
  global.AP_SCERT_CLASS2_PACKS = CLASS2_PACKS;
})(window);
