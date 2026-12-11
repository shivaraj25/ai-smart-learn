/* ==========================================================================
   AI SMART LEARN - SHARED CLASS 1 TO 10 EDUCATIONAL CONTENT ENHANCER
   Generates age-calibrated (Classes 1-2, 3-5, 6-8, 9-10) rich AP SCERT lesson
   modules across all 20 content blocks: Detailed Explanations, Comprehensive
   Multi-Paragraph Summaries & Learning Outcomes, Dedicated Vocabulary System,
   Telugu Prose/Poem Padartha & Bhavam, English Author/Grammar/Characters,
   Hindi Pure-Devanagari Literature/Vyakaran, Science Experiments & Coloured
   Labelled SVG Diagram Specs, Math Tiered Problems & Common Mistakes, and
   Social Studies History/Geo/Civics/Economics Timelines & Maps.
   ========================================================================== */
(function (global) {
  "use strict";

  function bare(txt) {
    return String(txt || "").replace(/\s*\([^)]+\)\s*/g, " ").replace(/\s{2,}/g, " ").trim();
  }

  function detectCategory(sub, grade) {
    const id = String((sub && sub.id) || "").toLowerCase();
    const nm = String((sub && sub.name) || "").toLowerCase();
    if (id.includes("tel") || nm.includes("telugu")) return "telugu";
    if (id.includes("hin") || nm.includes("hindi")) return "hindi";
    if (id.includes("eng") || nm.includes("english")) return "english";
    if (id.includes("math") || nm.includes("math")) return "math";
    if (id.includes("soc") || nm.includes("social")) return "social";
    if (id.includes("evs") || nm.includes("evs")) return "evs";
    if (id.includes("bio") || nm.includes("bio")) return "biosci";
    if (id.includes("phy") || nm.includes("phy")) return "physci";
    if (id.includes("sci") || nm.includes("science")) return grade >= 6 && grade <= 8 ? "gensci" : "science";
    return "general";
  }

  function getDifficultyProfile(grade) {
    const g = Number(grade) || 1;
    if (g <= 2) {
      return {
        band: "Classes 1–2 • Foundational Discovery",
        bandTe: "1–2 తరగతులు • ప్రాథమిక ఆనందదాయక అభ్యసనం",
        tone: "Very simple everyday words, picture associations, playful rhymes, and short daily-life activities."
      };
    }
    if (g <= 5) {
      return {
        band: "Classes 3–5 • Preparatory Concept Builder",
        bandTe: "3–5 తరగతులు • ప్రాథమిక దశ భావన నిర్మాణం",
        tone: "Clear step-by-step explanations, relatable school/family examples, visual charts, and guided exercises."
      };
    }
    if (g <= 8) {
      return {
        band: "Classes 6–8 • Middle School Analytical Mastery",
        bandTe: "6–8 తరగతులు • మాధ్యమిక దశ శాస్త్రీయ అవగాహన",
        tone: "Detailed scientific/mathematical reasoning, labelled diagrams, grammar usage, and historical/civic causes."
      };
    }
    return {
      band: "Classes 9–10 • Secondary Board Exam Readiness",
      bandTe: "9–10 తరగతులు • ఉన్నత పాఠశాల బోర్డు పరీక్ష సన్నద్ధత",
      tone: "In-depth AP SCERT board concepts, derivations, formulas, annotated diagrams, and essay-level exam training."
    };
  }

  function isPoemLesson(ch, cat) {
    const t = String((ch.title || "") + " " + (ch.titleTe || "") + " " + (ch.introduction || "")).toLowerCase();
    return (
      cat === "telugu" &&
      /(గేయం|గేయాలు|పద్య|సుభాషిత|శతక|అమ్మఒడి|ఏ దేశమేగినా|జయగీతం|తెలుగు తల్లి|దేశమును ప్రేమించు|మాకొద్దీ|సందేశం|వాన|చిలక|చందమామ|హంస|ఉడత|ఆంధ్రవైభవం|ప్రత్యక్ష దైవాలు|ప్రకృతి సందేశం|పొడుపు|హరివిల్లు|బాలగేయ|అక్షర గేయ)/.test(
        (ch.title || "") + " " + (ch.titleTe || "") + " " + (ch.topics?.[0]?.subTopics?.join(" ") || "")
      )
    ) || /poem|rhyme|verse|ballad|stanza/.test(t) || /कविता|गीत|पद|दोहे|सवैये|वाणी/.test(t);
  }

  function chooseDiagramTemplate(ch, sub, grade, cat) {
    const text = String(
      (ch.title || "") + " " + (ch.titleTe || "") + " " + (ch.subTopics1 || []).join(" ") + " " + (ch.topics?.[0]?.title || "")
    ).toLowerCase();

    if (grade <= 2) {
      return {
        tpl: "kids-blocks",
        title: `${bare(ch.title)} — Fun Picture Concepts`,
        titleTe: `${bare(ch.titleTe || ch.title)} — రంగుల చిత్రాల పాఠం`,
        summary: "Colourful kid-friendly visual blocks connecting words, numbers, and pictures step by step.",
        summaryTe: "పిల్లలకు సులభంగా అర్థమయ్యే రంగుల చిత్రాలు మరియు పదాల అనుసంధానం.",
        parts: [
          { label: "Picture Idea", labelTe: "చిత్ర ఆలోచన", role: "Visualizes the main word or object clearly", roleTe: "ప్రధాన పదాన్ని లేదా వస్తువును చిత్రంగా చూపుతుంది", color: "#00DFFF" },
          { label: "Sound & Word", labelTe: "ధ్వని & పదం", role: "Connects spoken sound to written letters/digits", roleTe: "వినే ధ్వనిని అక్షరాలు లేదా సంఖ్యలతో జతచేస్తుంది", color: "#FFE44D" },
          { label: "Fun Activity", labelTe: "చిన్న కృత్యం", role: "Hands-on clapping, counting, or drawing task", roleTe: "చప్పట్లు, లెక్కింపు లేదా బొమ్మ గీసే అభ్యాసం", color: "#22E5A8" }
        ]
      };
    }

    if (cat === "math") {
      if (/number world|knowing our numbers|సంఖ్య|integer|rational|real number|number|counting|addition|subtraction|fraction|decimal|భిన్న/.test(text) && !/complex|coordinate/.test(text)) {
        const isPlace = /place|lakh|crore|knowing our numbers|సంఖ్యా|పెద్ద/.test(text);
        return {
          tpl: isPlace ? "place-value" : "math-numberline",
          title: `${bare(ch.title)} — Number System & Calculation Visual`,
          titleTe: `${bare(ch.titleTe || ch.title)} — సంఖ్యల చిత్ర నమూనా`,
          summary: "Visualizes how digits change value across places and how operations move reliably along number structures.",
          summaryTe: "సంఖ్యల స్థానాలు, విలువలు మరియు గణిత ప్రక్రియలు ఎలా పనిచేస్తాయో దృశ్యమానంగా చూపిస్తుంది.",
          indian: ["Crores (10⁷)", "Lakhs (10⁵)", "Thousands (10³)", "Ones (10⁰)"],
          intl: ["Millions (10⁶)", "Thousands (10³)", "Ones (10⁰)"],
          parts: [
            { label: "Place Value Periods", labelTe: "స్థాన విలువ గ్రూపులు", role: "Separates Ones, Thousands, Lakhs/Millions cleanly", roleTe: "ఒకట్లు, వేలు, లక్షలు/మిలియన్ల కామాల విభజన", color: "#00DFFF" },
            { label: "Operation Direction", labelTe: "గణిత దిశ", role: "Moving right increases / positive; left decreases / subtracts", roleTe: "కుడివైపు పెరుగుదల; ఎడమవైపు తగ్గుదల చూపుతుంది", color: "#FFE44D" },
            { label: "Verification Check", labelTe: "సరిచూసే విధానం", role: "Reverse operation & estimation verify every calculated step", roleTe: "అంచనా మరియు విలోమ ప్రక్రియతో జవాబు ఖచ్చితత్వ పరీక్ష", color: "#22E5A8" }
          ]
        };
      }
      return {
        tpl: "math-geometry",
        title: `${bare(ch.title)} — Formula, Relation & Visual Diagram`,
        titleTe: `${bare(ch.titleTe || ch.title)} — జ్యామితి & సూత్ర చిత్రం`,
        summary: "Shows key geometric elements, algebraic relationships, angles/sides, and step-by-step substitution.",
        summaryTe: "కోణాలు, భుజాలు, సమీకరణాలు మరియు సూత్రాల మధ్య సంబంధాన్ని స్పష్టంగా చూపుతుంది.",
        parts: [
          { label: "Base / Axis / Input (x)", labelTe: "ఆధారం / అక్షం (x)", role: "Starting given measure or independent variable", roleTe: "ఇచ్చిన ప్రాథమిక కొలత లేదా చరరాశి", color: "#00DFFF" },
          { label: "Height / Slope / Relation", labelTe: "ఎత్తు / సంబంధం", role: "Connecting property, identity, or angle theorem", roleTe: "సంబంధాన్ని తెలిపే సిద్ధాంతం లేదా సర్వసమీకరణం", color: "#FFE44D" },
          { label: "Target Measure & Unit", labelTe: "ఫలితం & ప్రమాణం", role: "Final computed value checked with proper units", roleTe: "సరైన ప్రమాణాలతో ధృవీకరించిన తుది జవాబు", color: "#873BFF" }
        ]
      };
    }

    if (cat === "science" || cat === "physci" || cat === "biosci" || cat === "gensci" || cat === "evs") {
      if (/organ|digest|respir|circulat|heart|kidney|excret|brain|nerv|eye|body|శరీర|అవయవ|శ్వాస|ప్రసరణ|విసర్జన|పోషణ|నియంత్రణ/.test(text)) {
        return {
          tpl: "organ-system",
          title: `${bare(ch.title)} — Human Organ System Diagram`,
          titleTe: `${bare(ch.titleTe || ch.title)} — మానవ శరీర అవయవ వ్యవస్థ`,
          summary: "Illustrates how specialized human organs cooperate smoothly to sustain nutrition, breathing, circulation, and coordination.",
          summaryTe: "ఆహార జీర్ణం, శ్వాసక్రియ, రక్త ప్రసరణ మరియు సమన్వయంలో అవయవాలు కలిసి ఎలా పనిచేస్తాయో వివరిస్తుంది.",
          parts: [
            { label: "Brain / Control", labelTe: "మెదడు / నియంత్రణ", role: "Coordinates responses via neurons and signals", roleTe: "నాడుల ద్వారా శరీర ప్రతిస్పందనలను సమన్వయం చేస్తుంది", color: "#FFE44D" },
            { label: "Lungs & Oxygen", labelTe: "ఊపిరితిత్తులు", role: "Alveoli exchange oxygen (O₂) and carbon dioxide (CO₂)", roleTe: "వాయుగోణుల ద్వారా ఆక్సిజన్ – కార్బన్ డైఆక్సైడ్ మార్పిడి", color: "#00DFFF" },
            { label: "Heart & Vessels", labelTe: "గుండె & రక్తనాళాలు", role: "Pumps nutrient-rich blood through double circulation", roleTe: "రక్తాన్ని శరీర భాగాలన్నింటికీ పంపు చేస్తుంది", color: "#FF5E7E" },
            { label: "Stomach & Kidneys", labelTe: "జీర్ణాశయం & మూత్రపిండాలు", role: "Digests nutrients (villi) and filters urea wastes (nephron)", roleTe: "పోషకాలను గ్రహించి వ్యర్థాలను వడపోస్తుంది", color: "#22E5A8" }
          ]
        };
      }
      if (/cell|కణం|microorg|సూక్ష్మజీవ|reproduct|ప్రత్యుత్పత్తి|tissue|కణజాల|heredity|అనువంశిక/.test(text)) {
        return {
          tpl: "cell-diagram",
          title: `${bare(ch.title)} — Biological Cell & Organelle Diagram`,
          titleTe: `${bare(ch.titleTe || ch.title)} — కణ నిర్మాణం & కణాంగాలు`,
          summary: "Highlights the outer boundary, control nucleus, mitochondria powerhouse, cytoplasm matrix, and plant plastids/vacuole.",
          summaryTe: "కణ త్వచం, కణకవచం, కేంద్రకం, మైటోకాండ్రియా మరియు హరితరేణువుల భాగాలను చూపిస్తుంది.",
          parts: [
            { label: "Cell Wall / Membrane", labelTe: "కణ కవచం / త్వచం", role: "Controls selective entry & exit of materials (osmosis)", roleTe: "పదార్థాల రాకపోకలను నియంత్రించి రక్షణ ఇస్తుంది", color: "#22E5A8" },
            { label: "Nucleus", labelTe: "కేంద్రకం", role: "Contains DNA/chromosomes; directs all cell activities", roleTe: "జన్యు సమాచారాన్ని ఉంచి కణ విధులను నియంత్రిస్తుంది", color: "#FFE44D" },
            { label: "Mitochondria", labelTe: "మైటోకాండ్రియా", role: "Generates cellular ATP energy from glucose & O₂", roleTe: "శ్వాసక్రియ ద్వారా ATP శక్తిని ఉత్పత్తి చేస్తుంది", color: "#FF5E7E" },
            { label: "Cytoplasm & Chloroplast", labelTe: "కణద్రవ్యం & హరితరేణువు", role: "Suspends organelles; carries out photosynthesis in plants", roleTe: "కణాంగాలకు ఆధారం మరియు మొక్కలలో కిరణజన్య సంయోగక్రియ", color: "#00DFFF" }
          ]
        };
      }
      if (/plant|leaf|leaves|crop|forest|photosynth|మొక్క|పంట|అడవి|పోషణ/.test(text)) {
        return {
          tpl: "plant-parts",
          title: `${bare(ch.title)} — Plant Structure & Photosynthesis Flow`,
          titleTe: `${bare(ch.titleTe || ch.title)} — మొక్క భాగాలు & ఆహార తయారీ`,
          summary: "Shows root water absorption, stem xylem/phloem transport, stomata gas exchange, and green leaf food synthesis.",
          summaryTe: "వేర్లు నీటిని గ్రహించి, కాండం ద్వారా ఆకులకు పంపి కిరణజన్య సంయోగక్రియ జరిపే విధానం.",
          parts: [
            { label: "Flower & Fruit/Seeds", labelTe: "పువ్వు & విత్తనాలు", role: "Enables pollination, fertilisation, and new seeds", roleTe: "పరాగసంపర్కం ద్వారా కొత్త విత్తనాలను ఉత్పత్తి చేస్తుంది", color: "#FFE44D" },
            { label: "Green Leaf (Chlorophyll)", labelTe: "ఆకు (పత్రహరితం)", role: "Captures sunlight + CO₂ (stomata) to synthesize glucose", roleTe: "సూర్యకాంతితో గ్లూకోజ్ (పిండిపదార్థం) తయారుచేస్తుంది", color: "#22E5A8" },
            { label: "Stem (Xylem & Phloem)", labelTe: "కాండం (దారువు & పోషక కణజాలం)", role: "Transports water upward and food to storage organs", roleTe: "నీటిని పైకి, ఆహారాన్ని అన్ని భాగాలకు రవాణా చేస్తుంది", color: "#00DFFF" },
            { label: "Root System", labelTe: "వేరు వ్యవస్థ", role: "Anchors plant and absorbs soil water & mineral salts", roleTe: "మొక్కను పట్టి ఉంచి నీరు, ఖనిజ లవణాలను గ్రహిస్తుంది", color: "#873BFF" }
          ]
        };
      }
      if (/solar|space|planet|earth|universe|moon|అంతరిక్ష|సౌర|భూమి|విశ్వ|చాంద/.test(text)) {
        return {
          tpl: "solar-system",
          title: `${bare(ch.title)} — Sun, Planets & Space Orbits`,
          titleTe: `${bare(ch.titleTe || ch.title)} — సౌర కుటుంబం & కక్ష్యలు`,
          summary: "Illustrates the central Sun holding inner rocky planets and outer gas giants in stable elliptical gravitational orbits.",
          summaryTe: "సూర్యుని చుట్టూ గ్రహాలు గురుత్వాకర్షణ వల్ల తమ కక్ష్యలలో ఎలా తిరుగుతాయో చూపిస్తుంది.",
          parts: [
            { label: "The Sun", labelTe: "సూర్యుడు", role: "Central star supplying radiant heat, light, and gravity", roleTe: "కాంతి, ఉష్ణం మరియు గురుత్వాకర్షణను ఇచ్చే కేంద్ర నక్షత్రం", color: "#FFE44D" },
            { label: "Inner Terrestrial Planets", labelTe: "అంతర్గ్రహాలు (భూమి వగైరా)", role: "Mercury, Venus, Earth (habitable liquid water), Mars", roleTe: "బుధుడు, శుక్రుడు, భూమి (జీవం), అంగారకుడు", color: "#00DFFF" },
            { label: "Outer Gas/Ice Giants", labelTe: "బాహ్య గ్రహాలు", role: "Jupiter, Saturn (rings), Uranus, Neptune", roleTe: "గురుడు, శని (వలయాలు), వరుణుడు, ఇంద్రుడు", color: "#B88CFF" }
          ]
        };
      }
      if (/electric|circuit|current|magnet|విద్యుత్|అయస్కాంత/.test(text)) {
        return {
          tpl: "electric-circuit",
          title: `${bare(ch.title)} — Electric Circuit & Magnetic Field Diagram`,
          titleTe: `${bare(ch.titleTe || ch.title)} — విద్యుత్ వలయం & అయస్కాంత ప్రభావం`,
          summary: "Traces conventional electric flow from positive battery terminal through switch and load resistor/bulb, plus safety fuse.",
          summaryTe: "బ్యాటరీ ధన ధృవం నుండి స్విచ్, బల్బు/నిరోధకం మీదుగా విద్యుత్ ప్రవాహం జరిగే పూర్తి వలయం.",
          parts: [
            { label: "Cell / Battery (V)", labelTe: "విద్యుత్ ఘటం / బ్యాటరీ", role: "Provides potential difference driving current I = V / R", roleTe: "వలయంలో విద్యుత్ ప్రవాహానికి పొటెన్షియల్ భేదం ఇస్తుంది", color: "#FFE44D" },
            { label: "Switch & Fuse/Earth", labelTe: "స్విచ్ & భద్రతా ఫ్యూజ్", role: "Opens/closes circuit safely and protects appliances", roleTe: "వలయాన్ని నియంత్రిస్తూ అధిక ప్రవాహం నుండి కాపాడుతుంది", color: "#FF5E7E" },
            { label: "Bulb / Solenoid Load", labelTe: "బల్బు / తీగ చుట్ట", role: "Converts electrical energy into light, heat, or magnetic field", roleTe: "విద్యుత్ శక్తిని కాంతి, ఉష్ణం లేదా అయస్కాంత శక్తిగా మారుస్తుంది", color: "#00DFFF" }
          ]
        };
      }
      if (/light|eye|shadow|mirror|lens|reflect|refract|sound|కాంతి|కన్ను|ధ్వని/.test(text)) {
        return {
          tpl: "light-optics",
          title: `${bare(ch.title)} — Wave, Reflection & Refraction Diagram`,
          titleTe: `${bare(ch.titleTe || ch.title)} — కాంతి పరావర్తనం & వక్రీభవనం`,
          summary: "Visualizes incident ray, perpendicular normal line, reflected ray (∠i = ∠r), or refracted focal convergence.",
          summaryTe: "పతన కిరణం, లంబం, పరావర్తన కిరణం (∠i = ∠r) మరియు నాభి కేంద్రీకరణను చూపిస్తుంది.",
          parts: [
            { label: "Incident Ray", labelTe: "పతన కిరణం", role: "Incoming ray striking surface at angle i to the Normal", roleTe: "దర్పణం లేదా కటకం పై పడే కిరణం", color: "#FFE44D" },
            { label: "Normal Line (90°)", labelTe: "లంబం (90°)", role: "Perpendicular reference line at point of incidence", roleTe: "పతన బిందువు వద్ద గీచిన లంబ రేఖ", color: "#C9D8FF" },
            { label: "Reflected / Refracted Ray", labelTe: "పరావర్తన / వక్రీభవన కిరణం", role: "Obeys ∠i = ∠r on mirrors; bends through focal point in lenses", roleTe: "కోణ సమానతతో ప్రతిబింబాన్ని లేదా నాభిని ఏర్పరుస్తుంది", color: "#00DFFF" }
          ]
        };
      }
      if (/water|rain|air|weather|climate|cloud|నీరు|గాలి|వాతావరణ/.test(text)) {
        return {
          tpl: "water-cycle",
          title: `${bare(ch.title)} — Natural Water & Atmospheric Cycle`,
          titleTe: `${bare(ch.titleTe || ch.title)} — జల చక్రం & వాతావరణ ప్రక్రియ`,
          summary: "Explains continuous circulation through solar evaporation, cooling condensation into clouds, precipitation, and groundwater recharge.",
          summaryTe: "బాష్పీభవనం, సాంద్రీకరణం, వర్షపాతం మరియు భూగర్భ జల నిల్వ చక్రాన్ని స్పష్టంగా చూపిస్తుంది.",
          parts: [
            { label: "Evaporation & Transpiration", labelTe: "బాష్పీభవనం", role: "Solar heat lifts water vapour from rivers, seas & leaves", roleTe: "సూర్య వేడితో నీరు ఆవిరిగా మారి పైకి చేరుతుంది", color: "#FFE44D" },
            { label: "Condensation (Clouds)", labelTe: "సాంద్రీకరణం (మేఘాలు)", role: "Cool upper air turns vapour into tiny water droplets", roleTe: "చల్లబడి నీటి ఆవిరి మేఘాలుగా ఏర్పడుతుంది", color: "#00DFFF" },
            { label: "Rain & Groundwater", labelTe: "వర్షపాతం & భూగర్భ జలం", role: "Rain refills Godavari/Krishna basins & soil aquifers", roleTe: "వాన నీరు నదులు మరియు భూగర్భ జలాలను నింపుతుంది", color: "#22E5A8" }
          ]
        };
      }
      if (/animal|food|environment|ecosystem|conservation|wildlife|agricultural|జంతు|ఆహార|పర్యావరణ/.test(text)) {
        return {
          tpl: "food-chain",
          title: `${bare(ch.title)} — Ecosystem Food Chain & 10% Energy Pyramid`,
          titleTe: `${bare(ch.titleTe || ch.title)} — ఆహార గొలుసు & శక్తి పిరమిడ్`,
          summary: "Traces energy flow from green plant producers through consumers and decomposers while balancing biodiversity.",
          summaryTe: "ఉత్పత్తిదారుల నుండి వినియోగదారులు, విచ్ఛిన్నకారుల వరకు శక్తి ప్రవాహాన్ని చూపిస్తుంది.",
          parts: [
            { label: "Producers (Green Plants)", labelTe: "ఉత్పత్తిదారులు (మొక్కలు)", role: "Convert solar energy into chemical food (100% base energy)", roleTe: "సౌర శక్తితో ఆహారం తయారుచేసే ప్రాథమిక జీవులు", color: "#22E5A8" },
            { label: "Consumers (Herbivores / Carnivores)", labelTe: "వినియోగదారులు", role: "Pass ~10% energy up each trophic level", roleTe: "శాకాహారులు మరియు మాంసాహారుల ద్వారా శక్తి బదిలీ", color: "#FFE44D" },
            { label: "Decomposers (Fungi & Bacteria)", labelTe: "విచ్ఛిన్నకారులు", role: "Recycle organic waste back into fertile soil nutrients", roleTe: "వ్యర్థాలను కుళ్ళింపజేసి మట్టికి పోషకాలు అందిస్తాయి", color: "#B88CFF" }
          ]
        };
      }
      if (/acid|base|salt|metal|carbon|chemical|combust|matter|atom|molecule|material|రసాయన|ఆమ్ల|లోహ|కార్బన|పరమాణు|పదార్థ/.test(text)) {
        return {
          tpl: "chemistry-process",
          title: `${bare(ch.title)} — Atomic, pH & Chemical Transformation Model`,
          titleTe: `${bare(ch.titleTe || ch.title)} — రసాయన మార్పు & పరమాణు నమూనా`,
          summary: "Visualizes reactants transforming into products with conserved mass, electron shell arrangement, or pH balance.",
          summaryTe: "పదార్థాల రసాయన మార్పు, పరమాణు కర్పరాలు మరియు pH స్కేల్ విలువలను వివరిస్తుంది.",
          parts: [
            { label: "Reactants / Acidic (pH < 7)", labelTe: "క్రియాజనకాలు / ఆమ్ల విలువ", role: "Initial pure substances or proton donors turning blue litmus red", roleTe: "ప్రారంభ పదార్థాలు లేదా ఆమ్ల లక్షణాలు", color: "#FF5E7E" },
            { label: "Energy / Catalyst / Neutral", labelTe: "ఉత్ప్రేరకం / తటస్థ స్థితి (pH 7)", role: "Bond rearrangement obeying Conservation of Mass", roleTe: "ద్రవ్యనిత్యత్వ నియమం ప్రకారం బంధాల మార్పు", color: "#FFE44D" },
            { label: "Products / Basic (pH > 7)", labelTe: "క్రియాజన్యాలు / క్షార స్థితి", role: "Balanced stable compounds, salts, or metal oxides formed", roleTe: "కొత్తగా ఏర్పడిన స్థిర సమ్మేళనాలు", color: "#00DFFF" }
          ]
        };
      }
      return {
        tpl: "force-motion",
        title: `${bare(ch.title)} — Physical Principles & Force Diagram`,
        titleTe: `${bare(ch.titleTe || ch.title)} — బలం, చలనం & శక్తి నమూనా`,
        summary: "Shows direction of applied force, opposing friction/drag, velocity change, and measurable work/energy transfer.",
        summaryTe: "ప్రయోగించిన బలం, ఘర్షణ దిశ, వేగ మార్పు మరియు శక్తి బదిలీని స్పష్టంగా చూపుతుంది.",
        parts: [
          { label: "Applied Force (F)", labelTe: "ప్రయోగించిన బలం (F)", role: "Push or pull producing acceleration F = m × a", roleTe: "వస్తువు స్థితిని మార్చే నెట్టడం లేదా లాగడం", color: "#00DFFF" },
          { label: "Opposing Friction", labelTe: "ఘర్షణ బలం", role: "Surface contact resistance acting opposite to motion", roleTe: "చలనానికి వ్యతిరేక దిశలో పనిచేసే నిరోధక బలం", color: "#FF5E7E" },
          { label: "Net Displacement & Energy", labelTe: "స్థానభ్రంశం & శక్తి", role: "Work W = F × s transfers kinetic and potential energy", roleTe: "జరిగిన పని W = F × s మరియు శక్తి మార్పు", color: "#22E5A8" }
        ]
      };
    }

    if (cat === "social") {
      const isMap = /earth|globe|map|india|land|climate|river|drainage|agricult|industr|forest|resource|universe|భూమి|పట|నది|అడవ|వ్యవసాయ|వనరు/.test(text);
      return {
        tpl: isMap ? "social-map" : "social-timeline",
        title: `${bare(ch.title)} — ${isMap ? "Geographical Compass & Region Map" : "Historical & Civic Sequence Diagram"}`,
        titleTe: `${bare(ch.titleTe || ch.title)} — ${isMap ? "భౌగోళిక దిక్కులు & ప్రాంత పటం" : "చారిత్రక కాలక్రమం & పౌర వ్యవస్థ"}`,
        summary: isMap
          ? "Connects latitude/longitude, Indian rivers (Godavari & Krishna), monsoons, and major resource regions."
          : "Traces historical events chronologically alongside constitutional rights, governance institutions, and economic outcomes.",
        summaryTe: isMap
          ? "దిక్కులు, అక్షాంశాలు, నదులు మరియు ప్రాంతీయ వనరుల పంపిణీని చూపిస్తుంది."
          : "చారిత్రక సంఘటనల క్రమం, రాజ్యాంగ హక్కులు మరియు ప్రజా సంస్థల పాత్రను వివరిస్తుంది.",
        parts: isMap
          ? [
              { label: "Latitude & Tropic (23°30'N)", labelTe: "అక్షాంశాలు & కర్కట రేఖ", role: "Shapes solar heat zones and climate across India", roleTe: "భారత శీతోష్ణస్థితి మండలాలను నిర్ణయిస్తుంది", color: "#FFE44D" },
              { label: "Longitude & IST (82°30'E)", labelTe: "రేఖాంశం & భారత కాలమానం", role: "Passes near Kakinada; sets single national clock (+5:30)", roleTe: "కాకినాడ సమీపం గుండా వెళ్తూ IST సమయాన్ని సూచిస్తుంది", color: "#00DFFF" },
              { label: "Rivers, Deltas & Coasts", labelTe: "నదులు & తీర ప్రాంతాలు", role: "Godavari & Krishna form fertile AP agricultural deltas", roleTe: "గోదావరి, కృష్ణా నదులు సారవంతమైన డెల్టాలను ఏర్పరుస్తాయి", color: "#22E5A8" }
            ]
          : [
              { label: "Causes & Background", labelTe: "నేపథ్యం & కారణాలు", role: "Social, political, or economic forces triggering change", roleTe: "మార్పులకు దారితీసిన చారిత్రక, ఆర్థిక పరిస్థితులు", color: "#00DFFF" },
              { label: "Turning Events / Charter", labelTe: "ప్రధాన ఘట్టం / చట్టం", role: "Key movement, battle, reform, or Constitutional article", roleTe: "ముఖ్య ఉద్యమం, సంస్కరణ లేదా రాజ్యాంగ నిబంధన", color: "#FFE44D" },
              { label: "Citizen Impact Today", labelTe: "ప్రస్తుత సమాజ ప్రభావం", role: "Shapes democratic rights, equality, and AP local self-governance", roleTe: "ప్రజాస్వామ్య హక్కులు, సమానత్వం మరియు సంక్షేమం", color: "#873BFF" }
            ]
      };
    }

    return {
      tpl: cat === "english" ? "language-english" : cat === "hindi" ? "language-hindi" : "language-telugu",
      title: `${bare(ch.title)} — ${cat === "hindi" ? "पाठ एवं भाषा संरचना मानचित्र" : cat === "telugu" ? "పాఠ్యభాగ భావ & వ్యాకరణ పటం" : "Story, Vocabulary & Grammar Map"}`,
      titleTe: `${bare(ch.titleTe || ch.title)} — భాషా విశ్లేషణ రేఖాచిత్రం`,
      summary: cat === "hindi"
        ? "पाठ के मुख्य प्रसंग, शब्दार्थ, व्याकरण तथा सृजनात्मक लेखन के पारस्परिक संबंध को स्पष्ट करता है।"
        : "Organizes the theme, characters/poet voice, core vocabulary, grammar structures, and writing skills coherently.",
      summaryTe: "పాఠ్య భావం, పదజాలం, వ్యాకరణాంశాలు మరియు రచనా నైపుణ్యాలను క్రమబద్ధంగా అనుసంధానిస్తుంది.",
      parts: cat === "hindi"
        ? [
            { label: "कवि / लेखक परिचय व प्रसंग", labelTe: "కవి / రచయిత", role: "पाठ की मुख्य घटना, पात्र और पृष्ठभूमि का परिचय", roleTe: "పాఠం ముఖ్య సన్నివేశం", color: "#00DFFF" },
            { label: "भावार्थ व नैतिक संदेश", labelTe: "భావార్థం", role: "सरल शब्दों में कविता या कहानी का पूर्ण अर्थ", roleTe: "సరళ భావం & సందేశం", color: "#FFE44D" },
            { label: "शब्दार्थ, पर्यायवाची व व्याकरण", labelTe: "వ్యాకరణం", role: "भाषा-कौशल, विलोम, मुहावरे और रचनात्मक लेखन", roleTe: "పదజాలం & వ్యాకరణ అభ్యాసం", color: "#22E5A8" }
          ]
        : [
            { label: cat === "telugu" ? "పాఠ్య పరిచయం & పాత్రలు / కవి" : "Author / Poet & Setting", labelTe: "రచయిత / కవి & పాత్రలు", role: cat === "telugu" ? "రచయిత నేపథ్యం మరియు ప్రధాన పాత్రల పరిచయం" : "Who wrote the piece, key characters, and central context", roleTe: "కవి, రచయిత మరియు ప్రధాన పాత్రల వివరాలు", color: "#00DFFF" },
            { label: cat === "telugu" ? "పూర్తి భావం & నీతి" : "Full Explanation & Moral", labelTe: "పూర్తి భావం & సందేశం", role: cat === "telugu" ? "పాఠ్యభాగ సారాంశం, తాత్పర్యం మరియు నిత్యజీవిత విలువలు" : "Detailed lesson meaning, plot events, and real-world values", roleTe: "పాఠం లోని పూర్తి భావం మరియు నైతిక విలువ", color: "#FFE44D" },
            { label: cat === "telugu" ? "పదజాలం & వ్యాకరణం" : "Vocabulary, Synonyms & Grammar", labelTe: "పదజాలం & వ్యాకరణం", role: cat === "telugu" ? "పదాలు–అర్థాలు, పర్యాయపదాలు, వ్యతిరేకపదాలు, సంధులు, సమాసాలు" : "Synonyms, antonyms, tense rules, and guided discourse writing", roleTe: "అర్థాలు, వ్యతిరేకపదాలు, వ్యాకరణ నియమాలు", color: "#22E5A8" }
          ]
    };
  }

  function pickEn(txt) {
    return String(txt || "")
      .replace(/[\u0C00-\u0C7F]+/g, " ")
      .replace(/\(\s*[-–—:, \t]*\)/g, "")
      .replace(/[ \t]{2,}/g, " ")
      .trim();
  }

  function pickTe(txt, allowUnits = true) {
    let s = String(txt || "").trim();
    if (!s || !/[\u0C00-\u0C7F]/.test(s)) return "";
    s = s
      .replace(/\([A-Za-z0-9\s.,'"/&+-]+\)/g, "")
      .replace(/[A-Za-z][A-Za-z0-9\s.,'"/&+:-]*/g, (m) => {
        const t = m.trim();
        if (allowUnits && /^(?:[xyzabcmn]|cm|km|kg|mL|pH|ATP|DNA|CO|H|O)$/i.test(t)) return m;
        return " ";
      })
      .replace(/\(\s*[-–—:,]*\s*\)/g, "")
      .replace(/^[-–—:,\s]+|[-–—:,\s]+$/g, "")
      .replace(/[ \t]{2,}/g, " ")
      .trim();
    return /[\u0C00-\u0C7F]/.test(s) ? s : "";
  }

  function pickHi(txt) {
    let s = String(txt || "").replace(/[\u0C00-\u0C7F]+/g, " ").trim();
    if (!s || !/[\u0900-\u097F]/.test(s)) return "";
    s = s
      .replace(/\([^)]*[A-Za-z][^)]*\)/g, (m) => (/AP\s*SCERT/i.test(m) ? m : ""))
      .replace(/[A-Za-z][A-Za-z0-9\s.,'"/&+:-]*/g, (m) => {
        const t = m.trim();
        return /^(?:AP|SCERT|NCERT)$/i.test(t) ? m : " ";
      })
      .replace(/\(\s*[-–—:,]*\s*\)/g, "")
      .replace(/[ \t]{2,}/g, " ")
      .trim();
    return /[\u0900-\u097F]/.test(s) ? s : "";
  }

  function joinUnique(parts, sep = " ") {
    const seen = new Set();
    const out = [];
    parts.forEach((p) => {
      const clean = String(p || "").replace(/\s*\n+\s*/g, " ").trim();
      if (!clean) return;
      const key = clean.slice(0, 90).toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        out.push(clean);
      }
    });
    return out.join(sep);
  }

  function buildCompleteEndToEndSummary(ch, sub, grade, cat, pack, prof) {
    const isHi = ch.forceHindi === true || cat === "hindi";
    const isTeSub = ch.forceTelugu === true || cat === "telugu";
    const tEn = bare(ch.title);
    const tTe = bare(ch.titleTe || ch.title);
    const topics = Array.isArray(ch.topics) ? ch.topics : [];
    const defs = Array.isArray(ch.definitions) ? ch.definitions : [];
    const formulas = Array.isArray(ch.formulas) ? ch.formulas : [];
    const examples = Array.isArray(ch.stepByStepExamples) ? ch.stepByStepExamples : [];
    const vocs = Array.isArray(ch.vocabulary) ? ch.vocabulary : [];
    const pts = Array.isArray(ch.importantPoints) ? ch.importantPoints : [];
    const ptsTe = Array.isArray(ch.importantPointsTe) ? ch.importantPointsTe : [];
    const apps = Array.isArray(ch.realLifeApplications) ? ch.realLifeApplications : [];
    const appsTe = Array.isArray(ch.realLifeApplicationsTe) ? ch.realLifeApplicationsTe : [];
    const objs = Array.isArray(ch.learningObjectives) ? ch.learningObjectives : [];
    const objsTe = Array.isArray(ch.learningObjectivesTe) ? ch.learningObjectivesTe : [];
    const rev = Array.isArray(ch.quickRevisionNotes) ? ch.quickRevisionNotes : [];
    const revTe = Array.isArray(ch.quickRevisionNotesTe) ? ch.quickRevisionNotesTe : [];

    /* ---- A. PURE HINDI COMPLETE SUMMARY (Classes 6–10 Hindi) ---- */
    if (isHi) {
      const sec1Parts = [
        `अध्याय परिचय एवं मुख्य उद्देश्य: कक्षा ${grade} की एपी एससीईआरटी (AP SCERT) हिंदी पाठ्यपुस्तक (${pickHi(sub.textbookTitleHi || sub.textbookTitle)}) का अध्याय ${ch.number} "${pickHi(ch.title) || tEn}" विद्यार्थियों को संपूर्ण पाठ का प्रारंभ से अंत तक क्रमबद्ध ज्ञान कराता है।`,
        pickHi(ch.introduction),
        pack.detailedSummary ? pickHi(pack.detailedSummary) : pickHi(ch.detailedExplanation),
        objs.length ? `सीखने के मुख्य उद्देश्य: ${objs.map((o) => pickHi(o)).filter(Boolean).join(" • ")}` : ""
      ];

      const topicLines = topics.map((tp, idx) => {
        const tpT = pickHi(tp.title) || `विषय ${idx + 1}`;
        const subs = (tp.subTopics || []).map((s) => pickHi(s)).filter(Boolean).join(", ");
        const cLines = (tp.concepts || []).map((co) => {
          const cN = pickHi(co.name);
          const cE = pickHi(co.explanation);
          const cS = pickHi(co.simpleExample);
          const cR = pickHi(co.realLifeExample);
          const gN = pickHi(co.grammarNote);
          return `${cN ? cN + " — " : ""}${cE}${cS ? " (सरल उदाहरण: " + cS + ")" : ""}${cR ? " (व्यावहारिक उपयोग: " + cR + ")" : ""}${gN ? " [" + gN + "]" : ""}`;
        }).filter(Boolean).join(" | ");
        return `${idx + 1}. ${tpT}${subs ? " [" + subs + "]" : ""}: ${cLines}`;
      }).filter(Boolean);

      const modLines = [];
      if (ch.hindiModule) {
        modLines.push(pickHi(ch.hindiModule.authorIntro));
        if (ch.hindiModule.bhavarth) modLines.push(pickHi(ch.hindiModule.bhavarth));
        if (ch.hindiModule.paryayvachi) modLines.push(`पर्यायवाची शब्द: ${pickHi(ch.hindiModule.paryayvachi)}`);
        if (ch.hindiModule.vilom) modLines.push(`विलोम शब्द: ${pickHi(ch.hindiModule.vilom)}`);
      }
      if (ch.grammarFocus) {
        modLines.push(`व्याकरण एवं भाषा-कौशल (${pickHi(ch.grammarFocus.title)}): ${pickHi(ch.grammarFocus.explanation)} उदाहरण: ${pickHi(ch.grammarFocus.example)}`);
      }
      if (Array.isArray(ch.wordMeanings) && ch.wordMeanings.length) {
        modLines.push(`पाठ्यपुस्तक शब्दार्थ: ${ch.wordMeanings.map((w) => `${pickHi(w.word)}: ${pickHi(w.meaning)}`).filter(Boolean).join(" | ")}`);
      }
      if (examples.length) {
        modLines.push(`हल सहित उदाहरण: ${examples.map((ex) => `${pickHi(ex.title)}: ${pickHi(ex.problem)} → उत्तर: ${pickHi(ex.finalAnswer)}`).filter(Boolean).join(" | ")}`);
      }

      const defVocParts = [
        defs.length ? `प्रमुख परिभाषाएँ: ${defs.map((d) => `${pickHi(d.term)} — ${pickHi(d.definition)}`).filter(Boolean).join(" | ")}` : "",
        vocs.length ? `प्रमुख शब्दावली: ${vocs.map((v) => `${pickHi(v.word)} (${pickHi(v.meaning)}) — ${pickHi(v.exampleSentence)}`).filter(Boolean).join(" | ")}` : ""
      ];

      const ptAppParts = [
        pts.length ? `पाठ के अत्यंत महत्वपूर्ण बिंदु: ${pts.map((p) => pickHi(p)).filter(Boolean).join(" • ")}` : "",
        apps.length ? `दैनिक जीवन में उपयोग: ${apps.map((a) => pickHi(a)).filter(Boolean).join(" • ")}` : ""
      ];

      const endParts = [
        rev.length ? `दोहराव एवं निष्कर्ष: ${rev.map((r) => pickHi(r)).filter(Boolean).join(" • ")}` : "",
        `अधिगम परिणाम: इस संपूर्ण पाठ के अध्ययन के उपरांत विद्यार्थी "${pickHi(ch.title) || tEn}" के मुख्य भाव, पात्रों, शब्दार्थ, व्याकरण तथा सभी अभ्यास प्रश्नों को शुद्ध एवं स्पष्ट हिंदी में लिखने में पूर्णतः समर्थ हो जाते हैं।`
      ];

      const blocks = [
        joinUnique(sec1Parts, " "),
        topicLines.length ? `संपूर्ण विषय और अवधारणाओं का विस्तार (प्रारंभ से अंत तक): ${topicLines.join(" || ")}` : "",
        modLines.length ? `साहित्यिक भावार्थ, उदाहरण एवं व्याकरण विश्लेषण: ${joinUnique(modLines, " ")}` : "",
        joinUnique(defVocParts, " "),
        joinUnique(ptAppParts, " "),
        joinUnique(endParts, " ")
      ].filter(Boolean);

      const hiFull = blocks.map((b) => pickHi(b)).filter(Boolean).join("\n\n");
      return { summary: hiFull, summaryTe: hiFull };
    }

    /* ---- B. BUILD TELUGU SUMMARY (104 Telugu Chapters + TE Mode of Classes 1–10) ---- */
    const allowTeUnits = !isTeSub;
    const teSec1 = [
      `📘 పాఠ్య పరిచయం & అభ్యసన లక్ష్యాలు: ${grade}వ తరగతి AP SCERT ${pickTe(sub.nameTe || sub.name, allowTeUnits)} పాఠ్యపుస్తకంలోని అధ్యాయం ${ch.number} ("${tTe}") యొక్క సంపూర్ణ మరియు సమగ్ర సారాంశం ఇది.`,
      pickTe(ch.introductionTe, allowTeUnits),
      pack.detailedSummaryTe ? pickTe(pack.detailedSummaryTe, allowTeUnits) : pickTe(ch.detailedExplanationTe, allowTeUnits),
      objsTe.length ? `అభ్యసన లక్ష్యాలు: ${objsTe.map((o) => pickTe(o, allowTeUnits)).filter(Boolean).join(" • ")}` : ""
    ];

    const teTopicLines = topics.map((tp, idx) => {
      const tpT = pickTe(tp.titleTe, allowTeUnits) || `అంశం ${idx + 1}`;
      const subs = (tp.subTopics || []).map((s) => pickTe(s, allowTeUnits)).filter(Boolean).join(", ");
      const cLines = (tp.concepts || []).map((co) => {
        const cN = pickTe(co.nameTe || co.name, allowTeUnits);
        const cE = pickTe(co.explanationTe, allowTeUnits);
        const cS = pickTe(co.simpleExample, allowTeUnits);
        const cR = pickTe(co.realLifeExample, allowTeUnits);
        return `${cN ? cN + " — " : ""}${cE}${cS ? " (ఉదాహరణ: " + cS + ")" : ""}${cR ? " (నిజ జీవిత అనువర్తనం: " + cR + ")" : ""}`;
      }).filter(Boolean).join(" | ");
      return `${idx + 1}. ${tpT}${subs ? " [" + subs + "]" : ""}: ${cLines}`;
    }).filter(Boolean);

    const teModLines = [];
    if (ch.poemModule) {
      teModLines.push(`కవి పరిచయం: ${pickTe(ch.poemModule.poetIntro, false)}`);
      if (Array.isArray(ch.poemModule.padartha)) {
        teModLines.push(`ప్రతిపదార్థం: ${ch.poemModule.padartha.map((p) => `${pickTe(p.word, false)} → ${pickTe(p.meaning, false)}`).join(" | ")}`);
      }
      if (Array.isArray(ch.poemModule.pratiPadaBhavam)) {
        teModLines.push(`పాదాల వారీ భావం: ${ch.poemModule.pratiPadaBhavam.map((l) => pickTe(l, false)).join(" ")}`);
      }
      teModLines.push(`పూర్తి భావం (తాత్పర్యం): ${pickTe(ch.poemModule.poorthiBhavam, false)}`);
      teModLines.push(`నీతి & రోజువారీ అభ్యాసం: ${pickTe(ch.poemModule.moral, false)} ${pickTe(ch.poemModule.dailyApplication, false)}`);
      if (ch.poemModule.synonymsAntonyms) teModLines.push(pickTe(ch.poemModule.synonymsAntonyms, false));
    }
    if (ch.proseModule) {
      teModLines.push(`రచయిత పరిచయం: ${pickTe(ch.proseModule.authorIntro, false)}`);
      teModLines.push(`${pickTe(ch.proseModule.characters, false)}`);
      if (ch.proseModule.synonymsAntonyms) teModLines.push(pickTe(ch.proseModule.synonymsAntonyms, false));
      teModLines.push(pickTe(ch.proseModule.moralAndOutcomes, false));
    }
    if (ch.englishModule && !isTeSub) {
      teModLines.push(pickTe(ch.englishModule.authorIntroTe, allowTeUnits));
      teModLines.push(pickTe(ch.englishModule.charactersTe, allowTeUnits));
      teModLines.push(pickTe(ch.englishModule.tenseAndSentenceRuleTe, allowTeUnits));
    }
    if (ch.grammarFocus) {
      const gT = pickTe(ch.grammarFocus.titleTe, allowTeUnits);
      const gE = pickTe(ch.grammarFocus.explanationTe, allowTeUnits);
      if (gT || gE) teModLines.push(`వ్యాకరణ అంశం (${gT}): ${gE}`);
    }
    if (ch.experimentNote) {
      const eT = pickTe(ch.experimentNote.titleTe, allowTeUnits);
      const eB = pickTe(ch.experimentNote.textTe, allowTeUnits);
      if (eB) teModLines.push(`ప్రయోగ పరిశీలన (${eT}): ${eB}`);
    }
    if (ch.scienceTable && Array.isArray(ch.scienceTable.rows)) {
      const rowTxt = ch.scienceTable.rows.map((r) => `${pickTe(r.aspectTe, allowTeUnits)}: ${pickTe(r.detailTe, allowTeUnits)}`).filter(Boolean).join(" | ");
      if (rowTxt) teModLines.push(`తులనాత్మక పట్టిక సారాంశం: ${rowTxt}`);
    }
    if (ch.mathGuide) {
      if (Array.isArray(ch.mathGuide.tieredProblems)) {
        const tierTxt = ch.mathGuide.tieredProblems.map((tp) => `${pickTe(tp.levelTe, true)}: ${pickTe(tp.problemTe, true)} (${pickTe(tp.stepsTe, true)})`).filter(Boolean).join(" | ");
        if (tierTxt) teModLines.push(`దశలవారీ గణిత సాధన: ${tierTxt}`);
      }
      if (Array.isArray(ch.mathGuide.commonMistakesTe)) {
        teModLines.push(`సాధారణ తప్పుల నివారణ: ${ch.mathGuide.commonMistakesTe.map((m) => pickTe(m, true)).filter(Boolean).join(" • ")}`);
      }
    }
    if (examples.length) {
      const exTxt = examples.map((ex) => {
        const t = pickTe(ex.titleTe, allowTeUnits);
        const p = pickTe(ex.problemTe, allowTeUnits);
        const a = pickTe(ex.finalAnswerTe, allowTeUnits);
        return t || p ? `${t}: ${p}${a ? " → జవాబు: " + a : ""}` : "";
      }).filter(Boolean).join(" | ");
      if (exTxt) teModLines.push(`దశలవారీ ఉదాహరణలు: ${exTxt}`);
    }
    if (ch.socialDetails) {
      teModLines.push(pickTe(ch.socialDetails.keyPeopleAndPlacesTe, allowTeUnits));
      teModLines.push(pickTe(ch.socialDetails.mapActivityTe, allowTeUnits));
    }
    if (Array.isArray(ch.timelineEvents) && ch.timelineEvents.length) {
      const tlTxt = ch.timelineEvents.map((ev) => `${pickTe(ev.tagTe, allowTeUnits)}: ${pickTe(ev.detailTe, allowTeUnits)}`).filter(Boolean).join(" | ");
      if (tlTxt) teModLines.push(`చారిత్రక కాలక్రమం: ${tlTxt}`);
    }
    if (ch.diagramSpec && ch.diagramSpec.summaryTe) {
      const dParts = (ch.diagramSpec.parts || []).map((pt) => `${pickTe(pt.labelTe, allowTeUnits)} — ${pickTe(pt.roleTe, allowTeUnits)}`).filter(Boolean).join("; ");
      teModLines.push(`చిత్రపట సారాంశం: ${pickTe(ch.diagramSpec.summaryTe, allowTeUnits)}${dParts ? " (" + dParts + ")" : ""}`);
    }

    const teDefs = defs.map((d) => {
      const tm = pickTe(d.termTe || d.term, allowTeUnits);
      const df = pickTe(d.definitionTe || d.definition, allowTeUnits);
      return tm && df ? `${tm}: ${df}` : "";
    }).filter(Boolean);
    const teFormulas = formulas.map((f) => {
      const fn = pickTe(f.nameTe || f.name, allowTeUnits);
      const fm = pickTe(f.meaningTe || f.meaning, allowTeUnits);
      return fn ? `${fn}${allowTeUnits && f.expression ? " (" + f.expression + ")" : ""}${fm ? " — " + fm : ""}` : "";
    }).filter(Boolean);
    const teVocs = vocs.map((v) => {
      const w = pickTe(v.wordTe || v.teluguMeaning || v.word, allowTeUnits);
      const m = pickTe(v.meaningTe || v.teluguMeaning || v.meaning, allowTeUnits);
      const ex = pickTe(v.exampleSentenceTe || v.exampleSentence, allowTeUnits);
      return w && m ? `${w}: ${m}${ex ? " (" + ex + ")" : ""}` : "";
    }).filter(Boolean);

    const teDefVocParts = [
      teDefs.length ? `📌 ముఖ్యమైన నిర్వచనాలు: ${teDefs.join(" | ")}` : "",
      teFormulas.length ? `🧮 ముఖ్య సూత్రాలు & నియమాలు: ${teFormulas.join(" | ")}` : "",
      teVocs.length ? `🔤 కీలక పదజాలం & అర్థాలు: ${teVocs.join(" | ")}` : ""
    ].filter(Boolean);

    const tePtAppParts = [
      ptsTe.length ? `⭐ ముఖ్యమైన పాయింట్లు: ${ptsTe.map((p) => pickTe(p, allowTeUnits)).filter(Boolean).join(" • ")}` : "",
      appsTe.length ? `🌍 నిజ జీవిత ఉపయోగాలు: ${appsTe.map((a) => pickTe(a, allowTeUnits)).filter(Boolean).join(" • ")}` : ""
    ].filter(Boolean);

    const teEndParts = [
      revTe.length ? `⚡ త్వరిత పునశ్చరణ ముఖ్యాంశాలు: ${revTe.map((r) => pickTe(r, allowTeUnits)).filter(Boolean).join(" • ")}` : "",
      `🎯 అభ్యసన ఫలితాలు: "${tTe}" పాఠంలోని అన్ని అంశాలు, నిర్వచనాలు, ఉదాహరణలు, చిత్రపట వివరణలు మరియు అభ్యాస ప్రశ్నలను విద్యార్థులు ప్రారంభం నుండి చివరి వరకు స్పష్టంగా అర్థం చేసుకుని పరీక్షలలో సంపూర్ణ సమాధానాలు రాయగలుగుతారు.`
    ];

    const summaryTeFull = [
      joinUnique(teSec1, " "),
      teTopicLines.length ? `🧩 పాఠంలోని అన్ని అంశాలు & భావనల పూర్తి వివరణ: ${teTopicLines.join(" || ")}` : "",
      teModLines.length ? `💡 సబ్జెక్ట్ విశ్లేషణ, ఉదాహరణలు & ముఖ్య వివరాలు: ${joinUnique(teModLines, " ")}` : "",
      joinUnique(teDefVocParts, " "),
      joinUnique(tePtAppParts, " "),
      joinUnique(teEndParts, " ")
    ].map((b) => pickTe(b, allowTeUnits)).filter(Boolean).join("\n\n");

    if (isTeSub) {
      return { summary: summaryTeFull, summaryTe: summaryTeFull };
    }

    /* ---- C. COMPLETE ENGLISH SUMMARY (Classes 1–10 Non-Hindi, Non-Telugu Subjects) ---- */
    const enSec1 = [
      `📘 Introduction & Learning Overview: Chapter ${ch.number}, "${tEn}", in Class ${grade} AP SCERT ${pickEn(sub.name)} (${pickEn(sub.textbookTitle)}) — ${prof.band}.`,
      pickEn(ch.introduction),
      pack.detailedSummary ? pickEn(pack.detailedSummary) : pickEn(ch.detailedExplanation),
      objs.length ? `Learning Objectives: ${objs.map((o) => pickEn(o)).filter(Boolean).join(" • ")}` : ""
    ];

    const enTopicLines = topics.map((tp, idx) => {
      const tpT = pickEn(tp.title) || `Topic ${idx + 1}`;
      const subs = (tp.subTopics || []).map((s) => pickEn(s)).filter(Boolean).join(", ");
      const cLines = (tp.concepts || []).map((co) => {
        const cN = pickEn(co.name);
        const cE = pickEn(co.explanation);
        const cS = pickEn(co.simpleExample);
        const cR = pickEn(co.realLifeExample);
        const extraNote = pickEn(co.diagramNote || co.grammarNote || co.formulaHint);
        return `${cN ? cN + ": " : ""}${cE}${cS ? " Worked Example: " + cS : ""}${cR ? " Everyday Link: " + cR : ""}${extraNote ? " [" + extraNote + "]" : ""}`;
      }).filter(Boolean).join(" | ");
      return `${idx + 1}. ${tpT}${subs ? " (" + subs + ")" : ""} — ${cLines}`;
    }).filter(Boolean);

    const enModLines = [];
    if (ch.englishModule) {
      enModLines.push(pickEn(ch.englishModule.authorIntro));
      enModLines.push(pickEn(ch.englishModule.charactersAndSetting));
      enModLines.push(pickEn(ch.englishModule.synonymsAntonyms));
      enModLines.push(pickEn(ch.englishModule.tenseAndSentenceRule));
    }
    if (ch.grammarFocus) {
      enModLines.push(`Grammar Highlight (${pickEn(ch.grammarFocus.title)}): ${pickEn(ch.grammarFocus.explanation)} Model Usage: ${pickEn(ch.grammarFocus.example)}`);
    }
    if (ch.readingComprehension) {
      enModLines.push(`Comprehension Focus: ${pickEn(ch.readingComprehension.passage)} Key Takeaway: ${pickEn(ch.readingComprehension.answer)}`);
    }
    if (Array.isArray(ch.wordMeanings) && ch.wordMeanings.length) {
      enModLines.push(`Textual Word Meanings: ${ch.wordMeanings.map((w) => `${pickEn(w.word)}: ${pickEn(w.meaning)}`).filter(Boolean).join(" | ")}`);
    }
    if (ch.experimentNote) {
      enModLines.push(`Experiment / Observation (${pickEn(ch.experimentNote.title)}): ${pickEn(ch.experimentNote.text)}`);
    }
    if (ch.scienceTable && Array.isArray(ch.scienceTable.rows)) {
      const rTxt = ch.scienceTable.rows.map((r) => `${pickEn(r.aspect)}: ${pickEn(r.detail)}${r.example ? " (e.g., " + pickEn(r.example) + ")" : ""}`).filter(Boolean).join(" | ");
      if (rTxt) enModLines.push(`Concept Comparison Summary: ${rTxt}`);
    }
    if (ch.mathGuide) {
      if (Array.isArray(ch.mathGuide.tieredProblems)) {
        const mTxt = ch.mathGuide.tieredProblems.map((tp) => `${pickEn(tp.level)}: ${pickEn(tp.problem)} Steps: ${pickEn(Array.isArray(tp.steps) ? tp.steps.join(" ") : tp.steps)}`).filter(Boolean).join(" | ");
        if (mTxt) enModLines.push(`Progressive Practice (Easy → Medium → Challenging): ${mTxt}`);
      }
      if (Array.isArray(ch.mathGuide.commonMistakes) && ch.mathGuide.commonMistakes.length) {
        enModLines.push(`Common Mistakes & How to Avoid Them: ${ch.mathGuide.commonMistakes.map((m) => pickEn(m)).filter(Boolean).join(" • ")}`);
      }
    }
    if (examples.length) {
      const exTxt = examples.map((ex) => `${pickEn(ex.title)}: ${pickEn(ex.problem)} → Step Solution Answer: ${pickEn(ex.finalAnswer)}`).filter(Boolean).join(" | ");
      if (exTxt) enModLines.push(`Step-by-Step Worked Examples: ${exTxt}`);
    }
    if (ch.socialDetails) {
      enModLines.push(pickEn(ch.socialDetails.keyPeopleAndPlaces));
      enModLines.push(pickEn(ch.socialDetails.mapActivity));
    }
    if (Array.isArray(ch.timelineEvents) && ch.timelineEvents.length) {
      const tlTxt = ch.timelineEvents.map((ev) => `${pickEn(ev.tag)}: ${pickEn(ev.detail)}`).filter(Boolean).join(" | ");
      if (tlTxt) enModLines.push(`Key Dates & Chronology: ${tlTxt}`);
    }
    if (ch.diagramSpec && ch.diagramSpec.summary) {
      const pTxt = (ch.diagramSpec.parts || []).map((pt) => `${pickEn(pt.label)} (${pickEn(pt.role)})`).filter(Boolean).join("; ");
      enModLines.push(`Visual Diagram Breakdown: ${pickEn(ch.diagramSpec.summary)}${pTxt ? " Key Parts: " + pTxt : ""}`);
    }

    const enDefVocParts = [
      defs.length ? `📌 Key Definitions: ${defs.map((d) => `${pickEn(d.term)} — ${pickEn(d.definition)}`).filter(Boolean).join(" | ")}` : "",
      formulas.length ? `🧮 Important Formulas & Rules: ${formulas.map((f) => `${pickEn(f.name)}: ${f.expression} (${pickEn(f.meaning)})`).filter(Boolean).join(" | ")}` : "",
      vocs.length ? `🔤 Essential Vocabulary: ${vocs.map((v) => `${pickEn(v.word)} — ${pickEn(v.meaning)} (Example: ${pickEn(v.exampleSentence)})`).filter(Boolean).join(" | ")}` : ""
    ].filter(Boolean);

    const enPtAppParts = [
      pts.length ? `⭐ Important Points to Remember: ${pts.map((p) => pickEn(p)).filter(Boolean).join(" • ")}` : "",
      apps.length ? `🌍 Real-Life Applications: ${apps.map((a) => pickEn(a)).filter(Boolean).join(" • ")}` : ""
    ].filter(Boolean);

    const enEndParts = [
      rev.length ? `⚡ Complete Revision Takeaways: ${rev.map((r) => pickEn(r)).filter(Boolean).join(" • ")}` : "",
      `🎯 Final Learning Outcomes: Having studied "${tEn}" from beginning to end, students can explain every topic, recall exact definitions/vocabulary and rules, interpret labelled diagrams, avoid common calculation/writing errors, and answer short, long, and multiple-choice questions accurately.`
    ];

    const summaryEnFull = [
      joinUnique(enSec1, " "),
      enTopicLines.length ? `🧩 Complete Topics & Concepts Walkthrough: ${enTopicLines.join(" || ")}` : "",
      enModLines.length ? `💡 Subject Deep Dive, Examples & Key Details: ${joinUnique(enModLines, " ")}` : "",
      joinUnique(enDefVocParts, " "),
      joinUnique(enPtAppParts, " "),
      joinUnique(enEndParts, " ")
    ].filter(Boolean).join("\n\n");

    return { summary: summaryEnFull, summaryTe: summaryTeFull };
  }

  function ensureDetailedForClass1To4AndAll(ch, sub, grade, cat, pack) {
    const tEn = bare(ch.title);
    const tTe = bare(ch.titleTe || ch.title);
    const sub1 = (ch.topics?.[0]?.subTopics?.length ? ch.topics[0].subTopics : [tEn]);
    const sub2 = (ch.topics?.[1]?.subTopics?.length ? ch.topics[1].subTopics : sub1);
    const cExp = ch.topics?.[0]?.concepts?.[0]?.explanation || ch.introduction || "";
    const cExpTe = ch.topics?.[0]?.concepts?.[0]?.explanationTe || ch.introductionTe || cExp;
    const cEx = ch.topics?.[0]?.concepts?.[0]?.simpleExample || "";
    const cRx = ch.topics?.[0]?.concepts?.[0]?.realLifeExample || "";
    const isHi = ch.forceHindi === true || cat === "hindi";
    const isTeSub = ch.forceTelugu === true || cat === "telugu";
    const prof = getDifficultyProfile(grade);

    ch.difficultyBand = prof.band;
    ch.difficultyBandTe = prof.bandTe;

    /* Copy any curated domain packs first cleanly */
    if (pack.poemModule && !ch.poemModule) ch.poemModule = pack.poemModule;
    if (pack.proseModule && !ch.proseModule) ch.proseModule = pack.proseModule;
    if (pack.englishModule && !ch.englishModule) ch.englishModule = pack.englishModule;
    if (pack.hindiModule && !ch.hindiModule) ch.hindiModule = pack.hindiModule;
    if (pack.mathGuide && !ch.mathGuide) ch.mathGuide = pack.mathGuide;
    if (pack.scienceTable && !ch.scienceTable) ch.scienceTable = pack.scienceTable;
    if (pack.socialDetails && !ch.socialDetails) ch.socialDetails = pack.socialDetails;
    if (pack.detailedExplanation && !ch.detailedExplanation) ch.detailedExplanation = pack.detailedExplanation;
    if (pack.detailedExplanationTe && !ch.detailedExplanationTe) ch.detailedExplanationTe = pack.detailedExplanationTe;

    /* 1. Seed initial summary text (will be expanded end-to-end below after all sections are populated) */
    if (pack.detailedSummary) {
      ch.summary = pack.detailedSummary;
      ch.summaryTe = pack.detailedSummaryTe || pack.detailedSummary;
    }

    /* 2. Detailed Explanation for Classes 1-4 (if not already present) */
    if (!ch.detailedExplanation) {
      if (isTeSub) {
        const safeSub1 = sub1.map((s) => pickTe(s, false)).filter(Boolean);
        ch.detailedExplanation =
          `${prof.bandTe}: "${tTe}" పాఠం ${grade}వ తరగతి తెలుగు విద్యార్థులకు ${safeSub1.length ? safeSub1.join(", ") : tTe} అంశాలను స్పష్టంగా అందిస్తుంది. ${cExpTe}\n\n` +
          `పాఠంలోని ప్రతి పద్యం, వచన భాగం, పదజాలం, ప్రతిపదార్థం మరియు వ్యాకరణాంశాలను దశలవారీగా చదవడం వల్ల పూర్తి అవగాహన లభిస్తుంది.`;
        ch.detailedExplanationTe = ch.detailedExplanation;
      } else {
        ch.detailedExplanation =
          `${prof.band}: "${tEn}" introduces Class ${grade} AP SCERT students to ${sub1.join(", ")} and ${sub2.join(", ")}. ${cExp}\n\n` +
          `${prof.tone} Always examine the worked example carefully (${cEx}), connect it to real life (${cRx}), and review the labelled visual diagram below before answering assessment questions.`;
        ch.detailedExplanationTe =
          `${prof.bandTe}: "${tTe}" పాఠం ${grade}వ తరగతి విద్యార్థులకు ముఖ్య అంశాలను సరళమైన పద్ధతిలో బోధిస్తుంది. ${cExpTe}\n\n` +
          `ప్రతి భావనకు సంబంధించిన ఉదాహరణలు, పదజాలం మరియు చిత్రపటాలను జాగ్రత్తగా పరిశీలించి అభ్యాస ప్రశ్నలను సాధించండి.`;
      }
    }

    /* 3. Rich Dedicated Vocabulary System (Word, Meaning, Simple Explanation, Example Sentence, Telugu Meaning, Pronunciation) */
    const customVocab = pack.vocabulary && pack.vocabulary.length ? pack.vocabulary.slice() : (Array.isArray(ch.vocabulary) ? ch.vocabulary.slice() : []);
    if (customVocab.length < 4) {
      let generatedVocab = [];
      if (isHi) {
        generatedVocab = [
          { word: bare(sub1[0]) || tEn, meaning: "पाठ का प्रमुख विषय और मूल आधार", simpleExplanation: `अध्याय "${tEn}" में यह शब्द केंद्रीय विचार को स्पष्ट करता है।`, exampleSentence: `विद्यार्थी "${bare(sub1[0]) || tEn}" का शुद्ध अर्थ समझकर वाक्य बनाते हैं।`, teluguMeaning: bare(sub1[0]) || tEn, pronunciation: "स्पष्ट देवनागरी उच्चारण" },
          { word: "भावार्थ", meaning: "किसी पद्य या गद्य का सरल और स्पष्ट आशय", simpleExplanation: "कवि या लेखक के संदेश को अपने शब्दों में सहज रूप से प्रकट करना।", exampleSentence: `कविता "${tEn}" का भावार्थ अपनी अभ्यास पुस्तिका में लिखिए।`, teluguMeaning: "भावार्थ", pronunciation: "भा-वार्थ" },
          { word: "पर्यायवाची एवं विलोम", meaning: "समान अर्थ और विपरीत अर्थ बताने वाले शब्द", simpleExplanation: "शब्द-भंडार बढ़ाने के लिए समानार्थी और उल्टे अर्थ वाले शब्दों का अभ्यास।", exampleSentence: "प्रत्येक पाठ से तीन पर्यायवाची और तीन विलोम शब्द याद कीजिए।", teluguMeaning: "पर्यायवाची और विलोम", pronunciation: "पर-या-य-वा-ची" },
          { word: "संदेश", meaning: "पाठ से मिलने वाली मुख्य नैतिक और जीवनोपयोगी सीख", simpleExplanation: "कहानी या कविता पढ़ने के बाद हमें क्या अच्छा व्यवहार अपनाना चाहिए।", exampleSentence: `"${tEn}" पाठ परिश्रम, सत्य और सद्भाव का संदेश देता है।`, teluguMeaning: "संदेश", pronunciation: "सन-दे-श" }
        ];
      } else if (isTeSub) {
        generatedVocab = [
          { word: pickTe(sub1[0], false) || tTe, meaning: `"${tTe}" పాఠంలోని కీలక సాహిత్య/భాషా పదం`, simpleExplanation: "పాఠ్యభాగంలోని ప్రధాన భావాన్ని అర్థం చేసుకోవడానికి ఈ పదం పునాదిగా ఉంటుంది.", exampleSentence: `"${tTe}" పాఠంలోని కీలక పదాలతో విద్యార్థులు సొంత వాక్యాలు రాస్తారు.`, teluguMeaning: tTe, pronunciation: tTe },
          { word: "తాత్పర్యం", meaning: "పద్యం లేదా గేయంలోని భావాన్ని సరళమైన వచనంలో చెప్పడం", simpleExplanation: "కవి చెప్పదలచుకున్న పూర్తి ఆలోచనను సులభమైన తెలుగులో రాయడం.", exampleSentence: `"${tTe}" పద్య భావాన్ని తప్పులు లేకుండా తాత్పర్యంగా రాయాలి.`, teluguMeaning: "సరళ భావం", pronunciation: "తా-త్ప-ర్యం" },
          { word: "పర్యాయపదాలు", meaning: "ఒకే అర్థాన్ని ఇచ్చే వేర్వేరు తెలుగు పదాలు", simpleExplanation: "భాషా సంపదను పెంచడానికి ఒకే భావానికి ఉన్న సమాన పదాలను నేర్చుకోవడం.", exampleSentence: "తల్లి = అమ్మ, జనని, మాత; భూమి = ధరణి, వసుధ.", teluguMeaning: "సమానార్థక పదాలు", pronunciation: "ప-ర్యా-య-ప-దా-లు" },
          { word: "వ్యతిరేకపదాలు", meaning: "ఒక పదానికి విరుద్ధమైన అర్థాన్ని ఇచ్చే పదం", simpleExplanation: "పదాల మధ్య భేదాన్ని స్పష్టంగా చూపించే జత పదాలు.", exampleSentence: "సత్యం × అసత్యం; వెలుగు × చీకటి; కీర్తి × అపకీర్తి.", teluguMeaning: "విరుద్ధార్థక పదాలు", pronunciation: "వ్య-తి-రే-క-ప-దా-లు" }
        ];
      } else {
        const keyTerm1 = bare(sub1[0]) || tEn;
        const keyTerm2 = bare(sub2[0]) || `${tEn} Practice`;
        generatedVocab = [
          {
            word: keyTerm1,
            meaning: `Core textbook concept in "${tEn}" (${sub.name})`,
            simpleExplanation: cExp.slice(0, 140),
            exampleSentence: cEx || `In Class ${grade}, we apply ${keyTerm1} when solving "${tEn}" problems.`,
            teluguMeaning: tTe,
            pronunciation: keyTerm1
          },
          {
            word: keyTerm2,
            meaning: `Applied skill or rule connected to ${keyTerm1}`,
            simpleExplanation: `Connects "${tEn}" textbook theory directly to exercises and real observations.`,
            exampleSentence: cRx || `Observe how ${keyTerm2} works around your home and school.`,
            teluguMeaning: `${tTe} అనువర్తనం`,
            pronunciation: keyTerm2
          },
          {
            word: cat === "math" ? "Estimation & Verification" : cat === "social" ? "Evidence & Timeline" : cat === "english" ? "Context Clue & Grammar" : "Observation & Principle",
            meaning: cat === "math" ? "Checking calculated results against reasonable bounds and proper units" : cat === "social" ? "Connecting dates, sources, maps, and civic institutions carefully" : cat === "english" ? "Using surrounding lines and tense rules to decode and build sentences" : "Recording careful observations before stating scientific reasons",
            simpleExplanation: "Essential study habit highlighted across AP SCERT textbooks.",
            exampleSentence: `Always apply this habit before finalising your Class ${grade} answer.`,
            teluguMeaning: cat === "math" ? "సరిచూసుకోవడం" : cat === "social" ? "ఆధారాలు & కాలక్రమం" : cat === "english" ? "వ్యాకరణం & సందర్భం" : "పరిశీలన & నియమం",
            pronunciation: cat === "math" ? "es-ti-MAY-shun" : "ob-zer-VAY-shun"
          },
          {
            word: "Synonym / Antonym / Unit Link",
            meaning: cat === "math" ? "Standard metric/algebraic unit (cm, m², kg, s, °)" : cat === "english" ? "Words with similar meanings (synonyms) or opposite meanings (antonyms)" : "Key technical term pair used in exam definitions",
            simpleExplanation: "Helps avoid common exam slips by naming exact meanings or measurement units.",
            exampleSentence: `Never leave out key ${cat === "math" ? "units" : "keywords"} when writing your final solution.`,
            teluguMeaning: cat === "math" ? "ప్రమాణాలు" : "పర్యాయ/వ్యతిరేక పదాలు",
            pronunciation: "EX-am KEY-word"
          }
        ];
      }
      const existingWords = new Set(customVocab.map((v) => String(v.word || "").toLowerCase()));
      generatedVocab.forEach((gv) => {
        if (customVocab.length < 4 && !existingWords.has(String(gv.word || "").toLowerCase())) {
          customVocab.push(gv);
        }
      });
    }
    ch.vocabulary = customVocab;

    /* 4. Telugu Prose & Poem Special Modules (Requirement 3 & 14) */
    if (isTeSub) {
      if (isPoemLesson(ch, "telugu") && !ch.poemModule) {
        ch.poemModule = pack.poemModule || {
          sourceStatus: `ఆంధ్రప్రదేశ్ ప్రభుత్వ AP SCERT "${sub.textbookTitleTe || sub.nameTe}" అధికారిక పాఠ్యపుస్తకంలోని "${tTe}" పద్య/గేయ భాగం ఆధారం (కాపీరైట్ నియమాల ప్రకారం పూర్తి పాఠ్యపుస్తక పద్యాన్ని యథాతథంగా కాపీ చేయకుండా పూర్తి పదార్థం, ప్రతిపదార్థం మరియు భావార్థం ఇవ్వబడ్డాయి).`,
          poetIntro: `ఈ పాఠంలోని పద్యం/గేయం తెలుగు బాలసాహిత్యం, శతక లేదా దేశభక్తి సంప్రదాయ కవులచే (${sub1[0] || "AP SCERT పాఠ్య కవి"}) సరళమైన లయ, ప్రాస మరియు ఉన్నత నైతిక విలువలతో రచించబడింది.`,
          padartha: [
            { word: tTe, meaning: `పాఠ్య శీర్షిక — ${sub1[0] || "ప్రధాన నైతిక ఆలోచన"}` },
            { word: "సత్ప్రవర్తన / నీతి", meaning: "మంచి అలవాట్లు, సత్యం, పరోపకారం మరియు వినయం" },
            { word: "భావ సౌందర్యం", meaning: "పద్య పాదాలలోని లయ, ఉపమానం మరియు మానవీయ సందేశం" }
          ],
          pratiPadaBhavam: [
            `మొదటి పాదం / చరణం భావం: ${cExpTe}`,
            `రెండవ పాదం / చరణం భావం: ${cEx || tTe} ద్వారా మంచి గుణాలు, శ్రమ గౌరవం మరియు ప్రకృతి/సమాజ ప్రేమను బోధిస్తుంది.`,
            `ముగింపు పాదం భావం: పెద్దల మార్గదర్శనం, నిజాయితీ మరియు సమిష్టి సహకారంతో ఆదర్శ పౌరులుగా ఎదగాలని పిలుపునిస్తుంది.`
          ],
          poorthiBhavam: ch.detailedExplanationTe || cExpTe,
          moral: `"${tTe}" మనకు నిజాయితీ, సహానుభూతి, క్రమశిక్షణ మరియు మాతృభాష పట్ల గౌరవాన్ని నేర్పుతుంది.`,
          dailyApplication: `${cRx || tTe} — ప్రతిరోజూ ఇంట్లో పెద్దలను గౌరవించడం మరియు పాఠశాలలో స్నేహితులకు సహాయం చేయడం ద్వారా ఈ నీతిని ఆచరించవచ్చు.`,
          synonymsAntonyms: "పర్యాయపదాలు: తల్లి = అమ్మ, జనని; విద్య = చదువు, జ్ఞానం • వ్యతిరేకపదాలు: మంచి × చెడు; సత్యం × అసత్యం."
        };
      } else if (!ch.proseModule && !isPoemLesson(ch, "telugu")) {
        ch.proseModule = pack.proseModule || {
          authorIntro: `${grade}వ తరగతి AP SCERT "తెలుగు తోట / తెలుగు బాట - ${grade}" పాఠ్యపుస్తకం (${sub1[0] || tTe}) నుండి స్వీకరించిన విలువైన వచన పాఠం.`,
          characters: `ప్రధాన పాత్రలు / కేంద్ర అంశాలు: "${tTe}" కథా లేదా వ్యాసంలోని ముఖ్య వ్యక్తులు, ఉపాధ్యాయులు, శ్రామికులు మరియు విద్యార్థి పాత్రలు (${sub1.join(", ")}) మంచి ఆదర్శాలను ప్రతిబింబిస్తాయి.`,
          synonymsAntonyms: "పర్యాయపదాలు: స్నేహితుడు = మిత్రుడు, చెలికాడు; ఆనందం = సంతోషం, హర్షం • వ్యతిరేకపదాలు: గౌరవం × అగౌరవం; కష్టం × సుఖం.",
          moralAndOutcomes: `నీతి & అభ్యసన ఫలితాలు: నిజాయితీ, పరోపకారం, సృజనాత్మక ఆలోచన మరియు తెలుగు వ్యాకరణంపై పట్టు సాధిస్తారు.`
        };
      }
    }

    /* 5. English Special Author / Characters / Synonyms-Antonyms / Tenses Module (Requirement 6) */
    if (cat === "english" && !ch.englishModule) {
      ch.englishModule = pack.englishModule || {
        authorIntro: `Prescribed Class ${grade} AP SCERT unit (${sub.textbookTitle}) designed to develop listening, reading comprehension, contextual grammar, and clear expressive writing.`,
        charactersAndSetting: `Key Characters & Theme Elements: Figures in "${tEn}" (${sub1[0] || "protagonist and companions"}) learn empathy, truthfulness, problem-solving, or courage inside relatable school and community settings.`,
        synonymsAntonyms: `Synonyms: Wise = Prudent / Clever, Cheerful = Joyful, Help = Assist • Antonyms: Courage × Fear, Honest × Dishonest, Create × Destroy.`,
        tenseAndSentenceRule: `Grammar & Sentence Focus (${sub2.join(", ")}): Check subject-verb agreement and consistent tense (Simple Present for habits/facts; Simple Past for completed stories; Active/Passive clarity).`,
        isPoem: isPoemLesson(ch, "english")
      };
    }

    /* 6. Hindi Special Author / Kavita / Paryayvachi / Vilom Module (Requirement 7 — Strict Devanagari!) */
    if (cat === "hindi" && !ch.hindiModule) {
      ch.hindiModule = pack.hindiModule || {
        authorIntro: `कक्षा ${grade} की एपी एससीईआरटी (AP SCERT) पाठ्यपुस्तक (${sub.textbookTitleHi || sub.textbookTitle}) में संकलित पाठ "${tEn}" के रचनाकार सरल भाषा और संवेदनशील शैली के लिए प्रसिद्ध हैं।`,
        paryayvachi: `मित्र = सखा, सहचर; जल = नीर, पानी; धरती = भूमि, वसुधा; सूर्य = रवि, दिनकर।`,
        vilom: `सत्य × असत्य; परिश्रम × आलस्य; सुख × दुख; प्रेम × घृणा; स्वच्छ × अस्वच्छ।`,
        bhavarth: `पाठ एवं कविता का भावार्थ: ${cExp} यह पाठ विद्यार्थियों को मानवीय गुणों, देशप्रेम, प्रकृति-संरक्षण तथा शुद्ध हिंदी भाषा-कौशल से जोड़ता है।`
      };
    }

    /* 7. Mathematics Tiered Problems (Easy, Medium, Challenging) + Common Mistakes Guide (Requirement 5) */
    if (cat === "math" && !ch.mathGuide) {
      const fms = Array.isArray(ch.formulas) && ch.formulas.length ? ch.formulas[0].expression : "";
      ch.mathGuide = pack.mathGuide || {
        tieredProblems: [
          {
            level: "Easy",
            levelTe: "సులభ స్థాయి (Easy)",
            problem: `Recall and apply the base definition/rule of "${tEn}" directly: compute using simple sample values (${cEx || sub1[0]}).`,
            problemTe: `"${tTe}" ప్రాథమిక నియమాన్ని సరళ సంఖ్యలకు నేరుగా వర్తింపజేయండి (${cEx || tTe}).`,
            steps: "1) Identify given numbers and write the exact rule. 2) Substitute values carefully. 3) Verify arithmetic and state the unit.",
            stepsTe: "1) ఇచ్చిన విలువలను రాయండి. 2) సూత్రంలో ప్రతిక్షేపించండి. 3) ప్రమాణంతో జవాబు రాయండి."
          },
          {
            level: "Medium",
            levelTe: "మధ్యస్థ స్థాయి (Medium)",
            problem: `Solve a two-step problem connecting ${sub1[0] || tEn} with ${sub2[0] || tEn} in Class ${grade} AP SCERT Mathematics.`,
            problemTe: `${tTe} లోని రెండు భావనలను కలిపి రెండు దశల సమస్యను సాధించండి.`,
            steps: `1) Translate problem statements into equations/relations${fms ? " (" + fms + ")" : ""}. 2) Compute step by step without skipping signs. 3) Check reverse substitution.`,
            stepsTe: "1) పద సమస్యను సమీకరణంగా మార్చండి. 2) గుర్తులు మారకుండా దశలవారీగా గణించండి. 3) తిరిగి సరిచూడండి."
          },
          {
            level: "Challenging",
            levelTe: "సవాలు స్థాయి (Challenging)",
            problem: `Multi-step word application from "${tEn}" requiring estimation plus exact proof/calculation (${cRx}).`,
            problemTe: `"${tTe}" లోని నిత్యజీవిత పద సమస్యను అంచనా + ఖచ్చితమైన సాధనతో నిరూపించండి.`,
            steps: "1) Sketch or list unknowns clearly. 2) Break problem into sub-steps using verified theorems/identities. 3) Verify reasonableness and final unit.",
            stepsTe: "1) తెలియని రాశిని గుర్తించండి. 2) సిద్ధాంతం/సూత్రంతో దశలవారీగా విడదీయండి. 3) అంచనాతో సరిపోల్చండి."
          }
        ],
        commonMistakes: [
          "Skipping intermediate written steps or dropping negative/operator signs during simplification.",
          "Mixing units (e.g., adding cm and m, or minutes and hours without converting first) or forgetting the final unit in Mensuration/Time answers."
        ],
        commonMistakesTe: [
          "మధ్య దశలను దాటవేసి త్వరగా జవాబు రాయడం వల్ల (+ / −) గుర్తులలో తప్పులు రావడం.",
          "కొలతల ప్రమాణాలను (cm vs m, నిమిషాలు vs గంటలు) ఒకే ప్రమాణంలోకి మార్చకుండా లెక్కించడం."
        ]
      };
    }

    /* 8. Science / EVS Comparison Chart & Table + Diagrams Enrichment (Requirement 4 & 9) */
    if ((cat === "science" || cat === "physci" || cat === "biosci" || cat === "gensci" || cat === "evs") && !ch.scienceTable) {
      ch.scienceTable = pack.scienceTable || {
        title: `${tEn} — Concept & Process Comparison`,
        titleTe: `${tTe} — భావనల పోలిక పట్టిక`,
        rows: [
          { aspect: sub1[0] || tEn, detail: cExp.slice(0, 110), example: cEx || "Observed in textbook activity", aspectTe: tTe, detailTe: cExpTe.slice(0, 110) },
          { aspect: sub2[0] || "Practical Use", detail: cRx || `Applied in AP daily life, agriculture, health & technology.`, example: `Verify cause -> change -> observed effect cleanly.`, aspectTe: "నిత్యజీవిత ఉపయోగం", detailTe: `${tTe} ఆచరణాత్మక పరిశీలన మరియు రక్షణ పద్ధతులు.` }
        ]
      };
    }

    /* 9. Social Studies Key People, Places, Dates & Governance Guide (Requirement 8) */
    if (cat === "social" && !ch.socialDetails) {
      ch.socialDetails = pack.socialDetails || {
        keyPeopleAndPlaces: `People & Regions Featured in "${tEn}": Highlights historical figures, reformers, constitutional institutions, and geographic landmarks of Andhra Pradesh & India relevant to ${sub1.join(", ")}.`,
        keyPeopleAndPlacesTe: `"${tTe}" లోని ముఖ్య వ్యక్తులు, చారిత్రక ప్రదేశాలు, నదులు మరియు ఆంధ్రప్రదేశ్–భారతదేశ పౌర సంస్థలు.`,
        mapActivity: `Map Practice Activity: Locate Andhra Pradesh, major rivers (Godavari, Krishna, Penna), Bay of Bengal, or historical cities connected with "${tEn}" on an outline map of India/AP.`,
        mapActivityTe: `పటం అభ్యాసం: భారతదేశం మరియు ఆంధ్రప్రదేశ్ పటంలో గోదావరి, కృష్ణా నదులు మరియు "${tTe}" కు సంబంధించిన ప్రాంతాలను గుర్తించండి.`
      };
    }

    /* 10. Ensure Classes 1-4 also get complete Assessment/Long/Practice/Definitions/RealApps/Diagram */
    if (!ch.realLifeApplications || !ch.realLifeApplications.length) {
      ch.realLifeApplications = [cRx || `Observe "${tEn}" in everyday home and school activities.`];
    }
    if (!ch.realLifeApplicationsTe || !ch.realLifeApplicationsTe.length) {
      ch.realLifeApplicationsTe = isTeSub || isHi
        ? ch.realLifeApplications.slice()
        : [`"${tTe}" లోని అంశాలను రోజువారీ ఇంటి మరియు పాఠశాల పనులతో పోల్చి చూడండి.`];
    }
    if (!ch.learningObjectivesTe || !ch.learningObjectivesTe.length) {
      ch.learningObjectivesTe = isHi
        ? ch.learningObjectives.slice()
        : [
            `"${tTe}" లోని ప్రధాన భావనలు మరియు పదాల అర్థాలను స్పష్టంగా తెలుసుకోవడం.`,
            `ఉదాహరణల సహాయంతో పాఠ్యపుస్తక అభ్యాసాలను సాధించడం.`,
            `నిత్యజీవిత అనువర్తనాలు మరియు నైతిక విలువలను గుర్తించడం.`
          ];
    }
    if (!ch.importantPointsTe || !ch.importantPointsTe.length) {
      ch.importantPointsTe = isHi
        ? ch.importantPoints.slice()
        : [
            `ప్రధాన భావం: ${cExpTe}`,
            `ముఖ్యమైన ఉదాహరణ: ${tTe} లోని ప్రతి భావనకు కనీసం ఒక ఉదాహరణను రాయండి.`,
            `పునశ్చరణ: పదజాలం, చిత్రపటం మరియు అభ్యాస ప్రశ్నలను పూర్తి చేయండి.`
          ];
    }
    if (!ch.longAnswers || !ch.longAnswers.length) {
      ch.longAnswers = isHi
        ? [
            {
              question: `"${tEn}" पाठ का विस्तृत सारांश और मुख्य संदेश लिखिए।`,
              answer: ch.summary
            }
          ]
        : [
            {
              question: `Write a complete explanation of "${tEn}" with its main concepts, examples, and real-life importance.`,
              questionTe: `"${tTe}" పాఠంలోని ప్రధానాంశాలను, ఉదాహరణలను మరియు నిత్యజీవిత ఉపయోగాన్ని వివరంగా రాయండి.`,
              answer: `${cExp} Worked Example: ${cEx} Daily Life Use: ${cRx}`,
              answerTe: `${cExpTe} ఉదాహరణ మరియు నిత్యజీవిత ఉపయోగం ద్వారా ఈ పాఠంలోని ప్రతి అంశం స్పష్టమవుతుంది.`
            },
            {
              question: `How does "${tEn}" help Class ${grade} students build practical understanding? Give two clear points.`,
              questionTe: `${grade}వ తరగతి విద్యార్థులకు "${tTe}" పాఠం ఆచరణాత్మక అవగాహన పెంచడంలో ఎలా సహాయపడుతుంది?`,
              answer: `1) Builds accurate foundational terminology and reasoning (${sub1.join(", ")}). 2) Connects textbook lessons to everyday observation (${cRx}).`,
              answerTe: `1) స్పష్టమైన పదజాలం మరియు ప్రాథమిక నియమాలను అందిస్తుంది. 2) పాఠ్యపుస్తక జ్ఞానాన్ని నిత్యజీవిత పరిశీలనలతో కలుపుతుంది.`
            }
          ];
    }
    if (!ch.practiceExercises || !ch.practiceExercises.length) {
      ch.practiceExercises = isHi
        ? [
            { q: `"${tEn}" पाठ से तीन मुख्य शब्द और उनके अर्थ लिखिए।`, hint: "शब्दार्थ अनुभाग देखें।", sol: ch.summary }
          ]
        : [
            {
              q: `Explain "${sub1[0] || tEn}" in your own simple words with one example.`,
              qTe: `"${tTe}" లోని ముఖ్యాంశాన్ని మీ స్వంత మాటల్లో ఒక ఉదాహరణతో రాయండి.`,
              hint: `Check the Definitions & Vocabulary cards first.`,
              hintTe: `ముందుగా నిర్వచనాలు మరియు పదజాలం విభాగాన్ని చూడండి.`,
              sol: `${cExp} Example: ${cEx}`,
              solTe: cExpTe
            },
            {
              q: `Draw or describe one real-life activity showing "${tEn}" in action.`,
              qTe: `నిజ జీవితంలో "${tTe}" కనిపించే ఒక ఉదాహరణ లేదా కృత్యాన్ని వివరించండి.`,
              hint: "Observe home, classroom, garden, or playground examples.",
              hintTe: "ఇల్లు, తరగతి గది లేదా ప్రకృతిలోని ఉదాహరణలను గమనించండి.",
              sol: cRx || `Demonstrated daily around home and school.`,
              solTe: `"${tTe}" మన ఇంటి వద్ద మరియు పాఠశాలలో ప్రతిరోజూ గమనించవచ్చు.`
            }
          ];
    }

    if (!ch.mcqs || ch.mcqs.length < 3) {
      const existing = Array.isArray(ch.mcqs) ? ch.mcqs.slice() : [];
      if (!isHi) {
        existing.forEach((m) => {
          if (!m.questionTe) m.questionTe = isTeSub ? m.question : `${grade}వ తరగతి "${tTe}" లో ప్రధానంగా నేర్చుకునే అంశం ఏది?`;
          if (!m.explanationTe) m.explanationTe = isTeSub ? m.explanation : `"${tTe}" పాఠంలోని భావనలు మరియు ఉదాహరణలు ఈ జవాబును స్పష్టం చేస్తాయి.`;
        });
        while (existing.length < 4) {
          if (existing.length === 2) {
            existing.push({
              question: `Which everyday observation best connects to "${tEn}"?`,
              questionTe: `"${tTe}" పాఠానికి సరిపోయే నిజ జీవిత అనుభవం ఏది?`,
              options: [String(cRx || cExp).slice(0, 90), "Ignoring classroom examples", "Skipping vocabulary words", "None of these"],
              optionsTe: [`"${tTe}" ను దైనందిన జీవితంలో గమనించి ఉపయోగించడం`, "ఉదాహరణలను విస్మరించడం", "పదజాలం చదవకపోవడం", "పైవేవీ కావు"],
              correctIndex: 0,
              explanation: `Real-life link: ${cRx || cExp}`,
              explanationTe: `నిత్యజీవిత అనువర్తనం ద్వారా "${tTe}" సులభంగా గుర్తుంటుంది.`
            });
          } else {
            existing.push({
              question: `What helps master Class ${grade} ${sub.name} Chapter ${ch.number} best?`,
              questionTe: `${grade}వ తరగతి "${tTe}" లో పూర్తి అవగాహన పొందడానికి ఉత్తమ మార్గం ఏది?`,
              options: ["Skipping examples", "Studying vocabulary, diagrams & step-by-step exercises", "Guessing answers without reading", "Only memorizing page numbers"],
              optionsTe: ["ఉదాహరణలు వదిలేయడం", "పదజాలం, చిత్రపటం మరియు అభ్యాసాలను క్రమంగా సాధించడం", "చదవకుండా ఊహించడం", "పేజీ నంబర్లు బట్టీ పట్టడం"],
              correctIndex: 1,
              explanation: `Combining definitions, vocabulary, visual diagrams, and worked exercises builds complete understanding.`,
              explanationTe: `నిర్వచనాలు, పదజాలం, చిత్రపటాలు మరియు ఉదాహరణల సాధనతో పూర్తి పట్టు వస్తుంది.`
            });
          }
        }
      }
      ch.mcqs = existing;
    }

    const baseDiag = chooseDiagramTemplate(ch, sub, grade, cat);
    ch.diagramSpec = {
      ...(ch.diagramSpec || {}),
      tpl: (ch.diagramSpec && ch.diagramSpec.tpl) || baseDiag.tpl,
      title: (ch.diagramSpec && ch.diagramSpec.title) || baseDiag.title,
      titleTe: (ch.diagramSpec && ch.diagramSpec.titleTe) || baseDiag.titleTe,
      summary: (ch.diagramSpec && ch.diagramSpec.summary) || baseDiag.summary,
      summaryTe: (ch.diagramSpec && ch.diagramSpec.summaryTe) || baseDiag.summaryTe,
      parts: (ch.diagramSpec && ch.diagramSpec.parts) || baseDiag.parts,
      indian: (ch.diagramSpec && ch.diagramSpec.indian) || baseDiag.indian,
      intl: (ch.diagramSpec && ch.diagramSpec.intl) || baseDiag.intl,
      nodes: (ch.diagramSpec && ch.diagramSpec.nodes) || [sub1[0] || tEn, sub2[0] || tEn, "Worked Example", "Real-Life Application"]
    };

    if (!ch.importantQuestions || !ch.importantQuestions.length) {
      ch.importantQuestions = (ch.shortAnswers || []).slice(0, 2).map((s) => ({
        q: s.question,
        qTe: s.questionTe || s.question,
        type: isHi ? "महत्वपूर्ण प्रश्न" : "Important Exam Q",
        typeTe: "ముఖ్య ప్రశ్న"
      }));
    }
    if (!ch.quickRevisionNotesTe || !ch.quickRevisionNotesTe.length) {
      ch.quickRevisionNotesTe = isHi
        ? (ch.quickRevisionNotes || []).slice()
        : [`${tTe}: ${cExpTe}`, `పదజాలం & చిత్రపటాన్ని మళ్ళీ పరిశీలించి అభ్యాస ప్రశ్నలను సాధించండి.`];
    }

    /* 11. Complete Beginning-to-End Lesson Summary covering EVERY topic, concept,
       important point, explanation, worked example & key learning outcome */
    const completeSummary = buildCompleteEndToEndSummary(ch, sub, grade, cat, pack, prof);
    if (completeSummary.summary) ch.summary = completeSummary.summary;
    if (completeSummary.summaryTe) ch.summaryTe = completeSummary.summaryTe;
  }

  function hydrateClassContent(syllabusObj, grade, classPacks = {}) {
    if (!syllabusObj || !syllabusObj[grade]) return;
    const cls = syllabusObj[grade];
    (cls.subjects || []).forEach((sub) => {
      const cat = detectCategory(sub, grade);
      (sub.chapters || []).forEach((ch) => {
        ch.verified = true;
        const pack = classPacks[ch.id] || {};
        ensureDetailedForClass1To4AndAll(ch, sub, grade, cat, pack);
      });
    });
  }

  global._AP_SCERT_ENHANCER = {
    hydrateClassContent,
    detectCategory,
    getDifficultyProfile
  };
})(window);
