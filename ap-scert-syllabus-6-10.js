/* ==========================================================================
   AI SMART LEARN - OFFICIAL AP SCERT SYLLABUS DATABASE (CLASSES 6 TO 10)
   Board: Andhra Pradesh State Council of Educational Research and Training
   Note: Strictly follows verified AP SCERT textbooks (2024-25 / 2025-26).
   Unverified chapter lists or editions are explicitly marked verified: false
   ("Content Verification Pending").
   ========================================================================== */

(function (global) {
  "use strict";

  const AP_SCERT_SYLLABUS = global.AP_SCERT_SYLLABUS;
  const { buildChapters } = global._AP_SCERT_HELPERS;

  /* ========================================================================
     CLASS 6 — AP SCERT OFFICIAL CURRICULUM
     Subjects: Telugu (తెలుగు బాట - 6), Hindi, English (Honeysuckle),
               Mathematics, General Science, Social Studies
     ======================================================================== */
  AP_SCERT_SYLLABUS[6] = {
    grade: 6,
    stage: "Middle Stage (Class 6)",
    stageTe: "మాధ్యమిక దశ (6వ తరగతి)",
    board: "AP SCERT (Andhra Pradesh State Board)",
    academicYear: "2024–25 / 2025–26",
    subjects: [
      {
        id: "c6-telugu",
        name: "Telugu",
        nameTe: "తెలుగు బాట - 6",
        forceTelugu: true,
        icon: "🪶",
        textbookTitle: "తెలుగు బాట - 6 (ప్రథమ భాష)",
        textbookTitleTe: "తెలుగు బాట - 6",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "అమ్మఒడి, తృప్తి, మాకొద్దీ తెల్లదొరతనము, సమయస్ఫూర్తి, సుభాషితాలు మరియు తెలుగు వ్యాకరణం.",
        descriptionTe: "పద్యాలు, కథలు, ఉపవాచకం మరియు వ్యాకరణం.",
        chapters: buildChapters(6, "Telugu", "c6-tel", [
          { title: "అమ్మఒడి (Mother's Lap)", titleTe: "అమ్మఒడి", sem: "Semester 1", sub1: ["మాతృప్రేమ గేయం", "బాడిగ వెంకట నరసింహారావు"], sub2: ["భాషాంశాలు & ప్రాసపదాలు"], c1: "Celebrates a mother as a child's very first teacher, school, and source of unconditional love.", ex1: "'అమ్మఒడి నాకు బడి' — గేయ భావం విశ్లేషణ.", rx1: "Expressing gratitude to mothers and elders daily." },
          { title: "తృప్తి (Contentment)", titleTe: "తృప్తి", sem: "Semester 1", sub1: ["సత్యం శంకరమంచి కథ", "సంతృప్తి విలువ"], sub2: ["సంధులు పరిచయం"], c1: "Illustrates that true happiness comes from sharing and contentment rather than endless greed.", ex1: "అతిథులకు ఆప్యాయంగా భోజనం పెట్టడంలో ఆనందం.", rx1: "Being grateful for simple homemade meals." },
          { title: "మాకొద్దీ తెల్లదొరతనము (We Don't Want British Rule)", titleTe: "మాకొద్దీ తెల్లదొరతనము", sem: "Semester 1", sub1: ["గరిమెళ్ళ సత్యనారాయణ దేశభక్తి గేయం", "స్వాతంత్ర్య పోరాటం"], sub2: ["విభక్తులు"], c1: "Garimella Satyanarayana's historic Telugu freedom song that awakened Andhra's masses against colonial rule.", ex1: "స్వాతంత్ర్య ఉద్యమంలో తెలుగు కవుల పాత్ర.", rx1: "Respecting India's hard-won freedom and Constitution." },
          { title: "సమయస్ఫూర్తి (Presence of Mind)", titleTe: "సమయస్ఫూర్తి", sem: "Semester 1", sub1: ["ఆపదలో తెలివైన ఆలోచన", "కథా నిర్మాణం"], sub2: ["సామెతలు"], c1: "Shows how staying calm and observant under pressure helps overcome danger.", ex1: "ఉపాయంతో అపాయాన్ని దాటడం.", rx1: "Responding calmly during an emergency drill at school." },
          { title: "మన మహనీయులు (Our Great Personalities - ఉపవాచకం)", titleTe: "మన మహనీయులు", sem: "Semester 1", sub1: ["దేశభక్తులు & సంస్కర్తలు", "జీవిత చరిత్రలు"], sub2: ["ఆదర్శ గుణాలు"], c1: "Supplementary biographies of inspiring social reformers and national icons.", ex1: "మహనీయుల జీవితం నుండి క్రమశిక్షణ నేర్చుకోవడం.", rx1: "Reading biographies of scientists and freedom fighters." },
          { title: "సుభాషితాలు (Good Sayings / Verses)", titleTe: "సుభాషితాలు", sem: "Semester 1", sub1: ["శతక పద్యాలు", "నీతి & జ్ఞానం"], sub2: ["తాత్పర్యం రాయడం"], c1: "Teaches ethical living, humility, and value of good company through classical Telugu verses.", ex1: "మంచి మిత్రుల విలువ తెలిపే పద్యం.", rx1: "Choosing honest and supportive study friends." },
          { title: "మమకారం (Affection)", titleTe: "మమకారం", sem: "Semester 2", sub1: ["మానవ సంబంధాలు", "కుటుంబ విలువలు"], sub2: ["విరామ చిహ్నాలు"], c1: "Highlights empathy, care for elders, and affectionate family bonds.", ex1: "పెద్దల పట్ల గౌరవభావం చూపడం.", rx1: "Listening patiently to grandparents." },
          { title: "మేలుకొలుపు (Awakening)", titleTe: "మేలుకొలుపు", sem: "Semester 2", sub1: ["సామాజిక చైతన్యం", "పద్య – గేయ భావాలు"], sub2: ["తత్సమ – తద్భవాలు"], c1: "Encourages curiosity, hard work, and awakening young minds to build a better society.", ex1: "సోమరితనాన్ని వీడి చదువులో రాణించడం.", rx1: "Setting a disciplined morning study routine." },
          { title: "ధర్మనిర్ణయం (Righteous Judgement)", titleTe: "ధర్మనిర్ణయం", sem: "Semester 2", sub1: ["న్యాయం & సత్యం", "కథా విశ్లేషణ"], sub2: ["సమాసాలు పరిచయం"], c1: "Demonstrates fairness and moral courage when deciding between right and wrong.", ex1: "పక్షపాతం లేకుండా నిజం వైపు నిలవడం.", rx1: "Being fair as a class monitor or team captain." },
          { title: "త్రిజటస్వప్నం (Trijata's Dream)", titleTe: "త్రిజటస్వప్నం", sem: "Semester 2", sub1: ["మొల్ల రామాయణం పరిచయం", "ప్రాచీన పద్య సాహిత్యం"], sub2: ["కవయిత్రి మొల్ల కృషి"], c1: "Introduces Atukuri Molla's graceful Telugu Ramayana poetry describing Trijata's hopeful dream.", ex1: "కవయిత్రి మొల్ల సరళమైన తెలుగు శైలి.", rx1: "Appreciating classical Telugu poets like Molla." },
          { title: "డూడూ బసవన్న (Dudu Basavanna)", titleTe: "డూడూ బసవన్న", sem: "Semester 2", sub1: ["జానపద సంప్రదాయం", "ఆంధ్ర పల్లె జీవనం"], sub2: ["జానపద కళల పరిరక్షణ"], c1: "Portrays Andhra Pradesh's Sankranti folk tradition of the decorated Gangireddula (Dudu Basavanna).", ex1: "సంక్రాంతి వేళ గంగిరెద్దుల సందడి.", rx1: "Observing regional folk music and rural customs." },
          { title: "ఎంత మంచివారమ్మా..! (How Kind They Are! - ఉపవాచకం)", titleTe: "ఎంత మంచివారమ్మా..!", sem: "Semester 2", sub1: ["పరోపకారం", "సమాజ సేవ"], sub2: ["కథా సారాంశం"], c1: "Supplementary story showcasing ordinary people's extraordinary kindness to strangers.", ex1: "నిస్వార్థ సేవ సమాజాన్ని అందంగా మారుస్తుంది.", rx1: "Helping community members during floods or festivals." }
        ])
      },
      {
        id: "c6-hindi",
        name: "Hindi",
        nameHi: "हिन्दी (द्वितीय भाषा) - लहर १",
        nameTe: "हिन्दी (द्वितीय भाषा) - लहर १",
        forceHindi: true,
        icon: "📝",
        textbookTitle: "लहर - 1 (द्वितीय भाषा हिन्दी - कक्षा 6, एपी एससीईआरटी)",
        textbookTitleHi: "लहर - 1 (द्वितीय भाषा हिन्दी - कक्षा 6, एपी एससीईआरटी)",
        textbookTitleTe: "लहर - 1 (द्वितीय भाषा हिन्दी - कक्षा 6, एपी एससीईआरटी)",
        edition: "एपी एससीईआरटी आधिकारिक पाठ्यपुस्तक (लहर - १)",
        editionHi: "एपी एससीईआरटी आधिकारिक पाठ्यपुस्तक (लहर - १)",
        verified: true,
        description: "सन्नद्धता पाठ्यक्रम (चित्र पठन व बालगीत), बारिश, तितली, ऊँट चला, मेरा देश महान है, मेरी बहना, खिलौनेवाला, तरकारी दरबार, दो मित्र, जन्मदिन तथा सरल हिन्दी व्याकरण।",
        descriptionHi: "सन्नद्धता पाठ्यक्रम (चित्र पठन व बालगीत), बारिश, तितली, ऊँट चला, मेरा देश महान है, मेरी बहना, खिलौनेवाला, तरकारी दरबार, दो मित्र, जन्मदिन तथा सरल हिन्दी व्याकरण।",
        descriptionTe: "सन्नद्धता पाठ्यक्रम (चित्र पठन व बालगीत), बारिश, तितली, ऊँट चला, मेरा देश महान है, मेरी बहना, खिलौनेवाला, तरकारी दरबार, दो मित्र, जन्मदिन तथा सरल हिन्दी व्याकरण।",
        chapters: buildChapters(6, "Hindi", "c6-hin", [
          {
            title: "सन्नद्धता पाठ: पाठशाला में पहला दिन एवं बालगीत",
            titleTe: "सन्नद्धता पाठ: पाठशाला में पहला दिन एवं बालगीत",
            sem: "Semester 1",
            sub1: ["चित्र पठन एवं वर्णमाला पुनरावलोकन", "रसोई घर व बालगीत"],
            sub2: ["सरल हिंदी शब्द उच्चारण"],
            c1: "इस प्रारंभिक सन्नद्धता इकाई में चित्र पठन, बालगीत और सहज संवाद के माध्यम से कक्षा 6 के विद्यार्थियों को हिंदी स्वर-व्यंजन, मात्राएँ और दैनिक शब्द सिखाए जाते हैं।",
            ex1: "रसोई घर, पाठशाला, किताब और बस्ता जैसे परिचित शब्दों को चित्रों से जोड़कर पढ़ना।",
            rx1: "कक्षा में अपने सहपाठियों से हिंदी में सरल अभिवादन और परिचय करना।"
          },
          {
            title: "बारिश",
            titleTe: "बारिश",
            sem: "Semester 1",
            sub1: ["वर्षा ऋतु की कविता", "बादल, बूँदें और हरियाली"],
            sub2: ["संज्ञा शब्दों की पहचान"],
            c1: "कविता 'बारिश' वर्षा ऋतु के आगमन पर धरती की प्रसन्नता, झूमते पेड़ों, नाव चलाने वाले बच्चों और किसानों के उत्साह का सजीव चित्रण करती है।",
            ex1: "बादल बरसे छम-छम-छम — लय और तुकबंदी वाले शब्दों को पहचानना।",
            rx1: "मानसून के दिनों में पौधे लगाना और वर्षा के पानी का संरक्षण करना।"
          },
          {
            title: "तितली",
            titleTe: "तितली",
            sem: "Semester 1",
            sub1: ["रंग-बिरंगी तितली का वर्णन", "प्रकृति और फूलों से प्रेम"],
            sub2: ["विशेषण शब्द"],
            c1: "यह मधुर कविता बगीचे में रंग-बिरंगे फूलों का रस चूसती नन्ही तितली की चंचलता, सुंदर पंखों और स्वतंत्र जीवन का संदेश देती है।",
            ex1: "रंग-बिरंगे, कोमल और सुंदर शब्द विशेषण के उदाहरण हैं।",
            rx1: "फूलों को न तोड़कर अपने विद्यालय के बगीचे की तितलियों का अवलोकन करना।"
          },
          {
            title: "ऊँट चला",
            titleTe: "ऊँट चला",
            sem: "Semester 1",
            sub1: ["रेगिस्तान का जहाज़ ऊँट", "लयबद्ध बाल कविता"],
            sub2: ["वचन एवं विलोम शब्द"],
            c1: "प्रयाग शुक्ल की यह प्रसिद्ध कविता मरुस्थल में लंबी गर्दन और ऊँची पीठ उठाए हिलते-डुलते चलने वाले ऊँट की रोचक विशेषताओं से परिचित कराती है।",
            ex1: "ऊँट बालू में बिना फँसे आसानी से चलता है, इसलिए उसे रेगिस्तान का जहाज़ कहते हैं।",
            rx1: "विभिन्न भौगोलिक प्रदेशों में रहने वाले पशुओं की विशेषताओं की तुलना करना।"
          },
          {
            title: "मेरा देश महान है",
            titleTe: "मेरा देश महान है",
            sem: "Semester 1",
            sub1: ["भारत की प्राकृतिक व सांस्कृतिक एकता", "देशभक्ति गीत"],
            sub2: ["पर्यायवाची शब्द"],
            c1: "यह देशभक्ति गीत हिमालय, गंगा, गोदावरी और विविध संस्कृतियों वाले हमारे महान भारत देश के प्रति गौरव, एकता और कर्तव्य की भावना जगाता है।",
            ex1: "भारत — हिंदुस्तान, आर्यवर्त; नदी — सरिता, तटिनी।",
            rx1: "राष्ट्रीय पर्वों पर स्वच्छता और एकता का संकल्प लेना।"
          },
          {
            title: "मेरी बहना",
            titleTe: "मेरी बहना",
            sem: "Semester 2",
            sub1: ["भाई-बहन का स्नेह", "पारिवारिक भावना"],
            sub2: ["सर्वनाम शब्द"],
            c1: "इस पाठ में भाई-बहन के निस्वार्थ प्रेम, सहयोग, आपसी देखभाल और परिवार की खुशियों में साझा भागीदारी को सरल हिंदी भाषा में दर्शाया गया है।",
            ex1: "मैं, तुम, वह, मेरा, हमारी — संज्ञा के स्थान पर आने वाले सर्वनाम शब्द हैं।",
            rx1: "परिवार में छोटे-बड़े भाई-बहनों की पढ़ाई और कार्यों में सहायता करना।"
          },
          {
            title: "खिलौनेवाला",
            titleTe: "खिलौनेवाला",
            sem: "Semester 2",
            sub1: ["सुभद्रा कुमारी चौहान की बाल भावना", "मातृ-स्नेह"],
            sub2: ["मुहावरे एवं वाक्य प्रयोग"],
            c1: "कविता 'खिलौनेवाला' में एक बालक रंगीन खिलौनों की जगह माँ के साथ रहने और आदर्श चरित्र बनने की अपनी भोली-सी इच्छा प्रकट करता है।",
            ex1: "बच्चे ने गुब्बारे, गुड़िया और मोटर के बजाय अपनी माँ के स्नेह को सर्वोपरि माना।",
            rx1: "पुरानी वस्तुओं व खिलौनों को संभालकर रखना और मित्रों के साथ मिल-बाँटकर खेलना।"
          },
          {
            title: "तरकारी दरबार",
            titleTe: "तरकारी दरबार",
            sem: "Semester 2",
            sub1: ["सब्ज़ियों का संवाद नाटक", "संतुलित आहार का महत्व"],
            sub2: ["क्रिया शब्द"],
            c1: "इस रोचक संवाद पाठ में आलू, टमाटर, पालक, गाजर और भिंडी अपने-अपने विटामिन व पोषण गुण बताकर संतुलित भोजन करने की प्रेरणा देते हैं।",
            ex1: "हरी पत्तेदार सब्ज़ियाँ आँखों की रोशनी और शरीर की रोग-प्रतिरोधक क्षमता बढ़ाती हैं।",
            rx1: "प्रतिदिन भोजन की थाली में ताज़ी मौसमी सब्ज़ियाँ अवश्य शामिल करना।"
          },
          {
            title: "दो मित्र",
            titleTe: "दो मित्र",
            sem: "Semester 2",
            sub1: ["सच्ची मित्रता और सूझबूझ", "नैतिक कथा"],
            sub2: ["विराम चिह्न"],
            c1: "यह प्रसिद्ध कहानी सिखाती है कि सच्चा मित्र संकट में साथ नहीं छोड़ता और कठिन परिस्थिति में साहस व बुद्धिमानी से अपने प्राण बचाए जाते हैं।",
            ex1: "संकट के समय जो सहायता करे, वही सच्चा मित्र कहलाता है।",
            rx1: "कठिनाई के समय अपने मित्रों का साथ देना और शांत दिमाग से निर्णय लेना।"
          },
          {
            title: "जन्मदिन",
            titleTe: "जन्मदिन",
            sem: "Semester 2",
            sub1: ["पौधारोपण एवं सार्थक उत्सव", "निमंत्रण व पत्र परिचय"],
            sub2: ["काल के भेद (भूत, वर्तमान, भविष्य)"],
            c1: "यह पाठ जन्मदिन को फिजूलखर्ची के बजाय एक नया पौधा लगाने, बड़ों का आशीर्वाद लेने और मित्रों के साथ खुशी बाँटने के रूप में मनाने का संदेश देता है।",
            ex1: "मैंने जन्मदिन पर एक आम का पौधा लगाया (भूतकाल); मैं प्रतिदिन पानी देता हूँ (वर्तमान काल)।",
            rx1: "अपने जन्मदिन पर विद्यालय या घर के आँगन में एक पौधा लगाना और उसकी देखभाल करना।"
          }
        ])
      },
      {
        id: "c6-english",
        name: "English",
        nameTe: "ఆంగ్ల భాష (Honeysuckle - 6)",
        icon: "📖",
        textbookTitle: "Honeysuckle - Class 6 (AP SCERT)",
        textbookTitleTe: "హనీసకిల్ - 6వ తరగతి",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "8 prose lessons with companion poems and supplementary reading, nouns, pronouns, adjectives, tenses, and paragraph writing.",
        descriptionTe: "పాఠాలు, పద్యాలు మరియు ఆంగ్ల వ్యాకరణం.",
        chapters: buildChapters(6, "English", "c6-eng", [
          { title: "Who Did Patrick's Homework?", titleTe: "ప్యాట్రిక్ హోంవర్క్ ఎవరు చేశారు?", sem: "Semester 1", sub1: ["Self-Help & Hard Work", "Noun Phrases"], sub2: ["A House, A Home (Poem)"], c1: "Patrick thinks an elf is doing his homework, but he ends up researching, reading, and solving everything himself—earning A's!", ex1: "Self-effort builds real skill; shortcut tricks don't.", rx1: "Solving tough math or science homework step-by-step yourself." },
          { title: "How the Dog Found Himself a New Master!", titleTe: "కుక్క తన కొత్త యజమానిని ఎలా కనుగొంది!", sem: "Semester 1", sub1: ["Story of Domestication", "Collective Nouns"], sub2: ["The Kite (Poem)"], c1: "A folktale explaining how the dog searched for the strongest master—wolf, bear, lion—and finally chose humans.", ex1: "Collective nouns: a pack of wolves, a herd of cattle, a flock of birds.", rx1: "Caring kindly for domestic pets." },
          { title: "Taro's Reward", titleTe: "టారో బహుమతి", sem: "Semester 1", sub1: ["Filial Love & Hard Work", "Japanese Folktale"], sub2: ["The Quarrel (Poem)"], c1: "Young woodcutter Taro works tirelessly for his elderly father and is rewarded with a magic waterfall.", ex1: "Respect and care for parents always earn blessings.", rx1: "Helping elderly family members respectfully." },
          { title: "An Indian – American Woman in Space: Kalpana Chawla", titleTe: "అంతరిక్షంలో కల్పనా చావ్లా", sem: "Semester 1", sub1: ["Biography & Space Exploration", "Determination"], sub2: ["Beauty (Poem)"], c1: "Chronicles Kalpana Chawla's journey from Karnal to NASA Space Shuttle Columbia, inspiring girls and boys in STEM.", ex1: "'The path from dreams to success does exist.'", rx1: "Exploring astronomy and space science projects." },
          { title: "A Different Kind of School", titleTe: "ఒక విభిన్న పాఠశాల", sem: "Semester 2", sub1: ["Empathy & Inclusivity", "Miss Beam's School"], sub2: ["Where Do All the Teachers Go? (Poem)"], c1: "At Miss Beam's school, students experience a 'blind day' or 'lame day' to develop genuine empathy for differently-abled peers.", ex1: "Empathy means understanding another person's feelings from their perspective.", rx1: "Assisting classmates with kindness." },
          { title: "Who I Am", titleTe: "నేను ఎవరిని?", sem: "Semester 2", sub1: ["Multiple Intelligences", "Celebrating Individual Strengths"], sub2: ["The Wonderful Words (Poem)"], c1: "Shows that every student has unique talents—music, memory, leadership, science, or helping others.", ex1: "Logical, musical, visual, and interpersonal strengths.", rx1: "Recognizing both your own strengths and your friends' talents." },
          { title: "Fair Play", titleTe: "నిష్పక్షపాత న్యాయం", sem: "Semester 2", sub1: ["Premchand's Panch Parmeshwar", "Friendship vs Justice"], sub2: ["Impartiality"], c1: "Jumman and Algu learn that the seat of justice demands absolute fairness above personal grudges or friendship.", ex1: "True justice never bends for favouritism.", rx1: "Being honest and unbiased as a referee in school games." },
          { title: "The Banyan Tree", titleTe: "మర్రిచెట్టు", sem: "Semester 2", sub1: ["Ruskin Bond's Nature Story", "Mongoose vs Cobra"], sub2: ["Vocation (Poem)"], c1: "A young boy watches nature unfold from an old banyan tree, culminating in a dramatic fight between a mongoose and a cobra.", ex1: "Vivid sensory verbs: darted, coiled, swooped.", rx1: "Observing birds, squirrels, and trees quietly in a park." }
        ])
      },
      {
        id: "c6-math",
        name: "Mathematics",
        nameTe: "గణితం - 6వ తరగతి",
        icon: "📐",
        textbookTitle: "Mathematics - Class 6 (Semester 1 & 2)",
        textbookTitleTe: "గణితం - 6 (సెమిస్టర్ 1 & 2)",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "Knowing numbers, whole numbers, HCF & LCM, basic geometry, elementary shapes, integers, fractions, decimals, data handling, mensuration, algebra, and ratios.",
        descriptionTe: "పూర్ణాంకాలు, పూర్ణ సంఖ్యలు, భిన్నాలు, దశాంశాలు, క్షేత్రమితి మరియు బీజగణితం.",
        chapters: buildChapters(6, "Mathematics", "c6-math", [
          { title: "Knowing Our Numbers", titleTe: "మన సంఖ్యలను తెలుసుకుందాం", sem: "Semester 1", sub1: ["Indian & International Place Value", "Estimation & Brackets", "Roman Numerals"], c1: "Compares large numbers up to crores/millions, teaches rounding off, and introduces Roman numerals (I, V, X, L, C, D, M).", ex1: "XL = 40, XC = 90; 1 Crore = 10 Million.", rx1: "Reading clock dials in Roman numerals or state budget figures in crores." },
          { title: "Whole Numbers", titleTe: "పూర్ణాంకాలు", sem: "Semester 1", sub1: ["Natural vs Whole Numbers (0,1,2...)", "Number Line", "Closure, Commutative & Distributive Properties"], c1: "Whole numbers start at 0 (0, 1, 2, 3...). Every natural number is a whole number, and properties make mental multiplication easy.", ex1: "15 × 102 = 15 × (100 + 2) = 1500 + 30 = 1530.", rx1: "Calculating mental totals quickly while shopping." },
          { title: "Playing with Numbers", titleTe: "సంఖ్యలతో ఆడుకుందాం", sem: "Semester 1", sub1: ["Divisibility Tests (2,3,4,5,6,8,9,10,11)", "Prime Factorization", "HCF and LCM"], c1: "Teaches divisibility shortcuts, prime numbers, Highest Common Factor (HCF), and Lowest Common Multiple (LCM).", ex1: "HCF(12, 18) = 6; LCM(12, 18) = 36.", rx1: "Finding when two school bells ringing every 12 and 18 minutes ring together again (36 mins)." },
          { title: "Basic Geometrical Ideas", titleTe: "ప్రాథమిక జ్యామితీయ భావనలు", sem: "Semester 1", sub1: ["Points, Lines, Line Segments, Rays", "Polygons, Angles, Triangles, Quadrilaterals & Circles"], c1: "Defines fundamental building blocks of geometry: a line extends endlessly both ways, a ray has 1 endpoint, a segment has 2.", ex1: "A triangle is a 3-sided polygon; a chord connects two points on a circle.", rx1: "Spotting parallel railway tracks and circular bicycle wheels." },
          { title: "Understanding Elementary Shapes", titleTe: "ప్రాథమిక ఆకారాలను అవగాహన చేసుకోవడం", sem: "Semester 1", sub1: ["Measuring Angles (Acute, Right, Obtuse, Straight, Reflex)", "Types of Triangles & Quadrilaterals", "3D Solids"], c1: "Classifies triangles by sides (equilateral, isosceles, scalene) and angles, and examines 3D shapes (faces, edges, vertices).", ex1: "Right angle = 90°; straight angle = 180°.", rx1: "Identifying angles made by clock hands at 3:00 (90°) and 6:00 (180°)." },
          { title: "Integers", titleTe: "పూర్ణ సంఖ్యలు", sem: "Semester 1", sub1: ["Positive & Negative Numbers", "Number Line Representation", "Addition & Subtraction of Integers"], c1: "Integers include negative numbers, zero, and positive numbers (... -3, -2, -1, 0, 1, 2, 3 ...). Moving right adds; moving left subtracts.", ex1: "-4 + 7 = +3; (-3) + (-2) = -5.", rx1: "Measuring temperatures below 0°C or lift floors below ground (B1 = -1)." },
          { title: "Fractions", titleTe: "భిన్నాలు", sem: "Semester 2", sub1: ["Proper, Improper & Mixed Fractions", "Equivalent & Simplest Form", "Adding & Subtracting Fractions"], c1: "Proper fractions have numerator < denominator. Unlike fractions are added by finding a common denominator (LCM).", ex1: "1/3 + 1/4 = 4/12 + 3/12 = 7/12.", rx1: "Combining half a cup and a quarter cup of sugar in cooking." },
          { title: "Decimals", titleTe: "దశాంశాలు", sem: "Semester 2", sub1: ["Tenths, Hundredths, Thousandths", "Comparing & Converting Fractions", "Addition & Subtraction of Decimals"], c1: "Decimal point separates whole units from tenths (0.1 = 1/10) and hundredths (0.01 = 1/100).", ex1: "₹12.50 + ₹7.75 = ₹20.25.", rx1: "Reading digital weighing scales and rupees-paise bills." },
          { title: "Data Handling", titleTe: "దత్తాంశ నిర్వహణ", sem: "Semester 2", sub1: ["Organizing Data with Tally Marks", "Pictographs & Bar Graphs"], c1: "Transforms raw surveys into clear frequency tables, pictographs, and scaled bar graphs.", ex1: "Reading how many units a bar represents on the Y-axis.", rx1: "Comparing rainfall across Andhra districts in a bar chart." },
          { title: "Mensuration", titleTe: "క్షేత్రమితి", sem: "Semester 2", sub1: ["Perimeter of Rectangle, Square & Regular Polygons", "Area of Rectangle & Square"], c1: "Perimeter is the outer boundary length: Rectangle P = 2(l + b); Square P = 4a. Area is surface covered: Rectangle A = l × b; Square A = a².", ex1: "For l = 8 m, b = 5 m: Perimeter = 26 m, Area = 40 sq m.", rx1: "Calculating fencing wire needed for a field vs tiles needed for a room floor." },
          { title: "Algebra", titleTe: "బీజగణితం", sem: "Semester 2", sub1: ["Matchstick Patterns", "Idea of a Variable", "Simple Algebraic Equations"], c1: "Variables (letters like x, n) represent unknown or changing numbers. An equation has an '=' sign balanced on both sides.", ex1: "If 1 square needs 4 matchsticks (pattern 3n+1 or 4n), x + 5 = 12 gives x = 7.", rx1: "Writing a rule for total cost of 'n' notebooks at ₹20 each: 20n." },
          { title: "Ratio and Proportion", titleTe: "నిష్పత్తి మరియు అనుపాతం", sem: "Semester 2", sub1: ["Ratio (a : b) in Simplest Form", "Proportion (a:b :: c:d)", "Unitary Method"], c1: "Ratio compares two quantities of the same unit by division. Proportion means two ratios are equal.", ex1: "Ratio of 20 boys to 25 girls = 20:25 = 4:5.", rx1: "Scaling a lemonade recipe of 2 lemons per 4 glasses to 10 glasses." }
        ])
      },
      {
        id: "c6-science",
        name: "General Science",
        nameTe: "సామాన్య శాస్త్రం - 6వ తరగతి",
        icon: "🔬",
        textbookTitle: "General Science - Class 6 (Semester 1 & 2)",
        textbookTitleTe: "సామాన్య శాస్త్రం - 6 (సెమిస్టర్ 1 & 2)",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "Food components, materials, separation, plants, body movements, habitats, motion, light, electricity, magnets, and air.",
        descriptionTe: "ఆహార అంశాలు, పదార్థాలు, మొక్కలు, చలనం, కాంతి, విద్యుత్ మరియు అయస్కాంతాలు.",
        chapters: buildChapters(6, "General Science", "c6-sci", [
          { title: "Components of Food", titleTe: "ఆహారంలోని అంశాలు", sem: "Semester 1", sub1: ["Carbohydrates, Proteins, Fats, Vitamins & Minerals", "Balanced Diet & Deficiency Diseases"], c1: "Food contains nutrients needed for energy (carbs/fats), growth (proteins), and protection (vitamins/minerals), plus roughage and water.", ex1: "Vitamin C deficiency causes scurvy; iodine deficiency causes goitre.", rx1: "Eating rice/roti, dal, vegetables, and fruit for a balanced meal." },
          { title: "Sorting Materials into Groups", titleTe: "పదార్థాలను వర్గీకరించడం", sem: "Semester 1", sub1: ["Appearance, Hardness, Solubility", "Floating/Sinking & Transparency"], c1: "Materials are grouped by properties—transparent (glass), translucent (oiled paper), opaque (wood), soluble (salt), insoluble (sand).", ex1: "Steel is lustrous and hard; chalk is dull and brittle.", rx1: "Choosing transparent glass for windows and opaque wood for doors." },
          { title: "Separation of Substances", titleTe: "పదార్థాలను వేరు చేయడం", sem: "Semester 1", sub1: ["Handpicking, Threshing, Winnowing, Sieving", "Sedimentation, Decantation, Filtration, Evaporation"], c1: "Different mixtures need specific separation methods: winnowing uses wind to separate husk from grain; evaporation recovers salt from seawater.", ex1: "Straining tea leaves with a sieve is filtration.", rx1: "Salt pans along AP's coast evaporating seawater to make salt." },
          { title: "Getting to Know Plants", titleTe: "మొక్కల గురించి తెలుసుకుందాం", sem: "Semester 1", sub1: ["Herbs, Shrubs, Trees", "Roots (Tap vs Fibrous), Leaf Venation, Parts of Flower"], c1: "Explains leaf photosynthesis and transpiration, parallel vs reticulate venation, and flower parts (sepals, petals, stamens, pistil).", ex1: "Leaves with reticulate venation usually have taproots.", rx1: "Examining hibiscus flower petals, stamens, and pistil." },
          { title: "Body Movements", titleTe: "శరీర కదలికలు", sem: "Semester 1", sub1: ["Human Skeleton & Joints (Ball-and-Socket, Hinge, Pivot, Fixed)", "Gait of Animals (Earthworm, Snail, Bird, Fish, Snake)"], c1: "Bones and joints allow movement: shoulder has a ball-and-socket joint; knee/elbow have hinge joints; skull bones are fixed.", ex1: "Streamlined body shape helps fish swim smoothly in water.", rx1: "Bending your elbow (hinge) vs rotating your arm (ball-and-socket)." },
          { title: "The Living Organisms — Characteristics and Habitats", titleTe: "సజీవులు – లక్షణాలు మరియు ఆవాసాలు", sem: "Semester 1", sub1: ["Terrestrial & Aquatic Habitats", "Adaptation & Acclimatization", "Characteristics of Living Beings"], c1: "Living things grow, breathe, respond to stimuli, excrete, and reproduce. Adaptations help camels survive deserts and fish breathe via gills.", ex1: "Cactus leaves turn into spines to reduce water loss in deserts.", rx1: "Noticing lotus stems floating in village ponds." },
          { title: "Motion and Measurement of Distances", titleTe: "చలనం మరియు దూరాల కొలత", sem: "Semester 2", sub1: ["SI Unit of Length (Metre)", "Rectilinear, Circular & Periodic Motion"], c1: "Standard SI unit of length is the metre (1 m = 100 cm). Motion can be straight-line (rectilinear), circular, or repeating (periodic).", ex1: "A ceiling fan shows circular motion; a pendulum shows periodic motion.", rx1: "Measuring curved lines using a thread and a ruler." },
          { title: "Light, Shadows and Reflections", titleTe: "కాంతి, నీడలు మరియు పరావర్తనం", sem: "Semester 2", sub1: ["Luminous vs Non-Luminous Objects", "Pinhole Camera & Shadow Formation", "Mirrors & Reflection"], c1: "Light travels in a straight line. When an opaque object blocks light, a shadow forms on a screen. Plane mirrors reflect light to form images.", ex1: "A pinhole camera produces an inverted (upside-down) image.", rx1: "Seeing your reflection in a mirror or still water." },
          { title: "Electricity and Circuits", titleTe: "విద్యుత్ మరియు వలయాలు", sem: "Semester 2", sub1: ["Electric Cell, Bulb & Switch", "Closed vs Open Circuit", "Conductors & Insulators"], c1: "Current flows only in a closed circuit from positive to negative terminal. Conductors (copper) allow current; insulators (plastic, rubber) block it.", ex1: "Plastic coating on wires prevents electric shock.", rx1: "Seeing how a torch switch completes the circuit." },
          { title: "Fun with Magnets", titleTe: "అయస్కాంతాలతో వినోదం", sem: "Semester 2", sub1: ["Magnetic vs Non-Magnetic Materials", "North & South Poles", "Attraction, Repulsion & Magnetic Compass"], c1: "Magnets attract iron, nickel, and cobalt. A freely suspended magnet aligns North–South; like poles repel, unlike poles attract.", ex1: "North pole repels North pole; North pole attracts South pole.", rx1: "Using a magnetic compass to find directions and fridge magnets." },
          { title: "Air Around Us", titleTe: "మన చుట్టూ ఉన్న గాలి", sem: "Semester 2", sub1: ["Composition of Air (78% N₂, 21% O₂, CO₂, Water Vapour)", "Oxygen for Breathing & Burning"], c1: "Air is a mixture of gases—mainly Nitrogen (78%) and Oxygen (21%)—supporting life, combustion, and windmills.", ex1: "A candle covered by a glass jar goes out once oxygen is used up.", rx1: "Seeing windmills generate electricity and trees refreshing air." }
        ])
      },
      {
        id: "c6-social",
        name: "Social Studies",
        nameTe: "సాంఘిక శాస్త్రం - 6వ తరగతి",
        icon: "🌍",
        textbookTitle: "Social Studies - Class 6 (Semester 1 & 2)",
        textbookTitleTe: "సాంఘిక శాస్త్రం - 6 (సెమిస్టర్ 1 & 2)",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "Solar System, Globe, Maps, Landforms of AP, Early Civilisations, Kingdoms & Empires, Local Self Government, Culture & Equality.",
        descriptionTe: "సౌర కుటుంబం, ఆంధ్రప్రదేశ్ భూస్వరూపాలు, నాగరికతలు, స్థానిక ప్రభుత్వాలు మరియు సమానత్వం.",
        chapters: buildChapters(6, "Social Studies", "c6-soc", [
          { title: "Our Earth in the Solar System", titleTe: "సౌర కుటుంబంలో మన భూమి", sem: "Semester 1", sub1: ["Sun, 8 Planets, Moon & Asteroids", "Why Earth Supports Life"], c1: "Covers the Sun, eight planets in order, Earth's unique water and atmosphere, and stars/constellations.", ex1: "Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.", rx1: "Spotting the Pole Star (Dhruva Tara) in the night sky." },
          { title: "Globe – Model of the Earth", titleTe: "గ్లోబ్ – భూమి నమూనా", sem: "Semester 1", sub1: ["Latitudes (Equator, Tropics)", "Longitudes & Time Zones", "Rotation & Revolution"], c1: "Latitudes are horizontal parallels (0° Equator); longitudes are vertical meridians (0° Prime Meridian). Rotation causes day/night; revolution causes seasons.", ex1: "India lies in the Northern and Eastern Hemispheres.", rx1: "Spinning a classroom globe to locate India and Andhra Pradesh." },
          { title: "Maps", titleTe: "పటాలు (మ్యాప్స్)", sem: "Semester 1", sub1: ["Physical, Political & Thematic Maps", "Scale, Directions & Conventional Symbols"], c1: "Maps flatten Earth onto paper using three key components: distance (scale), direction (compass), and conventional symbols.", ex1: "Blue shows water bodies, green shows plains, brown shows mountains.", rx1: "Using map symbols to find railway stations and rivers in AP." },
          { title: "Land Forms – Andhra Pradesh", titleTe: "ఆంధ్రప్రదేశ్ భూస్వరూపాలు", sem: "Semester 1", sub1: ["Mountains, Plateaus & Coastal Plains of AP", "Godavari & Krishna Deltas"], c1: "Explores Andhra Pradesh's three major landforms: Eastern Ghats/hills, Rayalaseema/Deccan plateau, and fertile Coastal Plains & deltas.", ex1: "Godavari and Krishna deltas are called the 'Rice Bowl of Andhra Pradesh'.", rx1: "Identifying whether your home district lies in coastal plains, plateau, or hills." },
          { title: "Early Life to Settled Life", titleTe: "ఆదిమ జీవనం నుండి స్థిర జీవనం వరకు", sem: "Semester 1", sub1: ["Hunter-Gatherers & Stone Tools", "Discovery of Fire & Domestication of Plants/Animals"], c1: "Traces how early humans moved from nomadic hunting-gathering to farming, pottery, and settled villages.", ex1: "Bhimbetka & Kurnool caves (Belum/Billasurgam) preserve prehistoric evidence.", rx1: "Appreciating how farming enabled permanent villages." },
          { title: "Early Civilisations", titleTe: "తొలి నాగరికతలు", sem: "Semester 1", sub1: ["Indus Valley (Harappan) Town Planning", "Mesopotamian & Egyptian Civilisations"], c1: "Describes Harappa and Mohenjo-daro's grid streets, brick drainage, Great Bath, weights, seals, and trade.", ex1: "Harappan cities had covered brick drains along every street.", rx1: "Comparing ancient drainage systems with modern town sanitation." },
          { title: "Emergence of Kingdoms and Republics", titleTe: "రాజ్యాలు మరియు గణతంత్రాల ఆవిర్భావం", sem: "Semester 2", sub1: ["Janapadas & 16 Mahajanapadas", "Buddhism & Jainism"], c1: "Explains how small tribes grew into Janapadas and Mahajanapadas (Magadha, Vajji republic) alongside Buddha and Mahavira's teachings.", ex1: "Vajji was ruled by a Sangha (early republic council).", rx1: "Learning values of non-violence (Ahimsa) and truthfulness." },
          { title: "Kingdoms and Empires", titleTe: "రాజ్యాలు మరియు సామ్రాజ్యాలు", sem: "Semester 2", sub1: ["Mauryan Empire & Ashoka's Dhamma", "Satavahanas & Amaravati Stupa"], c1: "Covers Chandragupta Maurya, Emperor Ashoka's message of peace, and the Satavahana dynasty in Andhra (capital Amaravati/Dhanyakataka).", ex1: "Ashoka's Lion Capital at Sarnath is India's National Emblem.", rx1: "Learning about Amaravati's ancient Buddhist heritage." },
          { title: "Government", titleTe: "ప్రభుత్వం", sem: "Semester 2", sub1: ["Need for Government", "Levels (Local, State, National) & Types (Democracy vs Monarchy)"], c1: "Explains why countries need laws and governments, and why democracy gives citizens power through voting.", ex1: "Universal Adult Franchise gives every citizen aged 18+ one equal vote.", rx1: "Understanding why school rules and traffic laws keep everyone safe." },
          { title: "Local Self Government", titleTe: "స్థానిక స్వపరిపాలన", sem: "Semester 2", sub1: ["Gram Sabha & Gram Panchayat", "Mandal/Zilla Parishad & Municipalities"], c1: "Shows how rural citizens solve local problems through Gram Sabha and Panchayats, and urban areas through Municipalities.", ex1: "Every adult voter in a village is a member of the Gram Sabha.", rx1: "Observing Panchayat water supply and streetlight maintenance." },
          { title: "Indian Culture, Languages and Religions", titleTe: "భారతీయ సంస్కృతి, భాషలు మరియు మతాలు", sem: "Semester 2", sub1: ["Unity in Diversity", "Languages, Festivals, Classical Arts & Heritage"], c1: "Celebrates India's rich diversity of languages, food, clothes, religions, and shared constitutional unity.", ex1: "22 scheduled languages including Telugu are recognized in the Constitution.", rx1: "Respecting classmates' diverse traditions and festivals." },
          { title: "Towards Equality", titleTe: "సమానత్వం వైపు", sem: "Semester 2", sub1: ["Prejudice, Stereotypes & Discrimination", "Constitutional Equality (Dr. B.R. Ambedkar)"], c1: "Distinguishes healthy diversity from unfair discrimination and explains how our Constitution guarantees equality to all.", ex1: "Article 15 forbids discrimination based on religion, caste, sex, or birthplace.", rx1: "Treating every classmate equally in games and group study." }
        ])
      }
    ]
  };

  /* ========================================================================
     CLASS 7 — AP SCERT OFFICIAL CURRICULUM
     Subjects: Telugu (తెలుగు బాట - 7), Hindi (Lahar - 2), English,
               Mathematics, General Science, Social Studies
     ======================================================================== */
  AP_SCERT_SYLLABUS[7] = {
    grade: 7,
    stage: "Middle Stage (Class 7)",
    stageTe: "మాధ్యమిక దశ (7వ తరగతి)",
    board: "AP SCERT (Andhra Pradesh State Board)",
    academicYear: "2024–25 / 2025–26",
    subjects: [
      {
        id: "c7-telugu",
        name: "Telugu",
        nameTe: "తెలుగు బాట - 7",
        forceTelugu: true,
        icon: "🪶",
        textbookTitle: "తెలుగు బాట - 7 (Semester 1 & 2)",
        textbookTitleTe: "తెలుగు బాట - 7",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "అక్షరం, మాయాకంబళి, చిన్ని శిశువు, మర్రిచెట్టు, పద్య పరిమళం, కప్పతల్లి పెళ్ళి, ఎద, హితోక్తులు, స్ఫూర్తిప్రదాతలు.",
        descriptionTe: "తెలుగు బాట - 7 పాఠాలు, పద్యాలు మరియు వ్యాకరణం.",
        chapters: buildChapters(7, "Telugu", "c7-tel", [
          { title: "అక్షరం (The Letter)", titleTe: "అక్షరం", sem: "Semester 1", sub1: ["అక్షర జ్ఞానం విలువ", "కవితా భావం"], sub2: ["సవర్ణదీర్ఘ సంధి"], c1: "Celebrates the power of letters and literacy in enlightening human life.", ex1: "అక్షరం మన అజ్ఞానాన్ని తొలగించే దీపం.", rx1: "Helping younger siblings learn to read." },
          { title: "మాయాకంబళి (The Magic Blanket)", titleTe: "మాయాకంబళి", sem: "Semester 1", sub1: ["జానపద కథ", "దురాశ – సమయస్ఫూర్తి"], sub2: ["గుణ సంధి"], c1: "A lively folk tale illustrating cleverness over greed.", ex1: "రామ + ఈశ్వరుడు = రామేశ్వరుడు (గుణ సంధి).", rx1: "Thinking wisely instead of believing false promises." },
          { title: "చిన్ని శిశువు (Little Infant)", titleTe: "చిన్ని శిశువు", sem: "Semester 1", sub1: ["అన్నమయ్య కీర్తన", "వాత్సల్య భక్తి"], sub2: ["తెలుగు పద సంపద"], c1: "Introduces Saint Annamacharya's melodious Telugu Keerthana celebrating innocence and devotion.", ex1: "తాళ్ళపాక అన్నమాచార్యులు ఆంధ్రప్రదేశ్ కడప జిల్లాకు చెందిన వాగ్గేయకారుడు.", rx1: "Listening to classical Annamayya keertanalu." },
          { title: "మర్రిచెట్టు (The Banyan Tree)", titleTe: "మర్రిచెట్టు", sem: "Semester 1", sub1: ["పర్యావరణ స్పృహ", "చెట్ల ఆవశ్యకత"], sub2: ["ద్వంద్వ సమాసం"], c1: "Highlights how ancient banyan trees shelter birds, cool the air, and teach generosity.", ex1: "తిమ్మమ్మ మర్రిమాను (అనంతపురం) ప్రపంచ ప్రసిద్ధ మర్రిచెట్టు.", rx1: "Protecting old shade trees in villages and schools." },
          { title: "పద్య పరిమళం (Fragrance of Poetry)", titleTe: "పద్య పరిమళం", sem: "Semester 1", sub1: ["శతక పద్యాలు", "చదువు & వినయం"], sub2: ["భావ రచన"], c1: "Selected Telugu sataka verses teaching humility, self-control, and lifelong learning.", ex1: "విద్య వల్ల వినయం వస్తుంది.", rx1: "Practicing polite speech in debates." },
          { title: "కప్పతల్లి పెళ్ళి (Frog Mother's Wedding)", titleTe: "కప్పతల్లి పెళ్ళి", sem: "Semester 2", sub1: ["ఆంధ్ర జానపద ఆచారం", "వర్షాల కోసం ప్రార్థన"], sub2: ["పల్లె సంస్కృతి"], c1: "Explores rural folk songs and traditions connected with monsoon rains and farming.", ex1: "రైతులకు వర్షం ఎంత ముఖ్యమో తెలుసుకోవడం.", rx1: "Respecting agricultural seasons and folk heritage." },
          { title: "ఎద (Heart / Conscience)", titleTe: "ఎద", sem: "Semester 2", sub1: ["మానవత్వం & కరుణ", "కవితా విశ్లేషణ"], sub2: ["అలంకారాలు పరిచయం"], c1: "Focuses on empathy, kindness, and listening to one's conscience.", ex1: "ఇతరుల బాధను అర్థం చేసుకుని సహాయం చేయడం.", rx1: "Volunteering in school charity drives." },
          { title: "హితోక్తులు (Wise Sayings)", titleTe: "హితోక్తులు", sem: "Semester 2", sub1: ["నీతి సూక్తులు", "సందర్భ వాక్యాలు"], sub2: ["సంధి – సమాస అభ్యాసం"], c1: "Short moral maxims guiding wise speech, time management, and perseverance.", ex1: "సమయం ఎవరి కోసం ఆగదు; సద్వినియోగం చేసుకోవాలి.", rx1: "Using study time without procrastination." },
          { title: "ప్రియ మిత్రునికి… (To a Dear Friend…)", titleTe: "ప్రియ మిత్రునికి…", sem: "Semester 2", sub1: ["లేఖా రచన", "సాహిత్య – పర్యాటక విశేషాలు"], sub2: ["లేఖ భాగాలు"], c1: "Teaches formal and friendly letter writing in clear, expressive Telugu.", ex1: "స్థలం, తేదీ, సంబోధన, విషయం, ముగింపు.", rx1: "Writing a Telugu letter to a friend describing your town." },
          { title: "స్ఫూర్తిప్రదాతలు (Inspirational Icons)", titleTe: "స్ఫూర్తిప్రదాతలు", sem: "Semester 2", sub1: ["ప్రముఖుల జీవితాలు", "విజ్ఞాన & సామాజిక సేవ"], sub2: ["ఉపవాచకం సమీక్ష"], c1: "Profiles inspiring leaders, scientists, and social servants who overcame obstacles.", ex1: "కష్టపడి చదివి దేశానికి సేవ చేసిన మహనీయులు.", rx1: "Setting personal academic and service goals." }
        ])
      },
      {
        id: "c7-hindi",
        name: "Hindi",
        nameHi: "हिन्दी लहर - २ (कक्षा 7)",
        nameTe: "हिन्दी लहर - २ (कक्षा 7)",
        forceHindi: true,
        icon: "📝",
        textbookTitle: "हिन्दी लहर - २ (एपी एससीईआरटी सेमेस्टर १ एवं २)",
        textbookTitleHi: "हिन्दी लहर - २ (एपी एससीईआरटी सेमेस्टर १ एवं २)",
        textbookTitleTe: "हिन्दी लहर - २ (एपी एससीईआरटी सेमेस्टर १ एवं २)",
        edition: "एपी एससीईआरटी आधिकारिक पाठ्यपुस्तक",
        editionHi: "एपी एससीईआरटी आधिकारिक पाठ्यपुस्तक",
        verified: true,
        description: "ज्ञान हम को दीजिए, होशियार कौआ, आदिवासी नृत्य धिंसा, कोयल, कबीर की वाणी, कोंडापल्ली की यात्रा, पत्र लेखन एवं व्याकरण।",
        descriptionHi: "ज्ञान हम को दीजिए, होशियार कौआ, आदिवासी नृत्य धिंसा, कोयल, कबीर की वाणी, कोंडापल्ली की यात्रा, पत्र लेखन एवं व्याकरण।",
        descriptionTe: "ज्ञान हम को दीजिए, होशियार कौआ, आदिवासी नृत्य धिंसा, कोयल, कबीर की वाणी, कोंडापल्ली की यात्रा, पत्र लेखन एवं व्याकरण।",
        chapters: buildChapters(7, "Hindi", "c7-hin", [
          {
            title: "ज्ञान हम को दीजिए",
            titleTe: "ज्ञान हम को दीजिए",
            sem: "Semester 1",
            sub1: ["प्रार्थना कविता", "सद्गुण और ज्ञान"],
            c1: "इस प्रार्थना कविता में विद्यार्थी ईश्वर से ज्ञान, सत्य और दयालुता का वरदान माँगते हैं ताकि वे दूसरों की सेवा कर सकें।",
            ex1: "असत्य से दूर रहकर सदैव सत्य और सेवा के मार्ग पर चलना।",
            rx1: "प्रातःकालीन विद्यालय प्रार्थना सभा में सद्गुणों का संकल्प लेना।"
          },
          {
            title: "होशियार कौआ",
            titleTe: "होशियार कौआ",
            sem: "Semester 1",
            sub1: ["बुद्धिमत्ता और तर्क", "चतुर कथा"],
            c1: "यह रोचक कथा सिखाती है कि सूक्ष्म अवलोकन और बुद्धिमानी से कठिन से कठिन समस्या को भी क्रमबद्ध ढंग से सुलझाया जा सकता है।",
            ex1: "धैर्य और निरंतर प्रयास से असंभव लगने वाला कार्य भी संभव हो जाता है।",
            rx1: "विज्ञान के प्रयोगों और दैनिक जीवन की समस्याओं का रचनात्मक समाधान खोजना।"
          },
          {
            title: "आदिवासी नृत्य धिंसा",
            titleTe: "आदिवासी नृत्य धिंसा",
            sem: "Semester 1",
            sub1: ["अराकू घाटी की संस्कृति", "आंध्र प्रदेश का लोकनृत्य"],
            c1: "यह पाठ आंध्र प्रदेश की सुंदर अराकू घाटी के आदिवासी समुदायों के उल्लासपूर्ण पारंपरिक समूह नृत्य 'धिंसा' और उनकी संस्कृति का परिचय देता है।",
            ex1: "धिंसा नृत्य सामाजिक एकता, उत्सव और प्रकृति प्रेम का प्रतीक है।",
            rx1: "आंध्र प्रदेश की जनजातीय विरासत और अराकू घाटी की लोक परंपराओं को जानना।"
          },
          {
            title: "हम नन्हें बच्चे",
            titleTe: "हम नन्हें बच्चे",
            sem: "Semester 1",
            sub1: ["बाल उत्साह कविता", "देश सेवा"],
            c1: "यह कविता नन्हे बच्चों के असीम साहस, दृढ़ निश्चय और देश का उज्ज्वल भविष्य गढ़ने की भावना को अभिव्यक्त करती है।",
            ex1: "नन्हे कदमों और बड़े संकल्प के साथ अपने लक्ष्य की ओर बढ़ना।",
            rx1: "विद्यालय की साहित्यिक, सांस्कृतिक और सेवा गतिविधियों में उत्साहपूर्वक भाग लेना।"
          },
          {
            title: "ईमानदारी का फल",
            titleTe: "ईमानदारी का फल",
            sem: "Semester 1",
            sub1: ["ईमानदारी की कहानी", "नैतिक मूल्य"],
            c1: "यह शिक्षाप्रद कहानी दर्शाती है कि सच्चाई और ईमानदारी के मार्ग पर चलने से व्यक्ति को समाज में स्थायी सम्मान और उचित पुरस्कार प्राप्त होता है।",
            ex1: "सत्य बोलने वाला और ईमानदार व्यक्ति हर परिस्थिति में आदर पाता है।",
            rx1: "विद्यालय या रास्ते में मिली किसी खोई हुई वस्तु को उसके सही स्वामी तक लौटाना।"
          },
          {
            title: "पत्र लेखन",
            titleTe: "पत्र लेखन",
            sem: "Semester 1",
            sub1: ["अनौपचारिक और औपचारिक पत्र", "प्रारूप और भाषा"],
            c1: "यह पाठ हिंदी में व्यक्तिगत मित्रों, सगे-संबंधियों तथा प्रधानाध्यापक को स्पष्ट और शिष्ट भाषा में पत्र लिखने की विधि सिखाता है।",
            ex1: "अस्वस्थ होने पर प्रधानाध्यापक जी को अवकाश हेतु स्वच्छ प्रार्थना-पत्र लिखना।",
            rx1: "परिवारजनों को कुशल-क्षेम पत्र या विद्यालय हेतु आवेदन-पत्र स्वयं शुद्ध हिंदी में लिखना।"
          },
          {
            title: "कोयल",
            titleTe: "कोयल",
            sem: "Semester 2",
            sub1: ["मीठी वाणी का महत्व", "प्रकृति चित्रण"],
            c1: "कोयल के मधुर स्वर के उदाहरण से यह कविता सिखाती है कि विनम्र, मीठी और स्नेहपूर्ण बोली सभी का मन जीत लेती है।",
            ex1: "कोयल की तरह मीठी बोली बोलने वाला व्यक्ति सबको प्रिय लगता है।",
            rx1: "सहपाठियों, शिक्षकों और बड़ों से सदैव विनम्र व मधुर वाणी में बात करना।"
          },
          {
            title: "आओ हिन्दी सीखें",
            titleTe: "आओ हिन्दी सीखें",
            sem: "Semester 2",
            sub1: ["संवाद और शब्द भंडार", "सरल वाक्य अभ्यास"],
            c1: "यह पाठ छोटे-छोटे संवादों और उपयोगी दैनिक वाक्यों के माध्यम से सहज हिंदी बोलचाल का अभ्यास कराता है।",
            ex1: "आप कैसे हैं? — मैं बिल्कुल ठीक हूँ, धन्यवाद।",
            rx1: "विद्यालय और यात्रा के समय सरल हिंदी अभिवादन एवं संवाद का अभ्यास करना।"
          },
          {
            title: "साहसी बालक",
            titleTe: "साहसी बालक",
            sem: "Semester 2",
            sub1: ["साहस और सतर्कता", "कहानी विश्लेषण"],
            c1: "एक साहसी बालक की यह कथा दिखाती है कि समय पर दिखाई गई सूझबूझ और निडरता बड़ी दुर्घटना को भी रोक सकती है।",
            ex1: "संकट के समय घबराए बिना तुरंत विवेकपूर्ण निर्णय लेना ही सच्ची बहादुरी है।",
            rx1: "सड़क पार करते समय या रेलवे फाटक के पास सदैव सतर्क और सजग रहना।"
          },
          {
            title: "कबीर की वाणी",
            titleTe: "कबीर की वाणी",
            sem: "Semester 2",
            sub1: ["कबीर के दोहे", "मधुर वचन व परिश्रम"],
            c1: "संत कबीरदास के ये कालजयी दोहे मीठे वचन बोलने, अहंकार त्यागने और अच्छे कार्य को कल पर न टालने की शिक्षा देते हैं।",
            ex1: "ऐसी वाणी बोलिए मन का आपा खोय — तथा काल करे सो आज कर।",
            rx1: "आज का अध्ययन कार्य कल पर न टालकर आज ही समय पर पूरा करना।"
          },
          {
            title: "सफलता का मंत्र",
            titleTe: "सफलता का मंत्र",
            sem: "Semester 2",
            sub1: ["समय प्रबंधन और परिश्रम", "आत्मविश्वास"],
            c1: "यह पाठ स्पष्ट करता है कि स्पष्ट लक्ष्य, नियमित अभ्यास और अपनी गलतियों से सीखने की प्रवृत्ति ही सफलता का सच्चा मंत्र है।",
            ex1: "निरंतर परिश्रम और अनुशासन से कठिन विषय भी सरल बन जाते हैं।",
            rx1: "दैनिक अध्ययन और विश्राम के लिए संतुलित समय-सारणी बनाकर उसका पालन करना।"
          },
          {
            title: "कोंडापल्ली की यात्रा",
            titleTe: "कोंडापल्ली की यात्रा",
            sem: "Semester 2",
            sub1: ["आंध्र प्रदेश का प्रसिद्ध स्थान", "कोंडापल्ली खिलौने व किला"],
            c1: "यह यात्रा-वृत्तांत आंध्र प्रदेश के प्रसिद्ध कोंडापल्ली किले और टेल्ला पोनिकी की हल्की लकड़ी से बने विश्वप्रसिद्ध पर्यावरण-अनुकूल खिलौनों का वर्णन करता है।",
            ex1: "कोंडापल्ली के हस्तनिर्मित टेल्ला पोनिकी लकड़ी के रंग-बिरंगे खिलौने अत्यंत प्रसिद्ध हैं।",
            rx1: "आंध्र प्रदेश की भौगोलिक पहचान प्राप्त पारंपरिक हस्तशिल्प कलाओं का सम्मान करना।"
          }
        ])
      },
      {
        id: "c7-english",
        name: "English",
        nameTe: "ఆంగ్ల భాష - 7వ తరగతి",
        icon: "📖",
        textbookTitle: "English Reader - Class 7 (AP SCERT)",
        textbookTitleTe: "ఇంగ్లీష్ - 7వ తరగతి",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "Three Questions, A Gift of Chappals, Gopal and the Hilsa Fish, Quality, Expert Detectives, and grammar skills.",
        descriptionTe: "పాఠాలు, వ్యాకరణం మరియు రచనా నైపుణ్యాలు.",
        chapters: buildChapters(7, "English", "c7-eng", [
          { title: "Three Questions", titleTe: "మూడు ప్రశ్నలు", sem: "Semester 1", sub1: ["Leo Tolstoy's Story", "Present Moment & Service"], c1: "A king learns that the best time is NOW, the most important person is whoever you are with, and the most important work is doing good.", ex1: "Helping a wounded stranger saves the king's own life.", rx1: "Focusing fully on the person and task right in front of you." },
          { title: "A Gift of Chappals", titleTe: "చెప్పుల బహుమతి", sem: "Semester 1", sub1: ["Compassion & Children's View", "If-Clauses"], c1: "Children impulsively gift their music master's chappals to a barefoot beggar, showing pure empathy.", ex1: "If you help someone gently, kindness spreads.", rx1: "Donating usable shoes or clothes through proper family guidance." },
          { title: "Gopal and the Hilsa Fish", titleTe: "గోపాల్ మరియు హిల్సా చేప", sem: "Semester 1", sub1: ["Wit & Comic Strip Format", "Reported Speech"], c1: "Gopal wins a royal bet to bring a Hilsa fish to the palace without anyone talking about it—by dressing amusingly.", ex1: "Reported speech: The king asked Gopal why he looked so strange.", rx1: "Understanding how comic panels tell a story concisely." },
          { title: "The Ashes That Made Trees Bloom", titleTe: "చెట్లను పూయించిన బూడిద", sem: "Semester 1", sub1: ["Japanese Tale of Kindness", "Greed vs Goodness"], c1: "An honest elderly couple who love their pet dog are blessed, while greedy neighbours fail when copying them.", ex1: "Kindness brings joy; greed brings disappointment.", rx1: "Caring gently for animals and plants." },
          { title: "Quality", titleTe: "నాణ్యత (గెస్లర్ సోదరులు)", sem: "Semester 2", sub1: ["John Galsworthy's Story", "Craftsmanship & Integrity"], c1: "Mr. Gessler makes durable, artistic boots with total dedication, highlighting pride in honest craftsmanship.", ex1: "True quality comes from patience and skill.", rx1: "Doing neat, careful schoolwork rather than rushing." },
          { title: "Expert Detectives", titleTe: "నిపుణులైన డిటెక్టివ్‌లు", sem: "Semester 2", sub1: ["Observation vs Jumping to Conclusions", "Prefix/Suffix Vocabulary"], c1: "Nishad and Maya investigate a quiet neighbour, learning not to judge someone solely by appearances.", ex1: "Facts matter more than hasty guesses.", rx1: "Being friendly and avoiding unfair rumours." },
          { title: "The Invention of Vita-Wonk", titleTe: "వీటా-వాంక్ ఆవిష్కరణ", sem: "Semester 2", sub1: ["Roald Dahl's Imagination", "Creative Writing"], c1: "Mr. Willy Wonka invents an imaginative potion to make things older, blending humour with oldest living trees.", ex1: "Bristlecone pine trees live for thousands of years.", rx1: "Writing imaginative science stories." },
          { title: "A Homage to Our Brave Soldiers", titleTe: "మన వీర సైనికులకు నివాళి", sem: "Semester 2", sub1: ["Patriotism & National War Memorial", "Letter Writing"], c1: "Two friends exchange letters honouring India's brave soldiers and the National War Memorial.", ex1: "Formal vs informal letter structure.", rx1: "Remembering armed forces' sacrifices on Republic Day." }
        ])
      },
      {
        id: "c7-math",
        name: "Mathematics",
        nameTe: "గణితం - 7వ తరగతి",
        icon: "📐",
        textbookTitle: "Mathematics - Class 7 (Semester 1 & 2)",
        textbookTitleTe: "గణితం - 7 (సెమిస్టర్ 1 & 2)",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "Integers, fractions & decimals, data handling, simple equations, lines & angles, triangles, percentages, rational numbers, area/perimeter, algebra, and exponents.",
        descriptionTe: "పూర్ణ సంఖ్యలు, భిన్నాలు, సరళ సమీకరణాలు, త్రిభుజాలు, బీజగణితం మరియు ఘాతాంకాలు.",
        chapters: buildChapters(7, "Mathematics", "c7-math", [
          { title: "Integers", titleTe: "పూర్ణ సంఖ్యలు", sem: "Semester 1", sub1: ["Multiplication & Division of Integers", "Sign Rules & Properties"], c1: "Same signs multiply/divide to positive (+); opposite signs give negative (-). E.g. (-3) × (-4) = +12; (-3) × 4 = -12.", ex1: "(-20) ÷ 4 = -5; (-20) ÷ (-4) = +5.", rx1: "Calculating submarine depth changes below sea level." },
          { title: "Fractions and Decimals", titleTe: "భిన్నాలు మరియు దశాంశాలు", sem: "Semester 1", sub1: ["Multiplying & Dividing Fractions", "Decimal Multiplication & Division"], c1: "To multiply fractions, multiply numerators and denominators. To divide, multiply by the reciprocal. Decimal shifts track powers of 10.", ex1: "(2/3) ÷ (4/5) = (2/3) × (5/4) = 10/12 = 5/6.", rx1: "Dividing 2.5 kg of sweets into 0.25 kg packets (10 packets)." },
          { title: "Data Handling", titleTe: "దత్తాంశ నిర్వహణ", sem: "Semester 1", sub1: ["Arithmetic Mean, Median & Mode", "Double Bar Graphs"], c1: "Mean = sum of observations / count; Mode = most frequent value; Median = middle value after sorting.", ex1: "For 2, 4, 4, 6, 9: Mean = 5, Mode = 4, Median = 4.", rx1: "Comparing Term 1 and Term 2 marks using a double bar graph." },
          { title: "Simple Equations", titleTe: "సరళ సమీకరణాలు", sem: "Semester 1", sub1: ["Setting Up Equations", "Transposition Method"], c1: "An equation stays balanced if the same operation is done on both sides. Transposing moves a term to the other side with opposite operation.", ex1: "3x + 5 = 20 → 3x = 15 → x = 5.", rx1: "Finding an unknown number in age or money puzzles." },
          { title: "Lines and Angles", titleTe: "రేఖలు మరియు కోణాలు", sem: "Semester 1", sub1: ["Complementary (90°) & Supplementary (180°) Angles", "Vertically Opposite Angles & Transversal Parallel Lines"], c1: "When a transversal cuts two parallel lines, corresponding angles and alternate interior angles are equal.", ex1: "Complement of 35° is 55°; supplement of 110° is 70°.", rx1: "Spotting alternate angles on window grilles and zebra crossings." },
          { title: "The Triangle and its Properties", titleTe: "త్రిభుజం మరియు దాని ధర్మాలు", sem: "Semester 1", sub1: ["Angle Sum Property (180°)", "Exterior Angle Property", "Pythagoras Property (a² + b² = c²)"], c1: "Sum of three interior angles of any triangle is 180°. In a right triangle, hypotenuse² = base² + height².", ex1: "A ladder 5 m long placed 3 m from a wall reaches √(25 - 9) = 4 m high.", rx1: "Using triangular trusses in bridges and roof supports for strength." },
          { title: "Comparing Quantities", titleTe: "రాశులను పోల్చడం", sem: "Semester 2", sub1: ["Percentages (%)", "Profit & Loss %", "Simple Interest (SI = PTR/100)"], c1: "Percent means 'per hundred'. Simple Interest SI = (P × T × R) / 100.", ex1: "SI on ₹1000 for 2 years at 5% = (1000 × 2 × 5)/100 = ₹100.", rx1: "Calculating festival discounts and bank interest." },
          { title: "Rational Numbers", titleTe: "అకరణీయ సంఖ్యలు", sem: "Semester 2", sub1: ["Definition (p/q, q ≠ 0)", "Standard Form & Operations"], c1: "Rational numbers include all integers and fractions written as p/q with q ≠ 0, positive or negative.", ex1: "-3/4 + 1/2 = -3/4 + 2/4 = -1/4.", rx1: "Representing fractional gains and losses." },
          { title: "Perimeter and Area", titleTe: "చుట్టుకొలత మరియు వైశాల్యం", sem: "Semester 2", sub1: ["Area of Parallelogram (b × h) & Triangle (½ × b × h)", "Circumference (2πr) & Area of Circle (πr²)"], c1: "Parallelogram Area = base × height; Triangle Area = ½ × base × height; Circle Circumference = 2πr; Circle Area = πr².", ex1: "For r = 7 cm (π ≈ 22/7): Circumference = 44 cm, Area = 154 cm².", rx1: "Measuring round plates, bicycle wheels, and triangular garden beds." },
          { title: "Algebraic Expressions", titleTe: "బీజీయ సమాసాలు", sem: "Semester 2", sub1: ["Terms, Coefficients & Like/Unlike Terms", "Monomials, Binomials, Trinomials", "Adding & Subtracting Expressions"], c1: "Only like terms (same variables with same powers) can be combined by adding/subtracting their numerical coefficients.", ex1: "(3x + 5y) + (2x - y) = 5x + 4y.", rx1: "Grouping apples and bananas separately when totaling baskets." },
          { title: "Exponents and Powers", titleTe: "ఘాతాలు మరియు ఘాతాంకాలు", sem: "Semester 2", sub1: ["Base & Exponent (aᵐ)", "Laws of Exponents & Standard Form"], c1: "Exponents show repeated multiplication: aᵐ × aⁿ = aᵐ⁺ⁿ, aᵐ ÷ aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐⁿ, a⁰ = 1.", ex1: "2³ × 2² = 2⁵ = 32; 3,00,000 = 3 × 10⁵.", rx1: "Writing huge astronomical distances cleanly in scientific notation." },
          { title: "Symmetry", titleTe: "సౌష్టవం", sem: "Semester 2", sub1: ["Line Symmetry", "Rotational Symmetry (Order & Angle)"], c1: "Line symmetry folds figures into matching halves; rotational symmetry repeats identical appearance when turned around a centre.", ex1: "A square has 4 lines of symmetry and rotational symmetry of order 4 (90°).", rx1: "Traditional Andhra muggulu and ceiling fans." },
          { title: "Visualising Solid Shapes", titleTe: "ఘన ఆకారాలను దృశ్యమానం చేయడం", sem: "Semester 2", sub1: ["Nets of 3D Shapes", "Isometric Sketches & Views (Top, Front, Side)"], c1: "A net is a 2D flat pattern that folds into a 3D solid like a cube, cuboid, cylinder, or pyramid.", ex1: "6 connected squares in a 'T' or cross layout fold into a cube.", rx1: "Unfolding cardboard cereal or medicine boxes." }
        ])
      },
      {
        id: "c7-science",
        name: "General Science",
        nameTe: "సామాన్య శాస్త్రం - 7వ తరగతి",
        icon: "🔬",
        textbookTitle: "General Science - Class 7 (Semester 1 & 2)",
        textbookTitleTe: "సామాన్య శాస్త్రం - 7 (సెమిస్టర్ 1 & 2)",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "Nutrition, heat, acids & bases, physical/chemical changes, respiration, transportation, plant reproduction, motion & time, electricity, light, forests, and wastewater.",
        descriptionTe: "పోషణ, ఉష్ణం, ఆమ్లాలు-క్షారాలు, శ్వాసక్రియ, రక్త ప్రసరణ, చలనం, విద్యుత్ మరియు కాంతి.",
        chapters: buildChapters(7, "General Science", "c7-sci", [
          { title: "Nutrition in Plants", titleTe: "మొక్కలలో పోషణ", sem: "Semester 1", sub1: ["Photosynthesis & Chlorophyll", "Parasitic (Cuscuta), Insectivorous & Saprotrophic Plants"], c1: "Autotrophs (green plants) make food via photosynthesis: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. Rhizobium bacteria fix nitrogen in leguminous roots.", ex1: "Pitcher plant traps insects for nitrogen; mushrooms are saprotrophs.", rx1: "Farmers growing pulses to enrich soil nitrogen naturally." },
          { title: "Nutrition in Animals", titleTe: "జంతువులలో పోషణ", sem: "Semester 1", sub1: ["Human Digestive System", "Digestion in Ruminants & Amoeba"], c1: "Digestion breaks complex food into simple soluble nutrients through mouth, oesophagus, stomach, small intestine (absorption via villi), and large intestine.", ex1: "Saliva converts starch into sugar while chewing.", rx1: "Chewing food properly and brushing teeth to avoid tooth decay." },
          { title: "Heat", titleTe: "ఉష్ణం", sem: "Semester 1", sub1: ["Clinical & Laboratory Thermometers", "Conduction, Convection & Radiation", "Sea Breeze & Land Breeze"], c1: "Heat flows from hotter to colder objects via conduction (solids), convection (liquids/gases), and radiation (needs no medium, e.g., sunlight).", ex1: "Normal human body temperature is 37°C (98.6°F).", rx1: "Metal pan handle heats by conduction; coastal sea breezes cool AP beaches by convection." },
          { title: "Acids, Bases and Salts", titleTe: "ఆమ్లాలు, క్షారాలు మరియు లవణాలు", sem: "Semester 1", sub1: ["Natural Indicators (Litmus, Turmeric, China Rose)", "Neutralisation Reaction"], c1: "Acids taste sour and turn blue litmus red; bases feel soapy and turn red litmus blue. Acid + Base → Salt + Water + Heat (neutralisation).", ex1: "Lemon juice (citric acid) vs soap/baking soda (base).", rx1: "Rubbing baking soda on an ant sting neutralises formic acid." },
          { title: "Physical and Chemical Changes", titleTe: "భౌతిక మరియు రసాయన మార్పులు", sem: "Semester 1", sub1: ["Reversible Physical Changes", "Irreversible Chemical Reactions & Rusting"], c1: "Physical changes alter shape/state without forming new substances (melting ice). Chemical changes create new substances (rusting iron, burning magnesium).", ex1: "Galvanisation coats iron with zinc to prevent rusting.", rx1: "Souring of milk into curd is a chemical change." },
          { title: "Respiration in Organisms", titleTe: "జీవులలో శ్వాసక్రియ", sem: "Semester 1", sub1: ["Aerobic vs Anaerobic Respiration", "Breathing Mechanism (Diaphragm & Ribs)", "Gills, Spiracles & Skin Breathing"], c1: "Cellular respiration releases energy from glucose. Inhalation expands chest as diaphragm moves down; exhalation pushes CO₂-rich air out.", ex1: "Yeast performs anaerobic respiration producing alcohol and CO₂.", rx1: "Fast breathing during running supplies extra oxygen to muscles." },
          { title: "Transportation in Animals and Plants", titleTe: "జంతువులు మరియు మొక్కలలో రవాణా", sem: "Semester 2", sub1: ["Blood (RBC, WBC, Platelets), Heart & Blood Vessels", "Human Excretory System (Kidneys)", "Xylem & Phloem in Plants"], c1: "Arteries carry oxygen-rich blood away from the heart; veins return blood. In plants, xylem transports water upward and phloem transports food.", ex1: "Haemoglobin in RBC carries oxygen; platelets help blood clot.", rx1: "Drinking plenty of water keeps kidneys healthy." },
          { title: "Reproduction in Plants", titleTe: "మొక్కలలో ప్రత్యుత్పత్తి", sem: "Semester 2", sub1: ["Asexual (Budding, Fragmentation, Spore, Vegetative)", "Pollination, Fertilisation & Seed Dispersal"], c1: "Asexual reproduction produces identical offspring from stems/roots/spores. Sexual reproduction joins pollen and ovule to form seeds.", ex1: "Potato eyes grow into new plants; wind disperses winged seeds.", rx1: "Bees pollinating mango and sunflower blossoms." },
          { title: "Motion and Time", titleTe: "చలనం మరియు కాలం", sem: "Semester 2", sub1: ["Speed = Distance / Time", "Simple Pendulum", "Distance-Time Graphs"], c1: "Speed tells how fast an object moves (m/s or km/h). Uniform motion gives a straight-line distance-time graph.", ex1: "If a bus covers 120 km in 2 hours, Speed = 120 / 2 = 60 km/h.", rx1: "Checking a vehicle's speedometer and odometer." },
          { title: "Electric Current and its Effects", titleTe: "విద్యుత్ ప్రవాహం మరియు దాని ప్రభావాలు", sem: "Semester 2", sub1: ["Circuit Symbols", "Heating Effect (Fuse, Heater) & Magnetic Effect (Electromagnet, Electric Bell)"], c1: "Current heats thin high-resistance coils (iron box, fuse safety) and turns current-carrying coils into temporary electromagnets.", ex1: "MCBs trip automatically during short circuits to protect homes.", rx1: "Electric bell and crane electromagnets." },
          { title: "Light", titleTe: "కాంతి", sem: "Semester 2", sub1: ["Plane, Concave & Convex Mirrors", "Convex & Concave Lenses", "7 Colours of Sunlight (Newton's Disc)"], c1: "Concave mirrors focus light (headlights/dentists); convex mirrors give wide rear-view. A prism splits white sunlight into 7 rainbow colours (VIBGYOR).", ex1: "Spinning Newton's 7-colour disc fast appears white.", rx1: "Convex side mirrors on scooters warning 'Objects are closer than they appear'." },
          { title: "Forests: Our Lifeline", titleTe: "అడవులు – మన జీవనాధారం", sem: "Semester 2", sub1: ["Canopy, Understorey & Forest Floor", "Food Chains & Decomposers", "Preventing Soil Erosion & Floods"], c1: "Forests act as 'green lungs', replenish groundwater, prevent floods, and sustain interconnected food chains.", ex1: "Decomposers turn fallen leaves into rich humus.", rx1: "Conserving Nallamala and Eastern Ghats forest cover." },
          { title: "Wastewater Story", titleTe: "మురుగునీటి కథ", sem: "Semester 2", sub1: ["Sewage & Contaminants", "Wastewater Treatment Plant (WWTP)", "Sanitation & Hygiene"], c1: "Explains bar screens, grit tanks, aeration, and sludge treatment to clean sewage safely before releasing water into rivers.", ex1: "Never pour cooking oil or plastics down kitchen drains.", rx1: "Using closed drains and clean toilets in communities." }
        ])
      },
      {
        id: "c7-social",
        name: "Social Studies",
        nameTe: "సాంఘిక శాస్త్రం - 7వ తరగతి",
        icon: "🌍",
        textbookTitle: "Social Studies - Class 7 (AP SCERT)",
        textbookTitleTe: "సాంఘిక శాస్త్రం - 7వ తరగతి",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "Universe & Earth, Forests, Maps, Delhi Sultanate, Kakatiya Dynasty, Vijayanagara Empire, Mughal Empire, Bhakti-Sufi, Constitution, State Govt, Road Safety, Markets.",
        descriptionTe: "కాకతీయ సామ్రాజ్యం, విజయనగర సామ్రాజ్యం, మొఘలులు, రాష్ట్ర ప్రభుత్వం మరియు రహదారి భద్రత.",
        chapters: buildChapters(7, "Social Studies", "c7-soc", [
          { title: "The Universe and The Earth", titleTe: "విశ్వం మరియు భూమి", sem: "Semester 1", sub1: ["Origin of Universe & Lithosphere, Hydrosphere, Atmosphere, Biosphere", "Protecting Ecosystems"], c1: "Introduces the four spheres of Earth and how they interact to sustain life.", ex1: "Biosphere is the narrow life-supporting zone where land, water, and air meet.", rx1: "Protecting local air and water quality." },
          { title: "Forests", titleTe: "అడవులు", sem: "Semester 1", sub1: ["Evergreen, Deciduous, Thorny & Mangrove Forests", "Forests of Andhra Pradesh"], c1: "Classifies major forest types by rainfall and highlights AP's mangrove forests (Coringa) and deciduous forests.", ex1: "Coringa Wildlife Sanctuary near Kakinada is famous for mangroves.", rx1: "Planting native trees during Vanamahotsavam." },
          { title: "Learning Through Maps", titleTe: "పటాల ద్వారా నేర్చుకోవడం", sem: "Semester 1", sub1: ["Political, Physical & Historical Maps", "Contours & Map Reading"], c1: "Uses contour lines, scales, and legends to read elevation, rivers, and historical trade routes.", ex1: "Close contour lines indicate steep hills; wide lines show gentle slopes.", rx1: "Locating Tirumala hills and Krishna river basin on a physical map." },
          { title: "Delhi Sultanate", titleTe: "ఢిల్లీ సుల్తానులు", sem: "Semester 1", sub1: ["Slave, Khalji, Tughlaq, Sayyid & Lodi Dynasties", "Administration & Architecture"], c1: "Covers major dynasties of Delhi Sultanate (1206–1526 CE), Razia Sultan, Alauddin Khalji's market reforms, and Qutb Minar.", ex1: "Ibn Battuta travelled through India during Muhammad bin Tughlaq's rule.", rx1: "Learning how historical coins and monuments reveal past governance." },
          { title: "Kakatiya Dynasty", titleTe: "కాకతీయ రాజవంశం", sem: "Semester 1", sub1: ["Ganapati Deva, Rani Rudrama Devi & Prataparudra", "Irrigation Tanks & Thousand Pillar Temple / Ramappa"], c1: "Highlights the Telugu Kakatiya dynasty's chain tanks (irrigation), encouragement of Telugu, and brave queen Rani Rudrama Devi.", ex1: "Kakatiya chain-tank irrigation stored rainwater efficiently across dry regions.", rx1: "Visiting or studying UNESCO-recognized Kakatiya heritage." },
          { title: "Vijayanagara Empire", titleTe: "విజయనగర సామ్రాజ్యం", sem: "Semester 1", sub1: ["Harihara & Bukka, Sri Krishnadevaraya", "Ashtadiggajas & Hampi Architecture"], c1: "Explores the golden era of Vijayanagara under Sri Krishnadevaraya—patron of Telugu literature ('Desa Bhashalandu Telugu Lessa') and flourishing trade.", ex1: "Tenali Ramakrishna and Allasani Peddana were among the Ashtadiggajas.", rx1: "Exploring Lepakshi Veerabhadra temple art from the Vijayanagara era." },
          { title: "Mughal Empire", titleTe: "మొఘల్ సామ్రాజ్యం", sem: "Semester 2", sub1: ["Babur to Aurangzeb", "Akbar's Sulh-i-Kul & Mansabdari System"], c1: "Covers Mughal rulers, Akbar's tolerant policies, Todar Mal's revenue system, and Mughal architecture.", ex1: "Mansabdars held ranks (zat) for administrative and military service.", rx1: "Recognizing Mughal monuments like Red Fort and Taj Mahal." },
          { title: "Bhakti – Sufi Movement", titleTe: "భక్తి – సూఫీ ఉద్యమం", sem: "Semester 2", sub1: ["Kabir, Guru Nanak, Mirabai, Annamacharya, Tyagaraja", "Universal Love & Equality"], c1: "Shows how Bhakti and Sufi saints taught devotion, equality beyond caste, and unity in regional languages.", ex1: "Annamacharya and Tyagaraja composed timeless Telugu/Carnatic songs.", rx1: "Respecting all people regardless of background." },
          { title: "Indian Constitution – An Introduction", titleTe: "భారత రాజ్యాంగం – పరిచయం", sem: "Semester 2", sub1: ["Preamble Values (Sovereign, Socialist, Secular, Democratic, Republic)", "Fundamental Rights & Duties"], c1: "Introduces the Preamble, Constituent Assembly, Dr. B.R. Ambedkar's role, and citizens' rights and duties.", ex1: "Constitution Day is celebrated every November 26; Republic Day on January 26.", rx1: "Reading the Preamble printed at the front of AP SCERT textbooks!" },
          { title: "State Government", titleTe: "రాష్ట్ర ప్రభుత్వం", sem: "Semester 2", sub1: ["MLA, Legislative Assembly, Chief Minister & Governor", "Law-Making Process"], c1: "Explains how MLAs are elected from constituencies, how the majority party forms the State Government, and how state laws are passed.", ex1: "Andhra Pradesh has a Governor, Chief Minister, Council of Ministers, and Legislature.", rx1: "Understanding your local MLA constituency." },
          { title: "Road Safety Education", titleTe: "రహదారి భద్రతా విద్య", sem: "Semester 2", sub1: ["Traffic Signs (Mandatory, Cautionary, Informatory)", "Helmets, Seatbelts & Pedestrian Safety"], c1: "Teaches lifesaving road rules, traffic signs, and safe cycling/walking habits.", ex1: "Mandatory signs are circular; cautionary warning signs are triangular.", rx1: "Always wearing a helmet on two-wheelers and using zebra crossings." },
          { title: "Markets Around Us", titleTe: "మన చుట్టూ ఉన్న మార్కెట్లు", sem: "Semester 2", sub1: ["Weekly Markets (Santha), Neighbourhood Shops, Malls & Rythu Bazaars", "Chain of Markets"], c1: "Compares weekly haats/santhas, Rythu Bazaars in AP, wholesale mandis, and retail shops.", ex1: "Rythu Bazaars connect farmers directly with consumers at fair prices.", rx1: "Comparing fresh vegetable prices at a Rythu Bazaar vs supermarket." }
        ])
      }
    ]
  };

  /* ========================================================================
     CLASS 8 — AP SCERT OFFICIAL CURRICULUM
     Subjects: Telugu, Hindi, English (Honeydew), Mathematics,
               Physical Science, Biological Science, Social Studies
     ======================================================================== */
  AP_SCERT_SYLLABUS[8] = {
    grade: 8,
    stage: "Middle Stage (Class 8)",
    stageTe: "మాధ్యమిక దశ (8వ తరగతి)",
    board: "AP SCERT (Andhra Pradesh State Board)",
    academicYear: "2024–25 / 2025–26",
    subjects: [
      {
        id: "c8-telugu",
        name: "Telugu",
        nameTe: "తెలుగు బాట - 8",
        forceTelugu: true,
        icon: "🪶",
        textbookTitle: "తెలుగు బాట - 8 (సెమిస్టర్ 1 & 2 - ప్రథమ భాష)",
        textbookTitleTe: "తెలుగు బాట - 8",
        edition: "AP SCERT Official (2024–25 Complete)",
        verified: true,
        description: "ఆంధ్రవైభవం, మాతృభూమి, శతక సౌరభం, నా యాత్ర, సందేశం, పయనం, మేలిమలుపు, చిరమాలిన్యం, నాటి చదువు, సమ దృష్టి, భువన విజయం, ఆతిథ్యం మరియు ఉపవాచకం.",
        descriptionTe: "తెలుగు బాట - 8 పూర్తి సెమిస్టర్ 1 & 2 పాఠాలు, పద్యాలు, ఉపవాచకం మరియు వ్యాకరణం.",
        chapters: buildChapters(8, "Telugu", "c8-tel", [
          { title: "ఆంధ్రవైభవం (Glory of Andhra)", titleTe: "ఆంధ్రవైభవం", sem: "Semester 1", sub1: ["కొండేపూడి లక్ష్మీనారాయణ గేయం", "తెలుగు చరిత్ర & కవులు"], sub2: ["వృద్ధి సంధి"], c1: "ఆంధ్రదేశ చరిత్ర, గోదావరి–కృష్ణా నదుల వైభవం, కవులు మరియు కళా సంపదను కీర్తించే మధుర గేయం.", ex1: "తెలుగు భాషా వైభవం మరియు ప్రాచీన కళల గొప్పతనం.", rx1: "ఆంధ్రప్రదేశ్ చారిత్రక ప్రదేశాలను మరియు తెలుగు సాహిత్యాన్ని గౌరవించడం." },
          { title: "మాతృభూమి (Motherland)", titleTe: "మాతృభూమి", sem: "Semester 1", sub1: ["పవని నిర్మల ప్రభావతి కథ", "మాతృభూమి పట్ల భక్తి"], sub2: ["భాషాంశాలు & విభక్తులు"], c1: "జన్మభూమి పట్ల ప్రేమ, బాధ్యత మరియు నిస్వార్థ సేవా భావాన్ని పెంపొందించే ఆదర్శ పాఠం.", ex1: "దేశం పట్ల కర్తవ్య నిర్వహణే నిజమైన దేశభక్తి.", rx1: "పాఠశాల మరియు గ్రామ అభివృద్ధి కార్యక్రమాల్లో చురుకుగా పాల్గొనడం." },
          { title: "శతక సౌరభం (Fragrance of Sataka Verses)", titleTe: "శతక సౌరభం", sem: "Semester 1", sub1: ["వివిధ శతక కవుల పద్యాలు", "నీతి & మానవత్వం"], sub2: ["సమాసాలు పరిచయం"], c1: "ప్రసిద్ధ తెలుగు శతక కవుల పద్యాల ద్వారా సత్ప్రవర్తన, సత్యం, పరోపకారం మరియు వినయం నేర్పుతుంది.", ex1: "శతక పద్యాలలో మకుటం విశిష్టత మరియు ప్రతిపదార్థం.", rx1: "ఉపన్యాసాలలో మరియు వ్యాసాలలో తెలుగు శతక పద్యాలను ఉదాహరించడం." },
          { title: "నా యాత్ర (My Journey)", titleTe: "నా యాత్ర", sem: "Semester 1", sub1: ["బులుసు వేంకట రమణయ్య యాత్రాచరిత్ర", "ప్రకృతి & సంస్కృతి దర్శనం"], sub2: ["యాత్రా వర్ణన శైలి"], c1: "యాత్రా చరిత్ర ప్రక్రియలో ప్రయాణ అనుభవాలు, చారిత్రక ప్రాంతాలు మరియు సాంస్కృతిక వైవిధ్యాన్ని ఆసక్తికరంగా వివరిస్తుంది.", ex1: "ప్రయాణాలలో గమనించిన విశేషాలను వరుసగా రాయడం.", rx1: "విహార యాత్రకు వెళ్ళినప్పుడు ప్రయాణ డైరీ రాయడం." },
          { title: "సందేశం (The Message)", titleTe: "సందేశం", sem: "Semester 1", sub1: ["గుఱ్ఱం జాషువ కవిత్వం", "శ్రమ గౌరవం & సమానత్వం"], sub2: ["యణాదేశ సంధి"], c1: "మహాకవి గుఱ్ఱం జాషువ రచించిన ఈ కవిత మానవ సమానత్వం, కష్టపడి పనిచేసే రైతుల-శ్రామికుల గొప్పతనాన్ని చాటుతుంది.", ex1: "జాషువ కవిత్వంలో సామాజిక చైతన్యం మరియు కరుణ రసం.", rx1: "సమాజంలో ప్రతి వృత్తిని మరియు శ్రమజీవులను గౌరవించడం." },
          { title: "పయనం & చైతన్యమూర్తులు (Journey & Inspiring Icons)", titleTe: "పయనం & చైతన్యమూర్తులు", sem: "Semester 1", sub1: ["సింగమనేని నారాయణ కథ", "ఉపవాచకం: వీరబ్రహ్మం, ఫాతిమా షేక్ తదితరులు"], sub2: ["తెలుగు జాతీయాలు"], c1: "జీవన పోరాటంలో ఆశ, ధైర్యం మరియు చైతన్యమూర్తుల (పోతులూరి వీరబ్రహ్మం, ఫాతిమా షేక్, నేదునూరి గంగాధరం) సేవలను వివరిస్తుంది.", ex1: "విద్య మరియు సామాజిక సంస్కరణలకు చైతన్యమూర్తులు చేసిన కృషి.", rx1: "సమాజానికి సేవ చేసిన మహనీయుల జీవిత చరిత్రలు చదవడం." },
          { title: "మేలిమలుపు (A Good Turning Point)", titleTe: "మేలిమలుపు", sem: "Semester 2", sub1: ["సద్గుణ మార్పు", "క్రమశిక్షణ & విద్య"], sub2: ["వాక్య భేదాలు"], c1: "విద్య మరియు మంచి మార్గదర్శనం ఒక విద్యార్థి జీవితంలో ఎలాంటి మేలిమలుపు తీసుకొస్తాయో తెలిపే ప్రేరణాత్మక పాఠం.", ex1: "సకాలంలో సరైన నిర్ణయం జీవితాన్ని మారుస్తుంది.", rx1: "చెడు అలవాట్లను వీడి మంచి పుస్తకాలు చదవడం ప్రారంభించడం." },
          { title: "చిరమాలిన్యం (Enduring Stigma — Awareness)", titleTe: "చిరమాలిన్యం", sem: "Semester 2", sub1: ["సామాజిక దురాచారాల నిర్మూలన", "సమానత్వ విలువలు"], sub2: ["విరామ చిహ్నాలు & వ్యాసం"], c1: "సమాజంలో అజ్ఞానాన్ని, అసమానతలను దూరం చేసి హేతుబద్ధమైన, ఆదర్శవంతమైన సమాజాన్ని నిర్మించాలని బోధిస్తుంది.", ex1: "మూఢనమ్మకాలను వదిలి శాస్త్రీయ ఆలోచన అలవరచుకోవడం.", rx1: "సమానత్వం మరియు స్నేహభావంతో అందరితో కలిసి ఉండడం." },
          { title: "నాటి చదువు (Education of Bygone Days)", titleTe: "నాటి చదువు", sem: "Semester 2", sub1: ["గురుకుల & పూర్వ విద్య", "గురుశిష్య సంబంధం"], sub2: ["పర్యాయపదాలు & నానార్థాలు"], c1: "పూర్వకాలపు చదువు పద్ధతులు, ఆచార్యుల పట్ల భక్తి, ధారణ శక్తి మరియు నైతిక విలువల గురించి తెలుపుతుంది.", ex1: "పూర్వం తాళపత్ర గ్రంథాలు మరియు వాచక పద్ధతిలో విద్య సాగేది.", rx1: "పాత తరాల విద్యా అనుభవాలను పెద్దల నుండి తెలుసుకోవడం." },
          { title: "సమ దృష్టి (Equal Vision)", titleTe: "సమ దృష్టి", sem: "Semester 2", sub1: ["నిష్పక్షపాత వైఖరి", "మానవతా దృక్పథం"], sub2: ["కర్మధారయ – ద్విగు సమాసాలు"], c1: "భేదభావాలు లేకుండా అందరినీ ఒకేలా చూసే సమదృష్టి, సంయమనం మరియు విశాల హృదయాన్ని వివరిస్తుంది.", ex1: "కష్టసుఖాలను సమంగా స్వీకరించడం నిజమైన విజ్ఞత.", rx1: "జట్టులో ప్రతి విద్యార్థికీ సమాన అవకాశం కల్పించడం." },
          { title: "భువన విజయం (Bhuvana Vijayam)", titleTe: "భువన విజయం", sem: "Semester 2", sub1: ["శ్రీకృష్ణదేవరాయల అష్టదిగ్గజ సభ", "తెలుగు సాహిత్య స్వర్ణయుగం"], sub2: ["కవితా విశ్లేషణ & అలంకారాలు"], c1: "విజయనగర చక్రవర్తి శ్రీకృష్ణదేవరాయల భువనవిజయ సభ, అల్లసాని పెద్దన, తెనాలి రామకృష్ణ వంటి అష్టదిగ్గజ కవుల సాహిత్య వైభవాన్ని వర్ణిస్తుంది.", ex1: "'దేశభాషలందు తెలుగు లెస్స' అని శ్రీకృష్ణదేవరాయలు చాటారు.", rx1: "పాఠశాల తెలుగు దినోత్సవంలో అష్టదిగ్గజ సభ నాటిక ప్రదర్శించడం." },
          { title: "ఆతిథ్యం & కళా వారసత్వం (Hospitality & Cultural Heritage)", titleTe: "ఆతిథ్యం & కళా వారసత్వం", sem: "Semester 2", sub1: ["భారతీయ అతిథి మర్యాద", "ఉపవాచకం: భరతనాట్యం, భాంగ్రా, కథాకళి"], sub2: ["లేఖా రచన & సామెతలు"], c1: "అతిథి దేవో భవ అనే భారతీయ సంప్రదాయంతో పాటు భరతనాట్యం, కథాకళి, భాంగ్రా వంటి భారతీయ శాస్త్రీయ–జానపద నృత్య కళలను పరిచయం చేస్తుంది.", ex1: "అతిథులను చిరునవ్వుతో ఆదరించడం ఉత్తమ సంస్కారం.", rx1: "భారతదేశ విభిన్న రాష్ట్రాల నృత్య కళలను గౌరవించడం." }
        ])
      },
      {
        id: "c8-hindi",
        name: "Hindi",
        nameHi: "हिन्दी (द्वितीय भाषा) - कक्षा 8",
        nameTe: "हिन्दी (द्वितीय भाषा) - कक्षा 8",
        forceHindi: true,
        icon: "📝",
        textbookTitle: "हिन्दी - कक्षा 8 (एपी एससीईआरटी सेमेस्टर १ एवं २)",
        textbookTitleHi: "हिन्दी - कक्षा 8 (एपी एससीईआरटी सेमेस्टर १ एवं २)",
        textbookTitleTe: "हिन्दी - कक्षा 8 (एपी एससीईआरटी सेमेस्टर १ एवं २)",
        edition: "एपी एससीईआरटी आधिकारिक पाठ्यपुस्तक",
        editionHi: "एपी एससीईआरटी आधिकारिक पाठ्यपुस्तक",
        verified: true,
        description: "सुबह, तेनालीराम की चतुराई, श्रीहरिकोटा, गीत, कूड़ेदान, धरती की शान, सरदार पटेल, मधुरवाणी एवं व्याकरण।",
        descriptionHi: "सुबह, तेनालीराम की चतुराई, श्रीहरिकोटा, गीत, कूड़ेदान, धरती की शान, सरदार पटेल, मधुरवाणी एवं व्याकरण।",
        descriptionTe: "सुबह, तेनालीराम की चतुराई, श्रीहरिकोटा, गीत, कूड़ेदान, धरती की शान, सरदार पटेल, मधुरवाणी एवं व्याकरण।",
        chapters: buildChapters(8, "Hindi", "c8-hin", [
          {
            title: "सुबह",
            titleTe: "सुबह",
            sem: "Semester 1",
            sub1: ["प्रातःकाल की सुंदरता", "प्रेरक कविता"],
            c1: "यह प्रेरक कविता प्रातःकाल की ताज़गी, परिश्रम के महत्व और आशावादी जीवन-दृष्टि का संदेश देती है।",
            ex1: "सवेरा आलस्य छोड़कर उत्साह के साथ आगे बढ़ने की प्रेरणा देता है।",
            rx1: "प्रातः जल्दी उठकर ताज़ी हवा में व्यायाम और शांत मन से अध्ययन करना।"
          },
          {
            title: "तेनालीराम की चतुराई",
            titleTe: "तेनालीराम की चतुराई",
            sem: "Semester 1",
            sub1: ["विजयनगर दरबार की कथा", "बुद्धिमत्ता"],
            c1: "इस कथा में राजा श्रीकृष्णदेवराय के दरबार के विद्वान तेनालीरामकृष्ण की प्रत्युत्पन्नमति और बुद्धि-कौशल का रोचक वर्णन है।",
            ex1: "हास्य, तर्क और विवेक के बल पर कठिन समस्या को सरलता से सुलझाना।",
            rx1: "जटिल परिस्थितियों में घबराए बिना शांत चित्त से सही उपाय सोचना।"
          },
          {
            title: "श्रीहरिकोटा",
            titleTe: "श्रीहरिकोटा",
            sem: "Semester 1",
            sub1: ["आंध्र प्रदेश का अंतरिक्ष केंद्र", "सतीश धवन अंतरिक्ष केंद्र"],
            c1: "यह ज्ञानवर्धक पाठ आंध्र प्रदेश के तिरुपति जिले में स्थित इसरो के सतीश धवन अंतरिक्ष केंद्र, श्रीहरिकोटा और चंद्रयान जैसे प्रक्षेपणों का परिचय कराता है।",
            ex1: "श्रीहरिकोटा आंध्र प्रदेश के पूर्वी तट पर स्थित भारत का प्रमुख उपग्रह प्रक्षेपण केंद्र है।",
            rx1: "इसरो के अंतरिक्ष प्रक्षेपण अभियानों को देखना और अंतरिक्ष विज्ञान में रुचि जगाना।"
          },
          {
            title: "गीत",
            titleTe: "गीत",
            sem: "Semester 1",
            sub1: ["प्रकृति और श्रम गीत", "काव्य सौंदर्य"],
            c1: "यह सरस गीत एकता, उत्साह, प्रकृति-सौंदर्य और रचनात्मक परिश्रम की भावना को लयबद्ध शब्दों में प्रकट करता है।",
            ex1: "कविता में लय, तुकबंदी और भाव-सौंदर्य की पहचान करना।",
            rx1: "विद्यालय के प्रार्थना गीत, काव्य-पाठ और समूह गान कार्यक्रमों में सहभागिता करना।"
          },
          {
            title: "कूड़ेदान",
            titleTe: "कूड़ेदान",
            sem: "Semester 1",
            sub1: ["स्वच्छता अभियान", "कचरा पृथक्करण (गीला एवं सूखा)"],
            c1: "इस रचनात्मक पाठ में कूड़ेदान स्वयं बोलकर नागरिकों से स्वच्छता रखने तथा गीले व सूखे कचरे को अलग-अलग डालने का आग्रह करता है।",
            ex1: "हरा कूड़ेदान गीले जैविक कचरे के लिए और नीला कूड़ेदान सूखे कचरे के लिए उपयोग होता है।",
            rx1: "विद्यालय और घर में जैविक तथा पुनर्चक्रण योग्य कचरे को अलग-अलग एकत्र करना।"
          },
          {
            title: "मित्र को पत्र",
            titleTe: "मित्र को पत्र",
            sem: "Semester 1",
            sub1: ["पत्र लेखन कला", "औपचारिक व अनौपचारिक शैली"],
            c1: "यह पाठ हिंदी में अपने मित्रों को आत्मीय, सुगठित और प्रभावशाली शैली में पत्र लिखने की कला सिखाता है।",
            ex1: "प्रिय मित्र, सस्नेह नमस्ते — मित्र को आत्मीय पत्र लिखने का उचित आरंभ।",
            rx1: "अपने विद्यालय की विज्ञान प्रदर्शनी या यात्रा के अनुभव मित्र को हिंदी पत्र में लिखना।"
          },
          {
            title: "धरती की शान",
            titleTe: "धरती की शान",
            sem: "Semester 2",
            sub1: ["पंडित भरत व्यास का गीत", "मानव क्षमता"],
            c1: "पंडित भरत व्यास द्वारा रचित यह ओजस्वी गीत विद्यार्थियों को स्मरण कराता है कि मानव के संकल्प और बुद्धि में अपार शक्ति निहित है।",
            ex1: "मनुष्य जो चाहे कर सकता है — अपने संकल्प से पर्वतों को भी राह बना सकता है।",
            rx1: "नियमित अभ्यास और आत्मविश्वास के साथ परीक्षाओं की तैयारी करना।"
          },
          {
            title: "परिश्रम का फल",
            titleTe: "परिश्रम का फल",
            sem: "Semester 2",
            sub1: ["मेहनत का महत्व", "नैतिक कथा"],
            c1: "यह नैतिक कथा स्पष्ट करती है कि आलस्य या छोटे रास्तों के बजाय ईमानदार मेहनत ही सदैव सच्चा और टिकाऊ परिणाम देती है।",
            ex1: "निरंतर परिश्रम और लगन ही सफलता की सबसे भरोसेमंद कुंजी है।",
            rx1: "प्रतिदिन गणित, विज्ञान और भाषा के प्रश्नों का नियमित लिखित अभ्यास करना।"
          },
          {
            title: "सरदार वल्लभ भाई पटेल",
            titleTe: "सरदार वल्लभ भाई पटेल",
            sem: "Semester 2",
            sub1: ["भारत के लौह पुरुष", "रियासतों का एकीकरण"],
            c1: "भारत के लौह पुरुष सरदार वल्लभ भाई पटेल की यह जीवनी बताती है कि उन्होंने किस प्रकार ५६० से अधिक रियासतों का एकीकरण कर अखंड भारत का निर्माण किया।",
            ex1: "प्रतिवर्ष ३१ अक्टूबर को उनकी स्मृति में राष्ट्रीय एकता दिवस मनाया जाता है।",
            rx1: "विद्यालय की सभाओं और सामाजिक जीवन में राष्ट्रीय एकता तथा सद्भाव को बढ़ावा देना।"
          },
          {
            title: "मधुरवाणी",
            titleTe: "मधुरवाणी",
            sem: "Semester 2",
            sub1: ["मीठी वाणी का प्रभाव", "सभ्य संवाद"],
            c1: "यह पाठ बताता है कि आदरपूर्ण, संयत और मीठे शब्द मित्रता को प्रगाढ़ करते हैं तथा आपसी मतभेदों को शांत कर देते हैं।",
            ex1: "कठोर वचन मन को दुख पहुँचाते हैं, जबकि मधुर वचन संबंधों में सुख भरते हैं।",
            rx1: "कक्षा की चर्चाओं और परिवार में बातचीत के दौरान सदैव सम्मानजनक भाषा का प्रयोग करना।"
          },
          {
            title: "भाई का प्रेम",
            titleTe: "भाई का प्रेम",
            sem: "Semester 2",
            sub1: ["पारिवारिक स्नेह", "कहानी"],
            c1: "इस संवेदनशील कहानी में एक कृषक परिवार के भाइयों के बीच निस्वार्थ स्नेह, सहयोग और एक-दूसरे के प्रति त्याग की भावना का सुंदर चित्रण है।",
            ex1: "बिना दिखावे के चुपचाप अपने भाई की सहायता करना सच्चे प्रेम का प्रतीक है।",
            rx1: "परिवार में भाई-बहनों के साथ अपने कर्तव्यों और खुशियों को मिल-बाँटकर निभाना।"
          },
          {
            title: "जो देखकर भी नहीं देखते",
            titleTe: "जो देखकर भी नहीं देखते",
            sem: "Semester 2",
            sub1: ["प्रकृति अवलोकन", "संवेदनशीलता"],
            c1: "यह विचारोत्तेजक पाठ प्रकृति की सुंदरता को ध्यानपूर्वक निहारने और अपनी इंद्रियों के प्रति कृतज्ञ भाव रखने की प्रेरणा देता है।",
            ex1: "प्रकृति के छोटे-से छोटे सौंदर्य—पत्तों की सरसराहट और उगते सूर्य—को मन से महसूस करना।",
            rx1: "प्रातःकालीन सूर्योदय, हरे-भरे वृक्षों और पक्षियों के कलरव का शांत भाव से अवलोकन करना।"
          }
        ])
      },
      {
        id: "c8-english",
        name: "English",
        nameTe: "ఆంగ్ల భాష (Honeydew - 8)",
        icon: "📖",
        textbookTitle: "Honeydew - Class 8 (AP SCERT)",
        textbookTitleTe: "హనీడ్యూ - 8వ తరగతి",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "The Best Christmas Present, The Tsunami, Glimpses of the Past, Bepin Choudhury, The Summit Within, Jody's Fawn, and grammar.",
        descriptionTe: "పాఠాలు, పద్యాలు మరియు అడ్వాన్స్డ్ ఇంగ్లీష్ గ్రామర్.",
        chapters: buildChapters(8, "English", "c8-eng", [
          { title: "The Best Christmas Present in the World", titleTe: "ప్రపంచంలోనే ఉత్తమ క్రిస్మస్ బహుమతి", sem: "Semester 1", sub1: ["Anti-War Empathy", "Past Perfect Tense"], c1: "A letter found in an old roll-top desk recalls a truce between British and German soldiers on Christmas 1914.", ex1: "Past perfect: 'When I reached the house, the fire had already started.'", rx1: "Choosing peace and dialogue over conflict." },
          { title: "The Tsunami", titleTe: "సునామీ", sem: "Semester 1", sub1: ["2004 Indian Ocean Tsunami", "Disaster Preparedness"], c1: "Real-life survival stories including Tilly Smith, whose geography lesson on tsunami warning signs saved dozens of lives.", ex1: "Sudden receding sea water is a warning sign of an approaching tsunami.", rx1: "Knowing coastal cyclone and tsunami safety alerts in AP." },
          { title: "Glimpses of the Past", titleTe: "గత కాలపు దృశ్యాలు", sem: "Semester 1", sub1: ["1757–1857 Historical Timeline", "Reported Speech"], c1: "Pictorial history showing how East India Company divide-and-rule policies led to the 1857 First War of Independence.", ex1: "Raja Ram Mohan Roy's social reforms and Mangal Pandey's uprising.", rx1: "Connecting history timelines with civics." },
          { title: "Bepin Choudhury's Lapse of Memory", titleTe: "బిపిన్ చౌదరి జ్ఞాపకశక్తి లోపం", sem: "Semester 1", sub1: ["Satire & Irony", "Phrasal Verbs"], c1: "Chunilal plays an elaborate prank on Bepin Babu to teach him a lesson about ignoring old friends in need.", ex1: "Phrasal verbs: carry on, look into, put off.", rx1: "Remembering to support friends even when busy." },
          { title: "The Summit Within", titleTe: "లోపలి శిఖరం", sem: "Semester 2", sub1: ["Major H.P.S. Ahluwalia on Mt. Everest", "Inner Perseverance"], c1: "Reflects on climbing Mount Everest (1965) and conquering the 'summit within' one's own mind through endurance and humility.", ex1: "Conquering fear and laziness is the true inner summit.", rx1: "Staying persistent when preparing for tough exams." },
          { title: "This is Jody's Fawn", titleTe: "ఇది జోడీ జింకపిల్ల", sem: "Semester 2", sub1: ["Compassion & Responsibility", "Active & Passive Voice"], c1: "Jody rescues the orphan fawn whose mother saved his father's life, taking full responsibility for raising it.", ex1: "Active: Jody found the fawn. → Passive: The fawn was found by Jody.", rx1: "Taking responsibility for pets and wildlife conservation." },
          { title: "A Visit to Cambridge", titleTe: "కేంబ్రిడ్జ్ సందర్శన", sem: "Semester 2", sub1: ["Firdaus Kanga Meets Stephen Hawking", "Courage Beyond Disability"], c1: "An unforgettable dialogue between two brilliant minds with disabilities proving determination defines human potential.", ex1: "'Concentrate on what you are good at.' — Stephen Hawking.", rx1: "Focusing on abilities and strengths rather than limitations." },
          { title: "A Short Monsoon Diary", titleTe: "వర్షాకాలపు డైరీ", sem: "Semester 2", sub1: ["Ruskin Bond's Nature Journal", "Diary Writing Format"], c1: "Captures mist, rain, orchids, leeches, and birds in Mussoorie hills across monsoon months.", ex1: "Diary entries include date, personal observations, and sensory details.", rx1: "Writing a nature observation diary during monsoon weeks." }
        ])
      },
      {
        id: "c8-math",
        name: "Mathematics",
        nameTe: "గణితం - 8వ తరగతి",
        icon: "📐",
        textbookTitle: "Mathematics - Class 8 (AP SCERT)",
        textbookTitleTe: "గణితం - 8వ తరగతి",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "Rational numbers, linear equations, quadrilaterals, data handling, squares/cubes & roots, comparing quantities, algebraic identities, mensuration, exponents, proportions, factorisation, and graphs.",
        descriptionTe: "అకరణీయ సంఖ్యలు, రేఖీయ సమీకరణాలు, వర్గమూలాలు, క్షేత్రమితి, బీజీయ సర్వసమీకరణాలు మరియు కారణాంక విభజన.",
        chapters: buildChapters(8, "Mathematics", "c8-math", [
          { title: "Rational Numbers", titleTe: "అకరణీయ సంఖ్యలు", sem: "Semester 1", sub1: ["Closure, Commutativity, Associativity & Distributivity", "Additive & Multiplicative Identities/Inverses"], c1: "Zero is the additive identity (a + 0 = a); 1 is the multiplicative identity (a × 1 = a). Reciprocal of a/b is b/a.", ex1: "Distributive property: a(b + c) = ab + ac.", rx1: "Simplifying fractional measurements in carpentry or tailoring." },
          { title: "Linear Equations in One Variable", titleTe: "ఒక చరరాశిలో రేఖీయ సమీకరణాలు", sem: "Semester 1", sub1: ["Variables on Both Sides", "Reducing Equations to Linear Form"], c1: "Solves equations of degree 1 by collecting variable terms on one side and constants on the other.", ex1: "5x - 3 = 3x + 7 → 2x = 10 → x = 5.", rx1: "Solving age, perimeter, and coin-count word problems." },
          { title: "Understanding Quadrilaterals", titleTe: "చతుర్భుజాలను అవగాహన చేసుకోవడం", sem: "Semester 1", sub1: ["Polygon Exterior Angle Sum (360°)", "Parallelogram, Rhombus, Rectangle, Square, Trapezium, Kite"], c1: "Sum of exterior angles of any polygon is 360°. Parallelogram opposite sides and angles are equal; diagonals bisect each other.", ex1: "Each exterior angle of a regular hexagon = 360° / 6 = 60°.", rx1: "Floor tiles, kites, and structural trusses." },
          { title: "Data Handling", titleTe: "దత్తాంశ నిర్వహణ", sem: "Semester 1", sub1: ["Grouped Data & Histograms", "Pie Charts (Circle Graphs)", "Probability Intro"], c1: "Pie charts divide 360° proportionally to data categories. Probability P(E) = Favourable outcomes / Total outcomes.", ex1: "If 25% of students like Science, central angle = (25/100) × 360° = 90°.", rx1: "Analysing election vote shares or survey pie charts." },
          { title: "Squares and Square Roots", titleTe: "వర్గాలు మరియు వర్గమూలాలు", sem: "Semester 1", sub1: ["Perfect Squares & Pythagorean Triplets", "Prime Factorisation & Long Division Square Root"], c1: "A square number ends only in 0, 1, 4, 5, 6, or 9 (never 2, 3, 7, 8). √(a²) = a.", ex1: "√144 = 12; Pythagorean triplet: (3, 4, 5) or (6, 8, 10).", rx1: "Finding the side length of a square plot of area 625 m² (25 m)." },
          { title: "Cubes and Cube Roots", titleTe: "ఘనాలు మరియు ఘనమూలాలు", sem: "Semester 1", sub1: ["Hardy-Ramanujan Number (1729)", "Prime Factorisation Cube Root (∛)"], c1: "Cubing multiplies a number three times (n³). 1729 is the smallest taxicab number expressible as sum of two cubes in two ways: 12³ + 1³ = 10³ + 9³.", ex1: "∛216 = ∛(2³ × 3³) = 2 × 3 = 6.", rx1: "Finding side of a cubical water tank of volume 1000 L." },
          { title: "Comparing Quantities", titleTe: "రాశులను పోల్చడం", sem: "Semester 2", sub1: ["Discount & GST/Tax", "Compound Interest Formula A = P(1 + R/100)ⁿ"], c1: "Compound interest calculates interest on principal plus accumulated interest: A = P(1 + R/100)ⁿ, CI = A - P.", ex1: "₹10,000 at 10% p.a. compounded annually for 2 years → A = ₹12,100.", rx1: "Comparing bank savings and festival discounts + GST bills." },
          { title: "Algebraic Expressions and Identities", titleTe: "బీజీయ సమాసాలు మరియు సర్వసమీకరణాలు", sem: "Semester 2", sub1: ["Multiplying Polynomials", "Standard Identities: (a+b)², (a-b)², (a+b)(a-b)"], c1: "(a+b)² = a² + 2ab + b²; (a-b)² = a² - 2ab + b²; (a+b)(a-b) = a² - b².", ex1: "103 × 97 = (100+3)(100-3) = 10000 - 9 = 9991.", rx1: "Mental shortcuts for multiplying nearby numbers." },
          { title: "Mensuration", titleTe: "క్షేత్రమితి", sem: "Semester 2", sub1: ["Area of Trapezium & General Quadrilaterals", "Surface Area & Volume of Cube, Cuboid, Cylinder"], c1: "Cylinder TSA = 2πr(r + h); Cylinder Volume = πr²h; Cuboid Volume = l × b × h (1 m³ = 1000 L).", ex1: "Trapezium Area = ½ × h × (a + b).", rx1: "Calculating paint needed for walls and water capacity of cylindrical tanks." },
          { title: "Exponents and Powers", titleTe: "ఘాతాలు మరియు ఘాతాంకాలు", sem: "Semester 2", sub1: ["Negative Exponents (a⁻ᵐ = 1/aᵐ)", "Standard Form for Tiny & Huge Numbers"], c1: "Negative exponents indicate reciprocals: 10⁻³ = 1/1000 = 0.001.", ex1: "0.000007 = 7 × 10⁻⁶.", rx1: "Expressing size of bacteria or red blood cells." },
          { title: "Direct and Inverse Proportions", titleTe: "అనులోమ మరియు విలోమ అనుపాతాలు", sem: "Semester 2", sub1: ["Direct Proportion (x/y = k)", "Inverse Proportion (x × y = k)"], c1: "In direct proportion, both quantities increase together (speed × time at fixed speed: distance/time). In inverse proportion, as one increases, the other decreases (workers vs days).", ex1: "If 6 workers take 8 days, 12 workers take (6 × 8)/12 = 4 days.", rx1: "Higher speed reduces travel time for the same distance." },
          { title: "Factorisation", titleTe: "కారణాంక విభజన", sem: "Semester 2", sub1: ["Common Factors & Grouping", "Splitting Middle Term & Identities"], c1: "Factorisation rewrites an algebraic expression as a product of simpler factors.", ex1: "x² + 5x + 6 = (x + 2)(x + 3); x² - 9 = (x + 3)(x - 3).", rx1: "Simplifying algebraic fractions in higher math." },
          { title: "Introduction to Graphs", titleTe: "రేఖాచిత్రాల పరిచయం", sem: "Semester 2", sub1: ["Cartesian Axes (X, Y) & Plotting Points", "Line Graphs & Linear Applications"], c1: "Plots ordered pairs (x, y) on coordinate axes to visualize temperature, cost-quantity, and distance-time relationships.", ex1: "Point (3, 5) is 3 units right on X-axis and 5 units up on Y-axis.", rx1: "Tracking patient temperature or cricket run-rate graphs." }
        ])
      },
      {
        id: "c8-science",
        name: "General Science",
        nameTe: "సామాన్య శాస్త్రం (భౌతిక & జీవ శాస్త్రాలు - 8)",
        icon: "🔬",
        textbookTitle: "General Science - Class 8 (AP SCERT Physical & Biological Science Sem 1 & 2)",
        textbookTitleTe: "సామాన్య శాస్త్రం - 8వ తరగతి (సెమిస్టర్ 1 & 2)",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "Complete Class 8 Physical & Biological Science: Force, Friction, Coal & Petroleum, Combustion & Flame, Sound, Metals & Non-Metals, Light, Chemical Effects, Natural Phenomena, Crop Production, Microorganisms, Conservation, Cell, Reproduction & Adolescence.",
        descriptionTe: "బలం-పీడనం, ఘర్షణ, దహనం-జ్వాల, ధ్వని, కాంతి, విద్యుత్ రసాయన ఫలితాలు, పంట ఉత్పత్తి, సూక్ష్మజీవులు, కణం నిర్మాణం మరియు కౌమార దశ.",
        chapters: buildChapters(8, "General Science", "c8-sci", [
          { title: "Force and Pressure (Physical Science)", titleTe: "బలం మరియు పీడనం", sem: "Semester 1", sub1: ["Contact & Non-Contact Forces (Magnetic, Electrostatic, Gravitational)", "Pressure = Force / Area & Atmospheric Pressure"], c1: "A push or pull is a force. Pressure = Force / Area (Pascal). Smaller area produces larger pressure for the same force.", ex1: "Sharp knives cut easily because the thin edge has tiny area, creating high pressure.", rx1: "Wide school bag straps reduce pressure on shoulders." },
          { title: "Friction (Physical Science)", titleTe: "ఘర్షణ", sem: "Semester 1", sub1: ["Static, Sliding & Rolling Friction", "Fluid Friction (Drag)", "Increasing & Reducing Friction"], c1: "Friction opposes relative motion between surfaces in contact. Rolling friction is much smaller than sliding friction.", ex1: "Ball bearings reduce friction in bicycle hubs; tyre treads increase grip.", rx1: "Why wet marble floors feel slippery due to lower friction." },
          { title: "Coal and Petroleum (Physical Science)", titleTe: "బొగ్గు మరియు పెట్రోలియం", sem: "Semester 1", sub1: ["Exhaustible Fossil Fuels", "Coal Products (Coke, Coal Tar, Coal Gas)", "Petroleum Refining"], c1: "Coal and petroleum formed over millions of years from buried organisms. Fractional distillation separates petrol, diesel, kerosene, and LPG.", ex1: "CNG (Compressed Natural Gas) burns cleaner than coal or diesel.", rx1: "Switching off vehicle engines at traffic signals saves fuel." },
          { title: "Synthetic Fibres and Plastics", titleTe: "కృత్రిమ దారాలు మరియు ప్లాస్టిక్‌లు", sem: "Semester 1", sub1: ["Rayon, Nylon, Polyester, Acrylic", "Thermoplastics vs Thermosetting Plastics (Bakelite, Melamine)", "4R Principle"], c1: "Polymers are long chains of repeating monomers. Thermoplastics soften on heating (PVC); thermosets stay rigid (Bakelite handles).", ex1: "Use Reduce, Reuse, Recycle, Recover (4R) to cut plastic waste.", rx1: "Pan handles made of Bakelite don't melt on stove heat." },
          { title: "Combustion and Flame (Physical Science)", titleTe: "దహనం మరియు జ్వాల", sem: "Semester 1", sub1: ["Ignition Temperature & Fire Triangle (Fuel, Oxygen, Heat)", "Flame Zones (Dark Inner, Luminous Yellow, Hot Blue Outer)"], c1: "Combustion is a rapid oxidation reaction with oxygen releasing heat and light. Complete combustion occurs in the hottest outer blue zone.", ex1: "CO₂ extinguishers cut off oxygen without damaging electrical appliances.", rx1: "Goldsmiths use a blowpipe on the outermost non-luminous flame zone." },
          { title: "Sound (Physical Science)", titleTe: "ధ్వని", sem: "Semester 2", sub1: ["Vibrations Produce Sound", "Amplitude (Loudness) & Frequency (Pitch, Hz)", "Audible Range (20 Hz – 20,000 Hz) & Noise Pollution"], c1: "Sound needs a medium (solid, liquid, gas) and cannot travel in vacuum. Higher frequency = higher pitch; higher amplitude = louder sound.", ex1: "A whistle has high frequency (shrill); a drum has low frequency.", rx1: "Planting trees along roads absorbs traffic noise." },
          { title: "Materials: Metals and Non-Metals (Physical Science)", titleTe: "పదార్థాలు: లోహాలు మరియు అలోహాలు", sem: "Semester 2", sub1: ["Malleability, Ductility, Sonority & Conductivity", "Reactions with Oxygen, Water & Acids", "Displacement Reactions"], c1: "Metals are lustrous, malleable, ductile, and form basic oxides; non-metals are dull, brittle, and form acidic oxides.", ex1: "Zinc displaces copper from copper sulphate solution: Zn + CuSO₄ → ZnSO₄ + Cu.", rx1: "Copper electrical wiring and aluminium food foil." },
          { title: "Chemical Effects of Electric Current (Physical Science)", titleTe: "విద్యుత్ ప్రవాహం యొక్క రసాయన ఫలితాలు", sem: "Semester 2", sub1: ["Conducting Liquids (Electrolytes)", "Electrolysis & Electroplating"], c1: "Passing current through conducting solutions causes chemical changes: gas bubbles, colour shifts, or metal coating (electroplating).", ex1: "Chromium electroplating makes bicycle handlebars shiny and rust-proof.", rx1: "Gold-plated jewellery and galvanised iron sheets." },
          { title: "Some Natural Phenomena (Physical Science)", titleTe: "కొన్ని సహజ దృగ్విషయాలు", sem: "Semester 2", sub1: ["Static Electric Charges & Electroscope", "Lightning Conductors & Earthquake Richter Scale"], c1: "Charging by friction separates electric charges. Lightning conductors safely ground thunderclouds; seismographs measure earthquake waves.", ex1: "Metallic copper spike higher than building walls protects against lightning strikes.", rx1: "Stay indoors away from windows and unplug electrical gadgets during lightning." },
          { title: "Light (Physical Science)", titleTe: "కాంతి", sem: "Semester 2", sub1: ["Laws of Reflection (∠i = ∠r)", "Multiple Reflections (Kaleidoscope, Periscope)", "Human Eye Structure & Braille"], c1: "Angle of incidence equals angle of reflection; incident ray, reflected ray, and normal lie in the same plane. Retina senses light via rods and cones.", ex1: "Two mirrors at 60° form (360/60) - 1 = 5 images.", rx1: "Submarine periscopes and regular eye checkups." },
          { title: "Crop Production and Management (Biological Science)", titleTe: "పంటల ఉత్పత్తి మరియు నిర్వహణ", sem: "Semester 1", sub1: ["Kharif & Rabi Crops", "7 Agricultural Practices (Preparation, Sowing, Manuring, Irrigation, Weeding, Harvesting, Storage)"], c1: "Explains soil tilling, seed drills, organic manure vs fertilizers, drip/sprinkler irrigation, weeding, and grain silos.", ex1: "Kharif (monsoon): Paddy, Maize; Rabi (winter): Wheat, Gram.", rx1: "Sprinkler and drip irrigation saving water on AP farms." },
          { title: "Microorganisms: Friend and Foe (Biological Science)", titleTe: "సూక్ష్మజీవులు: మిత్రులు మరియు శత్రువులు", sem: "Semester 1", sub1: ["Bacteria, Fungi, Protozoa, Algae & Viruses", "Fermentation, Vaccines & Antibiotics", "Food Preservation & Nitrogen Cycle"], c1: "Lactobacillus turns milk to curd; yeast ferments dough; Edward Jenner discovered smallpox vaccine. Pathogens cause diseases.", ex1: "Pasteurisation heats milk to 70°C for 15–30 s then chills it.", rx1: "Adding salt/sugar/oil to preserve Andhra mango pickles." },
          { title: "Conservation of Plants and Animals (Biological Science)", titleTe: "మొక్కలు మరియు జంతువుల సంరక్షణ", sem: "Semester 1", sub1: ["Deforestation Consequences", "Biosphere Reserves, National Parks & Wildlife Sanctuaries", "Endemic & Endangered Species (Red Data Book)"], c1: "Explains biodiversity protection through sanctuaries (e.g., Papikonda, Coringa, Kolleru in AP) and reforestation.", ex1: "Endemic species exist exclusively in a specific region.", rx1: "Recycling paper saves trees, water, and energy." },
          { title: "Cell – Structure and Functions (Biological Science)", titleTe: "కణం – నిర్మాణం మరియు విధులు", sem: "Semester 2", sub1: ["Discovery by Robert Hooke (1665)", "Plasma Membrane, Cytoplasm, Nucleus, Cell Wall & Plastids", "Prokaryotic vs Eukaryotic Cells"], c1: "The cell is the structural and functional unit of life. Plant cells have an outer cell wall and chloroplasts; animal cells do not.", ex1: "Nucleus acts as the control centre carrying chromosomes/genes.", rx1: "Observing onion peel cells stained with safranin under a school microscope." },
          { title: "Reproduction in Animals (Biological Science)", titleTe: "జంతువులలో ప్రత్యుత్పత్తి", sem: "Semester 2", sub1: ["Sexual vs Asexual (Budding in Hydra, Binary Fission in Amoeba)", "Internal & External Fertilisation", "Viviparous & Oviparous + Metamorphosis"], c1: "Sexual reproduction fuses male sperm and female ovum to form a zygote. Frogs undergo metamorphosis (egg → tadpole → adult).", ex1: "IVF (In Vitro Fertilisation) helps when natural fertilisation is blocked.", rx1: "Observing tadpoles transforming into frogs in seasonal ponds." },
          { title: "Reaching the Age of Adolescence (Biological Science)", titleTe: "కౌమార దశకు చేరుకోవడం", sem: "Semester 2", sub1: ["Puberty & Endocrine Hormones (Pituitary, Thyroid, Adrenal, Insulin)", "Chromosomes (XX, XY)", "Balanced Nutrition & Saying No to Drugs"], c1: "Adolescence (ages 11–19) brings rapid physical and hormonal changes regulated by endocrine glands.", ex1: "Thyroxine needs iodine; insulin regulates blood sugar.", rx1: "Eating iron-rich leafy greens and staying physically active." }
        ])
      },
      {
        id: "c8-social",
        name: "Social Studies",
        nameTe: "సాంఘిక శాస్త్రం - 8వ తరగతి",
        icon: "🌍",
        textbookTitle: "Social Studies - Class 8 (History, Geography, Civics)",
        textbookTitleTe: "సాంఘిక శాస్త్రం - 8 (చరిత్ర, భూగోళం, పౌరశాస్త్రం)",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "Colonial History (1757–1947), Resources & Agriculture/Industries, Indian Constitution, Parliament, Judiciary & Social Justice.",
        descriptionTe: "ఆధునిక భారత చరిత్ర, వనరులు-పరిశ్రమలు, భారత రాజ్యాంగం మరియు న్యాయవ్యవస్థ.",
        chapters: buildChapters(8, "Social Studies", "c8-soc", [
          { title: "How, When and Where (History)", titleTe: "ఎలా, ఎప్పుడు మరియు ఎక్కడ", sem: "Semester 1", sub1: ["Periodisation & Colonial Records", "Surveys & Archives"], c1: "Explains how historians use official records, diaries, and newspapers critically to reconstruct modern Indian history.", ex1: "James Mill's flawed periodisation vs modern historical periods.", rx1: "Checking multiple news sources before believing claims." },
          { title: "From Trade to Territory", titleTe: "వ్యాపారం నుండి సామ్రాజ్యం వరకు", sem: "Semester 1", sub1: ["Battle of Plassey (1757) & Buxar (1764)", "Subsidiary Alliance & Doctrine of Lapse"], c1: "Traces how the British East India Company shifted from spice/cotton traders into rulers of Indian provinces.", ex1: "Tipu Sultan and Rani Channamma resisted Company annexation.", rx1: "Understanding why economic independence matters." },
          { title: "Ruling the Countryside", titleTe: "గ్రామీణ ప్రాంతాల పాలన", sem: "Semester 1", sub1: ["Permanent Settlement, Mahalwari & Ryotwari Systems", "Indigo Rebellion (Blue Rebellion)"], c1: "Explains oppressive colonial land taxes (including Ryotwari in Madras Presidency/AP) and farmers' resistance to forced indigo cultivation.", ex1: "In Ryotwari system, Thomas Munro collected revenue directly from cultivators.", rx1: "Appreciating fair agricultural credit and farmer protections today." },
          { title: "When People Rebel: 1857 and After", titleTe: "1857 తిరుగుబాటు", sem: "Semester 1", sub1: ["Causes of 1857 Uprising", "Leaders (Mangal Pandey, Rani Lakshmibai, Kunwar Singh)", "Queen's Proclamation (1858)"], c1: "Explores the causes, spread, and aftermath of India's 1857 uprising when British Crown took direct rule.", ex1: "1857 sparked unity across soldiers, peasants, and rulers.", rx1: "Remembering India's First War of Independence." },
          { title: "The Making of the National Movement: 1870s–1947", titleTe: "జాతీయ ఉద్యమ నిర్మాణం (1870–1947)", sem: "Semester 2", sub1: ["INC, Swadeshi, Non-Cooperation, Dandi March, Quit India", "Andhra Leaders & 1947 Independence"], c1: "Chronicles India's mass freedom movement led by Gandhi, Nehru, Patel, Subhas Chandra Bose, and regional heroes like Alluri Sitarama Raju.", ex1: "1930 Dandi Salt Satyagraha challenged unjust salt taxes.", rx1: "Celebrating peaceful democratic participation." },
          { title: "Resources (Geography)", titleTe: "వనరులు", sem: "Semester 1", sub1: ["Natural, Human-Made & Human Resources", "Renewable vs Non-Renewable & Sustainable Development"], c1: "Anything with utility and value is a resource. Sustainable development meets present needs without harming future generations.", ex1: "Solar and wind energy are renewable; coal is non-renewable.", rx1: "Turning off unused classroom fans and lights." },
          { title: "Land, Soil, Water, Natural Vegetation & Wildlife", titleTe: "భూమి, నేల, నీరు, సహజ వృక్షజాలం", sem: "Semester 1", sub1: ["Soil Erosion & Conservation (Terrace, Contour Ploughing)", "Rainwater Harvesting & CITES"], c1: "Examines vital natural resources and methods to prevent landslides, soil loss, and species extinction.", ex1: "Mulching retains soil moisture between crop rows.", rx1: "Planting shelterbelts on farms to stop wind erosion." },
          { title: "Agriculture & Industries (Geography)", titleTe: "వ్యవసాయం మరియు పరిశ్రమలు", sem: "Semester 2", sub1: ["Subsistence vs Commercial Farming", "Industrial Location Factors & IT/Steel Hubs"], c1: "Covers major world/Indian crops (rice, wheat, cotton, millets) and why industries cluster near raw materials, power, and ports.", ex1: "Visakhapatnam Steel Plant benefits from port access and iron ore supply.", rx1: "Tracing raw cotton from farm to textile mill to shirt." },
          { title: "The Indian Constitution & Secularism (Civics)", titleTe: "భారత రాజ్యాంగం మరియు లౌకికవాదం", sem: "Semester 1", sub1: ["Key Features (Federalism, Parliamentary Form, Separation of Powers, Fundamental Rights)", "Secularism"], c1: "Explains checks and balances among Legislature, Executive, and Judiciary, and why India respects every religion equally.", ex1: "Six Fundamental Rights protect every citizen's dignity.", rx1: "Respecting every classmate's faith and equality." },
          { title: "Parliament, Laws & Judiciary (Civics)", titleTe: "పార్లమెంట్, చట్టాలు మరియు న్యాయవ్యవస్థ", sem: "Semester 2", sub1: ["Lok Sabha & Rajya Sabha", "Supreme Court, High Courts & PIL"], c1: "Shows how elected MPs make national laws, hold government accountable, and how independent courts protect justice through PIL.", ex1: "Public Interest Litigation (PIL) allows any citizen to approach courts for public good.", rx1: "Understanding Andhra Pradesh High Court's role in protecting rights." }
        ])
      }
    ]
  };

  /* ========================================================================
     CLASS 9 — AP SCERT OFFICIAL CURRICULUM
     Subjects: Telugu, Hindi (सुगंध - 1), English,
               Mathematics, Physical Science, Biological Science, Social Studies
     ======================================================================== */
  AP_SCERT_SYLLABUS[9] = {
    grade: 9,
    stage: "Secondary Stage (Class 9)",
    stageTe: "ఉన్నత పాఠశాల దశ (9వ తరగతి)",
    board: "AP SCERT (Andhra Pradesh State Board)",
    academicYear: "2024–25 / 2025–26",
    subjects: [
      {
        id: "c9-telugu",
        name: "Telugu",
        nameTe: "తెలుగు పరిమళం - 9",
        forceTelugu: true,
        icon: "🪶",
        textbookTitle: "తెలుగు పరిమళం - 9 (ప్రథమ భాష)",
        textbookTitleTe: "తెలుగు పరిమళం - 9",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "ధర్మబోధ, చైతన్యం, హరివిల్లు, ఆత్మకథ, స్నేహం, ఇల్లలకగానే, రంగస్థలం, ప్రియమైన నాన్నకు, ఆశావాది మరియు ఛందస్సు-అలంకారాలు.",
        descriptionTe: "పద్యాలు, గద్యం, వ్యాకరణం, ఛందస్సు మరియు అలంకారాలు.",
        chapters: buildChapters(9, "Telugu", "c9-tel", [
          { title: "ధర్మబోధ (Teaching of Righteousness)", titleTe: "ధర్మబోధ", sem: "Semester 1", sub1: ["ప్రాచీన పద్య భాగం", "సత్యం – ధర్మం"], c1: "Classical Telugu poetry emphasizing righteous conduct, honesty, and moral duty.", ex1: "ప్రతిపదార్థం & తాత్పర్యం అభ్యాసం.", rx1: "Applying fairness in everyday choices." },
          { title: "చైతన్యం (Awakening)", titleTe: "చైతన్యం", sem: "Semester 1", sub1: ["ఆధునిక కవిత్వం", "సామాజిక ప్రగతి"], c1: "Inspires critical thinking, scientific temper, and progressive social awareness.", ex1: "వచన కవిత శైలి విశ్లేషణ.", rx1: "Participating in school science and social awareness drives." },
          { title: "హరివిల్లు (Rainbow)", titleTe: "హరివిల్లు", sem: "Semester 1", sub1: ["విభిన్న సాహిత్య ప్రక్రియలు", "ప్రకృతి సౌందర్యం"], c1: "Explores harmony and vivid imagery in nature and human creativity.", ex1: "ఉపమా అలంకారం గుర్తింపు.", rx1: "Writing descriptive paragraphs in Telugu." },
          { title: "ఆత్మకథ (Autobiography)", titleTe: "ఆత్మకథ", sem: "Semester 1", sub1: ["ఆత్మకథ ప్రక్రియ", "జీవిత అనుభవాలు"], c1: "Teaches the literary form of autobiography—honest self-reflection and lessons from struggle.", ex1: "మొదటి పురుష (నేను) శైలిలో రచన.", rx1: "Keeping a reflective personal journal." },
          { title: "స్నేహం (Friendship)", titleTe: "స్నేహం", sem: "Semester 1", sub1: ["నిజమైన మిత్రత్వం", "కవితా/కథా విలువలు"], c1: "Examines loyal friendship, mutual encouragement, and standing together through challenges.", ex1: "స్నేహితుల మధ్య మంచి సంభాషణలు.", rx1: "Supporting classmates with study notes." },
          { title: "తీర్పు & మాటమహిమ (Judgement & Power of Words)", titleTe: "తీర్పు & మాటమహిమ", sem: "Semester 2", sub1: ["వాక్చాతుర్యం", "న్యాయ విచక్షణ"], c1: "Shows how thoughtful, measured words solve disputes and reflect wisdom.", ex1: "జాతీయాలు & సామెతల ప్రయోగం.", rx1: "Speaking calmly and persuasively in elocution." },
          { title: "ఇల్లలకగానే (Just Sweeping the House...)", titleTe: "ఇల్లలకగానే", sem: "Semester 2", sub1: ["మహిళా సాధికారత / సామాజిక వ్యంగ్యం", "భాషాంశాలు"], c1: "Reflects on real empowerment and responsibility beyond superficial appearances.", ex1: "వ్యాసంలో తార్కిక వాదనలు.", rx1: "Sharing household and study duties equally." },
          { title: "రంగస్థలం (The Stage / Theatre)", titleTe: "రంగస్థలం", sem: "Semester 2", sub1: ["తెలుగు నాటక రంగ చరిత్ర", "సంభాషణ రచన"], c1: "Introduces Telugu stage drama, famous playwrights (Gurajada, Kandukuri), and theatrical expression.", ex1: "కన్యాశుల్కం వంటి ప్రసిద్ధ తెలుగు నాటకాలు.", rx1: "Staging short skits on social themes at school." },
          { title: "ప్రియమైన నాన్నకు & ఆశావాది (To Dear Father & The Optimist)", titleTe: "ప్రియమైన నాన్నకు & ఆశావాది", sem: "Semester 2", sub1: ["లేఖా సాహిత్యం", "ఆశావాద దృక్పథం"], c1: "Combines heartfelt letter writing with resilient optimism for overcoming setbacks.", ex1: "వైఫల్యాల నుండి నేర్చుకుని ముందుకు సాగడం.", rx1: "Maintaining hope and steady effort before Class 9 exams." }
        ])
      },
      {
        id: "c9-hindi",
        name: "Hindi",
        nameHi: "हिन्दी (द्वितीय भाषा) - सुगंध १ (कक्षा 9)",
        nameTe: "हिन्दी (द्वितीय भाषा) - सुगंध १ (कक्षा 9)",
        forceHindi: true,
        icon: "📝",
        textbookTitle: "सुगंध - 1 (द्वितीय भाषा हिन्दी - कक्षा 9, एपी एससीईआरटी)",
        textbookTitleHi: "सुगंध - 1 (द्वितीय भाषा हिन्दी - कक्षा 9, एपी एससीईआरटी)",
        textbookTitleTe: "सुगंध - 1 (द्वितीय भाषा हिन्दी - कक्षा 9, एपी एससीईआरटी)",
        edition: "एपी एससीईआरटी आधिकारिक पाठ्यपुस्तक (सुगंध - १)",
        editionHi: "एपी एससीईआरटी आधिकारिक पाठ्यपुस्तक (सुगंध - १)",
        verified: true,
        description: "जिस देश में गंगा बहती है, गानेवाली चिड़िया, बदलें अपनी सोच (+ तारे ज़मीं पर), प्रकृति की सीख, फुटबॉल, बेटी के नाम पत्र (+ सम्मक्का-सारक्का जातरा), मेरा जीवन, यक्ष प्रश्न, रमज़ान, अमर वाणी, सुनीता विलियम्स, जागो ग्राहक जागो तथा व्याकरण।",
        descriptionHi: "जिस देश में गंगा बहती है, गानेवाली चिड़िया, बदलें अपनी सोच (+ तारे ज़मीं पर), प्रकृति की सीख, फुटबॉल, बेटी के नाम पत्र (+ सम्मक्का-सारक्का जातरा), मेरा जीवन, यक्ष प्रश्न, रमज़ान, अमर वाणी, सुनीता विलियम्स, जागो ग्राहक जागो तथा व्याकरण।",
        descriptionTe: "जिस देश में गंगा बहती है, गानेवाली चिड़िया, बदलें अपनी सोच (+ तारे ज़मीं पर), प्रकृति की सीख, फुटबॉल, बेटी के नाम पत्र (+ सम्मक्का-सारक्का जातरा), मेरा जीवन, यक्ष प्रश्न, रमज़ान, अमर वाणी, सुनीता विलियम्स, जागो ग्राहक जागो तथा व्याकरण।",
        chapters: buildChapters(9, "Hindi", "c9-hin", [
          {
            title: "जिस देश में गंगा बहती है...",
            titleTe: "जिस देश में गंगा बहती है...",
            sem: "Semester 1",
            sub1: ["श्री शैलेंद्र का देशभक्ति गीत", "सच्चाई, अतिथि सत्कार व संतोष"],
            sub2: ["तत्सम-तद्भव एवं पर्यायवाची शब्द"],
            c1: "गीतकार शैलेंद्र कुमार की यह कविता भारतवासियों की सच्चाई, निर्मल हृदय, अतिथि-सत्कार और विश्व-बंधुत्व की महान सांस्कृतिक परंपरा का भावपूर्ण वर्णन करती है।",
            ex1: "मेहमान को प्राणों से बढ़कर मान देना भारतीय संस्कृति की अमूल्य पहचान है।",
            rx1: "अतिथियों, मित्रों और सहपाठियों के प्रति विनम्र व सहयोगपूर्ण व्यवहार रखना।"
          },
          {
            title: "गानेवाली चिड़िया",
            titleTe: "गानेवाली चिड़िया",
            sem: "Semester 1",
            sub1: ["किसानों व श्रमिकों से सहानुभूति", "दयालु चिड़िया की कहानी"],
            sub2: ["संज्ञा एवं सर्वनाम के भेद"],
            c1: "यह संवेदनशील कहानी एक नन्ही गानेवाली चिड़िया के माध्यम से सिखाती है कि सच्चा सुख महलों के वैभव में नहीं, बल्कि मेहनतकश किसानों के चेहरे पर मुस्कान लाने में है।",
            ex1: "सोने के पिंजरे से अधिक महत्वपूर्ण मजदूरों व किसानों का हित होता है।",
            rx1: "अपने आस-पास के श्रमिकों व किसानों के परिश्रम का सम्मान और सहायता करना।"
          },
          {
            title: "बदलें अपनी सोच (उपवाचक: तारे ज़मीं पर)",
            titleTe: "बदलें अपनी सोच (उपवाचक: तारे ज़मीं पर)",
            sem: "Semester 1",
            sub1: ["युग्रत्न श्रीवास्तव का भाषण", "पर्यावरण संरक्षण एवं प्लास्टिक निषेध"],
            sub2: ["उपसर्ग, प्रत्यय एवं विशेष योग्यता सम्मान"],
            c1: "संयुक्त राष्ट्र में दी गई युवा वक्तृता 'बदलें अपनी सोच' हर विद्यार्थी को प्रकृति व नदियों की रक्षा का आह्वान करती है तथा उपवाचक 'तारे ज़मीं पर' प्रत्येक बालक की छिपी प्रतिभा पहचानने की सीख देता है।",
            ex1: "ग्लोबल वार्मिंग रोकने के लिए वृक्षारोपण और पुनर्चक्रण में युवाओं की सक्रिय भागीदारी आवश्यक है।",
            rx1: "कचरा कम करना, बिजली बचाना तथा हर सहपाठी की अनोखी प्रतिभा को प्रोत्साहित करना।"
          },
          {
            title: "प्रकृति की सीख",
            titleTe: "प्रकृति की सीख",
            sem: "Semester 1",
            sub1: ["सोहनलाल द्विवेदी की कविता", "पर्वत, सागर, पृथ्वी व आकाश के गुण"],
            sub2: ["विपरीतार्थक शब्द एवं अलंकार परिचय"],
            c1: "कवि सोहनलाल द्विवेदी की यह कविता बताती है कि पर्वत सिर ऊँचा रखने, सागर गहराई व गंभीरता रखने, पृथ्वी धैर्य न छोड़ने और आकाश सबको ढक लेने का संदेश देते हैं।",
            ex1: "तरंगों से मन में मृदुल उमंग और पर्वत से दृढ़ संकल्प की सीख मिलती है।",
            rx1: "कठिन परीक्षा के समय पृथ्वी जैसा धैर्य और पर्वत जैसा अडिग आत्मविश्वास बनाए रखना।"
          },
          {
            title: "फुटबॉल",
            titleTe: "फुटबॉल",
            sem: "Semester 1",
            sub1: ["खेल संस्मरण", "टीम भावना, अनुशासन व लक्ष्य प्राप्ति"],
            sub2: ["संयुक्त वाक्य एवं खेल शब्दावली"],
            c1: "यह प्रेरणादायक संस्मरण बताता है कि जिस प्रकार फुटबॉल के मैदान में लगातार प्रयास, टीम-तालमेल और नियम-पालन से गोल होता है, उसी प्रकार जीवन में भी अभ्यास से सफलता मिलती है।",
            ex1: "हारने पर निराश न होकर अपनी भूलों से सीखकर अगला आक्रमण करना ही सच्चा खिलाड़ी भाव है।",
            rx1: "विद्यालय के खेलकूद में नियमपूर्वक टीम के सभी साथियों के साथ तालमेल बनाकर खेलना।"
          },
          {
            title: "बेटी के नाम पत्र (उपवाचक: सम्मक्का-सारक्का जातरा)",
            titleTe: "बेटी के नाम पत्र (उपवाचक: सम्मक्का-सारक्का जातरा)",
            sem: "Semester 1",
            sub1: ["जवाहरलाल नेहरू का ऐतिहासिक पत्र", "साहस और निर्भयता"],
            sub2: ["पत्र शैली एवं लोक-सांस्कृतिक मेला"],
            c1: "जवाहरलाल नेहरू ने नैनी जेल से इंदिरा को जन्मदिन पर लिखे पत्र में निडर होकर सत्य के पक्ष में सिपाही बनने की प्रेरणा दी, तथा उपवाचक में जननायिका सम्मक्का-सारक्का की वीरता का परिचय मिलता है।",
            ex1: "बापू के नेतृत्व में जन-आंदोलन ने आम लोगों को निडर और कर्तव्यनिष्ठ सिपाही बना दिया।",
            rx1: "बिना किसी भय के सत्य बोलना तथा भारतीय लोक-परंपराओं का सम्मान करना।"
          },
          {
            title: "मेरा जीवन",
            titleTe: "मेरा जीवन",
            sem: "Semester 2",
            sub1: ["सुभद्रा कुमारी चौहान की आत्मकथ्यात्मक कविता", "सरल व आनंदमय दृष्टिकोण"],
            sub2: ["भाववाचक संज्ञा एवं मुहावरे"],
            c1: "कवयित्री सुभद्रा कुमारी चौहान 'मेरा जीवन' कविता में छोटे-छोटे सुखों में संतोष, करुणा और उत्साह खोजकर जीवन को सुंदर व उपयोगी बनाने की कला सिखाती हैं।",
            ex1: "मेहनत, स्नेह और आशा से भरा मन कठिन समय में भी मुस्कान ढूँढ लेता है।",
            rx1: "दैनिक जीवन की छोटी उपलब्धियों पर संतोष व आभार व्यक्त करते हुए आगे बढ़ना।"
          },
          {
            title: "यक्ष प्रश्न",
            titleTe: "यक्ष प्रश्न",
            sem: "Semester 2",
            sub1: ["महाभारत प्रसंग (युधिष्ठिर-यक्ष संवाद)", "विवेक, धैर्य व धर्म"],
            sub2: ["प्रश्नवाचक एवं मिश्र वाक्य"],
            c1: "महाभारत के वनपर्व से संकलित 'यक्ष प्रश्न' पाठ में युधिष्ठिर यक्ष के गूढ़ नैतिक प्रश्नों का विवेकपूर्ण उत्तर देकर सिद्ध करते हैं कि धैर्य, सत्य और विद्या ही मनुष्य के सच्चे मित्र हैं।",
            ex1: "सच्चा सुख संतोष से और सच्चा गौरव अच्छे चरित्र व विनय से प्राप्त होता है।",
            rx1: "विवेकपूर्ण चिंतन करना तथा संकट में जल्दबाज़ी के बजाय शांत बुद्धि से निर्णय लेना।"
          },
          {
            title: "रमज़ान (उपवाचक: बुद्धिमान बालक)",
            titleTe: "रमज़ान (उपवाचक: बुद्धिमान बालक)",
            sem: "Semester 2",
            sub1: ["सांस्कृतिक पर्व व सद्भाव", "सहयोग, दान व भाईचारा"],
            sub2: ["संधि एवं तार्किक संवाद"],
            c1: "रमज़ान पाठ आत्म-संयम, करुणा, ज़रूरतमंदों की सहायता और ईद की भाईचारे भरी खुशियों को दर्शाता है, जबकि उपवाचक 'बुद्धिमान बालक' हाज़िरजवाबी व न्यायप्रियता सिखाता है।",
            ex1: "सभी पर्व आपसी मेलजोल, सेवा और शांति के सूत्र को मजबूत बनाते हैं।",
            rx1: "त्योहारों पर समाज के सभी वर्गों और मित्रों के साथ प्रेमपूर्वक खुशियाँ बाँटना।"
          },
          {
            title: "अमर वाणी",
            titleTe: "अमर वाणी",
            sem: "Semester 2",
            sub1: ["कबीरदास और रहीम के नीति दोहे", "मधुर वचन व परोपकार"],
            sub2: ["दोहा छंद व शब्दार्थ बोध"],
            c1: "संत कबीर और कवि रहीम के अमर दोहे अहंकार त्यागने, मधुर वचन बोलने, सत्संगति अपनाने और परोपकार के लिए संपत्ति का सदुपयोग करने का शाश्वत संदेश देते हैं।",
            ex1: "कबीर ने कहा — ऐसी बानी बोलिए मन का आपा खोय, औरन को शीतल करे आपहुँ शीतल होय।",
            rx1: "कक्षा और परिवार में अहंकार छोड़कर मधुर व विनम्र वाणी का प्रयोग करना।"
          },
          {
            title: "सुनीता विलियम्स",
            titleTe: "सुनीता विलियम्स",
            sem: "Semester 2",
            sub1: ["अंतरिक्ष यात्री की जीवनी", "अंतर्राष्ट्रीय अंतरिक्ष स्टेशन (आईएसएस)"],
            sub2: ["वैज्ञानिक शब्दावली व काल"],
            c1: "भारतीय मूल की प्रसिद्ध अंतरिक्ष यात्री सुनीता विलियम्स की जीवनी विद्यार्थियों को वैज्ञानिक जिज्ञासा, कठिन प्रशिक्षण और अंतरिक्ष में जीवन की चुनौतियों से परिचित कराती है।",
            ex1: "निरंतर परिश्रम और साहस से अंतरिक्ष में सर्वाधिक समय तक स्पेसवॉक के कीर्तिमान स्थापित किए गए।",
            rx1: "विज्ञान एवं अंतरिक्ष प्रौद्योगिकी के क्षेत्र में बड़े लक्ष्य निर्धारित करना।"
          },
          {
            title: "जागो ग्राहक जागो! (उपवाचक: अपना स्थान स्वयं बनायें)",
            titleTe: "जागो ग्राहक जागो! (उपवाचक: अपना स्थान स्वयं बनायें)",
            sem: "Semester 2",
            sub1: ["उपभोक्ता अधिकार एवं कर्तव्य", "अधिकतम खुदरा मूल्य, आईएसआई/एगमार्क"],
            sub2: ["औपचारिक पत्र व बिल जाँच"],
            c1: "यह अत्यंत उपयोगी पाठ खरीदारी करते समय पक्का बिल माँगने, अधिकतम खुदरा मूल्य व समाप्ति तिथि जाँचने और उपभोक्ता अधिकारों के प्रति सजग रहने तथा ईमानदारी से आगे बढ़ने की शिक्षा देता है।",
            ex1: "सामान खरीदने से पहले वजन, गुणवत्ता प्रमाण (आईएसआई/एगमार्क) और रसीद की जाँच अवश्य करनी चाहिए।",
            rx1: "बाज़ार से कोई भी पैकेट वाली वस्तु खरीदते समय उसकी समाप्ति तिथि व रसीद देखना।"
          }
        ])
      },
      {
        id: "c9-english",
        name: "English",
        nameTe: "ఆంగ్ల భాష (Our World through English - 9)",
        icon: "📖",
        textbookTitle: "Our World through English - Class 9 (AP SCERT)",
        textbookTitleTe: "ఇంగ్లీష్ - 9వ తరగతి",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "6 thematic units: Humour, Games & Sports, School Life, Environment, Disasters, and Freedom with Reading A, B, C.",
        descriptionTe: "6 యూనిట్లు: హాస్యం, క్రీడలు, పాఠశాల జీవనం, పర్యావరణం, విపత్తులు మరియు స్వాతంత్ర్యం.",
        chapters: buildChapters(9, "English", "c9-eng", [
          { title: "Unit 1: Humour (The Snake and the Mirror, The Duck and the Kangaroo)", titleTe: "యూనిట్ 1: హాస్యం", sem: "Semester 1", sub1: ["Vaikom Muhammad Basheer's Humorous Narrative", "Past Continuous & Phrasal Verbs"], c1: "A young doctor's frightening encounter with a cobra turns hilarious when the snake admires itself in a mirror.", ex1: "Irony: the proud doctor realizes he owns almost nothing when a thief steals his coat.", rx1: "Seeing humour calmly even after tense moments." },
          { title: "Unit 2: Games and Sports (True Height, V.V.S. Laxman)", titleTe: "యూనిట్ 2: క్రీడలు", sem: "Semester 1", sub1: ["Michael Stone's Pole Vault Victory", "Dedication of V.V.S. Laxman"], c1: "Blind athlete Michael Stone clears a record pole vault through mental visualization, grit, and support.", ex1: "Adverbial clauses and sports interview writing.", rx1: "Practicing discipline in sports and academics." },
          { title: "Unit 3: School Life (Swami Is Expelled from School)", titleTe: "యూనిట్ 3: పాఠశాల జీవనం", sem: "Semester 1", sub1: ["R.K. Narayan's Malgudi Days", "Homework & Teacher-Student Bond"], c1: "Swami's dramatic school scene contrasts fear of harsh punishment with kind mentorship.", ex1: "Direct and indirect speech conversions.", rx1: "Communicating openly with teachers when struggling." },
          { title: "Unit 4: Environment (What Is Man Without the Beasts?, The River)", titleTe: "యూనిట్ 4: పర్యావరణం", sem: "Semester 2", sub1: ["Chief Seattle's Speech", "Ecological Interdependence"], c1: "Chief Seattle's powerful speech reminds humanity that Earth does not belong to us—we belong to Earth.", ex1: "'All things are connected like the blood that unites one family.'", rx1: "Conserving rivers and native trees." },
          { title: "Unit 5: Disasters (A Havoc of Flood, The Ham Radio)", titleTe: "యూనిట్ 5: విపత్తులు", sem: "Semester 2", sub1: ["Kurnool Flood Relief", "Amateur Ham Radio Communication"], c1: "Chronicles flood relief teamwork and how battery-powered Ham Radio connects rescuers when cell towers fail.", ex1: "Disaster news report writing.", rx1: "Knowing emergency communication plans in flood-prone regions." },
          { title: "Unit 6: Freedom (A Long Walk to Freedom, An Icon of Civil Rights)", titleTe: "యూనిట్ 6: స్వాతంత్ర్యం", sem: "Semester 2", sub1: ["Nelson Mandela's Speech", "Martin Luther King Jr."], c1: "Explores courage against apartheid and racial injustice through Mandela and Dr. Martin Luther King Jr.", ex1: "Relative clauses using who, which, that.", rx1: "Standing up respectfully for fairness and human dignity." }
        ])
      },
      {
        id: "c9-math",
        name: "Mathematics",
        nameTe: "గణితం - 9వ తరగతి",
        icon: "📐",
        textbookTitle: "Mathematics - Class 9 (AP SCERT)",
        textbookTitleTe: "గణితం - 9వ తరగతి",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "Real numbers, polynomials, coordinate geometry, linear equations in 2 variables, Euclid's geometry, lines & angles, triangles, quadrilaterals, circles, Heron's formula, volumes, statistics & probability.",
        descriptionTe: "వాస్తవ సంఖ్యలు, బహుపదులు, నిరూపక జామితి, యూక్లిడ్ జామితి, త్రిభుజాలు, వృత్తాలు మరియు సాంఖ్యాక శాస్త్రం.",
        chapters: buildChapters(9, "Mathematics", "c9-math", [
          { title: "Real Numbers", titleTe: "వాస్తవ సంఖ్యలు", sem: "Semester 1", sub1: ["Rational vs Irrational Numbers (√2, √3, π)", "Laws of Radicals & Rationalising Denominators"], c1: "Real numbers combine rational (terminating or repeating decimals) and irrational numbers (non-terminating, non-repeating). √2 ≈ 1.414... is irrational.", ex1: "Rationalise 1/√2 = √2 / 2.", rx1: "Diagonal of a 1 m square tile is √2 m." },
          { title: "Polynomials", titleTe: "బహుపదులు", sem: "Semester 1", sub1: ["Degree & Zeroes of Polynomial", "Remainder & Factor Theorems", "Algebraic Identities (a+b)³, a³+b³+c³-3abc"], c1: "Remainder Theorem: dividing p(x) by (x - a) leaves remainder p(a). Factor Theorem: (x - a) is a factor iff p(a) = 0.", ex1: "For p(x) = x² - 5x + 6, p(2) = 0 so (x - 2) is a factor.", rx1: "Modelling area and volume formulas algebraically." },
          { title: "Coordinate Geometry", titleTe: "నిరూపక జామితి", sem: "Semester 1", sub1: ["Cartesian Plane & 4 Quadrants", "Abscissa (x) & Ordinate (y)"], c1: "Points are located by (x, y): Q1 (+,+), Q2 (-,+), Q3 (-,-), Q4 (+,-). Points on X-axis have y = 0.", ex1: "(-4, 3) lies in Quadrant II.", rx1: "GPS latitude-longitude and seating grids." },
          { title: "Linear Equations in Two Variables", titleTe: "రెండు చరరాశులలో రేఖీయ సమీకరణాలు", sem: "Semester 1", sub1: ["ax + by + c = 0", "Infinitely Many Solutions & Straight Line Graph"], c1: "A linear equation in two variables has infinitely many (x, y) solutions forming a straight line on a graph.", ex1: "x + y = 5 has solutions (0,5), (2,3), (5,0)...", rx1: "Representing two items bought within a fixed budget." },
          { title: "Introduction to Euclid's Geometry", titleTe: "యూక్లిడ్ జామితి పరిచయం", sem: "Semester 1", sub1: ["Axioms vs Postulates", "Euclid's 5 Postulates"], c1: "Axioms apply across all math (things equal to the same thing are equal to each other); postulates are geometry-specific assumptions.", ex1: "A unique straight line passes through two distinct points.", rx1: "Logical deductive reasoning used in proofs." },
          { title: "Lines and Angles", titleTe: "రేఖలు మరియు కోణాలు", sem: "Semester 1", sub1: ["Linear Pair Axiom", "Parallel Lines & Transversal Theorems", "Angle Sum of Triangle = 180°"], c1: "Vertically opposite angles are equal. If a transversal makes equal alternate interior angles, the lines are parallel.", ex1: "Linear pair: adjacent angles on a straight line sum to 180°.", rx1: "Designing parallel stair railings and roof beams." },
          { title: "Triangles", titleTe: "త్రిభుజాలు", sem: "Semester 1", sub1: ["Congruence Criteria (SAS, ASA, AAS, SSS, RHS)", "Isosceles Triangle Theorem & Inequalities"], c1: "Two triangles are congruent if identical in size and shape via SAS, ASA, SSS, or RHS. Angles opposite equal sides are equal.", ex1: "In ΔABC, AB = AC implies ∠B = ∠C.", rx1: "Ensuring rigid equal triangular frames in roof trusses." },
          { title: "Quadrilaterals", titleTe: "చతుర్భుజాలు", sem: "Semester 2", sub1: ["Parallelogram Properties", "Mid-Point Theorem"], c1: "Mid-Point Theorem: the segment joining midpoints of two sides of a triangle is parallel to the third side and half its length.", ex1: "A diagonal divides a parallelogram into two congruent triangles.", rx1: "Splitting a field evenly using midpoints." },
          { title: "Areas of Parallelograms and Triangles", titleTe: "సమాంతర చతుర్భుజాలు మరియు త్రిభుజాల వైశాల్యాలు", sem: "Semester 2", sub1: ["Same Base & Between Same Parallels"], c1: "Parallelograms on the same base and between the same parallels have equal area; a triangle on the same base has half that area.", ex1: "Area(ΔABC) = ½ Area(Parallelogram ABCD).", rx1: "Comparing land plot areas with equal base and height." },
          { title: "Circles", titleTe: "వృత్తాలు", sem: "Semester 2", sub1: ["Chords & Perpendicular from Centre", "Angle Subtended at Centre vs Circle", "Cyclic Quadrilaterals"], c1: "Angle subtended by an arc at the centre is double the angle at any point on the remaining circle. Opposite angles of a cyclic quadrilateral sum to 180°.", ex1: "Angle in a semicircle is always 90°.", rx1: "Designing circular arches and gears." },
          { title: "Constructions", titleTe: "నిర్మాణాలు", sem: "Semester 2", sub1: ["Angle Bisector & Perpendicular Bisector", "Constructing Triangles with Given Sum/Difference"], c1: "Compass-and-straightedge geometric constructions of 60°, 90°, 45° angles and triangles.", ex1: "Constructing ΔABC given base BC, ∠B, and AB + AC.", rx1: "Technical drafting and architectural blueprints." },
          { title: "Heron's Formula", titleTe: "హెరాన్ సూత్రం", sem: "Semester 2", sub1: ["Semi-perimeter s = (a+b+c)/2", "Area = √[s(s-a)(s-b)(s-c)]"], c1: "Finds the area of any triangle when only all three side lengths a, b, c are known, without needing height.", ex1: "For sides 3, 4, 5: s = 6, Area = √(6×3×2×1) = 6 sq units.", rx1: "Measuring irregular triangular land plots by walking their boundaries." },
          { title: "Surface Areas and Volumes", titleTe: "ఉపరితల వైశాల్యాలు మరియు ఘనపరిమాణాలు", sem: "Semester 2", sub1: ["Right Circular Cone (CSA = πrl, V = ⅓πr²h)", "Sphere & Hemisphere (SA = 4πr², V = 4/3 πr³)"], c1: "Connects slant height l = √(r² + h²) for cones and surface area/volume formulas for spheres and hemispheres.", ex1: "Volume of a cone is one-third of a cylinder with same radius and height.", rx1: "Ice-cream cones, domes, and spherical sports balls." },
          { title: "Statistics", titleTe: "సాంఖ్యాక శాస్త్రం", sem: "Semester 2", sub1: ["Bar Graphs, Histograms (Uniform & Varying Width) & Frequency Polygons", "Mean, Median, Mode of Ungrouped Data"], c1: "Visualizes continuous grouped data using histograms and frequency polygons.", ex1: "Median is the middle term when sorted (or average of two middle terms).", rx1: "Analysing student mark distributions." },
          { title: "Probability", titleTe: "సంభావ్యత", sem: "Semester 2", sub1: ["Experimental (Empirical) Probability", "Coins, Dice & Survey Trials"], c1: "Empirical probability P(E) = Number of trials where E happened / Total trials. Always lies between 0 and 1.", ex1: "Tossing a coin 100 times and recording 52 heads gives P(H) = 0.52.", rx1: "Weather rain chances and quality testing." }
        ])
      },
      {
        id: "c9-physci",
        name: "Physical Science",
        nameTe: "భౌతిక శాస్త్రం - 9వ తరగతి",
        icon: "⚡",
        textbookTitle: "Physical Science - Class 9 (AP SCERT)",
        textbookTitleTe: "భౌతిక శాస్త్రం - 9వ తరగతి",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "Matter, Pure Substances, Atoms & Molecules, Structure of Atom, Motion, Force & Laws of Motion, Gravitation, Work & Energy, Sound.",
        descriptionTe: "పదార్థం, పరమాణువు నిర్మాణం, చలన నియమాలు, గురుత్వాకర్షణ, పని-శక్తి మరియు ధ్వని.",
        chapters: buildChapters(9, "Physical Science", "c9-phy", [
          { title: "Matter in Our Surroundings", titleTe: "మన చుట్టూ ఉన్న పదార్థం", sem: "Semester 1", sub1: ["States of Matter (Solid, Liquid, Gas)", "Latent Heat, Evaporation & Cooling"], c1: "Particles of matter have space, move continuously, and attract each other. Evaporation causes cooling by absorbing latent heat.", ex1: "Sweating cools our body and earthen pots keep water cool in summer.", rx1: "Using cotton clothes in hot Andhra summers." },
          { title: "Is Matter Around Us Pure?", titleTe: "మన చుట్టూ ఉన్న పదార్థం స్వచ్ఛమైనదేనా?", sem: "Semester 1", sub1: ["Solutions, Suspensions & Colloids (Tyndall Effect)", "Chromatography, Centrifugation & Distillation"], c1: "Pure substances are elements/compounds. Colloids scatter light (Tyndall effect). Mixtures are separated physically.", ex1: "Centrifugation separates cream from milk; distillation separates miscible liquids.", rx1: "Purifying drinking water and separating cream." },
          { title: "Atoms and Molecules", titleTe: "పరమాణువులు మరియు అణువులు", sem: "Semester 1", sub1: ["Laws of Conservation of Mass & Constant Proportions", "Dalton's Atomic Theory & Mole Concept"], c1: "Mass is conserved in chemical reactions. 1 mole = 6.022 × 10²³ particles (Avogadro number). Chemical formulas balance valencies.", ex1: "Water (H₂O) always has Hydrogen:Oxygen mass ratio 1:8.", rx1: "Reading chemical formulas on medicine and fertilizer labels." },
          { title: "Structure of the Atom", titleTe: "పరమాణు నిర్మాణం", sem: "Semester 1", sub1: ["Electron, Proton, Neutron", "Bohr's Shell Model (2n²), Valency, Isotopes & Isobars"], c1: "Rutherford discovered the nucleus; Bohr placed electrons in K, L, M, N shells (max 2n²). Atomic number Z = protons; Mass number A = p + n.", ex1: "Carbon (Z=6) has configuration 2, 4 and valency 4.", rx1: "Isotopes like Cobalt-60 in medicine and Iodine-131 for thyroid care." },
          { title: "Motion", titleTe: "చలనం", sem: "Semester 1", sub1: ["Distance vs Displacement, Speed vs Velocity", "Acceleration & 3 Equations of Motion (v=u+at, s=ut+½at², v²-u²=2as)"], c1: "Velocity includes direction; acceleration is rate of change of velocity (m/s²). Area under velocity-time graph gives displacement.", ex1: "A car starting from rest (u=0) accelerating at 2 m/s² for 5 s reaches v = 10 m/s.", rx1: "Understanding train braking distance and acceleration." },
          { title: "Force and Laws of Motion", titleTe: "బలం మరియు చలన నియమాలు", sem: "Semester 2", sub1: ["Newton's 1st Law (Inertia)", "2nd Law (F = ma, Momentum p = mv)", "3rd Law (Action = -Reaction)"], c1: "1st Law: bodies resist change in state (inertia). 2nd Law: F = ma (Newton). 3rd Law: every action has an equal and opposite reaction.", ex1: "Seatbelts protect passengers from forward inertia during sudden braking.", rx1: "Rocket propulsion pushing exhaust down to lift upward." },
          { title: "Gravitation", titleTe: "గురుత్వాకర్షణ", sem: "Semester 2", sub1: ["Universal Law F = GMm/d²", "Mass vs Weight (W = mg)", "Archimedes' Principle & Buoyancy"], c1: "Gravity attracts all masses inversely with square of distance. Weight on Moon is 1/6th of Earth; mass stays constant everywhere.", ex1: "Ships float because buoyant upward force equals displaced water weight.", rx1: "Hydrometers and lactometers testing liquid density." },
          { title: "Work and Energy", titleTe: "పని మరియు శక్తి", sem: "Semester 2", sub1: ["Work W = F·s (Joule)", "Kinetic Energy (½mv²) & Potential Energy (mgh)", "Law of Conservation of Energy & Power (Watt)"], c1: "Energy cannot be created or destroyed, only transformed. Power = Work / Time (1 kWh = 3.6 × 10⁶ J = 1 electrical unit).", ex1: "Water stored in Nagarjuna Sagar dam holds PE (mgh) converted to KE and electricity.", rx1: "Reading domestic electricity bills in kWh units." },
          { title: "Sound", titleTe: "ధ్వని", sem: "Semester 2", sub1: ["Longitudinal Waves & Wavelength/Frequency (v = λν)", "Echo, Reverberation & SONAR / Ultrasound"], c1: "Sound travels as compressions and rarefactions. Echo requires minimum 17.2 m distance (0.1 s persistence). Ultrasound (>20 kHz) powers SONAR and medical imaging.", ex1: "v = λ × ν connects wave speed, wavelength, and frequency.", rx1: "Measuring ocean depth with SONAR and ultrasound scans." }
        ])
      },
      {
        id: "c9-biosci",
        name: "Biological Science",
        nameTe: "జీవ శాస్త్రం - 9వ తరగతి",
        icon: "🧬",
        textbookTitle: "Biological Science - Class 9 (AP SCERT)",
        textbookTitleTe: "జీవ శాస్త్రం - 9వ తరగతి",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "The Fundamental Unit of Life (Cell), Tissues, Diversity in Living Organisms, Why Do We Fall Ill?, Natural Resources, Improvement in Food Resources.",
        descriptionTe: "కణం, కణజాలాలు, జీవవైవిధ్యం, ఆరోగ్యం మరియు ఆహార వనరుల మెరుగుదల.",
        chapters: buildChapters(9, "Biological Science", "c9-bio", [
          { title: "The Fundamental Unit of Life (Cell)", titleTe: "జీవం యొక్క మౌలిక ప్రమాణం (కణం)", sem: "Semester 1", sub1: ["Osmosis & Diffusion across Plasma Membrane", "Cell Organelles (ER, Golgi, Lysosomes, Mitochondria, Plastids, Vacuoles)"], c1: "Mitochondria are cell 'powerhouses' (ATP); lysosomes digest waste; plastids perform photosynthesis; osmosis moves water across semi-permeable membranes.", ex1: "Raisins swell in pure water (hypotonic) and shrink in concentrated salt water (hypertonic).", rx1: "Pickling uses salt/sugar to draw water out of microbes by osmosis." },
          { title: "Tissues", titleTe: "కణజాలాలు", sem: "Semester 1", sub1: ["Plant Tissues (Meristematic & Permanent: Xylem, Phloem)", "Animal Tissues (Epithelial, Connective, Muscular, Nervous)"], c1: "A tissue is a group of similar cells performing a specialized job. Neurons transmit rapid electrical impulses; blood is a fluid connective tissue.", ex1: "Striated muscles are voluntary; cardiac muscles beat tirelessly.", rx1: "Understanding how tendons join muscle to bone." },
          { title: "Diversity in Living Organisms", titleTe: "జీవులలో వైవిధ్యం", sem: "Semester 1", sub1: ["Five Kingdom Classification (Monera, Protista, Fungi, Plantae, Animalia)", "Plant & Animal Phyla + Binomial Nomenclature"], c1: "Whittaker's 5 kingdoms classify life by cell type, nutrition, and body design. Linnaeus introduced two-part scientific naming (Genus species).", ex1: "Homo sapiens (humans); Mangifera indica (mango).", rx1: "Identifying monocot (rice) vs dicot (groundnut) seeds." },
          { title: "Why Do We Fall Ill?", titleTe: "మనం ఎందుకు అనారోగ్యం పాలవుతాము?", sem: "Semester 2", sub1: ["Acute vs Chronic Diseases", "Infectious Agents & Vectors", "Immunity & Vaccination"], c1: "Health is physical, mental, and social well-being. Antibiotics block bacterial cell-wall synthesis (ineffective against viruses!). Vaccines train immune memory.", ex1: "Anopheles mosquito spreads malaria; Aedes spreads dengue.", rx1: "Preventing stagnant water around homes to stop mosquito breeding." },
          { title: "Natural Resources", titleTe: "సహజ వనరులు", sem: "Semester 2", sub1: ["Biogeochemical Cycles (Water, Nitrogen, Carbon, Oxygen)", "Ozone Layer & Greenhouse Effect"], c1: "Matter cycles continuously between living and non-living reservoirs. Ozone (O₃) shields Earth from harmful UV rays.", ex1: "CFC gases damaged ozone until phased out globally.", rx1: "Reducing carbon footprint by saving power and planting trees." },
          { title: "Improvement in Food Resources", titleTe: "ఆహార వనరులలో మెరుగుదల", sem: "Semester 2", sub1: ["Crop Variety & Yield Improvement", "Crop Protection & Animal Husbandry (Dairy, Poultry, Fisheries, Apiculture)"], c1: "Covers hybridisation, macro/micro-nutrients, mixed/inter-cropping, organic farming, and sustainable aquaculture/beekeeping.", ex1: "Coastal AP aquaculture and dairy cooperatives boost farmer income.", rx1: "Crop rotation with legumes naturally restores soil fertility." }
        ])
      },
      {
        id: "c9-social",
        name: "Social Studies",
        nameTe: "సాంఘిక శాస్త్రం - 9వ తరగతి",
        icon: "🌍",
        textbookTitle: "Social Studies - Class 9 (Geography, History, Civics, Economics)",
        textbookTitleTe: "సాంఘిక శాస్త్రం - 9వ తరగతి",
        edition: "AP SCERT Official Textbook",
        verified: true,
        description: "India Size/Features/Drainage/Climate, French & Russian Revolutions, Nazism, Democracy, Constitutional Design, Electoral Politics, Palampur & Poverty.",
        descriptionTe: "భారత భూగోళం, ప్రపంచ విప్లవాలు, ప్రజాస్వామ్యం, ఎన్నికలు మరియు ఆర్థిక శాస్త్రం.",
        chapters: buildChapters(9, "Social Studies", "c9-soc", [
          { title: "India – Size and Location (Geography)", titleTe: "భారతదేశం – పరిమాణం & ఉనికి", sem: "Semester 1", sub1: ["Latitudinal/Longitudinal Extent & IST (82°30'E)", "Neighbours & Strategic Indian Ocean Position"], c1: "India spans 8°4'N to 37°6'N and 68°7'E to 97°25'E; 82°30'E passing near Mirzapur/Kakinada sets Indian Standard Time (+5:30 GMT).", ex1: "Tropic of Cancer (23°30'N) divides India into nearly two equal halves.", rx1: "Understanding why AP & Arunachal share the same IST clock." },
          { title: "Physical Features & Drainage of India (Geography)", titleTe: "భారత భౌతిక స్వరూపాలు & నదీ వ్యవస్థలు", sem: "Semester 1", sub1: ["Himalayas, Northern Plains, Peninsular Plateau, Coastal Plains & Islands", "Himalayan vs Peninsular Rivers (Godavari, Krishna)"], c1: "Contrasts perennial Himalayan rivers (Ganga, Brahmaputra) with seasonal peninsular rivers—Godavari ('Dakshin Ganga') and Krishna flowing eastward through AP.", ex1: "Godavari originates at Trimbakeshwar and forms a fertile delta in AP.", rx1: "Locating Polavaram, Nagarjuna Sagar, and Prakasam Barrage." },
          { title: "Climate, Natural Vegetation & Population (Geography)", titleTe: "శీతోష్ణస్థితి, అడవులు & జనాభా", sem: "Semester 2", sub1: ["Indian Monsoon Mechanism", "Population Growth & Literacy"], c1: "Explains seasonal monsoon wind reversal, Western/Eastern Ghats rainfall patterns, and human population composition.", ex1: "Coastal AP receives rain from both Southwest Monsoon and Northeast Retreating Monsoon cyclones.", rx1: "Preparing safely for October–November Bay of Bengal cyclones." },
          { title: "The French Revolution (History)", titleTe: "ఫ్రెంచ్ విప్లవం", sem: "Semester 1", sub1: ["1789 Estates System & Storming of Bastille", "Declaration of Rights of Man & Citizen"], c1: "The 1789 French Revolution ended absolute monarchy and spread ideals of Liberty, Equality, and Fraternity worldwide.", ex1: "Third Estate carried 100% of taxes despite 90%+ population.", rx1: "Recognizing how modern constitutions protect citizen equality." },
          { title: "Socialism in Europe, Russian Revolution & Nazism (History)", titleTe: "రష్యన్ విప్లవం & నాజీయిజం", sem: "Semester 2", sub1: ["1917 Bolshevik Revolution", "Weimar Republic & Danger of Dictatorship"], c1: "Contrasts socialist movements in Russia with how Hitler exploited economic crisis to establish Nazi dictatorship and World War II horrors.", ex1: "Shows why democratic checks and human rights must always be defended.", rx1: "Valuing free press and constitutional rights." },
          { title: "Democracy & Constitutional Design (Civics)", titleTe: "ప్రజాస్వామ్యం & రాజ్యాంగ రూపకల్పన", sem: "Semester 1", sub1: ["Meaning of Democracy", "Making of Indian & South African Constitutions"], c1: "Democracy requires free and fair elections, rule of law, one-person-one-vote, and respect for minority rights.", ex1: "India's Constituent Assembly drafted the Constitution between 1946 and 1949.", rx1: "Practicing democratic voting in school student councils." },
          { title: "Electoral Politics, Institutions & Rights (Civics)", titleTe: "ఎన్నికల రాజకీయాలు, సంస్థలు & హక్కులు", sem: "Semester 2", sub1: ["Election Commission of India", "Parliament, Executive, Judiciary & 6 Fundamental Rights"], c1: "Explains reserved constituencies, independent Election Commission, Prime Minister/Cabinet accountability, and enforceable Fundamental Rights.", ex1: "Right to Constitutional Remedies lets citizens approach courts if rights are violated.", rx1: "Understanding voter IDs and EVMs." },
          { title: "Village Palampur & People as Resource (Economics)", titleTe: "పాలంపూర్ గ్రామం & వనరుగా ప్రజలు", sem: "Semester 1", sub1: ["4 Factors of Production (Land, Labour, Capital, Enterprise)", "Education & Health as Human Capital"], c1: "Illustrates farm/non-farm rural production and proves that investing in education and healthcare turns population into productive human capital.", ex1: "Multiple cropping grows more than one crop on the same land per year.", rx1: "Understanding why schooling raises future earning and well-being." },
          { title: "Poverty & Food Security in India (Economics)", titleTe: "పేదరికం & ఆహార భద్రత", sem: "Semester 2", sub1: ["Poverty Line & Welfare Schemes", "Buffer Stock, MSP & Public Distribution System (Ration Shops)"], c1: "Food security ensures Availability, Accessibility, and Affordability via FCI buffer stocks, Minimum Support Price (MSP), and ration shops.", ex1: "Antyodaya and PDS ration cards provide subsidized rice/grains.", rx1: "Understanding how Fair Price Shops protect vulnerable families." }
        ])
      }
    ]
  };

  /* ========================================================================
     CLASS 10 — AP SCERT OFFICIAL CURRICULUM (SSC 2024-25 / 2025-26)
     Subjects: Telugu, Hindi, English (First Flight), Mathematics,
               Physical Science, Biological Science, Social Studies
     ======================================================================== */
  AP_SCERT_SYLLABUS[10] = {
    grade: 10,
    stage: "Secondary Stage — SSC Public Exam (Class 10)",
    stageTe: "పదవ తరగతి — SSC పబ్లిక్ పరీక్ష",
    board: "AP SCERT (Andhra Pradesh State Board)",
    academicYear: "2024–25 / 2025–26",
    subjects: [
      {
        id: "c10-telugu",
        name: "Telugu",
        nameTe: "తెలుగు పరిమళం - 10",
        forceTelugu: true,
        icon: "🪶",
        textbookTitle: "తెలుగు పరిమళం - 10 & రామాయణం (ప్రథమ భాష)",
        textbookTitleTe: "తెలుగు పరిమళం - 10",
        edition: "AP SCERT Official (2024–25 Revised)",
        verified: true,
        description: "ప్రత్యక్ష దైవాలు, బతుకు గంప, శతక మాధుర్యం, ఉపన్యాస కళ, జలియన్ వాలా బాగ్, ప్రకృతి సందేశం, కన్యాశుల్కం మరియు రామాయణం.",
        descriptionTe: "పదవ తరగతి AP SCERT కొత్త పాఠ్యపుస్తకం, వ్యాకరణం, ఛందస్సు & అలంకారాలు.",
        chapters: buildChapters(10, "Telugu", "c10-tel", [
          { title: "ప్రత్యక్ష దైవాలు (Visible Gods — Parents)", titleTe: "ప్రత్యక్ష దైవాలు", sem: "Annual", sub1: ["మాతృపితృ సేవ", "ప్రాచీన పద్య భాగం"], c1: "Honours parents as visible gods on Earth through classical Telugu verses and moral reflection.", ex1: "తల్లిదండ్రులను గౌరవించడం మన ప్రథమ కర్తవ్యం.", rx1: "Caring for parents and grandparents respectfully." },
          { title: "బతుకు గంప (Basket of Livelihood)", titleTe: "బతుకు గంప", sem: "Annual", sub1: ["శ్రమజీవుల జీవితం", "వచన ప్రక్రియ"], c1: "Portrays the dignity, hardship, and resilience of rural working families.", ex1: "శ్రామికుల కృషిని గౌరవించడం.", rx1: "Appreciating everyday workers in villages and towns." },
          { title: "శతక మాధుర్యం (Sweetness of Sataka Verses)", titleTe: "శతక మాధుర్యం", sem: "Annual", sub1: ["వేమన, సుమతి, భాస్కర శతకాలు", "ప్రతిపదార్థం & భావం"], c1: "Exam-ready classical Telugu sataka verses teaching ethics, patience, and true scholarship.", ex1: "శతక పద్యాలలో నీతి మరియు లోకజ్ఞానం.", rx1: "Quoting classical verses accurately in SSC essay answers." },
          { title: "ఉపన్యాస కళ (The Art of Public Speaking)", titleTe: "ఉపన్యాస కళ", sem: "Annual", sub1: ["వక్తృత్వ నైపుణ్యం", "సభా కంపం జయించడం"], c1: "Explains preparation, voice modulation, clarity, and confidence required to deliver an impactful speech.", ex1: "విషయ అవగాహన + స్పష్టమైన ఉచ్చారణ = గొప్ప ఉపన్యాసం.", rx1: "Delivering confident speeches in school assemblies." },
          { title: "జలియన్ వాలా బాగ్ (Jallianwala Bagh)", titleTe: "జలియన్ వాలా బాగ్", sem: "Annual", sub1: ["స్వాతంత్ర్య సమర చరిత్ర", "కరుణ – వీర రసాలు"], c1: "Commemorates the 1919 Jallianwala Bagh martyrs and India's united resolve for freedom.", ex1: "1919 ఏప్రిల్ 13న జరిగిన చారిత్రక ఘటన.", rx1: "Respecting sacrifices made for Indian democracy." },
          { title: "ప్రకృతి సందేశం (Nature's Message)", titleTe: "ప్రకృతి సందేశం", sem: "Annual", sub1: ["పర్యావరణ కవిత్వం", "చెట్లు – నదుల విలువ"], c1: "Conveys nature's quiet lessons on generosity, balance, and environmental conservation.", ex1: "చెట్లు ఫలాలు ఇతరులకే ఇస్తాయి — పరోపకార సందేశం.", rx1: "Saving water and greening school campuses." },
          { title: "చేజారిన బాల్యం & జీవని (Lost Childhood & Biography)", titleTe: "చేజారిన బాల్యం & జీవని", sem: "Annual", sub1: ["బాల కార్మిక వ్యవస్థ వ్యతిరేకత", "జీవిత చరిత్ర ప్రక్రియ"], c1: "Raises awareness against child labour and stresses every child's right to education.", ex1: "ప్రతి బాలబాలికకు బడిలో చదువుకునే హక్కు ఉంది.", rx1: "Supporting Right to Education awareness." },
          { title: "రాజధర్మం (Duty of Governance)", titleTe: "రాజధర్మం", sem: "Annual", sub1: ["ప్రజా సంక్షేమం", "ప్రాచీన సాహిత్యం"], c1: "Presents classical principles of just, compassionate governance for public welfare.", ex1: "ప్రజల సుఖమే పాలకుని ధర్మం.", rx1: "Understanding civic accountability." },
          { title: "కన్యాశుల్కం (Kanyasulkam)", titleTe: "కన్యాశుల్కం", sem: "Annual", sub1: ["గురజాడ అప్పారావు సామాజిక నాటకం", "సంస్కరణ వాదం"], c1: "Excerpt from Gurajada Apparao's landmark Telugu social play attacking child marriage and social evils with wit.", ex1: "మధురవాణి, గిరీశం పాత్రల స్వభావం.", rx1: "Studying how literature drives positive social reform." },
          { title: "యుద్ధ విజేత & సూక్తి సుధ (Conqueror & Nectar of Sayings)", titleTe: "యుద్ధ విజేత & సూక్తి సుధ", sem: "Annual", sub1: ["నిజమైన విజయం", "సూక్తులు & వ్యాకరణ సమీక్ష (ఛందస్సు: ఉత్పలమాల, చంపకమాల, శార్దూలం, మత్తేభం)"], c1: "Concludes with moral victory over anger/pride and SSC Telugu grammar (Alankaras, Chandas, Sandhulu, Samasalu) plus Ramayanam non-detail.", ex1: "ఉత్పలమాల (భ, ర, న, భ, భ, ర, వ) — 20 అక్షరాలు.", rx1: "Mastering Telugu prosody and essay writing for SSC public exams." }
        ])
      },
      {
        id: "c10-hindi",
        name: "Hindi",
        nameHi: "हिन्दी (द्वितीय भाषा) - कक्षा 10",
        nameTe: "हिन्दी (द्वितीय भाषा) - कक्षा 10",
        forceHindi: true,
        icon: "📝",
        textbookTitle: "हिन्दी (द्वितीय भाषा) - कक्षा 10 (एपी एससीईआरटी)",
        textbookTitleHi: "हिन्दी (द्वितीय भाषा) - कक्षा 10 (एपी एससीईआरटी)",
        textbookTitleTe: "हिन्दी (द्वितीय भाषा) - कक्षा 10 (एपी एससीईआरटी)",
        edition: "एपी एससीईआरटी आधिकारिक पाठ्यपुस्तक",
        editionHi: "एपी एससीईआरटी आधिकारिक पाठ्यपुस्तक",
        verified: true,
        description: "कण-कण का अधिकारी, लोकगीत, अंतर्राष्ट्रीय स्तर पर हिंदी, भक्ति पद, स्वराज्य की नींव, दक्षिणी गंगा गोदावरी, नीति दोहे, जल ही जीवन है, धरती के सवाल अंतरिक्ष के जवाब।",
        descriptionHi: "कण-कण का अधिकारी, लोकगीत, अंतर्राष्ट्रीय स्तर पर हिंदी, भक्ति पद, स्वराज्य की नींव, दक्षिणी गंगा गोदावरी, नीति दोहे, जल ही जीवन है, धरती के सवाल अंतरिक्ष के जवाब।",
        descriptionTe: "कण-कण का अधिकारी, लोकगीत, अंतर्राष्ट्रीय स्तर पर हिंदी, भक्ति पद, स्वराज्य की नींव, दक्षिणी गंगा गोदावरी, नीति दोहे, जल ही जीवन है, धरती के सवाल अंतरिक्ष के जवाब।",
        chapters: buildChapters(10, "Hindi", "c10-hin", [
          {
            title: "कण-कण का अधिकारी",
            titleTe: "कण-कण का अधिकारी",
            sem: "Annual",
            sub1: ["श्रम का महत्व", "प्रकृति और परिश्रम"],
            c1: "रामधारी सिंह दिनकर की यह कविता घोषित करती है कि अपने पसीने और परिश्रम से धरती को समृद्ध बनाने वाला श्रमिक ही हर सुख-साधन का सच्चा अधिकारी है।",
            ex1: "कण-कण का अधिकारी वही है जो निष्ठा से श्रम करता है।",
            rx1: "किसानों, मजदूरों, शिल्पकारों और मेहनतकश लोगों के प्रति सम्मान की भावना रखना।"
          },
          {
            title: "लोकगीत",
            titleTe: "लोकगीत",
            sem: "Annual",
            sub1: ["भगवतशरण उपाध्याय का निबंध", "भारतीय लोक संस्कृति"],
            c1: "यह निबंध भारत के विविध अंचलों में ऋतुओं, फसल उत्सवों और सामाजिक अवसरों पर सहज रूप से गाए जाने वाले लोकगीतों की सांस्कृतिक महिमा बताता है।",
            ex1: "लोकगीत जनसामान्य के सुख-दुख और जीवन का सजीव दर्पण होते हैं।",
            rx1: "तेलुगु, हिंदी और अन्य भारतीय भाषाओं के पारंपरिक लोकसंगीत का संरक्षण करना।"
          },
          {
            title: "अंतर्राष्ट्रीय स्तर पर हिंदी",
            titleTe: "अंतर्राष्ट्रीय स्तर पर हिंदी",
            sem: "Annual",
            sub1: ["वैश्विक संवाद", "पत्र शैली पाठ"],
            c1: "पत्र शैली में लिखा यह पाठ विश्व के अनेक विश्वविद्यालयों, संचार माध्यमों और सांस्कृतिक संवादों में हिंदी भाषा के बढ़ते अंतर्राष्ट्रीय महत्व को दर्शाता है।",
            ex1: "प्रतिवर्ष १० जनवरी को विश्व हिंदी दिवस मनाया जाता है।",
            rx1: "अनेक भाषाएँ सीखकर सांस्कृतिक और रोजगार के अवसरों को विस्तृत करना।"
          },
          {
            title: "भक्ति पद (मीराबाई व रैदास)",
            titleTe: "भक्ति पद (मीराबाई व रैदास)",
            sem: "Annual",
            sub1: ["मीरा और रैदास के पद", "समर्पण और समानता"],
            c1: "भक्त कवयित्री मीराबाई और संत रैदास के ये भक्ति पद मन की पवित्रता, विनम्रता, ईश्वर-भक्ति तथा सामाजिक समानता का संदेश देते हैं।",
            ex1: "प्रभु जी तुम चंदन हम पानी — संत रैदास के समर्पण भाव का अनुपम उदाहरण।",
            rx1: "जीवन में विनम्रता, सद्भाव और सभी के प्रति समान दृष्टि अपनाना।"
          },
          {
            title: "स्वराज्य की नींव",
            titleTe: "स्वराज्य की नींव",
            sem: "Annual",
            sub1: ["विष्णु प्रभाकर की एकांकी", "लक्ष्मीबाई व जूही का बलिदान"],
            c1: "यह ऐतिहासिक एकांकी रानी लक्ष्मीबाई और उनकी सहचरियों जूही व मुंदर के त्याग के माध्यम से भारतीय स्वराज्य की नींव रखने के साहस को प्रस्तुत करती है।",
            ex1: "व्यक्तिगत सुख-सुविधा त्यागकर मातृभूमि और कर्तव्य को सर्वोपरि मानना।",
            rx1: "जीवन में निजी स्वार्थ से ऊपर उठकर कर्तव्य और देशप्रेम का पालन करना।"
          },
          {
            title: "दक्षिणी गंगा गोदावरी",
            titleTe: "दक्षिणी गंगा गोदावरी",
            sem: "Annual",
            sub1: ["काका कालेलकर का यात्रा-वृत्तांत", "आंध्र प्रदेश में गोदावरी"],
            c1: "काका कालेलकर का यह यात्रा-वृत्तांत महाराष्ट्र और आंध्र प्रदेश के राजमहेंद्रवरम व धवलेश्वरम में बहने वाली पावन गोदावरी नदी के प्राकृतिक वैभव का वर्णन करता है।",
            ex1: "गोदावरी नदी को विशालता और पवित्रता के कारण दक्षिण भारत की गंगा कहा जाता है।",
            rx1: "गोदावरी, कृष्णा तथा स्थानीय जलस्रोतों को स्वच्छ और प्रदूषणमुक्त बनाए रखना।"
          },
          {
            title: "नीति दोहे (रहीम व बिहारी)",
            titleTe: "नीति दोहे (रहीम व बिहारी)",
            sem: "Annual",
            sub1: ["व्यावहारिक नीति", "दोहा छंद"],
            c1: "कवि रहीम और बिहारी के ये नीतिपरक दोहे सच्ची मित्रता, मधुर वचन, परोपकार और प्रत्येक छोटी-बड़ी वस्तु की उपयोगिता को समझाने वाले सूत्र हैं।",
            ex1: "जहाँ काम आवे सुई कहा करे तलवारि — अर्थात् संसार में हर वस्तु और गुण का अपना महत्व है।",
            rx1: "अपने दल के प्रत्येक साथी की विशिष्ट योग्यता का आदर करना और सहयोग लेना।"
          },
          {
            title: "जल ही जीवन है",
            titleTe: "जल ही जीवन है",
            sem: "Annual",
            sub1: ["जल संरक्षण", "प्रदूषण नियंत्रण"],
            c1: "यह पाठ गिरते भूजल स्तर के प्रति सचेत करते हुए वर्षा जल संचयन, नदियों की स्वच्छता और जल के मितव्ययी उपयोग का आह्वान करता है।",
            ex1: "वर्षा जल संचयन भविष्य की पेयजल सुरक्षा के लिए अत्यंत आवश्यक उपाय है।",
            rx1: "घर और विद्यालय में टपकते नलों की मरम्मत कराना तथा पानी की एक-एक बूँद बचाना।"
          },
          {
            title: "धरती के सवाल अंतरिक्ष के जवाब",
            titleTe: "धरती के सवाल अंतरिक्ष के जवाब",
            sem: "Annual",
            sub1: ["डॉ. ए.पी.जे. अब्दुल कलाम का साक्षात्कार", "विज्ञान और छात्र प्रश्न"],
            c1: "इस साक्षात्कार में डॉ. ए.पी.जे. अब्दुल कलाम विद्यार्थियों द्वारा पूछे गए विज्ञान, इसरो, अंतरिक्ष और भारत के उज्ज्वल भविष्य से जुड़े प्रश्नों के प्रेरक उत्तर देते हैं।",
            ex1: "युवाओं की जिज्ञासा, ज्ञान और कठिन परिश्रम भारत को एक विकसित राष्ट्र बनाएगा।",
            rx1: "वैज्ञानिक जिज्ञासा के साथ विद्यालय में विज्ञान मॉडल और नवाचार परियोजनाएँ तैयार करना।"
          }
        ])
      },
      {
        id: "c10-english",
        name: "English",
        nameTe: "ఆంగ్ల భాష (First Flight - 10)",
        icon: "📚",
        textbookTitle: "First Flight - Class 10 (AP SCERT 2024–25)",
        textbookTitleTe: "ఫస్ట్ ఫ్లైట్ - 10వ తరగతి",
        edition: "AP SCERT Official (2024–25 Revised)",
        verified: true,
        description: "A Letter to God, Nelson Mandela, Two Stories about Flying, Anne Frank, Glimpses of India, Mijbil the Otter, Madam Rides the Bus, Sermon at Benares, The Proposal.",
        descriptionTe: "పదవ తరగతి AP SCERT ఆంగ్ల పాఠ్యపుస్తకం, పద్యాలు, వ్యాకరణం మరియు డిస్కోర్సెస్.",
        chapters: buildChapters(10, "English", "c10-eng", [
          { title: "A Letter to God", titleTe: "దేవునికి లేఖ", sem: "Annual", sub1: ["G.L. Fuentes's Story", "Faith vs Irony", "Dust of Snow & Fire and Ice (Poems)"], c1: "Farmer Lencho's unshakeable faith leads him to write to God after a hailstorm; the kind postmaster helps him, creating poignant irony.", ex1: "Metaphors: raindrops compared to 'new silver coins'.", rx1: "Appreciating quiet, selfless generosity." },
          { title: "Nelson Mandela: Long Walk to Freedom", titleTe: "నెల్సన్ మండేలా: స్వేచ్ఛా పోరాటం", sem: "Annual", sub1: ["End of Apartheid (1994)", "Courage & Twin Obligations", "A Tiger in the Zoo (Poem)"], c1: "Mandela defines courage not as absence of fear, but triumph over it, and stresses freedom for both oppressed and oppressor.", ex1: "Twin obligations: to family/community and to one's country.", rx1: "Standing against prejudice and inequality." },
          { title: "Two Stories about Flying", titleTe: "ఎగరడం గురించిన రెండు కథలు", sem: "Annual", sub1: ["His First Flight (Seagull)", "The Black Aeroplane (Mystery)", "How to Tell Wild Animals & The Ball Poem"], c1: "The young seagull conquers fear of flying only by taking the leap; the Dakota pilot survives storm clouds guided by a mysterious plane.", ex1: "The Ball Poem teaches accepting loss and growing responsible.", rx1: "Overcoming stage fear by taking the first step." },
          { title: "From the Diary of Anne Frank", titleTe: "అన్నే ఫ్రాంక్ డైరీ నుండి", sem: "Annual", sub1: ["'Paper has more patience than people'", "World War II Context", "Amanda! (Poem)"], c1: "Thirteen-year-old Anne Frank confides her thoughts, humour, and resilience to her diary 'Kitty' during wartime hiding.", ex1: "Mr. Keesing turns Anne's witty essay into appreciation.", rx1: "Using writing as a healthy way to express feelings." },
          { title: "Glimpses of India", titleTe: "భారతదేశపు దృశ్యాలు", sem: "Annual", sub1: ["A Baker from Goa", "Coorg (Kodagu)", "Tea from Assam & The Trees (Poem)"], c1: "Showcases India's cultural diversity across Goan bakers, Coorg's coffee/warriors, and Assam's vast tea gardens.", ex1: "Travel brochure & descriptive essay writing.", rx1: "Exploring Andhra Pradesh's Araku coffee heritage alongside Coorg." },
          { title: "Mijbil the Otter", titleTe: "మిజ్బిల్ నీటికుక్క", sem: "Annual", sub1: ["Gavin Maxwell's Pet Otter", "Animal Curiosity & Care", "Fog (Poem)"], c1: "Describes the playful intelligence of Mijbil the otter and the bond between humans and wildlife.", ex1: "Carl Sandburg compares fog to 'little cat feet' creeping silently.", rx1: "Caring responsibly for animals." },
          { title: "Madam Rides the Bus", titleTe: "మేడమ్ బస్సు ప్రయాణం", sem: "Annual", sub1: ["Valli's Independent Bus Trip", "Curiosity & Maturity", "The Tale of Custard the Dragon (Poem)"], c1: "Eight-year-old Valli saves coins carefully to ride a town bus alone, learning both excitement and life's fragility.", ex1: "Planning carefully and staying safe during travel.", rx1: "Budgeting pocket money wisely." },
          { title: "The Sermon at Benares", titleTe: "బెనారస్ ప్రవచనం", sem: "Annual", sub1: ["Gautama Buddha & Kisa Gotami", "Mustard Seed Parable", "For Anne Gregory (Poem)"], c1: "Buddha helps grieving Kisa Gotami realize mortality is universal, leading to peace and compassion.", ex1: "Asking for a mustard seed from a house untouched by death.", rx1: "Supporting friends during tough family times." },
          { title: "The Proposal", titleTe: "వివాహ ప్రతిపాదన (నాటిక)", sem: "Annual", sub1: ["Anton Chekhov's Farce", "Satire on Petulance & Property Quarrels"], c1: "A comic one-act play by Chekhov where Lomov and Natalya argue endlessly over Oxen Meadows and dogs even during a marriage proposal.", ex1: "Reported speech conversions for SSC Board grammar.", rx1: "Not letting petty arguments spoil important relationships." }
        ])
      },
      {
        id: "c10-math",
        name: "Mathematics",
        nameTe: "గణితం - 10వ తరగతి (SSC)",
        icon: "📐",
        textbookTitle: "Mathematics - Class 10 (AP SCERT 2024–25 Sem 1 & 2)",
        textbookTitleTe: "గణితం - 10వ తరగతి (సెమిస్టర్ 1 & 2)",
        edition: "AP SCERT Official (2024–25 Revised)",
        verified: true,
        description: "Real numbers, polynomials, linear equations, quadratic equations, AP, triangles, coordinate geometry, trigonometry & applications, circles, areas, volumes, statistics, probability.",
        descriptionTe: "వాస్తవ సంఖ్యలు, బహుపదులు, వర్గ సమీకరణాలు, శ్రేణులు, త్రికోణమితి, సాంఖ్యాక శాస్త్రం మరియు సంభావ్యత.",
        chapters: buildChapters(10, "Mathematics", "c10-math", [
          { title: "Real Numbers", titleTe: "వాస్తవ సంఖ్యలు", sem: "Semester 1", sub1: ["Fundamental Theorem of Arithmetic", "HCF × LCM = a × b", "Proving Irrationality (√2, √3, √5)"], c1: "Every composite number factorises uniquely into primes (order apart). For two positive integers a, b: HCF(a,b) × LCM(a,b) = a × b.", ex1: "HCF(12, 15) = 3, LCM(12, 15) = 60, and 3 × 60 = 12 × 15 = 180.", rx1: "Cryptography and scheduling periodic events." },
          { title: "Polynomials", titleTe: "బహుపదులు", sem: "Semester 1", sub1: ["Geometrical Meaning of Zeroes", "Relationship Between Zeroes & Coefficients (α+β = -b/a, αβ = c/a)"], c1: "A quadratic polynomial ax² + bx + c has at most 2 zeroes. Sum of zeroes α + β = -b/a; Product αβ = c/a.", ex1: "For x² - 5x + 6: α + β = 5, αβ = 6 (zeroes 2 and 3).", rx1: "Parabolic trajectories of thrown cricket balls." },
          { title: "Pair of Linear Equations in Two Variables", titleTe: "రెండు చరరాశులలో రేఖీయ సమీకరణాల జత", sem: "Semester 1", sub1: ["Graphical Consistency (a₁/a₂, b₁/b₂, c₁/c₂)", "Substitution & Elimination Methods"], c1: "Intersecting lines (a₁/a₂ ≠ b₁/b₂) give a unique solution; parallel lines give no solution; coincident lines give infinitely many.", ex1: "Solve x + y = 14 and x - y = 4 → adding gives 2x = 18 → x = 9, y = 5.", rx1: "Finding ticket prices for adults and children from two bills." },
          { title: "Quadratic Equations", titleTe: "వర్గ సమీకరణాలు", sem: "Semester 1", sub1: ["Factorisation & Quadratic Formula x = [-b ± √(b²-4ac)] / 2a", "Discriminant D = b² - 4ac & Nature of Roots"], c1: "D > 0: two distinct real roots; D = 0: two equal real roots; D < 0: no real roots.", ex1: "x² - 4x + 4 = 0 has D = 16 - 16 = 0 → equal roots x = 2, 2.", rx1: "Finding dimensions of a rectangular hall from its area and perimeter." },
          { title: "Arithmetic Progressions", titleTe: "అంక శ్రేణులు", sem: "Semester 1", sub1: ["nth Term aₙ = a + (n - 1)d", "Sum of n Terms Sₙ = (n/2)[2a + (n - 1)d]"], c1: "An AP has constant common difference d between consecutive terms.", ex1: "For 3, 7, 11, 15...: a = 3, d = 4, a₁₀ = 3 + 9(4) = 39.", rx1: "Calculating monthly savings that increase by ₹100 each month." },
          { title: "Triangles", titleTe: "త్రిభుజాలు", sem: "Semester 1", sub1: ["Basic Proportionality Theorem (Thales' Theorem)", "Similarity Criteria (AAA, SAS, SSS)"], c1: "BPT: A line parallel to one side of a triangle divides the other two sides in the same ratio (AD/DB = AE/EC).", ex1: "Similar triangles have equal corresponding angles and proportional sides.", rx1: "Finding a tree's height using shadow ratios." },
          { title: "Coordinate Geometry", titleTe: "నిరూపక జామితి", sem: "Semester 1", sub1: ["Distance Formula √[(x₂-x₁)² + (y₂-y₁)²]", "Section Formula ((m₁x₂+m₂x₁)/(m₁+m₂), (m₁y₂+m₂y₁)/(m₁+m₂))"], c1: "Computes exact distance between two coordinates and midpoint ((x₁+x₂)/2, (y₁+y₂)/2).", ex1: "Distance from origin (0,0) to (3,4) = √(9+16) = 5.", rx1: "Navigation coordinates and map distance calculations." },
          { title: "Introduction to Trigonometry", titleTe: "త్రికోణమితి పరిచయం", sem: "Semester 2", sub1: ["sin, cos, tan, cosec, sec, cot Ratios", "Standard Angles (0°, 30°, 45°, 60°, 90°)", "Identities: sin²θ + cos²θ = 1"], c1: "sinθ = Opposite/Hypotenuse, cosθ = Adjacent/Hypotenuse, tanθ = sinθ/cosθ. Key identities: sin²θ + cos²θ = 1, 1 + tan²θ = sec²θ, 1 + cot²θ = cosec²θ.", ex1: "sin 30° = 1/2, cos 60° = 1/2, tan 45° = 1.", rx1: "Surveying slopes and roof angles." },
          { title: "Some Applications of Trigonometry", titleTe: "త్రికోణమితి అనువర్తనాలు", sem: "Semester 2", sub1: ["Angle of Elevation & Angle of Depression", "Heights & Distances Problems"], c1: "Uses tanθ = Height / Distance to compute heights of towers, trees, and buildings without climbing them.", ex1: "At 45° elevation from 20 m away, tower height = 20 × tan 45° = 20 m.", rx1: "Measuring lighthouse height from a boat." },
          { title: "Circles", titleTe: "వృత్తాలు", sem: "Semester 2", sub1: ["Tangent Perpendicular to Radius at Point of Contact", "Equal Tangents from External Point"], c1: "A tangent touches a circle at exactly one point and is perpendicular to the radius there. Lengths of two tangents from an external point are equal.", ex1: "If tangent PT = 12 cm and radius OT = 5 cm, OP = √(12²+5²) = 13 cm.", rx1: "Wheel touching a flat road at a single point." },
          { title: "Areas Related to Circles", titleTe: "వృత్తాలకు సంబంధించిన వైశాల్యాలు", sem: "Semester 2", sub1: ["Length of Arc = (θ/360) × 2πr", "Area of Sector = (θ/360) × πr² & Segment"], c1: "Sector area is proportional to central angle θ out of 360°; segment area = sector area - triangle area.", ex1: "For r = 7 cm, θ = 90°: Sector area = (1/4) × (22/7) × 49 = 38.5 cm².", rx1: "Area swept by a clock's minute hand or windshield wiper." },
          { title: "Surface Areas and Volumes", titleTe: "ఉపరితల వైశాల్యాలు మరియు ఘనపరిమాణాలు", sem: "Semester 2", sub1: ["Combinations of Solids (Cylinder + Cone/Hemisphere)"], c1: "Adds visible outer curved surface areas (never hidden joined faces!) and adds individual volumes for combined solids.", ex1: "Capsule TSA = Cylinder CSA + 2 × Hemisphere CSA = 2πrh + 4πr².", rx1: "Designing grain silos, water tankers, and gulab jamun/test-tube shapes." },
          { title: "Statistics", titleTe: "సాంఖ్యాక శాస్త్రం", sem: "Semester 2", sub1: ["Grouped Mean (Direct, Assumed Mean, Step-Deviation)", "Grouped Mode & Median"], c1: "Modal class has highest frequency; Median = l + [(n/2 - cf)/f] × h; Mode = l + [(f₁ - f₀)/(2f₁ - f₀ - f₂)] × h.", ex1: "3 Median = Mode + 2 Mean (empirical relation).", rx1: "Analysing SSC school result distributions." },
          { title: "Probability", titleTe: "సంభావ్యత", sem: "Semester 2", sub1: ["Theoretical Probability P(E)", "Complementary Event P(Ē) = 1 - P(E)", "Coins, Dice, Cards"], c1: "P(E) = Favourable / Total equally likely outcomes. Sure event = 1; impossible event = 0; P(E) + P(not E) = 1.", ex1: "If P(rain) = 0.35, P(no rain) = 1 - 0.35 = 0.65.", rx1: "Fair board games and weather risk forecasts." }
        ])
      },
      {
        id: "c10-physci",
        name: "Physical Science",
        nameTe: "భౌతిక శాస్త్రం - 10వ తరగతి (SSC)",
        icon: "⚡",
        textbookTitle: "Physical Science - Class 10 (AP SCERT 2024–25)",
        textbookTitleTe: "భౌతిక & రసాయన శాస్త్రాలు - 10",
        edition: "AP SCERT Official (2024–25 Revised)",
        verified: true,
        description: "Chemical Reactions, Acids/Bases/Salts, Metals & Non-Metals, Carbon & Compounds, Light Reflection & Refraction, Human Eye, Electricity, Magnetic Effects, Sources of Energy.",
        descriptionTe: "రసాయన చర్యలు, ఆమ్లాలు-క్షారాలు, కార్బన్ సమ్మేళనాలు, కాంతి, విద్యుత్ మరియు అయస్కాంతత్వం.",
        chapters: buildChapters(10, "Physical Science", "c10-phy", [
          { title: "Chemical Reactions and Equations", titleTe: "రసాయన చర్యలు మరియు సమీకరణాలు", sem: "Annual", sub1: ["Balancing Equations", "Types: Combination, Decomposition, Displacement, Double Displacement, Redox", "Corrosion & Rancidity"], c1: "Balanced equations obey conservation of mass. Oxidation gains oxygen/loses electrons; reduction loses oxygen/gains electrons.", ex1: "2H₂ + O₂ → 2H₂O (Combination); CaCO₃ → CaO + CO₂ (Thermal decomposition).", rx1: "Flushing chips bags with Nitrogen gas prevents rancidity." },
          { title: "Acids, Bases and Salts", titleTe: "ఆమ్లాలు, క్షారాలు మరియు లవణాలు", sem: "Annual", sub1: ["pH Scale (0–14)", "Baking Soda, Washing Soda, Bleaching Powder & Plaster of Paris"], c1: "pH < 7 is acidic, pH = 7 is neutral, pH > 7 is basic. Tooth decay starts below pH 5.5. Plaster of Paris: CaSO₄·½H₂O.", ex1: "NaHCO₃ (baking soda) releases CO₂ making cakes spongy.", rx1: "Antacids (milk of magnesia) relieve excess stomach acidity." },
          { title: "Metals and Non-Metals", titleTe: "లోహాలు మరియు అలోహాలు", sem: "Annual", sub1: ["Reactivity Series", "Ionic Bonding & Properties", "Metallurgy (Roasting, Calcination, Thermite) & Alloys"], c1: "Active metals react vigorously; less reactive metals are extracted by reduction. Ionic compounds have high melting points and conduct when molten/dissolved.", ex1: "Fe₂O₃ + 2Al → 2Fe + Al₂O₃ + Heat (Thermite welding of railway tracks).", rx1: "Stainless steel alloy resists rusting." },
          { title: "Carbon and its Compounds", titleTe: "కార్బన్ మరియు దాని సమ్మేళనాలు", sem: "Annual", sub1: ["Covalent Bonding & Catenation", "Alkanes, Alkenes, Alkynes & Functional Groups", "Ethanol, Ethanoic Acid & Saponification"], c1: "Carbon forms 4 covalent bonds and long chains (catenation). Alkanes (CₙH₂ₙ₊₂), Alkenes (CₙH₂ₙ), Alkynes (CₙH₂ₙ₋₂).", ex1: "Soap micelles trap oily dirt with hydrophobic tails and wash away with water.", rx1: "Vinegar (5–8% acetic acid) and LPG (butane/propane) fuels." },
          { title: "Light – Reflection and Refraction", titleTe: "కాంతి – పరావర్తనం మరియు వక్రీభవనం", sem: "Annual", sub1: ["Mirror Formula (1/f = 1/v + 1/u)", "Snell's Law (n₁sin i = n₂sin r) & Refractive Index", "Lens Formula (1/f = 1/v - 1/u) & Power (P = 1/f in Dioptre)"], c1: "Converging (convex) lens has positive focal length/power; diverging (concave) lens has negative power. Sign conventions measure from pole/optical centre.", ex1: "A lens of f = +0.5 m has power P = +2 D.", rx1: "Spectacles, magnifying glasses, and vehicle headlights." },
          { title: "Human Eye and Colourful World", titleTe: "మానవుని కన్ను మరియు రంగుల ప్రపంచం", sem: "Annual", sub1: ["Power of Accommodation", "Myopia (Concave Lens), Hypermetropia (Convex Lens), Presbyopia", "Dispersion, Rainbow, Twinkling & Tyndall Scattering"], c1: "Myopia (nearsightedness) is corrected with a concave lens; Hypermetropia (farsightedness) with a convex lens. Blue sky comes from Rayleigh scattering.", ex1: "Least distance of distinct vision for healthy young eye is 25 cm.", rx1: "Red danger signals scatter least in fog and stay visible far away." },
          { title: "Electricity", titleTe: "విద్యుత్", sem: "Annual", sub1: ["Ohm's Law (V = IR) & Resistivity (R = ρl/A)", "Series (R = R₁+R₂) & Parallel (1/R = 1/R₁+1/R₂)", "Joule Heating (H = I²Rt) & Power (P = VI)"], c1: "Domestic circuits are wired in parallel so every appliance gets full 220 V independently.", ex1: "Two 6 Ω resistors in parallel give 3 Ω; in series give 12 Ω.", rx1: "Tungsten bulb filaments and electric fuse safety." },
          { title: "Magnetic Effects of Electric Current", titleTe: "విద్యుత్ ప్రవాహం యొక్క అయస్కాంత ప్రభావాలు", sem: "Annual", sub1: ["Right-Hand Thumb Rule & Solenoid", "Fleming's Left-Hand Rule (Force on Conductor)", "Domestic AC Safety (Live, Neutral, Earth Wires)"], c1: "Moving charges create magnetic fields. Fleming's Left-Hand Rule gives force direction (Thumb = Motion, Forefinger = Field, Middle = Current).", ex1: "Green/yellow Earth wire prevents electric shock on metallic appliance bodies.", rx1: "Using 3-pin plugs with proper earthing for geysers and irons." },
          { title: "Sources of Energy", titleTe: "శక్తి వనరులు", sem: "Annual", sub1: ["Conventional vs Non-Conventional Energy", "Solar Cells, Wind, Biomass & Nuclear Energy"], c1: "Compares fossil fuels and hydro plants with clean renewables like solar photovoltaics, wind farms, and biogas.", ex1: "Solar panels convert sunlight directly into electricity.", rx1: "Rooftop solar panels and solar water heaters in Andhra Pradesh." }
        ])
      },
      {
        id: "c10-biosci",
        name: "Biological Science",
        nameTe: "జీవ శాస్త్రం - 10వ తరగతి (SSC)",
        icon: "🧬",
        textbookTitle: "Biological Science - Class 10 (AP SCERT 2024–25)",
        textbookTitleTe: "జీవ శాస్త్రం - 10వ తరగతి",
        edition: "AP SCERT Official (2024–25 Revised)",
        verified: true,
        description: "Life Processes (Nutrition, Respiration, Transportation, Excretion), Control & Coordination, Reproduction, Heredity & Evolution, Environment, Natural Resources.",
        descriptionTe: "పోషణ, శ్వాసక్రియ, రక్త ప్రసరణ, విసర్జన, నియంత్రణ-సమన్వయం, ప్రత్యుత్పత్తి మరియు అనువంశికత.",
        chapters: buildChapters(10, "Biological Science", "c10-bio", [
          { title: "Life Processes: Nutrition", titleTe: "పోషణ – ఆహార సరఫరా వ్యవస్థ", sem: "Annual", sub1: ["Autotrophic Photosynthesis (Light & Dark Reactions)", "Human Digestive Enzymes (Amylase, Pepsin, Trypsin, Lipase, Bile)"], c1: "Chloroplasts capture light to split water and reduce CO₂ to glucose. Bile emulsifies fats in the small intestine; villi absorb digested nutrients.", ex1: "KOH absorbs CO₂ in Mohl's half-leaf experiment proving CO₂ is essential.", rx1: "Balanced vitamins prevent kwashiorkor and pellagra." },
          { title: "Respiration – The Energy Producing System", titleTe: "శ్వాసక్రియ – శక్తి ఉత్పాదక వ్యవస్థ", sem: "Annual", sub1: ["Glycolysis & Pathways (Aerobic = 38 ATP vs Anaerobic = 2 ATP / Lactic Acid)", "Human Alveoli & Plant Lenticels"], c1: "Glucose breaks into pyruvate in cytoplasm, then into CO₂ + H₂O + high ATP in mitochondria when O₂ is present.", ex1: "Lactic acid buildup in muscles causes cramps during intense sprint.", rx1: "Avoiding smoking protects delicate lung alveoli." },
          { title: "Transportation – The Circulatory System", titleTe: "ప్రసరణ – పదార్థాల రవాణా వ్యవస్థ", sem: "Annual", sub1: ["4-Chambered Heart & Double Circulation", "Blood Pressure (120/80 mmHg), Lymph & Coagulation", "Root Pressure & Transpiration Pull"], c1: "Oxygenated and deoxygenated blood stay completely separate in our 4-chambered heart, ensuring high energy efficiency.", ex1: "Transpiration pull lifts water to tall treetops via xylem.", rx1: "Checking normal blood pressure (~120/80 mmHg)." },
          { title: "Excretion – The Waste Disposing System", titleTe: "విసర్జన – వ్యర్థ పదార్థాల తొలగింపు వ్యవస్థ", sem: "Annual", sub1: ["Nephron Structure & Urine Formation (Filtration, Reabsorption, Secretion)", "Haemodialysis & Plant Alkaloids/Resins"], c1: "Each kidney has ~1 million nephrons filtering urea while reabsorbing glucose and needed water. Plants store wastes as tannins, gums, and latex.", ex1: "Quinine (Cinchona bark) and rubber latex are useful plant secondary metabolites.", rx1: "Organ donation awareness and staying hydrated." },
          { title: "Control and Coordination", titleTe: "నియంత్రణ మరియు సమన్వయం", sem: "Annual", sub1: ["Neuron Synapse & Reflex Arc", "Brain Parts (Forebrain, Midbrain, Cerebellum, Medulla)", "Plant Tropisms & Phytohormones (Auxin, Gibberellin, Cytokinin, ABA)"], c1: "Spinal cord handles quick reflex actions; cerebellum balances posture; endocrine glands secrete adrenaline, thyroxine, and insulin.", ex1: "Auxin bends shoots toward sunlight (phototropism).", rx1: "Pulling your hand back instantly from a hot pan (reflex arc)." },
          { title: "How do Organisms Reproduce?", titleTe: "జీవులు ఎలా పునరుత్పత్తి చేస్తాయి?", sem: "Annual", sub1: ["Mitosis vs Meiosis", "Asexual Modes & Flower Double Fertilisation", "Human Reproductive Health"], c1: "DNA copying preserves traits with small variations. In flowering plants, pollen fuses with egg (zygote) and polar nuclei (endosperm).", ex1: "Vegetative propagation via grafting produces true-to-type mangoes.", rx1: "Understanding safe reproductive health and disease prevention." },
          { title: "Heredity and Evolution", titleTe: "అనువంశికత మరియు పరిణామం", sem: "Annual", sub1: ["Mendel's Monohybrid (3:1) & Dihybrid (9:3:3:1) Crosses", "Sex Determination (XX / XY)", "Homologous vs Analogous Organs & Fossils"], c1: "Gregor Mendel discovered dominant and recessive traits in pea plants. Father's X or Y chromosome determines child's sex.", ex1: "Human arm and whale flipper are homologous (same origin, different function).", rx1: "Understanding why inherited traits mix across generations." },
          { title: "Our Environment", titleTe: "మన పర్యావరణం", sem: "Annual", sub1: ["10% Energy Law in Food Webs", "Biological Magnification (Bioaccumulation)", "Ozone & Waste Management"], c1: "Only ~10% of energy transfers to the next trophic level. Non-biodegradable pesticides concentrate up the food chain (biomagnification).", ex1: "Producers (1000 J) → Herbivores (100 J) → Carnivores (10 J).", rx1: "Separating biodegradable kitchen compost from e-waste." },
          { title: "Management of Natural Resources", titleTe: "సహజ వనరుల నిర్వహణ", sem: "Annual", sub1: ["5 R's (Refuse, Reduce, Reuse, Repurpose, Recycle)", "Watershed Management, Check Dams & Stakeholder Forests"], c1: "Community-led watershed harvesting and sustainable forest sharing protect water tables and livelihoods together.", ex1: "Bishnoi community and Chipko movement examples of forest protection.", rx1: "Check dams and soak pits restoring village borewells." }
        ])
      },
      {
        id: "c10-social",
        name: "Social Studies",
        nameTe: "సాంఘిక శాస్త్రం - 10వ తరగతి (SSC)",
        icon: "🏛️",
        textbookTitle: "Social Studies - Class 10 (History, Geography, Civics, Economics)",
        textbookTitleTe: "సాంఘిక శాస్త్రం - 10వ తరగతి",
        edition: "AP SCERT Official (2024–25 Revised)",
        verified: true,
        description: "Nationalism in Europe & India, Global World, Print Culture; Resources, Water, Agriculture, Minerals, Industries; Power Sharing, Federalism; Development, Sectors, Money & Credit, Globalisation.",
        descriptionTe: "భారత-ప్రపంచ చరిత్ర, వనరులు-వ్యవసాయం, ఫెడరలిజం, అభివృద్ధి, ద్రవ్యం & ప్రపంచీకరణ.",
        chapters: buildChapters(10, "Social Studies", "c10-soc", [
          { title: "The Rise of Nationalism in Europe (History)", titleTe: "యూరోప్‌లో జాతీయవాద ఆవిర్భావం", sem: "Annual", sub1: ["Napoleonic Code (1804) & 1848 Revolutions", "Unification of Italy (Cavour, Garibaldi) & Germany (Bismarck)"], c1: "Explains how shared language, culture, and constitutional ideals forged modern nation-states in 19th-century Europe.", ex1: "Otto von Bismarck unified Germany through 'blood and iron' diplomacy.", rx1: "Understanding how national symbols unite citizens." },
          { title: "Nationalism in India (History)", titleTe: "భారతదేశంలో జాతీయవాదం", sem: "Annual", sub1: ["Satyagraha, Non-Cooperation (1920), Civil Disobedience (1930)", "Alluri Sitarama Raju in AP (Rampa Rebellion)", "Poona Pact & Quit India"], c1: "Examines mass nationalism under Mahatma Gandhi alongside tribal resistance led by Alluri Sitarama Raju in AP's Rampa/Gudem hills.", ex1: "Dandi Salt March united coastal and inland India peacefully.", rx1: "Honouring AP freedom heritage like Alluri Sitarama Raju." },
          { title: "Print Culture, Industrialisation & Global World (History)", titleTe: "ముద్రణా సంస్కృతి, పారిశ్రామికీకరణ & ప్రపంచీకరణ", sem: "Annual", sub1: ["Gutenberg Printing Press & Vernacular Print in India", "Silk Routes & Bretton Woods"], c1: "Shows how printing made books affordable, fuelled social reform and nationalism in India, and connected global trade.", ex1: "Kandukuri Veeresalingam and Indian newspapers awakened social reform.", rx1: "Checking credible printed and digital journalism." },
          { title: "Resources, Forest & Water Resources (Geography)", titleTe: "వనరులు, అడవులు & జల వనరులు", sem: "Annual", sub1: ["Land Degradation & Soil Types (Alluvial, Black, Red, Laterite)", "Multi-Purpose River Projects & Rainwater Harvesting"], c1: "Maps India's major soils (alluvial deltas, black cotton soil, red soil in AP) and stresses balanced dam management with rooftop harvesting.", ex1: "Black soil (regur) retains moisture well for cotton.", rx1: "Rooftop rainwater harvesting in urban apartments." },
          { title: "Agriculture, Minerals & Manufacturing Industries (Geography)", titleTe: "వ్యవసాయం, ఖనిజాలు & పరిశ్రమలు", sem: "Annual", sub1: ["Cropping Seasons (Kharif, Rabi, Zaid)", "Iron-Steel, Textiles, IT & Transport Lifelines (Ports/Railways)"], c1: "Analyses India's agricultural reforms, mineral belts, Visakhapatnam & Bengaluru industrial corridors, and ports/rail lifelines.", ex1: "Visakhapatnam Port is a major deep-water eastern gateway.", rx1: "Understanding how rail and ports move agricultural exports." },
          { title: "Power Sharing & Federalism (Civics)", titleTe: "అధికార పంపిణీ & ఫెడరలిజం", sem: "Annual", sub1: ["Horizontal & Vertical Power Sharing", "Union, State & Concurrent Lists + 73rd/74th Amendments"], c1: "Demonstrates why sharing power between Union, State, and Local Governments (and Legislature/Executive/Judiciary) strengthens unity.", ex1: "Education & Forests lie in the Concurrent List.", rx1: "Knowing how Centre, AP State, and Panchayat/Municipal roles work together." },
          { title: "Gender, Religion & Caste; Political Parties & Democracy (Civics)", titleTe: "రాజకీయ పార్టీలు & ప్రజాస్వామ్య ఫలితాలు", sem: "Annual", sub1: ["Secularism & Women's Representation", "National/State Parties & Accountability"], c1: "Explains role of political parties, electoral reforms, transparent governance, and citizen equality.", ex1: "33% reservation in local bodies empowers women leadership.", rx1: "Evaluating public promises with factual evidence." },
          { title: "Development & Sectors of the Indian Economy (Economics)", titleTe: "అభివృద్ధి & భారత ఆర్థిక వ్యవస్థ రంగాలు", sem: "Annual", sub1: ["Per Capita Income vs HDI (Health, Education)", "Primary, Secondary & Tertiary Sectors + Organised/Unorganised"], c1: "Shows that true development combines income with health, literacy (HDI), and sustainability—not money alone.", ex1: "Disguised unemployment occurs when extra workers in farming add zero extra output.", rx1: "Why higher education moves youth into skilled service/tech jobs." },
          { title: "Money & Credit, Globalisation & Consumer Rights (Economics)", titleTe: "ద్రవ్యం-రుణం, ప్రపంచీకరణ & వినియోగదారు హక్కులు", sem: "Annual", sub1: ["RBI, Formal vs Informal Credit & SHGs", "MNCs, WTO & COPRA Consumer Protection (ISI, Agmark)"], c1: "Explains RBI's currency role, Self-Help Groups (SHGs) empowering rural women in AP, globalisation's pros/cons, and consumer rights.", ex1: "Always check MRP, expiry date, and ISI/Agmark marks before buying.", rx1: "Filing complaints via Consumer Helpline (1915) if cheated." }
        ])
      }
    ]
  };
})(window);
