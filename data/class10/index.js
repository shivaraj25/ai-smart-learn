/* AI SMART LEARN — CLASS 10 (AP SCERT SSC) MODULAR EDUCATIONAL CONTENT */
(function (global) {
  "use strict";
  const CLASS10_PACKS = {
    "c10-tel-ch3": {
      poemModule: {
        sourceStatus: "AP SCERT 'తెలుగు పరిమళం - 10' ('శతక మాధుర్యం' — వేమన, సుమతి, భాస్కర, దాశరథి మొదలైన శతక కవుల ప్రసిద్ధ నీతి పద్యాలు ఆధారం).",
        poetIntro: "తెలుగు శతక కవులు (బద్దెన — సుమతి శతకం, యోగి వేమన — వేమన శతకం, మారద వెంకయ్య — భాస్కర శతకం) సమాజంలోని ప్రతి మనిషికి సులభంగా గుర్తుండే మకుటంతో శతకాలను రచించారు.",
        padartha: [
          { word: "శతకం / మకుటం", meaning: "వంద పద్యాలు గల గ్రంథం — ప్రతి పద్యం చివర ఒకే నియత పదంతో ముగియడం (మకుటం)" },
          { word: "విద్య / వినయం", meaning: "అసలైన చదువు మనిషిలో అహంకారాన్ని తొలగించి వినయాన్ని కలిగిస్తుంది" },
          { word: "సత్సాంగత్యం", meaning: "మంచి మిత్రులతో మరియు సజ్జనులతో సహవాసం చేయడం" }
        ],
        pratiPadaBhavam: [
          "శతక పద్యాలు సంపద కంటే చరిత్రలో నిలిచిపోయే మంచి పేరు, విజ్ఞానం మరియు పరోపకారం గొప్పవని బోధిస్తాయి.",
          "చెడు అలవాట్లకు దూరంగా ఉండి, సమయపాలనతో కష్టపడి చదివితేనే భవిష్యత్తు ఉజ్వలంగా ఉంటుంది."
        ],
        poorthiBhavam: "'శతక మాధుర్యం' పదో తరగతి SSC విద్యార్థులకు అలంకార–ఛందస్సు జ్ఞానంతో పాటు జీవన నైతిక విలువలను, ప్రతిపదార్థ రచనా నైపుణ్యాన్ని అందిస్తుంది.",
        moral: "చదువుతో పాటు వినయం, సహనం, కష్టపడే తత్వం ఉంటే ప్రతి విద్యార్థీ విజయం సాధిస్తాడు.",
        dailyApplication: "పదో తరగతి పబ్లిక్ పరీక్షల వ్యాస రచనలో శతక పద్య నీతులను సమయోచితంగా ఉదాహరించడం.",
        synonymsAntonyms: "పర్యాయపదాలు: విద్య = చదువు, జ్ఞానం; మిత్రుడు = స్నేహితుడు, నెచ్చెలి • వ్యతిరేకపదాలు: వినయం × గర్వం; సుగుణం × దుర్గుణం."
      }
    },
    "c10-phy-ch7": {
      vocabulary: [
        { word: "Ohm's Law", meaning: "Current through a metallic conductor is proportional to potential difference (V = IR)", simpleExplanation: "Holds true when temperature stays constant; slope of V–I graph gives Resistance R.", exampleSentence: "With V = 12 V across R = 4 Ω, current I = 12/4 = 3 A.", teluguMeaning: "ఓమ్ నియమం (V = IR)", pronunciation: "OHMZ law" },
        { word: "Resistivity (ρ)", meaning: "Material property opposing current flow per unit length & area (R = ρl/A)", simpleExplanation: "Copper has very low ρ (good conductor); Nichrome has high ρ (heating coils).", exampleSentence: "Doubling wire length doubles R, while doubling cross-sectional area halves R.", teluguMeaning: "విశిష్ట నిరోధం (ρ)", pronunciation: "ri-zis-TIV-uh-tee" },
        { word: "Parallel Household Wiring", meaning: "Each appliance connected directly across 220 V live-neutral lines", simpleExplanation: "Every fan or bulb works independently with 1/R_eq = 1/R₁ + 1/R₂.", exampleSentence: "Switching off the kitchen light does not stop the bedroom fan.", teluguMeaning: "సమాంతర సంధానం", pronunciation: "PAR-uh-lel" },
        { word: "Kilowatt-Hour (kWh)", meaning: "Commercial 1 unit of electrical energy = 3.6 × 10⁶ Joules", simpleExplanation: "Used on household electricity bills (Power in kW × Hours used).", exampleSentence: "A 1000 W (1 kW) iron run for 2 hours uses 2 kWh (2 units).", teluguMeaning: "కిలోవాట్-గంట (1 యూనిట్)", pronunciation: "KIL-uh-wot ow-er" }
      ]
    },
    "c10-math-ch4": {
      vocabulary: [
        { word: "Quadratic Equation", meaning: "Degree-2 polynomial equation in standard form ax² + bx + c = 0 (a ≠ 0)", simpleExplanation: "Yields at most two real roots.", exampleSentence: "x² − 5x + 6 = 0 factorises cleanly into (x − 2)(x − 3) = 0.", teluguMeaning: "వర్గ సమీకరణం", pronunciation: "kwod-RAT-ik" },
        { word: "Discriminant (D)", meaning: "Expression D = b² − 4ac under the quadratic radical", simpleExplanation: "Determines nature of roots without solving completely.", exampleSentence: "For x² − 4x + 4 = 0, D = 16 − 16 = 0 so roots are real and equal.", teluguMeaning: "విచక్షణి (D = b² − 4ac)", pronunciation: "dis-KRIM-uh-nunt" },
        { word: "Quadratic Formula", meaning: "Universal solution x = (−b ± √(b² − 4ac)) / 2a", simpleExplanation: "Solves any quadratic equation even when middle-term splitting is hard.", exampleSentence: "Used directly when roots involve irrational square roots like √5.", teluguMeaning: "వర్గ సూత్రం", pronunciation: "kwod-RAT-ik FOR-myoo-luh" },
        { word: "Roots / Zeros", meaning: "Values of x satisfying ax² + bx + c = 0", simpleExplanation: "Represent points where the parabola crosses the x-axis.", exampleSentence: "If D > 0, the graph intersects the x-axis at two distinct points.", teluguMeaning: "వర్గ సమీకరణ మూలాలు", pronunciation: "roots" }
      ]
    }
  };
  if (global._AP_SCERT_ENHANCER && global.AP_SCERT_SYLLABUS) {
    global._AP_SCERT_ENHANCER.hydrateClassContent(global.AP_SCERT_SYLLABUS, 10, CLASS10_PACKS);
  }
  global.AP_SCERT_CLASS10_PACKS = CLASS10_PACKS;
})(window);
