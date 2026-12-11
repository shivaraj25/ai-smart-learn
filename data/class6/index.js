/* AI SMART LEARN — CLASS 6 (AP SCERT) MODULAR EDUCATIONAL CONTENT */
(function (global) {
  "use strict";
  const CLASS6_PACKS = {
    "c6-tel-ch1": {
      poemModule: {
        sourceStatus: "AP SCERT 'తెలుగు బాట - 6' ప్రథమ పాఠం ('అమ్మఒడి' — కవి బాడిగ వెంకట నరసింహారావు రచించిన గేయం ఆధారం).",
        poetIntro: "బాలబంధు బాడిగ వెంకట నరసింహారావు (1913–1994) కృష్ణా జిల్లా కౌతవరంలో జన్మించారు. 'బాలరసాలు', 'పాలబడి పాటలు' వంటి ప్రసిద్ధ బాలగేయాలు రచించారు.",
        padartha: [
          { word: "అమ్మఒడి", meaning: "తల్లి యొక్క ప్రేమమయమైన ఒడి — పిల్లలకు మొదటి పాఠశాల" },
          { word: "సరస్వతి పీఠము", meaning: "విద్యకు, జ్ఞానానికి అధిదేవత అయిన సరస్వతి నివాసం" },
          { word: "తీయనైన పాట", meaning: "తల్లి జోలపాటలో ఉన్న ఆప్యాయత మరియు లయ" }
        ],
        pratiPadaBhavam: [
          "తల్లి ఒడి పిల్లలకు మొదటి బడి మరియు సరస్వతి పీఠం వంటిది; అమ్మ చిరునవ్వులోనే లోకపు ఆనందం దాగి ఉంది.",
          "అమ్మ ఆప్యాయమైన మాటలు, జోలపాటలు, మంచి బుద్ధులు బిడ్డలో ధైర్యాన్ని, దయను పెంచుతాయి."
        ],
        poorthiBhavam: "బిడ్డ ఈ లోకంలో మొట్టమొదట మాట్లాడడం, నడవడం, ప్రేమించడం నేర్చుకునేది తల్లి దగ్గరే. అందుకే అమ్మఒడిని మించిన దేవాలయం గాని, పాఠశాల గాని లేదని బాడిగ వెంకట నరసింహారావు హృద్యంగా వర్ణించారు.",
        moral: "తల్లిదండ్రులను ఎల్లప్పుడూ ప్రేమించి, గౌరవించి, వారి సూచనలను పాటించాలి.",
        dailyApplication: "రోజూ ఇంట్లో తల్లికి చిన్న పనులలో సహాయం చేస్తూ, మర్యాదగా మాట్లాడడం.",
        synonymsAntonyms: "పర్యాయపదాలు: అమ్మ = తల్లి, మాత, జనని; బడి = పాఠశాల, విద్యాలయం • వ్యతిరేకపదాలు: ఆనందం × దుఃఖం."
      }
    },
    "c6-math-ch1": {
      vocabulary: [
        { word: "Place Value", meaning: "Value of a digit multiplied by its positional power (10ⁿ)", simpleExplanation: "Moving left multiplies position value by 10.", exampleSentence: "In 4,56,210, the place value of 5 is 50,000.", teluguMeaning: "స్థాన విలువ", pronunciation: "PLAYS VAL-yoo" },
        { word: "Face Value", meaning: "Intrinsic value of a digit (0–9) anywhere in a number", simpleExplanation: "Never changes even if moved to Crore place.", exampleSentence: "Face value of 5 in 5,12,000 is simply 5.", teluguMeaning: "సహజ విలువ", pronunciation: "FAYS VAL-yoo" },
        { word: "Million (International)", meaning: "1,000 thousands = 1,000,000 = 10 Lakhs", simpleExplanation: "International system groups commas in 3s from the right.", exampleSentence: "2 Million equals 20 Lakhs (20,00,000).", teluguMeaning: "మిలియన్ (10 లక్షలు)", pronunciation: "MIL-yun" },
        { word: "Estimation / Rounding", meaning: "Approximating numbers to nearest 10, 100, or 1000", simpleExplanation: "Round up when next digit is 5 or greater; keep down if 0–4.", exampleSentence: "2,680 rounded to nearest 1000 is 3,000.", teluguMeaning: "అంచనా / సమీప సంఖ్య", pronunciation: "es-ti-MAY-shun" }
      ]
    },
    "c6-hin-ch1": {
      vocabulary: [
        { word: "पाठशाला", meaning: "विद्यालय जहाँ विद्यार्थी ज्ञान प्राप्त करते हैं", simpleExplanation: "अध्ययन, मित्रता और अनुशासन सीखने का पवित्र स्थान।", exampleSentence: "हम प्रतिदिन समय पर पाठशाला जाते हैं।", teluguMeaning: "पाठशाला", pronunciation: "पा-ठ-शा-ला" },
        { word: "बालगीत", meaning: "बच्चों के लिए सरल और लयबद्ध गीत", simpleExplanation: "हँसते-गाते नए हिंदी शब्द और मात्राएँ सीखने का माध्यम।", exampleSentence: "कक्षा में सभी ने मिलकर सुंदर बालगीत गाया।", teluguMeaning: "बालगीत", pronunciation: "बा-ल-गी-त" },
        { word: "चित्र पठन", meaning: "रंगीन चित्रों को देखकर शब्दों व वाक्यों को पहचानना", simpleExplanation: "देखकर वर्णन करने से कल्पनाशक्ति और शब्द-भंडार बढ़ते हैं।", exampleSentence: "रसोई घर के चित्र पठन से हमने अनेक नए नाम सीखे।", teluguMeaning: "चित्र पठन", pronunciation: "चि-त्र प-ठ-न" },
        { word: "अभिवादन", meaning: "बड़ों व मित्रों को आदरपूर्वक नमस्ते करना", simpleExplanation: "सभ्य संवाद और विनम्र आचरण की पहली सीढ़ी।", exampleSentence: "प्रातःकाल शिक्षक को नमस्ते कहना अच्छा अभिवादन है।", teluguMeaning: "अभिवादन", pronunciation: "अ-भि-वा-द-न" }
      ]
    }
  };
  if (global._AP_SCERT_ENHANCER && global.AP_SCERT_SYLLABUS) {
    global._AP_SCERT_ENHANCER.hydrateClassContent(global.AP_SCERT_SYLLABUS, 6, CLASS6_PACKS);
  }
  global.AP_SCERT_CLASS6_PACKS = CLASS6_PACKS;
})(window);
