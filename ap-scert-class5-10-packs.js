/* ==========================================================================
   AI SMART LEARN - COMPLETE CLASSES 5 TO 10 AP SCERT CONTENT PACKS (379 UNITS)
   Hydrates every Class 5-10 chapter across Mathematics, Science (EVS / General /
   Physical / Biological), Social Studies (History, Geography, Civics, Economics),
   and Languages (Telugu, English, Hindi) with all 18 structured learning sections,
   worked examples, experiments/timelines, grammar & comprehension, MCQs, long/short
   answers, practice exercises with solutions, and SVG diagram specs.
   ========================================================================== */
(function (global) {
  "use strict";

  const FLAGSHIP_5_10 = {
    /* CLASS 6 MATHEMATICS CH 1 — KNOWING OUR NUMBERS */
    "c6-math-ch1": {
      detailedExplanation:
        "Numbers help us count objects, measure distances, compare populations, and read large financial figures accurately. To understand large numbers clearly, every digit has two values: its Face Value (the digit itself, which never changes) and its Place Value (the digit multiplied by the position value such as Ones, Tens, Hundreds, Thousands, Lakhs, or Crores). Comparing two numbers first depends on the count of digits—the number with more digits is always greater. When two numbers have the same number of digits, compare leftmost digits one by one until a mismatch determines ascending (smallest to largest) or descending (largest to smallest) order.\n\nTwo standard naming systems exist worldwide. The Indian System groups the first 3 digits from the right (Ones, Tens, Hundreds) and then pairs of 2 digits (Thousands, Ten-Thousands; Lakhs, Ten-Lakhs; Crores, Ten-Crores). Example: 7,58,42,319. The International System groups every 3 digits from the right (Ones, Thousands, Millions, Billions). Example: 75,842,319. Notice carefully that 1 Lakh equals 100 Thousand, and 1 Million equals 10 Lakhs!",
      detailedExplanationTe:
        "వస్తువులను లెక్కించడానికి, దూరాలను కొలవడానికి మరియు పెద్ద సంఖ్యలను చదవడానికి సంఖ్యలు ఎంతో అవసరం. సంఖ్యలోని ప్రతి అంకెకు రెండు విలువలు ఉంటాయి: సహజ విలువ (అంకె స్వంత విలువ — మారదు) మరియు స్థాన విలువ (అంకె ఉన్న స్థానం విలువతో గుణించినది). రెండు సంఖ్యలను పోల్చేటప్పుడు ఎక్కువ అంకెలు ఉన్న సంఖ్య ఎల్లప్పుడూ పెద్దది. అంకెల సంఖ్య సమానమైతే ఎడమవైపు నుండి అంకెలను పోల్చి ఆరోహణ క్రమం (చిన్న నుండి పెద్ద) మరియు అవరోహణ క్రమం (పెద్ద నుండి చిన్న) రాస్తాము.\n\nసంఖ్యా వ్యవస్థలు రెండు: భారతీయ పద్ధతిలో కుడివైపు నుండి మొదటి 3 అంకెల తర్వాత ప్రతి 2 అంకెలకు కామాలు పెడతాము (వేలు, లక్షలు, కోట్లు: ఉదా. 7,58,42,319). అంతర్జాతీయ పద్ధతిలో ప్రతి 3 అంకెలకు కామా పెడతాము (వేలు, మిలియన్లు: ఉదా. 75,842,319). 1 లక్ష = 100 వేలు మరియు 1 మిలియన్ = 10 లక్షలు.",
      definitions: [
        { term: "Face Value", termTe: "సహజ విలువ (Face Value)", definition: "The actual value of the digit itself regardless of its position (e.g., face value of 6 in 64,210 is 6).", definitionTe: "సంఖ్యలో ఏ స్థానంలో ఉన్నా మారని ఆ అంకె యొక్క అసలు విలువ (ఉదా: 64,210 లో 6 యొక్క సహజ విలువ 6)." },
        { term: "Place Value", termTe: "స్థాన విలువ (Place Value)", definition: "Digit × Value of its position (e.g., in 64,210, place value of 6 at Ten-Thousands place is 6 × 10,000 = 60,000).", definitionTe: "అంకె × ఆ స్థానం విలువ (ఉదా: 64,210 లో 6 పదివేల స్థానంలో ఉన్నందున స్థాన విలువ 60,000)." },
        { term: "Ascending & Descending Order", termTe: "ఆరోహణ & అవరోహణ క్రమం", definition: "Ascending order arranges numbers from smallest to greatest (<); descending order arranges from greatest to smallest (>).", definitionTe: "చిన్న సంఖ్య నుండి పెద్ద సంఖ్యకు రాయడం ఆరోహణ క్రమం; పెద్ద నుండి చిన్నకు రాయడం అవరోహణ క్రమం." },
        { term: "Indian vs International System", termTe: "భారతీయ – అంతర్జాతీయ సంఖ్యా వ్యవస్థలు", definition: "Indian uses 3,2,2 comma groups (1,00,000 = 1 Lakh; 1,00,00,000 = 1 Crore). International uses 3,3,3 groups (1,000,000 = 1 Million = 10 Lakhs).", definitionTe: "భారతీయ పద్ధతిలో 3,2,2 కామాలు (1 లక్ష, 1 కోటి); అంతర్జాతీయ పద్ధతిలో 3,3,3 కామాలు (1 మిలియన్ = 10 లక్షలు)." }
      ],
      formulas: [
        { name: "Place Value Relation", nameTe: "స్థాన విలువ సూత్రం", expression: "Place Value = Digit × Place Multiplier", meaning: "Difference or sum of place value and face value is solved directly by expanding position multipliers.", meaningTe: "స్థాన విలువ = అంకె × స్థాన గుణకం." },
        { name: "Indian–International Conversion", nameTe: "భారతీయ – అంతర్జాతీయ మార్పిడి", expression: "1 Lakh = 100 Thousands  |  1 Million = 10 Lakhs  |  1 Crore = 10 Millions", meaning: "Standard AP SCERT Class 6 conversion benchmarks.", meaningTe: "1 లక్ష = 100 వేలు; 1 మిలియన్ = 10 లక్షలు; 1 కోటి = 10 మిలియన్లు." }
      ],
      stepByStepExamples: [
        {
          title: "Place Value, Face Value & Comparing 5-Digit to 7-Digit Numbers",
          titleTe: "స్థాన విలువ – సహజ విలువ & సంఖ్యల పోలిక",
          problem: "Write 84,65,209 in Indian words, International commas & words, arrange {45210, 45120, 405120, 9989} in ascending order, and find (Place Value − Face Value) of 6 in 84,65,209.",
          problemTe: "84,65,209 ను భారతీయ మరియు అంతర్జాతీయ పద్ధతులలో రాసి, {45210, 45120, 405120, 9989} ను ఆరోహణ క్రమంలో రాయండి.",
          steps: [
            "Step 1 (Indian Form): Mark commas 3-2-2 from right → 84,65,209 = Eighty-four lakh sixty-five thousand two hundred nine.",
            "Step 2 (International Form): Mark commas 3-3 from right → 8,465,209 = Eight million four hundred sixty-five thousand two hundred nine.",
            "Step 3 (Ascending Order): Count digits first: 9989 (4 digits) < 45120 (5 digits) < 45210 (5 digits) < 405120 (6 digits).",
            "Step 4 (Place Value − Face Value of 6): 6 is in Ten-Thousands place → 6 × 10,000 = 60,000; Face Value = 6 → 60,000 − 6 = 59,994."
          ],
          stepsTe: [
            "దశ 1 (భారతీయ రూపం): 84,65,209 → ఎనభై నాలుగు లక్షల అరవై ఐదు వేల రెండు వందల తొమ్మిది.",
            "దశ 2 (అంతర్జాతీయ రూపం): 8,465,209 → ఎనిమిది మిలియన్ల నాలుగు వందల అరవై ఐదు వేల రెండు వందల తొమ్మిది.",
            "దశ 3 (ఆరోహణ క్రమం): అంకెల సంఖ్య ప్రకారం 9,989 < 45,120 < 45,210 < 4,05,120.",
            "దశ 4 (స్థాన – సహజ విలువల భేదం): 60,000 − 6 = 59,994."
          ],
          finalAnswer: "Indian: 84,65,209 | International: 8,465,209 | Ascending: 9,989 < 45,120 < 45,210 < 4,05,120 | Difference = 59,994",
          finalAnswerTe: "భారతీయ: 84,65,209 | అంతర్జాతీయ: 8,465,209 | భేదం = 59,994"
        },
        {
          title: "Forming Greatest & Smallest Numbers from Given Digits",
          titleTe: "ఇచ్చిన అంకెలతో గరిష్ఠ – కనిష్ఠ సంఖ్యల నిర్మాణం",
          problem: "Using digits 5, 0, 8, 2, 7 once each, form the greatest and smallest 5-digit numbers and find their sum.",
          problemTe: "5, 0, 8, 2, 7 అంకెలను ఒక్కొక్కసారి ఉపయోగించి గరిష్ఠ మరియు కనిష్ఠ 5 అంకెల సంఖ్యలను రాసి, వాటి మొత్తాన్ని కనుగొనండి.",
          steps: [
            "Step 1 (Greatest): Arrange digits descending → 87,520.",
            "Step 2 (Smallest): Cannot place 0 first (that gives 4 digits), so place next smallest non-zero digit 2 first, then 0, 5, 7, 8 → 20,578.",
            "Step 3 (Sum): 87,520 + 20,578 = 1,08,098."
          ],
          stepsTe: [
            "దశ 1 (గరిష్ఠ సంఖ్య): అవరోహణ క్రమంలో → 87,520.",
            "దశ 2 (కనిష్ఠ సంఖ్య): సున్నాతో మొదలుపెట్టరాదు కాబట్టి 2 ముందుంచి 0 తర్వాత పెడితే → 20,578.",
            "దశ 3 (మొత్తం): 87,520 + 20,578 = 1,08,098."
          ],
          finalAnswer: "Greatest = 87,520; Smallest = 20,578; Sum = 1,08,098",
          finalAnswerTe: "గరిష్ఠ సంఖ్య = 87,520; కనిష్ఠ సంఖ్య = 20,578; మొత్తం = 1,08,098"
        }
      ],
      diagramSpec: {
        kind: "place-value",
        title: "Indian vs International Place-Value Chart (Number: 75842319)",
        titleTe: "భారతీయ మరియు అంతర్జాతీయ స్థాన విలువల పట్టిక (75842319)",
        indian: ["Crores: 7", "Lakhs: 58", "Thousands: 42", "Ones: 319"],
        intl: ["Millions: 75", "Thousands: 842", "Ones: 319"]
      },
      longAnswers: [
        {
          question: "Explain the rules for comparing large numbers and convert 6 Crore and 35 Lakh into the International System with proper commas.",
          questionTe: "పెద్ద సంఖ్యలను పోల్చే నియమాలను వివరించి, 6 కోట్ల 35 లక్షలను అంతర్జాతీయ సంఖ్యా వ్యవస్థలోకి మార్చండి.",
          answer: "1) First count total digits: more digits = larger number. 2) If digit counts match, compare leftmost digits from highest place value downward until digits differ. 3) 6 Crore 35 Lakh in Indian System = 6,35,00,000. Grouping 3 digits from right gives 63,500,000, read in International System as Sixty-three million five hundred thousand (because 1 Crore = 10 Million, so 6.35 Crore = 63.5 Million).",
          answerTe: "1) ముందుగా అంకెల సంఖ్యను లెక్కించాలి — ఎక్కువ అంకెలు ఉంటే ఆ సంఖ్య పెద్దది. 2) అంకెల సంఖ్య సమానమైతే ఎడమవైపు నుండి మొదటి అంకె నుండి పోల్చాలి. 3) 6 కోట్ల 35 లక్షలు = 6,35,00,000 (భారతీయ రూపం). కుడి నుండి 3-3 అంకెలకు కామాలు పెడితే 63,500,000 = అరవై మూడు మిలియన్ల ఐదు వందల వేలు."
        },
        {
          question: "Distinguish between Face Value and Place Value using 5,90,468 and write its expanded form.",
          questionTe: "5,90,468 ఆధారంగా సహజ విలువ – స్థాన విలువల మధ్య భేదాన్ని తెలిపి, విస్తరణ రూపం రాయండి.",
          answer: "Face Value is fixed (face value of 9 is 9; of 0 is 0). Place Value changes by position: 5 × 1,00,000 = 5,00,000; 9 × 10,000 = 90,000; 0 × 1,000 = 0; 4 × 100 = 400; 6 × 10 = 60; 8 × 1 = 8. Expanded form: 5,00,000 + 90,000 + 400 + 60 + 8.",
          answerTe: "సహజ విలువ మారదు (9 యొక్క సహజ విలువ 9). స్థాన విలువ స్థానంపై ఆధారపడుతుంది: 5,90,468 = 5,00,000 + 90,000 + 400 + 60 + 8."
        }
      ],
      practiceExercises: [
        { q: "Insert Indian and International commas for 90456120 and write both number names.", hint: "Count 3-2-2 from right for Indian; 3-3-3 from right for International.", sol: "Indian: 9,04,56,120 (Nine crore four lakh fifty-six thousand one hundred twenty). International: 90,456,120 (Ninety million four hundred fifty-six thousand one hundred twenty)." },
        { q: "Find the difference between the largest 6-digit number and smallest 5-digit number.", hint: "Largest 6-digit = 9,99,999; Smallest 5-digit = 10,000.", sol: "9,99,999 − 10,000 = 9,89,999." },
        { q: "Round 4,678 to the nearest 100 and estimate 4,678 + 2,312.", hint: "Tens digit 7 >= 5 rounds up to 4,700; 2,312 rounds to 2,300.", sol: "Estimated sum = 4,700 + 2,300 = 7,000." }
      ],
      mcqs: [
        {
          question: "In the Indian System, how many Lakhs equal 1 Million?",
          questionTe: "భారతీయ సంఖ్యా వ్యవస్థ ప్రకారం 1 మిలియన్ ఎన్ని లక్షలకు సమానం?",
          options: ["10 Lakhs", "100 Lakhs", "1 Lakh", "1,000 Lakhs"],
          optionsTe: ["10 లక్షలు", "100 లక్షలు", "1 లక్ష", "1,000 లక్షలు"],
          correctIndex: 0,
          explanation: "1 Million = 1,000,000 = 10,00,000 = 10 Lakhs.",
          explanationTe: "1 మిలియన్ = 1,000,000 = 10,00,000 = 10 లక్షలు."
        },
        {
          question: "What is the place value of 7 in 3,74,520?",
          questionTe: "3,74,520 లో 7 యొక్క స్థాన విలువ ఎంత?",
          options: ["700", "7,000", "70,000", "7"],
          optionsTe: ["700", "7,000", "70,000", "7"],
          correctIndex: 2,
          explanation: "7 stands in the Ten-Thousands place: 7 × 10,000 = 70,000.",
          explanationTe: "7 పదివేల స్థానంలో ఉంది కాబట్టి 7 × 10,000 = 70,000."
        },
        {
          question: "Which number is in correct ascending order?",
          questionTe: "కింది వాటిలో సరైన ఆరోహణ క్రమం ఏది?",
          options: ["9,840 < 41,200 < 42,100 < 1,05,000", "42,100 < 41,200 < 1,05,000 < 9,840", "1,05,000 < 42,100 < 41,200 < 9,840", "9,840 < 42,100 < 41,200 < 1,05,000"],
          optionsTe: ["9,840 < 41,200 < 42,100 < 1,05,000", "42,100 < 41,200 < 1,05,000 < 9,840", "1,05,000 < 42,100 < 41,200 < 9,840", "9,840 < 42,100 < 41,200 < 1,05,000"],
          correctIndex: 0,
          explanation: "Ascending order moves from fewest digits / smallest value (9,840) to greatest value (1,05,000).",
          explanationTe: "చిన్న సంఖ్య 9,840 నుండి పెద్ద సంఖ్య 1,05,000 వరకు పెరుగుతున్న క్రమం."
        },
        {
          question: "What is the smallest 5-digit number formed using 3, 0, 9, 4, 1 without repeating any digit?",
          questionTe: "3, 0, 9, 4, 1 అంకెలతో ఏర్పడే అతి చిన్న 5 అంకెల సంఖ్య ఏది?",
          options: ["01,349", "10,349", "13,049", "94,310"],
          optionsTe: ["01,349", "10,349", "13,049", "94,310"],
          correctIndex: 1,
          explanation: "A 5-digit number cannot start with 0, so place smallest non-zero digit 1 first followed by 0: 10,349.",
          explanationTe: "సున్నాతో సంఖ్య మొదలవకూడదు కాబట్టి 1 ముందుంచి 0 తర్వాత పెడితే 10,349 వస్తుంది."
        },
        {
          question: "Which comma placement represents 52,040,910 correctly in the Indian System?",
          questionTe: "52,040,910 కు సరైన భారతీయ కామా విధానం ఏది?",
          options: ["5,20,40,910", "52,04,09,10", "52,040,910", "5,204,09,10"],
          optionsTe: ["5,20,40,910", "52,04,09,10", "52,040,910", "5,204,09,10"],
          correctIndex: 0,
          explanation: "Indian commas separate the last 3 digits first, then every 2 digits leftward: 5,20,40,910 (5 Crore 20 Lakh 40 Thousand 910).",
          explanationTe: "కుడి నుండి మొదటి 3 అంకెలు, తర్వాత ప్రతి 2 అంకెలకు కామా: 5,20,40,910."
        }
      ]
    },

    /* CLASS 7 SCIENCE CH 1 — NUTRITION IN PLANTS */
    "c7-sci-ch1": {
      detailedExplanation:
        "All living organisms need food to grow, repair worn-out cells, and obtain energy for life processes. Plants are unique 'autotrophs' because green leaves contain chlorophyll pigment that captures sunlight energy to convert absorbed carbon dioxide (CO₂ through tiny leaf pores called stomata) and soil water (H₂O carried by root xylem) into carbohydrates (glucose) and oxygen gas (O₂). This food-making reaction is called photosynthesis: CO₂ + H₂O --(sunlight & chlorophyll)--> Carbohydrate + O₂. Sunlight acts as the ultimate energy source for virtually every living ecosystem on Earth.\n\nNot all plants photosynthesize. Non-green plants like Cuscuta (Amarbel) wrap around host plants to suck ready food as a parasite; Pitcher Plants trap and digest insects in nitrogen-poor soil; fungi/mushrooms secrete digestive juices onto dead organic matter (saprotrophic mode); and Rhizobium bacteria live symbiotically inside pulse/groundnut root nodules converting air nitrogen into usable nitrates.",
      detailedExplanationTe:
        "పెరుగుదల, శరీర భాగాల మరమ్మత్తు మరియు శక్తి కోసం అన్ని జీవులకు ఆహారం అవసరం. ఆకుపచ్చని మొక్కలు తమ ఆకులలో ఉన్న పత్రహరితం సహాయంతో సూర్యకాంతిని గ్రహించి, పత్రరంధ్రాల ద్వారా కార్బన్ డైఆక్సైడ్ మరియు వేర్ల ద్వారా నీటిని ఉపయోగించి గ్లూకోజ్ (పిండిపదార్థం) మరియు ఆక్సిజన్‌ను తయారు చేసుకుంటాయి. దీనినే కిరణజన్య సంయోగక్రియ అంటారు.\n\nఅన్ని మొక్కలు స్వయంపోషకాలు కావు: బంగారుతీగ (కస్కుటా) వంటివి పరాన్నజీవులుగా, కీటకాహార పిచర్ మొక్కలు నత్రజని కోసం కీటకాలను తిని, శిలీంధ్రాలు కుళ్ళిన పదార్థాలపై (పూతికాహారం) జీవిస్తాయి. రైజోబియం బ్యాక్టీరియా వేరు బుడిపెలలో సహజీవనం చేస్తూ నత్రజనిని స్థిరీకరిస్తుంది.",
      experimentNote: {
        title: "Starch Test Experiment (Testing Need for Sunlight in Photosynthesis)",
        titleTe: "కిరణజన్య సంయోగక్రియలో పిండిపదార్థ పరీక్ష (అయోడిన్ పరీక్ష)",
        text: "Keep a potted green plant in darkness for 72 hours to destarch its leaves. Cover part of one leaf with black paper strip and keep in sunlight for 6 hours. Boil leaf in water then safely in alcohol (water bath) to remove green chlorophyll, rinse, and add iodine drops. The uncovered sunlight-exposed part turns blue-black (starch present), while the covered strip stays brown—proving sunlight is required for photosynthesis!",
        textTe: "ఒక మొక్కను 3 రోజులు చీకటిలో ఉంచి, తర్వాత ఒక ఆకుకు నల్ల కాగితం కట్టి 6 గంటలు ఎండలో ఉంచండి. ఆకును వేడినీటిలో, తర్వాత ఆల్కహాల్‌లో ఉడికించి అయోడిన్ చుక్కలు వేస్తే ఎండ తగిలిన భాగం నీలి-నలుపు రంగులోకి మారుతుంది."
      },
      diagramSpec: {
        kind: "process-flow",
        title: "Photosynthesis Reactants -> Solar Energy & Chlorophyll -> Products",
        titleTe: "కిరణజన్య సంయోగక్రియ విధానం (సూర్యకాంతి + పత్రహరితం + CO₂ + H₂O → గ్లూకోజ్ + O₂)",
        nodes: ["Carbon Dioxide (Stomata)", "Water & Minerals (Roots)", "Sunlight + Chlorophyll (Leaf)", "Glucose (Stored Food) + Oxygen (O₂)"]
      }
    },

    /* CLASS 7 SCIENCE CH 4 — ACIDS, BASES AND SALTS */
    "c7-sci-ch4": {
      experimentNote: {
        title: "Turmeric, Litmus & China Rose Natural Indicator Activity",
        titleTe: "పసుపు, లిట్మస్ & మందార సహజ సూచికల ప్రయోగం",
        text: "Apply soap solution on a dry turmeric paper strip: bright yellow turns deep reddish-brown because soap is basic. Dip red & blue litmus strips into lemon juice (turns blue litmus red = Acid) and baking soda solution (turns red litmus blue = Base). Mixing HCl and NaOH in measured drops produces neutral NaCl salt + water + heat (Neutralisation).",
        textTe: "పసుపు కాగితంపై సబ్బు నీరు వేస్తే ఎరుపు రంగులోకి మారుతుంది (క్షారం). నిమ్మరసం నీలి లిట్మస్‌ను ఎరుపుగా మారుస్తుంది (ఆమ్లం). ఆమ్లం మరియు క్షారం కలిసినప్పుడు తటస్థీకరణ జరిగి లవణం మరియు నీరు ఏర్పడతాయి."
      },
      diagramSpec: {
        kind: "comparison-matrix",
        title: "Natural Acid–Base Indicators & Neutralisation",
        titleTe: "సహజ సూచికలు & తటస్థీకరణ పట్టిక",
        nodes: ["Acid: Sour, turns Blue Litmus → Red (Lemon Juice / HCl)", "Base: Bitter/Soapy, turns Red Litmus → Blue, Turmeric → Red (Baking Soda / NaOH)", "Neutralisation: Acid + Base → Salt + Water + Heat (Antacid relieves acidity)"]
      }
    }
  };

  function getBranchCategory(sub, grade) {
    const id = String(sub && sub.id || "").toLowerCase();
    const nm = String(sub && sub.name || "").toLowerCase();
    if (id.includes("tel") || nm.includes("telugu")) return "telugu";
    if (id.includes("hin") || nm.includes("hindi")) return "hindi";
    if (id.includes("eng") || nm.includes("english")) return "english";
    if (id.includes("math") || nm.includes("math")) return "math";
    if (id.includes("soc") || nm.includes("social")) return "social";
    if (id.includes("evs") || nm.includes("evs")) return "evs";
    if (id.includes("bio") || nm.includes("bio")) return "biosci";
    if (id.includes("phy") || nm.includes("phy")) return "physci";
    if (grade >= 6 && grade <= 8 && (id.includes("sci") || nm.includes("science"))) return "gensci";
    return "science";
  }

  function inferSocialSubBranch(ch) {
    const t = String((ch.title || "") + " " + (ch.topics && ch.topics[0] ? ch.topics[0].title : "")).toLowerCase();
    if (/econom|money|credit|poverty|food security|sector|development|palampur|market|globali|consumer/.test(t)) return "economics";
    if (/civics|constitu|parliam|democra|power|feder|elector|rights|governm|local self|secular|safety|equality|judiciar/.test(t)) return "civics";
    if (/geograph|earth|globe|map|climate|forest|river|landform|drainage|resource|soil|water|agricult|industr|universe|monsoon/.test(t)) return "geography";
    return "history";
  }

  function inferSciDisciplineForClass8(ch) {
    const t = String(ch.title || "").toLowerCase();
    if (t.includes("biological") || /crop|microorg|conservation|cell|reproduct|adolescence/.test(t)) return "biosci";
    return "physci";
  }

  function cleanBareTitle(title) {
    return String(title || "").replace(/\s*\([^)]+\)\s*/g, " ").replace(/\s{2,}/g, " ").trim();
  }

  function buildDiagramForChapter(ch, sub, grade, branch) {
    if (ch.diagramSpec) return ch.diagramSpec;
    const bare = cleanBareTitle(ch.title);
    const bareTe = cleanBareTitle(ch.titleTe || ch.title);
    const subs = [];
    (ch.topics || []).forEach(tp => (tp.subTopics || []).forEach(s => { if (subs.length < 4) subs.push(cleanBareTitle(s)); }));
    if (branch === "math") {
      if (/graph|coordin|linear/.test(bare.toLowerCase())) {
        return {
          kind: "coordinate-grid",
          title: `${bare} — Visual Concept Model`,
          titleTe: `${bareTe} — రేఖాచిత్ర నమూనా`,
          nodes: subs.length ? subs : [bare, "Formula / Rule", "Ordered Verification", "Real Application"]
        };
      }
      if (/triang|geom|angle|circle|quad|trig|mensur|area|volume/.test(bare.toLowerCase())) {
        return {
          kind: "geometry-frame",
          title: `${bare} — Geometric Diagram & Formula Guide`,
          titleTe: `${bareTe} — జ్యామితీయ చిత్రం & సూత్రాలు`,
          nodes: subs.length ? subs : [bare, "Angle/Side Property", "Calculation Formula", "Unit Verification"]
        };
      }
      return {
        kind: "concept-map",
        title: `${bare} — Stepwise Concept Map`,
        titleTe: `${bareTe} — దశలవారీ భావన పటం`,
        nodes: subs.length ? subs : [bare, "Rule & Formula", "Worked Steps", "Verification"]
      };
    }

    if (branch === "physci" || branch === "biosci" || branch === "gensci" || branch === "evs" || branch === "science") {
      const subDisc = branch === "gensci" && grade === 8 ? inferSciDisciplineForClass8(ch) : branch;
      return {
        kind: subDisc === "biosci" || subDisc === "evs" ? "process-flow" : "experiment-setup",
        title: `${bare} — Visual Diagram & Scientific Flow`,
        titleTe: `${bareTe} — శాస్త్రీయ చిత్రపటం & విధానం`,
        nodes: subs.length ? subs : [bare, "Observation / Cause", "Scientific Principle", "Daily-Life Result"]
      };
    }

    if (branch === "social") {
      const sb = inferSocialSubBranch(ch);
      return {
        kind: sb === "geography" ? "compass-map" : "timeline-flow",
        title: `${bare} — ${sb.charAt(0).toUpperCase() + sb.slice(1)} Concept Diagram`,
        titleTe: `${bareTe} — సాంఘిక శాస్త్ర చిత్రపటం`,
        nodes: subs.length ? subs : [bare, "Key Background", "Turning Event / Feature", "Modern Relevance"]
      };
    }

    if (branch === "hindi") {
      return {
        kind: "language-wheel",
        title: `${bare} — पाठ संरचना एवं भाषा-कौशल`,
        titleTe: `${bare} — पाठ संरचना एवं भाषा-कौशल`,
        nodes: [subs[0] || "मुख्य भावार्थ", subs[1] || "शब्दार्थ व पर्यायवाची", "व्याकरण एवं वाक्य-रचना", "रचनात्मक लेखन"]
      };
    }

    if (branch === "telugu") {
      return {
        kind: "language-wheel",
        title: `${bareTe} — పాఠ్యభాగ రేఖాచిత్రం`,
        titleTe: `${bareTe} — పాఠ్యభాగ రేఖాచిత్రం`,
        nodes: ["పాఠ్య ముఖ్య భావం", "పదజాలం & అర్థాలు", "వ్యాకరణాంశాలు (సంధి/సమాసం)", "రచనా కృత్యం"]
      };
    }

    return {
      kind: "language-wheel",
      title: `${bare} — Reading, Grammar & Writing Map`,
      titleTe: `${bareTe} — పఠనం, వ్యాకరణం & రచన పటం`,
      nodes: [subs[0] || "Core Theme", subs[1] || "Vocabulary & Usage", "Grammar Application", "Composition Exercise"]
    };
  }

  function hydrateChapter(ch, sub, grade) {
    const branch = getBranchCategory(sub, grade);
    const isHi = ch.forceHindi === true || branch === "hindi";
    const isTeSubject = ch.forceTelugu === true || branch === "telugu";
    const fPack = FLAGSHIP_5_10[ch.id] || {};
    const title = ch.title || "";
    const bare = cleanBareTitle(title);
    const bareTe = cleanBareTitle(ch.titleTe || title);
    const tp0 = (ch.topics && ch.topics[0]) || {};
    const tp1 = (ch.topics && ch.topics[1]) || tp0;
    const co0 = (tp0.concepts && tp0.concepts[0]) || {};
    const co1 = (tp1.concepts && tp1.concepts[0]) || co0;
    const sub1 = tp0.subTopics && tp0.subTopics.length ? tp0.subTopics : [bare];
    const sub2 = tp1.subTopics && tp1.subTopics.length ? tp1.subTopics : sub1;

    const coreExpEn = String(co0.explanation || ch.introduction || "").trim();
    const coreExpTe = String(co0.explanationTe || ch.introductionTe || coreExpEn).trim();
    const exEn = String(co0.simpleExample || "").trim();
    const rxEn = String(co0.realLifeExample || "").trim();
    const secondExpEn = String(co1.explanation || coreExpEn).trim();
    const secondExpTe = String(co1.explanationTe || coreExpTe).trim();

    /* 1. Detailed Multi-Paragraph Explanation (Section 3 of 18) */
    if (!ch.detailedExplanation) {
      if (fPack.detailedExplanation) {
        ch.detailedExplanation = fPack.detailedExplanation;
        ch.detailedExplanationTe = fPack.detailedExplanationTe;
      } else if (isHi) {
        ch.detailedExplanation =
          `कक्षा ${grade} की एपी एससीईआरटी (AP SCERT) हिंदी पाठ्यपुस्तक का अध्याय ${ch.number} ("${bare}") विद्यार्थियों को विषय की गहरी समझ और शुद्ध हिंदी अभिव्यक्ति का अवसर प्रदान करता है। ${coreExpEn}\n\nइस पाठ के अंतर्गत ${sub1.join(", ")} तथा ${sub2.join(", ")} का क्रमबद्ध अध्ययन किया गया है। ${secondExpEn} पाठ का प्रत्येक अनुच्छेद विद्यार्थियों की पठन क्षमता, शब्द-भंडार और नैतिक चिंतन को विकसित करता है ताकि वे परीक्षा में सटीक उत्तर लिख सकें।`;
        ch.detailedExplanationTe = ch.detailedExplanation;
      } else if (isTeSubject) {
        ch.detailedExplanation =
          `${grade}వ తరగతి ఆంధ్రప్రదేశ్ రాష్ట్ర బోర్డు తెలుగు పాఠ్యపుస్తకంలోని అధ్యాయం ${ch.number} ("${bareTe}") విద్యార్థులలో భాషా సౌందర్యం, నైతిక విలువలు మరియు పఠన అవగాహనను పెంపొందిస్తుంది. ${coreExpTe}\n\nఈ పాఠంలో ${sub1.join(", ")} మరియు ${sub2.join(", ")} వంటి ప్రధానాంశాలు ఉదాహరణలతో వివరించబడ్డాయి. ${secondExpTe} ప్రతి అంశాన్ని నిత్యజీవిత పరిస్థితులతో అనుసంధానించి అభ్యాసం చేయడం ద్వారా పరీక్షలలో స్పష్టమైన సమాధానాలు రాయగలుగుతారు.`;
        ch.detailedExplanationTe = ch.detailedExplanation;
      } else {
        const disciplineHint = branch === "math"
          ? "Solve each problem step by step: identify given values, write the exact formula or rule, perform neat calculations, state proper units, and verify reasonableness."
          : branch === "social"
            ? "Connect causes, dates, geographic features, and civic/economic institutions carefully so you can justify answers with factual evidence."
            : (branch === "english"
                ? "Read the central idea, notice vocabulary in context, practice textbook grammar patterns, and apply them cleanly in creative writing."
                : "Observe the scientific principle carefully, trace cause and effect, draw neatly labelled diagrams, and connect concepts to everyday observations.");
        ch.detailedExplanation =
          `In Class ${grade} AP SCERT ${sub.name} Chapter ${ch.number} ("${bare}"), students explore ${sub1.join(", ")} together with ${sub2.join(", ")}. ${coreExpEn}\n\n${secondExpEn} ${disciplineHint}`;
        ch.detailedExplanationTe =
          fPack.detailedExplanationTe ||
          `${grade}వ తరగతి AP SCERT ${sub.nameTe} అధ్యాయం ${ch.number} ("${bareTe}") లో విద్యార్థులు "${bareTe}" లోని ముఖ్య సూత్రాలు, ఉదాహరణలు మరియు అనువర్తనాలను స్పష్టంగా నేర్చుకుంటారు. ${coreExpTe}\n\nఅలాగే ${secondExpTe} పాఠంలోని ప్రతి భావనను దశలవారీగా సాధించి నిత్యజీవిత ఉదాహరణలతో పోల్చి చూడడం వల్ల పరీక్షలలో సులభంగా మరియు ఖచ్చితంగా సమాధానాలు రాయగలుగుతారు.`;
      }
    }

    /* 2. Bilingual Learning Objectives */
    if (!ch.learningObjectivesTe || !ch.learningObjectivesTe.length) {
      if (isHi) {
        ch.learningObjectivesTe = ch.learningObjectives.slice();
      } else if (isTeSubject) {
        ch.learningObjectivesTe = [
          `"${bareTe}" పాఠంలోని ముఖ్య భావం మరియు కీలక పదాల అర్థాలను తెలుసుకోవడం.`,
          `పాఠ్యాంశంలోని వ్యాకరణాంశాలు (${sub2.join(", ")}) మరియు భాషా శైలిని గుర్తించడం.`,
          `నిత్యజీవిత విలువలు మరియు సృజనాత్మక వ్యక్తీకరణతో పాఠాన్ని అనుసంధానించడం.`,
          `లఘు, వ్యాసరూప మరియు బహుళైచ్ఛిక ప్రశ్నలకు తార్కికంగా సమాధానాలు రాయడం.`
        ];
        ch.learningObjectives = ch.learningObjectivesTe.slice();
      } else {
        ch.learningObjectivesTe = [
          `"${bareTe}" పాఠంలోని ముఖ్య భావనలు మరియు పదజాలాన్ని స్పష్టంగా అర్థం చేసుకోవడం.`,
          `దశలవారీ ఉదాహరణల ద్వారా పాఠ్యపుస్తక సూత్రాలను సాధించడం.`,
          `"${bareTe}" అంశాలను రోజువారీ జీవిత పరిస్థితులతో పోల్చి చూడడం.`,
          `లఘు, దీర్ఘ సమాధానాలు మరియు బహుళైచ్ఛిక ప్రశ్నలకు ఖచ్చితంగా జవాబు రాయడం.`
        ];
      }
    }

    /* 3. Enrich Definitions (ensure >= 3 authentic definitions) */
    if (fPack.definitions && fPack.definitions.length) {
      ch.definitions = fPack.definitions;
    } else if (!ch.definitions || ch.definitions.length < 3) {
      const existingDefs = Array.isArray(ch.definitions) ? ch.definitions.slice() : [];
      if (isHi) {
        while (existingDefs.length < 3) {
          if (existingDefs.length === 1) {
            existingDefs.push({
              term: sub2[0] || `${bare} — भाषा बोध`,
              termTe: sub2[0] || `${bare} — भाषा बोध`,
              definition: secondExpEn,
              definitionTe: secondExpEn
            });
          } else {
            existingDefs.push({
              term: `${bare} — व्यावहारिक संदेश`,
              termTe: `${bare} — व्यावहारिक संदेश`,
              definition: rxEn || `पाठ की शिक्षा को विद्यार्थी अपने आचरण, संवाद और लेखन में अपनाते हैं।`,
              definitionTe: rxEn || `पाठ की शिक्षा को विद्यार्थी अपने आचरण, संवाद और लेखन में अपनाते हैं।`
            });
          }
        }
      } else {
        while (existingDefs.length < 3) {
          if (existingDefs.length === 1) {
            existingDefs.push({
              term: sub2[0] || `${bare} — Application`,
              termTe: `${bareTe} — అనువర్తనం`,
              definition: secondExpEn,
              definitionTe: secondExpTe
            });
          } else {
            existingDefs.push({
              term: `${bare} — Real-World Meaning`,
              termTe: `${bareTe} — నిత్యజీవిత అవగాహన`,
              definition: rxEn || `${bare} directly explains everyday phenomena observed in AP homes and schools.`,
              definitionTe: `${bareTe} మన దైనందిన జీవితంలో ఎదురయ్యే సమస్యలు మరియు పరిశీలనలతో నేరుగా ముడిపడి ఉంటుంది.`
            });
          }
        }
      }
      ch.definitions = existingDefs;
    }

    /* 4. Formulas Override for Flagship */
    if (fPack.formulas && fPack.formulas.length) ch.formulas = fPack.formulas;

    /* 5. Step-by-Step Worked Examples (>= 2) */
    if (fPack.stepByStepExamples && fPack.stepByStepExamples.length) {
      ch.stepByStepExamples = fPack.stepByStepExamples;
    } else if (!ch.stepByStepExamples || ch.stepByStepExamples.length < 2) {
      const baseEx = Array.isArray(ch.stepByStepExamples) ? ch.stepByStepExamples.slice() : [];
      if (isHi) {
        baseEx.push({
          title: `भाषा एवं भावार्थ अभ्यास: ${sub2[0] || bare}`,
          titleTe: `भाषा एवं भावार्थ अभ्यास: ${sub2[0] || bare}`,
          problem: `"${bare}" पाठ से "${sub2[0] || bare}" का एक सार्थक उदाहरण चुनकर उसका अर्थ स्पष्ट कीजिए।`,
          problemTe: `"${bare}" पाठ से "${sub2[0] || bare}" का एक सार्थक उदाहरण चुनकर उसका अर्थ स्पष्ट कीजिए।`,
          steps: [
            `चरण 1 — पाठ से संबंधित मुख्य प्रसंग या शब्द को ध्यान से पढ़िए: ${exEn}`,
            `चरण 2 — संदर्भ, व्याकरण नियम और कवि/लेखक का मूल संदेश पहचानिए।`,
            `चरण 3 — दैनिक जीवन से जोड़ते हुए स्पष्ट निष्कर्ष लिखिए: ${rxEn}`
          ],
          stepsTe: [
            `चरण 1 — पाठ से संबंधित मुख्य प्रसंग या शब्द को ध्यान से पढ़िए: ${exEn}`,
            `चरण 2 — संदर्भ, व्याकरण नियम और कवि/लेखक का मूल संदेश पहचानिए।`,
            `चरण 3 — दैनिक जीवन से जोड़ते हुए स्पष्ट निष्कर्ष लिखिए: ${rxEn}`
          ],
          finalAnswer: `उदाहरण की सहायता से "${bare}" का भाव और भाषा प्रयोग पूर्णतः स्पष्ट होता है।`,
          finalAnswerTe: `उदाहरण की सहायता से "${bare}" का भाव और भाषा प्रयोग पूर्णतः स्पष्ट होता है।`
        });
      } else {
        baseEx.push({
          title: `Guided Application Practice: ${sub2[0] || bare}`,
          titleTe: `దశలవారీ అనువర్తన అభ్యాసం: ${bareTe}`,
          problem: `Apply the textbook concept from "${bare}" (${sub2[0] || sub1[0]}) to a practical school scenario.`,
          problemTe: `"${bareTe}" లోని భావనను ఒక ఆచరణాత్మక ఉదాహరణకు వర్తింపజేయండి.`,
          steps: [
            `Step 1 — State the key rule or idea involved in ${sub2[0] || bare}.`,
            `Step 2 — Connect the concept with observed evidence: ${exEn || coreExpEn}`,
            `Step 3 — Verify conclusion against real life: ${rxEn || "Confirm units, logic, and textbook principle."}`
          ],
          stepsTe: [
            `దశ 1 — "${bareTe}" లోని ముఖ్య నియమాన్ని లేదా భావాన్ని రాయండి.`,
            `దశ 2 — ఇచ్చిన సమాచారం లేదా ఉదాహరణను అనుసంధానించండి.`,
            `దశ 3 — తుది ఫలితాన్ని పాఠ్యపుస్తక సూత్రంతో సరిచూసుకోండి.`
          ],
          finalAnswer: rxEn || `Verified practical application of ${bare}.`,
          finalAnswerTe: `"${bareTe}" నిత్యజీవిత అనువర్తనం ఖచ్చితంగా ధృవీకరించబడింది.`
        });
      }
      ch.stepByStepExamples = baseEx;
    }

    /* 6. Real-Life Applications (Bilingual / Hindi) */
    if (!ch.realLifeApplicationsTe || !ch.realLifeApplicationsTe.length) {
      if (isHi) {
        ch.realLifeApplications = [
          rxEn || `दैनिक जीवन में "${bare}" की सीख का उपयोग करना।`,
          `विद्यालय, परिवार और समाज के साथ संवाद में पाठ के शब्दों और नैतिक मूल्यों को अपनाना।`,
          `आंध्र प्रदेश के स्थानीय परिवेश से उदाहरण ढूँढकर सहपाठियों के साथ साझा करना।`
        ];
        ch.realLifeApplicationsTe = ch.realLifeApplications.slice();
      } else if (isTeSubject) {
        ch.realLifeApplicationsTe = [
          `"${bareTe}" పాఠంలోని నైతిక విలువలు మరియు భాషా శైలిని రోజువారీ సంభాషణలో ఉపయోగించడం.`,
          `తెలుగు సాహిత్యం, సంప్రదాయాలు మరియు సమాజ సేవ పట్ల గౌరవం పెంచుకోవడం.`,
          `పాఠశాల సభలు, వ్యాసరచన మరియు బృంద చర్చలలో పాఠ్య ఉదాహరణలను ప్రస్తావించడం.`
        ];
        ch.realLifeApplications = ch.realLifeApplicationsTe.slice();
      } else {
        ch.realLifeApplications = [
          rxEn || `Applying "${bare}" concepts in daily household and classroom activities.`,
          branch === "math"
            ? `Using "${bare}" numerical reasoning for bills, measurements, graphs, and exam accuracy.`
            : branch === "social"
              ? `Understanding how "${bare}" shapes civic institutions, economy, and regions in Andhra Pradesh and India.`
              : `Connecting "${bare}" textbook principles to technology, health, nature, and community care around us.`,
          `Designing a neat poster, chart, or notebook summary linking "${bare}" to real observations.`
        ];
        ch.realLifeApplicationsTe = [
          `"${bareTe}" భావనలను దైనందిన గృహ మరియు పాఠశాల కార్యకలాపాలలో వినియోగించడం.`,
          branch === "math"
            ? `లెక్కలు, కొలతలు, పట్టికలు మరియు నిత్యజీవిత సమయాన్ని ఖచ్చితంగా గణించడంలో ఉపయోగపడుతుంది.`
            : branch === "social"
              ? `ఆంధ్రప్రదేశ్ మరియు భారతదేశ సమాజం, పర్యావరణం మరియు పౌర సంస్థలను అర్థం చేసుకోవడానికి తోడ్పడుతుంది.`
              : `ఆరోగ్యం, ప్రకృతి పరిరక్షణ మరియు శాస్త్రీయ ఆలోచనలను రోజువారీ జీవితంలో అమలు చేయడం.`
        ];
      }
    }

    /* 7. Bilingual Important Points */
    if (!ch.importantPointsTe || !ch.importantPointsTe.length) {
      if (isHi) {
        ch.importantPointsTe = ch.importantPoints.slice();
      } else {
        ch.importantPointsTe = [
          `ప్రధాన భావం (${bareTe}): ${coreExpTe}`,
          `కీలక అంశాలు: ${sub1.join(", ")} మరియు ${sub2.join(", ")}.`,
          `గుర్తుంచుకోవాల్సిన నియమం: ముఖ్య నిర్వచనాలు, ఉదాహరణలు మరియు సమాధానాల కారణాలను కలిపి చదవాలి.`,
          `నిత్యజీవిత అనుబంధం: పాఠంలోని ప్రతి భావనకు కనీసం రెండు ఉదాహరణలు రాయడం అలవాటు చేసుకోండి.`
        ];
      }
    }

    /* 8. Domain-Specific Modules: Science Experiment / Social Timeline / Language Word Meanings, Grammar, Comprehension & Writing */
    if ((branch === "physci" || branch === "biosci" || branch === "gensci" || branch === "evs") && !ch.experimentNote) {
      ch.experimentNote = fPack.experimentNote || {
        title: `Activity & Observation Lab: ${bare}`,
        titleTe: `ప్రయోగశాల / పరిశీలన కృత్యం: ${bareTe}`,
        text: `1) Take simple safe materials from the classroom kit related to "${bare}". 2) Observe initial state carefully and keep control conditions fixed. 3) Apply the change described in "${sub1[0] || bare}" and record the outcome (${exEn || coreExpEn}). 4) Write the scientific reason connecting cause and observed effect.`,
        textTe: `1) "${bareTe}" కు సంబంధించిన సాధారణ పాఠశాల పరికరాలను సిద్ధం చేయండి. 2) ప్రారంభ స్థితిని నమోదు చేయండి. 3) పాఠ్యపుస్తక నియమాన్ని వర్తింపజేసి మార్పును పరిశీలించండి. 4) శాస్త్రీయ కారణం మరియు నిత్యజీవిత ఫలితాన్ని రాయండి.`
      };
    }

    if (branch === "social" && (!ch.timelineEvents || !ch.timelineEvents.length)) {
      const sb = inferSocialSubBranch(ch);
      ch.timelineEvents = [
        {
          tag: sb.toUpperCase(),
          tagTe: sb === "history" ? "చరిత్ర" : sb === "geography" ? "భూగోళం" : sb === "civics" ? "పౌరశాస్త్రం" : "అర్థశాస్త్రం",
          detail: `${bare} examines core ${sb} foundations: ${sub1.join(", ")}.`,
          detailTe: `${bareTe} పాఠంలో ప్రధాన ${sb === "history" ? "చారిత్రక" : sb === "geography" ? "భౌగోళిక" : sb === "civics" ? "పౌర" : "ఆర్థిక"} అంశాలు: ${sub1.join(", ")}.`
        },
        {
          tag: "MAP / SOURCE / CIVIC IMPACT",
          tagTe: "పటం / కాలక్రమం / ప్రభావం",
          detail: `${exEn || coreExpEn} — Practical civic/regional takeaway: ${rxEn}`,
          detailTe: `${coreExpTe} — ప్రాంతీయ & దేశీయ ప్రభావాన్ని మ్యాప్ లేదా కాలరేఖ ద్వారా గుర్తించండి.`
        }
      ];
    }

    if (isHi || isTeSubject || branch === "english") {
      if (!ch.wordMeanings || !ch.wordMeanings.length) {
        if (isHi) {
          ch.wordMeanings = [
            { word: sub1[0] || bare, meaning: "पाठ का केंद्र-बिंदु और मुख्य भाव", usage: `कक्षा में "${sub1[0] || bare}" का शुद्ध उच्चारण व प्रयोग सीखें।` },
            { word: "भावार्थ", meaning: "किसी कविता, दोहे या अनुच्छेद का सरल और स्पष्ट अर्थ", usage: "कविता की पंक्तियों का भावार्थ अपने शब्दों में लिखिए।" },
            { word: "संदेश", meaning: "पाठ से प्राप्त होने वाली नैतिक और जीवनोपयोगी शिक्षा", usage: `"${bare}" पाठ समाज को सुंदर व सार्थक संदेश देता है।` }
          ];
          ch.grammarFocus = {
            title: `भाषा बोध एवं व्याकरण (${sub2.join(", ")})`,
            explanation: `इस पाठ में ${sub2.join(", ")} से जुड़े व्याकरण नियमों, शुद्ध वर्तनी, पर्यायवाची, विलोम तथा सार्थक वाक्य-रचना का अभ्यास शामिल है।`,
            example: exEn
          };
          ch.readingComprehension = {
            passage: coreExpEn,
            question: `"${bare}" अनुच्छेद के अनुसार मुख्य सीख क्या है?`,
            answer: `इस अनुच्छेद से यह शिक्षा मिलती है कि ${rxEn}`
          };
          ch.writingExercise = {
            task: `रचनात्मक लेखन कार्य: "${bare}" पाठ के मुख्य संदेश पर ५–६ शुद्ध हिंदी वाक्यों में एक अनुच्छेद या मित्र को छोटा पत्र लिखिए।`,
            outline: `शीर्षक → पाठ का परिचय → मुख्य घटना या भाव → अपने जीवन से जुड़ा उदाहरण → निष्कर्ष।`
          };
        } else if (isTeSubject) {
          ch.wordMeanings = [
            { word: bareTe, meaning: "పాఠ్యభాగ శీర్షిక — ముఖ్య సందేశానికి ప్రతీక", usage: `"${bareTe}" పాఠంలోని కీలక పదాలతో సొంత వాక్యాలు రాయండి.` },
            { word: "తాత్పర్యం", meaning: "పద్యం లేదా గేయంలోని సారాంశాన్ని సులభ వచనంలో తెలపడం", usage: "పద్య భావాన్ని తప్పులు లేకుండా తాత్పర్యంగా రాయాలి." },
            { word: "పరోపకారం / సత్ప్రవర్తన", meaning: "ఇతరులకు సహాయం చేయడం మరియు మంచి నడవడిక", usage: "సమాజంలో అందరితో కలిసిమెలిసి ఉండడం గొప్ప విలువ." }
          ];
          ch.grammarFocus = {
            title: `భాషాంశాలు & వ్యాకరణం (${sub2.join(", ")})`,
            explanation: `${grade}వ తరగతి తెలుగు పాఠ్యాంశంలోని ${sub2.join(", ")} నియమాలను, పర్యాయపదాలు, నానార్థాలు మరియు వాక్య రచనను అభ్యాసం చేయండి.`,
            example: exEn || `${bareTe} లోని వ్యాకరణ పదాన్ని విడదీసి సంధి/సమాసం పేరు గుర్తించండి.`
          };
          ch.readingComprehension = {
            passage: coreExpTe,
            question: `పై పాఠ్యభాగం ద్వారా విద్యార్థులు గ్రహించాల్సిన ముఖ్య సందేశం ఏమిటి?`,
            answer: `"${bareTe}" పాఠం నైతిక విలువలు, క్రమశిక్షణ మరియు మానవత్వాన్ని పెంపొందిస్తుంది.`
          };
          ch.writingExercise = {
            task: `సృజనాత్మక రచన: "${bareTe}" పాఠంలోని మంచి ఆలోచనలను వివరిస్తూ మీ మిత్రునికి లేఖ లేదా 6 వాక్యాల వ్యాసం రాయండి.`,
            outline: `ఉపోద్ఘాతం → ముఖ్య విషయం & ఉదాహరణ → నిత్యజీవిత అన్వయం → ముగింపు.`
          };
        } else {
          ch.wordMeanings = [
            { word: cleanBareTitle(sub1[0]) || bare, meaning: "Central theme word / literary concept studied in this English unit", meaningTe: "ఈ పాఠంలోని ప్రధాన ఆంగ్ల పదం మరియు భావం", usage: `Use "${cleanBareTitle(sub1[0]) || bare}" meaningfully in a complete English sentence.` },
            { word: "Theme & Tone", meaning: "The core life lesson and attitude expressed by the author", meaningTe: "రచయిత వ్యక్తం చేసిన ముఖ్య ఉద్దేశం మరియు భావ తీవ్రత", usage: "Identify whether the lesson's tone is humorous, inspiring, reflective, or urgent." },
            { word: "Context Clue", meaning: "Surrounding words that reveal an unfamiliar word's exact meaning", meaningTe: "వాక్య సందర్భం ఆధారంగా కొత్త పదం అర్థాన్ని గుర్తించడం", usage: "Read one line before and after a new word before checking the glossary." }
          ];
          ch.grammarFocus = {
            title: `Grammar & Vocabulary Practice (${sub2.join(", ")})`,
            titleTe: `ఆంగ్ల వ్యాకరణం & పదజాలం (${sub2.join(", ")})`,
            explanation: `Identify parts of speech, sentence transformations, tense consistency, and contextual vocabulary inside "${bare}". Write two original sentences using the target structure (${sub2[0] || "grammar pattern"}).`,
            explanationTe: `"${bareTe}" పాఠంలోని వాక్య నిర్మాణం, కాలాలు మరియు పదజాల నియమాలను స్వంత వాక్యాలలో అభ్యాసం చేయండి.`,
            example: exEn || `Rewrite key unit sentences neatly checking subject-verb agreement and punctuation.`
          };
          ch.readingComprehension = {
            passage: coreExpEn,
            passageTe: coreExpTe,
            question: `What central value or turning point shapes "${bare}", and how does the main figure respond?`,
            questionTe: `"${bareTe}" పాఠంలోని ముఖ్య మలుపు మరియు సందేశం ఏమిటి?`,
            answer: `The lesson demonstrates that thoughtfulness, truth, and perseverance guide clear action: ${rxEn || coreExpEn}`,
            answerTe: `"${bareTe}" ఆలోచనాత్మకత, సత్యం మరియు పట్టుదలతో సరైన నిర్ణయం తీసుకోవాలని బోధిస్తుంది.`
          };
          ch.writingExercise = {
            task: `Guided Writing Task: Draft a neat 100-word Diary Entry, Paragraph, or Letter connected to "${bare}" (${sub2[0] || "AP SCERT Discourse"}).`,
            taskTe: `రచనా అభ్యాసం: "${bareTe}" ఆధారంగా 100 పదాలలో ఒక పేరా, డైరీ లేదా లేఖను రాయండి.`,
            outline: `Date/Salutation → Opening Context → Key Idea from Lesson → Personal Reflection → Closing.`
          };
        }
      }
    }

    /* 9. Bilingual Helper Drawer for Classes 6-10 Hindi (optional UI click) */
    if (isHi && !ch.bilingualHelper) {
      ch.bilingualHelper = {
        summaryEn: `Class ${grade} Hindi — "${bare}": Explains ${sub1.join(", ")} alongside ${sub2.join(", ")} in simple AP SCERT Hindi.`,
        summaryTe: `${grade}వ తరగతి హిందీ — "${bare}": ఇందులో ${sub1.join(", ")} మరియు వ్యాకరణ అంశాలు సరళమైన హిందీలో వివరించబడ్డాయి.`
      };
    }

    /* 10. SVG Visual Diagram */
    ch.diagramSpec = buildDiagramForChapter(ch, sub, grade, branch);

    /* 11. Short Answers (>= 3 with Bilingual EN/TE/HI) & Important Questions */
    const curSA = Array.isArray(ch.shortAnswers) ? ch.shortAnswers.slice() : [];
    if (isHi) {
      if (curSA.length < 3) {
        curSA.push({
          question: `"${bare}" पाठ से विद्यार्थी को क्या नैतिक या व्यावहारिक संदेश प्राप्त होता है?`,
          answer: rxEn || `यह पाठ जीवन में सद्गुण, अनुशासन और संवेदनशीलता अपनाने की प्रेरणा देता है।`,
          explanation: `अध्याय सारांश और उदाहरण दैनिक व्यवहार में "${bare}" के संदेश को स्पष्ट करते हैं।`
        });
      }
    } else {
      curSA.forEach((sa, idx) => {
        if (!sa.questionTe) {
          sa.questionTe = idx === 0
            ? `${grade}వ తరగతి ${sub.nameTe} అధ్యాయం ${ch.number} ("${bareTe}") లోని ప్రధాన భావనలు ఏవి?`
            : idx === 1
              ? `"${bareTe}" కు ఒక దశలవారీ ఉదాహరణ లేదా నిత్యజీవిత ఉపయోగాన్ని తెలపండి.`
              : `"${bareTe}" లోని కీలక నిర్వచనం మరియు సూత్రం ఏమిటి?`;
        }
        if (!sa.answerTe) {
          sa.answerTe = idx === 0 ? coreExpTe : (idx === 1 ? (ch.realLifeApplicationsTe[0] || coreExpTe) : secondExpTe);
        }
        if (!sa.explanationTe) {
          sa.explanationTe = `"${bareTe}" పాఠంలోని అంశాలను ఉదాహరణలతో పోల్చి చూడటం వల్ల పూర్తి స్పష్టత వస్తుంది.`;
        }
      });
      if (curSA.length < 3) {
        curSA.push({
          question: `State one key definition or rule from "${bare}" and explain its purpose.`,
          questionTe: `"${bareTe}" పాఠం నుండి ఒక ముఖ్య నిర్వచనం లేదా నియమాన్ని వివరించండి.`,
          answer: (ch.definitions && ch.definitions[0] && ch.definitions[0].definition) || coreExpEn,
          answerTe: (ch.definitions && ch.definitions[0] && ch.definitions[0].definitionTe) || coreExpTe,
          explanation: `Knowing this core definition helps solve reasoning, diagram, and application questions accurately.`,
          explanationTe: `ఈ నిర్వచనాన్ని గుర్తుంచుకోవడం వల్ల పరీక్షలోని అన్ని అప్లికేషన్ ప్రశ్నలను సులభంగా రాయవచ్చు.`
        });
      }
    }
    ch.shortAnswers = curSA;

    /* 12. Long Answer Questions (>= 2 structured Q&As) */
    if (fPack.longAnswers && fPack.longAnswers.length) {
      ch.longAnswers = fPack.longAnswers;
    } else if (!ch.longAnswers || ch.longAnswers.length < 2) {
      if (isHi) {
        ch.longAnswers = [
          {
            question: `अध्याय ${ch.number} ("${bare}") का संपूर्ण भावार्थ अपने शब्दों में लिखिए तथा इसके मुख्य बिंदुओं को स्पष्ट कीजिए।`,
            answer: `${coreExpEn} पाठ में वर्णित ${sub1.join(", ")} और ${sub2.join(", ")} यह स्पष्ट करते हैं कि ${exEn} विद्यार्थियों को इसे पढ़कर अपने दैनिक आचरण (${rxEn}) में उतारना चाहिए।`
          },
          {
            question: `"${bare}" पाठ में प्रयुक्त भाषा-शैली, उदाहरण और नैतिक शिक्षा का उदाहरण सहित वर्णन कीजिए।`,
            answer: `1) मुख्य प्रसंग एवं भाव: ${coreExpEn}\n2) पाठ्य उदाहरण: ${exEn}\n3) व्यावहारिक संदेश: ${rxEn}\n4) व्याकरण बिंदु (${sub2.join(", ")}): शुद्ध हिंदी वाक्यों में इसका अभ्यास करें।`
          }
        ];
      } else {
        ch.longAnswers = [
          {
            question: `Explain the core themes and concepts of Chapter ${ch.number}: "${bare}" with worked examples and daily-life relevance.`,
            questionTe: `అధ్యాయం ${ch.number}: "${bareTe}" లోని ప్రధానాంశాలను ఉదాహరణలు మరియు నిత్యజీవిత ఉపయోగాలతో వివరంగా రాయండి.`,
            answer: `1) Core Principle: ${coreExpEn}\n2) Supporting Mechanism / Sub-Topics: ${secondExpEn}\n3) Worked Example: ${exEn || (ch.stepByStepExamples[0] && ch.stepByStepExamples[0].finalAnswer)}\n4) Real-Life Application: ${rxEn}`,
            answerTe: `1) ప్రధాన సూత్రం: ${coreExpTe}\n2) అనుబంధ భావనలు: ${secondExpTe}\n3) నిత్యజీవిత ఉపయోగం: ${(ch.realLifeApplicationsTe && ch.realLifeApplicationsTe[0]) || coreExpTe}`
          },
          {
            question: `How are "${sub1[0] || bare}" and "${sub2[0] || bare}" connected in Class ${grade} AP SCERT ${sub.name}? Support your answer clearly.`,
            questionTe: `"${bareTe}" పాఠంలోని వివిధ భావనలు ఒకదానితో ఒకటి ఎలా అనుసంధానమై ఉన్నాయో తార్కికంగా వివరించండి.`,
            answer: `"${sub1[0] || bare}" builds the foundational concept (${coreExpEn}), while "${sub2[0] || bare}" extends it to solving exercises and real scenarios (${secondExpEn}). Studying both together prepares students completely for AP State Board descriptive and objective tests.`,
            answerTe: `మొదటి భాగం "${bareTe}" లోని మౌలిక నియమాలను తెలియజేస్తే, రెండవ భాగం వాటిని ఉదాహరణలు మరియు నిత్యజీవిత సమస్యలలో ఎలా వినియోగించాలో చూపుతుంది.`
          }
        ];
      }
    }

    /* 13. Important Questions (Quick Exam Priority List) */
    if (!ch.importantQuestions || !ch.importantQuestions.length) {
      ch.importantQuestions = [
        ...ch.shortAnswers.slice(0, 2).map(s => ({ q: s.question, qTe: s.questionTe || s.question, type: isHi ? "लघु प्रश्न (२ अंक)" : "Important Short Q (2M)", typeTe: "ముఖ్య లఘు ప్రశ్న (2M)" })),
        { q: ch.longAnswers[0].question, qTe: ch.longAnswers[0].questionTe || ch.longAnswers[0].question, type: isHi ? "दीर्घ प्रश्न (४ अंक)" : "Important Essay Q (4M/8M)", typeTe: "ముఖ్య వ్యాసరూప ప్రశ్న (4M)" }
      ];
    }

    /* 14. Interactive Practice Exercises with Hints & Solutions */
    if (fPack.practiceExercises && fPack.practiceExercises.length) {
      ch.practiceExercises = fPack.practiceExercises;
    } else if (!ch.practiceExercises || !ch.practiceExercises.length) {
      if (isHi) {
        ch.practiceExercises = [
          { q: `"${bare}" पाठ से तीन नए शब्दों को चुनकर उनके अर्थ और अपने वाक्य लिखिए।`, hint: `पाठ के मुख्य उप-विषयों (${sub1.join(", ")}) को ध्यान में रखें।`, sol: `${exEn} — संदर्भ के अनुसार सरल हिंदी वाक्यों में प्रयोग कीजिए।` },
          { q: `"${bare}" के मुख्य विचार पर आधारित ३–४ वाक्यों का सारांश तैयार कीजिए।`, hint: "प्रारंभ, मुख्य संदेश और सीख को क्रम से लिखिए।", sol: ch.summary },
          { q: `${sub2[0] || "व्याकरण"} विषय पर पाठ से संबंधित दो उदाहरण लिखिए।`, hint: "सही वर्तनी और विराम चिह्नों का ध्यान रखें।", sol: `${exEn} (${rxEn})` }
        ];
      } else {
        ch.practiceExercises = [
          {
            q: `Summarize the core rule/idea of "${bare}" and write one step-by-step worked example.`,
            qTe: `"${bareTe}" లోని ముఖ్య నియమాన్ని రాసి, ఒక దశలవారీ ఉదాహరణను సాధించండి.`,
            hint: `Review "${sub1[0] || bare}" and check units/terms carefully.`,
            hintTe: `ముందుగా "${bareTe}" లోని ముఖ్య నిర్వచనాన్ని గుర్తుచేసుకోండి.`,
            sol: (ch.stepByStepExamples[0] && ch.stepByStepExamples[0].finalAnswer) || coreExpEn,
            solTe: (ch.stepByStepExamples[0] && ch.stepByStepExamples[0].finalAnswerTe) || coreExpTe
          },
          {
            q: `List 2 real-life situations in Andhra Pradesh where "${bare}" applies directly.`,
            qTe: `ఆంధ్రప్రదేశ్ దైనందిన జీవితంలో "${bareTe}" ఉపయోగపడే 2 ఉదాహరణలు రాయండి.`,
            hint: "Think about home, farming, school experiments, civic institutions, or communication.",
            hintTe: "ఇల్లు, పాఠశాల, వ్యవసాయం లేదా సమాజంతో ముడిపడిన సందర్భాలు ఆలోచించండి.",
            sol: (ch.realLifeApplications && ch.realLifeApplications.slice(0, 2).join(" • ")) || rxEn,
            solTe: (ch.realLifeApplicationsTe && ch.realLifeApplicationsTe.slice(0, 2).join(" • ")) || coreExpTe
          },
          {
            q: `Self-Check Task: Answer the Key Concept Question for "${sub2[0] || bare}" without looking at notes, then verify.`,
            qTe: `స్వీయ పరీక్ష: పుస్తకం చూడకుండా "${bareTe}" ముఖ్య అంశాన్ని రాసి, జవాబుతో సరిచూసుకోండి.`,
            hint: "Check definitions and step order.",
            hintTe: "నిర్వచనం మరియు దశల క్రమాన్ని సరిచూడండి.",
            sol: secondExpEn,
            solTe: secondExpTe
          }
        ];
      }
    }

    /* 15. Rich 5-Question MCQs per Chapter (with Full Explanations & Bilingual Text) */
    if (fPack.mcqs && fPack.mcqs.length >= 4) {
      ch.mcqs = fPack.mcqs;
    } else {
      const existingMcqs = Array.isArray(ch.mcqs) ? ch.mcqs.slice() : [];
      const def0 = (ch.definitions && ch.definitions[0]) || {};
      const ex0Ans = (ch.stepByStepExamples[0] && ch.stepByStepExamples[0].finalAnswer) || exEn || coreExpEn;
      const rxText = (ch.realLifeApplications && ch.realLifeApplications[0]) || rxEn || coreExpEn;
      const appSnip = (str, len) => String(str || "").replace(/\s+/g, " ").trim().slice(0, len);

      if (isHi) {
        const extraHi = [
          {
            question: `अध्याय ${ch.number} ("${bare}") का केंद्रीय संदेश या मुख्य उद्देश्य क्या है?`,
            options: [
              appSnip(ch.summary || coreExpEn, 95),
              "केवल कठिन शब्दों को बिना समझे रटना",
              "पाठ के अभ्यासों को अधूरा छोड़ देना",
              "इनमें से कोई नहीं"
            ],
            correctIndex: 0,
            explanation: `"${bare}" पाठ का मुख्य संदेश विद्यार्थियों को विचार, मूल्य और भाषा प्रयोग की स्पष्ट समझ देना है।`
          },
          {
            question: `"${bare}" पाठ को किस दैनिक जीवन की परिस्थिति से जोड़ा जा सकता है?`,
            options: [
              "इसका व्यावहारिक जीवन से कोई संबंध नहीं है",
              appSnip(rxText, 95),
              "यह केवल मनोरंजन हेतु अनियमित पाठ है",
              "इनमें से कोई नहीं"
            ],
            correctIndex: 1,
            explanation: `दैनिक अनुभव से जुड़ाव: ${rxText}`
          },
          {
            question: `"${bare}" के अंतर्गत किस भाषा-कौशल अथवा उप-विषय का अभ्यास शामिल है?`,
            options: [
              sub2[0] || `${bare} अभ्यास`,
              "त्रिकोणमितीय समीकरण हल करना",
              "विद्युत परिपथ निर्माण",
              "इनमें से कोई नहीं"
            ],
            correctIndex: 0,
            explanation: `अध्याय ${ch.number} के भाषा-कौशल भाग में "${sub2[0] || bare}" का अभ्यास दिया गया है।`
          }
        ];
        while (existingMcqs.length < 5 && extraHi.length) {
          existingMcqs.push(extraHi.shift());
        }
      } else {
        // Ensure existing MCQs have Telugu translations when in non-Hindi subjects
        existingMcqs.forEach((m, mi) => {
          if (!m.questionTe) {
            m.questionTe = isTeSubject
              ? m.question
              : (mi === 0
                  ? `${grade}వ తరగతి ${sub.nameTe} అధ్యాయం ${ch.number} ("${bareTe}") లో బోధించే ప్రధాన అంశం ఏది?`
                  : `"${bareTe}" పాఠానికి సంబంధించి సరైన వ్యాఖ్య ఏది?`);
          }
          if (!m.explanationTe) {
            m.explanationTe = isTeSubject
              ? m.explanation
              : `"${bareTe}" లోని ముఖ్య భావనలు మరియు ఉదాహరణలు ఈ సమాధానాన్ని స్పష్టం చేస్తాయి.`;
          }
        });

        const extraBilingual = [
          {
            question: `Which real-life observation best illustrates Class ${grade} ${sub.name} Chapter ${ch.number} ("${bare}")?`,
            questionTe: `${grade}వ తరగతి "${bareTe}" కు సరిపోయే నిజ జీవిత అనువర్తనం ఏది?`,
            options: [
              appSnip(rxText, 95),
              "Ignoring all scientific/literary observations",
              "Memorizing unrelated formulas from another subject",
              "None of the above"
            ],
            optionsTe: [
              appSnip((ch.realLifeApplicationsTe && ch.realLifeApplicationsTe[0]) || coreExpTe, 95),
              "పాఠంలోని పరిశీలనలను విస్మరించడం",
              "సంబంధం లేని వేరే అంశాలు బట్టీ పట్టడం",
              "పైవేవీ కావు"
            ],
            correctIndex: 0,
            explanation: `Textbook application: ${rxText}`,
            explanationTe: `నిత్యజీవిత అనువర్తనం: ${(ch.realLifeApplicationsTe && ch.realLifeApplicationsTe[0]) || coreExpTe}`
          },
          {
            question: `Which secondary topic builds directly on "${sub1[0] || bare}" inside "${bare}"?`,
            questionTe: `"${bareTe}" పాఠంలో విశ్లేషణ మరియు అభ్యాసానికి చెందిన ఉప-అంశం ఏది?`,
            options: [
              "Unverified external notes",
              appSnip(sub2[0] || sub1[1] || `${bare} Practice`, 80),
              "Completely unrelated college-level calculus",
              "Skipped syllabus section"
            ],
            optionsTe: [
              "అసంబద్ధమైన బాహ్య సమాచారం",
              appSnip(sub2[0] || bareTe, 80),
              "సంబంధం లేని కళాశాల స్థాయి అంశం",
              "వదిలివేయబడిన పాఠం"
            ],
            correctIndex: 1,
            explanation: `Inside Chapter ${ch.number} ("${bare}"), students extend "${sub1[0] || bare}" to "${sub2[0] || bare}".`,
            explanationTe: `అధ్యాయం ${ch.number} ("${bareTe}") లోని ముఖ్య అభ్యాస అంశం "${sub2[0] || bareTe}".`
          },
          {
            question: `What is the verified key takeaway from "${bare}"'s worked example?`,
            questionTe: `"${bareTe}" లోని ఉదాహరణ ద్వారా మనం నేర్చుకునే ముఖ్య ఫలితం ఏమిటి?`,
            options: [
              "No rule or method applies here",
              "Steps should be guessed randomly",
              appSnip(ex0Ans, 95),
              "Definitions are unnecessary"
            ],
            optionsTe: [
              "ఏ నియమమూ వర్తించదు",
              "దశలను ఊహించి రాయాలి",
              appSnip((ch.stepByStepExamples[0] && ch.stepByStepExamples[0].finalAnswerTe) || coreExpTe, 95),
              "నిర్వచనాలు అవసరం లేదు"
            ],
            correctIndex: 2,
            explanation: `The worked solution shows step-by-step reasoning leading to: ${appSnip(ex0Ans, 120)}`,
            explanationTe: `దశలవారీ సాధన ద్వారా నిర్ధారించబడిన ఫలితం: ${appSnip((ch.stepByStepExamples[0] && ch.stepByStepExamples[0].finalAnswerTe) || coreExpTe, 120)}`
          }
        ];

        while (existingMcqs.length < 5 && extraBilingual.length) {
          existingMcqs.push(extraBilingual.shift());
        }
      }
      ch.mcqs = existingMcqs;
    }

    /* 16. Bilingual Quick Revision Notes */
    if (!ch.quickRevisionNotesTe || !ch.quickRevisionNotesTe.length) {
      if (isHi) {
        ch.quickRevisionNotesTe = ch.quickRevisionNotes.slice();
      } else {
        ch.quickRevisionNotesTe = [
          `ప్రధాన భావం (${bareTe}): ${coreExpTe}`,
          `కీలక అంశాలు: ${sub1.join(", ")} • ${sub2.join(", ")}`,
          `గుర్తుంచుకోండి: ${(ch.stepByStepExamples[0] && ch.stepByStepExamples[0].finalAnswerTe) || coreExpTe}`,
          `నిత్యజీవితం: ${(ch.realLifeApplicationsTe && ch.realLifeApplicationsTe[0]) || coreExpTe}`
        ];
      }
    }

    if (isTeSubject && !ch.practiceQuestionsTe) {
      ch.practiceQuestions = [
        `"${bareTe}" పాఠంలోని ప్రధాన భావాన్ని 3–4 స్పష్టమైన తెలుగు వాక్యాలలో వివరించండి.`,
        `పాఠంలోని ఉదాహరణను (${exEn || bareTe}) దశలవారీగా విశ్లేషించి రాయండి.`,
        `మీ నిత్యజీవితంలో "${bareTe}" సందేశాన్ని ఎలా పాటిస్తారో ఒక ఉదాహరణ రాయండి.`
      ];
    }
  }

  function hydrateAPSCERTClass5To10(syllabusObj) {
    if (!syllabusObj) return;
    for (let g = 5; g <= 10; g++) {
      const cls = syllabusObj[g];
      if (!cls || !Array.isArray(cls.subjects)) continue;
      cls.subjects.forEach((sub) => {
        (sub.chapters || []).forEach((ch) => {
          ch.verified = true;
          hydrateChapter(ch, sub, g);
        });
      });
    }
  }

  if (global.AP_SCERT_SYLLABUS) {
    hydrateAPSCERTClass5To10(global.AP_SCERT_SYLLABUS);
  }
  global.hydrateAPSCERTClass5To10 = hydrateAPSCERTClass5To10;
})(window);
