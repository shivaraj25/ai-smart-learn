/* AI SMART LEARN — CLASS 1 (AP SCERT) MODULAR EDUCATIONAL CONTENT */
(function (global) {
  "use strict";
  const CLASS1_PACKS = {
    "c1-tel-ch1": {
      poemModule: {
        sourceStatus: "ఆంధ్రప్రదేశ్ ప్రభుత్వ AP SCERT 'తెలుగు తోట - 1' లోని బాలగేయాలు (అధీకృత పాఠశాల గేయ పరిచయం — పూర్తి పద్య పాఠ్యాన్ని కాపీ చేయకుండా, పిల్లలకు అర్థమయ్యేలా పదార్థం మరియు పూర్తి భావం ఇవ్వబడ్డాయి).",
        poetIntro: "బాలగేయ కవులు చిన్నపిల్లల ఆటపాటలు, చప్పట్లు మరియు అభినయాన్ని దృష్టిలో ఉంచుకుని సరళమైన తెలుగు ధ్వనులతో గేయాలను రచించారు.",
        padartha: [
          { word: "బాలగేయం", meaning: "చిన్నపిల్లలు పాడుకునే ఆనందకరమైన పాట" },
          { word: "అభినయం", meaning: "చేతులు, కళ్ళు మరియు కదలికలతో పాటకు తగ్గట్టుగా నటించడం" },
          { word: "ప్రాస పదాలు", meaning: "చివర ఒకే రకమైన ధ్వని వచ్చే పదాలు (ఆట – పాట, కల – అల)" }
        ],
        pratiPadaBhavam: [
          "మొదటి భావం: ఉపాధ్యాయులతో కలిసి లయబద్ధంగా చప్పట్లు కొడుతూ తెలుగు పదాలను ఆనందంగా పలకాలి.",
          "రెండవ భావం: అమ్మ, చందమామ, పడవ, చెట్టు వంటి చుట్టుపక్కల వస్తువుల చిత్రాలను చూసి గుర్తుపట్టాలి."
        ],
        poorthiBhavam: "చిన్న వయస్సులోనే పిల్లలు భయం లేకుండా తెలుగు ధ్వనులను, ప్రాస పదాలను ఆడుతూ పాడుతూ నేర్చుకోవడం ఈ బాలగేయాల ప్రధాన ఉద్దేశ్యం.",
        moral: "ఆడుతూ పాడుతూ చదువుకోవడం వల్ల తెలుగు భాషపై ప్రేమ మరియు ఆత్మవిశ్లేషణ పెరుగుతాయి.",
        dailyApplication: "ఇంట్లో పెద్దల దగ్గర చిన్న గేయాలు పాడుతూ కొత్త తెలుగు పదాలను పలకడం.",
        synonymsAntonyms: "పర్యాయపదాలు: అమ్మ = తల్లి, మాత • వ్యతిరేకపదాలు: ఆట × నిశ్శబ్దం; పెద్ద × చిన్న."
      },
      vocabulary: [
        { word: "అమ్మ", meaning: "తల్లి (Mother)", simpleExplanation: "మనల్ని ప్రేమగా పెంచే తొలి గురువు.", exampleSentence: "అమ్మ నాకు తెలుగు మాటలు నేర్పిస్తుంది.", teluguMeaning: "తల్లి", pronunciation: "am-ma" },
        { word: "పడవ", meaning: "నీటిపై ప్రయాణించే వాహనం (Boat)", simpleExplanation: "కాగితంతో లేదా చెక్కతో చేసే పడవ నీటిపై తేలుతుంది.", exampleSentence: "వాన నీటిలో కాగితపు పడవ వదిలాము.", teluguMeaning: "నావ / పడవ", pronunciation: "pa-da-va" },
        { word: "చందమామ", meaning: "రాత్రి వెన్నెలనిచ్చే చంద్రుడు (Moon)", simpleExplanation: "ఆకాశంలో రాత్రిపూట మెరిసే గుండ్రని చందమామ.", exampleSentence: "చందమామ రావె జాబిల్లి రావె!", teluguMeaning: "చంద్రుడు", pronunciation: "chan-da-maa-ma" },
        { word: "ప్రాస", meaning: "ఒకే విధమైన ముగింపు ధ్వని (Rhyme)", simpleExplanation: "పాడటానికి ఇంపుగా ఉండే ఆట–పాట వంటి జతలు.", exampleSentence: "ఆట మరియు పాట అనేవి ప్రాస పదాలు.", teluguMeaning: "లయబద్ధ ధ్వని", pronunciation: "praa-sa" }
      ]
    },
    "c1-math-ch1": {
      vocabulary: [
        { word: "Zero (0)", meaning: "Empty collection / nothing left", simpleExplanation: "When 3 apples are eaten from 3, 0 remain.", exampleSentence: "There are 0 pencils in the empty box.", teluguMeaning: "సున్నా (0)", pronunciation: "ZEE-ro" },
        { word: "After Number", meaning: "Next counting number (n + 1)", simpleExplanation: "Count one step forward.", exampleSentence: "The number after 6 is 7.", teluguMeaning: "తర్వాతి సంఖ్య", pronunciation: "AF-ter" },
        { word: "Before Number", meaning: "Previous counting number (n - 1)", simpleExplanation: "Count one step backward.", exampleSentence: "The number before 5 is 4.", teluguMeaning: "ముందు సంఖ్య", pronunciation: "bi-FOR" },
        { word: "Digit", meaning: "Single counting symbol 0 to 9", simpleExplanation: "Digits help write all numbers.", exampleSentence: "0, 1, 2, 3, 4, 5, 6, 7, 8, 9 are single digits.", teluguMeaning: "అంకె", pronunciation: "DIJ-it" }
      ]
    }
  };
  if (global._AP_SCERT_ENHANCER && global.AP_SCERT_SYLLABUS) {
    global._AP_SCERT_ENHANCER.hydrateClassContent(global.AP_SCERT_SYLLABUS, 1, CLASS1_PACKS);
  }
  global.AP_SCERT_CLASS1_PACKS = CLASS1_PACKS;
})(window);
