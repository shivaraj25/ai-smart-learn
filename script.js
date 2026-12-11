/**
 * AI SMART LEARN - Master Controller (script.js)
 * Phase 1: Homepage UI | Phase 2: Auth | Phase 3: Dashboard | Phase 4: AI Personal Teacher Chat
 * Features:
 * - Bilingual (English & Telugu) Localization Dictionary
 * - Class 1 to 10 Dynamic Subject Adaptation (Andhra Pradesh State Board - AP SCERT)
 * - ChatGPT-Style AI Teacher Chat Interface with Session History & Search
 * - Browser-only Pedagogical Tutor with Bundled Sample Responses
 * - Pedagogical 9-Step Answer Formatting, Answer Copying & Regenerate
 * - Speech-to-Text Voice Input & Text-to-Speech Voice Output with Playback Controls
 */

/* ==========================================================================
   1. BILINGUAL TRANSLATION DICTIONARY
   ========================================================================== */
const TRANSLATIONS = {
  en: {
    brand_name: "AI SMART LEARN",
    brand_tagline: "\"Your Personal AI Teacher – Learn Anything, Understand Everything.\"",
    nav_home: "Home",
    nav_syllabus: "AP Syllabus",
    nav_dashboard: "Student Dashboard",
    nav_ai_teacher: "AI Teacher",
    nav_ai_tutor: "AI Tutor",
    nav_learning_progress: "Learning Progress",
    nav_resources: "Resources",
    nav_features: "Features",
    nav_subjects: "Subjects",
    nav_how_it_works: "9-Step Method",
    
    // Notification
    notif_title: "Notifications",

    // Sidebar
    side_overview: "Overview",
    side_ai_teacher: "AI Personal Teacher",
    side_voice_teacher: "Voice AI Teacher",
    side_my_subjects: "My Subjects",
    side_smart_notes: "Smart Notes",
    side_homework: "Homework Helper",
    side_quiz: "AI Quiz Generator",
    side_planner: "Study Planner",
    side_progress: "My Progress",
    side_settings: "Settings & Profile",
    btn_logout: "Logout",

    // Dashboard
    dash_welcome_title: "Welcome Back, Priya! 👋",
    dash_welcome_sub: "Ready to continue your learning journey today?",
    dash_class_select_title: "Select Your Class (Adapts Subjects & Difficulty):",
    dash_quick_access_title: "Quick Access Learning Hub",
    qa_ai_teacher: "AI Personal Teacher",
    qa_ai_teacher_desc: "Clear any doubt step-by-step with real-life examples in simple words.",
    qa_voice_teacher: "Voice AI Teacher",
    qa_voice_teacher_desc: "Speak in Telugu or English and listen to answers naturally.",
    qa_my_subjects: "My Subjects",
    qa_my_subjects_desc: "Explore curriculum chapters, diagrams, and textbook concepts.",
    qa_smart_notes: "Smart Notes",
    qa_smart_notes_desc: "Quick revision bullet points, formulas, and board exam summaries.",
    qa_homework: "Homework Helper",
    qa_homework_desc: "Step-by-step problem solver for Math and Science exercises.",
    qa_quiz: "AI Quiz Generator",
    qa_quiz_desc: "Generate 5-minute practice tests with instant polite feedback.",
    qa_planner: "Study Planner",
    qa_planner_desc: "Daily goals checklist and study timetable tracker.",
    qa_progress: "My Progress",
    qa_progress_desc: "Visual learning history, chapter completion, and weak topic alerts.",
    dash_subjects_title: "Class Subjects (AP SCERT Official)",
    dash_progress_title: "Learning Progress & Performance",
    metric_lessons: "Lessons Completed",
    metric_quiz: "Avg Quiz Score (Grade A)",
    metric_hours: "Study Hours This Week",
    metric_streak: "Active Learning Streak",
    dash_plan_title: "Today's Study Plan & Tasks",
    dash_recent_title: "Recent Learning Activity",

    // Hero
    hero_badge: "AI POWERED LEARNING PLATFORM",
    hero_title_1: "Learn Smarter with Your",
    hero_title_ai: "AI Teacher",
    hero_title_2: "Classes 1–10",
    hero_subtitle: "Your Personal AI Learning Companion for Classes 1–10. Learn, Explore, Ask Questions and Build Your Future.",
    hero_btn_syllabus: "Explore Class 1–10",
    hero_btn_chat: "Ask AI Teacher",
    hero_btn_dash: "Open Student Dashboard",
    hero_btn_register: "Student Free Sign Up 🚀",
    hero_stat_students: "Class 1–10",
    hero_stat_students_label: "AP SCERT Aligned",
    hero_stat_bilingual: "Telugu & English",
    hero_stat_bilingual_label: "Bilingual Audio & Text",
    hero_stat_accuracy: "9-Step",
    hero_stat_accuracy_label: "Pedagogical Method",

    // Preview
    preview_teacher_name: "AI Robot Tutor",
    video_welcome: "Hello and welcome to AI Smart Learn! I'm your AI Robot Tutor. Ask me any question, and I'll explain it clearly, one step at a time. Let's learn smart, grow smart, and shine bright!",
    preview_sample_q: "Can you explain Photosynthesis in simple words with a daily life example?",
    preview_sample_a: "Of course! Think of a green leaf as a mini kitchen. Just like you need rice, water, and gas flame to cook food, plants take Sunlight (flame), Carbon Dioxide from air, and Water from soil to make their food (Glucose) and release fresh Oxygen for us!",
    preview_listen_btn: "Listen to AI Robot",
    preview_input_ph: "Ask any school question in Telugu or English...",
    grade_strip_heading: "Explore Classes 1–10 (AP SCERT):",
    classes_tag: "AP SCERT CLASS 1–10 SYLLABUS",
    classes_title: "Explore Classes",
    classes_desc: "Choose your class from Class 1 to Class 10 to display that class's official subjects, chapters, and concepts below.",

    // Features
    features_tag: "WHY CHOOSE AI SMART LEARN?",
    features_title: "Why Choose AI Smart Learn?",
    features_desc: "Designed for Andhra Pradesh State Board (AP SCERT) students with personalized AI guidance, bilingual audio, and interactive practice.",
    feat_1_title: "Personal AI Teacher",
    feat_1_desc: "A warm, patient AI tutor available anytime to explain doubts step by step in simple words with everyday examples.",
    feat_2_title: "Smart Learning",
    feat_2_desc: "Adapts automatically to Class 1–10 AP SCERT textbooks, topics, concepts, and structured 9-step explanations.",
    feat_3_title: "Telugu & English Support",
    feat_3_desc: "Read, type, or speak in Telugu or English with natural Boy/Girl AI robot voices and live sentence highlighting.",
    feat_4_title: "Interactive Quizzes",
    feat_4_desc: "Practice chapter MCQs and topic quizzes with instant polite feedback, hints, and revision support.",
    feat_5_title: "Homework Helper & Step Solver",
    feat_5_desc: "Breaks complex math and science questions into easy, manageable steps without just giving away answers.",
    feat_6_title: "Personalized Study Planner",
    feat_6_desc: "Set daily goals, track chapter completions, and receive motivational nudges to keep your streak alive.",

    // Pedagogy
    pedagogy_tag: "OUR TEACHING PHILOSOPHY",
    pedagogy_title: "The 9-Step AI Teaching Method",
    pedagogy_desc: "Every answer follows an evidence-based pedagogical sequence designed to foster genuine understanding rather than rote memorization.",
    step1_title: "1. Understand Question",
    step1_desc: "Extracts core inquiry and intent.",
    step2_title: "2. Detect Class Level",
    step2_desc: "Tunes depth for Class 1 to 10.",
    step3_title: "3. Simple Language",
    step3_desc: "Delivers clean, jargon-free explanations in EN or TE.",
    step4_title: "4. Real-life Analogy",
    step4_desc: "Connects abstract ideas to daily familiar objects.",
    step5_title: "5. Step-by-Step Breakdown",
    step5_desc: "Divides heavy calculations or theorems into bite-sized units.",
    step6_title: "6. Formulas & Diagrams",
    step6_desc: "Provides clear formulas and structural diagrams.",
    step7_title: "7. Check Understanding",
    step7_desc: "Asks 2 gentle follow-up questions to check grasp.",
    step8_title: "8. Polite Correction",
    step8_desc: "Encourages students and explains misconceptions warmly.",
    step9_title: "9. Summary Revision",
    step9_desc: "Gives quick bullet points for final exam revision.",

    // FAQ
    faq_tag: "FREQUENTLY ASKED QUESTIONS",
    faq_title: "Got Questions? We've Got Answers",
    faq_q1: "Is this platform suitable for both English and Telugu medium students?",
    faq_a1: "Yes! AI Smart Learn natively supports both English and Telugu for text explanations as well as voice reading. You can switch languages anytime with one click.",
    faq_q2: "Which classes and curriculums are covered?",
    faq_a2: "It covers Class 1 through Class 10, strictly aligning with official Andhra Pradesh State Board (AP SCERT) textbooks across all prescribed subjects.",
    faq_q3: "How does the AI adapt to a 3rd grader versus a 10th grader?",
    faq_a3: "When you select your class, our AI teacher tunes its sentence structure, vocabulary, examples, and depth. A 3rd grader receives playful analogies, while a 10th grader receives formulaic rigor and board-exam oriented steps.",
    faq_q4: "Is student data safe and protected?",
    faq_a4: "Absolutely. We adhere to child online privacy guidelines. We do not sell data, do not display third-party advertisements, and maintain strict parental consent protocols.",

    // Footer
    footer_desc: "Empowering every school student with a personalized, bilingual AI Teacher. Building the future of accessible education.",
    footer_platform: "Platform",
    footer_subjects: "Subjects",
    footer_safety: "Safety & Trust",
    footer_copyright: "© 2026 AI Smart Learn Inc. All rights reserved.",

    // Chat Controls
    chat_class_label: "Class:",
    sub_math: "Mathematics",
    sub_science: "Science",
    sub_english: "English",
    sub_telugu: "Telugu",
    sub_social: "Social Studies",

    // Step 9: Voice Assistant
    voice_assistant_title: "AI Voice Assistant",
    voice_assistant_ready: "Voice Assistant: Ready",
    voice_assistant_listening: "Listening... Speak your question now 🎙️",
    voice_assistant_processing: "Processing speech & querying AI Tutor... ⏳",
    voice_assistant_speaking: "Speaking answer aloud... 🔊",
    voice_btn_start_listening: "Start Listening",
    voice_btn_stop_listening: "Stop Listening",
    voice_btn_stop_speaking: "Stop Speaking",
    voice_btn_replay: "Replay Answer",

    // Quiz Translations
    nav_quiz: "AI Quiz",
    quiz_hero_title: "AI Smart Quiz Generator",
    quiz_hero_desc: "Test your understanding with 10 intelligent multiple-choice questions customized to your Class and Subject. Instant explanations, score calculation, and progress tracking!",
    quiz_stat_completed: "Quizzes Completed",
    quiz_config_title: "Customize Your Quiz",
    quiz_select_class: "Select Class (1 to 10):",
    quiz_select_subject: "Select Subject:",
    quiz_select_difficulty: "Select Difficulty Level:",
    diff_easy: "Easy",
    diff_medium: "Medium",
    diff_hard: "Hard",
    quiz_btn_start: "Start AI Quiz Now (10 Questions)",
    quiz_rules_title: "Quiz Specifications & Rules",
    quiz_history_title: "Recent Quiz History",
    quiz_btn_retake: "Retake Quiz",
    quiz_btn_ask_ai: "Ask AI Teacher to Explain Weak Areas",
    quiz_btn_new_config: "Choose Another Subject / Class",
    quiz_review_title: "Detailed Answer Key & AI Explanations",

    // Analytics Translations
    nav_analytics: "Progress & Analytics",
    analytics_hero_title: "Student Performance & Progress Analytics",
    analytics_hero_desc: "Track your real quiz achievements, subject-wise strengths, study hours, and tailored AI recommendations to excel in AP State Board (SCERT) exams.",
    period_weekly: "Weekly View",
    period_monthly: "Monthly View",
    period_all: "All Time",
    btn_export_report: "Export Report Card",
    btn_share_parents: "Share with Parents",
    kpi_quizzes_attempted: "Total Quizzes Attempted",
    kpi_avg_score: "Average Quiz Score",
    kpi_learning_hours: "Total Learning Hours",
    kpi_active_streak: "Active Learning Streak",
    chart_study_activity: "Weekly Study Activity & Time Spent",
    title_strengths_weaknesses: "Strengths & Improvement Areas",
    label_strong_subjects: "Strong Subjects & Mastery:",
    label_weak_subjects: "Topics Needing Revision:",
    btn_start_recommended: "Start Recommended Study Session",
    title_subject_performance: "Subject-Wise Performance Breakdown",
    title_milestones: "Achievement Badges & Milestones",
    title_quiz_log: "Quiz History & Assessment Log",

    // Study Planner Translations
    nav_planner: "Study Planner",
    planner_hero_title: "AI Personal Study Planner & Timetable",
    planner_hero_desc: "Organize daily revision, balance subject study hours, track upcoming board exam dates, and receive automated schedule suggestions tailored to your weak areas.",
    btn_add_task: "Add Study Task",
    btn_ai_generate_schedule: "Auto-Generate Timetable",
    btn_planner_reminder: "Reminders",
    btn_add_exam: "Add Upcoming Exam",
    lbl_select_class: "Class:",
    lbl_subject_filter: "Subject:",
    lbl_day_filter: "Day:",
    kpi_daily_tasks: "Daily Goal Completion",
    kpi_study_time_today: "Study Time Target",
    kpi_pending_tasks: "Pending Revision Tasks",
    kpi_learning_streak: "Active Study Streak",
    btn_add_ai_session: "Add AI Recommended Revision to Schedule",
    btn_ask_ai_study_plan: "Study this Topic with AI Teacher Now",
    tab_daily_view: "Daily Schedule View",
    tab_weekly_view: "Weekly Timetable Matrix",
    filter_all_tasks: "All Tasks",
    filter_pending_tasks: "Pending",
    filter_completed_tasks: "Completed",
    title_subject_hours_dist: "Subject-Wise Weekly Study Distribution",
    sub_subject_hours_dist: "Balanced timetable allocation across core school subjects",
    title_upcoming_exams: "Upcoming School Exams & Assessments",
    sub_upcoming_exams: "Track AP State Board (SCERT) exam dates with countdown timers and target goals"
  },

  te: {
    brand_name: "AI స్మార్ట్ లెర్న్",
    brand_tagline: "\"మీ వ్యక్తిగత AI గురువు – ఏదైనా నేర్చుకోండి, ప్రతీదీ అర్థం చేసుకోండి.\"",
    nav_home: "ముఖ్యాంశం",
    nav_syllabus: "AP సిలబస్",
    nav_dashboard: "విద్యార్థి డ్యాష్‌బోర్డ్",
    nav_ai_teacher: "AI టీచర్",
    nav_ai_tutor: "AI గురువు",
    nav_learning_progress: "అభ్యాస పురోగతి",
    nav_resources: "వనరులు",
    nav_features: "ఫీచర్లు",
    nav_subjects: "సబ్జెక్టులు",
    nav_how_it_works: "9-దశల విధానం",
    
    // Notification
    notif_title: "నోటిఫికేషన్లు",

    // Sidebar
    side_overview: "ముఖ్యాంశం",
    side_ai_teacher: "వ్యక్తిగత AI గురువు",
    side_voice_teacher: "వాయిస్ AI టీచర్",
    side_my_subjects: "నా సబ్జెక్టులు",
    side_smart_notes: "స్మార్ట్ నోట్స్",
    side_homework: "హోంవర్క్ హెల్పర్",
    side_quiz: "AI క్విజ్ జనరేటర్",
    side_planner: "స్టడీ ప్లానర్",
    side_progress: "నా పురోగతి",
    side_settings: "సెట్టింగులు & ప్రొఫైల్",
    btn_logout: "లాగౌట్",

    // Dashboard
    dash_welcome_title: "తిరిగి స్వాగతం, ప్రియా! 👋",
    dash_welcome_sub: "ఈరోజు మీ చదువు ప్రయాణాన్ని కొనసాగించడానికి సిద్ధంగా ఉన్నారా?",
    dash_class_select_title: "మీ తరగతిని ఎంచుకోండి (సబ్జెక్టులు & క్లిష్టత మారుతాయి):",
    dash_quick_access_title: "త్వరిత అభ్యాస కేంద్రం (Quick Access)",
    qa_ai_teacher: "వ్యక్తిగత AI గురువు",
    qa_ai_teacher_desc: "నిజజీవిత ఉదాహరణలతో సులభమైన మాటల్లో ప్రతి సందేహాన్ని నివృత్తి చేసుకోండి.",
    qa_voice_teacher: "వాయిస్ AI టీచర్",
    qa_voice_teacher_desc: "తెలుగు లేదా ఇంగ్లీష్‌లో మాట్లాడి సహజమైన గొంతుతో సమాధానం వినండి.",
    qa_my_subjects: "నా సబ్జెక్టులు",
    qa_my_subjects_desc: "పాఠ్యపుస్తక అధ్యాయాలు, డయాగ్రమ్స్ మరియు కాన్సెప్ట్‌లను అధ్యయనం చేయండి.",
    qa_smart_notes: "స్మార్ట్ నోట్స్",
    qa_smart_notes_desc: "పరీక్షల కోసం వేగంగా రివిజన్ చేసుకునే సూత్రాలు మరియు కీలక పాయింట్లు.",
    qa_homework: "హోంవర్క్ హెల్పర్",
    qa_homework_desc: "లెక్కలు మరియు సైన్స్ ప్రశ్నలను దశలవారీగా నేర్చుకునే పరిష్కారి.",
    qa_quiz: "AI క్విజ్ జనరేటర్",
    qa_quiz_desc: "క్షణాల్లో 5 ప్రశ్నల ప్రాక్టీస్ క్విజ్ చేసి తక్షణ ఫీడ్‌బ్యాక్ పొందండి.",
    qa_planner: "స్టడీ ప్లానర్",
    qa_planner_desc: "రోజువారీ చదువు లక్ష్యాలు మరియు టైమ్‌టేబుల్ ట్రాకర్.",
    qa_progress: "నా పురోగతి",
    qa_progress_desc: "పూర్తయిన పాఠాలు, క్విజ్ మార్కులు మరియు బలహీన అంశాల విశ్లేషణ.",
    dash_subjects_title: "పాఠశాల సబ్జెక్టులు (AP SCERT అధికారికం)",
    dash_progress_title: "అభ్యాస పురోగతి & పనితీరు",
    metric_lessons: "పూర్తయిన పాఠాలు",
    metric_quiz: "సగటు క్విజ్ స్కోరు (Grade A)",
    metric_hours: "ఈ వారం చదివిన సమయం",
    metric_streak: "యాక్టివ్ స్టడీ స్ట్రీక్",
    dash_plan_title: "నేటి స్టడీ ప్లాన్ & లక్ష్యాలు",
    dash_recent_title: "ఇటీవలి చదువు వివరాలు",

    // Hero
    hero_badge: "AI ఆధారిత అభ్యాస వేదిక",
    hero_title_1: "మీ ప్రియమైన",
    hero_title_ai: "AI టీచర్‌తో",
    hero_title_2: "తెలుగు & ఇంగ్లీష్‌లో నేర్చుకోండి",
    hero_subtitle: "1 నుండి 10వ తరగతి విద్యార్థుల కోసం మీ వ్యక్తిగత AI అభ్యాస సహాయకుడు. నేర్చుకోండి, అన్వేషించండి, ప్రశ్నలు అడగండి మరియు మీ భవిష్యత్తును నిర్మించుకోండి.",
    hero_btn_syllabus: "1–10 తరగతులు చూడండి",
    hero_btn_chat: "AI టీచర్‌ని అడగండి",
    hero_btn_dash: "స్టూడెంట్ డ్యాష్‌బోర్డ్",
    hero_btn_register: "ఉచిత రిజిస్ట్రేషన్ 🚀",
    hero_stat_students: "1–10 తరగతులు",
    hero_stat_students_label: "AP SCERT సిలబస్",
    hero_stat_bilingual: "తెలుగు & ఇంగ్లీష్",
    hero_stat_bilingual_label: "ద్విభాషా ఆడియో & టెక్స్ట్",
    hero_stat_accuracy: "9-దశల",
    hero_stat_accuracy_label: "శాస్త్రీయ బోధనా విధానం",

    // Preview
    preview_teacher_name: "AI రోబోట్ గురువు",
    video_welcome: "నమస్కారం! AI స్మార్ట్ లెర్న్‌కు స్వాగతం. నేను మీ AI రోబోట్ గురువును. మీకు ఏ పాఠంలో సందేహం ఉన్నా అడగండి, ప్రతి విషయాన్ని దశలవారీగా స్పష్టంగా వివరిస్తాను!",
    preview_sample_q: "కిరణజన్య సంయోగక్రియ (Photosynthesis) గురించి రోజూ చూసే ఉదాహరణతో సులభంగా చెప్పండి?",
    preview_sample_a: "తప్పకుండా! ఆకుపచ్చని ఆకును ఒక చిన్న వంటగదిగా ఊహించుకోండి. మనం వంట చేయడానికి బియ్యం, నీరు, గ్యాస్ మంట ఎలా అవసరమో... అలాగే మొక్కలు సూర్యకాంతి (మంట), గాలిలోని కార్బన్ డయాక్సైడ్, నేలలోని నీటిని తీసుకుని తమ ఆహారాన్ని (గ్లూకోజ్) తయారుచేసుకుంటాయి మరియు మనకు ప్రాణవాయువైన ఆక్సిజన్‌ను ఇస్తాయి!",
    preview_listen_btn: "AI రోబోట్ మాట వినండి",
    preview_input_ph: "పాఠశాల సందేహాలను తెలుగు లేదా ఇంగ్లీష్‌లో అడగండి...",
    grade_strip_heading: "1–10 తరగతులను అన్వేషించండి (AP SCERT):",
    classes_tag: "AP SCERT 1–10 తరగతుల సిలబస్",
    classes_title: "తరగతులను అన్వేషించండి",
    classes_desc: "దిగువన ఆ తరగతి యొక్క అధికారిక సబ్జెక్టులు, అధ్యాయాలు మరియు భావనలను చూడటానికి 1 నుండి 10వ తరగతి వరకు ఎంచుకోండి.",

    // Features
    features_tag: "AI స్మార్ట్ లెర్న్ ఎందుకు?",
    features_title: "AI స్మార్ట్ లెర్న్ ఎందుకు ఎంచుకోవాలి?",
    features_desc: "వ్యక్తిగత AI బోధన, తెలుగు మరియు ఇంగ్లీష్ వాయిస్ సహాయం, మరియు ప్రాక్టీస్ క్విజ్‌లతో AP SCERT విద్యార్థుల కోసం రూపొందించబడింది.",
    feat_1_title: "వ్యక్తిగత AI టీచర్",
    feat_1_desc: "రోజూ చూసే ఉదాహరణలతో సులభమైన మాటల్లో ప్రతి సందేహాన్ని ఓపికగా దశలవారీగా వివరించే గురువు.",
    feat_2_title: "స్మార్ట్ లెర్నింగ్",
    feat_2_desc: "1–10 తరగతుల AP SCERT పాఠ్యపుస్తకాలు, అంశాలు మరియు 9-దశల విధానం ప్రకారం బోధిస్తుంది.",
    feat_3_title: "తెలుగు & ఇంగ్లీష్ సపోర్ట్",
    feat_3_desc: "తెలుగు లేదా ఇంగ్లీష్‌లో టైప్ చేయండి, మాట్లాడండి మరియు స్పష్టమైన అబ్బాయి/అమ్మాయి వాయిస్‌తో వినండి.",
    feat_4_title: "ఇంటరాక్టివ్ క్విజ్‌లు",
    feat_4_desc: "అధ్యాయాల వారీగా ప్రాక్టీస్ క్విజ్‌లు మరియు తక్షణ వివరణలతో మీ అవగాహనను పరీక్షించుకోండి.",
    feat_5_title: "హోంవర్క్ హెల్పర్",
    feat_5_desc: "కేవలం జవాబులు మాత్రమే చెప్పకుండా, లెక్కలను ప్రతి దశనూ నేర్పిస్తూ విద్యార్థి స్వయంగా నేర్చుకునేలా చేస్తుంది.",
    feat_6_title: "స్టడీ ప్లానర్ & గోల్స్",
    feat_6_desc: "రోజువారీ చదువు లక్ష్యాలను ఏర్పరచుకోండి, మీరు పూర్తి చేసిన అధ్యాయాలను ట్రాక్ చేస్తూ ముందుకు సాగండి.",

    // Pedagogy
    pedagogy_tag: "శాస్త్రీయ విధానం",
    pedagogy_title: "9-దశల AI బోధనా ప్రక్రియ",
    pedagogy_desc: "బట్టీ పట్టడం కాకుండా నిజమైన అవగాహన కలిగించడానికి రూపొందించబడిన శాస్త్రీయ పద్ధతి.",
    step1_title: "1. ప్రశ్నను అర్థం చేసుకోవడం",
    step1_desc: "విద్యార్థి అసలు ఏమి తెలుసుకోవాలనుకుంటున్నారో గ్రహించడం.",
    step2_title: "2. తరగతి స్థాయి గుర్తింపు",
    step2_desc: "1 నుండి 10 తరగతులకు తగినంత లోతును నిర్ధారించడం.",
    step3_title: "3. సరళమైన భాష",
    step3_desc: "క్లిష్టమైన పదాలు లేకుండా సులభమైన తెలుగు/ఇంగ్లీష్‌లో చెప్పడం.",
    step4_title: "4. నిజ జీవిత ఉదాహరణలు",
    step4_desc: "రోజూ ఇంట్లో లేదా బయట చూసే వస్తువులతో పోల్చి చెప్పడం.",
    step5_title: "5. చిన్న చిన్న దశలుగా విడగొట్టడం",
    step5_desc: "భారీ సిద్ధాంతాలను సులభమైన భాగాలుగా మార్చడం.",
    step6_title: "6. సూత్రాలు & చిత్రపటాలు",
    step6_desc: "స్పష్టమైన ఫార్ములాలు మరియు అవసరమైన డయాగ్రమ్‌లను చూపడం.",
    step7_title: "7. అవగాహన పరీక్ష",
    step7_desc: "విద్యార్థికి ఎంత అర్థమైందో చూడటానికి 2 చిన్న ప్రశ్నలు అడగడం.",
    step8_title: "8. తప్పులను సున్నితంగా వివరించడం",
    step8_desc: "భయం లేకుండా తప్పులను ఎందుకు జరిగాయో ప్రేమగా నేర్పడం.",
    step9_title: "9. ముగింపు సారాంశం",
    step9_desc: "పరీక్షల ముందు వేగంగా పునశ్చరణ చేసుకోవడానికి సంక్షిప్త నోట్స్.",

    // FAQ
    faq_tag: "సందేహాలు - సమాధానాలు",
    faq_title: "తరచుగా అడిగే ప్రశ్నలు",
    faq_q1: "ఇది తెలుగు మరియు ఇంగ్లీష్ మీడియం ఇద్దరికీ పనికొస్తుందా?",
    faq_a1: "అవును! AI స్మార్ట్ లెర్న్ తెలుగు మరియు ఇంగ్లీష్ రెండింటిలోనూ రాయడం, మాట్లాడటం సపోర్ట్ చేస్తుంది. ఒక్క క్లిక్‌తో భాష మార్చుకోవచ్చు.",
    faq_q2: "ఇందులో ఏయే తరగతుల సిలబస్ ఉంటుంది?",
    faq_a2: "1వ తరగతి నుండి 10వ తరగతి వరకు ఆంధ్రప్రదేశ్ స్టేట్ బోర్డ్ (AP SCERT) అధికారిక పాఠ్యపుస్తకాల సిలబస్ పూర్తిగా అందుబాటులో ఉంది.",
    faq_q3: "3వ తరగతి మరియు 10వ తరగతి వారికి వేర్వేరుగా వివరిస్తుందా?",
    faq_a3: "ఖచ్చితంగా! మీరు ఎంచుకున్న తరగతిని బట్టి భాషా శైలి మారుతుంది. చిన్న పిల్లలకు కథలు, ఆటల ద్వారా; పెద్ద వారికి సూత్రాలు, స్టెప్స్ ద్వారా నేర్పిస్తుంది.",
    faq_q4: "పిల్లల సమాచారం సురక్షితమేనా?",
    faq_a4: "100% సురక్షితం. మేము పిల్లల గోప్యతను గౌరవిస్తాము. ఎటువంటి ప్రకటనలు ఉండవు మరియు ఎలాంటి అనవసర సమాచారాన్ని సేకరించము.",

    // Footer
    footer_desc: "ప్రతి పాఠశాల విద్యార్థికి వ్యక్తిగత, ద్విభాషా AI గురువును అందించే లక్ష్యంతో.",
    footer_platform: "ప్లాట్‌ఫారమ్",
    footer_subjects: "సబ్జెక్టులు",
    footer_safety: "భద్రత & గోప్యత",
    footer_copyright: "© 2026 AI స్మార్ట్ లెర్న్. సర్వ హక్కులు ప్రత్యేకించబడ్డాయి.",

    // Chat Controls
    chat_class_label: "తరగతి:",
    sub_math: "గణితం (Math)",
    sub_science: "సైన్స్ (Science)",
    sub_english: "ఆంగ్లం (English)",
    sub_telugu: "తెలుగు (Telugu)",
    sub_social: "సాంఘిక శాస్త్రం (Social)",

    // Step 9: Voice Assistant
    voice_assistant_title: "AI వాయిస్ అసిస్టెంట్",
    voice_assistant_ready: "వాయిస్ అసిస్టెంట్: సిద్ధంగా ఉంది",
    voice_assistant_listening: "వింటున్నాను... మీ ప్రశ్నను మాట్లాడండి 🎙️",
    voice_assistant_processing: "మీ మాటలను విశ్లేషించి AI టీచర్‌కి పంపుతున్నాను... ⏳",
    voice_assistant_speaking: "సమాధానం చదువుతున్నాను... 🔊",
    voice_btn_start_listening: "మాట్లాడండి",
    voice_btn_stop_listening: "ఆపండి",
    voice_btn_stop_speaking: "వాయిస్ ఆపండి",
    voice_btn_replay: "మళ్ళీ వినండి",

    // Quiz Translations
    nav_quiz: "AI క్విజ్",
    quiz_hero_title: "AI స్మార్ట్ క్విజ్ జనరేటర్",
    quiz_hero_desc: "మీ తరగతి మరియు సబ్జెక్ట్‌కు తగిన 10 తెలివైన మల్టిపుల్ చాయిస్ ప్రశ్నలతో మీ పరిజ్ఞానాన్ని పరీక్షించుకోండి. తక్షణ వివరణలు మరియు మార్కుల విశ్లేషణ!",
    quiz_stat_completed: "పూర్తయిన క్విజ్‌లు",
    quiz_config_title: "మీ క్విజ్‌ను ఎంచుకోండి",
    quiz_select_class: "తరగతిని ఎంచుకోండి (1 నుండి 10):",
    quiz_select_subject: "సబ్జెక్ట్‌ను ఎంచుకోండి:",
    quiz_select_difficulty: "క్లిష్టత స్థాయిని ఎంచుకోండి:",
    diff_easy: "సులభం (Easy)",
    diff_medium: "మధ్యస్థం (Medium)",
    diff_hard: "కఠినం (Hard)",
    quiz_btn_start: "AI క్విజ్ ప్రారంభించండి (10 ప్రశ్నలు)",
    quiz_rules_title: "క్విజ్ నియమాలు & నిబంధనలు",
    quiz_history_title: "ఇటీవలి క్విజ్ ఫలితాలు",
    quiz_btn_retake: "క్విజ్ మళ్లీ రాయండి",
    quiz_btn_ask_ai: "తప్పులను AI టీచర్ ద్వారా తెలుసుకోండి",
    quiz_btn_new_config: "వేరే సబ్జెక్ట్ / క్లాస్ ఎంచుకోండి",
    quiz_review_title: "సమాధానాల కీ & AI సమగ్ర వివరణలు",

    // Analytics Translations
    nav_analytics: "పురోగతి & అనలిటిక్స్",
    analytics_hero_title: "విద్యార్థి పనితీరు & అభ్యాస విశ్లేషణ",
    analytics_hero_desc: "మీ వాస్తవ క్విజ్ ఫలితాలు, సబ్జెక్టుల వారీ బలాలు, చదివిన గంటలు మరియు AP స్టేట్ బోర్డ్ (SCERT) పరీక్షల కోసం రూపొందించిన వ్యక్తిగత AI సలహాలు.",
    period_weekly: "ఈ వారం",
    period_monthly: "ఈ నెల",
    period_all: "మొత్తం సమయం",
    btn_export_report: "రిపోర్ట్ కార్డ్ డౌన్‌లోడ్",
    btn_share_parents: "తల్లిదండ్రులతో పంచుకోండి",
    kpi_quizzes_attempted: "మొత్తం రాసిన క్విజ్‌లు",
    kpi_avg_score: "సగటు క్విజ్ మార్కులు",
    kpi_learning_hours: "మొత్తం చదివిన గంటలు",
    kpi_active_streak: "యాక్టివ్ స్టడీ స్ట్రీక్",
    chart_study_activity: "వారపు చదువు సమయం & యాక్టివిటీ",
    title_strengths_weaknesses: "బలాలు & మెరుగుపడాల్సిన అంశాలు",
    label_strong_subjects: "పట్టు సాధించిన సబ్జెక్టులు:",
    label_weak_subjects: "పునశ్చరణ చేయాల్సిన అంశాలు:",
    btn_start_recommended: "సిఫార్సు చేసిన పాఠం ప్రారంభించండి",
    title_subject_performance: "సబ్జెక్టుల వారీ సమగ్ర పనితీరు",
    title_milestones: "విజయాల బ్యాడ్జీలు & మైలురాళ్ళు",
    title_quiz_log: "క్విజ్ ఫలితాల సమగ్ర చరిత్ర",

    // Study Planner Translations
    nav_planner: "స్టడీ ప్లానర్",
    planner_hero_title: "AI వ్యక్తిగత స్టడీ ప్లానర్ & టైమ్‌టేబుల్",
    planner_hero_desc: "రోజువారీ చదువు లక్ష్యాలు, సబ్జెక్టుల సమతుల్య టైమ్‌టేబుల్, రాబోయే పరీక్షల కౌంట్‌డౌన్ మరియు మీ బలహీన అంశాల ఆధారంగా స్వయంచాలక AI సిఫార్సులు.",
    btn_add_task: "స్టడీ టాస్క్ జోడించండి",
    btn_ai_generate_schedule: "AI టైమ్‌టేబుల్ రూపొందించండి",
    btn_planner_reminder: "రిమైండర్లు",
    btn_add_exam: "పరీక్ష జోడించండి",
    lbl_select_class: "తరగతి:",
    lbl_subject_filter: "సబ్జెక్ట్:",
    lbl_day_filter: "రోజు:",
    kpi_daily_tasks: "నేటి లక్ష్యాల పూర్తి",
    kpi_study_time_today: "చదువు సమయ లక్ష్యం",
    kpi_pending_tasks: "మిగిలి ఉన్న రివిజన్ టాస్క్‌లు",
    kpi_learning_streak: "యాక్టివ్ స్టడీ స్ట్రీక్",
    btn_add_ai_session: "సిఫార్సు చేసిన పాఠాన్ని షెడ్యూల్‌లో చేర్చండి",
    btn_ask_ai_study_plan: "ఈ అంశాన్ని AI టీచర్‌తో ఇప్పుడే చదవండి",
    tab_daily_view: "రోజువారీ షెడ్యూల్",
    tab_weekly_view: "వారపు టైమ్‌టేబుల్",
    filter_all_tasks: "మొత్తం టాస్క్‌లు",
    filter_pending_tasks: "పెండింగ్",
    filter_completed_tasks: "పూర్తయినవి",
    title_subject_hours_dist: "సబ్జెక్టుల వారీ వారపు చదువు సమయం",
    sub_subject_hours_dist: "అన్ని పాఠశాల సబ్జెక్టుల సమతుల్య చదువు కేటాయింపు",
    title_upcoming_exams: "రాబోయే పాఠశాల పరీక్షలు",
    sub_upcoming_exams: "పరీక్ష తేదీలు, రోజుల కౌంట్‌డౌన్ మరియు టార్గెట్ మార్కులు"
  }
};

/* ==========================================================================
   2. CLASS-SPECIFIC SUBJECTS DATABASE (Class 1 to 10)
   ========================================================================== */
const SUBJECTS_DATABASE = {
  primary: [
    { name: "Mathematics", telugu: "గణితం (సంఖ్యలు & కూడికలు)", icon: "🔢", desc: "Fun numbers, basic counting, simple addition and shape recognition.", chapters: 8 },
    { name: "English", telugu: "ఆంగ్ల భాష (Alphabet & Phonics)", icon: "🔤", desc: "Letter sounds, phonics, simple words, picture stories and nursery rhymes.", chapters: 10 },
    { name: "Telugu", telugu: "తెలుగు వర్ణమాల & పదాలు", icon: "🪶", desc: "అచ్చులు, హల్లులు, గుణింతాలు మరియు చిన్న చిన్న గేయాలు.", chapters: 12 },
    { name: "Environmental Studies (EVS)", telugu: "పరిసరాల విజ్ఞానం", icon: "🌱", desc: "My family, animals, plants, water, and our clean school habits.", chapters: 9 }
  ],
  elementary: [
    { name: "Mathematics", telugu: "గణితం (అంకగణితం & జ్యామితి)", icon: "📐", desc: "Multiplication tables, division, fractions, measurement, and clock time.", chapters: 12 },
    { name: "General Science", telugu: "సాధారణ శాస్త్రం", icon: "🔬", desc: "Plant life cycles, human senses, states of matter, weather, and light.", chapters: 11 },
    { name: "Social Studies", telugu: "సాంఘిక శాస్త్రం (మన పరిసరాలు)", icon: "🌍", desc: "Our villages and towns, transport, Andhra Pradesh geography, and monuments.", chapters: 10 },
    { name: "English", telugu: "ఇంగ్లీష్ గ్రామర్ & రీడింగ్", icon: "📖", desc: "Nouns, verbs, adjectives, reading comprehension, and storytelling.", chapters: 14 },
    { name: "Telugu", telugu: "తెలుగు వాచకం & సరళ వ్యాకరణం", icon: "🪶", desc: "నీతి పద్యాలు, ఒత్తులు, కథలు మరియు భాషా భాగాలు.", chapters: 14 }
  ],
  middle: [
    { name: "Mathematics", telugu: "గణితం (బీజగణితం & రేఖాగణితం)", icon: "📐", desc: "Integers, linear equations, geometry, mensuration, and ratio proportions.", chapters: 15 },
    { name: "Science (Physical & Bio)", telugu: "సైన్స్ (భౌతిక & జీవ శాస్త్రాలు)", icon: "🔬", desc: "Cell biology, forces & motion, light reflection, acids, bases, and electricity.", chapters: 16 },
    { name: "Social Studies", telugu: "సాంఘిక శాస్త్రం (చరిత్ర, భూగోళం, పౌరనీతి)", icon: "🌍", desc: "Medieval Indian history, Earth's crust, climate zones, Indian Constitution.", chapters: 14 },
    { name: "English", telugu: "English Grammar & Writing", icon: "📖", desc: "Tenses, active/passive voice, direct/indirect speech, letter writing.", chapters: 12 },
    { name: "Telugu", telugu: "తెలుగు సంధులు, సమాసాలు & పద్యాలు", icon: "🪶", desc: "సవర్ణదీర్ఘ, గుణ, వృద్ధి సంధులు, ద్వంద్వ సమాసం, శతక పద్యాలు మరియు భావాలు.", chapters: 14 },
    { name: "Computer Science", telugu: "కంప్యూటర్ & కోడింగ్ పరిచయం", icon: "💻", desc: "Computer fundamentals, flowcharts, scratch programming, safe digital habits.", chapters: 8 }
  ],
  secondary: [
    { name: "Mathematics", telugu: "గణితం (పదో తరగతి పబ్లిక్ పరీక్షల విభాగం)", icon: "📐", desc: "Real numbers, polynomials, quadratic equations, trigonometry, coordinate geometry.", chapters: 14 },
    { name: "Physical Science", telugu: "భౌతిక & రసాయన శాస్త్రాలు", icon: "⚡", desc: "Refraction of light, electric current, chemical reactions, periodic table & carbon.", chapters: 12 },
    { name: "Biological Science", telugu: "జీవ శాస్త్రం (ప్రత్యుత్పత్తి, శ్వాసక్రియ)", icon: "🧬", desc: "Nutrition, respiration, circulation, excretion, reproduction, and genetics.", chapters: 10 },
    { name: "Social Studies", telugu: "సాంఘిక శాస్త్రం (భారత ఆర్థిక వ్యవస్థ, చరిత్ర)", icon: "🏛️", desc: "India relief features, ideas of development, national movement, post-war world.", chapters: 22 },
    { name: "Telugu", telugu: "తెలుగు ప్రథమ భాష (పద్య భాగం, వ్యాకరణం)", icon: "🪶", desc: "దానశీలము, శతక మధురిమ, అలంకారాలు, ఛందస్సు (ఉత్పలమాల, చంపకమాల), సారాంశాలు.", chapters: 12 },
    { name: "English", telugu: "English Language & Literature", icon: "📚", desc: "Personality development, writing discourses, advanced grammar, model test papers.", chapters: 10 }
  ]
};

/* ==========================================================================
   3. STORAGE & STATE MANAGER
   ========================================================================== */
const StorageManager = {
  KEYS: {
    THEME: 'asl_theme',
    LANG: 'asl_lang',
    GRADE: 'asl_grade',
    USER: 'asl_user',
    GOALS: 'asl_goals',
    RECENTS: 'asl_recents',
    CHAT_SESSIONS: 'asl_chat_sessions',
    ACTIVE_CHAT_ID: 'asl_active_chat_id',
    QUIZ_HISTORY: 'asl_quiz_history',
    PLANNER_TASKS: 'asl_planner_tasks',
    PLANNER_EXAMS: 'asl_planner_exams',
    PLANNER_SETTINGS: 'asl_planner_settings',
    STUDENT_ACCOUNTS: 'asl_student_accounts',
    VOICE_GENDER: 'asl_voice_gender',
    VOICE_RATE: 'asl_voice_rate',
    VOICE_PROFILE_V2: 'asl_voice_profile_v2',
    VOICE_CLARITY_V3: 'asl_voice_clarity_v3',
    TIME_AGENT: 'asl_time_agent_v1'
  },

  getTheme() {
    return localStorage.getItem(this.KEYS.THEME) || 'dark';
  },

  setTheme(theme) {
    localStorage.setItem(this.KEYS.THEME, theme);
    document.documentElement.setAttribute('data-theme', theme);
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) themeBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
    return theme;
  },

  getLang() {
    return localStorage.getItem(this.KEYS.LANG) || 'en';
  },

  setLang(lang) {
    localStorage.setItem(this.KEYS.LANG, lang);
    return lang;
  },

  getGrade() {
    const val = parseInt(localStorage.getItem(this.KEYS.GRADE), 10);
    return isNaN(val) ? 8 : val;
  },

  setGrade(g) {
    const val = Math.max(1, Math.min(10, parseInt(g, 10)));
    localStorage.setItem(this.KEYS.GRADE, val.toString());
    return val;
  },

  getUser() {
    try {
      const data = localStorage.getItem(this.KEYS.USER);
      if (data) {
        const user = JSON.parse(data);
        return { ...user, isLoggedIn: user.isLoggedIn === true };
      }
    } catch (error) {
      console.warn('Could not read the saved student profile.', error);
    }
    return {
      id: 'guest_student',
      name: 'Guest Student',
      grade: this.getGrade(),
      board: 'AP State Board',
      lang: this.getLang(),
      role: 'guest',
      isLoggedIn: false,
      points: 0,
      streak: 0
    };
  },

  setUser(user) {
    localStorage.setItem(this.KEYS.USER, JSON.stringify(user));
  },

  clearUser() {
    localStorage.removeItem(this.KEYS.USER);
  },

  getStudentAccounts() {
    const data = localStorage.getItem(this.KEYS.STUDENT_ACCOUNTS);
    if (!data) return [];
    const accounts = JSON.parse(data);
    if (!Array.isArray(accounts)) throw new Error('Saved student account data is invalid.');
    return accounts;
  },

  setStudentAccounts(accounts) {
    localStorage.setItem(this.KEYS.STUDENT_ACCOUNTS, JSON.stringify(accounts));
  },

  getGoals() {
    try {
      const data = localStorage.getItem(this.KEYS.GOALS);
      if (data) return JSON.parse(data);
    } catch (e) {}
    return [
      { id: 1, text: "Revise Photosynthesis process & write balanced chemical formula", done: true },
      { id: 2, text: "Practice 5 Math problems on Pythagoras theorem (AP SCERT Ch 7)", done: true },
      { id: 3, text: "Complete Telugu Sandhulu worksheet (సవర్ణదీర్ఘ సంధి)", done: true },
      { id: 4, text: "Read Social Studies chapter on Indian Constitution & Fundamental Rights", done: false }
    ];
  },

  setGoals(goals) {
    localStorage.setItem(this.KEYS.GOALS, JSON.stringify(goals));
  },

  getRecents() {
    try {
      const data = localStorage.getItem(this.KEYS.RECENTS);
      if (data) return JSON.parse(data);
    } catch (e) {}
    return [
      { title: "Photosynthesis & Plant Cell Structure", type: "Lesson Review", subject: "Physical Science", time: "Today, 4:30 PM", score: "Completed" },
      { title: "Pythagorean Theorem & Right Angles", type: "Math Exercise", subject: "Mathematics", time: "Today, 2:15 PM", score: "Score: 90%" },
      { title: "తెలుగు సంధులు - సవర్ణదీర్ఘ సంధి", type: "Grammar Quiz", subject: "Telugu", time: "Yesterday", score: "Score: 100%" },
      { title: "Indian Constitution & Fundamental Rights", type: "Social Reading", subject: "Social Studies", time: "2 days ago", score: "Completed" }
    ];
  },

  addRecent(topic, type, subject, score = "Completed") {
    const recents = this.getRecents();
    recents.unshift({
      title: topic,
      type: type || "Study Session",
      subject: subject || "General",
      time: "Just now",
      score: score
    });
    if (recents.length > 8) recents.pop();
    localStorage.setItem(this.KEYS.RECENTS, JSON.stringify(recents));
  },

  getChatSessions() {
    try {
      const data = localStorage.getItem(this.KEYS.CHAT_SESSIONS);
      if (data) return JSON.parse(data);
    } catch (e) {}
    return [];
  },

  saveChatSessions(sessions) {
    localStorage.setItem(this.KEYS.CHAT_SESSIONS, JSON.stringify(sessions));
  },

  getActiveChatId() {
    return localStorage.getItem(this.KEYS.ACTIVE_CHAT_ID);
  },

  setActiveChatId(id) {
    localStorage.setItem(this.KEYS.ACTIVE_CHAT_ID, id);
  },

  getQuizHistory() {
    try {
      const data = localStorage.getItem(this.KEYS.QUIZ_HISTORY);
      if (data) return JSON.parse(data);
    } catch (e) {}
    return [];
  },

  saveQuizAttempt(record) {
    const list = this.getQuizHistory();
    list.unshift(record);
    if (list.length > 20) list.pop();
    localStorage.setItem(this.KEYS.QUIZ_HISTORY, JSON.stringify(list));

    return list;
  },

  clearQuizHistory() {
    localStorage.removeItem(this.KEYS.QUIZ_HISTORY);
  },

  getAverageQuizScore() {
    const list = this.getQuizHistory();
    if (!list || list.length === 0) return 88; // Default initial grade baseline
    const sum = list.reduce((acc, item) => acc + (item.percentage || 0), 0);
    return Math.round(sum / list.length);
  },

  getPlannerTasks() {
    try {
      const data = localStorage.getItem(this.KEYS.PLANNER_TASKS);
      if (data) return JSON.parse(data);
    } catch (e) {}
    const defaultTasks = [
      { id: 101, title: "Revise Photosynthesis & Chloroplast Balanced Chemical Equation", subject: "Science", grade: this.getGrade(), day: "Monday", slot: "evening", time: "17:30 - 18:15", duration: 45, priority: "high", done: false, notes: "AP SCERT Chapter 4 key points" },
      { id: 102, title: "Practice 5 Linear Equations & Graphing Problems", subject: "Mathematics", grade: this.getGrade(), day: "Monday", slot: "morning", time: "06:30 - 07:15", duration: 45, priority: "high", done: true, notes: "Exercise 3.2 problems 1 to 5" },
      { id: 103, title: "Telugu Sandhulu: Savarnadeergha & Guna Sandhi Rules", subject: "Telugu", grade: this.getGrade(), day: "Tuesday", slot: "afternoon", time: "16:00 - 16:30", duration: 30, priority: "medium", done: false, notes: "వ్యాకరణం సూత్రాలు మరియు ఉదాహరణలు" },
      { id: 104, title: "English Grammar: Active & Passive Voice Transformation Practice", subject: "English", grade: this.getGrade(), day: "Wednesday", slot: "evening", time: "18:30 - 19:15", duration: 45, priority: "normal", done: false, notes: "Textbook exercise 5 sentences" },
      { id: 105, title: "Social Studies: Indian Constitution Preamble & Fundamental Rights", subject: "Social Studies", grade: this.getGrade(), day: "Thursday", slot: "morning", time: "06:45 - 07:30", duration: 45, priority: "medium", done: false, notes: "Civics Chapter 2 summary notes" },
      { id: 106, title: "Science: Human Eye & Defects of Vision Ray Diagrams", subject: "Science", grade: this.getGrade(), day: "Friday", slot: "evening", time: "17:30 - 18:15", duration: 45, priority: "high", done: false, notes: "Myopia and Hypermetropia corrections" },
      { id: 107, title: "Mathematics: Quadratic Equations Factorization Revision", subject: "Mathematics", grade: this.getGrade(), day: "Saturday", slot: "morning", time: "07:00 - 08:00", duration: 60, priority: "high", done: false, notes: "Formative Assessment prep" }
    ];
    this.savePlannerTasks(defaultTasks);
    return defaultTasks;
  },

  savePlannerTasks(tasks) {
    localStorage.setItem(this.KEYS.PLANNER_TASKS, JSON.stringify(tasks));

  },

  addPlannerTask(task) {
    const tasks = this.getPlannerTasks();
    tasks.unshift(task);
    this.savePlannerTasks(tasks);
    return tasks;
  },

  updatePlannerTask(id, fields) {
    const tasks = this.getPlannerTasks();
    const idx = tasks.findIndex(t => t.id === id);
    if (idx !== -1) {
      tasks[idx] = { ...tasks[idx], ...fields };
      this.savePlannerTasks(tasks);
    }
    return tasks;
  },

  deletePlannerTask(id) {
    let tasks = this.getPlannerTasks();
    tasks = tasks.filter(t => t.id !== id);
    this.savePlannerTasks(tasks);
    return tasks;
  },

  togglePlannerTask(id) {
    const tasks = this.getPlannerTasks();
    const target = tasks.find(t => t.id === id);
    if (target) {
      target.done = !target.done;
      this.savePlannerTasks(tasks);
    }
    return tasks;
  },

  getPlannerExams() {
    try {
      const data = localStorage.getItem(this.KEYS.PLANNER_EXAMS);
      if (data) return JSON.parse(data);
    } catch (e) {}
    const now = new Date();
    const d1 = new Date(now.getTime() + 5 * 86400000).toISOString().split('T')[0];
    const d2 = new Date(now.getTime() + 12 * 86400000).toISOString().split('T')[0];
    const d3 = new Date(now.getTime() + 19 * 86400000).toISOString().split('T')[0];

    const defaultExams = [
      { id: 201, title: "Mathematics Formative Assessment (FA-3)", subject: "Mathematics", grade: this.getGrade(), date: d1, targetScore: "95/100", notes: "Algebra, Linear Equations, Mensuration formulas" },
      { id: 202, title: "General Science Mid-Term Unit Test", subject: "Science", grade: this.getGrade(), date: d2, targetScore: "90/100", notes: "Cell Structure, Light Reflection, Chemical Reactions" },
      { id: 203, title: "Telugu Literature & Grammar Assessment", subject: "Telugu", grade: this.getGrade(), date: d3, targetScore: "95/100", notes: "శతక పద్యాలు, సవర్ణదీర్ఘ & గుణ సంధులు" }
    ];
    this.savePlannerExams(defaultExams);
    return defaultExams;
  },

  savePlannerExams(exams) {
    localStorage.setItem(this.KEYS.PLANNER_EXAMS, JSON.stringify(exams));
  },

  addPlannerExam(exam) {
    const exams = this.getPlannerExams();
    exams.unshift(exam);
    this.savePlannerExams(exams);
    return exams;
  },

  deletePlannerExam(id) {
    let exams = this.getPlannerExams();
    exams = exams.filter(e => e.id !== id);
    this.savePlannerExams(exams);
    return exams;
  },

  getPlannerSettings() {
    try {
      const data = localStorage.getItem(this.KEYS.PLANNER_SETTINGS);
      if (data) return JSON.parse(data);
    } catch (e) {}
    return {
      dailyTimeGoalMinutes: 120,
      reminderTime: "17:00",
      reminderEnabled: true,
      activeDayFilter: "all",
      activeSubjectFilter: "all",
      activeStatusFilter: "all",
      viewMode: "daily"
    };
  },

  savePlannerSettings(settings) {
    localStorage.setItem(this.KEYS.PLANNER_SETTINGS, JSON.stringify(settings));
  }
};

/* ==========================================================================
   4. STEP 9: PREMIUM AI VOICE ASSISTANT ENGINE (Speech-to-Text & Text-to-Speech)
   ========================================================================== */
const AI_ROBOT_FACE_MARKUP = '<span class="ai-robot-antenna"><span></span></span><span class="ai-robot-face"><span class="ai-robot-eye"></span><span class="ai-robot-eye"></span><span class="ai-robot-mouth"></span></span>';

const VoiceAssistant = {
  // Reference Teacher Voice Profile calibrated for slow, clear classroom delivery:
  // Gentle 0.72x default pace, crisp articulation, calm male teacher register
  REFERENCE_VOICE_PROFILE: {
    id: 'reference_male_teacher',
    gender: 'boy',
    rate: 0.72,
    pitchNativeMale: 0.98,
    pitchFemaleFallback: 0.87,
    pitchNeutralFallback: 0.95
  },

  // State
  state: 'idle', // 'idle' | 'listening' | 'processing' | 'speaking' | 'error'
  currentLanguage: 'en', // 'en' | 'te'
  voiceGender: 'boy', // 'boy' (Reference Natural Teacher) | 'girl'
  recognition: null,
  synth: (typeof window !== 'undefined' && window.speechSynthesis) ? window.speechSynthesis : null,
  isListening: false,
  isSpeaking: false,
  isPaused: false,
  rate: 0.72,
  pitch: 0.98,
  speechRunToken: 0,
  speechQueue: [],
  speechPauseTimer: null,
  lastAnswerText: "",
  lastText: "", // Backward compatibility
  interimTranscript: "",
  finalTranscript: "",
  activeSpeakingMessageId: null,
  autoSendOnSpeechEnd: true,
  lastError: null,
  availableVoices: [],
  robotVideoPlaybackState: null,
  welcomeDubbingActive: false,

  get isRecognitionSupported() {
    if (typeof window === 'undefined') return false;
    return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  },

  get isSynthesisSupported() {
    if (typeof window === 'undefined') return false;
    return Boolean(window.speechSynthesis);
  },

  init() {
    if (typeof StorageManager !== 'undefined') {
      this.currentLanguage = StorageManager.getLang() === 'te' ? 'te' : 'en';
    }
    try {
      if (typeof localStorage !== 'undefined') {
        const migratedV2 = localStorage.getItem(StorageManager.KEYS.VOICE_PROFILE_V2);
        const migratedV3 = localStorage.getItem(StorageManager.KEYS.VOICE_CLARITY_V3);
        if (!migratedV2 || !migratedV3) {
          this.voiceGender = !migratedV2 ? this.REFERENCE_VOICE_PROFILE.gender : (localStorage.getItem(StorageManager.KEYS.VOICE_GENDER) || this.REFERENCE_VOICE_PROFILE.gender);
          this.rate = this.REFERENCE_VOICE_PROFILE.rate;
          localStorage.setItem(StorageManager.KEYS.VOICE_GENDER, this.voiceGender);
          localStorage.setItem(StorageManager.KEYS.VOICE_RATE, String(this.rate));
          localStorage.setItem(StorageManager.KEYS.VOICE_PROFILE_V2, '1');
          localStorage.setItem(StorageManager.KEYS.VOICE_CLARITY_V3, '1');
        } else {
          const savedGender = localStorage.getItem(StorageManager.KEYS.VOICE_GENDER);
          if (savedGender === 'boy' || savedGender === 'girl') this.voiceGender = savedGender;
          const savedRate = parseFloat(localStorage.getItem(StorageManager.KEYS.VOICE_RATE));
          if (Number.isFinite(savedRate) && savedRate >= 0.6 && savedRate <= 1.5) {
            this.rate = Math.max(0.65, Math.min(1.25, savedRate));
          }
        }
      }
    } catch (e) { /* ignore */ }
    this.initSpeechRecognition();
    this.initSpeechSynthesis();
    this.syncMicrophonePermissionState();
    this.bindRobotVideoWelcome();
    this.syncControlsUI();
  },

  micPermissionState: 'prompt',
  _retriedMicStart: false,

  syncMicrophonePermissionState() {
    if (typeof navigator === 'undefined' || !navigator.permissions || typeof navigator.permissions.query !== 'function') {
      return;
    }
    try {
      navigator.permissions.query({ name: 'microphone' }).then((permStatus) => {
        this.micPermissionState = permStatus.state || 'prompt';
        if (this.micPermissionState === 'granted') {
          this.lastError = null;
          this.hidePermissionAlert();
          if (this.state === 'error') this.setState('idle');
        }
        permStatus.onchange = () => {
          this.micPermissionState = permStatus.state || 'prompt';
          if (this.micPermissionState === 'granted') {
            this.lastError = null;
            this.hidePermissionAlert();
            if (this.state === 'error') this.setState('idle');
          }
        };
      }).catch(() => { /* ignore browsers without microphone query support */ });
    } catch (e) { /* ignore */ }
  },

  bindRobotVideoWelcome() {
    const video = document.getElementById('hero-robot-video');
    if (!video || video.dataset.welcomeDubbingBound === 'true') return;
    video.dataset.welcomeDubbingBound = 'true';

    video.addEventListener('play', () => {
      if (this.robotVideoPlaybackState) {
        if (this.welcomeDubbingActive && this.synth?.paused) {
          this.synth.resume();
          this.setState('speaking');
        }
        return;
      }
      this.speakVideoWelcome();
    });

    video.addEventListener('pause', () => {
      if (this.welcomeDubbingActive && this.synth?.speaking && !this.synth.paused) {
        this.synth.pause();
        this.setState('paused');
      }
    });

    video.addEventListener('ended', () => {
      if (this.welcomeDubbingActive) {
        this.welcomeDubbingActive = false;
        this.stopSpeaking();
      }
    });
  },

  speakVideoWelcome() {
    const video = document.getElementById('hero-robot-video');
    const lang = this.currentLanguage === 'te' ? 'te' : 'en';
    const welcome = TRANSLATIONS[lang]?.video_welcome || TRANSLATIONS.en.video_welcome;
    if (!video || video.paused || this.state !== 'idle') return;

    const previousAnswer = this.lastAnswerText;
    const previousText = this.lastText;
    this.welcomeDubbingActive = true;
    this.speak(welcome, () => {
      this.welcomeDubbingActive = false;
    }, { lang, preferIndianEnglish: true, rate: lang === 'te' ? 0.7 : (this.rate || 0.72) });
    this.lastAnswerText = previousAnswer;
    this.lastText = previousText;
  },

  initSpeechRecognition() {
    if (typeof window === 'undefined') return;
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      console.warn("Speech recognition not supported in this browser.");
      return;
    }

    try {
      this.recognition = new SpeechRec();
      this.recognition.continuous = false;
      this.recognition.interimResults = true;

      this.recognition.onstart = () => {
        this.isListening = true;
        this._retriedMicStart = false;
        this.lastError = null;
        this.hidePermissionAlert();
        this.interimTranscript = "";
        this.finalTranscript = "";
        this.setState('listening');
        if (typeof App !== 'undefined' && App.showToast) {
          App.showToast(this.currentLanguage === 'te' ? "వింటున్నాను... మాట్లాడండి 🎙️" : "Listening... Speak your question now 🎙️", "🔴");
        }
      };

      this.recognition.onresult = (e) => {
        let interim = "";
        let final = "";
        for (let i = e.resultIndex; i < e.results.length; ++i) {
          const transcript = e.results[i][0].transcript;
          if (e.results[i].isFinal) {
            final += transcript;
          } else {
            interim += transcript;
          }
        }
        if (final) this.finalTranscript = final;
        this.interimTranscript = interim;

        const liveText = final || interim;
        this.updateTranscriptUI(liveText);

        const textarea = document.getElementById('chat-user-textarea');
        if (textarea && liveText) {
          textarea.value = liveText;
        }
      };

      this.recognition.onerror = (e) => {
        const errType = e.error || 'speech-error';
        console.warn("Speech recognition error:", errType);
        this.handleSpeechError(errType);
      };

      this.recognition.onend = () => {
        this.isListening = false;
        if (this.state === 'listening') {
          const finalTxt = (this.finalTranscript || this.interimTranscript || "").trim();
          const textarea = document.getElementById('chat-user-textarea');
          const currentTxt = (textarea?.value || "").trim();
          const sendText = finalTxt || currentTxt;

          if (this.autoSendOnSpeechEnd && sendText.length > 0) {
            this.commitAndSend(sendText);
          } else {
            this.setState('idle');
          }
        }
      };
    } catch (recErr) {
      console.warn("Failed to initialize speech recognition:", recErr);
    }
  },

  initSpeechSynthesis() {
    if (typeof window === 'undefined' || !this.synth) return;
    const populateVoices = () => {
      try {
        this.availableVoices = this.synth.getVoices() || [];
        this.updateUI();
        this.syncControlsUI();
      } catch (e) {
        this.availableVoices = [];
      }
    };
    populateVoices();
    if (this.synth.onvoiceschanged !== undefined) {
      this.synth.onvoiceschanged = populateVoices;
    }
  },

  startRobotVideoAnimation() {
    const video = document.getElementById('hero-robot-video');
    if (!video) return;

    if (!this.robotVideoPlaybackState) {
      this.robotVideoPlaybackState = {
        wasPlaying: !video.paused,
        wasMuted: video.muted,
        wasLooping: video.loop
      };
      video.muted = true;
      video.loop = true;
      if (!this.robotVideoPlaybackState.wasPlaying) video.currentTime = 0;
    }

    const playRequest = video.play();
    if (playRequest && typeof playRequest.catch === 'function') {
      playRequest.catch(error => {
        if (error.name !== 'AbortError') {
          console.warn('Robot animation video could not start:', error);
        }
      });
    }
  },

  pauseRobotVideoAnimation() {
    const video = document.getElementById('hero-robot-video');
    if (video && this.robotVideoPlaybackState) video.pause();
  },

  stopRobotVideoAnimation() {
    const video = document.getElementById('hero-robot-video');
    const previousState = this.robotVideoPlaybackState;
    this.robotVideoPlaybackState = null;
    if (!video || !previousState) return;

    video.loop = previousState.wasLooping;
    video.muted = previousState.wasMuted;
    if (!previousState.wasPlaying) video.pause();
  },

  startListening() {
    this.stopSpeaking();
    this.hidePermissionAlert();

    if (!this.isRecognitionSupported) {
      this.showUnsupportedFallback();
      return false;
    }

    if (!this.recognition) {
      this.initSpeechRecognition();
    }

    if (!this.recognition) {
      this.showUnsupportedFallback();
      return false;
    }

    const langCode = this.currentLanguage === 'te' ? 'te-IN' : 'en-IN';
    this.recognition.lang = langCode;
    this._retriedMicStart = false;

    try {
      this.recognition.start();
      return true;
    } catch (startErr) {
      if (startErr.name === 'InvalidStateError' || (startErr.message && startErr.message.includes('already started'))) {
        try {
          this.recognition.stop();
          setTimeout(() => {
            try { this.recognition.start(); } catch (e) { console.warn(e); }
          }, 150);
          return true;
        } catch (e) {
          console.warn(e);
        }
      }
      this.handleSpeechError('start-failed');
      return false;
    }
  },

  stopListening() {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (e) {
        console.warn(e);
      }
    }
    this.isListening = false;
    this.setState('idle');
  },

  toggleListening() {
    if (this.isListening) {
      this.stopListening();
    } else {
      this.startListening();
    }
  },

  cancelListening() {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.abort();
      } catch (e) {
        console.warn(e);
      }
    }
    this.isListening = false;
    this.interimTranscript = "";
    this.finalTranscript = "";
    this.updateTranscriptUI("");
    this.setState('idle');
    if (typeof App !== 'undefined' && App.showToast) {
      App.showToast("Voice input cancelled.", "ℹ️");
    }
  },

  commitAndSend(customText) {
    this.stopListening();
    const textarea = document.getElementById('chat-user-textarea');
    const textToSend = customText || (textarea?.value || "").trim();

    if (!textToSend) {
      this.setState('idle');
      return;
    }

    if (textarea) textarea.value = textToSend;
    this.setState('processing');
    this.closeStudioModal();
    if (typeof ChatEngine !== 'undefined' && ChatEngine.sendMessage) {
      ChatEngine.sendMessage(textToSend);
    }
  },

  activeReadingSession: null,
  stepReadingSession: null,
  _activeWordHosts: [],
  _wordFallbackDelayTimer: null,
  _wordFallbackInterval: null,
  _wordSyncState: null,

  _currentUtterance: null,
  debugSpeech: false,
  lastSpeechDebugLog: null,

  getReadableNodeText(el) {
    if (!el) return '';
    if (el.nodeType === 3) return el.textContent || '';
    const skipNestedList = el.tagName === 'LI' && Array.from(el.children || []).some(
      ch => ch.tagName === 'UL' || ch.tagName === 'OL'
    );
    const parts = [];
    const collect = (node) => {
      if (!node) return;
      if (node.nodeType === 3) {
        const t = node.textContent || '';
        if (t.trim()) parts.push(t.trim());
        return;
      }
      if (node.nodeType !== 1) return;
      if (node !== el && skipNestedList && (node.tagName === 'UL' || node.tagName === 'OL')) return;
      if (node.tagName === 'BUTTON' || node.tagName === 'SVG' || node.tagName === 'SCRIPT' || node.tagName === 'STYLE') return;
      Array.from(node.childNodes || []).forEach(collect);
    };
    collect(el);
    return parts.join(' ').replace(/\s+/g, ' ').trim();
  },

  stripLeadingNumbering(rawText) {
    return String(rawText || '')
      .replace(/^\s*(?:Q|ప్రశ్న)?\s*\d+\s*[\.)\]:\-–]\s*/i, '')
      .trim();
  },

  isCountingOrJunkText(rawText) {
    const s = String(rawText || '').trim();
    if (!s) return true;
    // Skip ONLY decorative symbols/punctuation with no numbers or letters; preserve all numbers, math & counting content
    if (/^[\s.,:;()\-–—/%•●▪▸|+*=<>~`'"!?]+$/.test(s) && !/[\dA-Za-z\u0C00-\u0C7F]/.test(s)) {
      return true;
    }
    return false;
  },

  isStandaloneNumberPrefix(rawText) {
    return /^\s*(?:Q|ప్రశ్న|Step)?\s*\d+\s*[\.)\]:\-–]?\s*$/i.test(String(rawText || '').trim());
  },

  splitCombinedSentences(rawText) {
    const clean = String(rawText || '').replace(/\s+/g, ' ').trim();
    if (!clean) return [];

    // Scan sentence boundaries without ever splitting after list indices ("1. ", "2. ", "10. ", "Q1. ")
    // or inside decimal numbers ("3.14") or common abbreviations ("Dr.", "Mr.", "e.g.").
    const abbrevRe = /^(?:mr|mrs|ms|dr|prof|sr|jr|st|vs|etc|e\.g|i\.e|no|fig|ch|sec|rs)$/i;
    const segments = [];
    let start = 0;

    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      if (ch !== '.' && ch !== '!' && ch !== '?' && ch !== '।') continue;

      // Require whitespace after terminator (except decimals 3.14 which have digit right after '.')
      const nextChar = clean[i + 1];
      if (!nextChar || !/\s/.test(nextChar)) continue;

      if (ch === '.') {
        const beforeChunk = clean.slice(start, i).trim();
        const lastTokMatch = beforeChunk.match(/([^\s]+)$/);
        const lastTok = lastTokMatch ? lastTokMatch[1] : '';

        // Never split right after a leading list number like "1.", "2.", "10.", "Q1.", or single-letter initial "A."
        if (/^(?:Q|ప్రశ్న)?\d+$/i.test(lastTok) || /^[A-Za-z]$/.test(lastTok) || abbrevRe.test(lastTok)) {
          continue;
        }
      }

      const seg = clean.slice(start, i + 1).trim();
      if (seg) segments.push(seg);
      // Advance start past whitespace
      let j = i + 1;
      while (j < clean.length && /\s/.test(clean[j])) j++;
      start = j;
      i = j - 1;
    }

    if (start < clean.length) {
      const tail = clean.slice(start).trim();
      if (tail) segments.push(tail);
    }

    // Safety pass: if any standalone number token survived, combine it with its following sentence
    const merged = [];
    for (let k = 0; k < segments.length; k++) {
      const cur = segments[k];
      if (this.isStandaloneNumberPrefix(cur) && k + 1 < segments.length) {
        merged.push(`${cur} ${segments[k + 1]}`.trim());
        k++;
      } else if (!this.isCountingOrJunkText(cur)) {
        merged.push(cur);
      }
    }

    return merged.length ? merged : (this.isCountingOrJunkText(clean) ? [] : [clean]);
  },

  splitDisplaySentences(rawText) {
    return this.splitCombinedSentences(rawText);
  },

  clearWordHighlights(hideBanner = true) {
    if (this._wordFallbackDelayTimer) {
      clearTimeout(this._wordFallbackDelayTimer);
      this._wordFallbackDelayTimer = null;
    }
    if (this._wordFallbackInterval) {
      clearInterval(this._wordFallbackInterval);
      this._wordFallbackInterval = null;
    }
    this._wordSyncState = null;

    if (Array.isArray(this._activeWordHosts)) {
      this._activeWordHosts.forEach(hostEl => {
        if (!hostEl) return;
        const orig = hostEl.dataset ? hostEl.dataset.robotOrigText : undefined;
        if (orig !== undefined) {
          hostEl.textContent = orig;
          delete hostEl.dataset.robotOrigText;
        }
      });
      this._activeWordHosts = [];
    }

    if (typeof document !== 'undefined') {
      document.querySelectorAll('.robot-word-active').forEach(el => {
        el.classList.remove('robot-word-active');
      });
      if (hideBanner) {
        const banner = document.getElementById('robot-speaking-banner');
        if (banner) banner.hidden = true;
      }
    }
  },

  tokenizeWordsWithOffsets(text) {
    const tokens = [];
    const re = /\S+/g;
    let m;
    const str = String(text || '');
    while ((m = re.exec(str)) !== null) {
      tokens.push({ word: m[0], start: m.index, end: m.index + m[0].length });
    }
    return tokens;
  },

  populateWordSpans(el, rawText) {
    if (!el || el.nodeType !== 1 || typeof document === 'undefined' || typeof document.createElement !== 'function') {
      return [];
    }
    const cleanStr = String(rawText || '').trim();
    if (!cleanStr) return [];

    // Do not overwrite containers that hold nested HTML child tags (keep those highlighted at element level)
    const alreadyWrapped = Boolean(el.dataset && el.dataset.robotOrigText !== undefined);
    const hasChildTags = Boolean(el.children && el.children.length > 0);
    if (!alreadyWrapped && hasChildTags) {
      return [];
    }

    if (el.dataset) el.dataset.robotOrigText = cleanStr;
    const tokens = this.tokenizeWordsWithOffsets(cleanStr);
    if (!tokens.length) return [];

    el.textContent = '';
    const spans = [];
    tokens.forEach((tok, idx) => {
      const sp = document.createElement('span');
      sp.className = 'robot-word-span';
      sp.textContent = tok.word;
      el.appendChild(sp);
      if (idx < tokens.length - 1) {
        el.appendChild(document.createTextNode(' '));
      }
      spans.push({ el: sp, start: tok.start, end: tok.end });
    });

    if (!this._activeWordHosts.includes(el)) {
      this._activeWordHosts.push(el);
    }
    return spans;
  },

  syncWordHighlightIndex(spokenWordIdx, spokenWordTotal) {
    const state = this._wordSyncState;
    if (!state || !state.mirrors || !state.mirrors.length) return;
    const safeTotal = Math.max(1, spokenWordTotal || 1);
    const ratio = Math.max(0, Math.min(1, spokenWordIdx / safeTotal));
    state.currentWordIdx = spokenWordIdx;

    state.mirrors.forEach(mirror => {
      const spans = mirror.spans;
      if (!spans || !spans.length) return;
      const targetIdx = spans.length === safeTotal
        ? Math.min(spans.length - 1, Math.max(0, spokenWordIdx))
        : Math.min(spans.length - 1, Math.max(0, Math.floor(ratio * spans.length)));
      if (mirror.activeIdx >= 0 && mirror.activeIdx < spans.length && mirror.activeIdx !== targetIdx) {
        spans[mirror.activeIdx].el?.classList?.remove('robot-word-active');
      }
      spans[targetIdx].el?.classList?.add('robot-word-active');
      mirror.activeIdx = targetIdx;
    });
  },

  updateSpeakingBannerState(paused = false) {
    if (typeof document === 'undefined') return;
    const badge = document.getElementById('robot-speaking-badge');
    const pauseBtn = document.getElementById('btn-banner-pause');
    const isTe = this.currentLanguage === 'te';
    if (badge) {
      badge.textContent = paused
        ? (isTe ? '⏸ విరామం' : '⏸ Paused')
        : (isTe ? '🔊 AI చదువుతోంది' : '🔊 AI Speaking');
    }
    if (pauseBtn) {
      pauseBtn.textContent = paused
        ? (isTe ? '▶ కొనసాగించు' : '▶ Resume')
        : (isTe ? '⏸ విరామం' : '⏸ Pause');
    }
  },

  attachLiveSpeechHighlighting(utterance, primaryEl, displayText, spokenText, utteranceRate = 0.8) {
    this.clearWordHighlights(false);
    const rawDisplay = String(displayText || spokenText || '').trim();
    const rawSpoken = String(spokenText || rawDisplay).trim();
    if (!rawSpoken) return;

    const spokenTokens = this.tokenizeWordsWithOffsets(rawSpoken);
    if (!spokenTokens.length) return;

    const mirrors = [];
    const registerMirror = (el, text) => {
      if (!el) return;
      const spans = this.populateWordSpans(el, text);
      if (spans.length) mirrors.push({ el, spans, activeIdx: -1 });
    };

    if (primaryEl) {
      registerMirror(primaryEl, rawDisplay);
    }

    if (typeof document !== 'undefined') {
      const banner = document.getElementById('robot-speaking-banner');
      const bannerText = document.getElementById('robot-speaking-text');
      if (banner && bannerText) {
        banner.hidden = false;
        this.updateSpeakingBannerState(false);
        registerMirror(bannerText, rawDisplay);
      }

      const sylPreview = document.getElementById('syl-reader-active-text');
      if (sylPreview && this.isElementVisible(sylPreview)) {
        const curSyl = (sylPreview.dataset && sylPreview.dataset.robotOrigText) || sylPreview.textContent || '';
        if (curSyl.trim() === rawDisplay || rawDisplay.includes(curSyl.trim())) {
          registerMirror(sylPreview, curSyl || rawDisplay);
        }
      }

      const stepTextEl = document.getElementById('chat-step-text');
      if (stepTextEl && this.stepReadingSession && this.isElementVisible(stepTextEl)) {
        registerMirror(stepTextEl, rawDisplay);
      }

      const chatView = document.getElementById('view-chat');
      const liveTranscript = document.getElementById('chat-voice-transcript-text');
      if (liveTranscript && chatView && this.isElementVisible(chatView)) {
        registerMirror(liveTranscript, rawDisplay);
      }

      const studioModal = document.getElementById('voice-studio-modal');
      const studioText = document.getElementById('voice-studio-transcript-content');
      if (studioText && studioModal?.classList?.contains('active')) {
        registerMirror(studioText, rawDisplay);
      }
    }

    const syncState = {
      spokenWordTotal: spokenTokens.length,
      currentWordIdx: 0,
      mirrors,
      gotNativeBoundary: false,
      paused: false
    };
    this._wordSyncState = syncState;
    this.syncWordHighlightIndex(0, spokenTokens.length);

    if (utterance) {
      utterance.onboundary = (e) => {
        if (this._wordSyncState !== syncState) return;
        if (!e || typeof e.charIndex !== 'number') return;
        if (e.name && e.name !== 'word') return;
        syncState.gotNativeBoundary = true;
        if (this._wordFallbackInterval) {
          clearInterval(this._wordFallbackInterval);
          this._wordFallbackInterval = null;
        }
        const cIdx = e.charIndex;
        let matched = 0;
        for (let i = 0; i < spokenTokens.length; i++) {
          if (cIdx >= spokenTokens[i].start) matched = i;
          else break;
        }
        this.syncWordHighlightIndex(matched, spokenTokens.length);
      };
    }

    // Fallback stepper for voices/browsers that don't emit SpeechSynthesis onboundary word events
    if (spokenTokens.length > 1) {
      const msPerWord = Math.max(170, Math.round(330 / Math.max(0.65, utteranceRate || 0.8)));
      this._wordFallbackDelayTimer = setTimeout(() => {
        this._wordFallbackDelayTimer = null;
        if (this._wordSyncState !== syncState || syncState.gotNativeBoundary) return;
        this._wordFallbackInterval = setInterval(() => {
          if (this._wordSyncState !== syncState || syncState.gotNativeBoundary) {
            clearInterval(this._wordFallbackInterval);
            this._wordFallbackInterval = null;
            return;
          }
          if (syncState.paused || this.isPaused) return;
          if (syncState.currentWordIdx + 1 < spokenTokens.length) {
            this.syncWordHighlightIndex(syncState.currentWordIdx + 1, spokenTokens.length);
          } else {
            clearInterval(this._wordFallbackInterval);
            this._wordFallbackInterval = null;
          }
        }, msPerWord);
        if (this._wordFallbackInterval && typeof this._wordFallbackInterval.unref === 'function') {
          this._wordFallbackInterval.unref();
        }
      }, 380);
      if (this._wordFallbackDelayTimer && typeof this._wordFallbackDelayTimer.unref === 'function') {
        this._wordFallbackDelayTimer.unref();
      }
    }
  },

  clearSentenceHighlights() {
    this.clearWordHighlights(true);
    if (typeof document === 'undefined') return;
    document.querySelectorAll('.robot-sentence-active').forEach(el => {
      el.classList.remove('robot-sentence-active');
    });
    document.querySelectorAll('.robot-paragraph-active').forEach(el => {
      el.classList.remove('robot-paragraph-active');
    });
  },

  highlightSentenceElement(el) {
    this.clearSentenceHighlights();
    if (!el || !el.classList) return;
    el.classList.add('robot-sentence-active');
    if (typeof el.closest === 'function') {
      const para = el.closest('p, li, h1, h3, h4, h5, .syl-concept-box, .syl-def-card, .syl-formula-card, .syl-worked-card, .syl-example-card, .syl-summary-card, .chat-message-bubble');
      if (para && para.classList) {
        para.classList.add('robot-paragraph-active');
      }
    }
  },

  wrapElementSentencesForHighlight(el, sectionLabel = '', ordinalPrefix = '') {
    if (!el) return [];

    // If an <li> contains nested <ul>/<ol>, extract only its own text (not the nested list's text)
    const hasNestedList = el.tagName === 'LI' && Array.from(el.children || []).some(
      ch => ch.tagName === 'UL' || ch.tagName === 'OL'
    );

    const raw = this.getReadableNodeText(el);

    if (!raw) return [];
    if (this.isStandaloneNumberPrefix(raw)) {
      return [{ el, text: raw, isNumberPrefixOnly: true, sectionLabel }];
    }
    if (this.isCountingOrJunkText(raw)) return [];

    const withOrdinal = (sentenceText, isFirst) => {
      if (!isFirst || !ordinalPrefix) return sentenceText;
      if (/^\s*(?:Q|ప్రశ్న)?\s*\d+\s*[\.)\]:\-–]/i.test(sentenceText)) return sentenceText;
      return `${ordinalPrefix} ${sentenceText}`.trim();
    };

    // Headings or blocks with rich child markup remain single highlightable units
    const tag = (el.tagName || '').toUpperCase();
    const isHeading = /^H[1-6]$/.test(tag) || el.classList.contains('chat-pedagogy-title');
    if (isHeading) {
      el.classList.add('robot-sentence-span');
      return [{ el, text: withOrdinal(raw, true), sectionLabel: sectionLabel || raw }];
    }

    const existingSpans = !hasNestedList && el.querySelectorAll('.robot-sentence-span');
    if (existingSpans && existingSpans.length && el.dataset && el.dataset.robotWrappedText === raw) {
      return Array.from(existingSpans)
        .map((sp, idx) => ({
          el: sp,
          text: withOrdinal((sp.textContent || '').replace(/\s+/g, ' ').trim(), idx === 0),
          sectionLabel
        }))
        .filter(item => item.text && !this.isCountingOrJunkText(item.text));
    }

    const hasNonSpanElements = hasNestedList || Array.from(el.children || []).some(
      ch => !ch.classList.contains('robot-sentence-span')
    );
    if (hasNonSpanElements) {
      el.classList.add('robot-sentence-span');
      const sents = this.splitDisplaySentences(raw);
      if (sents.length > 1) {
        return sents.map((sent, idx) => ({ el, text: withOrdinal(sent, idx === 0), sectionLabel }));
      }
      return [{ el, text: withOrdinal(raw, true), sectionLabel }];
    }

    const sentences = this.splitDisplaySentences(raw);
    if (!sentences.length) return [];

    if (typeof document !== 'undefined' && typeof document.createElement === 'function') {
      el.innerHTML = '';
      const created = [];
      sentences.forEach((sent, idx) => {
        const span = document.createElement('span');
        span.className = 'robot-sentence-span';
        span.textContent = sent;
        el.appendChild(span);
        if (idx < sentences.length - 1) {
          el.appendChild(document.createTextNode(' '));
        }
        created.push({ el: span, text: withOrdinal(sent, idx === 0), sectionLabel });
      });
      if (el.dataset) el.dataset.robotWrappedText = raw;
      return created;
    }

    return sentences.map((sent, idx) => ({ el, text: withOrdinal(sent, idx === 0), sectionLabel }));
  },

  isElementVisible(el) {
    if (!el) return false;
    let cur = el;
    while (cur && cur.nodeType === 1) {
      if (cur.hidden) return false;
      if (cur.classList) {
        if (cur.classList.contains('hidden')) return false;
        if (cur.classList.contains('view-section') && !cur.classList.contains('active')) return false;
      }
      if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
        try {
          const st = window.getComputedStyle(cur);
          if (st && (st.display === 'none' || st.visibility === 'hidden')) return false;
        } catch (e) { /* ignore mock nodes */ }
      }
      cur = cur.parentElement;
    }
    return true;
  },

  extractDomLessonItems(targetSelectorOrEl = null, options = {}) {
    if (typeof document === 'undefined') return [];

    let root = null;
    let mode = options.mode || 'auto';

    if (targetSelectorOrEl) {
      root = typeof targetSelectorOrEl === 'string'
        ? document.querySelector(targetSelectorOrEl)
        : targetSelectorOrEl;
      if (!root) return [];
    } else {
      const sylView = document.getElementById('view-syllabus');
      const chatView = document.getElementById('view-chat');
      if (sylView && this.isElementVisible(sylView)) {
        root = sylView;
        mode = 'syllabus';
      } else if (chatView && this.isElementVisible(chatView)) {
        const teacherBodies = document.querySelectorAll('#chat-messages-feed .chat-bubble-row.teacher .chat-message-bubble > div:first-child');
        root = teacherBodies.length ? teacherBodies[teacherBodies.length - 1] : null;
        mode = 'chat';
      } else {
        const dynAnswers = document.querySelectorAll('#chatBox .bubble-teacher .hero-dyn-answer');
        root = dynAnswers.length ? dynAnswers[dynAnswers.length - 1] : document.getElementById('hero-preview-a');
        mode = 'hero';
      }
      if (!root) return [];
    }

    const items = [];
    const seenEls = new Set();
    let pendingNumberPrefix = '';
    let pendingNumberRaw = '';
    let pendingNumberEl = null;
    let pendingNumberSection = '';

    const flushPendingNumber = () => {
      if (!pendingNumberRaw) return;
      items.push({
        el: pendingNumberEl || root,
        text: pendingNumberRaw,
        sectionLabel: pendingNumberSection
      });
      pendingNumberPrefix = '';
      pendingNumberRaw = '';
      pendingNumberEl = null;
      pendingNumberSection = '';
    };

    const appendPendingNumber = (text, el, sectionLabel = '') => {
      const content = String(text || '').trim();
      if (!content) return;
      const prefix = pendingNumberPrefix;
      const numberEl = pendingNumberEl;
      const numberSection = pendingNumberSection;
      pendingNumberPrefix = '';
      pendingNumberRaw = '';
      pendingNumberEl = null;
      pendingNumberSection = '';
      items.push({ el: el || numberEl || root, text: `${prefix} ${content}`.trim(), sectionLabel: sectionLabel || numberSection });
    };

    const restoreMissingTeluguText = (contentRoot) => {
      if (this.currentLanguage !== 'te' || !contentRoot) return;
      const teluguCount = value => (String(value || '').match(/[\u0C00-\u0C7F]/g) || []).length;
      const sourceCount = teluguCount(contentRoot.innerText || contentRoot.textContent);
      const extractedCount = teluguCount(items.map(item => item.text).join(' '));
      if (sourceCount < 8 || extractedCount >= sourceCount * 0.65) return;

      const fallback = [];
      const blocks = contentRoot.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li,td,th');
      blocks.forEach(el => {
        if (!this.isElementVisible(el)) return;
        const raw = this.getReadableNodeText(el);
        if (!raw || this.isCountingOrJunkText(raw)) return;
        this.splitDisplaySentences(raw).forEach(sentence => {
          if (!this.isCountingOrJunkText(sentence)) fallback.push({ el, text: sentence, sectionLabel: '' });
        });
      });

      if (teluguCount(fallback.map(item => item.text).join(' ')) > extractedCount) {
        items.splice(0, items.length, ...fallback);
      }
    };

    const getOrderedListPrefix = (el) => {
      if (!el || el.tagName !== 'LI' || !el.parentElement || el.parentElement.tagName !== 'OL') {
        return '';
      }
      const siblings = Array.from(el.parentElement.children || []).filter(ch => ch.tagName === 'LI');
      const idx = siblings.indexOf(el);
      if (idx === -1) return '';
      const startAttr = parseInt(el.parentElement.getAttribute?.('start') || '1', 10);
      const baseNum = isNaN(startAttr) ? 1 : startAttr;
      return `${baseNum + idx}.`;
    };

    const pushFromBlock = (el, sectionLabel) => {
      if (!el || seenEls.has(el)) return;
      if (!this.isElementVisible(el)) return;
      seenEls.add(el);
      const ordinalPrefix = getOrderedListPrefix(el);
      const wrapped = this.wrapElementSentencesForHighlight(el, sectionLabel, ordinalPrefix);
      wrapped.forEach(item => {
        if (item.isNumberPrefixOnly) {
          flushPendingNumber();
          pendingNumberRaw = item.text;
          pendingNumberPrefix = /[\.)]$/.test(item.text) ? item.text : `${item.text}.`;
          pendingNumberEl = item.el;
          pendingNumberSection = item.sectionLabel || '';
          return;
        }
        if (pendingNumberPrefix) {
          if (/^\s*(?:Q|ప్రశ్న|Step)?\s*\d+\s*[\.)\]:\-–]/i.test(item.text)) {
            flushPendingNumber();
          } else {
            appendPendingNumber(item.text, item.el, item.sectionLabel);
            return;
          }
        }
        items.push(item);
      });
    };

    if (mode === 'syllabus' || (root.id === 'view-syllabus' || root.classList?.contains('syl-chapter-main') || root.classList?.contains('syl-topic-section'))) {
      // Topic-only extraction when a specific topic container or topicIndex is requested
      const specificTopicEl = typeof options.topicIndex === 'number'
        ? (root.querySelector(`#syl-topic-block-${options.topicIndex}`) || (root.id === `syl-topic-block-${options.topicIndex}` ? root : null))
        : (root.classList?.contains('syl-topic-section') ? root : null);

      const extractTopicSection = (tpSec, fallbackLabel) => {
        const tpHeading = tpSec.querySelector('.syl-topic-head h4');
        const tpLabel = tpHeading ? (tpHeading.textContent || '').trim() : fallbackLabel;
        if (tpHeading) pushFromBlock(tpHeading, tpLabel);

        tpSec.querySelectorAll('.syl-concept-box').forEach(coBox => {
          const coHeading = coBox.querySelector('.syl-concept-head h5');
          const coLabel = coHeading ? (coHeading.textContent || '').trim() : tpLabel;
          if (coHeading) pushFromBlock(coHeading, coLabel);
          const expP = coBox.querySelector('.syl-concept-exp');
          if (expP) pushFromBlock(expP, coLabel);
          coBox.querySelectorAll('.syl-note-callout').forEach(noteEl => pushFromBlock(noteEl, coLabel));
          const simpleEx = coBox.querySelector('.syl-ex-simple p');
          if (simpleEx) pushFromBlock(simpleEx, `${coLabel} Example`);
          const realEx = coBox.querySelector('.syl-ex-real p');
          if (realEx) pushFromBlock(realEx, `${coLabel} Real-Life Application`);
        });
      };

      if (specificTopicEl) {
        extractTopicSection(specificTopicEl, 'Selected Topic');
        flushPendingNumber();
        restoreMissingTeluguText(specificTopicEl);
        console.log('Extracted Items:', items);
        return items;
      }

      const chapterMain = root.classList?.contains('syl-chapter-main')
        ? root
        : root.querySelector('.syl-chapter-main');
      if (!chapterMain) return [];

      const chapterHeroHeading = root.querySelector?.('.syl-chapter-hero h1');
      if (chapterHeroHeading) {
        pushFromBlock(chapterHeroHeading, 'Chapter Title');
      }

      // Walk all educational sections in exact screen order without skipping any available content
      const sections = chapterMain.querySelectorAll(':scope > section');
      sections.forEach(sec => {
        if (!sec || sec.id === 'syl-sentence-reader-card') return;

        if (sec.classList.contains('syl-two-col')) {
          const ptsPanel = sec.querySelector('.syl-points-panel');
          if (ptsPanel) {
            const h3 = ptsPanel.querySelector('h3');
            if (h3) pushFromBlock(h3, 'Important Points');
            ptsPanel.querySelectorAll('li').forEach(li => pushFromBlock(li, 'Important Points'));
          }
          const pracPanel = sec.querySelector('.syl-practice-panel');
          if (pracPanel) {
            const h3p = pracPanel.querySelector('h3');
            if (h3p) pushFromBlock(h3p, 'Practice Questions');
            pracPanel.querySelectorAll('li').forEach(li => pushFromBlock(li, 'Practice Questions'));
          }
          return;
        }

        if (sec.querySelector('.syl-sa-list')) return;

        const secTitleEl = sec.querySelector(':scope > h3, :scope > .syl-card-title-row h3');
        const secLabel = secTitleEl ? (secTitleEl.textContent || '').trim() : '';

        if (sec.classList.contains('syl-summary-card') || sec.classList.contains('syl-revision-card')) {
          if (secTitleEl) pushFromBlock(secTitleEl, secLabel);
          sec.querySelectorAll('p, li').forEach(node => pushFromBlock(node, secLabel));
          return;
        }

        if (sec.classList.contains('syl-definitions-section')) {
          if (secTitleEl) pushFromBlock(secTitleEl, secLabel);
          sec.querySelectorAll('.syl-def-card h4, .syl-def-card p').forEach(node => pushFromBlock(node, 'Important Definitions'));
          return;
        }

        if (sec.classList.contains('syl-formulas-section')) {
          if (secTitleEl) pushFromBlock(secTitleEl, secLabel);
          sec.querySelectorAll('.syl-formula-card h4, .syl-formula-expr, .syl-formula-meaning').forEach(node => pushFromBlock(node, 'Formulas & Key Rules'));
          return;
        }

        if (sec.classList.contains('syl-worked-section')) {
          if (secTitleEl) pushFromBlock(secTitleEl, secLabel);
          sec.querySelectorAll('.syl-worked-card h4, .syl-worked-problem, .syl-worked-steps li, .syl-worked-answer').forEach(node => pushFromBlock(node, 'Step-by-Step Worked Examples'));
          return;
        }

        if (sec.id === 'syl-sec-detailed' || sec.classList.contains('syl-detailed-section')) {
          if (secTitleEl) pushFromBlock(secTitleEl, secLabel);
          sec.querySelectorAll('.syl-detailed-p, .syl-domain-box h4, .syl-domain-box p, .syl-domain-box li, .syl-padartha-row').forEach(node => pushFromBlock(node, secLabel || 'Detailed Lesson Explanation'));
          return;
        }

        if (sec.id === 'syl-sec-vocabulary' || sec.classList.contains('syl-vocabulary-section')) {
          if (secTitleEl) pushFromBlock(secTitleEl, secLabel);
          sec.querySelectorAll('.syl-vocab-card .syl-vocab-word, .syl-vocab-card .syl-vocab-meaning, .syl-vocab-card .syl-vocab-simple, .syl-vocab-card .syl-vocab-example').forEach(node => pushFromBlock(node, secLabel || 'Vocabulary & Meanings'));
          return;
        }

        if (sec.id === 'syl-sec-diagram') {
          if (secTitleEl) pushFromBlock(secTitleEl, secLabel);
          sec.querySelectorAll('.syl-diagram-caption, .syl-diagram-desc, .syl-diagram-part-item').forEach(node => pushFromBlock(node, secLabel || 'Diagrams & Key Parts'));
          return;
        }

        if (sec.id === 'syl-sec-applications') {
          if (secTitleEl) pushFromBlock(secTitleEl, secLabel);
          sec.querySelectorAll('.syl-apps-list li').forEach(li => pushFromBlock(li, secLabel || 'Real-Life Applications'));
          return;
        }

        if (sec.querySelector('.syl-intro-text')) {
          if (secTitleEl) pushFromBlock(secTitleEl, secLabel);
          const introP = sec.querySelector('.syl-intro-text');
          if (introP) pushFromBlock(introP, 'Introduction');
          const objH4 = sec.querySelector('.syl-objectives-box h4');
          if (objH4) pushFromBlock(objH4, 'Learning Objectives');
          sec.querySelectorAll('.syl-objectives-box li').forEach(li => pushFromBlock(li, 'Learning Objectives'));
          return;
        }

        const topicSections = sec.querySelectorAll('.syl-topic-section');
        if (topicSections.length) {
          if (secTitleEl) pushFromBlock(secTitleEl, secLabel);
          topicSections.forEach(tpSec => extractTopicSection(tpSec, secLabel));
        }
      });

      restoreMissingTeluguText(chapterMain);
      console.log('Extracted Items:', items);
      return items;
    }

    // Chat bubble, Hero paragraph, or ANY custom educational container (supports h1-h6, p, li, ol, ul, div, span)
    const blockTags = new Set(['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'P', 'LI', 'DIV', 'SECTION', 'ARTICLE', 'BLOCKQUOTE']);
    const shouldSkipNode = (node) => {
      if (!node || node.nodeType !== 1) return false;
      if (['BUTTON', 'INPUT', 'SELECT', 'TEXTAREA', 'SVG', 'SCRIPT', 'STYLE'].includes(node.tagName)) return true;
      if (node.closest && node.closest('.chat-bubble-actions, .hero-voice-row, .ai-setup-notice-card, .ai-error-notice-card, .sr-only')) return true;
      return false;
    };

    const walkContentTree = (node) => {
      if (!node || !this.isElementVisible(node) || shouldSkipNode(node)) return;

      if (node.tagName === 'LI') {
        pushFromBlock(node, '');
        Array.from(node.children || []).forEach(ch => {
          if (ch.tagName === 'UL' || ch.tagName === 'OL') walkContentTree(ch);
        });
        return;
      }

      const childElements = Array.from(node.children || []).filter(ch => !shouldSkipNode(ch));
      const hasNestedBlock = childElements.some(ch => blockTags.has(ch.tagName) && ch.tagName !== 'SPAN');

      if (!hasNestedBlock && node !== root) {
        pushFromBlock(node, '');
        return;
      }

      if (childElements.length === 0) {
        pushFromBlock(node, '');
        return;
      }

      // If container has direct text nodes mixed with child blocks, read direct text in order too
      Array.from(node.childNodes || []).forEach(child => {
        if (child.nodeType === 3) {
          const txt = (child.textContent || '').replace(/\s+/g, ' ').trim();
          if (!txt) return;
          if (this.isStandaloneNumberPrefix(txt)) {
            flushPendingNumber();
            pendingNumberRaw = txt;
            pendingNumberPrefix = /[\.)]$/.test(txt) ? txt : `${txt}.`;
            pendingNumberEl = node;
            pendingNumberSection = '';
          } else if (!this.isCountingOrJunkText(txt)) {
            this.splitDisplaySentences(txt).forEach(s => {
              if (pendingNumberPrefix && /^\s*(?:Q|ప్రశ్న|Step)?\s*\d+\s*[\.)\]:\-–]/i.test(s)) {
                flushPendingNumber();
              }
              if (pendingNumberPrefix) appendPendingNumber(s, node);
              else items.push({ el: node, text: s, sectionLabel: '' });
            });
          }
        } else if (child.nodeType === 1) {
          walkContentTree(child);
        }
      });
    };

    walkContentTree(root);
    flushPendingNumber();
    console.log('Extracted Items:', items);
    return items;
  },

  notifyNoContentAvailable(options = {}) {
    const message = 'No content available to read.';
    this.clearSentenceHighlights();
    this.activeReadingSession = null;
    if (typeof options.onEmpty === 'function') {
      options.onEmpty(message);
    }
    if (typeof document !== 'undefined') {
      const heroStatus = document.getElementById('hero-preview-status');
      if (heroStatus) heroStatus.textContent = message;
      const transcriptEl = document.getElementById('chat-voice-transcript-text');
      if (transcriptEl) transcriptEl.textContent = message;
    }
    if (typeof App !== 'undefined' && App.showToast) {
      App.showToast(message, 'ℹ️');
    }
    return false;
  },

  readDomAloud(targetSelectorOrEl = null, options = {}) {
    const startIdx = Math.max(0, options.startIndex || 0);
    const items = Array.isArray(options.items)
      ? options.items
      : this.extractDomLessonItems(targetSelectorOrEl, options);

    if (!items || !items.length) {
      this.stopSpeaking();
      return this.notifyNoContentAvailable(options);
    }

    const storedLang = typeof StorageManager !== 'undefined' ? StorageManager.getLang() : this.currentLanguage;
    const targetLang = options.lang || (storedLang === 'te' ? 'te' : (this.currentLanguage === 'te' ? 'te' : 'en'));

    // Build exact spoken items (preserve both standalone numbers and numbered content, auto-routing Hindi & Telugu script)
    const playableItems = [];
    items.forEach(item => {
      const itemLang = this.containsHindiScript(item.text)
        ? 'hi'
        : (this.containsTeluguScript(item.text) ? 'te' : targetLang);
      const speechText = this.prepareSpeechText(item.text, itemLang);
      if (speechText && !this.isCountingOrJunkText(speechText)) {
        playableItems.push({
          el: item.el,
          text: item.text,
          speechText,
          lang: itemLang,
          sectionLabel: item.sectionLabel || ''
        });
      }
    });

    if (!playableItems.length) {
      this.stopSpeaking();
      return this.notifyNoContentAvailable(options);
    }

    this.stopSpeaking(Boolean(options.keepStepSession));

    const safeStart = Math.min(startIdx, playableItems.length - 1);
    const fullParagraphText = playableItems.map(i => i.text).join(' ');
    this.lastAnswerText = fullParagraphText;
    this.lastText = fullParagraphText;
    this.lastSpeechDebugLog = {
      extractedItems: playableItems.map(i => i.text),
      speechQueue: [],
      language: targetLang
    };
    if (this.debugSpeech) {
      console.log('[AI Robot Tutor][Extracted DOM Items]', this.lastSpeechDebugLog.extractedItems);
    }

    if (!this.synth) {
      if (typeof App !== 'undefined' && App.showToast) {
        App.showToast("Text-to-Speech voice is unavailable in this browser.", "⚠️");
      }
      return false;
    }

    if (typeof SpeechSynthesisUtterance === 'undefined') {
      return false;
    }

    const {
      chosenVoice,
      utteranceRate,
      utterancePitch,
      langTag,
      usingTeluguFallback
    } = this.getVoiceModulation(targetLang, options);

    if (usingTeluguFallback) this.notifyTeluguVoiceFallback();

    const runToken = ++this.speechRunToken;
    this.activeReadingSession = {
      items: playableItems,
      currentIdx: safeStart,
      targetSelectorOrEl,
      lang: targetLang,
      options
    };

    const speakSentenceAt = (sIdx) => {
      if (runToken !== this.speechRunToken) return;
      if (sIdx >= playableItems.length) {
        this.isSpeaking = false;
        this.isPaused = false;
        this.activeSpeakingMessageId = null;
        this.activeReadingSession = null;
        this.clearSentenceHighlights();
        this.setState('idle');
        if (typeof SyllabusEngine !== 'undefined' && SyllabusEngine.onVoicePlaybackStateChange) {
          SyllabusEngine.onVoicePlaybackStateChange();
        }
        if (typeof options.onComplete === 'function') options.onComplete();
        return;
      }

      const currentItem = playableItems[sIdx];
      if (this.activeReadingSession) {
        this.activeReadingSession.currentIdx = sIdx;
      }

      this.highlightSentenceElement(currentItem.el);
      if (options.autoScroll !== false && currentItem.el && typeof currentItem.el.scrollIntoView === 'function') {
        try {
          currentItem.el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } catch (e) { /* ignore */ }
      }
      if (typeof options.onSentenceChange === 'function') {
        options.onSentenceChange(sIdx, currentItem, playableItems.length);
      }

      const subChunks = this.splitSpeechChunks(currentItem.speechText, 110);
      if (!subChunks.length) {
        speakSentenceAt(sIdx + 1);
        return;
      }

      const speakSubChunk = (cIdx) => {
        if (runToken !== this.speechRunToken) return;
        if (cIdx >= subChunks.length) {
          if (options.singleSentenceOnly) {
            speakSentenceAt(playableItems.length);
            return;
          }
          if (sIdx + 1 < playableItems.length) {
            this.speechPauseTimer = setTimeout(() => {
              this.speechPauseTimer = null;
              speakSentenceAt(sIdx + 1);
            }, 160);
          } else {
            speakSentenceAt(playableItems.length);
          }
          return;
        }

        const textToSpeak = String(subChunks[cIdx] || '').trim();
        if (!textToSpeak || this.isCountingOrJunkText(textToSpeak)) {
          speakSubChunk(cIdx + 1);
          return;
        }
        if (this.lastSpeechDebugLog) {
          this.lastSpeechDebugLog.speechQueue.push(textToSpeak);
        }
        console.log('Speaking text:', textToSpeak);
        const chunkLang = this.containsHindiScript(textToSpeak)
          ? 'hi'
          : (this.containsTeluguScript(textToSpeak) ? 'te' : (currentItem.lang || targetLang));
        const chunkMod = chunkLang === targetLang
          ? { chosenVoice, utteranceRate, utterancePitch, langTag, usingTeluguFallback }
          : this.getVoiceModulation(chunkLang, options);
        if (chunkMod.usingTeluguFallback && chunkLang === 'te') this.notifyTeluguVoiceFallback();
        const utterance = new SpeechSynthesisUtterance(textToSpeak);
        this._currentUtterance = utterance;
        utterance.rate = chunkMod.utteranceRate;
        utterance.pitch = chunkMod.utterancePitch;
        utterance.volume = 1.0;
        utterance.lang = chunkMod.langTag;
        if (chunkMod.chosenVoice) utterance.voice = chunkMod.chosenVoice;

        this.attachLiveSpeechHighlighting(utterance, currentItem.el, currentItem.text, textToSpeak, chunkMod.utteranceRate);

        utterance.onstart = () => {
          if (runToken !== this.speechRunToken) return;
          this.isSpeaking = true;
          this.isPaused = false;
          this.setState('speaking');
          if (typeof SyllabusEngine !== 'undefined' && SyllabusEngine.onVoicePlaybackStateChange) {
            SyllabusEngine.onVoicePlaybackStateChange();
          }
        };

        utterance.onend = () => {
          if (this._currentUtterance === utterance) this._currentUtterance = null;
          if (runToken !== this.speechRunToken) return;
          speakSubChunk(cIdx + 1);
        };

        utterance.onerror = (e) => {
          if (this._currentUtterance === utterance) this._currentUtterance = null;
          if (runToken !== this.speechRunToken) return;
          console.warn("Speech synthesis utterance error:", e);
          this.isSpeaking = false;
          this.isPaused = false;
          this.activeSpeakingMessageId = null;
          this.activeReadingSession = null;
          this.clearSentenceHighlights();
          this.setState('idle');
          if (typeof SyllabusEngine !== 'undefined' && SyllabusEngine.onVoicePlaybackStateChange) {
            SyllabusEngine.onVoicePlaybackStateChange();
          }
          if (e.error !== 'canceled' && e.error !== 'interrupted' && typeof App !== 'undefined' && App.showToast) {
            App.showToast("Robot voice playback failed. Check your browser's speech settings.", "⚠️");
          }
        };

        try {
          this.synth.speak(utterance);
        } catch (synthErr) {
          console.warn("Speech synthesis speak error:", synthErr);
          this.clearSentenceHighlights();
          this.setState('idle');
        }
      };

      speakSubChunk(0);
    };

    speakSentenceAt(safeStart);
    return true;
  },

  prepareSpeechText(rawText, targetLang = 'en') {
    if (!rawText || typeof rawText !== 'string') return '';
    const isTeluguContent = targetLang === 'te' || this.containsTeluguScript(rawText);
    const isHindiContent = !isTeluguContent && (targetLang === 'hi' || this.containsHindiScript(rawText));
    const teOrdinalWords = {
      '1': 'మొదటి', '2': 'రెండవ', '3': 'మూడవ', '4': 'నాల్గవ', '5': 'అయిదవ',
      '6': 'ఆరవ', '7': 'ఏడవ', '8': 'ఎనిమిదవ', '9': 'తొమ్మిదవ', '10': 'పదవ'
    };

    let cleanedText = rawText
      // Strip markdown links & formatting
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/https?:\/\/\S+/g, ' ')
      .replace(/[#*`_~>|]/g, ' ')
      // Strip emojis and decorative pictographs so TTS never reads them literally
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0E\uFE0F]/gu, ' ')
      // Normalize common chemistry/math notations into clear spoken phrases
      .replace(/C₆H₁₂O₆/g, isTeluguContent ? 'గ్లూకోజ్' : (isHindiContent ? 'ग्लूकोज़' : 'glucose C 6 H 12 O 6'))
      .replace(/6CO₂/g, isTeluguContent ? '6 కార్బన్ డయాక్సైడ్' : (isHindiContent ? '6 कार्बन डाइऑक्साइड' : '6 C O 2'))
      .replace(/CO₂/g, isTeluguContent ? 'కార్బన్ డయాక్సైడ్' : (isHindiContent ? 'कार्बन डाइऑक्साइड' : 'C O 2'))
      .replace(/6H₂O/g, isTeluguContent ? '6 నీరు' : (isHindiContent ? '6 जल' : '6 H 2 O'))
      .replace(/H₂O/g, isTeluguContent ? 'నీరు' : (isHindiContent ? 'जल' : 'H 2 O'))
      .replace(/6O₂/g, isTeluguContent ? '6 ఆక్సిజన్' : (isHindiContent ? '6 ऑक्सीजन' : '6 O 2'))
      .replace(/O₂/g, isTeluguContent ? 'ఆక్సిజన్' : (isHindiContent ? 'ऑक्सीजन' : 'O 2'))
      .replace(/₁/g, ' 1')
      .replace(/₂/g, ' 2')
      .replace(/₃/g, ' 3')
      .replace(/₆/g, ' 6')
      .replace(/²/g, isTeluguContent ? ' స్క్వేర్ ' : (isHindiContent ? ' वर्ग ' : ' squared '))
      .replace(/³/g, isTeluguContent ? ' క్యూబ్ ' : (isHindiContent ? ' घन ' : ' cubed '))
      .replace(/→/g, isTeluguContent ? ', అవుతుంది ' : (isHindiContent ? ', बनता है ' : ', gives '))
      .replace(/≠/g, isTeluguContent ? ' సమానం కాదు ' : (isHindiContent ? ' बराबर नहीं ' : ' is not equal to '))
      .replace(/≤/g, isTeluguContent ? ' కంటే తక్కువ లేదా సమానం ' : (isHindiContent ? ' से कम या बराबर ' : ' less than or equal to '))
      .replace(/≥/g, isTeluguContent ? ' కంటే ఎక్కువ లేదా సమానం ' : (isHindiContent ? ' से अधिक या बराबर ' : ' greater than or equal to '))
      .replace(/×/g, isTeluguContent ? ' గుణకారం ' : (isHindiContent ? ' गुणा ' : ' times '))
      .replace(/÷/g, isTeluguContent ? ' భాగహారం ' : (isHindiContent ? ' भाग ' : ' divided by '))
      .replace(/±/g, isTeluguContent ? ' ప్లస్ లేదా మైనస్ ' : (isHindiContent ? ' धन या ऋण ' : ' plus or minus '))
      .replace(/√/g, isTeluguContent ? ' వర్గమూలం ' : (isHindiContent ? ' वर्गमूल ' : ' square root of '))
      .replace(/°/g, isTeluguContent ? ' డిగ్రీలు' : (isHindiContent ? ' डिग्री' : ' degrees'))
      .replace(/%/g, isTeluguContent ? ' శాతం' : (isHindiContent ? ' प्रतिशत' : ' percent'))
      .replace(/=/g, isTeluguContent ? ' సమానం ' : (isHindiContent ? ' बराबर ' : ' equals '))
      // Convert bullets, semicolons, non-numeric slashes, colons after labels, dashes, and line breaks into clear pauses
      .replace(/(?<!\d)\/(?!\d)/g, isTeluguContent ? ' లేదా ' : (isHindiContent ? ' या ' : ' or '));

    if (isTeluguContent) {
      cleanedText = cleanedText
        .replace(/["“”‘’']/g, ' ')
        .replace(/\(([^)]+)\)/g, ', $1, ')
        .replace(/\b(\d+)వ(?=\s|$|[,.!?])/g, (_, num) => teOrdinalWords[num] || `${num} వ`);
    } else if (isHindiContent) {
      cleanedText = cleanedText
        .replace(/["“”‘’']/g, ' ')
        .replace(/\(([^)]+)\)/g, ', $1, ');
    }

    cleanedText = cleanedText
      .replace(/[•●▪▸]/g, '. ')
      .replace(/\n+/g, '. ')
      .replace(/([!?])\s*\./g, '$1')
      .replace(/;\s*/g, ', ')
      .replace(/:\s+/g, ', ')
      .replace(/\s+[–—]\s+/g, ', ')
      .replace(/(?<!\d)\s*([,;:.!?])\s*(?!\d)/g, '$1 ')
      .replace(/\s+\)/g, ')')
      .replace(/\.{2,}/g, '.')
      .replace(/\s+/g, ' ')
      .trim();

    const voicesLoaded = this.getAvailableVoices();
    if (isTeluguContent && voicesLoaded.length > 0 && !this.hasNativeTeluguVoice()) {
      return this.transliterateTelugu(cleanedText);
    }
    return cleanedText;
  },

  containsTeluguScript(text) {
    return /[\u0C00-\u0C7F]/.test(String(text || ''));
  },

  containsHindiScript(text) {
    return /[\u0900-\u097F]/.test(String(text || ''));
  },

  getAvailableVoices() {
    let voices = this.availableVoices || [];
    if (this.synth && typeof this.synth.getVoices === 'function') {
      try {
        const current = this.synth.getVoices() || [];
        if (current.length) {
          this.availableVoices = current;
          voices = current;
        }
      } catch (e) { /* retain cached voice list */ }
    }
    return voices;
  },

  hasNativeTeluguVoice() {
    const voices = this.getAvailableVoices();
    return voices.some(voice => {
      const l = (voice.lang || '').toLowerCase().replace(/_/g, '-');
      const n = (voice.name || '').toLowerCase();
      return l.startsWith('te') || n.includes('telugu') || n.includes('తెలుగు');
    });
  },

  transliterateTelugu(text) {
    const vowels = {
      0x0c05: 'a', 0x0c06: 'aa', 0x0c07: 'i', 0x0c08: 'ee',
      0x0c09: 'u', 0x0c0a: 'oo', 0x0c0b: 'ru', 0x0c0c: 'lu',
      0x0c0e: 'e', 0x0c0f: 'ee', 0x0c10: 'ai', 0x0c12: 'o',
      0x0c13: 'o', 0x0c14: 'ow'
    };
    const consonantsByCode = {
      0x0c15: 'ka', 0x0c16: 'kha', 0x0c17: 'ga', 0x0c18: 'gha', 0x0c19: 'nga',
      0x0c1a: 'cha', 0x0c1b: 'cha', 0x0c1c: 'ja', 0x0c1d: 'jha', 0x0c1e: 'nya',
      0x0c1f: 'ta', 0x0c20: 'tha', 0x0c21: 'da', 0x0c22: 'dha', 0x0c23: 'na',
      0x0c24: 'ta', 0x0c25: 'tha', 0x0c26: 'da', 0x0c27: 'dha', 0x0c28: 'na',
      0x0c29: 'na',
      0x0c2a: 'pa', 0x0c2b: 'pha', 0x0c2c: 'ba', 0x0c2d: 'bha', 0x0c2e: 'ma',
      0x0c2f: 'ya', 0x0c30: 'ra', 0x0c31: 'ra', 0x0c32: 'la', 0x0c33: 'la',
      0x0c34: 'zha', 0x0c35: 'va', 0x0c36: 'sha', 0x0c37: 'sha', 0x0c38: 'sa',
      0x0c39: 'ha'
    };
    const vowelSigns = {
      0x0c3e: 'aa', 0x0c3f: 'i', 0x0c40: 'ee', 0x0c41: 'u',
      0x0c42: 'oo', 0x0c43: 'ru', 0x0c44: 'roo', 0x0c46: 'e',
      0x0c47: 'ee', 0x0c48: 'ai', 0x0c4a: 'o', 0x0c4b: 'o', 0x0c4c: 'ow'
    };
    const chars = Array.from(String(text || ''));
    const labialSet = new Set([0x0c2a, 0x0c2b, 0x0c2c, 0x0c2d, 0x0c2e]);
    let output = '';
    let pendingConsonant = false;
    let afterVirama = false;

    for (let i = 0; i < chars.length; i++) {
      const char = chars[i];
      const code = char.codePointAt(0);
      const nextCode = i + 1 < chars.length ? chars[i + 1].codePointAt(0) : 0;

      // Clear conjuncts: క్ష -> ksh, జ్ఞ -> gya
      if (code === 0x0c15 && nextCode === 0x0c4d && chars[i + 2]?.codePointAt(0) === 0x0c37) {
        output += 'ksha';
        pendingConsonant = true;
        afterVirama = false;
        i += 2;
        continue;
      }
      if (code === 0x0c1c && nextCode === 0x0c4d && chars[i + 2]?.codePointAt(0) === 0x0c1e) {
        output += 'gya';
        pendingConsonant = true;
        afterVirama = false;
        i += 2;
        continue;
      }

      if (vowels[code]) {
        output += vowels[code];
        pendingConsonant = false;
        afterVirama = false;
      } else if (consonantsByCode[code]) {
        const mapped = (afterVirama && code === 0x0c35) ? 'wa' : consonantsByCode[code];
        output += mapped;
        pendingConsonant = true;
        afterVirama = false;
      } else if (vowelSigns[code] && pendingConsonant) {
        output = output.slice(0, -1) + vowelSigns[code];
        pendingConsonant = false;
        afterVirama = false;
      } else if (code === 0x0c4d && pendingConsonant) {
        output = output.slice(0, -1);
        pendingConsonant = false;
        afterVirama = true;
      } else if (code === 0x0c01 || code === 0x0c02 || code === 0x0c03) {
        if (code === 0x0c03) {
          output += 'ha';
        } else {
          // Context-aware anusvara: 'm' before labials or word end, 'n' before dental/velar/palatal
          const isWordEnd = !nextCode || !/[\u0c00-\u0c7f]/.test(chars[i + 1]);
          output += (isWordEnd || labialSet.has(nextCode)) ? 'm' : 'n';
        }
        pendingConsonant = false;
        afterVirama = false;
      } else if (code >= 0x0c66 && code <= 0x0c6f) {
        output += String(code - 0x0c66);
        pendingConsonant = false;
        afterVirama = false;
      } else {
        output += char;
        if (!/[\u0c00-\u0c7f]/.test(char)) pendingConsonant = false;
        afterVirama = false;
      }
    }
    return output.replace(/\s+/g, ' ').trim();
  },

  notifyTeluguVoiceFallback() {
    if (this._teluguFallbackNoticeShown) return;
    this._teluguFallbackNoticeShown = true;
    App.showToast?.('No native Telugu voice was found. Reading Telugu phonetically with your installed Indian English voice.', 'ℹ️');
  },

  splitSpeechChunks(cleanText, maxLen = 110) {
    if (!cleanText) return [];
    const sentences = this.splitCombinedSentences(cleanText);

    const chunks = [];
    for (const sentence of sentences) {
      if (sentence.length <= maxLen) {
        chunks.push(sentence);
      } else {
        // Split long sentences cleanly at commas/semicolons so each clause is read slowly & clearly
        let current = '';
        const pushCurrent = () => {
          if (current.trim()) {
            chunks.push(current.trim());
            current = '';
          }
        };
        const parts = sentence.split(/(?<=[,;:])\s+/);
        for (const part of parts) {
          if ((current + ' ' + part).trim().length <= maxLen) {
            current = (current ? current + ' ' : '') + part;
          } else {
            pushCurrent();
            if (part.length <= maxLen) {
              current = part;
            } else {
              const words = part.split(/\s+/);
              for (const w of words) {
                if ((current + ' ' + w).trim().length <= maxLen) {
                  current = (current ? current + ' ' : '') + w;
                } else {
                  pushCurrent();
                  current = w;
                }
              }
            }
          }
        }
        pushCurrent();
      }
    }
    return chunks;
  },

  selectBestVoice(targetLang, options = {}) {
    let voices = this.availableVoices;
    if (this.synth && typeof this.synth.getVoices === 'function') {
      try {
        const currentVoices = this.synth.getVoices() || [];
        if (currentVoices.length) this.availableVoices = currentVoices;
        voices = currentVoices.length ? currentVoices : this.availableVoices;
      } catch (e) { /* retain the last available voice list */ }
    }
    if (!voices.length) return null;

    const reqGender = options.voiceGender || options.gender;
    const voiceGender = reqGender === 'boy' || reqGender === 'girl'
      ? reqGender
      : (this.voiceGender === 'boy' ? 'boy' : 'girl');
    const isBoy = voiceGender === 'boy';
    // Match warm male & neural voices (Mohan / Prabhat / Ravi / Rishi) first; suppress robotic legacy voices
    const boyPattern = /\bmale\b|mohan|prabhat|ravi|rishi|hemant|david|mark|george|daniel|ryan|guy|alex|aaron|arthur|liam|christopher|eric|andrew/i;
    const girlPattern = /\bfemale\b|shruti|neerja|heera|raveena|veena|aditi|kajal|kalpana|aria|jenny|sonia|libby|samantha|zira|emma|ava|hazel|susan|karen|sara|natasha/i;
    const roboticPattern = /espeak|festival|pico|compact/i;

    const scoreBaseQuality = (v) => {
      const name = (v.name || '').toLowerCase();
      let score = 0;
      if (/natural|neural|online/.test(name)) score += 300;
      else if (/google/.test(name)) score += 240;
      else if (/microsoft|apple|siri/.test(name) && !/desktop/.test(name)) score += 60;

      if (roboticPattern.test(name)) score -= 220;
      if (/desktop/.test(name) && !/natural|neural|online/.test(name)) score -= 110;

      const matchesRequestedGender = isBoy ? boyPattern.test(name) : girlPattern.test(name);
      const matchesOppositeGender = isBoy ? girlPattern.test(name) : boyPattern.test(name);
      if (matchesRequestedGender) score += 90;
      else if (matchesOppositeGender) score -= 25;

      if (v.localService === false) score += 20;
      return score;
    };

    if (targetLang === 'te') {
      const teVoices = voices.filter(v =>
        (v.lang && v.lang.toLowerCase().replace(/_/g, '-').startsWith('te')) ||
        (v.name && (v.name.toLowerCase().includes('telugu') || v.name.includes('తెలుగు')))
      );
      if (!teVoices.length) return null;
      return [...teVoices].sort((a, b) => {
        const scoreTe = (v) => {
          const n = (v.name || '').toLowerCase();
          let s = scoreBaseQuality(v);
          if (/natural|neural|online/.test(n)) s += 100;
          if (/mohan|shruti|google తెలుగు|google telugu/.test(n)) s += 70;
          if (/mohan/.test(n) && isBoy) s += 50;
          return s;
        };
        return scoreTe(b) - scoreTe(a);
      })[0] || null;
    }

    if (targetLang === 'hi') {
      const hiVoices = voices.filter(v =>
        (v.lang && v.lang.toLowerCase().replace(/_/g, '-').startsWith('hi')) ||
        (v.name && /hindi|हिन्दी|हिंदी|madhur|swara|kalpana|hemant/i.test(v.name))
      );
      if (!hiVoices.length) return null;
      return [...hiVoices].sort((a, b) => {
        const scoreHi = (v) => {
          const n = (v.name || '').toLowerCase();
          let s = scoreBaseQuality(v);
          if (/natural|neural|online/.test(n)) s += 100;
          if (/madhur|swara|google हिन्दी|google hindi|hemant|kalpana/.test(n)) s += 70;
          if (/madhur|hemant/.test(n) && isBoy) s += 50;
          return s;
        };
        return scoreHi(b) - scoreHi(a);
      })[0] || null;
    }

    const enVoices = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith('en'));
    if (!enVoices.length) return null;

    const preferIndian = options.preferIndianEnglish !== false;
    const qualityScore = (v) => {
      const name = (v.name || '').toLowerCase();
      const lang = (v.lang || '').toLowerCase().replace('_', '-');
      let score = scoreBaseQuality(v);
      const isIndianVoice = lang.includes('en-in') || /\bindia|\bindian|prabhat|neerja|heera|ravi|veena|raveena|aditi|kajal|rishi/.test(name);
      // Prioritize Indian English voices so English shares the Telugu reference teacher cadence & modulation
      if (preferIndian && isIndianVoice) score += 140;
      else if (lang === 'en-gb' || lang === 'en-us') score += 15;
      if (isBoy && isIndianVoice && /prabhat|ravi|rishi|male/.test(name)) score += 60;
      return score;
    };

    return [...enVoices].sort((a, b) => qualityScore(b) - qualityScore(a))[0] || null;
  },

  getVoiceModulation(targetLang, options = {}) {
    const lang = targetLang === 'te' ? 'te' : (targetLang === 'hi' ? 'hi' : 'en');
    const reqGender = options.voiceGender || options.gender;
    const activeGender = reqGender === 'boy' || reqGender === 'girl'
      ? reqGender
      : (this.voiceGender === 'boy' ? 'boy' : 'girl');
    let chosenVoice = this.selectBestVoice(lang, {
      voiceGender: activeGender,
      preferIndianEnglish: options.preferIndianEnglish !== false
    });
    const rawVoices = this.getAvailableVoices();
    const usingTeluguFallback = lang === 'te' && !chosenVoice && rawVoices.length > 0;
    const usingHindiFallback = lang === 'hi' && !chosenVoice && rawVoices.length > 0;
    if (usingTeluguFallback || usingHindiFallback) {
      chosenVoice = this.selectBestVoice('en', {
        voiceGender: activeGender,
        preferIndianEnglish: true
      });
    }
    const rawRate = parseFloat(options.rate);
    const preferredRate = Number.isFinite(rawRate) ? rawRate : (parseFloat(this.rate) || this.REFERENCE_VOICE_PROFILE.rate);
    let utteranceRate = Math.max(0.65, Math.min(1.25, preferredRate));

    if ((lang === 'te' || lang === 'hi') && !usingTeluguFallback && !usingHindiFallback) {
      // Native Telugu & Hindi neural AI voices sound clearest at ~0.85x rather than slow 0.72x
      utteranceRate = Math.max(0.80, Math.min(1.15, Number.isFinite(rawRate) ? rawRate : (preferredRate <= 0.78 ? 0.85 : preferredRate)));
    } else if (usingTeluguFallback || usingHindiFallback) {
      utteranceRate = Math.max(0.75, Math.min(0.92, preferredRate + 0.06));
    }

    const chosenName = (chosenVoice?.name || '').toLowerCase();
    const isFemaleVoice = /\bfemale\b|shruti|swara|kalpana|neerja|heera|raveena|veena|aditi|kajal|aria|jenny|sonia|libby|samantha|zira|emma|ava/i.test(chosenName);
    const isMaleVoice = /\bmale\b|mohan|madhur|hemant|prabhat|ravi|rishi|david|mark|george|daniel|ryan|guy|alex/i.test(chosenName);

    let defaultPitch = this.REFERENCE_VOICE_PROFILE.pitchNativeMale;
    if ((lang === 'te' || lang === 'hi') && !usingTeluguFallback && !usingHindiFallback) {
      // Keep native Telugu & Hindi neural voices at pure 1.0 pitch for crisp pronunciation
      defaultPitch = 1.0;
    } else if (activeGender === 'boy') {
      defaultPitch = isFemaleVoice
        ? this.REFERENCE_VOICE_PROFILE.pitchFemaleFallback
        : (isMaleVoice ? this.REFERENCE_VOICE_PROFILE.pitchNativeMale : this.REFERENCE_VOICE_PROFILE.pitchNeutralFallback);
    } else {
      defaultPitch = isMaleVoice ? 1.1 : 1.0;
    }
    const utterancePitch = Number.isFinite(options.pitch) ? options.pitch : defaultPitch;
    const langTag = chosenVoice?.lang || ((usingTeluguFallback || usingHindiFallback) ? 'en-IN' : (lang === 'te' ? 'te-IN' : (lang === 'hi' ? 'hi-IN' : 'en-IN')));
    return { chosenVoice, utteranceRate, utterancePitch, langTag, activeGender, usingTeluguFallback, usingHindiFallback };
  },

  setVoiceGender(gender) {
    this.voiceGender = gender === 'girl' ? 'girl' : 'boy';
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(StorageManager.KEYS.VOICE_GENDER, this.voiceGender);
      }
    } catch (e) { /* ignore */ }
    this.syncControlsUI();
    if (typeof App !== 'undefined' && App.showToast) {
      const isTe = this.currentLanguage === 'te';
      App.showToast(
        this.voiceGender === 'boy'
          ? (isTe ? "AI గురువు స్వరం: సహజ గురువు (Reference Voice)" : "AI Voice: Reference Teacher (Natural Male Modulation)")
          : (isTe ? "AI రోబోట్ వాయిస్: అమ్మాయి (Clear)" : "AI Robot Voice: Girl (Clear)"),
        this.voiceGender === 'boy' ? "🎙️" : "👧"
      );
    }
  },

  speak(text, callback, options = {}) {
    if (!this.synth || typeof window === 'undefined') {
      this.setState('idle');
      if (typeof App !== 'undefined' && App.showToast) {
        App.showToast("Text-to-speech is not supported in this browser.", "⚠️");
      }
      if (callback) callback();
      return;
    }

    this.stopSpeaking();
    if (!text || typeof text !== 'string' || !text.trim()) {
      if (!options.silentEmpty) this.notifyNoContentAvailable(options);
      return;
    }

    this.lastAnswerText = text;
    this.lastText = text;

    const targetLang = options.lang || this.currentLanguage;
    const effectiveLang = this.containsHindiScript(text)
      ? 'hi'
      : (this.containsTeluguScript(text) ? 'te' : targetLang);
    const cleanText = this.prepareSpeechText(text, effectiveLang);
    if (!cleanText || this.isCountingOrJunkText(cleanText)) {
      if (!options.silentEmpty) this.notifyNoContentAvailable(options);
      return;
    }

    if (typeof SpeechSynthesisUtterance === 'undefined') {
      this.setState('idle');
      if (typeof App !== 'undefined' && App.showToast) {
        App.showToast("Text-to-speech is not supported in this browser.", "⚠️");
      }
      if (callback) callback();
      return;
    }

    const chunks = this.splitSpeechChunks(cleanText, 110);
    if (!chunks.length) return;

    const {
      chosenVoice,
      utteranceRate,
      utterancePitch,
      langTag,
      usingTeluguFallback
    } = this.getVoiceModulation(effectiveLang, options);

    if (usingTeluguFallback) this.notifyTeluguVoiceFallback();

    const runToken = ++this.speechRunToken;
    this.speechQueue = chunks.slice();

    const speakNextChunk = (idx) => {
      if (runToken !== this.speechRunToken) return;
      if (idx >= this.speechQueue.length) {
        this.isSpeaking = false;
        this.isPaused = false;
        this.activeSpeakingMessageId = null;
        this.clearSentenceHighlights();
        this.setState('idle');
        if (callback) callback();
        return;
      }

      const textToSpeak = this.speechQueue[idx];
      console.log('Speaking text:', textToSpeak);
      const chunkLang = this.containsHindiScript(textToSpeak)
        ? 'hi'
        : (this.containsTeluguScript(textToSpeak) ? 'te' : effectiveLang);
      const chunkMod = chunkLang === effectiveLang
        ? { chosenVoice, utteranceRate, utterancePitch, langTag }
        : this.getVoiceModulation(chunkLang, options);
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      this._currentUtterance = utterance;
      utterance.rate = chunkMod.utteranceRate;
      utterance.pitch = chunkMod.utterancePitch;
      utterance.volume = 1.0;
      utterance.lang = chunkMod.langTag;
      if (chunkMod.chosenVoice) utterance.voice = chunkMod.chosenVoice;

      if (options.highlightEl) {
        this.highlightSentenceElement(options.highlightEl);
      }
      this.attachLiveSpeechHighlighting(utterance, options.highlightEl || null, textToSpeak, textToSpeak, chunkMod.utteranceRate);

      utterance.onstart = () => {
        if (runToken !== this.speechRunToken) return;
        this.isSpeaking = true;
        this.isPaused = false;
        this.setState('speaking');
      };

      utterance.onend = () => {
        if (this._currentUtterance === utterance) this._currentUtterance = null;
        if (runToken !== this.speechRunToken) return;
        if (idx + 1 < this.speechQueue.length) {
          this.speechPauseTimer = setTimeout(() => {
            this.speechPauseTimer = null;
            speakNextChunk(idx + 1);
            }, chunkLang === 'te' ? 300 : 180);
        } else {
          speakNextChunk(idx + 1);
        }
      };

      utterance.onerror = (e) => {
        if (this._currentUtterance === utterance) this._currentUtterance = null;
        if (runToken !== this.speechRunToken) return;
        console.warn("Speech synthesis utterance error:", e);
        this.isSpeaking = false;
        this.isPaused = false;
        this.welcomeDubbingActive = false;
        this.activeSpeakingMessageId = null;
        this.clearSentenceHighlights();
        this.setState('idle');
        if (e.error !== 'canceled' && e.error !== 'interrupted' && typeof App !== 'undefined' && App.showToast) {
          App.showToast("Robot voice playback failed. Check your browser's speech settings.", "⚠️");
        }
      };

      try {
        this.synth.speak(utterance);
      } catch (synthErr) {
        console.warn("Speech synthesis speak error:", synthErr);
        this.setState('idle');
        if (typeof App !== 'undefined' && App.showToast) {
          App.showToast("Robot voice playback failed. Check your browser's speech settings.", "⚠️");
        }
      }
    };

    speakNextChunk(0);
  },

  stopSpeaking(keepStepSession = false) {
    this.speechRunToken++;
    this.speechQueue = [];
    this.activeReadingSession = null;
    if (!keepStepSession) {
      this.stepReadingSession = null;
      this.renderChatStepBar();
    }
    this.clearSentenceHighlights();
    if (this.speechPauseTimer) {
      clearTimeout(this.speechPauseTimer);
      this.speechPauseTimer = null;
    }
    if (this.synth && typeof window !== 'undefined') {
      try {
        this.synth.cancel();
      } catch (e) {
        console.warn(e);
      }
    }
    this.isSpeaking = false;
    this.isPaused = false;
    this.activeSpeakingMessageId = null;
    if (this.state === 'speaking' || this.state === 'paused') {
      this.setState('idle');
    } else {
      this.stopRobotVideoAnimation();
    }
    if (typeof SyllabusEngine !== 'undefined' && SyllabusEngine.onVoicePlaybackStateChange) {
      SyllabusEngine.onVoicePlaybackStateChange();
    }
  },

  // Backward-compatible alias
  stop() {
    this.stopSpeaking();
  },

  pause() {
    if (this.synth && this.synth.speaking && !this.synth.paused) {
      this.synth.pause();
      if (this._wordSyncState) this._wordSyncState.paused = true;
      this.setState('paused');
      this.updateSpeakingBannerState(true);
      if (typeof SyllabusEngine !== 'undefined' && SyllabusEngine.onVoicePlaybackStateChange) {
        SyllabusEngine.onVoicePlaybackStateChange();
      }
    }
  },

  resume() {
    if (this.synth && this.synth.paused) {
      this.synth.resume();
      if (this._wordSyncState) this._wordSyncState.paused = false;
      this.setState('speaking');
      this.updateSpeakingBannerState(false);
      if (typeof SyllabusEngine !== 'undefined' && SyllabusEngine.onVoicePlaybackStateChange) {
        SyllabusEngine.onVoicePlaybackStateChange();
      }
    }
  },

  togglePause() {
    if (this.isPaused) this.resume();
    else this.pause();
  },

  playLastGeneratedAnswer() {
    if (this.isPaused) {
      this.resume();
      return;
    }

    const domItems = this.extractDomLessonItems(null);
    if (domItems.length) {
      this.readDomAloud(null, { items: domItems, autoScroll: true });
      return;
    }

    if (this.lastAnswerText && this.lastAnswerText.trim()) {
      this.speak(this.lastAnswerText);
    } else if (this.lastText && this.lastText.trim()) {
      this.speak(this.lastText);
    } else {
      this.notifyNoContentAvailable();
    }
  },

  replayLastGeneratedAnswer() {
    const domItems = this.extractDomLessonItems(null);
    if (domItems.length) {
      this.readDomAloud(null, { items: domItems, autoScroll: true });
      return;
    }

    const text = this.lastAnswerText || this.lastText;
    if (text && text.trim()) {
      this.speak(text);
    } else {
      this.notifyNoContentAvailable();
    }
  },

  toggleSpeakMessageIndex(idx) {
    if (this.isSpeaking && this.activeSpeakingMessageId === idx) {
      this.stopSpeaking();
      this.activeSpeakingMessageId = null;
      if (typeof ChatEngine !== 'undefined' && ChatEngine.renderActiveMessages) {
        ChatEngine.renderActiveMessages();
      }
    } else {
      const msgBodyEl = typeof document !== 'undefined'
        ? document.querySelector(`#chat-messages-feed .chat-bubble-row[data-msg-idx="${idx}"] .chat-message-bubble > div:first-child`)
        : null;
      const msg = ChatEngine?.activeSession?.messages?.[idx];
      const onFinish = () => {
        this.activeSpeakingMessageId = null;
        if (typeof ChatEngine !== 'undefined' && ChatEngine.renderActiveMessages) {
          ChatEngine.renderActiveMessages();
        }
      };

      if (msgBodyEl) {
        this.activeSpeakingMessageId = idx;
        this.readDomAloud(msgBodyEl, {
          autoScroll: false,
          onComplete: onFinish,
          onEmpty: () => { this.activeSpeakingMessageId = null; }
        });
        // Update Listen/Stop button label without rebuilding msgBodyEl spans
        const btn = document.querySelector(`#chat-messages-feed .chat-bubble-row[data-msg-idx="${idx}"] .btn-chat-listen`);
        if (btn) btn.textContent = '⏹ Stop';
        return;
      }

      const text = msg?.text || "";
      if (!text.trim()) {
        this.notifyNoContentAvailable();
        return;
      }
      this.speak(text, onFinish);
      this.activeSpeakingMessageId = idx;
      if (typeof ChatEngine !== 'undefined' && ChatEngine.renderActiveMessages) {
        ChatEngine.renderActiveMessages();
      }
    }
  },

  speakMessage(idx, text) {
    if (this.isSpeaking && this.activeSpeakingMessageId === idx) {
      this.stopSpeaking();
    } else {
      this.speak(text, () => {
        this.activeSpeakingMessageId = null;
        if (typeof ChatEngine !== 'undefined' && ChatEngine.renderActiveMessages) {
          ChatEngine.renderActiveMessages();
        }
      });
      this.activeSpeakingMessageId = idx;
      if (typeof ChatEngine !== 'undefined' && ChatEngine.renderActiveMessages) {
        ChatEngine.renderActiveMessages();
      }
    }
  },

  startStepByStepMessageIndex(idx) {
    const msgBodyEl = typeof document !== 'undefined'
      ? document.querySelector(`#chat-messages-feed .chat-bubble-row[data-msg-idx="${idx}"] .chat-message-bubble > div:first-child`)
      : null;
    if (msgBodyEl) {
      return this.startStepByStepReading(msgBodyEl, { messageIdx: idx, autoScroll: false });
    }
    const msg = ChatEngine?.activeSession?.messages?.[idx];
    const fallbackText = (msg?.text || '').trim();
    if (!fallbackText) {
      this.notifyNoContentAvailable();
      return false;
    }
    const items = this.splitCombinedSentences(fallbackText).map(t => ({ el: null, text: t, sectionLabel: '' }));
    return this.startStepByStepReading(null, { items, messageIdx: idx, autoScroll: false });
  },

  startStepByStepReading(targetSelectorOrEl = null, options = {}) {
    const rawItems = Array.isArray(options.items)
      ? options.items
      : this.extractDomLessonItems(targetSelectorOrEl, options);
    if (!rawItems || !rawItems.length) {
      this.stopSpeaking();
      return this.notifyNoContentAvailable(options);
    }

    const storedLang = typeof StorageManager !== 'undefined' ? StorageManager.getLang() : this.currentLanguage;
    const targetLang = options.lang || (storedLang === 'te' ? 'te' : (this.currentLanguage === 'te' ? 'te' : 'en'));
    const steps = rawItems.filter(it => {
      const s = this.prepareSpeechText(it.text, targetLang);
      return Boolean(s && !this.isCountingOrJunkText(s));
    });

    if (!steps.length) {
      this.stopSpeaking();
      return this.notifyNoContentAvailable(options);
    }

    this.stepReadingSession = {
      items: steps,
      currentIdx: Math.max(0, Math.min(steps.length - 1, options.startIndex || 0)),
      lang: targetLang,
      autoScroll: options.autoScroll !== false,
      messageIdx: typeof options.messageIdx === 'number' ? options.messageIdx : null,
      onStepChange: options.onStepChange || null
    };
    this.renderChatStepBar();
    return this.readStepAt(this.stepReadingSession.currentIdx);
  },

  readStepAt(idx) {
    const session = this.stepReadingSession;
    if (!session || !session.items || !session.items.length) return false;
    const safeIdx = Math.max(0, Math.min(session.items.length - 1, idx));
    session.currentIdx = safeIdx;
    const stepItem = session.items[safeIdx];
    if (typeof session.messageIdx === 'number') {
      this.activeSpeakingMessageId = session.messageIdx;
    }
    this.renderChatStepBar();
    if (typeof session.onStepChange === 'function') {
      session.onStepChange(safeIdx, stepItem, session.items.length);
    }
    return this.readDomAloud(null, {
      items: session.items,
      startIndex: safeIdx,
      singleSentenceOnly: true,
      keepStepSession: true,
      lang: session.lang,
      autoScroll: session.autoScroll,
      onComplete: () => {
        if (this.stepReadingSession === session) {
          this.highlightSentenceElement(stepItem?.el);
          this.renderChatStepBar(true);
        }
      }
    });
  },

  nextStep() {
    const session = this.stepReadingSession;
    if (!session || !session.items.length) return false;
    if (session.currentIdx + 1 >= session.items.length) {
      this.renderChatStepBar(true);
      return false;
    }
    return this.readStepAt(session.currentIdx + 1);
  },

  prevStep() {
    const session = this.stepReadingSession;
    if (!session || !session.items.length) return false;
    return this.readStepAt(Math.max(0, session.currentIdx - 1));
  },

  repeatStep() {
    const session = this.stepReadingSession;
    if (!session || !session.items.length) return false;
    return this.readStepAt(session.currentIdx);
  },

  exitStepByStep() {
    this.stepReadingSession = null;
    this.stopSpeaking();
    this.renderChatStepBar();
  },

  renderChatStepBar(stepDone = false) {
    if (typeof document === 'undefined') return;
    const bar = document.getElementById('chat-step-reader-bar');
    if (!bar) return;
    const session = this.stepReadingSession;
    if (!session || !session.items || !session.items.length) {
      bar.style.display = 'none';
      return;
    }
    bar.style.display = 'flex';
    const idx = Math.max(0, Math.min(session.items.length - 1, session.currentIdx));
    const total = session.items.length;
    const isTe = session.lang === 'te';
    const counterEl = document.getElementById('chat-step-counter');
    const textEl = document.getElementById('chat-step-text');
    const prevBtn = document.getElementById('btn-chat-step-prev');
    const nextBtn = document.getElementById('btn-chat-step-next');

    if (counterEl) {
      counterEl.textContent = isTe
        ? `దశ ${idx + 1} / ${total}${stepDone ? ' ✓' : ''}`
        : `Step ${idx + 1} of ${total}${stepDone ? ' ✓' : ''}`;
    }
    if (textEl) {
      textEl.textContent = session.items[idx]?.text || '';
    }
    if (prevBtn) prevBtn.disabled = idx <= 0;
    if (nextBtn) nextBtn.disabled = idx >= total - 1;
  },

  onTutorResponse(replyText, messageIdx = null) {
    this.lastAnswerText = replyText;
    this.lastText = replyText;

    const targetIdx = typeof messageIdx === 'number'
      ? messageIdx
      : (typeof ChatEngine !== 'undefined' && ChatEngine.activeSession?.messages?.length
          ? ChatEngine.activeSession.messages.length - 1
          : null);
    const msgBodyEl = (typeof document !== 'undefined' && targetIdx !== null)
      ? document.querySelector(`#chat-messages-feed .chat-bubble-row[data-msg-idx="${targetIdx}"] .chat-message-bubble > div:first-child`)
      : null;

    if (msgBodyEl && this.isElementVisible(msgBodyEl)) {
      this.activeSpeakingMessageId = targetIdx;
      const listenBtn = document.querySelector(`#chat-messages-feed .chat-bubble-row[data-msg-idx="${targetIdx}"] .btn-chat-listen`);
      if (listenBtn) listenBtn.textContent = '⏹ Stop';
      const started = this.readDomAloud(msgBodyEl, {
        autoScroll: true,
        onComplete: () => {
          this.activeSpeakingMessageId = null;
          if (typeof ChatEngine !== 'undefined' && ChatEngine.renderActiveMessages) {
            ChatEngine.renderActiveMessages();
          }
        },
        onEmpty: () => {
          this.activeSpeakingMessageId = null;
        }
      });
      if (started) return;
    }

    this.speak(replyText);
  },

  setLanguage(lang) {
    const nextLanguage = lang === 'te' ? 'te' : 'en';
    const langChanged = this.currentLanguage !== nextLanguage;
    if (langChanged && (this.isSpeaking || this.isPaused || this.welcomeDubbingActive || this.stepReadingSession)) {
      this.welcomeDubbingActive = false;
      this.stopSpeaking();
    }
    this.currentLanguage = nextLanguage;
    const storedDiffers = typeof StorageManager !== 'undefined' && StorageManager.getLang && StorageManager.getLang() !== this.currentLanguage;
    if (storedDiffers && typeof App !== 'undefined' && App.setLanguage && !App._settingLanguage) {
      App.setLanguage(this.currentLanguage, true);
    } else if (typeof StorageManager !== 'undefined' && StorageManager.setLang && StorageManager.getLang() !== this.currentLanguage) {
      StorageManager.setLang(this.currentLanguage);
    }
    const sylEng = typeof SyllabusEngine !== 'undefined'
      ? SyllabusEngine
      : (typeof window !== 'undefined' ? window.SyllabusEngine : null);
    if (sylEng) sylEng.aiLang = this.currentLanguage;
    if (this.isListening) {
      this.stopListening();
      setTimeout(() => this.startListening(), 200);
    }
    this.syncControlsUI();
    this.updateUI();
  },

  setRate(val) {
    const parsed = parseFloat(val);
    this.rate = Number.isFinite(parsed)
      ? Math.max(0.65, Math.min(1.25, parsed))
      : this.REFERENCE_VOICE_PROFILE.rate;
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(StorageManager.KEYS.VOICE_RATE, String(this.rate));
      }
    } catch (e) { /* ignore */ }
    this.syncControlsUI();
  },

  setState(newState) {
    const previousState = this.state;
    this.state = newState;
    this.isListening = (newState === 'listening');
    this.isSpeaking = (newState === 'speaking');
    this.isPaused = (newState === 'paused');
    if (newState === 'speaking' && previousState !== 'speaking') {
      this.startRobotVideoAnimation();
    } else if (newState === 'paused' && previousState === 'speaking') {
      this.pauseRobotVideoAnimation();
    } else if (newState !== 'speaking' && newState !== 'paused' && (previousState === 'speaking' || previousState === 'paused')) {
      this.stopRobotVideoAnimation();
    }
    this.updateUI();
  },

  updateUI() {
    if (typeof document === 'undefined') return;
    const isTe = this.currentLanguage === 'te';

    // 1. Status label & badge
    const badge = document.getElementById('chat-voice-status-badge');
    const lbl = document.getElementById('chat-voice-status-lbl');
    const orb = document.getElementById('voice-avatar-orb');
    const studioOrb = document.getElementById('voice-studio-orb');
    const studioStatus = document.getElementById('voice-studio-status-line');
    const studioPrompt = document.getElementById('voice-studio-prompt-hint');

    // 2. Control buttons
    const listenToggleBtn = document.getElementById('btn-voice-listen-toggle');
    const listenToggleIcon = document.getElementById('btn-voice-listen-icon');
    const listenToggleText = document.getElementById('lbl-voice-listen-text');
    const studioListenBtn = document.getElementById('btn-studio-listen-toggle');
    const micBtn = document.getElementById('chat-voice-mic-btn');
    const liveVoiceBar = document.getElementById('chat-live-voice-bar');
    const liveVoiceStatus = document.getElementById('chat-live-voice-status');
    const pauseToggleButtons = [
      document.getElementById('btn-voice-pause-toggle'),
      document.getElementById('btn-studio-pause-toggle'),
      document.getElementById('btn-hero-pause')
    ].filter(Boolean);
    const stopButtons = [
      document.getElementById('btn-hero-stop')
    ].filter(Boolean);
    const playAnswerButtons = [
      document.getElementById('btn-voice-play-last'),
      document.getElementById('btn-studio-play-last')
    ].filter(Boolean);
    const replayAnswerButtons = [
      document.getElementById('btn-voice-speak-last'),
      document.getElementById('btn-studio-replay')
    ].filter(Boolean);

    // Reset classes
    [orb, studioOrb].forEach(el => {
      if (el && el.classList) el.classList.remove('listening', 'processing', 'speaking');
    });
    document.querySelectorAll('.ai-robot-avatar').forEach(el => {
      el.classList.remove('listening', 'processing', 'speaking');
      if (['listening', 'processing', 'speaking'].includes(this.state)) el.classList.add(this.state);
    });
    pauseToggleButtons.forEach(button => {
      button.disabled = this.state !== 'speaking' && this.state !== 'paused';
      button.textContent = this.state === 'paused'
        ? (isTe ? '▶ కొనసాగించు' : '▶ Resume')
        : (isTe ? '⏸ విరామం' : '⏸ Pause');
    });
    stopButtons.forEach(button => {
      button.disabled = this.state !== 'speaking' && this.state !== 'paused';
    });
    playAnswerButtons.concat(replayAnswerButtons).forEach(button => {
      button.disabled = this.state === 'processing';
    });

    if (this.state === 'listening') {
      if (badge) {
        badge.className = 'voice-status-pill status-listening';
        badge.textContent = isTe ? 'వింటున్నాం' : 'LISTENING';
      }
      if (lbl) lbl.textContent = isTe ? 'వింటున్నాను... మీ ప్రశ్నను మాట్లాడండి 🎙️' : 'Listening... Speak your question now 🎙️';
      if (orb && orb.classList) orb.classList.add('listening');
      if (studioOrb && studioOrb.classList) studioOrb.classList.add('listening');
      if (studioStatus) studioStatus.textContent = isTe ? 'వింటున్నాను... ఇప్పుడు మాట్లాడండి 🎙️' : 'Listening... Speak your question now 🎙️';
      if (studioPrompt) studioPrompt.textContent = isTe ? 'మాట్లాడటం పూర్తయ్యాక ఆపండి' : 'Click Stop Listening or Done when finished speaking';

      if (listenToggleBtn && listenToggleBtn.classList) listenToggleBtn.classList.add('listening');
      if (listenToggleIcon) listenToggleIcon.textContent = '⏹️';
      if (listenToggleText) listenToggleText.textContent = isTe ? 'ఆపండి' : 'Stop Listening';
      if (studioListenBtn) studioListenBtn.textContent = isTe ? '⏹️ ఆపండి' : '⏹️ Stop Listening';
      if (micBtn && micBtn.classList) micBtn.classList.add('listening');

      if (liveVoiceBar) liveVoiceBar.style.display = 'flex';
      if (liveVoiceStatus) liveVoiceStatus.textContent = isTe ? 'తెలుగులో వింటున్నాం... (మాట్లాడండి)' : 'Listening in English... (Speak doubt)';
      this.toggleWaves(true);

    } else if (this.state === 'processing') {
      if (badge) {
        badge.className = 'voice-status-pill status-processing';
        badge.textContent = isTe ? 'విశ్లేషిస్తున్నాం' : 'PROCESSING';
      }
      if (lbl) lbl.textContent = isTe ? 'మీ మాటలను విశ్లేషించి AI కి పంపుతున్నాను... ⏳' : 'Processing speech & querying AI Tutor... ⏳';
      if (orb && orb.classList) orb.classList.add('processing');
      if (studioOrb && studioOrb.classList) studioOrb.classList.add('processing');
      if (studioStatus) studioStatus.textContent = isTe ? 'మాటలను ప్రాసెస్ చేస్తున్నాం... ⏳' : 'Processing speech... ⏳';

      if (listenToggleBtn && listenToggleBtn.classList) listenToggleBtn.classList.remove('listening');
      if (listenToggleIcon) listenToggleIcon.textContent = '🎙️';
      if (listenToggleText) listenToggleText.textContent = isTe ? 'మాట్లాడండి' : 'Start Listening';
      if (studioListenBtn) studioListenBtn.textContent = isTe ? '🎙️ మాట్లాడండి' : '🎙️ Start Listening';
      if (micBtn && micBtn.classList) micBtn.classList.remove('listening');
      if (liveVoiceBar) liveVoiceBar.style.display = 'none';
      this.toggleWaves(true);

    } else if (this.state === 'speaking') {
      if (badge) {
        badge.className = 'voice-status-pill status-speaking';
        badge.textContent = isTe ? 'మాట్లాడుతున్నాం' : 'SPEAKING';
      }
      if (lbl) lbl.textContent = isTe ? 'AI రోబోట్ సమాధానం చెబుతోంది... 🔊' : 'AI Robot is speaking aloud... 🔊';
      if (orb && orb.classList) orb.classList.add('speaking');
      if (studioOrb && studioOrb.classList) studioOrb.classList.add('speaking');
      if (studioStatus) studioStatus.textContent = isTe ? 'సమాధానం చదువుతున్నారు... 🔊' : 'Speaking answer aloud... 🔊';
      if (studioPrompt) studioPrompt.textContent = isTe ? 'వద్దు అనుకుంటే "వాయిస్ ఆపండి" నొక్కండి' : 'Click Stop Speaking to silence playback';

      if (listenToggleBtn && listenToggleBtn.classList) listenToggleBtn.classList.remove('listening');
      if (listenToggleIcon) listenToggleIcon.textContent = '🎙️';
      if (listenToggleText) listenToggleText.textContent = isTe ? 'మాట్లాడండి' : 'Start Listening';
      if (studioListenBtn) studioListenBtn.textContent = isTe ? '🎙️ మాట్లాడండి' : '🎙️ Start Listening';
      if (micBtn && micBtn.classList) micBtn.classList.remove('listening');
      if (liveVoiceBar) liveVoiceBar.style.display = 'none';
      this.toggleWaves(true, true);

    } else if (this.state === 'paused') {
      if (badge) {
        badge.className = 'voice-status-pill status-ready';
        badge.textContent = isTe ? 'విరామం' : 'PAUSED';
      }
      if (lbl) lbl.textContent = isTe ? 'AI రోబోట్ సమాధానం నిలిపివేయబడింది' : 'AI Robot answer paused';
      if (studioStatus) studioStatus.textContent = isTe ? 'సమాధానం నిలిపివేయబడింది' : 'Answer paused';
      if (studioPrompt) studioPrompt.textContent = isTe ? 'వినడం కొనసాగించడానికి రెజ్యూమ్ నొక్కండి' : 'Press Resume to continue listening';
      if (listenToggleBtn) listenToggleBtn.classList.remove('listening');
      if (listenToggleIcon) listenToggleIcon.textContent = '🎙️';
      if (listenToggleText) listenToggleText.textContent = isTe ? 'మాట్లాడండి' : 'Start Listening';
      if (studioListenBtn) studioListenBtn.textContent = isTe ? '🎙️ మాట్లాడండి' : '🎙️ Start Listening';
      if (micBtn) micBtn.classList.remove('listening');
      if (liveVoiceBar) liveVoiceBar.style.display = 'none';
      this.toggleWaves(false);

    } else if (this.state === 'error') {
      if (badge) {
        badge.className = 'voice-status-pill status-error';
        badge.textContent = 'NOTICE';
      }
      if (lbl) lbl.textContent = this.lastError || (isTe ? 'మైక్రోఫోన్ సమస్య ఏర్పడింది.' : 'Microphone access notice.');
      if (listenToggleBtn && listenToggleBtn.classList) listenToggleBtn.classList.remove('listening');
      if (listenToggleIcon) listenToggleIcon.textContent = '🎙️';
      if (listenToggleText) listenToggleText.textContent = isTe ? 'మాట్లాడండి' : 'Start Listening';
      if (studioListenBtn) studioListenBtn.textContent = isTe ? '🎙️ మాట్లాడండి' : '🎙️ Start Listening';
      if (micBtn && micBtn.classList) micBtn.classList.remove('listening');
      if (liveVoiceBar) liveVoiceBar.style.display = 'none';
      this.toggleWaves(false);

    } else {
      // Idle
      if (badge) {
        badge.className = 'voice-status-pill status-ready';
        badge.textContent = isTe ? 'సిద్ధంగా ఉంది' : 'READY';
      }
      const teVoice = isTe ? this.selectBestVoice('te') : null;
      const idleTeLabel = teVoice
        ? `వాయిస్: ${teVoice.name}`
        : (this.getAvailableVoices().length > 0
            ? 'ఫొనెటిక్ తెలుగు (సహజ తెలుగు వాయిస్ కోసం Edge లేదా Windows Telugu Voice ఉపయోగించండి)'
            : 'వాయిస్ అసిస్టెంట్: సిద్ధంగా ఉంది');
      if (lbl) lbl.textContent = isTe ? idleTeLabel : 'Voice Assistant: Ready';
      if (studioStatus) studioStatus.textContent = isTe ? 'వాయిస్ అసిస్టెంట్: సిద్ధంగా ఉంది' : 'Voice Assistant: Ready';
      if (studioPrompt) studioPrompt.textContent = isTe ? 'పై మైక్ నొక్కి మీ సందేహాన్ని మాట్లాడండి' : 'Tap the microphone orb above and speak your doubt';

      if (listenToggleBtn && listenToggleBtn.classList) listenToggleBtn.classList.remove('listening');
      if (listenToggleIcon) listenToggleIcon.textContent = '🎙️';
      if (listenToggleText) listenToggleText.textContent = isTe ? 'మాట్లాడండి' : 'Start Listening';
      if (studioListenBtn) studioListenBtn.textContent = isTe ? '🎙️ మాట్లాడండి' : '🎙️ Start Listening';
      if (micBtn && micBtn.classList) micBtn.classList.remove('listening');
      if (liveVoiceBar) liveVoiceBar.style.display = 'none';
      this.toggleWaves(false);
    }
  },

  updateTranscriptUI(text) {
    if (typeof document === 'undefined') return;
    const strip = document.getElementById('chat-voice-transcript-text');
    const liveTrans = document.getElementById('chat-live-transcription');
    const studioBox = document.getElementById('voice-studio-transcript-content');

    const defaultMsg = this.currentLanguage === 'te'
      ? "మైక్ నొక్కి తెలుగు లేదా ఇంగ్లీష్‌లో ప్రశ్న అడగండి"
      : "Tap Start Listening or 🎙️ to ask a question in Telugu or English";

    if (strip) {
      strip.textContent = text || defaultMsg;
      if (strip.classList) {
        if (text) strip.classList.add('active');
        else strip.classList.remove('active');
      }
    }
    if (liveTrans) {
      liveTrans.textContent = text || "...";
    }
    if (studioBox) {
      studioBox.textContent = text || (this.currentLanguage === 'te'
        ? "మీరు మాట్లాడే మాటలు ఇక్కడ కనిపిస్తాయి..."
        : "Your spoken words will appear here in real-time...");
    }
  },

  syncControlsUI() {
    if (typeof document === 'undefined') return;
    const langSelect = document.getElementById('chat-voice-language-select');
    if (langSelect) langSelect.value = this.currentLanguage;
    const btnEn = document.getElementById('btn-studio-lang-en');
    const btnTe = document.getElementById('btn-studio-lang-te');
    if (btnEn && btnTe && btnEn.classList && btnTe.classList) {
      if (this.currentLanguage === 'te') {
        btnTe.classList.add('active');
        btnEn.classList.remove('active');
      } else {
        btnEn.classList.add('active');
        btnTe.classList.remove('active');
      }
    }

    const speedSelect = document.getElementById('chat-voice-speed');
    if (speedSelect) speedSelect.value = String(this.rate);

    const sylSpeedSelect = document.getElementById('syl-reader-speed');
    if (sylSpeedSelect) sylSpeedSelect.value = String(this.rate);

    const genderSelect = document.getElementById('chat-voice-gender');
    if (genderSelect) genderSelect.value = this.voiceGender;

    const sylGenderSelect = document.getElementById('syl-reader-gender');
    if (sylGenderSelect) sylGenderSelect.value = this.voiceGender;

    const btnHeroBoy = document.getElementById('btn-hero-voice-boy');
    const btnHeroGirl = document.getElementById('btn-hero-voice-girl');
    btnHeroBoy?.classList?.toggle('active', this.voiceGender === 'boy');
    btnHeroGirl?.classList?.toggle('active', this.voiceGender !== 'boy');

    const btnStudioBoy = document.getElementById('btn-studio-voice-boy');
    const btnStudioGirl = document.getElementById('btn-studio-voice-girl');
    btnStudioBoy?.classList?.toggle('active', this.voiceGender === 'boy');
    btnStudioGirl?.classList?.toggle('active', this.voiceGender !== 'boy');
  },

  toggleWaves(active, isSpeaking) {
    if (typeof document === 'undefined') return;
    const waves = document.querySelectorAll('.sound-wave');
    if (!waves) return;
    waves.forEach(w => {
      if (!w.classList) return;
      if (active) {
        w.classList.remove('paused');
        if (isSpeaking) w.classList.add('speaking');
        else w.classList.remove('speaking');
      } else {
        w.classList.add('paused');
        w.classList.remove('speaking');
      }
    });
  },

  handleSpeechError(errCode) {
    this.isListening = false;
    this.lastError = errCode;
    const isTe = this.currentLanguage === 'te';

    if (errCode === 'not-allowed' || errCode === 'permission-denied' || errCode === 'service-not-allowed') {
      const isFileOrInsecure = typeof window !== 'undefined' && (
        window.location?.protocol === 'file:' ||
        (window.isSecureContext === false && window.location?.hostname !== 'localhost' && window.location?.hostname !== '127.0.0.1')
      );
      if (isFileOrInsecure) {
        this.hidePermissionAlert();
        this.setState('idle');
        if (typeof App !== 'undefined' && App.showToast) {
          App.showToast(
            isTe
              ? "ఈ పేజీలో మైక్రోఫోన్ ఇన్‌పుట్ కోసం స్థానిక సర్వర్ (localhost/HTTPS) అవసరం. టైపింగ్ & AI వాయిస్ రీడింగ్ పూర్తిగా పనిచేస్తాయి!"
              : "Voice mic requires localhost/HTTPS, while AI Tutor typing & Read Aloud are fully active!",
            "🎙️"
          );
        }
        return;
      }

      // Verify genuine microphone permission via getUserMedia before showing any lock warning
      if (typeof navigator !== 'undefined' && navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === 'function') {
        navigator.mediaDevices.getUserMedia({ audio: true }).then((stream) => {
          try { stream.getTracks().forEach(t => t.stop()); } catch (e) { /* ignore */ }
          this.micPermissionState = 'granted';
          this.lastError = null;
          this.hidePermissionAlert();

          // Mic IS available & permitted: retry recognition once cleanly if first attempt failed
          if (!this._retriedMicStart && errCode !== 'service-not-allowed' && this.recognition) {
            this._retriedMicStart = true;
            try {
              this.recognition.start();
              return;
            } catch (retryErr) { /* fall through */ }
          }

          this.setState('idle');
          if (typeof App !== 'undefined' && App.showToast) {
            App.showToast(
              isTe
                ? "మైక్రోఫోన్ అందుబాటులో ఉంది, కానీ బ్రౌజర్ వాయిస్ డిక్టేషన్ సేవ అందుబాటులో లేదు. మీరు టైప్ చేసి అడగవచ్చు!"
                : "Microphone is allowed, but browser cloud speech dictation is unavailable right now. Typing & AI Voice Reading work normally!",
              "ℹ️"
            );
          }
        }).catch((gumErr) => {
          const deniedName = gumErr && (gumErr.name === 'NotAllowedError' || gumErr.name === 'PermissionDeniedError');
          if (deniedName) {
            this.micPermissionState = 'denied';
            const msg = isTe
              ? "మైక్రోఫోన్ అనుమతి నిరాకరించబడింది. దయచేసి బ్రౌజర్ అడ్రస్ బార్ లోని మైక్రోఫోన్ / సెట్టింగ్స్ చిహ్నాన్ని క్లిక్ చేసి మైక్ అనుమతించండి."
              : "Microphone permission is blocked. Click the site settings / microphone icon in your browser address bar to allow access.";
            this.showPermissionAlert(msg, true, '🔒');
          } else {
            this.hidePermissionAlert();
            this.setState('idle');
            if (typeof App !== 'undefined' && App.showToast) {
              App.showToast(isTe ? "డివైస్‌లో మైక్రోఫోన్ కనుగొనబడలేదు. దయచేసి టైప్ చేసి అడగండి!" : "No active microphone found. You can type your doubt anytime!", "🎙️");
            }
          }
        });
        return;
      }

      if (this.micPermissionState === 'granted') {
        this.hidePermissionAlert();
        this.setState('idle');
        return;
      }

      const msg = isTe
        ? "మైక్రోఫోన్ అనుమతి నిరాకరించబడింది. దయచేసి బ్రౌజర్ సెట్టింగ్స్‌లో మైక్ అనుమతించండి."
        : "Microphone permission was denied. Please allow microphone access in your browser settings.";
      this.showPermissionAlert(msg, true, '🔒');
    } else if (errCode === 'no-speech') {
      if (typeof App !== 'undefined' && App.showToast) {
        App.showToast(isTe ? "మాటలు వినిపించలేదు. మైక్ దగ్గరగా మాట్లాడండి." : "No speech detected. Please speak closer to your microphone.", "🎙️");
      }
      this.setState('idle');
    } else if (errCode === 'audio-capture') {
      this.hidePermissionAlert();
      this.setState('idle');
      if (typeof App !== 'undefined' && App.showToast) {
        App.showToast(isTe ? "మీ డివైస్‌లో మైక్రోఫోన్ కనిపించలేదు. దయచేసి మైక్ కనెక్ట్ చేయండి." : "No microphone detected on your device. Please connect a microphone or type your question.", "🎙️");
      }
    } else if (errCode === 'network') {
      if (typeof App !== 'undefined' && App.showToast) {
        App.showToast(isTe ? "నెట్‌వర్క్ సమస్య ఏర్పడింది. దయచేసి ఇంటర్నెట్ చెక్ చేయండి." : "Speech network error. Please verify your internet connection.", "⚠️");
      }
      this.setState('idle');
    } else {
      this.setState('idle');
    }
  },

  showPermissionAlert(msg, isError, iconSymbol) {
    if (typeof document === 'undefined') return;
    const banner = document.getElementById('voice-fallback-banner');
    const msgEl = document.getElementById('voice-fallback-msg');
    const iconEl = document.getElementById('voice-fallback-icon');
    if (banner && msgEl) {
      msgEl.textContent = msg;
      banner.style.display = 'flex';
      if (banner.classList) {
        if (isError) {
          banner.classList.add('is-error');
          if (iconEl) iconEl.textContent = iconSymbol || '🔒';
        } else {
          banner.classList.remove('is-error');
          if (iconEl) iconEl.textContent = iconSymbol || 'ℹ️';
        }
      }
    }
    this.setState(isError ? 'error' : 'idle');
    if (typeof App !== 'undefined' && App.showToast) {
      App.showToast(msg, iconSymbol || (isError ? "⚠️" : "ℹ️"));
    }
  },

  showUnsupportedFallback() {
    const isTe = this.currentLanguage === 'te';
    const msg = isTe
      ? "మైక్రోఫోన్ స్పీచ్ రికగ్నిషన్ Google Chrome లేదా Microsoft Edge లో బాగా పనిచేస్తుంది. టైపింగ్ మరియు AI వాయిస్ రీడింగ్ ఇక్కడ పూర్తిగా అందుబాటులో ఉన్నాయి!"
      : "Microphone speech recognition is best supported in Google Chrome & Microsoft Edge. Typing doubts and AI Voice Reading (TTS) are fully active!";
    this.showPermissionAlert(msg, false);
  },

  hidePermissionAlert() {
    if (typeof document === 'undefined') return;
    const banner = document.getElementById('voice-fallback-banner');
    if (banner) {
      banner.style.display = 'none';
      if (banner.classList) banner.classList.remove('is-error');
    }
    if (this.state === 'error') this.setState('idle');
  },

  retryPermission() {
    this.hidePermissionAlert();
    this.startListening();
  },

  openStudioModal() {
    this.syncControlsUI();
    this.updateUI();
    const modal = document.getElementById('modal-voice-studio');
    if (modal && modal.classList) modal.classList.add('active');
  },

  closeStudioModal() {
    const modal = document.getElementById('modal-voice-studio');
    if (modal && modal.classList) modal.classList.remove('active');
  }
};

// Full backward compatibility for any existing VoiceService references
const VoiceService = VoiceAssistant;

/* ==========================================================================
   CLASS 1-10 SUBJECTS QUESTIONS BANK (Bilingual Telugu & English)
   ========================================================================== */
const SUBJECT_QUESTIONS_BANK = {
  Mathematics: {
    primary: {
      te: [
        "🔢 1 నుండి 100 వరకు సంఖ్యలు మరియు సులభమైన కూడికలు ఎలా చేయాలి?",
        "⭕ గుండ్రని వస్తువులు మరియు చతురస్రం ఆకారాల ఉదాహరణలు చెప్పండి",
        "➕ 5 + 3 ఎంత? చాక్లెట్లతో ఉదాహరణ చెప్పండి",
        "➖ 10 నుండి 4 తీసివేస్తే ఎంత మిగులుతుంది?"
      ],
      en: [
        "🔢 How to add numbers 5 + 4 with simple daily examples?",
        "⭕ What are circles, squares and rectangles with daily objects?",
        "➕ Teach me basic addition using counting fingers",
        "➖ How to do simple subtraction 10 minus 3?"
      ]
    },
    elementary: {
      te: [
        "🍰 భిన్నాలు (Fractions) అంటే ఏమిటి? పిజ్జా ముక్కలతో వివరించండి",
        "✖️ గుణకారాలు మరియు 9వ ఎక్కం సులభమైన ట్రిక్ చెప్పండి",
        "📏 చుట్టుకొలత (Perimeter) మరియు వైశాల్యం (Area) తేడా ఏమిటి?",
        "⏰ గడియారంలో సమయం మరియు నిమిషాలు ఎలా చూడాలి?"
      ],
      en: [
        "🍰 What are Fractions? Explain using a pizza slices example",
        "✖️ Easy multiplication trick to remember tables quickly",
        "📏 Difference between Perimeter and Area with room floor example",
        "⏰ How to read clock hours and minutes accurately?"
      ]
    },
    middle: {
      te: [
        "➕➖ పూర్ణసంఖ్యలు (Integers) - కూడిక మరియు తీసివేత నియమాలు",
        "📐 త్రిభుజం మూడు కోణాల మొత్తం 180° ఎందుకు అవుతుంది?",
        "🧮 సరళ సమీకరణాలు (Linear Equations: 2x + 5 = 15) సాధన ఎలా చేయాలి?",
        "📊 నిష్పత్తి మరియు అనుపాతం (Ratio & Proportion) అంటే ఏమిటి?"
      ],
      en: [
        "➕➖ What are Integers? Positive and negative numbers on number line",
        "📐 Why is the sum of angles in a triangle always 180 degrees?",
        "🧮 How to solve linear equation 3x + 7 = 28 step-by-step?",
        "📊 Explain Ratio and Proportion with a cooking recipe example"
      ]
    },
    secondary: {
      te: [
        "📐 పైథాగరస్ సిద్ధాంతం (a² + b² = c²) నిరూపణ మరియు ఉదాహరణ",
        "🔢 వర్గ సమీకరణాలు (Quadratic Formula) వివరణ",
        "📐 త్రికోణమితి (Trigonometry: sin, cos, tan) సులభంగా ఎలా గుర్తుంచుకోవాలి?",
        "🎲 సంభావ్యత (Probability) లెక్కలు పరీక్షల కోసం ఎలా చేయాలి?"
      ],
      en: [
        "📐 State and prove Pythagorean Theorem with step-by-step example",
        "🔢 How to solve Quadratic Equations using formula x = [-b±√(b²-4ac)]/2a?",
        "📐 Easy way to remember Trigonometric ratios (sin, cos, tan)",
        "🎲 What is Probability? Explain rolling dice and tossing coin problems"
      ]
    }
  },
  Science: {
    primary: {
      te: [
        "🌱 మొక్కల భాగాలు - వేర్లు, కాండం, ఆకులు, పువ్వుల ఉపయోగాలు",
        "☀️ పగలు మరియు రాత్రి ఎందుకు ఏర్పడతాయి?",
        "👀 మన పంచేంద్రియాలు (కళ్ళు, చెవులు, ముక్కు, నాలుక, చర్మం) ఎలా పనిచేస్తాయి?",
        "💧 నీటిని పొదుపుగా ఎలా వాడాలి?"
      ],
      en: [
        "🌱 What are the parts of a plant and what do roots do?",
        "☀️ Why do day and night happen on Earth?",
        "👀 How do our 5 senses help us understand the world?",
        "💧 Why should we save water and keep our surroundings clean?"
      ]
    },
    elementary: {
      te: [
        "💧 నీటి చక్రం (Water Cycle) - భాష్పీభవనం మరియు వర్షం ఎలా వస్తాయి?",
        "🧊 ఘన, ద్రవ, వాయు (States of Matter) రూపాల తేడాలు ఏమిటి?",
        "🦁 ఆహార గొలుసు (Food Chain) అంటే ఏమిటి?",
        "🦷 మన దంతాలు మరియు జీర్ణక్రియ ఎలా పనిచేస్తుంది?"
      ],
      en: [
        "💧 Explain Water Cycle: Evaporation, Condensation and Rain",
        "🧊 Difference between Solid, Liquid, and Gas with ice and water",
        "🦁 What is a Food Chain? Herbivores, Carnivores and Producers",
        "🦷 How do our teeth and digestion process work?"
      ]
    },
    middle: {
      te: [
        "🔬 వృక్షకణం vs జంతుకణం (Plant vs Animal Cell) మధ్య తేడాలు ఏమిటి?",
        "⚡ విద్యుత్ వలయం (Electric Circuit) లో బల్బ్ ఎలా వెలుగుతుంది?",
        "🧪 ఆమ్లాలు మరియు క్షారాలు (Acids & Bases) అంటే ఏమిటి? లిట్మస్ పరీక్ష",
        "🧲 అయస్కాంత ధ్రువాలు (Magnets) ఎలా ఆకర్షిస్తాయి మరియు వికర్షిస్తాయి?"
      ],
      en: [
        "🔬 Key differences between Plant Cell and Animal Cell with diagram notes",
        "⚡ How does an electric circuit work with battery, switch, and bulb?",
        "🧪 What are Acids and Bases? Litmus paper indicator test",
        "🧲 Why do like magnetic poles repel and unlike poles attract?"
      ]
    },
    secondary: {
      te: [
        "🌿 కిరణజన్య సంయోగక్రియ (Photosynthesis: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂) సమీకరణం",
        "🚀 న్యూటన్ మూడు చలన నియమాలు (Newton's Laws of Motion) నిజజీవిత ఉదాహరణలతో",
        "❤️ మానవ గుండె నిర్మాణం మరియు రక్త ప్రసరణ వ్యవస్థ",
        "⚛️ ఆవర్తన పట్టిక (Periodic Table) మరియు పరమాణు నిర్మాణం"
      ],
      en: [
        "🌿 Explain Photosynthesis chemical equation 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",
        "🚀 Newton's Three Laws of Motion with cricket and rocket examples",
        "❤️ Structure and blood pumping function of the human heart",
        "⚛️ Periodic Table trends: Atomic radius and valency explained"
      ]
    }
  },
  English: {
    primary: {
      te: [
        "🔤 ఆంగ్ల అక్షరాలు (Alphabet) మరియు శబ్దాలు (Phonics)",
        "🔄 వ్యతిరేక పదాలు (Opposite Words: Hot/Cold, Big/Small)",
        "🐱 జంతువుల పేర్లు మరియు వాటి పిల్లల పేర్లు (Animal Babies)",
        "📝 సరళమైన వాక్యాలు (Simple Sentences) ఎలా రాయాలి?"
      ],
      en: [
        "🔤 Alphabet Phonics sounds for early reading practice",
        "🔄 Opposite Words with simple examples (Big vs Small, Up vs Down)",
        "🐱 Animal names and baby animal names (Cat-Kitten, Dog-Puppy)",
        "📝 How to make simple sentences using 'This is' and 'I have'?"
      ]
    },
    elementary: {
      te: [
        "📖 Nouns (నామవాచకాలు), Verbs (క్రియలు) మరియు Adjectives అంటే ఏమిటి?",
        "⏳ Present Tense మరియు Past Tense మధ్య తేడా ఏమిటి?",
        "✉️ తరగతి ఉపాధ్యాయునికి సెలవు చీటీ (Leave Letter) ఎలా రాయాలి?",
        "🗣️ ఇంగ్లీష్‌లో రోజువారీ సంభాషణలు ఎలా మాట్లాడాలి?"
      ],
      en: [
        "📖 What are Nouns, Verbs, and Adjectives with sentences?",
        "⏳ Past Tense vs Present Tense: When to use 'was' and 'is'?",
        "✉️ Format for writing a Leave Letter to class teacher",
        "🗣️ Daily English conversation phrases for school students"
      ]
    },
    middle: {
      te: [
        "🔄 Active Voice నుండి Passive Voice కు ఎలా మార్చాలి?",
        "💬 Direct Speech మరియు Indirect Speech నియమాలు ఏమిటి?",
        "📊 Degrees of Comparison (Good, Better, Best) వివరణ",
        "✍️ పేరాగ్రాఫ్ మరియు వ్యాసం (Essay) బాగా ఎలా రాయాలి?"
      ],
      en: [
        "🔄 Rules to convert Active Voice into Passive Voice with examples",
        "💬 Direct and Indirect Reported Speech conversion rules",
        "📊 Degrees of Comparison: Positive, Comparative and Superlative",
        "✍️ How to write an impressive English essay with good vocabulary?"
      ]
    },
    secondary: {
      te: [
        "📝 Subject-Verb Agreement నియమాలు మరియు పరీక్షల్లో తప్పులు నివారించడం",
        "🧩 Modal Auxiliaries (can, could, should, must, would) వాడకం",
        "📄 అధికారిక లేఖ (Formal Letter) & నోటీస్ రైటింగ్ ఫార్మాట్",
        "🎭 అలంకారాలు (Figures of Speech: Simile, Metaphor, Personification)"
      ],
      en: [
        "📝 10 Must-know Subject-Verb Agreement rules for board exams",
        "🧩 How and when to use Modal Auxiliaries (can, should, must, ought to)?",
        "📄 Format of Formal Letter to Editor and Notice Writing for exams",
        "🎭 Figures of Speech: Simile, Metaphor, Personification with poetry examples"
      ]
    }
  },
  Telugu: {
    primary: {
      te: [
        "🪶 అచ్చులు (అ నుండి ఔ) మరియు హల్లులు (క నుండి బండిఱ)",
        "🔤 గుణింతాలు సులభంగా ఎలా గుర్తుపెట్టుకోవాలి?",
        "📖 చిన్న చిన్న పదాలు చదవడం (అమ్మ, ఆవు, ఇల్లు, ఈగ)",
        "🎶 అభినయ గేయాలు మరియు బాల సాహిత్యం"
      ],
      en: [
        "🪶 Telugu Vowels (Achulu) and Consonants (Hallulu) pronunciation",
        "🔤 Easy technique to learn Telugu Guninthalu",
        "📖 Reading simple Telugu words (Amma, Aavu, Illu)",
        "🎶 Popular Telugu nursery rhymes and moral songs"
      ]
    },
    elementary: {
      te: [
        "🔀 ద్విత్వాక్షరాలు మరియు సంయుక్తాక్షరాల మధ్య తేడా ఏమిటి?",
        "📚 భాషా భాగాలు - నామవాచకం, సర్వనామం, విశేషణం, క్రియ, అవ్యయం",
        "📜 వేమన శతక పద్యం మరియు దాని నీతి భావం",
        "✍️ ఒత్తులు తప్పులు లేకుండా ఎలా రాయాలి?"
      ],
      en: [
        "🔀 Difference between Dvitvaksharam and Samyuktaksharam in Telugu",
        "📚 Parts of Speech in Telugu (Bhasha Bhagalu: Namavachakam, Kriya etc.)",
        "📜 Vemana Shatakam moral poems with explanation",
        "✍️ How to avoid spelling mistakes with Telugu Otthulu?"
      ]
    },
    middle: {
      te: [
        "🪶 సవర్ణదీర్ఘ సంధి సూత్రం మరియు ఉదాహరణలు (రామాలయము, దేవేంద్రుడు)",
        "✨ గుణ సంధి మరియు యణాదేశ సంధి సూత్రాలు",
        "📑 విభక్తులు మరియు ప్రత్యయాలు (డు, ము, వు, లు / చేతన్, చేన్...)",
        "📜 సుమతీ శతకం ముఖ్య పద్యాలు మరియు ప్రతిపదార్థ భావాలు"
      ],
      en: [
        "🪶 Savarnadeergha Sandhi rules and textbook examples (Ramalayamu)",
        "✨ Guna Sandhi and Yanadesha Sandhi rules in Telugu grammar",
        "📑 Telugu Vibhakthulu and their Prathyayalu with examples",
        "📜 Sumati Shatakam key verses and character-building meanings"
      ]
    },
    secondary: {
      te: [
        "📜 10వ తరగతి పద్య భాగం: 'దానశీలము' పాఠం సారాంశం మరియు ప్రతిపదార్థాలు",
        "📐 ఛందస్సు: ఉత్పలమాల, చంపకమాల, శార్దూలం గణ విభజన నియమాలు",
        "✨ అర్థాలంకారాలు: ఉపమాలంకారం, రూపకాలంకారం, ఉత్ప్రేక్షాలంకారం",
        "📝 పబ్లిక్ పరీక్షలలో వ్యాకరణ విభాగంలో పూర్తి మార్కులు సాధించే చిట్కాలు"
      ],
      en: [
        "📜 Class 10 AP Telugu: Danaseelamu chapter summary and poetical context",
        "📐 Telugu Chandassu: Utpalamala and Champakamala Gana Vibhajana rules",
        "✨ Telugu Alankaralu: Upama, Rupaka, and Utpreksha with examples",
        "📝 Tips to score 100/100 in Telugu Public Examinations Grammar section"
      ]
    }
  },
  "Social Studies": {
    primary: {
      te: [
        "🏡 మన కుటుంబం, బంధువులు మరియు స్నేహపూర్వక ఇరుగుపొరుగు",
        "🚦 ట్రాఫిక్ సిగ్నల్స్ మరియు రోడ్డు భద్రతా నియమాలు",
        "🎉 భారతదేశంలో జరుపుకునే ముఖ్యమైన పండుగలు",
        "👮 మనకు సహాయం చేసే సేవకులు (వైద్యులు, ఉపాధ్యాయులు, పోలీసులు)"
      ],
      en: [
        "🏡 Our family, helpers and good neighborhood manners",
        "🚦 Traffic light signals and basic pedestrian safety rules",
        "🎉 Major national and religious festivals of India",
        "👮 Community helpers who serve us every day"
      ]
    },
    elementary: {
      te: [
        "🌍 గ్లోబ్ మరియు పటాలు (Maps) - దిక్కులు మరియు చిహ్నాలు",
        "🪐 మన సౌర కుటుంబం - సూర్యుడు మరియు 8 గ్రహాలు",
        "🇮🇳 భారతదేశ జాతీయ చిహ్నాలు (జెండా, జాతీయ గీతం, జంతువు, పక్షి)",
        "🌾 ఆంధ్రప్రదేశ్ లో ప్రవహించే ముఖ్యమైన నదులు (గోదావరి, కృష్ణా)"
      ],
      en: [
        "🌍 Globe and Maps: How to identify directions and cardinal points",
        "🪐 Our Solar System: The Sun, Planets, and the Moon",
        "🇮🇳 National Symbols of India: Flag, Anthem, Emblem and Heritage",
        "🌾 Important rivers of Andhra Pradesh (Godavari, Krishna, Penna)"
      ]
    },
    middle: {
      te: [
        "🌋 భూమి అంతర్నిర్మాణం - భూపటలం, భూప్రవారం, భూకేంద్రం పొరలు",
        "🏛️ సింధు లోయ నాగరికత (Indus Valley) పట్టణ ప్రణాళిక విశేషాలు",
        "🌦️ భారతదేశంలో ఋతువులు మరియు వాతావరణ మార్పులు",
        "📜 భారత రాజ్యాంగం - ప్రవేశిక (Preamble) మరియు ప్రజాస్వామ్యం"
      ],
      en: [
        "🌋 Layers of the Earth: Crust, Mantle, and Core explained simply",
        "🏛️ Indus Valley Civilization: Great Bath and Harappan town planning",
        "🌦️ Indian monsoons and cycle of seasons (Summer, Rainy, Winter)",
        "📜 Preamble of the Indian Constitution: Sovereign, Socialist, Secular"
      ]
    },
    secondary: {
      te: [
        "🇮🇳 భారత రాజ్యాంగం ప్రాథమిక హక్కులు (Fundamental Rights) మరియు విధులు",
        "🏔️ భారతదేశ నైసర్గిక స్వరూపాలు - హిమాలయాలు, గంగా మైదానాలు, దక్కన్ పీఠభూమి",
        "🌍 మొదటి మరియు రెండవ ప్రపంచ యుద్ధాలకు గల ముఖ్య కారణాలు",
        "💰 భారత బ్యాంకింగ్ వ్యవస్థ మరియు రిజర్వ్ బ్యాంక్ ఆఫ్ ఇండియా (RBI) విధులు"
      ],
      en: [
        "🇮🇳 Fundamental Rights and Duties guaranteed by the Indian Constitution",
        "🏔️ Physical Features of India: Himalayas, Indo-Gangetic Plains, Deccan Plateau",
        "🌍 Causes and consequences of World War I and World War II",
        "💰 Money and Credit: Functions of Reserve Bank of India (RBI)"
      ]
    }
  }
};

/* ==========================================================================
   5. PHASE 4: SMART AI TEACHER CHAT ENGINE
   ========================================================================== */
const ChatEngine = {
  currentSessionId: null,
  activeSession: null,
  recognition: null,
  isListening: false,
  currentSubject: 'Mathematics',

  init() {
    this.initSpeechRecognition();
    this.loadOrCreateSession();
    this.renderSuggestedChips();
    this.checkServerAIStatus();
    const currentGrade = StorageManager.getGrade();
    const chatSelect = document.getElementById('chat-grade-select');
    if (chatSelect) chatSelect.value = currentGrade;
  },

  selectSubject(subjectName) {
    this.currentSubject = subjectName;
    document.querySelectorAll('.chat-subject-pill').forEach(pill => {
      if (pill.getAttribute('data-subject') === subjectName) pill.classList.add('active');
      else pill.classList.remove('active');
    });
    this.renderSuggestedChips();
    const grade = StorageManager.getGrade();
    const isFixedHi = subjectName === 'Hindi' && grade >= 6 && grade <= 10;
    const isFixedTe = subjectName === 'Telugu';
    const isTe = isFixedTe || StorageManager.getLang() === 'te';
    const subLabel = isFixedHi ? 'हिन्दी (द्वितीय भाषा)' : (isTe ? this.getTeluguSubjectName(subjectName) : subjectName);
    App.showToast(
      isFixedHi
        ? `चयनित विषय: ${subLabel} 📚`
        : (isFixedTe ? `ఎంచుకున్న సబ్జెక్టు: ${subLabel} 📚` : `Selected Subject: ${subLabel} 📚`),
      "🎯"
    );
  },

  getTeluguSubjectName(sub) {
    const map = {
      'Mathematics': 'గణితం (Mathematics)',
      'Science': 'సైన్స్ (Science)',
      'Physics': 'భౌతిక శాస్త్రం (Physics)',
      'Chemistry': 'రసాయన శాస్త్రం (Chemistry)',
      'Biology': 'జీవ శాస్త్రం (Biology)',
      'Computer Science': 'కంప్యూటర్ సైన్స్ (Computer Science)',
      'English': 'ఆంగ్లం (English)',
      'Telugu': 'తెలుగు (Telugu)',
      'Hindi': 'हिन्दी (द्वितीय भाषा)',
      'Social Studies': 'సాంఘిక శాస్త్రం (Social Studies)'
    };
    return map[sub] || sub;
  },

  onClassChange(classVal) {
    const val = parseInt(classVal, 10);
    App.selectGrade(val, true);
    this.renderSuggestedChips();
  },

  syncClassDropdown(val) {
    const dropdown = document.getElementById('chat-grade-select');
    if (dropdown) dropdown.value = val;
    const modePill = document.getElementById('chat-teaching-mode-pill');
    if (modePill) modePill.textContent = `Class ${val} AP SCERT`;
  },

  initSpeechRecognition() {
    VoiceAssistant.initSpeechRecognition();
    this.recognition = VoiceAssistant.recognition;
    this.isListening = VoiceAssistant.isListening;
  },

  toggleSpeechRecognition() {
    VoiceAssistant.toggleListening();
    this.isListening = VoiceAssistant.isListening;
  },

  loadOrCreateSession() {
    let sessions = StorageManager.getChatSessions();
    let activeId = StorageManager.getActiveChatId();

    let target = sessions.find(s => s.id === activeId);
    if (!target) {
      target = this.createNewSessionObject();
      sessions.unshift(target);
      StorageManager.saveChatSessions(sessions);
      StorageManager.setActiveChatId(target.id);
    }

    this.currentSessionId = target.id;
    this.activeSession = target;
    this.renderSessionsList();
    this.renderActiveMessages();
  },

  createNewSessionObject() {
    const grade = StorageManager.getGrade();
    const isTe = StorageManager.getLang() === 'te';
    return {
      id: 'session_' + Date.now(),
      title: isTe ? `కొత్త సందేహాల విభాగం (తరగతి ${grade})` : `New Doubts Session (Class ${grade})`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      grade: grade,
      messages: [
        {
          sender: 'teacher',
          text: isTe
            ? `నమస్కారం! నేను మీ కృత్రిమ మేధ రోబోట్ గురువును. ${grade}వ తరగతి పాఠ్యపుస్తకాలలోని గణితం, సైన్స్, సాంఘిక శాస్త్రం, తెలుగు లేదా ఆంగ్లంలో మీకు ఏ సందేహం ఉన్నా అడగండి. తొమ్మిది దశల్లో సులభంగా అర్థమయ్యేలా వివరిస్తాను!`
            : `Hello! I am your AI Robot Tutor. I am here to help you master Class ${grade} (AP State Board - SCERT). Ask me any doubt in your AP SCERT subjects, and I'll explain step-by-step with real-life examples!`,
          isDemo: true,
          source: 'default'
        }
      ]
    };
  },

  newChatSession() {
    const newSession = this.createNewSessionObject();
    let sessions = StorageManager.getChatSessions();
    sessions.unshift(newSession);
    StorageManager.saveChatSessions(sessions);
    StorageManager.setActiveChatId(newSession.id);

    this.currentSessionId = newSession.id;
    this.activeSession = newSession;
    this.renderSessionsList();
    this.renderActiveMessages();
    App.showToast("Started a brand new conversation! 💬", "✨");
  },

  selectSession(id) {
    const sessions = StorageManager.getChatSessions();
    const found = sessions.find(s => s.id === id);
    if (found) {
      this.currentSessionId = found.id;
      this.activeSession = found;
      StorageManager.setActiveChatId(found.id);
      this.renderSessionsList();
      this.renderActiveMessages();
    }
  },

  deleteSession(id, e) {
    e.stopPropagation();
    let sessions = StorageManager.getChatSessions();
    sessions = sessions.filter(s => s.id !== id);
    StorageManager.saveChatSessions(sessions);

    if (this.currentSessionId === id) {
      if (sessions.length > 0) {
        this.selectSession(sessions[0].id);
      } else {
        this.newChatSession();
      }
    } else {
      this.renderSessionsList();
    }
  },

  clearAllChatHistory() {
    if (confirm("Are you sure you want to delete all saved conversations?")) {
      StorageManager.saveChatSessions([]);
      this.newChatSession();
      App.showToast("All chat history cleared.", "🧹");
    }
  },

  clearCurrentSession() {
    if (confirm("Clear messages in this conversation?")) {
      if (this.activeSession) {
        this.activeSession.messages = [];
        let sessions = StorageManager.getChatSessions();
        const idx = sessions.findIndex(s => s.id === this.activeSession.id);
        if (idx !== -1) sessions[idx] = this.activeSession;
        StorageManager.saveChatSessions(sessions);
        this.renderActiveMessages();
      }
    }
  },

  filterSessions(query) {
    const q = (query || '').toLowerCase();
    document.querySelectorAll('.chat-session-item').forEach(el => {
      const title = el.getAttribute('data-title').toLowerCase();
      el.style.display = title.includes(q) ? 'flex' : 'none';
    });
  },

  renderSessionsList() {
    const container = document.getElementById('chat-sessions-list');
    if (!container) return;

    const sessions = StorageManager.getChatSessions();
    container.innerHTML = sessions.map(s => `
      <div class="chat-session-item ${s.id === this.currentSessionId ? 'active' : ''}" data-title="${s.title}" onclick="ChatEngine.selectSession('${s.id}')">
        <span style="font-size: 0.95rem;">💬</span>
        <span class="chat-session-title">${s.title}</span>
        <button type="button" class="chat-session-delete" onclick="ChatEngine.deleteSession('${s.id}', event)" title="Delete session">✕</button>
      </div>
    `).join('');

    const modePill = document.getElementById('chat-teaching-mode-pill');
    if (modePill) {
      const user = StorageManager.getUser();
      modePill.textContent = `Class ${user.grade} AP SCERT`;
    }
  },

  renderActiveMessages() {
    const feed = document.getElementById('chat-messages-feed');
    if (!feed || !this.activeSession) return;

    feed.innerHTML = '';
    const msgs = this.activeSession.messages || [];

    msgs.forEach((msg, idx) => {
      const row = document.createElement('div');
      row.className = `chat-bubble-row ${msg.sender}`;
      row.dataset.msgIdx = String(idx);

      const avatar = document.createElement('div');
      avatar.className = `chat-avatar-icon ${msg.sender}`;
      if (msg.sender === 'teacher') {
        avatar.classList.add('ai-robot-avatar');
        avatar.setAttribute('role', 'img');
        avatar.setAttribute('aria-label', 'AI Robot');
        avatar.innerHTML = AI_ROBOT_FACE_MARKUP;
      } else {
        avatar.textContent = 'P';
      }

      const bubble = document.createElement('div');
      bubble.className = 'chat-message-bubble';

      if (msg.isSetupNotice) {
        bubble.innerHTML = `
          <div class="ai-setup-notice-card">
            <div class="ai-setup-header">
              <span class="ai-setup-icon">⚙️</span>
              <div>
                <div class="ai-setup-title">Browser Tutor Information</div>
                <div class="ai-setup-telugu">AI ట్యూటర్ లైవ్ సమాధానాల కోసం API కీ కాన్ఫిగరేషన్ అవసరం</div>
              </div>
            </div>
            <p class="ai-setup-body">
              AI SMART LEARN uses a fully local, browser-based tutor for this frontend-only experience. Your questions are answered from bundled educational sample responses and never sent to a server.
            </p>
            <div class="ai-setup-steps">
              <div><strong>1.</strong> Open the AI Tutor page.</div>
              <div><strong>2.</strong> Type or speak a study question.</div>
              <div><strong>3.</strong> Explore the bundled, step-by-step sample explanation.</div>
            </div>
            <div class="ai-setup-actions">
              <button type="button" class="btn btn-primary btn-sm" onclick="ChatEngine.askSampleDemoQuestion()">
                🧪 Preview Sample Explanation (Class ${StorageManager.getGrade()}) 🚀
              </button>
            </div>
          </div>
        `;
      } else if (msg.isErrorNotice) {
        bubble.innerHTML = `
          <div class="ai-error-notice-card">
            <div>
              <strong>⚠️ Local Tutor Notice:</strong><br>
              <span style="font-size: 0.8rem;">A sample response could not be generated. Please retry the question.</span>
            </div>
            <button type="button" class="btn btn-sm btn-outline" onclick="ChatEngine.retryLastMessage('${escapeQuotes(msg.lastQuery)}')">
              🔄 Retry Question
            </button>
          </div>
        `;
      } else if (msg.sender === 'teacher') {
        const formattedHTML = this.formatTeacherAnswerHTML(msg.text);
        bubble.innerHTML = `
          <div>${formattedHTML}</div>
          <div class="chat-bubble-actions">
            <span class="badge ${msg.isDemo ? 'badge-demo' : 'badge-green'}" style="font-size: 0.68rem;">
              ${msg.isDemo ? 'Local Sample' : 'Local Tutor'}
            </span>
            <button type="button" class="action-pill-btn" onclick="ChatEngine.copyMessageText(${idx})">
              📋 Copy
            </button>
            <button type="button" class="action-pill-btn" onclick="ChatEngine.regenerateAnswer(${idx})">
              🔄 Regenerate
            </button>
            <button type="button" class="action-pill-btn btn-chat-listen" onclick="VoiceAssistant.toggleSpeakMessageIndex(${idx})">
              ${(VoiceAssistant.isSpeaking && VoiceAssistant.activeSpeakingMessageId === idx) ? '⏹ Stop' : '🔊 Listen'}
            </button>
            <button type="button" class="action-pill-btn btn-chat-step" onclick="VoiceAssistant.startStepByStepMessageIndex(${idx})">
              👣 Step-by-Step
            </button>
          </div>
        `;
      } else {
        bubble.innerHTML = `<div>${escapeHtml(msg.text)}</div>`;
      }

      row.appendChild(avatar);
      row.appendChild(bubble);
      feed.appendChild(row);
    });

    feed.scrollTop = feed.scrollHeight;
  },

  formatTeacherAnswerHTML(rawText) {
    if (!rawText) return '';
    // Format numbered pedagogical blocks
    const lines = rawText.split('\n');
    let html = '';
    let inList = false;

    for (let line of lines) {
      const trimmed = line.trim();
      if (!trimmed) {
        if (inList) { html += '</ul>'; inList = false; }
        html += '<br>';
        continue;
      }

      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        if (!inList) { html += '<ul style="padding-left: 1.25rem; list-style: disc; margin: 0.35rem 0;">'; inList = true; }
        html += `<li>${escapeHtml(trimmed.substring(2))}</li>`;
      } else if (/^[0-9]+\.\s/.test(trimmed)) {
        if (inList) { html += '</ul>'; inList = false; }
        const colonIdx = trimmed.indexOf(':');
        if (colonIdx !== -1 && colonIdx < 60) {
          const headingPart = trimmed.slice(0, colonIdx).trim();
          const bodyPart = trimmed.slice(colonIdx + 1).trim();
          html += bodyPart
            ? `<div class="chat-pedagogy-block"><div class="chat-pedagogy-title">${escapeHtml(headingPart)}</div><div>${escapeHtml(bodyPart)}</div></div>`
            : `<div class="chat-pedagogy-block"><div class="chat-pedagogy-title">${escapeHtml(headingPart)}</div></div>`;
        } else {
          html += `<p class="chat-numbered-item" style="margin-bottom: 0.4rem;">${escapeHtml(trimmed)}</p>`;
        }
      } else {
        if (inList) { html += '</ul>'; inList = false; }
        html += `<p style="margin-bottom: 0.4rem;">${escapeHtml(trimmed)}</p>`;
      }
    }
    if (inList) html += '</ul>';
    return html;
  },

  handleTextareaKeydown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      this.sendMessage();
    }
  },

  async sendMessage(customQuery = null, customMode = null) {
    const textarea = document.getElementById('chat-user-textarea');
    const sendBtn = document.getElementById('chat-send-btn');
    const query = customQuery || textarea?.value.trim();

    if (!query) {
      textarea?.focus();
      App.showToast("Please enter or speak an educational question first! ✍️", "ℹ️");
      return;
    }

    if (!customQuery && textarea) textarea.value = '';

    // Stop previous voice synthesis if still speaking and set state to processing
    VoiceAssistant.stopSpeaking();
    VoiceAssistant.setState('processing');

    // Close mobile sidebar if open
    const sidebar = document.getElementById('chat-sidebar');
    if (sidebar) sidebar.classList.remove('mobile-open');

    // Ensure active session exists
    if (!this.activeSession) {
      this.loadOrCreateSession();
    }

    // Append Student Message
    if (this.activeSession && this.activeSession.messages) {
      this.activeSession.messages.push({
        sender: 'user',
        text: query
      });
    }

    // Update Session Title if first user question
    if (this.activeSession.messages.filter(m => m.sender === 'user').length === 1) {
      this.activeSession.title = query.length > 28 ? query.substring(0, 25) + '...' : query;
    }

    this.saveCurrentSession();
    this.renderActiveMessages();
    this.renderSessionsList();

    // Loading State
    const typingBox = document.getElementById('chat-typing-box');
    if (typingBox) typingBox.style.display = 'flex';
    if (sendBtn) {
      sendBtn.disabled = true;
      const spinner = sendBtn.querySelector('.btn-spinner');
      const arrow = sendBtn.querySelector('.btn-text');
      if (spinner) spinner.style.display = 'inline';
      if (arrow) arrow.style.display = 'none';
    }

    const grade = StorageManager.getGrade();
    const uiLang = StorageManager.getLang();
    const subject = this.currentSubject || "Mathematics";
    const lang = subject === 'Hindi' && grade >= 6 && grade <= 10 ? 'hi' : (subject === 'Telugu' ? 'te' : uiLang);

    await new Promise(resolve => setTimeout(resolve, 350));

    if (typingBox) typingBox.style.display = 'none';
    if (sendBtn) {
      sendBtn.disabled = false;
      const spinner = sendBtn.querySelector('.btn-spinner');
      const arrow = sendBtn.querySelector('.btn-text');
      if (spinner) spinner.style.display = 'none';
      if (arrow) arrow.style.display = 'inline';
    }

    const replyText = generateLocalOfflinePedagogicalAnswer(query, grade, lang, subject);
    this.activeSession.messages.push({
      sender: 'teacher',
      text: replyText,
      isDemo: true,
      source: 'local'
    });

    const latestMsgIdx = this.activeSession.messages.length - 1;
    this.saveCurrentSession();
    this.renderActiveMessages();
    VoiceAssistant.onTutorResponse(replyText, latestMsgIdx);
    StorageManager.addRecent(query, "AI Chat", `${subject} Doubt Solved`);
    App.renderDashboardData();
  },

  askSampleDemoQuestion() {
    const grade = StorageManager.getGrade();
    const subject = this.currentSubject || "Science";
    const isTe = subject === 'Telugu' || StorageManager.getLang() === 'te';
    const sampleQ = subject === 'Hindi' && grade >= 6 && grade <= 10
      ? `कक्षा ${grade} हिन्दी के किसी महत्वपूर्ण पाठ और उसके व्याकरण को सरल उदाहरणों के साथ समझाइए।`
      : (isTe
        ? `తరగతి ${grade} ${this.getTeluguSubjectName(subject)} లో ముఖ్యమైన అంశాన్ని వివరించండి`
        : `Explain an important Class ${grade} ${subject} topic step by step with real life examples`);
    this.sendMessage(sampleQ, 'sample_demo');
  },

  retryLastMessage(lastQ) {
    if (lastQ) this.sendMessage(lastQ);
  },

  toggleMobileSidebar() {
    const sidebar = document.getElementById('chat-sidebar');
    if (sidebar) sidebar.classList.toggle('mobile-open');
  },

  askSuggestedQuestion(q) {
    const textarea = document.getElementById('chat-user-textarea');
    if (textarea) textarea.value = q;
    this.sendMessage();
  },

  copyMessageText(idx) {
    if (this.activeSession && this.activeSession.messages[idx]) {
      const txt = this.activeSession.messages[idx].text;
      navigator.clipboard?.writeText(txt).then(() => {
        App.showToast("Teacher explanation copied to clipboard! 📋", "✅");
      });
    }
  },

  regenerateAnswer(idx) {
    if (idx > 0 && this.activeSession.messages[idx - 1]?.sender === 'user') {
      const lastQ = this.activeSession.messages[idx - 1].text;
      this.activeSession.messages.splice(idx, 1);
      const textarea = document.getElementById('chat-user-textarea');
      if (textarea) textarea.value = lastQ;
      this.sendMessage();
    }
  },

  saveCurrentSession() {
    let sessions = StorageManager.getChatSessions();
    const idx = sessions.findIndex(s => s.id === this.activeSession.id);
    if (idx !== -1) sessions[idx] = this.activeSession;
    else sessions.unshift(this.activeSession);
    StorageManager.saveChatSessions(sessions);
  },

  renderSuggestedChips() {
    const container = document.getElementById('chat-suggested-scroll');
    const label = document.getElementById('suggested-chips-label');
    if (!container) return;

    const grade = StorageManager.getGrade();
    const sub = this.currentSubject || 'Mathematics';
    const isFixedHi = sub === 'Hindi' && grade >= 6 && grade <= 10;
    const isTe = sub === 'Telugu' || StorageManager.getLang() === 'te';

    let stage = 'middle';
    if (grade <= 2) stage = 'primary';
    else if (grade <= 5) stage = 'elementary';
    else if (grade <= 8) stage = 'middle';
    else stage = 'secondary';

    const subQuestions = SUBJECT_QUESTIONS_BANK[sub] || SUBJECT_QUESTIONS_BANK['Mathematics'];
    const stageQuestions = subQuestions[stage] || subQuestions['middle'];
    let list = isTe ? stageQuestions.te : stageQuestions.en;
    if (sub === 'Physics') list = isTe
      ? ['⚡ బలం మరియు చలనం అంటే ఏమిటి? సైకిల్ ఉదాహరణతో చెప్పండి', '🌈 కాంతి అద్దంలో ఎలా పరావర్తనం చెందుతుంది?', '🪨 గురుత్వాకర్షణ వస్తువులను ఎలా లాగుతుంది?']
      : ['⚡ What are force and motion? Use a bicycle example.', '🌈 How does light reflect from a mirror?', '🪨 How does gravity pull objects?'];
    else if (sub === 'Chemistry') list = isTe
      ? ['🧂 ఉప్పునీటిలోని ఉప్పును ఎలా వేరు చేయవచ్చు?', '🧊 మంచు కరగడం ఎలాంటి మార్పు?', '⚗️ పరమాణువులు మరియు అణువులు అంటే ఏమిటి?']
      : ['🧂 How could you separate salt from salt water?', '🧊 What kind of change is melting ice?', '⚗️ What are atoms and molecules?'];
    else if (sub === 'Biology') list = isTe
      ? ['🌱 మొక్కలు తమ ఆహారాన్ని ఎలా తయారు చేసుకుంటాయి?', '🫀 గుండె రక్తాన్ని శరీరమంతా ఎలా పంపుతుంది?', '🦋 ఆవాసం అంటే ఏమిటి?']
      : ['🌱 How do plants make their own food?', '🫀 How does the heart move blood around the body?', '🦋 What is a habitat?'];
    else if (sub === 'Computer Science') list = isTe
      ? ['💻 అల్గారిథమ్ అంటే ఏమిటి? రోజువారీ ఉదాహరణ చెప్పండి', '🔐 బలమైన పాస్‌వర్డ్‌ను ఎలా ఎంచుకోవాలి?', '🔁 ప్రోగ్రామింగ్‌లో లూప్ ఎలా పనిచేస్తుంది?']
      : ['💻 What is an algorithm? Give an everyday example.', '🔐 How can I choose a strong password?', '🔁 How does a loop work in programming?'];
    else if (isFixedHi) list = [
      '📝 संज्ञा, सर्वनाम और विशेषण को सरल उदाहरणों सहित समझाइए',
      '📖 किसी प्रसिद्ध कविता या दोहे का सरल भावार्थ बताइए',
      '✍️ औपचारिक व अनौपचारिक पत्र लेखन का सही प्रारूप क्या है?'
    ];

    if (label) {
      const subName = isFixedHi ? 'हिन्दी' : (isTe ? this.getTeluguSubjectName(sub) : sub);
      label.textContent = isFixedHi
        ? `कक्षा ${grade} ${subName} के लिए सुझाए गए प्रश्न:`
        : (isTe
          ? `తరగతి ${grade} ${subName} కొరకు ప్రశ్నల సూచనలు:`
          : `Suggested Questions for Class ${grade} ${sub}:`);
    }

    const sentenceChip = isFixedHi
      ? "📖 इस पाठ के प्रत्येक वाक्य को एक-एक करके सरल हिंदी में समझाइए"
      : (isTe
        ? "📖 ఈ పాఠంలోని ప్రతి వాక్యాన్ని ఒక్కొక్కటిగా చదివి సులభంగా వివరించండి"
        : "📖 Read each sentence of this lesson one by one and explain simply");

    container.innerHTML = [sentenceChip, ...list].map(c => `
      <button type="button" class="suggested-chip" onclick="ChatEngine.askSuggestedQuestion('${escapeQuotes(c)}')">
        ${c}
      </button>
    `).join('');
  },

  async checkServerAIStatus() {
    this.isAIConfigured = true;
    const badge = document.getElementById('ai-mode-status-badge');
    const configStrip = document.getElementById('chat-ai-config-strip');
    if (badge) {
      badge.className = "badge badge-green";
      badge.textContent = "🟢 Local Tutor Active";
    }
    if (configStrip) configStrip.style.display = 'none';
  }
};

/**
 * Local Offline Pedagogical Generator (Browser Fallback)
 */

/* ==========================================================================
   AI SMART QUIZ QUESTION BANK (Class 1 to 10 - 10 Questions Per Set)
   ========================================================================== */
const QUIZ_QUESTION_BANK = {
  Mathematics: {
    primary: { // Class 1-2
      en: [
        { q: "What is 5 + 4?", options: ["8", "9", "10", "7"], answer: 1, explanation: "Counting 5 fingers and adding 4 more fingers gives 9." },
        { q: "Which shape has no corners and is perfectly round?", options: ["Square", "Circle", "Triangle", "Rectangle"], answer: 1, explanation: "A circle is curved with no corners, like a coin or clock." },
        { q: "If you have 10 chocolates and eat 3, how many remain?", options: ["7", "6", "5", "8"], answer: 0, explanation: "10 minus 3 equals 7 (10 - 3 = 7)." },
        { q: "What number comes immediately after 19?", options: ["18", "20", "21", "22"], answer: 1, explanation: "In number counting, 20 follows 19." },
        { q: "How many sides does a triangle have?", options: ["2", "3", "4", "5"], answer: 1, explanation: "A triangle is a closed shape with exactly 3 straight sides." },
        { q: "What is 2 multiplied by 5 (2 x 5)?", options: ["7", "10", "12", "8"], answer: 1, explanation: "2 groups of 5 make 10 (5 + 5 = 10)." },
        { q: "Which number is the largest among: 14, 42, 28, 35?", options: ["14", "28", "35", "42"], answer: 3, explanation: "42 has 4 tens, making it the highest value." },
        { q: "What is half of 12?", options: ["4", "5", "6", "8"], answer: 2, explanation: "Dividing 12 by 2 gives 6 (6 + 6 = 12)." },
        { q: "What is 8 + 0?", options: ["0", "8", "80", "1"], answer: 1, explanation: "Adding zero to any number leaves the value unchanged." },
        { q: "How many legs do 2 dogs have altogether?", options: ["6", "8", "10", "4"], answer: 1, explanation: "Each dog has 4 legs. So 4 + 4 = 8 legs." }
      ],
      te: [
        { q: "5 + 4 ఎంత అవుతుంది?", options: ["8", "9", "10", "7"], answer: 1, explanation: "5 కు 4 కలిపితే మొత్తం 9 అవుతుంది (5 + 4 = 9)." },
        { q: "మూలలు లేని గుండ్రని ఆకారం ఏది?", options: ["చతురస్రం", "వృత్తం (Circle)", "త్రిభుజం", "దీర్ఘచతురస్రం"], answer: 1, explanation: "వృత్తం పూర్తిగా గుండ్రంగా ఉంటుంది మరియు దానికి ఎటువంటి మూలలు ఉండవు." },
        { q: "మీ వద్ద 10 చాక్లెట్లు ఉన్నాయి, 3 తింటే ఎన్ని మిగులుతాయి?", options: ["7", "6", "5", "8"], answer: 0, explanation: "10 నుండి 3 తీసివేస్తే 7 మిగులుతాయి (10 - 3 = 7)." },
        { q: "19 తర్వాత వచ్చే సంఖ్య ఏది?", options: ["18", "20", "21", "22"], answer: 1, explanation: "సంఖ్యల వరుస క్రమంలో 19 తర్వాత 20 వస్తుంది." },
        { q: "త్రిభుజానికి ఎన్ని భుజాలు ఉంటాయి?", options: ["2", "3", "4", "5"], answer: 1, explanation: "త్రిభుజానికి ఖచ్చితంగా 3 భుజాలు మరియు 3 మూలలు ఉంటాయి." },
        { q: "2 x 5 ఎంత?", options: ["7", "10", "12", "8"], answer: 1, explanation: "2 ని 5 సార్లు కూడినా లేదా 5 ని 2 తో గుణించినా 10 వస్తుంది." },
        { q: "వీటిలో అతిపెద్ద సంఖ్య ఏది: 14, 42, 28, 35?", options: ["14", "28", "35", "42"], answer: 3, explanation: "ఈ సంఖ్యలలో 4 పదులు ఉన్న 42 అతిపెద్ద సంఖ్య." },
        { q: "12 లో సగం ఎంత?", options: ["4", "5", "6", "8"], answer: 2, explanation: "12 ని సమానంగా 2 భాగాలు చేస్తే ఒక్కో భాగం 6 అవుతుంది (6 + 6 = 12)." },
        { q: "8 + 0 ఎంత?", options: ["0", "8", "80", "1"], answer: 1, explanation: "ఏ సంఖ్యకైనా సున్నాను కలిపితే అదే సంఖ్య వస్తుంది." },
        { q: "2 కుక్కలకు కలిపి మొత్తం ఎన్ని కాళ్ళు ఉంటాయి?", options: ["6", "8", "10", "4"], answer: 1, explanation: "ఒక్కో కుక్కకు 4 కాళ్ళు ఉంటాయి, కాబట్టి 4 + 4 = 8 కాళ్ళు." }
      ]
    },
    elementary: { // Class 3-5
      en: [
        { q: "What is 1/2 + 1/2?", options: ["1/4", "1", "2", "3/4"], answer: 1, explanation: "Two halves make one complete whole (2/2 = 1)." },
        { q: "What is the perimeter of a square with side 5 cm?", options: ["20 cm", "25 cm", "15 cm", "10 cm"], answer: 0, explanation: "Perimeter of square = 4 x side = 4 x 5 = 20 cm." },
        { q: "What is 12 multiplied by 8?", options: ["86", "96", "108", "92"], answer: 1, explanation: "12 x 8 = 96 in multiplication tables." },
        { q: "How many meters are in 1 kilometer?", options: ["100 m", "500 m", "1000 m", "10,000 m"], answer: 2, explanation: "Kilo means thousand, so 1 km = 1,000 meters." },
        { q: "How many minutes are in 2 hours and 30 minutes?", options: ["120 mins", "150 mins", "180 mins", "130 mins"], answer: 1, explanation: "2 hours = 120 mins. 120 + 30 = 150 minutes." },
        { q: "What is 72 divided by 9 (72 ÷ 9)?", options: ["7", "8", "9", "6"], answer: 1, explanation: "Since 9 x 8 = 72, 72 ÷ 9 = 8." },
        { q: "What is the degree measure of a right angle?", options: ["45°", "90°", "180°", "360°"], answer: 1, explanation: "A right angle measures exactly 90 degrees." },
        { q: "Convert 3/4 into a percentage:", options: ["50%", "75%", "25%", "80%"], answer: 1, explanation: "(3/4) x 100% = 75%." },
        { q: "What is the smallest 4-digit number?", options: ["9999", "1000", "1001", "1111"], answer: 1, explanation: "1000 is the first and smallest four-digit number." },
        { q: "Area of a rectangle of length 8 cm and breadth 5 cm is:", options: ["26 cm²", "40 cm²", "13 cm²", "80 cm²"], answer: 1, explanation: "Area = Length x Breadth = 8 x 5 = 40 cm²." }
      ],
      te: [
        { q: "1/2 మరియు 1/2 కలిపితే ఎంత?", options: ["1/4", "1", "2", "3/4"], answer: 1, explanation: "రెండు అర్ధ భాగాలను కలిపితే ఒక పూర్తి భాగం (2/2 = 1) అవుతుంది." },
        { q: "5 cm భుజం గల చతురస్రం చుట్టుకొలత ఎంత?", options: ["20 cm", "25 cm", "15 cm", "10 cm"], answer: 0, explanation: "చతురస్రం చుట్టుకొలత = 4 x భుజం = 4 x 5 = 20 cm." },
        { q: "12 x 8 ఎంత?", options: ["86", "96", "108", "92"], answer: 1, explanation: "12 వ ఎక్కంలో 12 x 8 = 96." },
        { q: "ఒక కిలోమీటర్‌కు ఎన్ని మీటర్లు?", options: ["100 m", "500 m", "1000 m", "10,000 m"], answer: 2, explanation: "కిలో అంటే వెయ్యి, కాబట్టి 1 కిలోమీటర్ = 1000 మీటర్లు." },
        { q: "2 గంటల 30 నిమిషాలలో మొత్తం ఎన్ని నిమిషాలు ఉంటాయి?", options: ["120 నిమిషాలు", "150 నిమిషాలు", "180 నిమిషాలు", "130 నిమిషాలు"], answer: 1, explanation: "2 గంటలు = 120 నిమిషాలు. 120 + 30 = 150 నిమిషాలు." },
        { q: "72 ను 9 తో భాగిస్తే ఎంత (72 ÷ 9)?", options: ["7", "8", "9", "6"], answer: 1, explanation: "9 x 8 = 72 కాబట్టి, 72 ÷ 9 = 8." },
        { q: "లంబకోణం (Right angle) కొలత ఎంత?", options: ["45°", "90°", "180°", "360°"], answer: 1, explanation: "లంబకోణం ఖచ్చితంగా 90 డిగ్రీలు ఉంటుంది." },
        { q: "3/4 ను శాతంగా మారిస్తే ఎంత?", options: ["50%", "75%", "25%", "80%"], answer: 1, explanation: "(3/4) x 100 = 75%." },
        { q: "అతి చిన్న 4-అంకెల సంఖ్య ఏది?", options: ["9999", "1000", "1001", "1111"], answer: 1, explanation: "1000 అనేది నాలుగు అంకెలలో మొదటి మరియు అతి చిన్న సంఖ్య." },
        { q: "పొడవు 8 cm, వెడల్పు 5 cm గల దీర్ఘచతురస్ర వైశాల్యం ఎంత?", options: ["26 cm²", "40 cm²", "13 cm²", "80 cm²"], answer: 1, explanation: "వైశాల్యం = పొడవు x వెడల్పు = 8 x 5 = 40 cm²." }
      ]
    },
    middle: { // Class 6-8
      en: [
        { q: "What is the value of (-7) + (-8)?", options: ["-1", "1", "-15", "15"], answer: 2, explanation: "Adding two negative integers yields a negative sum: -7 + -8 = -15." },
        { q: "What is the sum of interior angles in any triangle?", options: ["90°", "180°", "270°", "360°"], answer: 1, explanation: "The angle sum property states all 3 interior angles sum to 180°." },
        { q: "Solve for x: 3x + 9 = 30", options: ["5", "7", "9", "11"], answer: 1, explanation: "3x = 30 - 9 = 21, hence x = 21 / 3 = 7." },
        { q: "What is the square root of 144?", options: ["11", "12", "13", "14"], answer: 1, explanation: "12 x 12 = 144, so √144 = 12." },
        { q: "If the ratio of boys to girls is 2:3 and there are 20 boys, how many girls are there?", options: ["25", "30", "35", "40"], answer: 1, explanation: "2 parts = 20 (1 part = 10). Girls = 3 parts = 3 x 10 = 30." },
        { q: "What is the formula for the circumference of a circle?", options: ["πr²", "2πr", "2πr²", "πd²"], answer: 1, explanation: "Circumference is the boundary perimeter of a circle: C = 2πr." },
        { q: "What is (-6) x (-5)?", options: ["-30", "30", "-11", "11"], answer: 1, explanation: "Multiplying two negative numbers always results in a positive product: +30." },
        { q: "Which of the following is a prime number?", options: ["21", "27", "29", "33"], answer: 2, explanation: "29 has only two factors: 1 and 29." },
        { q: "What is 15% of 400?", options: ["45", "60", "75", "90"], answer: 1, explanation: "(15/100) x 400 = 15 x 4 = 60." },
        { q: "What is the value of 2³ x 3²?", options: ["72", "48", "36", "108"], answer: 0, explanation: "2³ = 8, 3² = 9. 8 x 9 = 72." }
      ],
      te: [
        { q: "(-7) + (-8) విలువ ఎంత?", options: ["-1", "1", "-15", "15"], answer: 2, explanation: "రెండు రుణ పూర్ణసంఖ్యలను కూడితే రుణ సంఖ్యే వస్తుంది: -7 + -8 = -15." },
        { q: "ఏ త్రిభుజంలోనైనా మూడు అంతర కోణాల మొత్తం ఎంత?", options: ["90°", "180°", "270°", "360°"], answer: 1, explanation: "త్రిభుజ కోణాల మొత్తం ధర్మం ప్రకారం మూడు కోణాల మొత్తం 180°." },
        { q: "3x + 9 = 30 సమీకరణంలో x విలువ ఎంత?", options: ["5", "7", "9", "11"], answer: 1, explanation: "3x = 30 - 9 = 21. x = 21 / 3 = 7." },
        { q: "144 యొక్క వర్గమూలం (Square Root) ఎంత?", options: ["11", "12", "13", "14"], answer: 1, explanation: "12 x 12 = 144 కాబట్టి √144 = 12." },
        { q: "బాలురు, బాలికల నిష్పత్తి 2:3 మరియు బాలురు 20 మంది ఉంటే, బాలికలు ఎంతమంది?", options: ["25", "30", "35", "40"], answer: 1, explanation: "2 భాగాలు = 20 అంటే 1 భాగం = 10. బాలికలు 3 భాగాలు = 3 x 10 = 30 మంది." },
        { q: "వృత్త పరిధి (Circumference) సూత్రం ఏది?", options: ["πr²", "2πr", "2πr²", "πd²"], answer: 1, explanation: "వృత్తం చుట్టుకొలత లేదా పరిధి సూత్రం 2πr." },
        { q: "(-6) x (-5) విలువ ఎంత?", options: ["-30", "30", "-11", "11"], answer: 1, explanation: "రెండు రుణ సంఖ్యల లబ్దం ఎల్లప్పుడూ ధన సంఖ్య అవుతుంది: +30." },
        { q: "వీటిలో ప్రధాన సంఖ్య (Prime Number) ఏది?", options: ["21", "27", "29", "33"], answer: 2, explanation: "29 కి 1 మరియు 29 మాత్రమే కారణాంకాలు, కాబట్టి ఇది ప్రధాన సంఖ్య." },
        { q: "400 లో 15% ఎంత?", options: ["45", "60", "75", "90"], answer: 1, explanation: "(15 / 100) x 400 = 15 x 4 = 60." },
        { q: "2³ x 3² విలువ ఎంత?", options: ["72", "48", "36", "108"], answer: 0, explanation: "2³ = 8 మరియు 3² = 9. 8 x 9 = 72." }
      ]
    },
    secondary: { // Class 9-10
      en: [
        { q: "What is the Pythagoras theorem equation for right triangle?", options: ["a + b = c", "a² + b² = c²", "a² - b² = c²", "ab = c²"], answer: 1, explanation: "In a right triangle, hypotenuse squared equals sum of squares of other two sides (a² + b² = c²)." },
        { q: "If the legs of a right triangle are 6 cm and 8 cm, the hypotenuse is:", options: ["9 cm", "10 cm", "12 cm", "14 cm"], answer: 1, explanation: "6² + 8² = 36 + 64 = 100. Hypotenuse = √100 = 10 cm." },
        { q: "What is the discriminant of quadratic equation ax² + bx + c = 0?", options: ["b² - 4ac", "b² + 4ac", "2a / b", "√(b² - 4ac)"], answer: 0, explanation: "Discriminant Δ = b² - 4ac determines the nature of the roots." },
        { q: "What is the trigonometric identity for sin²θ + cos²θ?", options: ["0", "1", "2", "tan θ"], answer: 1, explanation: "sin²θ + cos²θ = 1 is the fundamental Pythagorean trigonometric identity." },
        { q: "A fair die is rolled once. What is the probability of getting an even number?", options: ["1/6", "1/3", "1/2", "2/3"], answer: 2, explanation: "Even numbers on a die are {2, 4, 6} (3 outcomes out of 6). 3/6 = 1/2." },
        { q: "What is the formula for the area of a circle with radius r?", options: ["2πr", "πr²", "4/3 πr³", "πd"], answer: 1, explanation: "Area of a circle is A = πr²." },
        { q: "What is the value of tan 45°?", options: ["0", "1", "1/√3", "√3"], answer: 1, explanation: "tan 45° = sin 45° / cos 45° = (1/√2) / (1/√2) = 1." },
        { q: "The sum of the first n natural numbers is given by:", options: ["n²", "n(n + 1)/2", "n(n - 1)/2", "2n + 1"], answer: 1, explanation: "Gauss formula: Sum = n(n + 1) / 2." },
        { q: "What is the expansion of (a - b)²?", options: ["a² - b²", "a² - 2ab + b²", "a² + 2ab + b²", "a² - 2ab - b²"], answer: 1, explanation: "(a - b)² = a² - 2ab + b²." },
        { q: "What is the volume of a sphere with radius r?", options: ["πr³", "4/3 πr³", "2/3 πr³", "4πr²"], answer: 1, explanation: "The volume of a 3D sphere is (4/3)πr³." }
      ],
      te: [
        { q: "లంబకోణ త్రిభుజం కోసం పైథాగరస్ సిద్ధాంత సూత్రం ఏది?", options: ["a + b = c", "a² + b² = c²", "a² - b² = c²", "ab = c²"], answer: 1, explanation: "లంబకోణ త్రిభుజంలో కర్ణం వర్గం = భుజం² + భుజం² (a² + b² = c²)." },
        { q: "లంబకోణ త్రిభుజం భుజాలు 6 cm మరియు 8 cm అయితే కర్ణం ఎంత?", options: ["9 cm", "10 cm", "12 cm", "14 cm"], answer: 1, explanation: "6² + 8² = 36 + 64 = 100. కర్ణం = √100 = 10 cm." },
        { q: "ax² + bx + c = 0 వర్గ సమీకరణ విచక్షణి (Discriminant) సూత్రం ఏది?", options: ["b² - 4ac", "b² + 4ac", "2a / b", "√(b² - 4ac)"], answer: 0, explanation: "విచక్షణి Δ = b² - 4ac మూలాల స్వభావాన్ని తెలుపుతుంది." },
        { q: "sin²θ + cos²θ త్రికోణమితి విలువ ఎంత?", options: ["0", "1", "2", "tan θ"], answer: 1, explanation: "త్రికోణమితి ప్రాథమిక నిత్యసమీకరణం ప్రకారం sin²θ + cos²θ = 1." },
        { q: "ఒక పాచికను దొర్లించినప్పుడు సరి సంఖ్య (Even Number) పడే సంభావ్యత ఎంత?", options: ["1/6", "1/3", "1/2", "2/3"], answer: 2, explanation: "పాచికపై సరి సంఖ్యలు {2, 4, 6} (మొత్తం 6 లో 3). కాబట్టి 3/6 = 1/2." },
        { q: "వ్యాసార్ధం 'r' గల వృత్త వైశాల్యం సూత్రం ఏది?", options: ["2πr", "πr²", "4/3 πr³", "πd"], answer: 1, explanation: "వృత్త వైశాల్యం సూత్రం A = πr²." },
        { q: "tan 45° విలువ ఎంత?", options: ["0", "1", "1/√3", "√3"], answer: 1, explanation: "త్రికోణమితి పట్టిక ప్రకారం tan 45° = 1." },
        { q: "మొదటి 'n' సహజ సంఖ్యల మొత్తం సూత్రం ఏది?", options: ["n²", "n(n + 1)/2", "n(n - 1)/2", "2n + 1"], answer: 1, explanation: "మొదటి n సహజ సంఖ్యల మొత్తం = n(n + 1) / 2." },
        { q: "(a - b)² విస్తరణ రూపం ఏది?", options: ["a² - b²", "a² - 2ab + b²", "a² + 2ab + b²", "a² - 2ab - b²"], answer: 1, explanation: "(a - b)² = a² - 2ab + b²." },
        { q: "గోళం (Sphere) ఘనపరిమాణం సూత్రం ఏది?", options: ["πr³", "4/3 πr³", "2/3 πr³", "4πr²"], answer: 1, explanation: "గోళం ఘనపరిమాణం V = (4/3)πr³." }
      ]
    }
  },
  Science: {
    primary: {
      en: [
        { q: "Which part of the plant absorbs water and minerals from the soil?", options: ["Flowers", "Leaves", "Roots", "Stem"], answer: 2, explanation: "Roots grow underground to anchor the plant and drink water from soil." },
        { q: "What gives green color to plant leaves?", options: ["Sunlight", "Chlorophyll", "Water", "Soil"], answer: 1, explanation: "Chlorophyll is the green pigment in leaves that absorbs sunlight." },
        { q: "Which sense organ helps us hear music and sounds?", options: ["Eyes", "Ears", "Nose", "Tongue"], answer: 1, explanation: "Our ears detect sound vibrations from the air." },
        { q: "What essential gas do plants release during the day for us to breathe?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Helium"], answer: 0, explanation: "Plants produce life-giving Oxygen (O₂) as a byproduct of photosynthesis." },
        { q: "Which animal is known as the Ship of the Desert?", options: ["Horse", "Camel", "Elephant", "Lion"], answer: 1, explanation: "Camels can walk comfortably in desert sand and store water in bodies." },
        { q: "What is ice when it is heated?", options: ["Gas", "Solid", "Liquid (Water)", "Rock"], answer: 2, explanation: "Heating solid ice melts it into liquid water." },
        { q: "How many bones are there in an adult human body?", options: ["106", "206", "306", "150"], answer: 1, explanation: "An adult human skeleton has 206 bones." },
        { q: "Which heavenly body gives Earth heat and light?", options: ["The Moon", "The Sun", "Mars", "Jupiter"], answer: 1, explanation: "The Sun is the closest star that illuminates and warms our planet." },
        { q: "What do caterpillars turn into?", options: ["Frogs", "Butterflies", "Bees", "Fish"], answer: 1, explanation: "Caterpillars build a chrysalis cocoon and transform into butterflies." },
        { q: "Which food group gives our body immediate energy to run and play?", options: ["Carbohydrates", "Minerals", "Fibers", "Proteins"], answer: 0, explanation: "Carbohydrates (rice, wheat, potatoes) are our body's primary fuel." }
      ],
      te: [
        { q: "మొక్కలో నేల నుండి నీటిని, ఖనిజాలను గ్రహించే భాగం ఏది?", options: ["పువ్వులు", "ఆకులు", "వేర్లు", "కాండం"], answer: 2, explanation: "వేర్లు నేలలోకి విస్తరించి మొక్కకు అవసరమైన నీటిని గ్రహిస్తాయి." },
        { q: "మొక్కల ఆకులకు ఆకుపచ్చ రంగును ఇచ్చే వర్ణద్రవ్యం ఏది?", options: ["సూర్యకాంతి", "పత్రహరితం (Chlorophyll)", "నీరు", "మట్టి"], answer: 1, explanation: "పత్రహరితం సూర్యకాంతిని గ్రహించి ఆకులకు ఆకుపచ్చ రంగును ఇస్తుంది." },
        { q: "మనం శబ్దాలు వినడానికి సహాయపడే జ్ఞానేంద్రియం ఏది?", options: ["కళ్ళు", "చెవులు", "ముక్కు", "నాలుక"], answer: 1, explanation: "చెవుల ద్వారా మనం చుట్టూ ఉన్న శబ్దాలను స్పష్టంగా వినగలుగుతాము." },
        { q: "మనం శ్వాసించడానికి మొక్కలు పగటిపూట విడుదల చేసే ముఖ్యమైన వాయువు ఏది?", options: ["ఆక్సిజన్ (ప్రాణవాయువు)", "కార్బన్ డయాక్సైడ్", "నైట్రోజన్", "హీలియం"], answer: 0, explanation: "కిరణజన్య సంయోగక్రియలో మొక్కలు ఆక్సిజన్‌ను గాలిలోకి విడుదల చేస్తాయి." },
        { q: "'ఎడారి ఓడ' (Ship of the Desert) అని ఏ జంతువును పిలుస్తారు?", options: ["గుర్రం", "ఒంటె", "ఏనుగు", "సింహం"], answer: 1, explanation: "ఒంటె ఎడారి ఇసుకలో సులభంగా నడవగలదు కాబట్టి ఎడారి ఓడ అంటారు." },
        { q: "మంచుగడ్డ (Ice) ను వేడి చేస్తే ఏమవుతుంది?", options: ["వాయువు", "రాయి", "ద్రవం (నీరు)", "బూడిద"], answer: 2, explanation: "ఘనరూపంలో ఉన్న మంచు వేడి తగిలినప్పుడు ద్రవ రూపమైన నీరుగా మారుతుంది." },
        { q: "మానవ శరీరంలో ఎన్ని ఎముకలు ఉంటాయి?", options: ["106", "206", "306", "150"], answer: 1, explanation: "ఎదిగిన మానవ శరీరంలో మొత్తం 206 ఎముకలు ఉంటాయి." },
        { q: "భూమికి వెలుగును, వేడిని ప్రసాదించే సహజ మూలం ఏది?", options: ["చంద్రుడు", "సూర్యుడు", "అంగారకుడు", "బృహస్పతి"], answer: 1, explanation: "సూర్యుడు భూమిపై సమస్త జీవకోటికి కాంతి మరియు వేడిని అందిస్తాడు." },
        { q: "గొంగళి పురుగు (Caterpillar) పెరిగి ఏ రూపంలోకి మారుతుంది?", options: ["కప్ప", "సీతాకోకచిలుక (Butterfly)", "తేనెటీగ", "చేప"], answer: 1, explanation: "గొంగళి పురుగు కోశస్థ దశ పూర్తయిన తర్వాత అందమైన సీతాకోకచిలుకగా మారుతుంది." },
        { q: "మనం పరిగెత్తడానికి, ఆటలాడటానికి తక్షణ శక్తిని ఇచ్చే పోషకాలు ఏవి?", options: ["పిండిపదార్థాలు (Carbohydrates)", "ఖనిజాలు", "పీచుపదార్థాలు", "ప్రోటీన్లు"], answer: 0, explanation: "కార్బోహైడ్రేట్లు (అన్నం, గోధుమలు, బంగాళాదుంపలు) శరీరానికి శక్తినందిస్తాయి." }
      ]
    },
    middle: {
      en: [
        { q: "What is the powerhouse of the cell?", options: ["Ribosome", "Mitochondria", "Nucleus", "Vacuole"], answer: 1, explanation: "Mitochondria generate cellular energy in the form of ATP molecules." },
        { q: "What is the chemical formula for Photosynthesis?", options: ["CO₂ + H₂O -> CH₄", "6CO₂ + 6H₂O -> C₆H₁₂O₆ + 6O₂", "C + O₂ -> CO₂", "H₂ + O₂ -> H₂O"], answer: 1, explanation: "Carbon dioxide and water with sunlight yield glucose food and oxygen gas." },
        { q: "What color does blue litmus paper turn in acidic solution?", options: ["Red", "Green", "Yellow", "Stays Blue"], answer: 0, explanation: "Acids turn moist blue litmus paper to bright red." },
        { q: "Newton's First Law of Motion is also widely known as the Law of:", options: ["Friction", "Inertia", "Gravity", "Momentum"], answer: 1, explanation: "Objects resist changes to their state of motion; this property is inertia." },
        { q: "Which blood cells fight infections and germs in our body?", options: ["Red Blood Cells (RBC)", "White Blood Cells (WBC)", "Platelets", "Plasma"], answer: 1, explanation: "White Blood Cells are the soldiers of the immune system that destroy bacteria." },
        { q: "What is the speed of light in a vacuum?", options: ["3 x 10⁸ m/s", "3 x 10⁶ m/s", "3000 m/s", "150,000 km/s"], answer: 0, explanation: "Light travels at approximately 300,000 km/s or 3 x 10⁸ meters/sec." },
        { q: "Which organ pumps blood through the circulatory system?", options: ["Lungs", "Heart", "Liver", "Kidneys"], answer: 1, explanation: "The muscular heart rhythmically contracts to pump blood to all tissues." },
        { q: "What is the pH value of pure distilled water?", options: ["0", "7 (Neutral)", "14", "1"], answer: 1, explanation: "A pH of 7 represents a perfectly neutral solution that is neither acidic nor alkaline." },
        { q: "Which gas is most abundant in Earth's atmosphere?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"], answer: 2, explanation: "Nitrogen makes up approximately 78% of dry atmospheric air." },
        { q: "Electric current is measured using which instrument?", options: ["Voltmeter", "Ammeter", "Barometer", "Thermometer"], answer: 1, explanation: "An ammeter measures electric current in Amperes (A)." }
      ],
      te: [
        { q: "కణం యొక్క 'శక్తి కేంద్రం' (Powerhouse of the Cell) అని దేనిని పిలుస్తారు?", options: ["రైబోజోమ్", "మైటోకాండ్రియా", "కేంద్రకం (Nucleus)", "రిక్తిక"], answer: 1, explanation: "మైటోకాండ్రియా ATP రూపంలో కణానికి కావలసిన శక్తిని ఉత్పత్తి చేస్తుంది." },
        { q: "కిరణజన్య సంయోగక్రియ రసాయన సమీకరణం ఏది?", options: ["CO₂ + H₂O -> CH₄", "6CO₂ + 6H₂O -> C₆H₁₂O₆ + 6O₂", "C + O₂ -> CO₂", "H₂ + O₂ -> H₂O"], answer: 1, explanation: "కార్బన్ డయాక్సైడ్, నీరు కలిసి సూర్యకాంతి సమక్షంలో గ్లూకోజ్ మరియు ఆక్సిజన్ ఏర్పడతాయి." },
        { q: "ఆమ్లాలలో (Acids) నీలి లిట్మస్ పేపర్ ఏ రంగులోకి మారుతుంది?", options: ["ఎరుపు (Red)", "ఆకుపచ్చ", "పసుపు", "నీలం అలాగే ఉంటుంది"], answer: 0, explanation: "ఆమ్లాలు నీలి లిట్మస్ పేపర్‌ను ఎరుపు రంగులోకి మారుస్తాయి." },
        { q: "న్యూటన్ మొదటి చలన నియమాన్ని ఏమని పిలుస్తారు?", options: ["ఘర్షణ నియమం", "జడత్వ నియమం (Law of Inertia)", "గురుత్వాకర్షణ", "ద్రవ్యవేగ నియమం"], answer: 1, explanation: "బాహ్య బలం పనిచేయనంతవరకు వస్తువు తన స్థితిని కొనసాగించడాన్ని జడత్వం అంటారు." },
        { q: "శరీరంలోకి ప్రవేశించే రోగకారక క్రిములతో పోరాడే రక్తకణాలు ఏవి?", options: ["ఎర్ర రక్త కణాలు (RBC)", "తెల్ల రక్త కణాలు (WBC)", "రక్త ఫలకికలు", "ప్లాస్మా"], answer: 1, explanation: "తెల్ల రక్త కణాలు శరీర రక్షణ దళంలా పనిచేసి వ్యాధుల నుండి కాపాడతాయి." },
        { q: "శూన్యంలో కాంతి వేగం ఎంత?", options: ["3 x 10⁸ m/s", "3 x 10⁶ m/s", "3000 m/s", "150,000 km/s"], answer: 0, explanation: "కాంతి శూన్యంలో సెకనుకు 3 లక్షల కిలోమీటర్లు (3 x 10⁸ మీ/సె) వేగంతో ప్రయాణిస్తుంది." },
        { q: "శరీరంలోని అన్ని భాగాలకు రక్తాన్ని పంప్ చేసే అవయవం ఏది?", options: ["ఊపిరితిత్తులు", "గుండె (Heart)", "కాలేయం", "మూత్రపిండాలు"], answer: 1, explanation: "గుండె లయబద్ధంగా స్పందిస్తూ నిరంతరం రక్తాన్ని ప్రసరింపజేస్తుంది." },
        { q: "స్వచ్ఛమైన మంచి నీటి pH విలువ ఎంత?", options: ["0", "7 (తటస్థం)", "14", "1"], answer: 1, explanation: "pH 7 తటస్థ ద్రావణాన్ని సూచిస్తుంది, ఇది ఆమ్లం కాదు క్షారం కాదు." },
        { q: "భూ వాతావరణంలో అత్యధికంగా ఉండే వాయువు ఏది?", options: ["ఆక్సిజన్", "కార్బన్ డయాక్సైడ్", "నైట్రోజన్ (78%)", "ఆర్గాన్"], answer: 2, explanation: "భూమి వాతావరణంలో సుమారు 78% నైట్రోజన్ వాయువు ఉంటుంది." },
        { q: "విద్యుత్ ప్రవాహాన్ని (Current) కొలవడానికి ఉపయోగించే పరికరం ఏది?", options: ["వోల్ట్ మీటర్", "అమ్మీటర్ (Ammeter)", "బారోమీటర్", "థర్మామీటర్"], answer: 1, explanation: "విద్యుత్ ప్రవాహాన్ని ఆంపియర్లలో అమ్మీటర్ ద్వారా కొలుస్తారు." }
      ]
    },
    secondary: { // Class 9-10
      en: [
        { q: "Which element has the atomic number 1 in the periodic table?", options: ["Helium", "Hydrogen", "Lithium", "Carbon"], answer: 1, explanation: "Hydrogen has 1 proton and atomic number 1." },
        { q: "What is Newton's Second Law of Motion formula?", options: ["F = ma", "v = u + at", "E = mc²", "P = mv"], answer: 0, explanation: "Force equals mass times acceleration (F = ma)." },
        { q: "What is the structural and functional unit of the human kidney?", options: ["Neuron", "Nephron", "Alveoli", "Villi"], answer: 1, explanation: "Millions of microscopic nephrons filter blood in the kidney." },
        { q: "Which mirror is used by dentists to view enlarged images of teeth?", options: ["Convex Mirror", "Concave Mirror", "Plane Mirror", "Cylindrical Mirror"], answer: 1, explanation: "Concave mirrors form magnified, erect images when objects are held close." },
        { q: "The bending of light when passing from one medium to another is:", options: ["Reflection", "Refraction", "Dispersion", "Total Internal Reflection"], answer: 1, explanation: "Refraction occurs due to changes in light speed between media." },
        { q: "What is the SI unit of electric potential difference (Voltage)?", options: ["Ohm", "Ampere", "Volt", "Watt"], answer: 2, explanation: "Potential difference is measured in Volts (V)." },
        { q: "Which gas causes the greenhouse effect most significantly on Earth?", options: ["Oxygen", "Carbon Dioxide (CO₂)", "Nitrogen", "Hydrogen"], answer: 1, explanation: "CO₂ traps thermal infrared radiation, warming the lower atmosphere." },
        { q: "In human genetics, what sex chromosome pair denotes a female child?", options: ["XY", "XX", "YY", "XO"], answer: 1, explanation: "XX denotes female, while XY denotes male." },
        { q: "Ohm's Law is stated mathematically as:", options: ["V = I / R", "V = IR", "P = VI", "I = VR"], answer: 1, explanation: "Voltage is directly proportional to current (V = IR)." },
        { q: "What is the chemical formula of baking soda?", options: ["Na₂CO₃", "NaHCO₃", "NaOH", "CaCO₃"], answer: 1, explanation: "Sodium hydrogen carbonate (NaHCO₃) is baking soda." }
      ],
      te: [
        { q: "ఆవర్తన పట్టికలో పరమాణు సంఖ్య 1 కలిగిన మూలకం ఏది?", options: ["హీలియం", "హైడ్రోజన్ (H)", "లిథియం", "కార్బన్"], answer: 1, explanation: "హైడ్రోజన్ కేంద్రకంలో ఒక ప్రోటాన్ మాత్రమే ఉంటుంది, దాని పరమాణు సంఖ్య 1." },
        { q: "న్యూటన్ రెండవ చలన నియమం సూత్రం ఏది?", options: ["F = ma", "v = u + at", "E = mc²", "P = mv"], answer: 0, explanation: "బలం = ద్రవ్యరాశి x త్వరణం (F = ma)." },
        { q: "మానవ మూత్రపిండాల నిర్మాణాత్మక, క్రియాత్మక ప్రమాణం ఏది?", options: ["న్యూరాన్", "నెఫ్రాన్ (Nephron)", "వాయుగోణులు", "సూక్ష్మచూషకాలు"], answer: 1, explanation: "నెఫ్రాన్లు రక్తాన్ని వడబోసి వ్యర్థాలను మూత్రం రూపంలో వేరుచేస్తాయి." },
        { q: "దంత వైద్యులు పళ్ళను పెద్దవిగా చూడటానికి ఉపయోగించే దర్పణం ఏది?", options: ["కుంభాకార దర్పణం", "పుటాకార దర్పణం (Concave Mirror)", "సమతల దర్పణం", "స్థూపాకార దర్పణం"], answer: 1, explanation: "పుటాకార దర్పణం దగ్గరగా ఉన్న వస్తువులకు పెద్దదైన నిలువు ప్రతిబింబాన్ని ఇస్తుంది." },
        { q: "కాంతి ఒక యానకం నుండి మరొక యానకంలోకి ప్రవేశించినప్పుడు వంగి ప్రయాణించడాన్ని ఏమంటారు?", options: ["పరావర్తనం", "వక్రీభవనం (Refraction)", "విక్షేపణం", "సంపూర్ణాంతర పరావర్తనం"], answer: 1, explanation: "వేర్వేరు యానకాలలో వేగం మారడం వల్ల కాంతి వంగి ప్రయాణిస్తుంది (వక్రీభవనం)." },
        { q: "విద్యుత్ పొటెన్షియల్ భేదం (వోల్టేజ్) కు SI ప్రమాణం ఏది?", options: ["ఓమ్", "ఆంపియర్", "వోల్ట్ (Volt)", "వాట్"], answer: 2, explanation: "పొటెన్షియల్ భేదానికి SI ప్రమాణం వోల్ట్." },
        { q: "భూమి వేడెక్కడానికి (గ్రీన్‌హౌస్ ప్రభావం) కారణమయ్యే ముఖ్య వాయువు ఏది?", options: ["ఆక్సిజన్", "కార్బన్ డయాక్సైడ్ (CO₂)", "నైట్రోజన్", "హైడ్రోజన్"], answer: 1, explanation: "కార్బన్ డయాక్సైడ్ భూమి నుండి వెలువడే ఉష్ణాన్ని బంధించి వాతావరణాన్ని వేడెక్కిస్తుంది." },
        { q: "మానవులలో ఆడ శిశువును నిర్ధారించే క్రోమోజోముల జత ఏది?", options: ["XY", "XX", "YY", "XO"], answer: 1, explanation: "XX క్రోమోజోములు ఆడ సంతానాన్ని, XY మగ సంతానాన్ని సూచిస్తాయి." },
        { q: "ఓమ్ నియమం గణిత రూపం ఏది?", options: ["V = I / R", "V = IR", "P = VI", "I = VR"], answer: 1, explanation: "స్థిర ఉష్ణోగ్రత వద్ద పొటెన్షియల్ భేదం విద్యుత్ ప్రవాహానికి అనులోమానుపాతంలో ఉంటుంది (V = IR)." },
        { q: "వంట సోడా (Baking Soda) రసాయన ఫార్ములా ఏది?", options: ["Na₂CO₃", "NaHCO₃", "NaOH", "CaCO₃"], answer: 1, explanation: "సోడియం హైడ్రోజన్ కార్బోనేట్ (NaHCO₃) ను వంట సోడా అంటారు." }
      ]
    }
  },
  English: {
    middle: {
      en: [
        { q: "Identify the Action Verb: 'The brave girl climbed the tall mountain.'", options: ["brave", "climbed", "tall", "mountain"], answer: 1, explanation: "'Climbed' indicates the physical action performed." },
        { q: "Convert to Passive: 'Raju wrote a heartfelt poem.'", options: ["A poem is written by Raju.", "A heartfelt poem was written by Raju.", "Raju was writing poem.", "A poem had written Raju."], answer: 1, explanation: "Past tense 'wrote' transforms to 'was written by'." },
        { q: "Choose the correct preposition: 'She has been studying ___ morning.'", options: ["for", "since", "from", "at"], answer: 1, explanation: "'Since' denotes a specific starting point in time." },
        { q: "What is the antonym (opposite) of 'Courageous'?", options: ["Fearless", "Brave", "Cowardly", "Heroic"], answer: 2, explanation: "'Cowardly' means lacking bravery." },
        { q: "Choose the correct spelling:", options: ["Accomodation", "Accommodation", "Acommodation", "Accommadation"], answer: 1, explanation: "Accommodation has double 'c' and double 'm'." },
        { q: "Which sentence shows Subject-Verb Agreement?", options: ["The dogs runs fast.", "The dog run fast.", "The dogs run fast.", "The dog are running."], answer: 2, explanation: "Plural subject 'The dogs' takes base plural verb 'run'." },
        { q: "What type of noun is 'Honesty'?", options: ["Proper Noun", "Abstract Noun", "Collective Noun", "Material Noun"], answer: 1, explanation: "Abstract nouns name qualities or ideas that cannot be touched." },
        { q: "Fill in the blank: 'Neither Priya nor her friends ___ arrived.'", options: ["has", "have", "is", "was"], answer: 1, explanation: "With 'neither... nor', the verb agrees with the closer subject ('friends' = have)." },
        { q: "Identify the figure of speech: 'The classroom was as quiet as a mouse.'", options: ["Metaphor", "Simile", "Personification", "Alliteration"], answer: 1, explanation: "Comparisons using 'as' or 'like' are Similes." },
        { q: "What is the past participle of 'fly'?", options: ["flew", "flied", "flown", "flying"], answer: 2, explanation: "Fly (present) -> Flew (past) -> Flown (past participle)." }
      ],
      te: [
        { q: "ఈ వాక్యంలో క్రియ (Verb) ఏది: 'The brave girl climbed the tall mountain.'", options: ["brave", "climbed", "tall", "mountain"], answer: 1, explanation: "'Climbed' అనేది చేసిన పనిని (ఎక్కడం) సూచిస్తుంది, కాబట్టి ఇది క్రియ." },
        { q: "పాసివ్ వాయిస్‌లోకి మార్చండి: 'Raju wrote a heartfelt poem.'", options: ["A poem is written by Raju.", "A heartfelt poem was written by Raju.", "Raju was writing poem.", "A poem had written Raju."], answer: 1, explanation: "గతకాలం (wrote) కాబట్టి 'was written by Raju' సరైన రూపం." },
        { q: "సరైన Preposition ఎంచుకోండి: 'She has been studying ___ morning.'", options: ["for", "since", "from", "at"], answer: 1, explanation: "ఖచ్చితమైన సమయ ప్రారంభ బిందువును సూచించడానికి 'since' వాడతారు." },
        { q: "'Courageous' (ధైర్యముగల) పదానికి వ్యతిరేక పదం (Antonym) ఏది?", options: ["Fearless", "Brave", "Cowardly (పిరికి)", "Heroic"], answer: 2, explanation: "Courageous అంటే ధైర్యంగల; Cowardly అంటే పిరికి." },
        { q: "సరైన స్పెల్లింగ్ ఉన్న పదం ఏది?", options: ["Accomodation", "Accommodation", "Acommodation", "Accommadation"], answer: 1, explanation: "Accommodation లో రెండు 'c' లు మరియు రెండు 'm' లు ఉంటాయి." },
        { q: "Subject-Verb Agreement సరిగ్గా ఉన్న వాక్యం ఏది?", options: ["The dogs runs fast.", "The dog run fast.", "The dogs run fast.", "The dog are running."], answer: 2, explanation: "బహువచనం 'dogs' కు క్రియ 'run' సరిపోతుంది." },
        { q: "'Honesty' (నిజాయితీ) ఏ రకమైన Noun?", options: ["Proper Noun", "Abstract Noun (భావవాచకం)", "Collective Noun", "Material Noun"], answer: 1, explanation: "కంటికి కనిపించని గుణాలను, భావాలను Abstract Nouns అంటారు." },
        { q: "ఖాళీని పూరించండి: 'Neither Priya nor her friends ___ arrived.'", options: ["has", "have", "is", "was"], answer: 1, explanation: "Neither... nor వచ్చినప్పుడు దగ్గరగా ఉన్న కర్తను బట్టి బహువచనం 'have' వస్తుంది." },
        { q: "'The classroom was as quiet as a mouse' లోని అలంకారం (Figure of Speech) ఏది?", options: ["Metaphor", "Simile (ఉపమాలంకారం)", "Personification", "Alliteration"], answer: 1, explanation: "'As' లేదా 'Like' ఉపయోగించి పోలిక చెబితే దానిని Simile అంటారు." },
        { q: "'Fly' పదానికి Past Participle (V3) రూపం ఏది?", options: ["flew", "flied", "flown", "flying"], answer: 2, explanation: "Fly (V1) -> Flew (V2) -> Flown (V3)." }
      ]
    }
  },
  Telugu: {
    middle: {
      te: [
        { q: "అ, ఇ, ఉ, ఋ లకు అవే అచ్చులు పరమైనప్పుడు వాని దీర్ఘము ఏకాదేశమగు సంధి ఏది?", options: ["గుణ సంధి", "సవర్ణదీర్ఘ సంధి", "యణాదేశ సంధి", "వృద్ధి సంధి"], answer: 1, explanation: "సవర్ణములైన అచ్చులు కలిసినప్పుడు దీర్ఘం రావడం సవర్ణదీర్ఘ సంధి లక్షణం." },
        { q: "'రామాలయము' పదాన్ని విడదీస్తే:", options: ["రామ + ఆలయము", "రామా + లయము", "రామ్ + ఆలయము", "రాముని + ఆలయము"], answer: 0, explanation: "రామ (అ) + ఆలయము (ఆ) = రామాలయము (సవర్ణదీర్ఘ సంధి)." },
        { q: "ప్రథమా విభక్తి ప్రత్యయాలు ఏవి?", options: ["చేతన్, చేన్, తోడన్, తోన్", "కొఱకున్, కై", "డు, ము, వు, లు", "వలనన్, కంటెన్, పట్టి"], answer: 2, explanation: "'డు, ము, వు, లు' ప్రథమా విభక్తి ప్రత్యయాలు." },
        { q: "'విద్యాధనము' ఏ సమాసం?", options: ["ద్వంద్వ సమాసం", "రూపక సమాసం", "ద్విగు సమాసం", "తత్పురుష సమాసం"], answer: 1, explanation: "విద్య అనేడి ధనము - ఉపమాన ఉపమేయాలకు అభేదం చెప్పడం రూపక సమాసం." },
        { q: "'వేమన శతకం' లోని పద్యాలు ఏ ఛందస్సులో ఉంటాయి?", options: ["ఉత్పలమాల", "ఆటవెలది", "తేటగీతి", "కందం"], answer: 1, explanation: "వేమన పద్యాలన్నీ సులభమైన, అందమైన ఆటవెలది ఛందస్సులో సాగుతాయి." },
        { q: "'భానూదయము' లోని సంధి ఏది?", options: ["సవర్ణదీర్ఘ సంధి", "గుణ సంధి", "ఉత్వ సంధి", "రుగాగమ సంధి"], answer: 0, explanation: "భాను (ఉ) + ఉదయము (ఉ) = భానూదయము (ఊ)." },
        { q: "సంఖ్య పూర్వమందు గల సమాసం ఏది?", options: ["ద్విగు సమాసం", "ద్వంద్వ సమాసం", "బహువ్రీహి సమాసం", "కర్మధారయ"], answer: 0, explanation: "సంఖ్యా వాచకం మొదటి పదంగా ఉంటే అది ద్విగు సమాసం (ఉదా: నవరసాలు)." },
        { q: "ఉత్పలమాల పద్య పాదంలో అక్షరాల సంఖ్య ఎంత?", options: ["19", "20", "21", "22"], answer: 1, explanation: "ఉత్పలమాల పద్య పాదంలో భ-ర-న-భ-భ-ర-వ గణాలు కలిగి మొత్తం 20 అక్షరాలు ఉంటాయి." },
        { q: "ఈ క్రింది వానిలో విశేషణ పదం ఏది?", options: ["రవి", "చక్కని (Beautiful)", "బడి", "వెళ్ళాడు"], answer: 1, explanation: "నామవాచకం యొక్క గుణాన్ని తెలిపేది విశేషణం ('చక్కని')." },
        { q: "'సుమతీ శతకం' కర్త ఎవరు?", options: ["వేమన", "బద్దెన", "ధూర్జటి", "పోతన"], answer: 1, explanation: "సుమతీ శతకాన్ని బద్దెన కవి రచించారు." }
      ],
      en: [
        { q: "Which Sandhi rule states that when vowels A, I, U, Ru combine with identical vowels, they lengthen?", options: ["Guna Sandhi", "Savarnadeergha Sandhi", "Yanadesha Sandhi", "Vriddhi Sandhi"], answer: 1, explanation: "Savarnadeergha Sandhi results in lengthened vowels when identical vowels combine." },
        { q: "Split the compound word 'Ramalayamu':", options: ["Rama + Alayamu", "Ramaa + Layamu", "Ram + Alayamu", "Ramuni + Alayamu"], answer: 0, explanation: "Rama (A) + Alayamu (Aa) = Ramalayamu (Savarnadeergha Sandhi)." },
        { q: "What are the Telugu Prathama Vibhakthi affixes?", options: ["Chetan, Chen", "Korakun, Kai", "Du, Mu, Vu, Lu", "Valanan, Kante"], answer: 2, explanation: "'Du, Mu, Vu, Lu' are the primary nominative case markers in Telugu." },
        { q: "What compound type is 'Vidyadhanamu' (Vidya anedi dhanamu)?", options: ["Dvandva", "Rupaka Samasam", "Dvigu", "Tatpurusha"], answer: 1, explanation: "Rupaka samasam identifies the metaphor as non-distinct from object." },
        { q: "Which poetic meter did Yogi Vemana use for his moral verses?", options: ["Utpalamala", "Ataveladi", "Tetageeti", "Kandam"], answer: 1, explanation: "Vemana composed his verses in the melodic Ataveladi meter." },
        { q: "Identify the sandhi in 'Bhanudayamu':", options: ["Savarnadeergha Sandhi", "Guna Sandhi", "Utva Sandhi", "Rugagama Sandhi"], answer: 0, explanation: "Bhanu (U) + Udayamu (U) = Bhanudayamu (Oo)." },
        { q: "Which Telugu Samasam has a numerical prefix?", options: ["Dvigu Samasam", "Dvandva Samasam", "Bahuvrihi", "Karmadharaya"], answer: 0, explanation: "Dvigu samasam always features a number prefix (e.g. Navarasalu = 9 rasas)." },
        { q: "How many letters are in one line of an Utpalamala poem?", options: ["19", "20", "21", "22"], answer: 1, explanation: "An Utpalamala verse line contains exactly 20 syllables." },
        { q: "Identify the Adjective (Visheshanam) among: Ravi, Chakkani, Badi, Vellaadu:", options: ["Ravi", "Chakkani (Beautiful)", "Badi (School)", "Vellaadu (Went)"], answer: 1, explanation: "'Chakkani' describes a quality, making it an adjective." },
        { q: "Who authored the famous moral collection 'Sumati Shatakam'?", options: ["Vemana", "Baddena", "Dhurjati", "Pothana"], answer: 1, explanation: "Baddena poet authored Sumati Shatakam." }
      ]
    }
  },
  "Social Studies": {
    middle: {
      en: [
        { q: "What is the outermost solid crust of the Earth called?", options: ["Mantle", "Crust (Lithosphere)", "Outer Core", "Inner Core"], answer: 1, explanation: "The Earth's crust is the thin outer shell of solid rock we live upon." },
        { q: "Who is celebrated as the Chief Architect of the Indian Constitution?", options: ["Mahatma Gandhi", "Dr. B.R. Ambedkar", "Jawaharlal Nehru", "Sardar Patel"], answer: 1, explanation: "Dr. B.R. Ambedkar was the Chairman of the Drafting Committee." },
        { q: "Which ancient civilization built the Great Bath at Mohenjo-daro?", options: ["Mesopotamian", "Indus Valley Civilization", "Egyptian", "Roman"], answer: 1, explanation: "The planned Harappan Indus Valley civilization constructed the Great Bath." },
        { q: "Which is the highest mountain peak in India?", options: ["Mount Everest", "Kanchenjunga", "K2", "Nanda Devi"], answer: 1, explanation: "Kanchenjunga (8,586 m) in Sikkim is the highest peak in India." },
        { q: "How many Fundamental Rights are guaranteed by the Indian Constitution?", options: ["5", "6", "7", "10"], answer: 1, explanation: "The Constitution provides 6 Fundamental Rights to Indian citizens." },
        { q: "What is the imaginary line dividing Earth into Northern and Southern Hemispheres?", options: ["Tropic of Cancer", "Equator (0° Latitude)", "Prime Meridian", "Tropic of Capricorn"], answer: 1, explanation: "The Equator at 0° divides the globe into northern and southern halves." },
        { q: "Which river is considered the longest river originating within peninsular India?", options: ["Krishna", "Godavari", "Cauvery", "Narmada"], answer: 1, explanation: "The Godavari (Dakshin Ganga) is peninsular India's longest river." },
        { q: "In which year did India gain Independence from British rule?", options: ["1942", "1947", "1950", "1952"], answer: 1, explanation: "India achieved independence on August 15, 1947." },
        { q: "Which planet in our solar system is known as the Red Planet?", options: ["Venus", "Mars", "Saturn", "Mercury"], answer: 1, explanation: "Mars appears reddish due to iron oxide rust on its surface." },
        { q: "The Right to Education (RTE) Act makes elementary education free for children aged:", options: ["3 to 10", "6 to 14", "5 to 18", "6 to 12"], answer: 1, explanation: "RTE guarantees free compulsory schooling for children aged 6 to 14 years." }
      ],
      te: [
        { q: "భూమి యొక్క అతి వెలుపలి గట్టి పొరను ఏమని పిలుస్తారు?", options: ["భూప్రవారం (Mantle)", "భూపటలం (Crust)", "బయటి కేంద్రం", "లోపలి కేంద్రం"], answer: 1, explanation: "మనం నివసించే భూమి యొక్క పై పొరను భూపటలం అంటారు." },
        { q: "భారత రాజ్యాంగ ప్రధాన నిర్మాతగా ఎవరిని గౌరవిస్తాము?", options: ["మహాత్మా గాంధీ", "డాక్టర్ బి.ఆర్. అంబేద్కర్", "జవహర్‌లాల్ నెహ్రూ", "సర్దార్ పటేల్"], answer: 1, explanation: "డాక్టర్ బి.ఆర్. అంబేద్కర్ రాజ్యాంగ ముసాయిదా కమిటీ చైర్మన్‌గా వ్యవహరించారు." },
        { q: "మొహంజొదారో వద్ద ప్రసిద్ధ 'మహా స్నానవాటిక' (Great Bath) ను నిర్మించిన నాగరికత ఏది?", options: ["మెసపటోమియా", "సింధు లోయ నాగరికత", "ఈజిప్ట్", "రోమన్"], answer: 1, explanation: "సింధు నాగరికత ప్రజలు అద్భుతమైన పట్టణ ప్రణాళికతో మహా స్నానవాటికను నిర్మించారు." },
        { q: "భారతదేశంలో ఉన్న అత్యంత ఎత్తైన పర్వత శిఖరం ఏది?", options: ["ఎవరెస్ట్ శిఖరం", "కాంచన్‌జంగా (Kanchenjunga)", "నందాదేవి", "అన్నపూర్ణ"], answer: 1, explanation: "సిక్కింలో ఉన్న కాంచన్‌జంగా (8,586 మీ) భారతదేశంలో అత్యంత ఎత్తైన శిఖరం." },
        { q: "భారత రాజ్యాంగం పౌరులకు ఎన్ని ప్రాథమిక హక్కులను ప్రసాదించింది?", options: ["5", "6", "7", "10"], answer: 1, explanation: "భారత రాజ్యాంగం ప్రస్తుతం పౌరులకు 6 ప్రాథమిక హక్కులను కల్పిస్తోంది." },
        { q: "భూమిని ఉత్తర, దక్షిణ అర్ధగోళాలుగా విభజించే ఊహాత్మక రేఖ ఏది?", options: ["కర్కట రేఖ", "భూమధ్య రేఖ (0° అక్షాంశం)", "గ్రీనిచ్ రేఖ", "మకర రేఖ"], answer: 1, explanation: "0° అక్షాంశమైన భూమధ్య రేఖ భూమిని రెండు సమాన అర్ధగోళాలుగా విభజిస్తుంది." },
        { q: "దక్షిణ భారతదేశంలో ప్రవహించే అత్యంత పొడవైన నది ఏది?", options: ["కృష్ణా నది", "గోదావరి నది (దక్షిణ గంగ)", "కావేరి", "నర్మద"], answer: 1, explanation: "గోదావరి నది ద్వీపకల్ప భారతదేశంలో అత్యంత పొడవైన నది." },
        { q: "భారతదేశానికి బ్రిటిష్ పాలన నుండి ఏ సంవత్సరంలో స్వాతంత్ర్యం వచ్చింది?", options: ["1942", "1947 ఆగస్టు 15", "1950 జనవరి 26", "1952"], answer: 1, explanation: "1947 ఆగస్టు 15 న భారతదేశానికి స్వాతంత్ర్యం లభించింది." },
        { q: "సౌర కుటుంబంలో 'ఎరుపు గ్రహం' (Red Planet) అని దేనిని పిలుస్తారు?", options: ["శుక్రుడు", "అంగారకుడు (Mars)", "శని", "బుధుడు"], answer: 1, explanation: "అంగారక గ్రహం ఉపరితలంపై ఐరన్ ఆక్సైడ్ అధికంగా ఉండటం వల్ల ఎర్రగా కనిపిస్తుంది." },
        { q: "ఉచిత నిర్బంధ విద్యా హక్కు చట్టం (RTE) ఏ వయస్సు పిల్లలకు వర్తిస్తుంది?", options: ["3 నుండి 10 సం.", "6 నుండి 14 సంవత్సరాలు", "5 నుండి 18 సం.", "6 నుండి 12 సం."], answer: 1, explanation: "6 నుండి 14 సంవత్సరాల వయస్సు గల బాలబాలికలందరికీ ఉచిత విద్య చట్టబద్ధమైన హక్కు." }
      ]
    }
  }
};

/* ==========================================================================
   AI SMART QUIZ ENGINE
   ========================================================================== */
const QuizEngine = {
  config: {
    grade: 8,
    subject: 'Mathematics',
    difficulty: 'Easy'
  },
  questions: [],
  currentIndex: 0,
  userAnswers: [],
  timerSeconds: 600,
  timerInterval: null,
  startTime: null,

  init() {
    const savedGrade = StorageManager.getGrade();
    this.config.grade = savedGrade;
    this.updateConfigGradeUI(savedGrade);
    this.renderHistory();
    this.updateTotalCompletedCounter();
  },

  setConfigGrade(grade) {
    this.config.grade = parseInt(grade, 10);
    this.updateConfigGradeUI(this.config.grade);
    App.selectGrade(this.config.grade, true);
  },

  updateConfigGradeUI(grade) {
    document.querySelectorAll('.quiz-class-btn').forEach(btn => {
      if (parseInt(btn.getAttribute('data-grade'), 10) === grade) btn.classList.add('active');
      else btn.classList.remove('active');
    });
  },

  setConfigSubject(sub) {
    this.config.subject = sub;
    document.querySelectorAll('.quiz-sub-choice').forEach(card => {
      if (card.getAttribute('data-subject') === sub) card.classList.add('active');
      else card.classList.remove('active');
    });
  },

  setConfigDifficulty(diff) {
    this.config.difficulty = diff;
    document.querySelectorAll('.diff-btn').forEach(btn => {
      if (btn.getAttribute('data-diff') === diff) btn.classList.add('active');
      else btn.classList.remove('active');
    });
  },

  getQuestionsFor(grade, subject, diff, lang) {
    const isTe = lang === 'te';
    let stage = 'middle';
    if (grade <= 2) stage = 'primary';
    else if (grade <= 5) stage = 'elementary';
    else if (grade <= 8) stage = 'middle';
    else stage = 'secondary';

    const subBank = QUIZ_QUESTION_BANK[subject] || QUIZ_QUESTION_BANK['Mathematics'];
    let stageBank = subBank[stage] || subBank['middle'] || subBank['secondary'] || subBank['elementary'] || subBank['primary'];
    
    // Fallback if specific stage not defined for this subject
    if (!stageBank) {
      const keys = Object.keys(subBank);
      stageBank = subBank[keys[0]];
    }

    let qList = isTe ? stageBank.te : stageBank.en;
    if (!qList || qList.length === 0) {
      qList = stageBank.en || stageBank.te;
    }

    // Ensure array of exactly 10 questions
    const finalQuestions = [...qList];
    while (finalQuestions.length < 10) {
      const clone = { ...qList[finalQuestions.length % qList.length] };
      finalQuestions.push(clone);
    }
    return finalQuestions.slice(0, 10);
  },

  startQuiz() {
    const lang = StorageManager.getLang();
    this.questions = this.getQuestionsFor(this.config.grade, this.config.subject, this.config.difficulty, lang);
    this.currentIndex = 0;
    this.userAnswers = new Array(this.questions.length).fill(null);
    this.timerSeconds = 600; // 10 minutes
    this.startTime = Date.now();

    this.showSubview('active');

    const activeBadge = document.getElementById('active-quiz-badge');
    const diffBadge = document.getElementById('active-diff-badge');
    if (activeBadge) activeBadge.textContent = `Class ${this.config.grade} • ${this.config.subject}`;
    if (diffBadge) diffBadge.textContent = `${this.config.difficulty} Level`;

    this.renderPillsStrip();
    this.renderQuestion(0);
    this.startTimer();
  },

  showSubview(viewName) {
    const setupV = document.getElementById('quiz-setup-view');
    const activeV = document.getElementById('quiz-active-view');
    const resultsV = document.getElementById('quiz-results-view');
    if (setupV) setupV.style.display = viewName === 'setup' ? 'block' : 'none';
    if (activeV) activeV.style.display = viewName === 'active' ? 'block' : 'none';
    if (resultsV) resultsV.style.display = viewName === 'results' ? 'block' : 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  renderPillsStrip() {
    const container = document.getElementById('quiz-question-pills-strip');
    if (!container) return;
    container.innerHTML = this.questions.map((_, idx) => `
      <button type="button" class="q-pill-btn ${idx === 0 ? 'current' : ''}" id="q-pill-${idx}" onclick="QuizEngine.jumpToQuestion(${idx})">
        ${idx + 1}
      </button>
    `).join('');
  },

  renderQuestion(idx) {
    this.currentIndex = idx;
    const q = this.questions[idx];
    if (!q) return;

    const counterLbl = document.getElementById('quiz-q-counter-lbl');
    const percentLbl = document.getElementById('quiz-progress-percent-lbl');
    const fillBar = document.getElementById('quiz-progress-bar-fill');
    const qNumTag = document.getElementById('quiz-current-q-num');
    const qText = document.getElementById('quiz-current-q-text');

    if (counterLbl) counterLbl.textContent = `Question ${idx + 1} of ${this.questions.length}`;
    const pct = Math.round(((idx + 1) / this.questions.length) * 100);
    if (percentLbl) percentLbl.textContent = `${pct}% Complete`;
    if (fillBar) fillBar.style.width = `${pct}%`;
    if (qNumTag) qNumTag.textContent = `Question ${idx + 1}`;
    if (qText) qText.textContent = q.q;

    const optContainer = document.getElementById('quiz-options-container');
    const letters = ['A', 'B', 'C', 'D'];
    if (optContainer) {
      optContainer.innerHTML = q.options.map((opt, oIdx) => {
        const isSelected = this.userAnswers[idx] === oIdx;
        return `
          <div class="quiz-option-card ${isSelected ? 'selected' : ''}" onclick="QuizEngine.selectOption(${oIdx})">
            <span class="option-letter-badge">${letters[oIdx]}</span>
            <span>${opt}</span>
          </div>
        `;
      }).join('');
    }

    const prevBtn = document.getElementById('quiz-prev-btn');
    const nextBtn = document.getElementById('quiz-next-btn');
    if (prevBtn) prevBtn.disabled = idx === 0;
    if (nextBtn) {
      if (idx === this.questions.length - 1) {
        nextBtn.innerHTML = `Submit Quiz 🏆`;
      } else {
        nextBtn.innerHTML = `Next Question →`;
      }
    }

    this.questions.forEach((_, pIdx) => {
      const pill = document.getElementById(`q-pill-${pIdx}`);
      if (!pill) return;
      pill.className = "q-pill-btn";
      if (this.userAnswers[pIdx] !== null) pill.classList.add('answered');
      if (pIdx === idx) pill.classList.add('current');
    });
  },

  selectOption(optIdx) {
    this.userAnswers[this.currentIndex] = optIdx;
    this.renderQuestion(this.currentIndex);
  },

  nextQuestion() {
    if (this.currentIndex < this.questions.length - 1) {
      this.renderQuestion(this.currentIndex + 1);
    } else {
      const unanswered = this.userAnswers.filter(a => a === null).length;
      if (unanswered > 0) {
        if (!confirm(`You have ${unanswered} unanswered question(s). Do you still want to submit the quiz?`)) {
          return;
        }
      }
      this.submitQuiz();
    }
  },

  prevQuestion() {
    if (this.currentIndex > 0) {
      this.renderQuestion(this.currentIndex - 1);
    }
  },

  jumpToQuestion(idx) {
    if (idx >= 0 && idx < this.questions.length) {
      this.renderQuestion(idx);
    }
  },

  startTimer() {
    this.stopTimer();
    const timerElem = document.getElementById('quiz-countdown-timer');
    const timerPill = document.getElementById('quiz-timer-pill');

    const updateUI = () => {
      const mins = Math.floor(this.timerSeconds / 60);
      const secs = this.timerSeconds % 60;
      if (timerElem) {
        timerElem.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      }
      if (timerPill) {
        if (this.timerSeconds <= 120) timerPill.classList.add('warning');
        else timerPill.classList.remove('warning');
      }
    };

    updateUI();

    this.timerInterval = setInterval(() => {
      this.timerSeconds--;
      updateUI();
      if (this.timerSeconds <= 0) {
        this.stopTimer();
        App.showToast("Time is up! Submitting quiz automatically ⏰", "⚠️");
        this.submitQuiz();
      }
    }, 1000);
  },

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  },

  confirmQuitQuiz() {
    if (confirm("Are you sure you want to quit this quiz? Your current progress will not be saved.")) {
      this.stopTimer();
      this.showSubview('setup');
    }
  },

  submitQuiz() {
    this.stopTimer();
    const elapsedSeconds = Math.max(1, Math.round((Date.now() - this.startTime) / 1000));
    const mins = Math.floor(elapsedSeconds / 60);
    const secs = elapsedSeconds % 60;
    const timeSpentStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

    let score = 0;
    this.questions.forEach((q, idx) => {
      if (this.userAnswers[idx] === q.answer) score++;
    });

    const total = this.questions.length;
    const percentage = Math.round((score / total) * 100);

    const record = {
      id: Date.now(),
      grade: this.config.grade,
      subject: this.config.subject,
      difficulty: this.config.difficulty,
      score: score,
      total: total,
      percentage: percentage,
      timeSpent: timeSpentStr,
      date: new Date().toLocaleDateString()
    };

    StorageManager.saveQuizAttempt(record);
    StorageManager.addRecent(
      `${this.config.subject} (Class ${this.config.grade}) Quiz`,
      "AI Quiz Test",
      this.config.subject,
      `Score: ${score}/${total} (${percentage}%)`
    );

    this.renderResults(record);
    this.renderHistory();
    this.updateTotalCompletedCounter();
    App.renderDashboardData();
    if (typeof AnalyticsEngine !== 'undefined') {
      AnalyticsEngine.render();
    }
  },

  renderResults(record) {
    this.showSubview('results');

    const scoreDisplay = document.getElementById('results-score-display');
    const percentDisplay = document.getElementById('results-percent-display');
    const gradeTag = document.getElementById('results-grade-tag');
    const title = document.getElementById('results-feedback-title');
    const desc = document.getElementById('results-feedback-desc');
    const correctCount = document.getElementById('results-correct-count');
    const incorrectCount = document.getElementById('results-incorrect-count');
    const timeSpent = document.getElementById('results-time-spent');

    if (scoreDisplay) scoreDisplay.textContent = `${record.score}/${record.total}`;
    if (percentDisplay) percentDisplay.textContent = `${record.percentage}%`;
    if (correctCount) correctCount.textContent = record.score;
    if (incorrectCount) incorrectCount.textContent = record.total - record.score;
    if (timeSpent) timeSpent.textContent = record.timeSpent;

    const isTe = StorageManager.getLang() === 'te';

    if (record.percentage >= 90) {
      if (gradeTag) gradeTag.textContent = isTe ? "గ్రేడ్ A+ • అద్భుతం!" : "Grade A+ • Outstanding!";
      if (title) title.textContent = isTe ? "అమోఘమైన ప్రతిభ! 🌟" : "Outstanding Mastery! 🌟";
      if (desc) desc.textContent = isTe
        ? "మీరు ఈ సబ్జెక్ట్‌లోని కాన్సెప్ట్‌లపై పూర్తి పట్టు సాధించారు. ఇదే ఉత్సాహంతో బోర్డ్ పరీక్షల్లో టాప్ ర్యాంక్ సాధించండి!"
        : "You have displayed exceptional conceptual mastery. Keep up this momentum for school exams!";
    } else if (record.percentage >= 70) {
      if (gradeTag) gradeTag.textContent = isTe ? "గ్రేడ్ A • చాలా మంచి ప్రయత్నం!" : "Grade A • Very Good!";
      if (title) title.textContent = isTe ? "చాలా మంచి స్కోరు! 👏" : "Great Performance! 👏";
      if (desc) desc.textContent = isTe
        ? "మీ అవగాహన చాలా బాగుంది. కింద ఉన్న తప్పులను పరిశీలించి మరిన్ని మార్కులు సాధించండి."
        : "Solid understanding across topics! Review the few questions below to turn them into your strengths.";
    } else {
      if (gradeTag) gradeTag.textContent = isTe ? "గ్రేడ్ B • అభ్యాసం అవసరం" : "Grade B • Needs Practice";
      if (title) title.textContent = isTe ? "మరింత సాధన చేయండి! 📚" : "Keep Practicing! 📚";
      if (desc) desc.textContent = isTe
        ? "కొన్ని అంశాలలో సందేహాలు ఉన్నాయి. అనన్య మేడమ్ (AI Teacher) ని అడిగి సందేహాలు నివృత్తి చేసుకోండి!"
        : "Some fundamental concepts need revision. Ask Ananya Ma'am (AI Teacher) to explain the weak areas below!";
    }

    const reviewContainer = document.getElementById('quiz-review-items-container');
    const letters = ['A', 'B', 'C', 'D'];
    if (reviewContainer) {
      reviewContainer.innerHTML = this.questions.map((q, idx) => {
        const userChoice = this.userAnswers[idx];
        const isCorrect = userChoice === q.answer;
        return `
          <div class="review-q-card ${isCorrect ? 'correct' : 'incorrect'}">
            <div class="review-q-header">
              <span class="badge ${isCorrect ? 'badge-green' : 'badge-danger'}">
                ${isCorrect ? '✓ Correct' : '✕ Incorrect'}
              </span>
              <span style="font-size: 0.82rem; font-weight: 700; color: var(--color-text-muted);">
                Question ${idx + 1}
              </span>
            </div>
            <div class="review-q-title">${q.q}</div>
            
            <div class="review-options-list">
              ${q.options.map((opt, oIdx) => {
                let rowClass = "review-option-row";
                if (oIdx === q.answer) rowClass += " correct-choice";
                else if (oIdx === userChoice && !isCorrect) rowClass += " wrong-choice";
                return `
                  <div class="${rowClass}">
                    <strong>${letters[oIdx]}.</strong>
                    <span>${opt}</span>
                    ${oIdx === q.answer ? '<span style="margin-left: auto;">✓ (Correct Answer)</span>' : ''}
                    ${oIdx === userChoice && !isCorrect ? '<span style="margin-left: auto;">(Your Choice)</span>' : ''}
                  </div>
                `;
              }).join('')}
            </div>

            <div class="review-explanation-box">
              <strong>💡 ${isTe ? 'అనన్య మేడమ్ వివరణ (Explanation):' : 'AI Teacher Explanation:'}</strong>
              ${q.explanation}
            </div>
          </div>
        `;
      }).join('');
    }
  },

  retakeQuiz() {
    this.startQuiz();
  },

  returnToSetup() {
    this.showSubview('setup');
    this.renderHistory();
  },

  askAITeacherAboutWeakTopics() {
    const wrongQuestions = [];
    this.questions.forEach((q, idx) => {
      if (this.userAnswers[idx] !== q.answer) {
        wrongQuestions.push(`Q: "${q.q}"`);
      }
    });

    const isTe = StorageManager.getLang() === 'te';
    let prompt = "";
    if (wrongQuestions.length > 0) {
      prompt = isTe
        ? `అనన్య మేడమ్! నేను రాసిన ${this.config.subject} క్విజ్‌లో నాకు ఈ క్రింది ప్రశ్నలలో తప్పులు వచ్చాయి. దయచేసి నాకు వీటిని సులభమైన ఉదాహరణలతో దశలవారీగా నేర్పించండి:
` + wrongQuestions.slice(0, 3).join("\n")
        : `Ananya Ma'am, in my recent ${this.config.subject} quiz I struggled with these questions. Please teach me the underlying concepts step-by-step with simple daily examples:
` + wrongQuestions.slice(0, 3).join("\n");
    } else {
      prompt = isTe
        ? `అనన్య మేడమ్! నేను తరగతి ${this.config.grade} ${this.config.subject} క్విజ్‌లో 100% స్కోర్ సాధించాను. నాకు మరింత లోతైన కాన్సెప్ట్‌ను వివరించండి.`
        : `Ananya Ma'am, I scored 100% in my Class ${this.config.grade} ${this.config.subject} quiz! Please teach me an advanced concept for my next level.`;
    }

    App.navigate('chat');
    ChatEngine.selectSubject(this.config.subject);
    ChatEngine.askSuggestedQuestion(prompt);
  },

  renderHistory() {
    const container = document.getElementById('quiz-history-container');
    if (!container) return;

    const history = StorageManager.getQuizHistory();
    if (history.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 1.5rem; color: var(--color-text-muted); font-size: 0.85rem;">
          No quizzes taken yet. Start your first quiz above! 🚀
        </div>
      `;
      return;
    }

    container.innerHTML = history.slice(0, 6).map(h => `
      <div class="quiz-history-item">
        <div>
          <div style="font-weight: 750;">Class ${h.grade} • ${h.subject}</div>
          <div style="font-size: 0.74rem; color: var(--color-text-muted);">${h.date} • ${h.timeSpent || '03:00'} • ${h.difficulty}</div>
        </div>
        <div style="text-align: right;">
          <span class="badge ${h.percentage >= 70 ? 'badge-green' : 'badge-danger'}" style="font-size: 0.78rem;">
            ${h.score}/${h.total} (${h.percentage}%)
          </span>
        </div>
      </div>
    `).join('');
  },

  clearHistory() {
    if (confirm("Are you sure you want to clear your past quiz history?")) {
      StorageManager.clearQuizHistory();
      this.renderHistory();
      this.updateTotalCompletedCounter();
      App.renderDashboardData();
      App.showToast("Quiz history cleared.", "🗑️");
    }
  },

  updateTotalCompletedCounter() {
    const totalTakenLbl = document.getElementById('quiz-total-taken-lbl');
    const history = StorageManager.getQuizHistory();
    if (totalTakenLbl) totalTakenLbl.textContent = history.length;
  }
};

function explainLessonSentenceBySentence(query, grade, lang, subject) {
  const isTe = lang === 'te';
  // Check if user pasted a multi-sentence passage after a colon or directly
  const cleaned = String(query || '')
    .replace(/^(read each sentence.*?:|explain sentence by sentence.*?:|ప్రతి వాక్యాన్ని.*?:)/i, '')
    .trim();
  const pastedSentences = VoiceAssistant.splitCombinedSentences(cleaned)
    .map(s => s.trim())
    .filter(s => s.length > 10 && !/read each sentence|one by one|explain simply|ప్రతి వాక్యాన్ని|ఒక్కొక్కటిగా/i.test(s));

  let pairs = [];
  if (pastedSentences.length >= 2) {
    pairs = pastedSentences.slice(0, 6).map((s, idx) => ({
      s,
      exp: isTe
        ? `సులభంగా చెప్పాలంటే, ${idx + 1}వ వాక్యం చెబుతున్న ముఖ్యమైన విషయం ఏమిటంటే — ${s.replace(/[.!?।]$/, '')} అని అర్థం.`
        : `In simple words, sentence ${idx + 1} means that ${s.charAt(0).toLowerCase() + s.slice(1).replace(/[.!?]$/, '')}, helping us understand the main idea step by step.`
    }));
  } else {
    // Provide a tailored class & subject mini-lesson explained sentence by sentence
    pairs = isTe
      ? [
          {
            s: `మొక్కల ఆకులు సూర్యకాంతి సహాయంతో తమ ఆహారాన్ని స్వయంగా తయారు చేసుకుంటాయి.`,
            exp: `ఆకుపచ్చని ఆకు ఒక చిన్న వంటగదిలా పనిచేసి మొక్కకు శక్తినిచ్చే ఆహారాన్ని వండుతుంది.`
          },
          {
            s: `వేర్లు నేలలోని నీటిని పీల్చుకుని కాండం ద్వారా ఆకులకు అందిస్తాయి.`,
            exp: `మనం స్ట్రాతో నీరు తాగినట్లుగా, మొక్క వేర్లు మట్టిలోని నీటిని పైకి లాగుతాయి.`
          },
          {
            s: `ఆహారం తయారు చేసేటప్పుడు మొక్కలు మన శ్వాసకు అవసరమైన ఆక్సిజన్‌ను విడుదల చేస్తాయి.`,
            exp: `అందుకే చెట్లు పెంచడం వల్ల మనకు స్వచ్ఛమైన గాలి మరియు ఆరోగ్యం లభిస్తాయి.`
          }
        ]
      : [
          {
            s: `Green leaves use sunlight to prepare food for the plant.`,
            exp: `Think of every green leaf like a tiny solar-powered kitchen cooking meals for the plant.`
          },
          {
            s: `Roots absorb water from the soil and send it up through the stem.`,
            exp: `Just like a drinking straw pulls water upward, roots carry water to the leaves.`
          },
          {
            s: `While making food, plants release fresh oxygen into the air.`,
            exp: `That is why growing trees keeps the air fresh and healthy for all living beings.`
          }
        ];
  }

  const header = isTe
    ? `నమస్కారం! ${grade}వ తరగతి పాఠాన్ని వాక్యం వారీగా చదివి సులభంగా వివరిస్తున్నాను:`
    : `Hello! Let us read this Class ${grade} ${subject} lesson one sentence at a time and understand each part simply:`;

  const body = pairs
    .map((p, i) =>
      isTe
        ? `వాక్యం ${i + 1}: ${p.s}\nసులభ వివరణ ${i + 1}: ${p.exp}`
        : `Sentence ${i + 1}: ${p.s}\nSimple Explanation ${i + 1}: ${p.exp}`
    )
    .join('\n\n');

  const footer = isTe
    ? `మీరు మరేదైనా పాఠం పేరాను ఇక్కడ పేస్ట్ చేస్తే దానిని కూడా వాక్యం వారీగా చదివి వివరిస్తాను!`
    : `Paste any paragraph from your textbook here anytime, and I will read and explain it sentence by sentence!`;

  return `${header}\n\n${body}\n\n${footer}`;
}

function generateLocalOfflinePedagogicalAnswer(query, grade, lang, subject = "Mathematics") {
  const isTe = lang === 'te';
  const isFixedHi = (subject === "Hindi" || /[\u0900-\u097F]/.test(query)) && Number(grade) >= 6 && Number(grade) <= 10;
  const qLower = query.toLowerCase();

  if (isFixedHi) {
    return `नमस्ते! कक्षा ${grade} हिन्दी (द्वितीय भाषा) — "${query}" की सरल व्याख्या:

1. मुख्य भाव एवं व्याकरण बिंदु:
पाठ्यपुस्तक के पाठ को ध्यान से पढ़ने पर शब्दार्थ, भावार्थ, संज्ञा-सर्वनाम-विशेषण, मुहावरे तथा वाक्य-रचना की स्पष्ट समझ विकसित होती है।

2. सरल उदाहरण:
• पाठ के मुख्य अनुच्छेद या पद्यांश का अर्थ अपने सरल शब्दों में लिखें।
• किसी एक नए शब्द का वाक्य में प्रयोग कीजिए (जैसे: परिश्रम — परिश्रम करने वाले विद्यार्थी सदैव सफल होते हैं)।

3. अभ्यास सुझाव:
पाठ से जुड़े दो प्रश्नोत्तर और विलोम/पर्यायवाची शब्दों का अभ्यास अवश्य करें।`;
  }

  if (
    qLower.includes("each sentence") ||
    qLower.includes("sentence by sentence") ||
    qLower.includes("step by step") ||
    qLower.includes("step-by-step") ||
    qLower.includes("one by one") ||
    qLower.includes("ప్రతి వాక్యాన్ని") ||
    qLower.includes("దశలవారీగా") ||
    qLower.includes("ఒక్కొక్కటిగా")
  ) {
    return explainLessonSentenceBySentence(query, grade, lang, subject);
  }

  // Science: Photosynthesis
  if (qLower.includes("photosynthesis") || qLower.includes("కిరణజన్య")) {
    return isTe
      ? `నమస్కారం! ${grade}వ తరగతి సైన్స్: కిరణజన్య సంయోగక్రియ వివరణ:

1. భావన:
మొక్కలు తమ ఆహారాన్ని తామే స్వయంగా తయారుచేసుకునే అద్భుతమైన సహజ ప్రక్రియే కిరణజన్య సంయోగక్రియ.

2. నిజ జీవిత ఉదాహరణ:
ఆకు ఒక చిన్న వంటగది లాంటిది. సూర్యుని ఎండ పొయ్యి మంటలా, నేలలోని నీరు మరియు గాలిలోని కార్బన్ డయాక్సైడ్ వంట పదార్థాల్లా పనిచేస్తాయి.

3. ప్రక్రియ ఫలితం:
సూర్యకాంతి సమక్షంలో నీరు మరియు కార్బన్ డయాక్సైడ్ కలిసి గ్లూకోజ్ అనే ఆహారం మరియు ఆక్సిజన్ వాయువు తయారవుతాయి.

4. అవగాహన ప్రశ్న:
మొక్కలు మన శ్వాస కోసం విడుదల చేసే అత్యంత ముఖ్యమైన వాయువు ఏది?`
      : `Hello! Here is Photosynthesis explained step-by-step for Class ${grade}:

1. The Concept:
Green plants synthesize food (glucose) and release oxygen using sunlight, water, and atmospheric carbon dioxide.

2. Real-World Analogy:
Think of every green leaf as a mini kitchen that uses sunlight energy to prepare nutritious food.

3. Chemical Formula:
6CO₂ + 6H₂O + Sunlight → C₆H₁₂O₆ + 6O₂.

4. Comprehension Check:
What essential gas do plants release during photosynthesis for humans to breathe?`;
  }

  if (subject === "Physics" || /\bphysics\b|\bgravity\b|\bforce\b|\bmotion\b|\brefraction\b|\breflection\b|\bspeed\b/.test(qLower)) {
    return isTe
      ? `నమస్కారం! ${grade}వ తరగతి భౌతిక శాస్త్రం లోని "${query}" గురించి సులభంగా తెలుసుకుందాం.

1. భావన:
భౌతిక శాస్త్రం చలనం, బలాలు, కాంతి మరియు శక్తి ఎలా పనిచేస్తాయో వివరిస్తుంది.

2. నిజ జీవిత ఉదాహరణ:
సైకిల్ తొక్కేటప్పుడు పాదాల బలం చక్రాలను కదిలిస్తుంది; బ్రేకులు వేసినప్పుడు ఘర్షణ బలం సైకిల్‌ను ఆపుతుంది.

3. ఆలోచించండి:
వాలుపై బంతి మరింత వేగంగా ఎందుకు దొర్లుతుంది? గురుత్వాకర్షణ బలం దానిని కిందికి లాగుతుంది.

4. మీరు ప్రయత్నించండి:
మీ చుట్టూ కనిపించే మరొక బలాన్ని గుర్తించగలరా?`
      : `Hello! Let’s explore Class ${grade} Physics: “${query}”.

1. The idea: Physics helps explain motion, forces, light, and energy.
2. Everyday example: Pedalling pushes a bicycle forward. When you brake, friction between the brake pads and wheel slows it down.
3. Think about it: Why does a ball roll faster down a slope? Gravity pulls it downhill.
4. Your turn: Can you spot another force at work around you?`;
  }

  if (subject === "Chemistry" || /\bchemistry\b|\batom\b|\bmolecule\b|\bmixture\b|\bchemical reaction\b/.test(qLower)) {
    return isTe
      ? `నమస్కారం! ${grade}వ తరగతి రసాయన శాస్త్రం లోని "${query}" గురించి చూద్దాం.

1. భావన:
రసాయన శాస్త్రం పదార్థాలు దేనితో తయారయ్యాయి, అవి ఎలా మారతాయి అనే విషయాలను వివరిస్తుంది.

2. నిజ జీవిత ఉదాహరణ:
నీటిలో చక్కెర కలిపితే అది కరిగి మిశ్రమం అవుతుంది. నీటిని ఆవిరి చేస్తే చక్కెరను తిరిగి వేరు చేయవచ్చు.

3. గుర్తుంచుకోండి:
కొత్త పదార్థం ఏర్పడితే అది రసాయన మార్పు; మంచు కరగడం కేవలం భౌతిక మార్పు మాత్రమే.

4. మీరు ప్రయత్నించండి:
ఉప్పునీటి నుంచి ఉప్పును ఎలా వేరు చేస్తారు?`
      : `Hello! Let’s explore Class ${grade} Chemistry: “${query}”.

1. The idea: Chemistry studies what materials are made of and how they change.
2. Everyday example: When sugar dissolves in water, it forms a mixture. You can’t filter the sugar out, but evaporating the water leaves the sugar behind.
3. Remember: A chemical change can make a new substance; melting ice is only a change of state.
4. Your turn: How might you separate salt from salt water?`;
  }

  if (subject === "Biology" || /\bbiology\b|\bhabitat\b|\bcell\b|\borgan\b|\bfood chain\b/.test(qLower)) {
    return isTe
      ? `నమస్కారం! ${grade}వ తరగతి జీవ శాస్త్రం లోని "${query}" ను అర్థం చేసుకుందాం.

1. భావన:
జీవ శాస్త్రం మొక్కలు, జంతువులు మరియు ఇతర జీవుల గురించి వివరిస్తుంది.

2. నిజ జీవిత ఉదాహరణ:
మొక్క వేర్లు నీటిని పీల్చుకుంటాయి, ఆకులు సూర్యకాంతితో ఆహారాన్ని తయారు చేస్తాయి. ఇది ఒక చిన్న ప్రకృతి వంటగది లాంటిది.

3. నివాస స్థలం:
జీవులు ఆహారం, నీరు మరియు ఆశ్రయం పొందే చోటును ఆవాసం అంటారు.

4. మీరు ప్రయత్నించండి:
చెరువు ఆవాసంలో కనిపించే రెండు జీవుల పేర్లు చెప్పగలరా?`
      : `Hello! Let’s explore Class ${grade} Biology: “${query}”.

1. The idea: Biology is the study of living things, including plants, animals, and tiny organisms.
2. Everyday example: A plant’s roots take in water, and its leaves use sunlight to make food—a little like a nature-powered kitchen.
3. Habitat: A habitat is the place where a living thing finds food, water, and shelter.
4. Your turn: Can you name two living things that might share a pond habitat?`;
  }

  if (subject === "Computer Science" || /\bcomputer science\b|\balgorithm\b|\bprogramming\b|\bpassword\b|\bloop\b/.test(qLower)) {
    return isTe
      ? `నమస్కారం! ${grade}వ తరగతి కంప్యూటర్ విజ్ఞానం లోని "${query}" గురించి చూద్దాం.

1. భావన:
సమాచారాన్ని క్రమపద్ధతిలో అమర్చి సమస్యలను దశలవారీగా పరిష్కరించే విధానాన్ని ఇది నేర్పుతుంది.

2. నిజ జీవిత ఉదాహరణ:
టీ తయారు చేసేటప్పుడు నీరు మరిగించడం, టీ పొడి వేయడం, పాలు కలపడం అనే క్రమం ఒక స్పష్టమైన దశల సూచిలా ఉంటుంది.

3. ఆన్‌లైన్ భద్రత:
రహస్య సంకేతాలను ఎవరితోనూ పంచుకోకూడదు.

4. మీరు ప్రయత్నించండి:
పాఠశాలకు సిద్ధం కావడానికి మూడు క్రమబద్ధమైన దశలు చెప్పగలరా?`
      : `Hello! Let’s explore Class ${grade} Computer Science: “${query}”.

1. The idea: Computer science helps us organize information and solve problems with clear steps.
2. Everyday example: A tea recipe—boil water, add tea, then add milk—is an algorithm because it gives instructions in order.
3. Stay safe: Keep passwords private and avoid easy clues such as your name or birthday.
4. Your turn: Can you write three ordered steps for getting ready for school?`;
  }

  // Mathematics: Pythagoras Theorem
  if (qLower.includes("pythagoras") || qLower.includes("పైథాగరస్") || qLower.includes("triangle")) {
    return isTe
      ? `నమస్కారం! ${grade}వ తరగతి గణితం: పైథాగరస్ సిద్ధాంతం వివరణ:

1. భావన:
లంబకోణ త్రిభుజంలో తొంభై డిగ్రీల కోణానికి ఎదురుగా ఉండే అతిపెద్ద భుజాన్ని కర్ణం అంటారు.

2. సూత్రం:
కర్ణం వర్గం, మిగిలిన రెండు భుజాల వర్గాల మొత్తానికి సమానం.

3. ఉదాహరణ లెక్క:
భుజాలు 3 సెం.మీ., 4 సెం.మీ. అయితే:
9 + 16 = 25.
25 యొక్క వర్గమూలం 5 సెం.మీ. కాబట్టి కర్ణం పొడవు 5 సెం.మీ. అవుతుంది!

4. చిన్న ప్రశ్న:
భుజాలు 6 సెం.మీ. మరియు 8 సెం.మీ. అయితే కర్ణం పొడవు ఎంత?`
      : `Hello! Here is the Pythagorean Theorem for Class ${grade}:

1. The Concept:
In any right-angled triangle (90 degrees), the square of the hypotenuse is equal to the sum of the squares of the other two sides.

2. Formula:
a² + b² = c² (Hypotenuse² = Base² + Height²).

3. Step-by-Step Example:
If side a = 3 and side b = 4:
3² + 4² = 9 + 16 = 25.
Hypotenuse c = √25 = 5 units!

4. Quick Check:
If legs are 6 cm and 8 cm, what is the hypotenuse?`;
  }

  // Telugu Grammar & Poetry
  if (qLower.includes("సంధి") || qLower.includes("వ్యాకరణం") || qLower.includes("పద్యం") || qLower.includes("ఛందస్సు") || subject === "Telugu") {
    return isTe
      ? `నమస్కారం! ${grade}వ తరగతి తెలుగు పాఠం మరియు వ్యాకరణం:

1. ప్రాథమిక భావన:
భాషను తప్పులు లేకుండా మాట్లాడటానికి మరియు రాయడానికి తోడ్పడేదే వ్యాకరణం.
ఉదాహరణకు సవర్ణదీర్ఘ సంధి: అ, ఇ, ఉ, ఋ లకు అవే అచ్చులు కలిసినప్పుడు వాని దీర్ఘం వస్తుంది.

2. ఉదాహరణలు:
రామ + ఆలయము = రామాలయము.
భాను + ఉదయము = భానూదయము.

3. పరీక్షల సూత్రం:
సవర్ణ అచ్చులు కలిసినప్పుడు ఎల్లప్పుడూ దీర్ఘ రూపం వస్తుంది.

4. మీకోసం ప్రశ్న:
'దేవాలయం' మరియు 'రవీంద్రుడు' అనే పదాలను విడదీసి సంధి పేరు చెప్పండి!`
      : `Hello! Here is the Class ${grade} Telugu Grammar & Literature explanation:

1. Core Concept:
Understanding grammatical Sandhi (combining letters) and poetic meter gives confidence in scoring top marks in state board examinations.

2. Example (Savarnadeergha Sandhi):
When vowels A, I, U, Ru combine with identical vowels, they produce their prolonged (deergham) sound:
Rama + Alayamu = Ramalayamu.

3. Quick Practice Question:
Can you split the word 'Devari' (Deva + Ari) and identify the sandhi rule?`;
  }

  // Social Studies: Constitution / History / Geography
  if (qLower.includes("రాజ్యాంగం") || qLower.includes("హక్కులు") || qLower.includes("constitution") || qLower.includes("rights") || qLower.includes("earth") || subject === "Social Studies") {
    return isTe
      ? `నమస్కారం! ${grade}వ తరగతి సాంఘిక శాస్త్రం వివరణ:

1. భావన:
మన భారత రాజ్యాంగం పౌరులందరికీ స్వేచ్ఛ, సమానత్వం మరియు న్యాయాన్ని ప్రసాదిస్తుంది.

2. ప్రాథమిక హక్కులు:
- సమానత్వపు హక్కు
- స్వాతంత్ర్యపు హక్కు
- దోపిడీని నివారించే హక్కు
- మత స్వాతంత్ర్యపు హక్కు
- విద్యా, సాంస్కృతిక హక్కులు
- రాజ్యాంగ పరిహారపు హక్కు

3. నిజజీవితంలో ప్రాముఖ్యత:
ఈ హక్కుల వల్లే భారతదేశంలో ప్రతి విద్యార్థికి బడికి వెళ్లి ఉచితంగా చదువుకునే హక్కు లభించింది.

4. మీకోసం ప్రశ్న:
భారత రాజ్యాంగ నిర్మాతగా ఎవరిని గౌరవిస్తాము?`
      : `Hello! Here is the Class ${grade} Social Studies explanation on "${query}":

1. The Concept:
Social Studies connects History, Geography, and Civics to explain how human societies organize, govern, and interact with the planet.

2. Core Fundamental Rights (Indian Constitution):
- Right to Equality (Articles 14–18)
- Right to Freedom (Articles 19–22)
- Right against Exploitation (Articles 23–24)
- Right to Freedom of Religion (Articles 25–28)
- Cultural and Educational Rights (Articles 29–30)
- Right to Constitutional Remedies (Article 32)

3. Real-World Significance:
These rights ensure every child has access to fair education and democratic dignity.

4. Quick Check Question:
Who is revered as the Chief Architect of the Indian Constitution?`;
  }

  // English Grammar & Writing
  if (qLower.includes("grammar") || qLower.includes("voice") || qLower.includes("speech") || qLower.includes("noun") || qLower.includes("verb") || subject === "English") {
    return isTe
      ? `నమస్కారం! ${grade}వ తరగతి ఆంగ్ల భాషా వ్యాకరణ వివరణ:

1. ప్రాథమిక భావన:
భాషలో వాక్య నిర్మాణం మరియు సరైన కాలాల వాడకం వల్ల మన భావాలను స్పష్టంగా తెలియజేయవచ్చు.

2. నియమాలు మరియు ఉదాహరణ:
- కర్త ప్రధాన వాక్యం: కర్త పనిని నేరుగా చేసినప్పుడు ఉపయోగిస్తారు. ఉదాహరణకు "రాము ఒక మంచి వ్యాసం రాశాడు."
- కర్మ ప్రధాన వాక్యం: జరిగిన పనికి ప్రాధాన్యత ఇచ్చినప్పుడు ఉపయోగిస్తారు. ఉదాహరణకు "రాముచే ఒక మంచి వ్యాసం రాయబడింది."

3. పరీక్ష చిట్కా:
ఏకవచన కర్తకు తగిన ఏకవచన క్రియను, బహువచన కర్తకు బహువచన క్రియను జాగ్రత్తగా ఎంచుకోవాలి.

4. మీకోసం ప్రశ్న:
కర్త ప్రధాన వాక్యాన్ని కర్మ ప్రధాన వాక్యంగా ఎలా మారుస్తామో ఒక ఉదాహరణ చెప్పండి!`
      : `Hello! Here is Class ${grade} English Language & Grammar breakdown on "${query}":

1. The Concept:
Clear grammatical structure ensures articulation and high essay marks in school examinations.

2. Active vs. Passive Voice Rule:
- Active: [Subject] + [Verb] + [Object] -> "The teacher praised the honest student."
- Passive: [Object] + [is/was + Past Participle] + [by Subject] -> "The honest student was praised by the teacher."

3. Exam Revision Rule:
Always ensure Subject-Verb Agreement: Singular subjects take singular verbs (He learns), while plural subjects take plural verbs (They learn).

4. Comprehension Check:
Convert this active sentence to passive voice: "Ravi solved the difficult math puzzle."`;
  }

  // Mathematics General Fallback
  if (subject === "Mathematics") {
    return isTe
      ? `నమస్కారం! ${grade}వ తరగతి గణితంలోని "${query}" పై దశలవారీ వివరణ:

1. భావన:
గణితంలో ప్రతి సమస్యకు ఒక స్పష్టమైన తార్కిక ఆధారం మరియు దశలవారీ ప్రక్రియ ఉంటుంది.

2. దశలవారీ పరిష్కారం:
- దశ 1: ప్రశ్నలో ఇచ్చిన విలువలను గుర్తించండి.
- దశ 2: సంబంధిత పాఠ్యపుస్తక సూత్రాన్ని ఎంచుకోండి.
- దశ 3: విలువలను సరిగ్గా రాసి క్రమపద్ధతిలో సాధించండి.
- దశ 4: ఫలితాన్ని తగిన ప్రమాణాలతో స్పష్టంగా రాయండి.

3. పరీక్ష సూత్రం:
సూత్రాల అవగాహన మరియు దశలవారీ అభ్యాసం వల్ల పరీక్షల్లో పూర్తి మార్కులు సాధించవచ్చు!

4. చిన్న ప్రశ్న:
ఈ గణిత అంశంపై ఒక నిర్దిష్ట లెక్కను సాధించి చూద్దామా?`
      : `Hello! Here is the Class ${grade} Mathematics breakdown for "${query}":

1. Core Concept:
Mathematics builds logical problem-solving through clear definitions, consistent rules, and systematic computation.

2. Step-by-Step Method:
- Step 1: Write down the 'Given' data clearly.
- Step 2: State the appropriate textbook theorem or algebraic formula.
- Step 3: Substitute the known quantities step-by-step.
- Step 4: Verify the result and write the correct units.

3. Exam Revision Tip:
Formula clarity and neat calculation steps earn full marks in school tests!

4. Practice Question:
Would you like to solve a numerical practice problem together on this topic?`;
  }

  // Default Adaptive Response
  return isTe
    ? `నమస్కారం! ${grade}వ తరగతి సిలబస్ లోని "${query}" గురించి సరళమైన వివరణ:

1. ప్రాథమిక భావన:
ఈ పాఠం ప్రాథమిక నియమాలను రోజూ ఇంట్లో చూసే వస్తువులతో సులభంగా అనుసంధానించి నేర్చుకోవచ్చు.

2. దశలవారీ విధానం:
- దశ 1: ప్రశ్నను శ్రద్ధగా చదివి ముఖ్యాంశాలు గుర్తించడం.
- దశ 2: పాఠ్యపుస్తక సూత్రాన్ని లేదా నిర్వచనాన్ని గుర్తుతెచ్చుకోవడం.
- దశ 3: సరైన క్రమంలో పరిష్కరించడం.

3. రివిజన్ సారాంశం:
బట్టీ పట్టకుండా అర్థం చేసుకుంటే పరీక్షల్లో ఎక్కువ మార్కులు సులభంగా సాధించవచ్చు!

4. మీకోసం ప్రశ్న:
దీనిపై ఏదైనా చిన్న ఉదాహరణతో ప్రయత్నించి చూస్తారా?`
    : `Hello! Here is a structured explanation for Class ${grade} (AP State Board - SCERT) on "${query}":

1. Core Concept:
Understanding the underlying logic is essential for school examinations and strong academic fundamentals.

2. Step-by-Step Breakdown:
- Step 1: Identify the key given facts and requirements.
- Step 2: Connect with real-world examples from everyday life.
- Step 3: Apply the textbook definition or mathematical formula methodically.

3. Exam Revision Tip:
Conceptual clarity always beats rote memorization!

4. Comprehension Question:
Would you like to try a short practice problem together on this topic?`;
}

/* ==========================================================================
   AI SMART LEARN - STUDENT PERFORMANCE & PROGRESS ANALYTICS ENGINE
   ========================================================================== */
const AnalyticsEngine = {
  currentPeriod: 'weekly', // 'weekly' | 'monthly' | 'all'

  init() {
    this.render();
  },

  setPeriod(period) {
    this.currentPeriod = period;
    document.querySelectorAll('.period-btn').forEach(btn => {
      if (btn.getAttribute('data-period') === period) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
    this.render();
  },

  getFilteredHistory() {
    const all = StorageManager.getQuizHistory();
    if (this.currentPeriod === 'all') return all;

    const now = Date.now();
    const daysLimit = this.currentPeriod === 'weekly' ? 7 : 30;
    const msLimit = daysLimit * 24 * 60 * 60 * 1000;

    return all.filter(item => {
      const ts = item.id && typeof item.id === 'number' ? item.id : now;
      return (now - ts) <= msLimit;
    });
  },

  render() {
    const isTe = StorageManager.getLang() === 'te';
    const user = StorageManager.getUser();
    const grade = StorageManager.getGrade();
    const allHistory = StorageManager.getQuizHistory();
    const filteredHistory = this.getFilteredHistory();

    this.renderHero(user, grade, isTe);
    this.renderKPIs(filteredHistory, allHistory, user, isTe);
    this.renderActivityChart(filteredHistory, allHistory, isTe);
    this.renderStrengthsAndWeaknesses(filteredHistory, allHistory, isTe);
    this.renderSubjectMastery(allHistory, isTe);
    this.renderBadges(allHistory, user, isTe);
    this.renderQuizLog(filteredHistory, isTe);
  },

  renderHero(user, grade, isTe) {
    const gradeBadge = document.getElementById('analytics-student-grade-badge');
    if (gradeBadge) {
      gradeBadge.textContent = isTe ? `తరగతి ${grade} విద్యార్థి` : `Class ${grade} Student`;
    }
  },

  renderKPIs(filtered, allHistory, user, isTe) {
    const qCountEl = document.getElementById('an-total-quizzes');
    const qSubEl = document.getElementById('an-total-quizzes-sub');
    const avgScoreEl = document.getElementById('an-avg-score');
    const avgScoreSubEl = document.getElementById('an-avg-score-sub');
    const hoursEl = document.getElementById('an-total-hours');
    const hoursSubEl = document.getElementById('an-total-hours-sub');
    const streakEl = document.getElementById('an-streak-days');
    const streakSubEl = document.getElementById('an-streak-sub');

    // 1. Total Quizzes
    if (qCountEl) qCountEl.textContent = filtered.length;
    if (qSubEl) {
      if (filtered.length === 0) {
        qSubEl.textContent = isTe ? "ఈ వ్యవధిలో క్విజ్‌లు లేవు" : "0 completed in this period";
      } else {
        qSubEl.textContent = isTe
          ? `${filtered.length} క్విజ్‌లు పూర్తయ్యాయి`
          : `${filtered.length} tests in ${this.currentPeriod === 'weekly' ? 'last 7 days' : this.currentPeriod === 'monthly' ? 'last 30 days' : 'all time'}`;
      }
    }

    // 2. Average Quiz Score
    if (filtered.length === 0) {
      if (avgScoreEl) avgScoreEl.textContent = "--%";
      if (avgScoreSubEl) avgScoreSubEl.textContent = isTe ? "క్విజ్ రాసి స్కోరు పొందండి" : "No tests in this period";
    } else {
      const sum = filtered.reduce((acc, q) => acc + (q.percentage || 0), 0);
      const avg = Math.round(sum / filtered.length);
      if (avgScoreEl) avgScoreEl.textContent = `${avg}%`;
      if (avgScoreSubEl) {
        if (avg >= 85) avgScoreSubEl.textContent = isTe ? "అద్భుతమైన ప్రతిభ (Grade A+)" : "Mastery performance (Grade A+)";
        else if (avg >= 70) avgScoreSubEl.textContent = isTe ? "మంచి అభ్యాసం (Grade A)" : "Strong performance (Grade A)";
        else avgScoreSubEl.textContent = isTe ? "అభ్యాసం కొనసాగించండి" : "Revision recommended";
      }
    }

    // 3. Learning Hours
    if (filtered.length === 0) {
      if (hoursEl) hoursEl.textContent = "0.0 Hrs";
      if (hoursSubEl) hoursSubEl.textContent = isTe ? "చదువు సమయాన్ని ప్రారంభించండి" : "Start learning to log hours";
    } else {
      const calculatedHours = (filtered.length * 0.45 + (user.streak || 1) * 0.4).toFixed(1);
      if (hoursEl) hoursEl.textContent = `${calculatedHours} Hrs`;
      if (hoursSubEl) hoursSubEl.textContent = isTe ? "క్విజ్‌లు & AI ట్యూటర్ సమయం" : "Active quiz & lesson time";
    }

    // 4. Streak
    const streak = user.streak || 1;
    if (streakEl) streakEl.textContent = `${streak} ${isTe ? 'రోజులు' : 'Days'}`;
    if (streakSubEl) streakSubEl.textContent = isTe ? "రోజువారీ లక్ష్యాలు పూర్తయ్యాయి" : "Daily goals maintained";
  },

  renderActivityChart(filtered, allHistory, isTe) {
    const chartContainer = document.getElementById('study-activity-chart');
    const totalBadge = document.getElementById('chart-total-week-badge');
    const rangeSub = document.getElementById('chart-range-subtitle');
    if (!chartContainer) return;

    if (rangeSub) {
      rangeSub.textContent = isTe
        ? "రోజువారీగా పాఠాలు మరియు క్విజ్‌లలో వెచ్చించిన సమయం (నిమిషాల్లో)"
        : "Minutes dedicated to lessons and quizzes per day";
    }

    const dayLabelsEn = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const dayLabelsTe = ['సోమ', 'మంగళ', 'బుధ', 'గురు', 'శుక్ర', 'శని', 'ఆది'];
    const dayLabels = isTe ? dayLabelsTe : dayLabelsEn;

    const dayMinutes = [0, 0, 0, 0, 0, 0, 0];
    const daySubjects = [[], [], [], [], [], [], []];

    // Distribute time based on actual quiz attempts in period
    filtered.forEach(q => {
      const d = new Date(q.id && typeof q.id === 'number' ? q.id : Date.now());
      const dayIdx = (d.getDay() + 6) % 7; // Convert Sun-Sat (0-6) to Mon-Sun (0-6)
      dayMinutes[dayIdx] += 25; // 25 min allocated per completed quiz
      daySubjects[dayIdx].push(q.subject || 'Mathematics');
    });

    // If user has streak active, add today's current study time
    if (filtered.length > 0) {
      const todayIdx = (new Date().getDay() + 6) % 7;
      dayMinutes[todayIdx] = Math.max(dayMinutes[todayIdx], 30);
    }

    const totalMinutes = dayMinutes.reduce((a, b) => a + b, 0);
    const totalHours = (totalMinutes / 60).toFixed(1);

    if (totalBadge) {
      totalBadge.textContent = isTe
        ? `మొత్తం: ${totalHours} గంటలు`
        : `Total: ${totalHours} Hours`;
    }

    const maxMin = Math.max(75, ...dayMinutes);

    chartContainer.innerHTML = dayLabels.map((label, idx) => {
      const mins = dayMinutes[idx];
      const heightPct = mins === 0 ? 6 : Math.max(12, Math.round((mins / maxMin) * 100));
      
      // Determine dominant subject color
      let colorClass = 'math';
      const subs = daySubjects[idx];
      if (subs.length > 0) {
        const first = subs[0].toLowerCase();
        if (first.includes('science')) colorClass = 'science';
        else if (first.includes('english') || first.includes('telugu')) colorClass = 'lang';
        else if (first.includes('social')) colorClass = 'social';
      }

      const tooltipText = mins === 0
        ? `${label}: ${isTe ? 'అభ్యాసం లేదు (0ని)' : 'No activity (0 mins)'}`
        : `${label}: ${mins} ${isTe ? 'నిమిషాలు' : 'mins'} (${subs.join(', ') || 'Study'})`;

      return `
        <div class="chart-col">
          <div class="chart-col-inner">
            <div class="chart-bar-pill ${colorClass}" style="height: ${heightPct}%;">
              <div class="chart-tooltip">${tooltipText}</div>
            </div>
          </div>
          <span class="chart-day-lbl">${label}</span>
          <span class="chart-val-lbl">${mins}m</span>
        </div>
      `;
    }).join('');
  },

  renderStrengthsAndWeaknesses(filtered, allHistory, isTe) {
    const strongList = document.getElementById('an-strong-tags-list');
    const weakList = document.getElementById('an-weak-tags-list');
    const recText = document.getElementById('an-ai-rec-text');

    const dataset = filtered.length > 0 ? filtered : allHistory;

    if (dataset.length === 0) {
      if (strongList) {
        strongList.innerHTML = `
          <span class="sw-tag-pill neutral">
            ${isTe ? 'క్విజ్ రాసి మీ బలమైన సబ్జెక్టులను తెలుసుకోండి 🎯' : 'Complete a quiz to discover your strong subjects! 🎯'}
          </span>
        `;
      }
      if (weakList) {
        weakList.innerHTML = `
          <span class="sw-tag-pill neutral">
            ${isTe ? 'ఇంకా బలహీనతలు ఏవీ నమోదు కాలేదు. అభ్యాసాన్ని కొనసాగించండి! ✨' : 'No weak topics detected yet. Keep testing! ✨'}
          </span>
        `;
      }
      if (recText) {
        recText.textContent = isTe
          ? "నమస్కారం! నేను మీ AI టీచర్ అనన్య మేడమ్. మీరు ఏ సబ్జెక్ట్‌లో ఎంతవరకు అర్థం చేసుకున్నారో తెలుసుకోవడానికి ముందుగా ఒక క్విజ్ రాయండి. ఆ తర్వాత మీకు ప్రత్యేకమైన స్టడీ ప్లాన్‌ను సిద్ధం చేస్తాను!"
          : "Welcome to AI Smart Learn! Complete your first practice quiz in Mathematics, Science, or English to unlock customized study advice, formula tips, and board exam preparation guidance.";
      }
      return;
    }

    // Group scores by subject
    const subjectStats = {};
    dataset.forEach(q => {
      const s = q.subject || 'Mathematics';
      if (!subjectStats[s]) subjectStats[s] = { count: 0, totalPct: 0 };
      subjectStats[s].count++;
      subjectStats[s].totalPct += (q.percentage || 0);
    });

    const strong = [];
    const weak = [];

    Object.keys(subjectStats).forEach(s => {
      const avg = Math.round(subjectStats[s].totalPct / subjectStats[s].count);
      if (avg >= 75) {
        strong.push({ subject: s, avg });
      } else {
        weak.push({ subject: s, avg });
      }
    });

    if (strongList) {
      if (strong.length === 0) {
        strongList.innerHTML = `
          <span class="sw-tag-pill neutral">
            ${isTe ? 'అభ్యాసం కొనసాగించండి, త్వరలోనే 75%+ సాధించవచ్చు! 💪' : 'Keep practicing to push your scores past 75%! 💪'}
          </span>
        `;
      } else {
        strongList.innerHTML = strong.map(item => `
          <span class="sw-tag-pill strong">
            🌟 ${item.subject} (${item.avg}%)
          </span>
        `).join('');
      }
    }

    if (weakList) {
      if (weak.length === 0) {
        weakList.innerHTML = `
          <span class="sw-tag-pill strong">
            ${isTe ? 'అద్భుతం! అన్ని సబ్జెక్టుల్లో 75%+ పైగా మార్కులు సాధించారు! 🎉' : 'Outstanding! All attempted subjects scored 75%+! 🎉'}
          </span>
        `;
      } else {
        weakList.innerHTML = weak.map(item => `
          <span class="sw-tag-pill weak">
            ⚠️ ${item.subject} (${item.avg}%) - ${isTe ? 'రివిజన్ అవసరం' : 'Needs Practice'}
          </span>
        `).join('');
      }
    }

    // AI Personalized Recommendation
    if (recText) {
      if (weak.length > 0) {
        // Sort lowest first
        weak.sort((a, b) => a.avg - b.avg);
        const lowest = weak[0];
        recText.textContent = isTe
          ? `గమనించాను! ${lowest.subject} లో మీ ప్రస్తుత సగటు ${lowest.avg}%. భయపడవద్దు! ఈ సబ్జెక్ట్‌లోని కీలక సూత్రాలు, డయాగ్రమ్స్ మరియు దశలవారీ ఉదాహరణలను నేను మీకు సులభమైన తెలుగులో వివరిస్తాను. కింద ఉన్న బటన్ క్లిక్ చేసి నాతో నేరుగా చదువుకోండి!`
          : `I analyzed your quiz history: your current accuracy in ${lowest.subject} is ${lowest.avg}%. Don't worry! We will revise the key formulas and fundamental concepts step-by-step with simple real-world examples. Click below to start a dedicated study session with me!`;
      } else {
        // Sort highest first
        strong.sort((a, b) => b.avg - a.avg);
        const top = strong[0] || { subject: 'Mathematics', avg: 85 };
        recText.textContent = isTe
          ? `అద్భుతమైన ప్రతిభ! మీరు రాసిన అన్ని సబ్జెక్టుల్లో అగ్రశ్రేణి మార్కులు సాధిస్తున్నారు (ముఖ్యంగా ${top.subject} లో ${top.avg}%). ఇప్పుడు పబ్లిక్ పరీక్షలలో 100/100 లక్ష్యంగా కఠినమైన ప్రశ్నలను సాధిద్దాం!`
          : `Sensational achievement! You demonstrate strong mastery across all tested subjects (leading with ${top.subject} at ${top.avg}%). Let's aim for 100% perfection on Board-level challenging problems!`;
      }
    }
  },

  renderSubjectMastery(allHistory, isTe) {
    const container = document.getElementById('an-subject-mastery-grid');
    if (!container) return;

    const CORE_SUBJECTS = [
      { key: 'Mathematics', en: 'Mathematics', te: 'గణితం (Mathematics)', icon: '📐', desc: 'Algebra, Geometry, Arithmetic & Formulas' },
      { key: 'Science', en: 'Science', te: 'సైన్స్ (Physical & Bio)', icon: '🔬', desc: 'Physics, Chemistry, Biology & Experiments' },
      { key: 'English', en: 'English', te: 'ఆంగ్లం (English Grammar)', icon: '📖', desc: 'Grammar, Comprehension, Vocabulary & Writing' },
      { key: 'Telugu', en: 'Telugu', te: 'తెలుగు (వాచకం & వ్యాకరణం)', icon: '🪶', desc: 'సంధులు, సమాసాలు, శతక పద్యాలు & భాషా భాగాలు' },
      { key: 'Social Studies', en: 'Social Studies', te: 'సాంఘిక శాస్త్రం (Social)', icon: '🌍', desc: 'History, Geography, Civics & Economics' }
    ];

    container.innerHTML = CORE_SUBJECTS.map(sub => {
      const attempts = allHistory.filter(q => q.subject === sub.key);
      const count = attempts.length;

      let avg = 0;
      let statusBadge = '';
      let barClass = '';

      if (count === 0) {
        statusBadge = `<span class="badge badge-neutral">${isTe ? 'రాయలేదు' : 'Not Attempted'}</span>`;
        barClass = 'fill-neutral';
      } else {
        const sum = attempts.reduce((a, b) => a + (b.percentage || 0), 0);
        avg = Math.round(sum / count);
        if (avg >= 85) {
          statusBadge = `<span class="badge badge-green">${isTe ? 'పరిపూర్ణత (A+)' : 'Mastery (Grade A+)'}</span>`;
          barClass = 'fill-success';
        } else if (avg >= 70) {
          statusBadge = `<span class="badge badge-blue">${isTe ? 'మంచి పట్టు (A)' : 'Proficient (Grade A)'}</span>`;
          barClass = 'fill-primary';
        } else {
          statusBadge = `<span class="badge badge-amber">${isTe ? 'రివిజన్ అవసరం' : 'Needs Practice'}</span>`;
          barClass = 'fill-warning';
        }
      }

      return `
        <div class="sub-mastery-card" onclick="App.openSubjectInChat('${sub.key}')">
          <div class="sub-mastery-head">
            <div style="display: flex; align-items: center; gap: 0.75rem;">
              <span class="sub-mastery-icon">${sub.icon}</span>
              <div>
                <h4 class="sub-mastery-title">${isTe ? sub.te : sub.en}</h4>
                <span class="sub-mastery-meta">${count} ${isTe ? 'క్విజ్‌లు పూర్తయ్యాయి' : 'quizzes taken'}</span>
              </div>
            </div>
            ${statusBadge}
          </div>

          <p style="font-size: 0.8rem; color: var(--color-text-muted); margin-bottom: 0.75rem;">
            ${sub.desc}
          </p>

          <div class="sub-mastery-bar-wrap">
            <div class="sub-mastery-fill ${barClass}" style="width: ${count > 0 ? avg : 0}%;"></div>
          </div>

          <div class="sub-mastery-footer">
            <span>${isTe ? 'ఖచ్చితత్వం (Accuracy):' : 'Overall Accuracy:'}</span>
            <strong style="color: ${avg >= 75 ? 'var(--color-success)' : count === 0 ? 'var(--color-text-muted)' : 'var(--color-warning)'};">
              ${count > 0 ? avg + '%' : '--%'}
            </strong>
          </div>
        </div>
      `;
    }).join('');
  },

  renderBadges(allHistory, user, isTe) {
    const countBadge = document.getElementById('an-badge-unlocked-count');
    const grid = document.getElementById('an-badges-grid');
    if (!grid) return;

    const BADGES = [
      {
        id: 'first_quiz',
        icon: '🎯',
        titleEn: 'Quiz Starter',
        titleTe: 'మొదటి అడుగు',
        descEn: 'Complete your 1st practice quiz',
        descTe: 'మీ మొదటి ప్రాక్టీస్ క్విజ్ పూర్తి చేయండి',
        check: (h) => h.length >= 1
      },
      {
        id: 'high_flyer',
        icon: '🌟',
        titleEn: 'High Flyer',
        titleTe: 'ఉత్తమ ప్రతిభ',
        descEn: 'Score 80%+ on any quiz',
        descTe: 'ఏదైనా క్విజ్‌లో 80%+ సాధించండి',
        check: (h) => h.some(x => (x.percentage || 0) >= 80)
      },
      {
        id: 'century',
        icon: '💯',
        titleEn: 'Century Club',
        titleTe: 'శతక వీరుడు',
        descEn: 'Score a perfect 100% on a quiz',
        descTe: 'క్విజ్‌లో 100/100 పూర్తి మార్కులు సాధించండి',
        check: (h) => h.some(x => (x.percentage || 0) === 100)
      },
      {
        id: 'math_pro',
        icon: '📐',
        titleEn: 'Math Wizard',
        titleTe: 'గణిత మేధావి',
        descEn: 'Score 70%+ in a Mathematics quiz',
        descTe: 'గణితం క్విజ్‌లో 70%+ సాధించండి',
        check: (h) => h.some(x => x.subject === 'Mathematics' && (x.percentage || 0) >= 70)
      },
      {
        id: 'sci_pro',
        icon: '🔬',
        titleEn: 'Science Whiz',
        titleTe: 'సైన్స్ పరిశోధకుడు',
        descEn: 'Score 70%+ in a Science quiz',
        descTe: 'సైన్స్ క్విజ్‌లో 70%+ సాధించండి',
        check: (h) => h.some(x => x.subject === 'Science' && (x.percentage || 0) >= 70)
      },
      {
        id: 'lang_pro',
        icon: '📖',
        titleEn: 'Language Master',
        titleTe: 'భాషా కోవిదుడు',
        descEn: 'Score 70%+ in English or Telugu',
        descTe: 'ఇంగ్లీష్ లేదా తెలుగులో 70%+ సాధించండి',
        check: (h) => h.some(x => (x.subject === 'English' || x.subject === 'Telugu') && (x.percentage || 0) >= 70)
      },
      {
        id: 'social_pro',
        icon: '🌍',
        titleEn: 'Social Scholar',
        titleTe: 'చరిత్ర పరిశీలకుడు',
        descEn: 'Score 70%+ in Social Studies',
        descTe: 'సాంఘిక శాస్త్రంలో 70%+ సాధించండి',
        check: (h) => h.some(x => x.subject === 'Social Studies' && (x.percentage || 0) >= 70)
      },
      {
        id: 'streak_warrior',
        icon: '🔥',
        titleEn: 'Streak Warrior',
        titleTe: 'స్టడీ యోధుడు',
        descEn: 'Maintain 3+ days active study streak',
        descTe: '3 రోజుల నిరంతర స్టడీ స్ట్రీక్ కొనసాగించండి',
        check: (h, u) => (u.streak || 1) >= 3
      },
      {
        id: 'speed_demon',
        icon: '⚡',
        titleEn: 'Rapid Thinker',
        titleTe: 'వేగవంతమైన ఆలోచన',
        descEn: 'Finish a quiz in under 4 minutes',
        descTe: '4 నిమిషాల లోపు క్విజ్ పూర్తి చేయండి',
        check: (h) => h.some(x => x.timeSpent && (x.timeSpent.startsWith('00:') || x.timeSpent.startsWith('01:') || x.timeSpent.startsWith('02:') || x.timeSpent.startsWith('03:')))
      },
      {
        id: 'hardcore',
        icon: '🏆',
        titleEn: 'Hardcore Champion',
        titleTe: 'ఛాలెంజ్ విజేత',
        descEn: 'Score 70%+ on a Hard quiz',
        descTe: 'కఠినమైన (Hard) క్విజ్‌లో 70%+ సాధించండి',
        check: (h) => h.some(x => x.difficulty === 'Hard' && (x.percentage || 0) >= 70)
      },
      {
        id: 'veteran',
        icon: '🎖️',
        titleEn: 'Quiz Veteran',
        titleTe: 'క్విజ్ నిపుణుడు',
        descEn: 'Attempt 5 or more quizzes',
        descTe: '5 లేదా అంతకంటే ఎక్కువ క్విజ్‌లు రాయండి',
        check: (h) => h.length >= 5
      },
      {
        id: 'all_rounder',
        icon: '👑',
        titleEn: 'All-Rounder',
        titleTe: 'ఆల్ రౌండర్',
        descEn: 'Attempt tests in all 5 subjects',
        descTe: 'అన్ని 5 సబ్జెక్టులలో క్విజ్ రాయండి',
        check: (h) => {
          const subs = new Set(h.map(x => x.subject));
          return ['Mathematics', 'Science', 'English', 'Telugu', 'Social Studies'].every(s => subs.has(s));
        }
      }
    ];

    let unlockedCount = 0;

    grid.innerHTML = BADGES.map(b => {
      const isUnlocked = b.check(allHistory, user);
      if (isUnlocked) unlockedCount++;

      return `
        <div class="badge-item-card ${isUnlocked ? 'unlocked' : 'locked'}">
          <div class="badge-icon-box">${b.icon}</div>
          <div style="flex: 1;">
            <div class="badge-title-row">
              <strong>${isTe ? b.titleTe : b.titleEn}</strong>
              <span class="badge-status-pill">${isUnlocked ? (isTe ? 'అన్‌లాక్ అయింది' : 'Unlocked') : (isTe ? 'లాక్' : 'Locked')}</span>
            </div>
            <p class="badge-desc-text">${isTe ? b.descTe : b.descEn}</p>
          </div>
        </div>
      `;
    }).join('');

    if (countBadge) {
      countBadge.textContent = `${unlockedCount} / 12 ${isTe ? 'అన్‌లాక్ అయ్యాయి' : 'Unlocked'}`;
    }
  },

  renderQuizLog(filtered, isTe) {
    const tbody = document.getElementById('an-quiz-log-tbody');
    if (!tbody) return;

    if (filtered.length === 0) {
      tbody.innerHTML = `
        <tr class="empty-log-row">
          <td colspan="8">
            <div class="empty-log-box">
              <span style="font-size: 2.2rem; margin-bottom: 0.5rem; display: block;">📝</span>
              <strong style="font-size: 1.05rem; display: block; margin-bottom: 0.25rem;">
                ${isTe ? 'ఈ వ్యవధిలో ఇంకా క్విజ్ ఫలితాలు లేవు' : 'No Quiz Attempts Recorded Yet'}
              </strong>
              <p style="color: var(--color-text-muted); font-size: 0.85rem; margin-bottom: 0.75rem;">
                ${isTe ? 'మీ పరిజ్ఞానాన్ని పరీక్షించుకోవడానికి మరియు లైవ్ మార్కులు పొందడానికి పైన ఉన్న "+ New Quiz" బటన్ క్లిక్ చేయండి.' : 'Click "+ New Quiz" above to take your first test and view your detailed score breakdown.'}
              </p>
              <button type="button" class="btn btn-primary btn-sm" onclick="App.navigate('quiz')">
                🚀 ${isTe ? 'క్విజ్ ప్రారంభించండి' : 'Start First Quiz'}
              </button>
            </div>
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = filtered.map(q => {
      const diffClass = q.difficulty === 'Hard' ? 'badge-danger' : q.difficulty === 'Medium' ? 'badge-amber' : 'badge-green';
      const accClass = q.percentage >= 75 ? 'badge-green' : q.percentage >= 50 ? 'badge-amber' : 'badge-danger';
      const dateStr = q.date || new Date(q.id || Date.now()).toLocaleDateString();

      return `
        <tr>
          <td><span style="font-weight: 500;">📅 ${dateStr}</span></td>
          <td><strong>${q.subject}</strong></td>
          <td><span class="badge badge-neutral">Class ${q.grade}</span></td>
          <td><span class="badge ${diffClass}">${q.difficulty}</span></td>
          <td><strong>${q.score}</strong> / ${q.total}</td>
          <td><span class="badge ${accClass}">${q.percentage}%</span></td>
          <td>⏱️ ${q.timeSpent || '3m 15s'}</td>
          <td>
            <button type="button" class="btn btn-secondary btn-sm" onclick="AnalyticsEngine.retakeFromLog('${escapeQuotes(q.subject)}', ${q.grade}, '${q.difficulty}')">
              🔄 ${isTe ? 'మళ్లీ రాయండి' : 'Retake'}
            </button>
          </td>
        </tr>
      `;
    }).join('');
  },

  clearQuizLog() {
    const isTe = StorageManager.getLang() === 'te';
    const msg = isTe
      ? "మీ గత క్విజ్ ఫలితాలను ఖాళీ చేయాలనుకుంటున్నారా?"
      : "Are you sure you want to clear your entire quiz assessment log?";

    if (confirm(msg)) {
      StorageManager.clearQuizHistory();
      this.render();
      if (typeof QuizEngine !== 'undefined') {
        QuizEngine.updateTotalCompletedCounter();
        QuizEngine.renderHistory();
      }
      App.renderDashboardData();
      App.showToast(isTe ? "క్విజ్ చరిత్ర తొలగించబడింది." : "Quiz assessment log cleared.", "🗑️");
    }
  },

  retakeFromLog(subject, grade, difficulty) {
    if (typeof QuizEngine !== 'undefined') {
      QuizEngine.config.subject = subject || 'Mathematics';
      QuizEngine.config.grade = grade || StorageManager.getGrade();
      QuizEngine.config.difficulty = difficulty || 'Easy';
      App.navigate('quiz');
      QuizEngine.startQuiz();
    }
  },

  openRecommendedSession() {
    const all = StorageManager.getQuizHistory();
    let targetSub = 'Mathematics';

    if (all.length > 0) {
      // Find subject with lowest average
      const stats = {};
      all.forEach(q => {
        const s = q.subject || 'Mathematics';
        if (!stats[s]) stats[s] = { count: 0, totalPct: 0 };
        stats[s].count++;
        stats[s].totalPct += (q.percentage || 0);
      });

      let lowestAvg = 101;
      Object.keys(stats).forEach(s => {
        const avg = Math.round(stats[s].totalPct / stats[s].count);
        if (avg < lowestAvg) {
          lowestAvg = avg;
          targetSub = s;
        }
      });
    }

    App.openSubjectInChat(targetSub);
  },

  exportReportCard() {
    const user = StorageManager.getUser();
    const grade = StorageManager.getGrade();
    const history = StorageManager.getQuizHistory();
    const isTe = StorageManager.getLang() === 'te';

    const sum = history.reduce((acc, q) => acc + (q.percentage || 0), 0);
    const avgScore = history.length > 0 ? Math.round(sum / history.length) : 0;

    const subjects = ['Mathematics', 'Science', 'English', 'Telugu', 'Social Studies'];
    const rowsHtml = subjects.map(s => {
      const attempts = history.filter(q => q.subject === s);
      const count = attempts.length;
      const sSum = attempts.reduce((a, b) => a + (b.percentage || 0), 0);
      const sAvg = count > 0 ? Math.round(sSum / count) : 0;
      const gradeLetter = count === 0 ? "N/A" : sAvg >= 85 ? "A+" : sAvg >= 70 ? "A" : sAvg >= 50 ? "B" : "C";

      return `
        <tr style="border-bottom: 1px solid #e2e8f0;">
          <td style="padding: 10px; font-weight: bold;">${s}</td>
          <td style="padding: 10px; text-align: center;">${count}</td>
          <td style="padding: 10px; text-align: center; font-weight: bold;">${count > 0 ? sAvg + '%' : '--'}</td>
          <td style="padding: 10px; text-align: center; color: ${sAvg >= 70 ? '#059669' : '#d97706'}; font-weight: bold;">${gradeLetter}</td>
        </tr>
      `;
    }).join('');

    const printHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>AI SMART LEARN - Report Card (${user.name})</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; padding: 30px; color: #1e293b; }
          .header { text-align: center; border-bottom: 2px solid #2563eb; padding-bottom: 20px; margin-bottom: 20px; }
          .brand { font-size: 24px; font-weight: 800; color: #2563eb; }
          .tagline { font-size: 13px; color: #64748b; margin-top: 4px; }
          .meta-table { width: 100%; margin-bottom: 25px; border-collapse: collapse; }
          .meta-table td { padding: 6px 0; }
          .report-table { width: 100%; border-collapse: collapse; margin-bottom: 25px; }
          .report-table th { background: #f1f5f9; padding: 10px; text-align: left; border-bottom: 2px solid #cbd5e1; }
          .kpi-row { display: flex; gap: 15px; margin-bottom: 25px; }
          .kpi-box { flex: 1; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 15px; text-align: center; }
          .kpi-num { font-size: 22px; font-weight: 800; color: #2563eb; }
          .kpi-label { font-size: 12px; color: #64748b; margin-top: 4px; }
          .teacher-remark { background: #ecfdf5; border-left: 4px solid #10b981; padding: 15px; border-radius: 4px; margin-bottom: 30px; }
          .sign-row { display: flex; justify-content: space-between; margin-top: 40px; padding-top: 20px; border-top: 1px solid #cbd5e1; }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="brand">🎓 AI SMART LEARN</div>
          <div class="tagline">Official Academic Performance & Progress Report Card</div>
        </div>

        <table class="meta-table">
          <tr>
            <td><strong>Student Name:</strong> ${user.name}</td>
            <td><strong>Academic Class:</strong> Class ${grade}</td>
          </tr>
          <tr>
            <td><strong>Curriculum Board:</strong> ${user.board || 'Andhra Pradesh State Board (SCERT AP)'}</td>
            <td><strong>Report Date:</strong> ${new Date().toLocaleDateString()}</td>
          </tr>
        </table>

        <div class="kpi-row">
          <div class="kpi-box">
            <div class="kpi-num">${history.length}</div>
            <div class="kpi-label">Quizzes Completed</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-num">${history.length > 0 ? avgScore + '%' : '--'}</div>
            <div class="kpi-label">Overall Average Score</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-num">${user.streak || 1} Days</div>
            <div class="kpi-label">Active Study Streak</div>
          </div>
        </div>

        <h3 style="margin-bottom: 10px;">Subject-Wise Performance Breakdown</h3>
        <table class="report-table">
          <thead>
            <tr>
              <th>Subject</th>
              <th style="text-align: center;">Tests Attempted</th>
              <th style="text-align: center;">Accuracy (%)</th>
              <th style="text-align: center;">Grade Status</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>

        <div class="teacher-remark">
          <strong style="color: #065f46;">Teacher's Note (Ananya Ma'am - AI Personal Tutor):</strong>
          <p style="margin: 6px 0 0 0; font-size: 14px; color: #047857; line-height: 1.5;">
            ${history.length > 0
              ? `Demonstrates positive engagement in Class ${grade} curriculum with an overall score of ${avgScore}%. Continued daily practice with the 9-Step AI Teaching Method will reinforce conceptual clarity and exam confidence.`
              : `Welcome to AI Smart Learn! Complete practice quizzes in Mathematics, Science, and English to log verified academic performance marks.`}
          </p>
        </div>

        <div class="sign-row">
          <div>
            <strong>Parent / Guardian Signature:</strong>
            <div style="margin-top: 30px; border-bottom: 1px dashed #94a3b8; width: 220px;"></div>
          </div>
          <div style="text-align: right;">
            <strong>Authorized by:</strong>
            <div style="margin-top: 10px; font-weight: bold; color: #2563eb;">Ananya Ma'am (AI Tutor)</div>
            <div style="font-size: 12px; color: #64748b;">AI SMART LEARN Inc.</div>
          </div>
        </div>

        <script>
          window.onload = function() {
            setTimeout(function() { window.print(); }, 400);
          };
        </script>
      </body>
      </html>
    `;

    const printWin = window.open('', '_blank', 'width=800,height=900');
    if (printWin) {
      printWin.document.open();
      printWin.document.write(printHtml);
      printWin.document.close();
    } else {
      App.showToast("Please allow popups to print report card.", "⚠️");
    }
  },

  shareWithParents() {
    const user = StorageManager.getUser();
    const grade = StorageManager.getGrade();
    const history = StorageManager.getQuizHistory();
    const isTe = StorageManager.getLang() === 'te';

    const sum = history.reduce((acc, q) => acc + (q.percentage || 0), 0);
    const avgScore = history.length > 0 ? Math.round(sum / history.length) : 0;

    const shareMsg = `🎓 *AI SMART LEARN - Student Report Card*
👤 *Student:* ${user.name}
🎯 *Class:* Class ${grade} (${user.board || 'AP State Board'})
📅 *Date:* ${new Date().toLocaleDateString()}
📊 *Quizzes Completed:* ${history.length}
🏆 *Overall Average Score:* ${history.length > 0 ? avgScore + '%' : 'First test pending'}
🔥 *Active Study Streak:* ${user.streak || 1} Days

✨ *Teacher's Note:* Great daily progress with Ananya Ma'am (AI Tutor)!
🌐 *Platform:* AI SMART LEARN - Your Personal AI Teacher`;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareMsg).then(() => {
        App.showToast(isTe ? "రిపోర్ట్ కాపీ చేయబడింది! WhatsApp లో పంపవచ్చు 📲" : "Report card copied! Ready to share on WhatsApp 📲", "📋");
      }).catch(() => {});
    }

    const waUrl = `https://wa.me/?text=${encodeURIComponent(shareMsg)}`;
    window.open(waUrl, '_blank');
  }
};

/* ==========================================================================
   AI PERSONAL STUDY PLANNER & TIMETABLE ENGINE
   ========================================================================== */
const PlannerEngine = {
  activeGrade: 8,
  activeSubject: 'all',
  activeDay: 'all',
  viewMode: 'daily', // 'daily' | 'weekly'
  statusFilter: 'all', // 'all' | 'pending' | 'completed'

  init() {
    this.activeGrade = StorageManager.getGrade();
    const settings = StorageManager.getPlannerSettings();
    this.viewMode = settings.viewMode || 'daily';
    this.activeSubject = settings.activeSubjectFilter || 'all';
    this.activeDay = settings.activeDayFilter || 'all';
    this.statusFilter = settings.activeStatusFilter || 'all';

    this.render();
  },

  render() {
    const isTe = StorageManager.getLang() === 'te';
    const grade = this.activeGrade;
    const tasks = StorageManager.getPlannerTasks();
    const exams = StorageManager.getPlannerExams();
    const settings = StorageManager.getPlannerSettings();

    this.renderHeader(grade, isTe);
    this.renderClassPills();
    this.renderSubjectChips(isTe);
    this.renderDayChips(isTe);
    this.renderKPIs(tasks, settings, isTe);
    this.renderAIRecommendation(isTe);
    this.renderTimetable(tasks, isTe);
    this.renderSubjectHoursDistribution(tasks, isTe);
    this.renderExamsGrid(exams, isTe);
    this.updateFilterButtonsUI();
  },

  renderHeader(grade, isTe) {
    const gradeBadge = document.getElementById('planner-student-grade-badge');
    if (gradeBadge) {
      gradeBadge.textContent = isTe ? `తరగతి ${grade} విద్యార్థి` : `Class ${grade} Student`;
    }
  },

  renderClassPills() {
    const container = document.getElementById('planner-class-pills');
    if (!container) return;

    let html = '';
    for (let g = 1; g <= 10; g++) {
      const active = g === this.activeGrade ? 'active' : '';
      html += `<button type="button" class="planner-grade-pill ${active}" onclick="PlannerEngine.setClass(${g})">${g}</button>`;
    }
    container.innerHTML = html;
  },

  renderSubjectChips(isTe) {
    const container = document.getElementById('planner-subject-chips');
    if (!container) return;

    const subjects = [
      { key: 'all', label: isTe ? 'అన్నీ' : 'All' },
      { key: 'Mathematics', label: isTe ? 'గణితం' : 'Math' },
      { key: 'Science', label: isTe ? 'సైన్స్' : 'Science' },
      { key: 'English', label: isTe ? 'ఇంగ్లీష్' : 'English' },
      { key: 'Telugu', label: isTe ? 'తెలుగు' : 'Telugu' },
      { key: 'Social Studies', label: isTe ? 'సాంఘిక' : 'Social' }
    ];

    container.innerHTML = subjects.map(s => `
      <button type="button" class="planner-chip ${s.key === this.activeSubject ? 'active' : ''}" onclick="PlannerEngine.setSubjectFilter('${s.key}')">
        ${s.label}
      </button>
    `).join('');
  },

  renderDayChips(isTe) {
    const container = document.getElementById('planner-day-chips');
    if (!container) return;

    const days = [
      { key: 'all', label: isTe ? 'మొత్తం వారం' : 'All Days' },
      { key: 'Monday', label: isTe ? 'సోమ' : 'Mon' },
      { key: 'Tuesday', label: isTe ? 'మంగళ' : 'Tue' },
      { key: 'Wednesday', label: isTe ? 'బుధ' : 'Wed' },
      { key: 'Thursday', label: isTe ? 'గురు' : 'Thu' },
      { key: 'Friday', label: isTe ? 'శుక్ర' : 'Fri' },
      { key: 'Saturday', label: isTe ? 'శని' : 'Sat' },
      { key: 'Sunday', label: isTe ? 'ఆది' : 'Sun' }
    ];

    container.innerHTML = days.map(d => `
      <button type="button" class="planner-chip ${d.key === this.activeDay ? 'active' : ''}" onclick="PlannerEngine.setDayFilter('${d.key}')">
        ${d.label}
      </button>
    `).join('');
  },

  renderKPIs(tasks, settings, isTe) {
    // Filter tasks for this grade
    const gradeTasks = tasks.filter(t => !t.grade || t.grade === this.activeGrade);
    const completedTasks = gradeTasks.filter(t => t.done);
    const totalCount = gradeTasks.length;
    const completedCount = completedTasks.length;
    const pendingCount = totalCount - completedCount;
    const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    // Completed study minutes
    const loggedMinutes = completedTasks.reduce((sum, t) => sum + (t.duration || 30), 0);
    const targetMinutes = settings.dailyTimeGoalMinutes || 120;

    const tasksNumEl = document.getElementById('pl-tasks-completed-num');
    const tasksSubEl = document.getElementById('pl-tasks-completed-sub');
    const progressFill = document.getElementById('pl-tasks-progress-fill');
    const timeNumEl = document.getElementById('pl-time-logged-num');
    const timeSubEl = document.getElementById('pl-time-logged-sub');
    const pendingNumEl = document.getElementById('pl-pending-tasks-num');
    const streakNumEl = document.getElementById('pl-streak-num');

    if (tasksNumEl) tasksNumEl.textContent = `${completedCount} / ${totalCount}`;
    if (tasksSubEl) tasksSubEl.textContent = isTe ? `${pct}% లక్ష్యాలు పూర్తయ్యాయి` : `${pct}% tasks completed today`;
    if (progressFill) progressFill.style.width = `${pct}%`;

    if (timeNumEl) timeNumEl.textContent = `${loggedMinutes} / ${targetMinutes} ${isTe ? 'నిమి' : 'Mins'}`;
    if (timeSubEl) timeSubEl.textContent = isTe
      ? `లక్ష్యం: ${(targetMinutes / 60).toFixed(1)} గంటలు ప్రతిరోజు`
      : `Target: ${(targetMinutes / 60).toFixed(1)} Hours Daily`;

    if (pendingNumEl) pendingNumEl.textContent = `${pendingCount} ${isTe ? 'టాస్క్‌లు' : 'Tasks'}`;
    
    const user = StorageManager.getUser();
    if (streakNumEl) streakNumEl.textContent = `${user.streak || 4} ${isTe ? 'రోజులు' : 'Days'}`;
  },

  renderAIRecommendation(isTe) {
    const recText = document.getElementById('pl-ai-rec-text');
    const recBadge = document.getElementById('pl-ai-rec-badge');
    if (!recText) return;

    const history = StorageManager.getQuizHistory();
    let weakSubject = null;
    let lowestScore = 101;

    if (history && history.length > 0) {
      const stats = {};
      history.forEach(q => {
        const s = q.subject || 'Mathematics';
        if (!stats[s]) stats[s] = { count: 0, totalPct: 0 };
        stats[s].count++;
        stats[s].totalPct += (q.percentage || 0);
      });

      Object.keys(stats).forEach(s => {
        const avg = Math.round(stats[s].totalPct / stats[s].count);
        if (avg < 75 && avg < lowestScore) {
          lowestScore = avg;
          weakSubject = s;
        }
      });
    }

    if (weakSubject) {
      if (recBadge) recBadge.textContent = isTe ? "⚡ AI బలహీన అంశాల హెచ్చరిక" : "⚡ AI Adaptive Nudge";
      recText.textContent = isTe
        ? `గమనించాను! మీ ఇటీవలి ${weakSubject} క్విజ్ స్కోరు ${lowestScore}%. తరగతి ${this.activeGrade} పబ్లిక్ పరీక్షలలో ఉత్తమ ఫలితాల కోసం, నేడు సాయంత్రం 45 నిమిషాల ప్రత్యేక రివిజన్ సమయాన్ని కేటాయించాలని అనన్య మేడమ్ సూచిస్తున్నారు.`
        : `I analyzed your quiz history: your current accuracy in ${weakSubject} is ${lowestScore}%. For Class ${this.activeGrade} exam readiness, Ananya Ma'am suggests adding an extra 45-minute targeted revision slot today.`;
    } else {
      if (recBadge) recBadge.textContent = isTe ? "✨ సమతుల్య స్టడీ సలహా" : "✨ Balanced Study Pace";
      recText.textContent = isTe
        ? `అద్భుతమైన సమతుల్యత! ఈరోజు గణితం మరియు సైన్స్ సమస్యలను 9-దశల పద్ధతిలో సాధించడానికి మీ టైమ్‌టేబుల్ సిద్ధంగా ఉంది. రోజువారీ లక్ష్యాలను పూర్తి చేసి మీ స్ట్రీక్‌ను కాపాడుకోండి!`
        : `Great learning pace! Complete today's planned Mathematics and Science problem-solving sessions using the 9-Step AI Method to maintain your Grade A+ standing.`;
    }
  },

  renderTimetable(tasks, isTe) {
    // Apply filters
    const filtered = tasks.filter(t => {
      if (t.grade && t.grade !== this.activeGrade) return false;
      if (this.activeSubject !== 'all' && t.subject !== this.activeSubject) return false;
      if (this.activeDay !== 'all' && t.day !== this.activeDay) return false;
      if (this.statusFilter === 'pending' && t.done) return false;
      if (this.statusFilter === 'completed' && !t.done) return false;
      return true;
    });

    // Update counts
    const gradeTasks = tasks.filter(t => !t.grade || t.grade === this.activeGrade);
    const countAll = gradeTasks.length;
    const countPending = gradeTasks.filter(t => !t.done).length;
    const countCompleted = gradeTasks.filter(t => t.done).length;

    const elAll = document.getElementById('pl-count-all');
    const elPending = document.getElementById('pl-count-pending');
    const elCompleted = document.getElementById('pl-count-completed');
    if (elAll) elAll.textContent = countAll;
    if (elPending) elPending.textContent = countPending;
    if (elCompleted) elCompleted.textContent = countCompleted;

    const dailyContainer = document.getElementById('planner-daily-slots-view');
    const weeklyContainer = document.getElementById('planner-weekly-grid-view');

    if (this.viewMode === 'daily') {
      if (dailyContainer) dailyContainer.style.display = 'grid';
      if (weeklyContainer) weeklyContainer.style.display = 'none';
      this.renderDailySlots(filtered, isTe);
    } else {
      if (dailyContainer) dailyContainer.style.display = 'none';
      if (weeklyContainer) weeklyContainer.style.display = 'grid';
      this.renderWeeklyGrid(gradeTasks, isTe);
    }
  },

  renderDailySlots(filtered, isTe) {
    const container = document.getElementById('planner-daily-slots-view');
    if (!container) return;

    const slots = [
      { key: 'morning', icon: '🌅', titleEn: 'Morning Focus', titleTe: 'ఉదయపు చదువు', time: '06:00 AM - 08:00 AM' },
      { key: 'afternoon', icon: '☀️', titleEn: 'Afternoon & Homework', titleTe: 'మధ్యాహ్న హోంవర్క్', time: '04:00 PM - 06:00 PM' },
      { key: 'evening', icon: '🌆', titleEn: 'Evening Concept Study', titleTe: 'సాయంత్రం ముఖ్య పాఠాలు', time: '06:30 PM - 08:00 PM' },
      { key: 'night', icon: '🌙', titleEn: 'Night Revision & Self-Test', titleTe: 'రాత్రి రివిజన్ & క్విజ్', time: '08:30 PM - 09:30 PM' }
    ];

    container.innerHTML = slots.map(slot => {
      const slotTasks = filtered.filter(t => (t.slot || 'evening') === slot.key);
      const title = isTe ? slot.titleTe : slot.titleEn;

      let tasksHtml = '';
      if (slotTasks.length === 0) {
        tasksHtml = `
          <div class="slot-empty-state">
            <span>${isTe ? 'ఈ సమయంలో ఇంకా టాస్క్‌లు లేవు' : 'No tasks scheduled in this slot'}</span>
          </div>
        `;
      } else {
        tasksHtml = slotTasks.map(t => this.renderTaskCardHtml(t, isTe)).join('');
      }

      return `
        <div class="time-slot-card">
          <div class="time-slot-header">
            <div style="display: flex; align-items: center; gap: 0.6rem;">
              <div class="slot-icon-wrap" style="background: rgba(37, 99, 235, 0.08);">${slot.icon}</div>
              <div>
                <strong style="font-size: 0.95rem; color: var(--color-text-main);">${title}</strong>
                <div style="font-size: 0.75rem; color: var(--color-text-muted);">${slot.time}</div>
              </div>
            </div>
            <span class="badge badge-neutral" style="font-size: 0.72rem;">${slotTasks.length} ${isTe ? 'టాస్క్‌లు' : 'Tasks'}</span>
          </div>
          <div class="slot-tasks-container">
            ${tasksHtml}
          </div>
        </div>
      `;
    }).join('');
  },

  renderTaskCardHtml(task, isTe) {
    const sLower = (task.subject || 'mathematics').toLowerCase();
    let subClass = 'math';
    let subIcon = '📐';
    if (sLower.includes('sci')) { subClass = 'science'; subIcon = '🔬'; }
    else if (sLower.includes('eng')) { subClass = 'english'; subIcon = '📖'; }
    else if (sLower.includes('tel')) { subClass = 'telugu'; subIcon = '🪶'; }
    else if (sLower.includes('soc')) { subClass = 'social'; subIcon = '🌍'; }

    const p = task.priority || 'medium';
    const pClass = p === 'high' ? 'high' : p === 'medium' ? 'medium' : 'normal';
    const pLabel = p === 'high' ? (isTe ? 'ముఖ్యం' : 'High') : p === 'medium' ? (isTe ? 'మధ్యస్థం' : 'Medium') : (isTe ? 'సాధారణం' : 'Normal');

    return `
      <div class="study-task-card ${task.done ? 'completed' : ''}" id="task-card-${task.id}">
        <div class="task-card-header">
          <div style="display: flex; align-items: center; gap: 0.5rem;">
            <input type="checkbox" class="task-checkbox-custom" ${task.done ? 'checked' : ''} onchange="PlannerEngine.toggleTask(${task.id})">
            <span class="task-subject-tag ${subClass}">${subIcon} ${task.subject}</span>
          </div>
          <span class="task-priority-tag ${pClass}">• ${pLabel}</span>
        </div>

        <h4 class="task-card-title">${escapeHtml(task.title)}</h4>
        ${task.notes ? `<p class="task-card-notes">📝 ${escapeHtml(task.notes)}</p>` : ''}

        <div class="task-card-footer">
          <span class="task-time-pill">⏱️ ${task.duration || 45} ${isTe ? 'నిమి' : 'mins'} • ${task.day || 'Today'}</span>
          <div class="task-actions-group">
            <button type="button" class="task-action-btn" title="Study with AI Teacher" onclick="PlannerEngine.studyTaskWithAI(${task.id})">
              🤖 ${isTe ? 'AI గురువుతో నేర్చుకోండి' : 'Study with AI'}
            </button>
            <button type="button" class="task-action-btn" title="Edit" onclick="PlannerEngine.openTaskModal(${task.id})">
              ✏️
            </button>
            <button type="button" class="task-action-btn" style="color: var(--color-danger);" title="Delete" onclick="PlannerEngine.deleteTask(${task.id})">
              🗑️
            </button>
          </div>
        </div>
      </div>
    `;
  },

  renderWeeklyGrid(tasks, isTe) {
    const container = document.getElementById('planner-weekly-grid-view');
    if (!container) return;

    const days = [
      { key: 'Monday', en: 'Monday', te: 'సోమవారం' },
      { key: 'Tuesday', en: 'Tuesday', te: 'మంగళవారం' },
      { key: 'Wednesday', en: 'Wednesday', te: 'బుధవారం' },
      { key: 'Thursday', en: 'Thursday', te: 'గురువారం' },
      { key: 'Friday', en: 'Friday', te: 'శుక్రవారం' },
      { key: 'Saturday', en: 'Saturday', te: 'శనివారం' },
      { key: 'Sunday', en: 'Sunday', te: 'ఆదివారం' }
    ];

    const currentDayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][new Date().getDay()];

    container.innerHTML = days.map(d => {
      const dayTasks = tasks.filter(t => t.day === d.key);
      const totalMinutes = dayTasks.reduce((acc, t) => acc + (t.duration || 30), 0);
      const totalHours = (totalMinutes / 60).toFixed(1);
      const isToday = d.key === currentDayName;

      return `
        <div class="weekly-day-col ${isToday ? 'today' : ''}">
          <div class="weekly-col-header">
            <div class="weekly-day-name">${isTe ? d.te : d.en}</div>
            <div class="weekly-day-hours">${totalHours} ${isTe ? 'గంటలు' : 'Hrs'} • ${dayTasks.length} ${isTe ? 'పాఠాలు' : 'tasks'}</div>
          </div>
          <div class="weekly-tasks-list">
            ${dayTasks.length === 0 ? `<div style="text-align: center; color: var(--color-text-muted); font-size: 0.72rem; padding: 1rem 0;">-</div>` : dayTasks.map(t => `
              <div class="weekly-mini-task ${t.done ? 'done' : ''}" onclick="PlannerEngine.toggleTask(${t.id})">
                <strong>${t.subject}</strong>: ${escapeHtml(t.title)}
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');
  },

  renderSubjectHoursDistribution(tasks, isTe) {
    const container = document.getElementById('planner-subject-hours-distribution');
    const totalBadge = document.getElementById('pl-total-weekly-hours-badge');
    if (!container) return;

    const gradeTasks = tasks.filter(t => !t.grade || t.grade === this.activeGrade);

    const subjects = [
      { key: 'Mathematics', en: 'Mathematics', te: 'గణితం', icon: '📐' },
      { key: 'Science', en: 'Science', te: 'సైన్స్', icon: '🔬' },
      { key: 'English', en: 'English', te: 'ఆంగ్లం', icon: '📖' },
      { key: 'Telugu', en: 'Telugu', te: 'తెలుగు', icon: '🪶' },
      { key: 'Social Studies', en: 'Social Studies', te: 'సాంఘిక శాస్త్రం', icon: '🌍' }
    ];

    let totalAllMinutes = 0;

    const cardsHtml = subjects.map(s => {
      const subTasks = gradeTasks.filter(t => t.subject === s.key);
      const totalMin = subTasks.reduce((sum, t) => sum + (t.duration || 30), 0);
      totalAllMinutes += totalMin;
      const hours = (totalMin / 60).toFixed(1);
      const pct = Math.min(100, Math.round((totalMin / 240) * 100)); // 4 hours scale

      return `
        <div class="sub-dist-card">
          <div class="sub-dist-icon">${s.icon}</div>
          <div class="sub-dist-title">${isTe ? s.te : s.en}</div>
          <div class="sub-dist-hours">${hours} <span style="font-size: 0.8rem; font-weight: 500;">${isTe ? 'గంటలు' : 'Hrs'}</span></div>
          <div class="sub-dist-bar-wrap">
            <div class="sub-dist-bar-fill" style="width: ${pct}%;"></div>
          </div>
          <div style="font-size: 0.72rem; color: var(--color-text-muted); margin-top: 0.4rem;">
            ${subTasks.length} ${isTe ? 'టాస్క్‌లు షెడ్యూల్ అయ్యాయి' : 'tasks planned'}
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = cardsHtml;

    if (totalBadge) {
      const totalHours = (totalAllMinutes / 60).toFixed(1);
      totalBadge.textContent = isTe
        ? `మొత్తం వారపు చదువు: ${totalHours} గంటలు`
        : `Total Planned: ${totalHours} Hours`;
    }
  },

  renderExamsGrid(exams, isTe) {
    const container = document.getElementById('planner-exams-grid');
    if (!container) return;

    const gradeExams = exams.filter(e => !e.grade || e.grade === this.activeGrade);

    if (gradeExams.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 2.5rem; background: var(--color-bg-surface-subtle); border: 1px dashed var(--color-border); border-radius: var(--radius-md);">
          <span style="font-size: 2rem; display: block; margin-bottom: 0.5rem;">📅</span>
          <strong>${isTe ? 'రాబోయే పరీక్షలు ఏవీ నమోదు కాలేదు' : 'No Upcoming Exams Scheduled'}</strong>
          <p style="font-size: 0.85rem; color: var(--color-text-muted); margin: 0.5rem 0 1rem;">
            ${isTe ? 'మీ పాఠశాల పరీక్ష తేదీలను ట్రాక్ చేయడానికి పైన ఉన్న "+ Add Upcoming Exam" బటన్ నొక్కండి.' : 'Add your school exam dates and syllabus to track countdown days and target scores.'}
          </p>
          <button type="button" class="btn btn-primary btn-sm" onclick="PlannerEngine.openExamModal()">
            + ${isTe ? 'పరీక్ష జోడించండి' : 'Add School Exam'}
          </button>
        </div>
      `;
      return;
    }

    container.innerHTML = gradeExams.map(ex => {
      const now = new Date();
      now.setHours(0, 0, 0, 0);
      const exDate = new Date(ex.date);
      exDate.setHours(0, 0, 0, 0);
      const diffMs = exDate - now;
      const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

      let countdownText = '';
      let badgeClass = 'normal';

      if (diffDays < 0) {
        countdownText = isTe ? 'పూర్తయింది' : 'Completed';
        badgeClass = 'normal';
      } else if (diffDays === 0) {
        countdownText = isTe ? '⚠️ నేడే పరీక్ష!' : '⚠️ Today!';
        badgeClass = 'urgent';
      } else if (diffDays === 1) {
        countdownText = isTe ? '⚠️ రేపే పరీక్ష!' : '⚠️ Tomorrow!';
        badgeClass = 'urgent';
      } else {
        countdownText = `⏳ ${diffDays} ${isTe ? 'రోజులు మిగిలి ఉన్నాయి' : 'Days Left'}`;
        if (diffDays <= 3) badgeClass = 'urgent';
      }

      return `
        <div class="exam-card">
          <div>
            <div class="exam-card-header">
              <div>
                <span class="badge badge-neutral" style="font-size: 0.72rem; margin-bottom: 0.3rem;">${ex.subject}</span>
                <h4 class="exam-title">${escapeHtml(ex.title)}</h4>
                <div class="exam-date-text">📅 ${ex.date}</div>
              </div>
              <span class="exam-countdown-badge ${badgeClass}">${countdownText}</span>
            </div>

            <div class="exam-syllabus-box">
              <strong>${isTe ? 'సిలబస్ & అంశాలు:' : 'Syllabus & Notes:'}</strong>
              <div>${escapeHtml(ex.notes || 'Full chapter revision & formula practice')}</div>
            </div>
          </div>

          <div class="exam-card-footer">
            <span style="font-size: 0.8rem; font-weight: 700; color: var(--color-primary);">
              🎯 ${isTe ? 'టార్గెట్ స్కోరు:' : 'Target:'} ${escapeHtml(ex.targetScore || 'Grade A+')}
            </span>
            <div style="display: flex; gap: 0.35rem;">
              <button type="button" class="btn btn-secondary btn-sm" onclick="PlannerEngine.prepareExamWithAI(${ex.id})">
                🚀 ${isTe ? 'ప్రిపేర్ అవ్వండి' : 'Prepare with AI'}
              </button>
              <button type="button" class="btn btn-outline btn-sm" style="color: var(--color-danger);" onclick="PlannerEngine.deleteExam(${ex.id})">
                🗑️
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  },

  updateFilterButtonsUI() {
    // Mode buttons
    const btnDaily = document.getElementById('pl-view-daily-btn');
    const btnWeekly = document.getElementById('pl-view-weekly-btn');
    if (this.viewMode === 'daily') {
      btnDaily?.classList.add('active');
      btnWeekly?.classList.remove('active');
    } else {
      btnWeekly?.classList.add('active');
      btnDaily?.classList.remove('active');
    }

    // Status tabs
    ['all', 'pending', 'completed'].forEach(st => {
      const tab = document.getElementById(`pl-tab-${st}`);
      if (tab) {
        if (this.statusFilter === st) tab.classList.add('active');
        else tab.classList.remove('active');
      }
    });
  },

  setClass(grade) {
    this.activeGrade = parseInt(grade, 10);
    StorageManager.setGrade(this.activeGrade);
    App.selectGrade(this.activeGrade, true);
    this.render();
  },

  setSubjectFilter(subject) {
    this.activeSubject = subject;
    const settings = StorageManager.getPlannerSettings();
    settings.activeSubjectFilter = subject;
    StorageManager.savePlannerSettings(settings);
    this.render();
  },

  setDayFilter(day) {
    this.activeDay = day;
    const settings = StorageManager.getPlannerSettings();
    settings.activeDayFilter = day;
    StorageManager.savePlannerSettings(settings);
    this.render();
  },

  setViewMode(mode) {
    this.viewMode = mode;
    const settings = StorageManager.getPlannerSettings();
    settings.viewMode = mode;
    StorageManager.savePlannerSettings(settings);
    this.render();
  },

  setStatusFilter(status) {
    this.statusFilter = status;
    const settings = StorageManager.getPlannerSettings();
    settings.activeStatusFilter = status;
    StorageManager.savePlannerSettings(settings);
    this.render();
  },

  toggleTask(id) {
    StorageManager.togglePlannerTask(id);
    this.render();
    App.renderDashboardData();

    const isTe = StorageManager.getLang() === 'te';
    App.showToast(isTe ? "టాస్క్ అప్‌డేట్ అయింది! 🎯" : "Study task updated! 🎯", "✅");
  },

  openTaskModal(taskId = null) {
    const modal = document.getElementById('planner-task-modal');
    if (!modal) return;

    const titleEl = document.getElementById('task-modal-title');
    const idInput = document.getElementById('task-modal-id');
    const titleInput = document.getElementById('task-input-title');
    const subInput = document.getElementById('task-input-subject');
    const gradeInput = document.getElementById('task-input-grade');
    const dayInput = document.getElementById('task-input-day');
    const slotInput = document.getElementById('task-input-slot');
    const durInput = document.getElementById('task-input-duration');
    const pInput = document.getElementById('task-input-priority');
    const notesInput = document.getElementById('task-input-notes');

    if (taskId) {
      const tasks = StorageManager.getPlannerTasks();
      const target = tasks.find(t => t.id === taskId);
      if (target) {
        if (titleEl) titleEl.textContent = "Edit Study Task";
        if (idInput) idInput.value = target.id;
        if (titleInput) titleInput.value = target.title;
        if (subInput) subInput.value = target.subject;
        if (gradeInput) gradeInput.value = target.grade || this.activeGrade;
        if (dayInput) dayInput.value = target.day || "Monday";
        if (slotInput) slotInput.value = target.slot || "evening";
        if (durInput) durInput.value = target.duration || 45;
        if (pInput) pInput.value = target.priority || "medium";
        if (notesInput) notesInput.value = target.notes || "";
      }
    } else {
      if (titleEl) titleEl.textContent = "Add Study Task";
      if (idInput) idInput.value = "";
      if (titleInput) titleInput.value = "";
      if (subInput) subInput.value = this.activeSubject !== 'all' ? this.activeSubject : "Mathematics";
      if (gradeInput) gradeInput.value = this.activeGrade;
      if (dayInput) dayInput.value = this.activeDay !== 'all' ? this.activeDay : "Monday";
      if (slotInput) slotInput.value = "evening";
      if (durInput) durInput.value = "45";
      if (pInput) pInput.value = "medium";
      if (notesInput) notesInput.value = "";
    }

    modal.classList.add('active');
  },

  closeTaskModal() {
    const modal = document.getElementById('planner-task-modal');
    if (modal) modal.classList.remove('active');
  },

  saveTaskFromModal() {
    const idVal = document.getElementById('task-modal-id')?.value;
    const title = document.getElementById('task-input-title')?.value.trim();
    if (!title) return;

    const subject = document.getElementById('task-input-subject')?.value || 'Mathematics';
    const grade = parseInt(document.getElementById('task-input-grade')?.value, 10) || this.activeGrade;
    const day = document.getElementById('task-input-day')?.value || 'Monday';
    const slot = document.getElementById('task-input-slot')?.value || 'evening';
    const duration = parseInt(document.getElementById('task-input-duration')?.value, 10) || 45;
    const priority = document.getElementById('task-input-priority')?.value || 'medium';
    const notes = document.getElementById('task-input-notes')?.value.trim() || '';

    if (idVal) {
      // Update existing
      StorageManager.updatePlannerTask(parseInt(idVal, 10), {
        title, subject, grade, day, slot, duration, priority, notes
      });
      App.showToast("Study task updated successfully! ✏️", "✅");
    } else {
      // Create new
      const newTask = {
        id: Date.now(),
        title, subject, grade, day, slot, duration, priority, notes,
        done: false,
        date: new Date().toISOString().split('T')[0]
      };
      StorageManager.addPlannerTask(newTask);
      App.showToast("New study task scheduled! 🎯", "✅");
    }

    this.closeTaskModal();
    this.render();
    App.renderDashboardData();
  },

  deleteTask(id) {
    const isTe = StorageManager.getLang() === 'te';
    if (confirm(isTe ? "ఈ టాస్క్‌ను తొలగించాలనుకుంటున్నారా?" : "Are you sure you want to delete this study task?")) {
      StorageManager.deletePlannerTask(id);
      this.render();
      App.renderDashboardData();
      App.showToast("Task deleted.", "🗑️");
    }
  },

  studyTaskWithAI(id) {
    const tasks = StorageManager.getPlannerTasks();
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    const isTe = StorageManager.getLang() === 'te';
    App.openSubjectInChat(task.subject);

    const promptText = isTe
      ? `నా స్టడీ ప్లానర్‌లో ఉన్న ఈ అంశాన్ని నాకు 9-దశల పద్ధతిలో బోధించండి: "${task.title}". దీనిపై ముఖ్యమైన సూత్రాలు మరియు ఉదాహరణలను వివరించండి.`
      : `Please teach this scheduled topic from my study planner step-by-step: "${task.title}". Explain key formulas and real-world examples.`;

    ChatEngine.askSuggestedQuestion(promptText);
  },

  openExamModal(examId = null) {
    const modal = document.getElementById('planner-exam-modal');
    if (!modal) return;

    const titleEl = document.getElementById('exam-modal-title');
    const idInput = document.getElementById('exam-modal-id');
    const titleInput = document.getElementById('exam-input-title');
    const subInput = document.getElementById('exam-input-subject');
    const dateInput = document.getElementById('exam-input-date');
    const targetInput = document.getElementById('exam-input-target');
    const notesInput = document.getElementById('exam-input-notes');

    if (examId) {
      const exams = StorageManager.getPlannerExams();
      const target = exams.find(e => e.id === examId);
      if (target) {
        if (titleEl) titleEl.textContent = "Edit Upcoming Exam";
        if (idInput) idInput.value = target.id;
        if (titleInput) titleInput.value = target.title;
        if (subInput) subInput.value = target.subject;
        if (dateInput) dateInput.value = target.date;
        if (targetInput) targetInput.value = target.targetScore || "";
        if (notesInput) notesInput.value = target.notes || "";
      }
    } else {
      if (titleEl) titleEl.textContent = "Add Upcoming School Exam";
      if (idInput) idInput.value = "";
      if (titleInput) titleInput.value = "";
      if (subInput) subInput.value = "Mathematics";
      if (dateInput) dateInput.value = new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0];
      if (targetInput) targetInput.value = "95/100 (Grade A+)";
      if (notesInput) notesInput.value = "";
    }

    modal.classList.add('active');
  },

  closeExamModal() {
    const modal = document.getElementById('planner-exam-modal');
    if (modal) modal.classList.remove('active');
  },

  saveExamFromModal() {
    const idVal = document.getElementById('exam-modal-id')?.value;
    const title = document.getElementById('exam-input-title')?.value.trim();
    const date = document.getElementById('exam-input-date')?.value;
    if (!title || !date) return;

    const subject = document.getElementById('exam-input-subject')?.value || 'Mathematics';
    const targetScore = document.getElementById('exam-input-target')?.value.trim() || 'Grade A+';
    const notes = document.getElementById('exam-input-notes')?.value.trim() || '';

    if (idVal) {
      const exams = StorageManager.getPlannerExams();
      const idx = exams.findIndex(e => e.id === parseInt(idVal, 10));
      if (idx !== -1) {
        exams[idx] = { ...exams[idx], title, subject, date, targetScore, notes };
        StorageManager.savePlannerExams(exams);
      }
      App.showToast("Exam schedule updated! 📅", "✅");
    } else {
      const newExam = {
        id: Date.now(),
        title, subject, date, targetScore, notes,
        grade: this.activeGrade
      };
      StorageManager.addPlannerExam(newExam);
      App.showToast("Upcoming exam schedule saved! 🎯", "✅");
    }

    this.closeExamModal();
    this.render();
  },

  deleteExam(id) {
    const isTe = StorageManager.getLang() === 'te';
    if (confirm(isTe ? "ఈ పరీక్ష షెడ్యూల్‌ను తొలగించాలనుకుంటున్నారా?" : "Are you sure you want to delete this upcoming exam schedule?")) {
      StorageManager.deletePlannerExam(id);
      this.render();
      App.showToast("Exam schedule removed.", "🗑️");
    }
  },

  prepareExamWithAI(id) {
    const exams = StorageManager.getPlannerExams();
    const exam = exams.find(e => e.id === id);
    if (!exam) return;

    const isTe = StorageManager.getLang() === 'te';
    App.openSubjectInChat(exam.subject);

    const promptText = isTe
      ? `నాకు రాబోయే "${exam.title}" (${exam.subject}) పరీక్ష కోసం ముఖ్యమైన ప్రశ్నలు మరియు రివిజన్ పాయింట్లను నేర్పించండి. సిలబస్: ${exam.notes || 'కీలక అధ్యాయాలు'}.`
      : `Please prepare me for my upcoming "${exam.title}" (${exam.subject}) school exam. Help me practice key formulas and board exam questions. Syllabus: ${exam.notes || 'core chapters'}.`;

    ChatEngine.askSuggestedQuestion(promptText);
  },

  openReminderModal() {
    const modal = document.getElementById('planner-reminder-modal');
    if (!modal) return;

    const settings = StorageManager.getPlannerSettings();
    const toggleEl = document.getElementById('reminder-toggle-enabled');
    const timeEl = document.getElementById('reminder-time-input');
    const goalEl = document.getElementById('reminder-daily-goal-hours');

    if (toggleEl) toggleEl.checked = settings.reminderEnabled !== false;
    if (timeEl) timeEl.value = settings.reminderTime || "17:00";
    if (goalEl) goalEl.value = settings.dailyTimeGoalMinutes || 120;

    modal.classList.add('active');
  },

  closeReminderModal() {
    const modal = document.getElementById('planner-reminder-modal');
    if (modal) modal.classList.remove('active');
  },

  saveReminderSettings() {
    const enabled = document.getElementById('reminder-toggle-enabled')?.checked;
    const time = document.getElementById('reminder-time-input')?.value || "17:00";
    const goalMin = parseInt(document.getElementById('reminder-daily-goal-hours')?.value, 10) || 120;

    const settings = StorageManager.getPlannerSettings();
    settings.reminderEnabled = enabled;
    settings.reminderTime = time;
    settings.dailyTimeGoalMinutes = goalMin;
    StorageManager.savePlannerSettings(settings);

    this.closeReminderModal();
    this.render();

    const isTe = StorageManager.getLang() === 'te';
    App.showToast(isTe ? "రిమైండర్ సెట్టింగ్స్ భద్రపరచబడ్డాయి! 🔔" : "Study reminder preferences saved! 🔔", "✅");
  },

  testReminderAlert() {
    const isTe = StorageManager.getLang() === 'te';
    const title = isTe ? "🔔 AI స్మార్ట్ లెర్న్ - చదువు సమయం!" : "🔔 AI SMART LEARN - Study Time!";
    const body = isTe
      ? "మీ రోజువారీ స్టడీ షెడ్యూల్ ప్రకారం సాయంత్రం ఫోకస్ సెషన్ ప్రారంభించండి."
      : "Time for your daily study focus session! Keep your learning streak alive.";

    if ("Notification" in window) {
      if (Notification.permission === "granted") {
        new Notification(title, { body, icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎓</text></svg>" });
      } else if (Notification.permission !== "denied") {
        Notification.requestPermission();
      }
    }

    App.showToast(`${title} ${body}`, "🔔");
  },

  autoGenerateSchedule() {
    const isTe = StorageManager.getLang() === 'te';
    const grade = this.activeGrade;

    const curriculumMap = {
      1: [
        { title: "Fun with Numbers & Addition counting", subject: "Mathematics", slot: "morning", day: "Monday", duration: 30 },
        { title: "English Phonics & Alphabet sounds (A to Z)", subject: "English", slot: "afternoon", day: "Tuesday", duration: 30 },
        { title: "తెలుగు అచ్చులు & హల్లుల గుర్తింపు", subject: "Telugu", slot: "evening", day: "Wednesday", duration: 30 },
        { title: "Clean Habits & Good Manners (EVS)", subject: "Science", slot: "morning", day: "Thursday", duration: 30 }
      ],
      5: [
        { title: "Fractions & Decimals: Word problems practice", subject: "Mathematics", slot: "morning", day: "Monday", duration: 45 },
        { title: "States of Matter: Solids, Liquids, and Gases experiment", subject: "Science", slot: "evening", day: "Tuesday", duration: 45 },
        { title: "Telugu Neethi Padyalu & Simple Grammar", subject: "Telugu", slot: "afternoon", day: "Wednesday", duration: 30 },
        { title: "English Reading Comprehension & Adjectives", subject: "English", slot: "evening", day: "Thursday", duration: 45 },
        { title: "Our Andhra Pradesh Geography & Monuments", subject: "Social Studies", slot: "morning", day: "Friday", duration: 45 }
      ],
      8: [
        { title: "Linear Equations in One Variable (AP SCERT Ch 3)", subject: "Mathematics", slot: "morning", day: "Monday", duration: 45 },
        { title: "Cell Structure & Functions Plant vs Animal Diagram", subject: "Science", slot: "evening", day: "Monday", duration: 45 },
        { title: "తెలుగు సంధులు: సవర్ణదీర్ఘ & గుణ సంధి సూత్రాలు", subject: "Telugu", slot: "afternoon", day: "Tuesday", duration: 30 },
        { title: "Force & Pressure: Daily life applications", subject: "Science", slot: "morning", day: "Wednesday", duration: 45 },
        { title: "Active & Passive Voice transformation rules", subject: "English", slot: "evening", day: "Wednesday", duration: 45 },
        { title: "Indian Constitution & Fundamental Rights (Civics Ch 1)", subject: "Social Studies", slot: "morning", day: "Thursday", duration: 45 },
        { title: "Pythagorean Theorem & Right Triangle exercises", subject: "Mathematics", slot: "evening", day: "Friday", duration: 60 }
      ],
      10: [
        { title: "Quadratic Equations: Factorization & Formula method", subject: "Mathematics", slot: "morning", day: "Monday", duration: 60 },
        { title: "Refraction of Light at Curved Surfaces ray diagrams", subject: "Science", slot: "evening", day: "Monday", duration: 60 },
        { title: "తెలుగు శతక పద్యాలు & ప్రతిపదార్థాలు", subject: "Telugu", slot: "afternoon", day: "Tuesday", duration: 45 },
        { title: "Chemical Reactions & Balanced Equations (Physical Science)", subject: "Science", slot: "morning", day: "Wednesday", duration: 60 },
        { title: "Direct and Indirect Speech transformation", subject: "English", slot: "evening", day: "Thursday", duration: 45 },
        { title: "Nationalism in India (Social Studies Board prep)", subject: "Social Studies", slot: "morning", day: "Friday", duration: 60 },
        { title: "Trigonometry Identities & Heights & Distances", subject: "Mathematics", slot: "evening", day: "Saturday", duration: 60 }
      ]
    };

    const targetKey = grade <= 3 ? 1 : grade <= 6 ? 5 : grade <= 8 ? 8 : 10;
    const template = curriculumMap[targetKey];

    const generated = template.map((item, idx) => ({
      id: Date.now() + idx,
      title: item.title,
      subject: item.subject,
      grade: grade,
      day: item.day,
      slot: item.slot,
      duration: item.duration,
      priority: idx % 2 === 0 ? "high" : "medium",
      done: false,
      notes: `AP SCERT Class ${grade} Syllabus Target`
    }));

    StorageManager.savePlannerTasks(generated);
    this.render();
    App.renderDashboardData();

    App.showToast(isTe
      ? `తరగతి ${grade} కోసం ఆటోమేటిక్ AI టైమ్‌టేబుల్ సిద్ధమైంది! ⚡`
      : `Personalized AI timetable generated for Class ${grade}! ⚡`, "📅");
  },

  addRecommendedSession() {
    const isTe = StorageManager.getLang() === 'te';
    const history = StorageManager.getQuizHistory();
    let targetSub = "Science";

    if (history.length > 0) {
      const stats = {};
      history.forEach(q => {
        const s = q.subject || 'Mathematics';
        if (!stats[s]) stats[s] = { count: 0, totalPct: 0 };
        stats[s].count++;
        stats[s].totalPct += (q.percentage || 0);
      });
      let lowestAvg = 101;
      Object.keys(stats).forEach(s => {
        const avg = Math.round(stats[s].totalPct / stats[s].count);
        if (avg < lowestAvg) {
          lowestAvg = avg;
          targetSub = s;
        }
      });
    }

    const currentDay = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][new Date().getDay()];

    const newTask = {
      id: Date.now(),
      title: `${targetSub} Revision: Key Concepts & Mistake Correction`,
      subject: targetSub,
      grade: this.activeGrade,
      day: currentDay,
      slot: "evening",
      duration: 45,
      priority: "high",
      done: false,
      notes: "Ananya Ma'am AI Recommended Revision Block"
    };

    StorageManager.addPlannerTask(newTask);
    this.render();
    App.renderDashboardData();

    App.showToast(isTe
      ? `సిఫార్సు చేసిన ${targetSub} రివిజన్ సెషన్ నేటి సాయంత్రం షెడ్యూల్‌లో చేర్చబడింది! ⚡`
      : `AI recommended ${targetSub} revision slot added to today's schedule! ⚡`, "📅");
  },

  openChatWithWeakSubject() {
    const history = StorageManager.getQuizHistory();
    let targetSub = "Science";
    if (history.length > 0) {
      const stats = {};
      history.forEach(q => {
        const s = q.subject || 'Mathematics';
        if (!stats[s]) stats[s] = { count: 0, totalPct: 0 };
        stats[s].count++;
        stats[s].totalPct += (q.percentage || 0);
      });
      let lowest = 101;
      Object.keys(stats).forEach(s => {
        const avg = Math.round(stats[s].totalPct / stats[s].count);
        if (avg < lowest) { lowest = avg; targetSub = s; }
      });
    }

    App.openSubjectInChat(targetSub);
  }
};

/* ==========================================================================
   5.5 ADMIN CONTROLLER (LOCAL DEMO DATA)
   ========================================================================== */
const AdminEngine = {
  allStudents: [],

  async init() {
    await this.fetchOverview();
    await this.fetchStudents();
    await this.fetchLogs();
  },

  async fetchOverview() {
    this.renderFallbackOverview();
  },

  renderOverview(stats) {
    if (!stats) return;
    const elTot = document.getElementById('admin-stat-total-students');
    const elQuiz = document.getElementById('admin-stat-total-quizzes');
    const elTask = document.getElementById('admin-stat-total-tasks');
    const elScore = document.getElementById('admin-stat-avg-score');

    if (elTot) elTot.textContent = stats.totalStudents ?? 1;
    if (elQuiz) elQuiz.textContent = stats.totalQuizzesAttempted ?? 0;
    if (elTask) elTask.textContent = stats.totalStudyTasks ?? 0;
    if (elScore) elScore.textContent = `${stats.averageQuizScore ?? 0}%`;
  },

  renderFallbackOverview() {
    const quizzes = StorageManager.getQuizHistory();
    const tasks = StorageManager.getPlannerTasks();
    const avgScore = StorageManager.getAverageQuizScore();
    this.renderOverview({
      totalStudents: 1,
      totalQuizzesAttempted: quizzes.length,
      totalStudyTasks: tasks.length,
      averageQuizScore: avgScore
    });
  },

  async fetchStudents() {
    this.renderFallbackStudents();
  },

  renderFallbackStudents() {
    const u = StorageManager.getUser();
    const qCount = StorageManager.getQuizHistory().length;
    const avg = StorageManager.getAverageQuizScore();
    this.allStudents = [
      {
        id: u.id || 'std_demo_1',
        name: u.name,
        email: u.email || 'priya@aismartlearn.com',
        grade: u.grade,
        board: u.board,
        quizzesCompleted: qCount,
        averageScore: avg,
        studyHours: 12.5,
        role: u.role || 'student',
        createdAt: new Date().toISOString()
      }
    ];
    this.renderStudents(this.allStudents);
  },

  renderStudents(list) {
    const tbody = document.getElementById('admin-student-tbody');
    if (!tbody) return;

    if (!list || list.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 2rem; color: var(--color-text-muted);">No student records found.</td></tr>`;
      return;
    }

    tbody.innerHTML = list.map(s => `
      <tr>
        <td>
          <div style="font-weight: 700; color: var(--color-text);">${escapeHtml(s.name)}</div>
          <div style="font-size: 0.75rem; color: var(--color-text-muted);">${escapeHtml(s.email)}</div>
        </td>
        <td>
          <select class="admin-grade-select" onchange="AdminEngine.updateStudentGrade('${s.id}', this.value)" style="padding: 0.25rem 0.5rem; border-radius: var(--radius-sm); border: 1px solid var(--color-border); background: var(--color-bg); color: var(--color-text); font-size: 0.85rem;">
            ${[1,2,3,4,5,6,7,8,9,10].map(g => `<option value="${g}" ${g === s.grade ? 'selected' : ''}>Class ${g}</option>`).join('')}
          </select>
        </td>
        <td><span class="badge ${s.board?.includes('AP') ? 'badge-blue' : 'badge-purple'}">${escapeHtml(s.board || 'AP SCERT')}</span></td>
        <td style="font-weight: 700;">${s.quizzesCompleted || 0}</td>
        <td>
          <span style="font-weight: 700; color: ${(s.averageScore || 0) >= 70 ? 'var(--color-success)' : 'var(--color-accent)'};">
            ${s.averageScore || 0}%
          </span>
        </td>
        <td>${s.studyHours ? s.studyHours + 'h' : '0h'}</td>
        <td>
          <button type="button" class="admin-action-btn delete" onclick="AdminEngine.deleteStudent('${s.id}')">
            Remove 🗑️
          </button>
        </td>
      </tr>
    `).join('');
  },

  filterStudents(term) {
    const q = (term || '').toLowerCase().trim();
    if (!q) {
      this.renderStudents(this.allStudents);
      return;
    }
    const filtered = this.allStudents.filter(s => 
      s.name?.toLowerCase().includes(q) ||
      s.email?.toLowerCase().includes(q) ||
      `class ${s.grade}`.includes(q) ||
      s.board?.toLowerCase().includes(q)
    );
    this.renderStudents(filtered);
  },

  async updateStudentGrade(studentId, newGrade) {
    const student = this.allStudents.find(s => s.id === studentId);
    if (student) {
      student.grade = parseInt(newGrade, 10);
      if (student.id === StorageManager.getUser().id) {
        const user = StorageManager.getUser();
        user.grade = student.grade;
        StorageManager.setUser(user);
        StorageManager.setGrade(student.grade);
      }
    }
    this.renderStudents(this.allStudents);
    App.showToast(`Updated student to Class ${newGrade} ✅`, "🎓");
  },

  async deleteStudent(studentId) {
    if (!confirm("Are you sure you want to remove this student account? This action cannot be undone.")) return;
    this.allStudents = this.allStudents.filter(s => s.id !== studentId);
    this.renderStudents(this.allStudents);
    this.renderOverview({ totalStudents: this.allStudents.length, totalQuizzesAttempted: 0, totalStudyTasks: 0, averageQuizScore: 0 });
    App.showToast("Student removed from this local demo.", "🗑️");
  },

  async fetchLogs() {
    this.renderFallbackLogs();
  },

  renderFallbackLogs() {
    this.renderLogs([
      { time: new Date().toISOString(), level: 'INFO', action: 'ADMIN_INIT', user: 'admin@aismartlearn.com', ip: '127.0.0.1' },
      { time: new Date(Date.now() - 3600000).toISOString(), level: 'SECURITY', action: 'RBAC_VERIFIED', user: 'system', ip: '127.0.0.1' }
    ]);
  },

  renderLogs(logs) {
    const tbody = document.getElementById('admin-logs-tbody');
    if (!tbody) return;

    if (!logs || logs.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding: 1.5rem; color: var(--color-text-muted);">No system audit logs found.</td></tr>`;
      return;
    }

    tbody.innerHTML = logs.slice(0, 15).map(l => {
      const timeStr = l.time ? new Date(l.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : 'Now';
      const badgeClass = l.level === 'SECURITY' ? 'badge-purple' : l.level === 'WARN' ? 'badge-yellow' : 'badge-green';
      return `
        <tr>
          <td style="font-family: monospace; font-size: 0.75rem;">${timeStr}</td>
          <td><span class="badge ${badgeClass}" style="font-size: 0.68rem;">${escapeHtml(l.level || 'INFO')}</span></td>
          <td style="font-weight: 600; font-family: monospace; font-size: 0.8rem;">${escapeHtml(l.action || '-')}</td>
          <td>${escapeHtml(l.user || 'System')}</td>
          <td style="font-family: monospace; font-size: 0.75rem; color: var(--color-text-muted);">${escapeHtml(l.ip || '127.0.0.1')}</td>
        </tr>
      `;
    }).join('');
  },

  async exportDatabase() {
    const data = {
      exportedAt: new Date().toISOString(),
      source: 'Local browser storage',
      user: StorageManager.getUser(),
      quizHistory: StorageManager.getQuizHistory(),
      plannerTasks: StorageManager.getPlannerTasks(),
      students: this.allStudents
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ai_smart_learn_local_backup_${new Date().toISOString().slice(0,10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    App.showToast("Local data exported successfully! 💾", "📦");
  }
};

/* ==========================================================================
   6. MASTER APPLICATION CONTROLLER
   ========================================================================== */
const HERO_PREVIEW_PROMPTS = {
  primary: {
    en: [
      { q: "Why do plants need sunlight?", a: "Plants use sunlight to make their own food in their leaves. Think of sunlight as the energy that powers a tiny kitchen inside each leaf." },
      { q: "What is 2 + 3?", a: "Start at 2 and count forward 3 steps: 3, 4, 5. So 2 + 3 = 5." },
      { q: "Why does ice melt in the sun?", a: "The sun warms the ice. When ice gets enough heat, it changes from a solid into liquid water." }
    ],
    te: [
      { q: "మొక్కలకు సూర్యకాంతి ఎందుకు అవసరం?", a: "మొక్కలు తమ ఆకుల్లో ఆహారం తయారు చేసుకోవడానికి సూర్యకాంతిని ఉపయోగిస్తాయి. ప్రతి ఆకులోని చిన్న వంటగదికి సూర్యకాంతి శక్తినిస్తుందని ఊహించుకోండి." },
      { q: "2 + 3 ఎంత?", a: "2 నుంచి ముందుకు 3 సంఖ్యలు లెక్కించండి: 3, 4, 5. కాబట్టి 2 + 3 = 5." },
      { q: "ఎండలో మంచు ఎందుకు కరుగుతుంది?", a: "సూర్యుడు మంచును వేడి చేస్తాడు. తగినంత వేడి వచ్చినప్పుడు మంచు ఘన పదార్థం నుంచి ద్రవ నీరుగా మారుతుంది." }
    ]
  },
  elementary: {
    en: [
      { key: "photosynthesis", q: "Can you explain Photosynthesis in simple words with a daily life example?", a: "Think of a green leaf as a mini kitchen! Sunlight gives the heat, water comes from roots, and carbon dioxide comes from air—together they make glucose (plant food) and release oxygen." },
      { key: "water_cycle", q: "How does rain form in the water cycle?", a: "The sun warms water in rivers and ponds so it rises as water vapour. High in the cool sky, it forms clouds and falls back to Earth as rain." },
      { key: "math_fraction", q: "Explain 1/2 + 1/4 with a pizza example.", a: "Imagine a pizza cut into 4 equal slices. 1/2 is 2 slices, and 1/4 is 1 slice. Together, 2 + 1 = 3 slices, which is 3/4 of the pizza!" }
    ],
    te: [
      { key: "photosynthesis", q: "కిరణజన్య సంయోగక్రియను రోజువారీ ఉదాహరణతో వివరించండి.", a: "ఒక ఆకుపచ్చ ఆకును చిన్న వంటగదిగా ఊహించుకోండి. సూర్యకాంతి, వేర్ల నుంచి వచ్చే నీరు, గాలిలోని కార్బన్ డయాక్సైడ్ కలిసి గ్లూకోజ్ అనే ఆహారాన్ని తయారు చేసి ఆక్సిజన్‌ను విడుదల చేస్తాయి." },
      { key: "water_cycle", q: "నీటి చక్రంలో వర్షం ఎలా కురుస్తుంది?", a: "సూర్యుని వేడికి నదులు మరియు చెరువులలోని నీరు ఆవిరిగా పైకి వెళుతుంది. ఆకాశంలో చల్లబడి మేఘాలుగా మారి వర్షంగా భూమిపై పడుతుంది." },
      { key: "math_fraction", q: "1/2 + 1/4 ను పిజ్జా ఉదాహరణతో వివరించండి.", a: "ఒక పిజ్జాను 4 సమాన ముక్కలుగా కోసినట్లు ఊహించుకోండి. 1/2 అంటే 2 ముక్కలు, 1/4 అంటే 1 ముక్క. కలిపితే 3 ముక్కలు, అంటే మొత్తం 3/4 భాగం." }
    ]
  },
  middle: {
    en: [
      { q: "Explain photosynthesis with a daily-life example.", a: "A green leaf is like a tiny kitchen. It uses sunlight, water and carbon dioxide to make glucose for the plant, and releases oxygen into the air." },
      { q: "Solve this: x + 5 = 12.", a: "Subtract 5 from both sides: x = 12 - 5, so x = 7. Check: 7 + 5 = 12." },
      { q: "Why does the Moon appear to change shape?", a: "The Moon keeps a round shape. As it orbits Earth, sunlight reaches different portions of the side we can see, creating the phases." }
    ],
    te: [
      { q: "కిరణజన్య సంయోగక్రియను రోజువారీ ఉదాహరణతో వివరించండి.", a: "ఆకుపచ్చ ఆకును ఒక చిన్న వంటగదిగా ఊహించుకోండి. అది సూర్యకాంతి, నీరు, కార్బన్ డయాక్సైడ్‌తో మొక్కకు గ్లూకోజ్ అనే ఆహారాన్ని తయారు చేసి, ఆక్సిజన్‌ను గాలిలోకి విడుదల చేస్తుంది." },
      { q: "దీనిని పరిష్కరించండి: x + 5 = 12.", a: "రెండు వైపుల నుంచి 5 తీసేయండి: x = 12 - 5, కాబట్టి x = 7. తనిఖీ: 7 + 5 = 12." },
      { q: "చంద్రుడు ఆకారం మారినట్లు ఎందుకు కనిపిస్తాడు?", a: "చంద్రుడు ఎప్పుడూ గుండ్రంగానే ఉంటాడు. భూమి చుట్టూ తిరిగేటప్పుడు మనకు కనిపించే భాగంపై సూర్యకాంతి వేర్వేరుగా పడటం వల్ల దశలు కనిపిస్తాయి." }
    ]
  },
  secondary: {
    en: [
      { q: "Explain Fleming's Left-Hand Rule.", a: "Stretch the thumb, forefinger and middle finger of your left hand at right angles. The forefinger shows the magnetic field, the middle finger the current, and the thumb the force." },
      { q: "Solve x² - 5x + 6 = 0.", a: "Factor the expression: (x - 2)(x - 3) = 0. Therefore x = 2 or x = 3." },
      { q: "What does Ohm's law tell us?", a: "Ohm's law is V = I × R: voltage equals current multiplied by resistance. If resistance stays the same, more voltage produces more current." }
    ],
    te: [
      { q: "ఫ్లెమింగ్ ఎడమచేతి నియమాన్ని వివరించండి.", a: "ఎడమ చేతి బొటనవేలు, చూపుడువేలు, మధ్యవేలును పరస్పరం లంబంగా చాపండి. చూపుడువేలు అయస్కాంత క్షేత్రాన్ని, మధ్యవేలు విద్యుత్ ప్రవాహాన్ని, బొటనవేలు బలాన్ని సూచిస్తాయి." },
      { q: "x² - 5x + 6 = 0 ను పరిష్కరించండి.", a: "వ్యక్తీకరణను గుణక రూపంలో రాయండి: (x - 2)(x - 3) = 0. అందువల్ల x = 2 లేదా x = 3." },
      { q: "ఓమ్ నియమం ఏమి చెబుతుంది?", a: "ఓమ్ నియమం V = I × R: వోల్టేజ్ = విద్యుత్ ప్రవాహం × నిరోధం. నిరోధం మారకపోతే, వోల్టేజ్ పెరిగినప్పుడు ప్రవాహం కూడా పెరుగుతుంది." }
    ]
  }
};

const QUICK_QUIZ_QUESTIONS = {
  en: [
    { q: "Which part of a plant mainly makes its food?", options: ["Root", "Leaf", "Flower", "Stem"], correct: 1, explanation: "Leaves use sunlight, water and carbon dioxide to make food." },
    { q: "What is one half of 8?", options: ["2", "3", "4", "6"], correct: 2, explanation: "Half means divide by 2: 8 ÷ 2 = 4." },
    { q: "Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Jupiter", "Venus"], correct: 1, explanation: "Mars looks reddish because of iron-rich dust on its surface." }
  ],
  te: [
    { q: "మొక్కలో ప్రధానంగా ఏ భాగం ఆహారాన్ని తయారు చేస్తుంది?", options: ["వేరు", "ఆకు", "పువ్వు", "కాండం"], correct: 1, explanation: "ఆకులు సూర్యకాంతి, నీరు, కార్బన్ డయాక్సైడ్‌తో ఆహారాన్ని తయారు చేస్తాయి." },
    { q: "8లో సగం ఎంత?", options: ["2", "3", "4", "6"], correct: 2, explanation: "సగం అంటే 2తో భాగించడం: 8 ÷ 2 = 4." },
    { q: "ఎర్ర గ్రహం అని ఏ గ్రహాన్ని పిలుస్తారు?", options: ["భూమి", "అంగారకుడు", "గురుడు", "శుక్రుడు"], correct: 1, explanation: "ఉపరితలంపై ఇనుము కలిగిన ధూళి ఉండటం వల్ల అంగారకుడు ఎర్రగా కనిపిస్తాడు." }
  ]
};

const App = {
  init() {
    const savedTheme = StorageManager.getTheme();
    StorageManager.setTheme(savedTheme);

    const savedLang = StorageManager.getLang();
    const savedGrade = StorageManager.getGrade();
    this.setLanguage(savedLang, false);
    this.selectGrade(savedGrade, false);
    this.renderLandingSubjects(savedGrade);
    this.renderHeroPreviewChips();

    const currentUser = StorageManager.getUser();
    const navAdmin = document.getElementById('nav-item-admin');
    if (navAdmin) {
      navAdmin.style.display = (currentUser.isLoggedIn && currentUser.role === 'admin') ? 'inline-flex' : 'none';
    }

    this.renderDashboardData();
    this.updateUserBadgeUI();
    VoiceAssistant.init();
    ChatEngine.init();
    QuizEngine.init();
    if (typeof SiteTimeAgent !== 'undefined' && SiteTimeAgent.init) {
      SiteTimeAgent.init();
    }

    document.addEventListener('click', (e) => {
      const target = e.target;
      const notifWrapper = document.querySelector('.notif-wrapper');
      const dropdown = document.getElementById('notif-dropdown');
      if (notifWrapper && !notifWrapper.contains(target)) {
        dropdown?.classList.remove('show');
      }
      if (!target.closest('.nav-explore-wrapper')) this.closeExploreMenu();
      if (!target.closest('.user-nav-control')) this.closeGradeMenu();
      if (target.closest('#main-nav-links .nav-item')) this.closeMobileMenu();
      if (target === document.getElementById('quick-quiz-modal')) this.closeQuickQuiz();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeExploreMenu();
        this.closeGradeMenu();
        this.closeMobileMenu();
        this.closeQuickQuiz();
      }
    });
  },

  toggleTheme() {
    const current = StorageManager.getTheme();
    const next = current === 'dark' ? 'light' : 'dark';
    StorageManager.setTheme(next);
  },

  toggleNotifDropdown() {
    const dropdown = document.getElementById('notif-dropdown');
    dropdown?.classList.toggle('show');
  },

  navigate(viewId) {
    if (this.heroSpeechRecognition) this.heroSpeechRecognition.stop();
    this.stopHeroPreviewListening();
    this.closeMobileMenu();
    this.closeExploreMenu();
    this.closeGradeMenu();
    document.querySelectorAll('.view-section').forEach(sec => {
      sec.classList.remove('active');
    });

    const target = document.getElementById(`view-${viewId}`);
    if (target) {
      target.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    document.querySelectorAll('.nav-item').forEach(item => {
      if (item.getAttribute('data-view') === viewId) item.classList.add('active');
      else item.classList.remove('active');
    });

    const navLinks = document.getElementById('main-nav-links');
    if (navLinks) navLinks.style.display = '';

    if (viewId !== 'syllabus' && typeof document !== 'undefined' && document.body && document.body.classList) {
      document.body.classList.remove('c9-learning-active');
    }

    if (viewId === 'dashboard') {
      this.renderDashboardData();
    } else if (viewId === 'syllabus') {
      if (typeof SyllabusEngine !== 'undefined') SyllabusEngine.init();
    } else if (viewId === 'chat') {
      ChatEngine.renderActiveMessages();
      ChatEngine.renderSessionsList();
      if (typeof VoiceAssistant !== 'undefined') {
        VoiceAssistant.syncMicrophonePermissionState();
        if (VoiceAssistant.micPermissionState !== 'denied') {
          VoiceAssistant.hidePermissionAlert();
        }
      }
    } else if (viewId === 'quiz') {
      QuizEngine.init();
    } else if (viewId === 'analytics') {
      AnalyticsEngine.init();
    } else if (viewId === 'planner') {
      PlannerEngine.init();
    } else if (viewId === 'admin') {
      AdminEngine.init();
    }
  },

  scrollToSection(sectionId) {
    this.closeMobileMenu();
    this.closeExploreMenu();
    this.navigate('landing');
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  },

  setLanguage(lang, syncUI = true) {
    if (this._settingLanguage) return;
    this._settingLanguage = true;
    try {
      lang = lang === 'te' ? 'te' : 'en';
      if (syncUI && typeof VoiceAssistant !== 'undefined' && (VoiceAssistant.isSpeaking || VoiceAssistant.isPaused || VoiceAssistant.stepReadingSession)) {
        VoiceAssistant.stopSpeaking();
      }
      const sylEng = typeof SyllabusEngine !== 'undefined'
        ? SyllabusEngine
        : (typeof window !== 'undefined' ? window.SyllabusEngine : null);
      if (syncUI && sylEng) {
        sylEng.sentenceAutoPlaying = false;
        sylEng.stepWaitingNext = false;
        sylEng.aiLang = lang;
      }
      if (typeof StorageManager !== 'undefined' && StorageManager.setLang) {
        StorageManager.setLang(lang);
      }
      if (typeof document !== 'undefined') {
        document.documentElement?.setAttribute?.('lang', lang);

        const btnEn = document.getElementById('btn-lang-en');
        const btnTe = document.getElementById('btn-lang-te');

        if (lang === 'te') {
          btnTe?.classList?.add('active');
          btnEn?.classList?.remove('active');
          document.body?.classList?.add('telugu-text');
        } else {
          btnEn?.classList?.add('active');
          btnTe?.classList?.remove('active');
          document.body?.classList?.remove('telugu-text');
        }
      }

      if (typeof document !== 'undefined') {
        document.querySelectorAll('[data-en][data-te]').forEach(el => {
          const val = el.getAttribute?.(lang === 'te' ? 'data-te' : 'data-en');
          if (val !== null && val !== undefined && val !== '') el.textContent = val;
        });
        document.querySelectorAll('[data-en-aria-label][data-te-aria-label]').forEach(el => {
          const val = el.getAttribute?.(lang === 'te' ? 'data-te-aria-label' : 'data-en-aria-label');
          if (val !== null && val !== undefined && val !== '') el.setAttribute('aria-label', val);
        });
        const mobileMenuButton = document.getElementById('mobile-menu-btn');
        if (mobileMenuButton?.getAttribute?.('aria-expanded') === 'true') {
          mobileMenuButton.setAttribute('aria-label', lang === 'te' ? 'నావిగేషన్ మెనూని మూసివేయండి' : 'Close navigation menu');
        }

        const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
        document.querySelectorAll('[data-i18n]').forEach(el => {
          const key = el.getAttribute?.('data-i18n');
          if (key && dict[key]) el.textContent = dict[key];
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
          const key = el.getAttribute?.('data-i18n-placeholder');
          if (key && dict[key]) el.setAttribute('placeholder', dict[key]);
        });
      }

      this.updateUserBadgeUI();
      this.renderHeroPreviewChips();
      const heroBadge = document.getElementById('classModeBadge');
      const selectedGrade = StorageManager.getGrade();
      if (heroBadge) {
        heroBadge.textContent = lang === 'te' ? `${selectedGrade}వ తరగతి మోడ్` : `Class ${selectedGrade} Mode`;
      }
      if (document.getElementById('micBtn')?.getAttribute('aria-pressed') === 'true') {
        this.setHeroPreviewMicLabel(true);
      }

      if (syncUI) {
        this.updateDemoQuestionForGrade(StorageManager.getGrade(), lang);
        this.renderLandingSubjects(StorageManager.getGrade());
        this.renderDashboardData();
        ChatEngine.renderSuggestedChips();
        if (typeof VoiceAssistant !== 'undefined' && VoiceAssistant.setLanguage) {
          VoiceAssistant.setLanguage(lang);
        }
        if (document.getElementById('view-syllabus')?.classList.contains('active') && typeof SyllabusEngine !== 'undefined') {
          SyllabusEngine.render();
        }
        if (document.getElementById('view-analytics')?.classList.contains('active')) {
          AnalyticsEngine.render();
        }
        if (document.getElementById('view-planner')?.classList.contains('active')) {
          PlannerEngine.render();
        }
      }

      if (syncUI && typeof SiteTimeAgent !== 'undefined' && SiteTimeAgent.updateUI) {
        SiteTimeAgent.updateUI();
      }
      if (document.getElementById('quick-quiz-modal')?.classList.contains('active')) {
        this.renderQuickQuiz();
      }
    } finally {
      this._settingLanguage = false;
    }
  },

  exploreClassFromHome(grade) {
    this.selectGrade(grade, true);
    const subjSec = document.getElementById('subjects');
    if (subjSec && typeof subjSec.scrollIntoView === 'function') {
      subjSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  },

  selectGrade(grade, syncUI = true, fromSyllabus = false) {
    const val = StorageManager.setGrade(grade);

    document.querySelectorAll('.grade-pill').forEach(p => {
      if (parseInt(p.getAttribute('data-grade'), 10) === val) p.classList.add('active');
      else p.classList.remove('active');
    });

    let stageText = "Primary (Basic Stage)";
    if (val >= 3 && val <= 5) stageText = "Elementary (Foundation Stage)";
    else if (val >= 6 && val <= 8) stageText = "Middle School (Concept Stage)";
    else if (val >= 9) stageText = "High School (AP Board Exam Stage)";

    const stageBadge = document.getElementById('dash-stage-badge');
    if (stageBadge) stageBadge.textContent = stageText;

    const classPill = document.getElementById('dash-class-pill');
    if (classPill) classPill.textContent = `🎯 Class ${val} Student`;

    const heroBadge = document.getElementById('classModeBadge');
    if (heroBadge) {
      heroBadge.textContent = StorageManager.getLang() === 'te' ? `${val}వ తరగతి మోడ్` : `Class ${val} Mode`;
    }

    const chatMode = document.getElementById('chat-teaching-mode-pill');
    if (chatMode) chatMode.textContent = `Class ${val} AP SCERT`;

    ChatEngine.syncClassDropdown(val);
    this.updateDemoQuestionForGrade(val, StorageManager.getLang());

    if (syncUI) {
      this.renderLandingSubjects(val);
      this.renderDashboardSubjects(val);
      this.updateUserBadgeUI();
      ChatEngine.renderSuggestedChips();
      if (!fromSyllabus && typeof SyllabusEngine !== 'undefined') {
        SyllabusEngine.selectClass(val, false);
      }
    }
  },

  renderLandingSubjects(grade) {
    const grid = document.getElementById('landing-subjects-grid');
    if (!grid || typeof AP_SCERT_SYLLABUS === 'undefined') return;
    const cls = AP_SCERT_SYLLABUS[grade] || AP_SCERT_SYLLABUS[8];
    if (!cls) return;

    const lang = StorageManager.getLang();
    const isTe = lang === 'te';
    const badge = document.getElementById('landing-subjects-class-badge');
    const title = document.getElementById('landing-subjects-title');
    if (badge) {
      badge.textContent = isTe
        ? `ఆంధ్రప్రదేశ్ రాష్ట్ర బోర్డు • ${grade}వ తరగతి అధికారిక పాఠ్యాంశం`
        : `AP SCERT • CLASS ${grade} OFFICIAL CURRICULUM`;
    }
    if (title) {
      title.textContent = isTe
        ? `${grade}వ తరగతి సబ్జెక్టులు (${cls.subjects.length})`
        : `Class ${grade} AP SCERT Subjects (${cls.subjects.length})`;
    }

    grid.innerHTML = cls.subjects.map(s => {
      const sLang = typeof SyllabusEngine !== 'undefined' && SyllabusEngine.resolveSubjectLang
        ? SyllabusEngine.resolveSubjectLang(s, grade, lang)
        : lang;
      const isSubTe = sLang === 'te';
      const isSubHi = sLang === 'hi';
      const done = typeof SyllabusEngine !== 'undefined' ? SyllabusEngine.getSubjectStats(s).done : 0;
      const subName = typeof SyllabusEngine !== 'undefined' ? SyllabusEngine.getSubName(s, sLang) : s.name;
      const subBook = typeof SyllabusEngine !== 'undefined' ? SyllabusEngine.getSubBook(s, sLang) : s.textbookTitle;
      const subDesc = typeof SyllabusEngine !== 'undefined' ? SyllabusEngine.getSubDesc(s, sLang) : s.description;
      const verBadge = s.verified
        ? ''
        : `<span class="badge" style="font-size:0.7rem; background:rgba(245,158,11,0.16); color:#f59e0b;">${isSubHi ? '⚠ विषय सत्यापन लंबित' : (isSubTe ? '⚠ ఇంకా ధృవీకరించబడలేదు' : '⚠ Not Verified Yet')}</span>`;
      const chaptersLbl = isSubHi ? 'अध्याय' : (isSubTe ? 'అధ్యాయాలు' : 'Chapters');
      const doneLbl = isSubHi ? 'पूर्ण' : (isSubTe ? 'పూర్తి' : 'Done');
      const exploreLbl = isSubHi ? 'अन्वेषण करें →' : (isSubTe ? 'అన్వేషించండి →' : 'Explore →');
      return `
        <div class="subject-box" onclick="SyllabusEngine.openSubjectByName(${grade}, '${escapeQuotes(s.name)}')">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.5rem;">
            <div class="subject-icon">${s.icon}</div>
            ${verBadge}
          </div>
          <div class="subject-name">${escapeHtml(subName)}</div>
          <div class="subject-telugu-name">${escapeHtml(subBook)}</div>
          <div class="subject-desc">${escapeHtml(subDesc)}</div>
          <div style="margin-top:0.85rem; display:flex; justify-content:space-between; align-items:center; font-size:0.8rem; font-weight:700; color:var(--color-primary);">
            <span>📖 ${s.chapters.length} ${chaptersLbl} (${done} ${doneLbl})</span>
            <span class="subject-explore-btn">${exploreLbl}</span>
          </div>
        </div>
      `;
    }).join('');
  },

  renderDashboardSubjects(grade) {
    const container = document.getElementById('dashboard-subjects-container');
    const countLbl = document.getElementById('dash-subject-count-lbl');
    if (!container) return;

    const lang = StorageManager.getLang();
    const isTe = lang === 'te';
    const cls = typeof AP_SCERT_SYLLABUS !== 'undefined' ? AP_SCERT_SYLLABUS[grade] : null;
    const subList = cls ? cls.subjects : [];

    if (countLbl) {
      countLbl.textContent = isTe
        ? `${grade}వ తరగతి కోసం ${subList.length} అధికారిక సబ్జెక్టులు`
        : `Showing ${subList.length} Official AP SCERT Subjects for Class ${grade}`;
    }

    if (typeof SyllabusEngine !== 'undefined') {
      const stats = SyllabusEngine.getClassStats(grade);
      const lessonsVal = document.getElementById('metric-lessons-val');
      if (lessonsVal && stats.total > 0) {
        lessonsVal.textContent = `${stats.done} / ${stats.total}`;
      }
    }

    container.innerHTML = subList.map(s => {
      const sLang = typeof SyllabusEngine !== 'undefined' && SyllabusEngine.resolveSubjectLang
        ? SyllabusEngine.resolveSubjectLang(s, grade, lang)
        : lang;
      const isSubTe = sLang === 'te';
      const isSubHi = sLang === 'hi';
      const st = typeof SyllabusEngine !== 'undefined'
        ? SyllabusEngine.getSubjectStats(s)
        : { total: s.chapters.length, done: 0, pct: 0 };
      const subName = typeof SyllabusEngine !== 'undefined' ? SyllabusEngine.getSubName(s, sLang) : s.name;
      const subBook = typeof SyllabusEngine !== 'undefined' ? SyllabusEngine.getSubBook(s, sLang) : s.textbookTitle;
      const subDesc = typeof SyllabusEngine !== 'undefined' ? SyllabusEngine.getSubDesc(s, sLang) : s.description;
      const chapLbl = isSubHi ? 'अध्याय' : (isSubTe ? 'అధ్యాయాలు' : 'Chapters');
      const btnChapLbl = isSubHi ? 'अध्याय 📖' : (isSubTe ? 'పాఠాలు 📖' : 'Chapters 📖');
      const btnAiLbl = isSubHi ? 'एआई शिक्षक 🚀' : (isSubTe ? 'గురువు 🚀' : 'AI Tutor 🚀');
      return `
        <div class="dash-subject-card" onclick="SyllabusEngine.openSubjectByName(${grade}, '${escapeQuotes(s.name)}')">
          <div class="dash-sub-top">
            <div class="dash-sub-icon">${s.icon}</div>
            <div>
              <div class="dash-sub-name">${escapeHtml(subName)}</div>
              <div class="dash-sub-telugu">${escapeHtml(subBook)}</div>
            </div>
          </div>
          <p class="dash-sub-desc">${escapeHtml(subDesc)}</p>
          <div class="dash-sub-footer" style="flex-wrap:wrap; gap:0.5rem;">
            <span>📖 ${st.done}/${st.total} ${chapLbl} (${st.pct}%)</span>
            <div style="display:flex; gap:0.4rem;">
              <button type="button" class="btn btn-outline btn-sm" onclick="event.stopPropagation(); SyllabusEngine.openSubjectByName(${grade}, '${escapeQuotes(s.name)}')">
                ${btnChapLbl}
              </button>
              <button type="button" class="btn btn-secondary btn-sm" onclick="event.stopPropagation(); App.openSubjectInChat('${escapeQuotes(s.name)}')">
                ${btnAiLbl}
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  },

  openSubjectInChat(subjectName) {
    let targetSub = "Mathematics";
    let focusSub = subjectName;
    const sLower = subjectName.toLowerCase();
    if (sLower.includes("math") || sLower.includes("గణితం")) targetSub = "Mathematics";
    else if (sLower.includes("physical") || sLower.includes("physics") || sLower.includes("భౌతిక")) targetSub = "Physics";
    else if (sLower.includes("chemistry") || sLower.includes("రసాయన")) targetSub = "Chemistry";
    else if (sLower.includes("biolog") || sLower.includes("జీవ")) targetSub = "Biology";
    else if (sLower.includes("computer") || sLower.includes("coding") || sLower.includes("కంప్యూటర్")) targetSub = "Computer Science";
    else if (sLower.includes("science") || sLower.includes("evs") || sLower.includes("శాస్త్రం") || sLower.includes("పరిసరాల")) targetSub = "Science";
    else if (sLower.includes("hindi") || sLower.includes("हिन्द") || sLower.includes("हिंदी") || sLower.includes("హిందీ")) targetSub = "Hindi";
    else if (sLower.includes("english") || sLower.includes("ఆంగ్ల")) targetSub = "English";
    else if (sLower.includes("telugu") || sLower.includes("తెలుగు")) targetSub = "Telugu";
    else if (sLower.includes("social") || sLower.includes("సాంఘిక")) targetSub = "Social Studies";

    focusSub = targetSub;
    const grade = StorageManager.getGrade();
    const isFixedHindi = targetSub === "Hindi" && Number(grade) >= 6 && Number(grade) <= 10;
    const isFixedTelugu = targetSub === "Telugu";
    const chatSub = ["Physics", "Chemistry", "Biology"].includes(targetSub)
      ? "Science"
      : (targetSub === "Hindi" && !isFixedHindi ? "English" : targetSub);
    ChatEngine.selectSubject(chatSub);
    this.navigate('chat');
    const isTe = isFixedTelugu || StorageManager.getLang() === 'te';
    const prompt = isFixedHindi
      ? `कृपया कक्षा ${grade} हिन्दी (द्वितीय भाषा) के एक महत्वपूर्ण पाठ और मुख्य व्याकरण बिंदु को सरल उदाहरणों के साथ चरणबद्ध रूप से समझाइए।`
      : (isTe
        ? `నాకు తరగతి ${grade} ${ChatEngine.getTeluguSubjectName(focusSub)} లో ముఖ్యమైన అంశాన్ని దశలవారీగా, నిజజీవిత ఉదాహరణతో వివరించండి.`
        : `Please explain an important Class ${grade} topic in ${focusSub} step-by-step with a real-world example.`);
    ChatEngine.askSuggestedQuestion(prompt);
  },

  handleSidebarNav(key) {
    document.querySelectorAll('.sidebar-link').forEach(link => link.classList.remove('active'));
    event?.currentTarget?.classList?.add('active');

    if (key === 'overview') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (key === 'my_subjects') {
      document.getElementById('dashboard-subjects-container')?.scrollIntoView({ behavior: 'smooth' });
    } else if (key === 'smart_notes') {
      this.navigate('syllabus');
      this.showToast(StorageManager.getLang() === 'te' ? "అధ్యాయాల సారాంశం మరియు ముఖ్య పాయింట్లు సిద్ధంగా ఉన్నాయి!" : "Chapter revision notes and important points loaded!", "📝");
    } else if (key === 'homework') {
      this.openFeatureDemo('homework');
    } else if (key === 'quiz') {
      this.navigate('quiz');
    } else if (key === 'planner') {
      this.navigate('planner');
    } else if (key === 'progress') {
      this.navigate('analytics');
    }
  },

  openFeatureDemo(featureKey) {
    const lang = StorageManager.getLang();
    const isTe = lang === 'te';
    const grade = StorageManager.getGrade();

    if (featureKey === 'teacher') {
      this.navigate('chat');
      ChatEngine.askSampleDemoQuestion();
    } else if (featureKey === 'voice') {
      this.navigate('chat');
      if (typeof VoiceAssistant !== 'undefined') {
        VoiceAssistant.openStudioModal();
        const welcomeMsg = TRANSLATIONS[lang]?.video_welcome || TRANSLATIONS.en.video_welcome;
        VoiceAssistant.speak(welcomeMsg, null, { lang });
      }
    } else if (featureKey === 'syllabus') {
      this.navigate('syllabus');
      if (typeof SyllabusEngine !== 'undefined') {
        SyllabusEngine.selectClass(grade, false);
      }
    } else if (featureKey === 'quiz') {
      this.navigate('quiz');
    } else if (featureKey === 'homework') {
      ChatEngine.selectSubject('Mathematics');
      this.navigate('chat');
      const demoQ = isTe
        ? `${grade}వ తరగతి గణితం: పైథాగరస్ సిద్ధాంతం ప్రకారం భుజాలు 3 సెం.మీ. మరియు 4 సెం.మీ. అయితే కర్ణం ఎంత? దశలవారీగా వివరించండి.`
        : `Class ${grade} Homework: Using the Pythagorean theorem, if two sides are 3 cm and 4 cm, find the hypotenuse step by step.`;
      ChatEngine.askSuggestedQuestion(demoQ);
      const textarea = document.getElementById('chat-user-textarea');
      textarea?.focus();
    } else if (featureKey === 'planner') {
      this.navigate('planner');
    }
  },

  handleQuickAction(type) {
    this.handleSidebarNav(type);
  },

  renderDashboardData() {
    const user = StorageManager.getUser();
    const grade = user.grade || 8;

    const welcomeTitle = document.getElementById('dash-welcome-title');
    const welcomeSub = document.getElementById('dash-welcome-sub');
    const sideName = document.getElementById('sidebar-user-name');
    const sideMeta = document.getElementById('sidebar-user-meta');
    const sideAvatar = document.getElementById('sidebar-user-avatar');

    const isTe = StorageManager.getLang() === 'te';
    if (welcomeTitle) welcomeTitle.textContent = isTe ? `తిరిగి స్వాగతం, ${user.name}! 👋` : `Welcome Back, ${user.name}! 👋`;
    if (welcomeSub) welcomeSub.textContent = isTe ? `తరగతి ${grade} • ${user.board || 'AP State Board'} • ఈరోజు చదువుకోవడానికి సిద్ధంగా ఉన్నారా?` : `Class ${grade} Student • ${user.board || 'AP State Board'} • Ready to learn today?`;
    if (sideName) sideName.textContent = user.name;
    if (sideMeta) sideMeta.textContent = `Class ${grade} • ${user.board || 'AP State Board'}`;
    if (sideAvatar) sideAvatar.textContent = user.name.charAt(0).toUpperCase();

    this.renderDashboardSubjects(grade);

    const goalsList = document.getElementById('dashboard-goals-checklist');
    const goals = StorageManager.getGoals();
    if (goalsList) {
      goalsList.innerHTML = goals.map(g => `
        <div class="goal-item ${g.done ? 'done' : ''}" onclick="App.toggleGoal(${g.id})">
          <input type="checkbox" class="goal-checkbox" ${g.done ? 'checked' : ''}>
          <span style="flex: 1;">${g.text}</span>
          <button type="button" style="background: transparent; color: var(--color-danger); font-size: 0.85rem;" onclick="event.stopPropagation(); App.deleteGoal(${g.id})">✕</button>
        </div>
      `).join('');

      const doneCount = goals.filter(g => g.done).length;
      const pct = goals.length > 0 ? Math.round((doneCount / goals.length) * 100) : 0;
      const fillBar = document.getElementById('daily-goal-progress-fill');
      if (fillBar) fillBar.style.width = `${pct}%`;
    }

        const avgQuiz = StorageManager.getAverageQuizScore();
    const quizVal = document.getElementById('metric-quiz-val');
    const quizFill = document.getElementById('metric-quiz-fill');
    if (quizVal) quizVal.textContent = `${avgQuiz}%`;
    if (quizFill) quizFill.style.width = `${avgQuiz}%`;

    const recentsList = document.getElementById('dashboard-recent-activity-list');
    const recents = StorageManager.getRecents();
    if (recentsList) {
      recentsList.innerHTML = recents.slice(0, 4).map(r => `
        <div class="activity-item">
          <div class="activity-icon">📖</div>
          <div style="flex: 1;">
            <div class="activity-title">${r.title}</div>
            <div class="activity-meta">${r.type || 'Lesson'} • ${r.subject} • ${r.time}</div>
          </div>
          <span class="badge badge-green" style="font-size: 0.7rem;">${r.score || 'Reviewed'}</span>
        </div>
      `).join('');
    }
  },

  toggleGoal(id) {
    const goals = StorageManager.getGoals();
    const target = goals.find(g => g.id === id);
    if (target) {
      target.done = !target.done;
      StorageManager.setGoals(goals);
      this.renderDashboardData();
    }
  },

  deleteGoal(id) {
    let goals = StorageManager.getGoals();
    goals = goals.filter(g => g.id !== id);
    StorageManager.setGoals(goals);
    this.renderDashboardData();
  },

  addNewGoalPrompt() {
    const newText = prompt("Enter a new learning goal for today:");
    if (newText && newText.trim()) {
      const goals = StorageManager.getGoals();
      goals.push({ id: Date.now(), text: newText.trim(), done: false });
      StorageManager.setGoals(goals);
      this.renderDashboardData();
      this.showToast("New study goal added! 🎯", "✅");
    }
  },

  addNewRecentTopicPrompt() {
    const topic = prompt("Enter the chapter or lesson you studied:");
    if (topic && topic.trim()) {
      StorageManager.addRecent(topic.trim(), "Self Study", "School Textbook");
      this.renderDashboardData();
    }
  },

  handleLogout() {
    if (confirm("Are you sure you want to log out of your session?")) {
      StorageManager.clearUser();
      const navAdmin = document.getElementById('nav-item-admin');
      if (navAdmin) navAdmin.style.display = 'none';
      this.updateUserBadgeUI();
      this.renderDashboardData();
      this.navigate('landing');
      this.showToast("You have been logged out securely.", "👋");
    }
  },

  updateUserBadgeUI() {
    const user = StorageManager.getUser();
    const isLoggedIn = user.isLoggedIn === true;
    const lang = StorageManager.getLang();
    const displayName = isLoggedIn && user.name ? user.name : (lang === 'te' ? 'అతిథి విద్యార్థి' : 'Guest Student');
    const grade = StorageManager.getGrade();
    const classText = lang === 'te' ? `తరగతి ${grade}` : `Class ${grade}`;
    const avatar = document.getElementById('nav-user-avatar');
    const name = document.getElementById('nav-user-name');
    const authButton = document.getElementById('nav-auth-button');
    if (avatar) avatar.textContent = displayName.charAt(0).toUpperCase();
    if (name) name.textContent = isLoggedIn ? `${displayName} (${classText})` : `${displayName.split(' ')[0]} (${classText})`;
    document.querySelectorAll('.nav-grade-option').forEach(option => {
      const isSelected = Number(option.dataset.grade) === grade;
      option.classList.toggle('active', isSelected);
      option.setAttribute('aria-pressed', String(isSelected));
      option.textContent = lang === 'te' ? `${option.dataset.grade}వ తరగతి` : `Class ${option.dataset.grade}`;
    });
    if (authButton) {
      authButton.textContent = lang === 'te'
        ? (isLoggedIn ? 'సైన్ అవుట్' : 'సైన్ ఇన్')
        : (isLoggedIn ? 'Sign Out' : 'Sign In');
      authButton.setAttribute('aria-label', isLoggedIn ? 'Sign out of student account' : 'Sign in to student account');
    }
  },

  showToast(message, icon = "ℹ️") {
    const toast = document.getElementById('app-toast');
    const iconEl = document.getElementById('toast-icon');
    const textEl = document.getElementById('toast-text');
    if (toast && textEl) {
      if (iconEl) iconEl.textContent = icon;
      textEl.textContent = message;
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2800);
    }
  },

  updateDemoQuestionForGrade(grade, lang) {
    const stage = grade <= 2 ? 'primary' : grade <= 5 ? 'elementary' : grade <= 8 ? 'middle' : 'secondary';
    const item = HERO_PREVIEW_PROMPTS[stage][lang === 'te' ? 'te' : 'en'][0];
    const qEl = document.getElementById('hero-preview-q');
    const aEl = document.getElementById('hero-preview-a');
    if (qEl && aEl) {
      qEl.textContent = item.q;
      aEl.textContent = item.a;
    }
    const thinking = document.getElementById('hero-preview-thinking');
    if (thinking) thinking.hidden = true;
    this.clearHeroPreviewTyping();
    this.renderHeroPreviewChips();
  },

  renderHeroPreviewChips() {
    const container = document.getElementById('hero-preview-chips');
    if (!container) return;
    const grade = StorageManager.getGrade();
    const lang = StorageManager.getLang() === 'te' ? 'te' : 'en';
    const stage = grade <= 2 ? 'primary' : grade <= 5 ? 'elementary' : grade <= 8 ? 'middle' : 'secondary';
    container.replaceChildren();

    HERO_PREVIEW_PROMPTS[stage][lang].forEach((prompt, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'hero-preview-chip chip-btn';
      button.textContent = prompt.q;
      button.setAttribute('aria-label', prompt.q);
      if (prompt.key) button.dataset.q = prompt.key;
      button.addEventListener('click', () => this.askHeroPreviewPrompt(index));
      container.appendChild(button);
    });
  },

  askHeroPreviewPrompt(index) {
    const grade = StorageManager.getGrade();
    const lang = StorageManager.getLang() === 'te' ? 'te' : 'en';
    const stage = grade <= 2 ? 'primary' : grade <= 5 ? 'elementary' : grade <= 8 ? 'middle' : 'secondary';
    const prompt = HERO_PREVIEW_PROMPTS[stage][lang][index];
    if (prompt) this.showHeroPreviewResponse(prompt.q, prompt.a);
  },

  clearHeroPreviewTyping() {
    (this.heroPreviewPending || []).slice().forEach((entry) => {
      this.finishHeroPreviewTyping(entry, true);
    });
  },

  finishHeroPreviewTyping(entry, completeAnswer = false) {
    clearTimeout(entry.thinkingTimer);
    clearInterval(entry.typingTimer);
    if (completeAnswer) entry.answerEl.textContent = entry.answer;
    entry.thinkingEl.hidden = true;
    entry.listenButton.disabled = false;

    const pending = this.heroPreviewPending || [];
    const index = pending.indexOf(entry);
    if (index !== -1) pending.splice(index, 1);
    if (!pending.length && entry.statusEl) {
      entry.statusEl.textContent = StorageManager.getLang() === 'te' ? 'సమాధానం సిద్ధంగా ఉంది' : 'Answer ready';
    }
  },

  showHeroPreviewResponse(question, answer) {
    const chatBox = document.getElementById('chatBox');
    const statusEl = document.getElementById('hero-preview-status');
    if (!chatBox) return;

    if (this.heroSpeechRecognition) this.heroSpeechRecognition.stop();
    this.stopHeroPreviewListening();
    this.clearHeroPreviewTyping();

    const userMessage = document.createElement('div');
    userMessage.className = 'chat-bubble bubble-student msg user-msg';
    userMessage.textContent = question;

    const aiMessage = document.createElement('div');
    aiMessage.className = 'chat-bubble bubble-teacher msg ai-msg';

    const thinkingEl = document.createElement('div');
    thinkingEl.className = 'preview-thinking typing-indicator';
    const thinkingText = document.createElement('span');
    thinkingText.textContent = StorageManager.getLang() === 'te' ? 'AI టీచర్ ఆలోచిస్తోంది' : 'AI Teacher is thinking';
    const thinkingDots = document.createElement('span');
    thinkingDots.className = 'preview-thinking-dots';
    thinkingDots.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 3; i += 1) thinkingDots.appendChild(document.createElement('i'));
    thinkingEl.append(thinkingText, thinkingDots);

    const answerEl = document.createElement('div');
    answerEl.className = 'hero-dyn-answer';
    const listenButton = document.createElement('button');
    listenButton.type = 'button';
    listenButton.className = 'listen-pill';
    listenButton.disabled = true;
    listenButton.setAttribute('aria-label', StorageManager.getLang() === 'te' ? 'AI రోబో సమాధానాన్ని వినండి' : 'Listen to AI Robot response');
    const listenLabel = document.createElement('span');
    listenLabel.textContent = TRANSLATIONS[StorageManager.getLang() === 'te' ? 'te' : 'en'].preview_listen_btn;
    listenButton.appendChild(listenLabel);
    listenButton.addEventListener('click', () => VoiceService.readDomAloud(answerEl, { autoScroll: false }));

    const stopBtn = document.createElement('button');
    stopBtn.type = 'button';
    stopBtn.className = 'hero-voice-btn';
    stopBtn.textContent = StorageManager.getLang() === 'te' ? '⏹ ఆపు' : '⏹ Stop';
    stopBtn.addEventListener('click', () => VoiceService.stopSpeaking());

    const dynVoiceRow = document.createElement('div');
    dynVoiceRow.className = 'hero-voice-row';
    dynVoiceRow.append(listenButton, stopBtn);

    aiMessage.append(thinkingEl, answerEl, dynVoiceRow);
    chatBox.append(userMessage, aiMessage);
    chatBox.scrollTop = chatBox.scrollHeight;
    if (statusEl) statusEl.textContent = StorageManager.getLang() === 'te' ? 'AI టీచర్ ఆలోచిస్తోంది' : 'AI Teacher is thinking';

    const entry = {
      answer,
      answerEl,
      thinkingEl,
      listenButton,
      statusEl,
      thinkingTimer: null,
      typingTimer: null
    };
    if (!this.heroPreviewPending) this.heroPreviewPending = [];
    this.heroPreviewPending.push(entry);
    entry.thinkingTimer = setTimeout(() => {
      thinkingEl.hidden = true;
      const characters = Array.from(answer);
      let index = 0;
      entry.typingTimer = setInterval(() => {
        answerEl.textContent += characters[index];
        index += 1;
        if (index >= characters.length) {
          this.finishHeroPreviewTyping(entry);
        }
        chatBox.scrollTop = chatBox.scrollHeight;
      }, 12);
    }, 420);
  },

  getHeroPreviewAnswer(question) {
    const normalized = question.toLowerCase();
    const grade = StorageManager.getGrade();
    const lang = StorageManager.getLang() === 'te' ? 'te' : 'en';
    const stage = grade <= 2 ? 'primary' : grade <= 5 ? 'elementary' : grade <= 8 ? 'middle' : 'secondary';
    const prompts = HERO_PREVIEW_PROMPTS[stage][lang];
    const matched = prompts.find(prompt => prompt.q.toLowerCase() === normalized);
    if (matched) return matched.a;

    if (lang === 'te') {
      return `మంచి ప్రశ్న! ముందుగా ప్రశ్నలో ఇచ్చిన ముఖ్యమైన సమాచారాన్ని గుర్తించండి. తర్వాత దానికి సరిపోయే నియమం లేదా సూత్రాన్ని ఉపయోగించి చిన్న దశలుగా పరిష్కరించండి. "${question}" గురించి మరింత వివరంగా తెలుసుకోవడానికి AI టీచర్‌ను అడగండి.`;
    }
    return `Great question! First, identify the key information in the problem. Then choose the rule or formula that fits and work through one small step at a time. Ask the AI Teacher for a detailed explanation of "${question}".`;
  },

  speakHeroPreview() {
    const dynAnswers = document.querySelectorAll('#chatBox .bubble-teacher .hero-dyn-answer');
    const aEl = dynAnswers.length ? dynAnswers[dynAnswers.length - 1] : document.getElementById('hero-preview-a');
    if (VoiceService.isPaused) {
      VoiceService.resume();
      return;
    }
    if (!aEl || !VoiceService.readDomAloud(aEl, { autoScroll: false })) {
      VoiceService.notifyNoContentAvailable();
    }
  },

  askHeroPreview() {
    const input = document.getElementById('userInput');
    const val = input?.value.trim();
    if (!val) return;
    this.showHeroPreviewResponse(val, this.getHeroPreviewAnswer(val));
    input.value = '';
  },

  toggleHeroPreviewListening() {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const button = document.getElementById('micBtn');
    const status = document.getElementById('hero-preview-status');
    if (!button) return;

    if (this.heroSpeechRecognition) {
      this.heroSpeechRecognition.stop();
      this.stopHeroPreviewListening();
      return;
    }
    if (button.classList.contains('listening')) {
      this.stopHeroPreviewListening();
      return;
    }

    if (!Recognition) {
      button.classList.add('listening');
      button.setAttribute('aria-pressed', 'true');
      this.setHeroPreviewMicLabel(true);
      if (status) status.textContent = StorageManager.getLang() === 'te'
        ? 'మైక్రోఫోన్ డెమో: మీ ప్రశ్నను టైప్ చేయండి'
        : 'Microphone demo: type your question while the listening ring pulses';
      clearTimeout(this.heroMicTimer);
      this.heroMicTimer = setTimeout(() => this.stopHeroPreviewListening(), 2600);
      return;
    }

    const recognition = new Recognition();
    this.heroSpeechRecognition = recognition;
    recognition.lang = StorageManager.getLang() === 'te' ? 'te-IN' : 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      const input = document.getElementById('userInput');
      const result = event.results?.[0]?.[0]?.transcript;
      if (input && result) {
        input.value = result;
        this.askHeroPreview();
      }
    };
    recognition.onerror = (event) => {
      this.stopHeroPreviewListening();
      if (status) status.textContent = StorageManager.getLang() === 'te'
        ? 'వాయిస్ ఇన్‌పుట్ అందుబాటులో లేదు. ప్రశ్నను టైప్ చేయండి.'
        : `Voice input unavailable (${event.error}). Type your question instead.`;
    };
    recognition.onend = () => this.stopHeroPreviewListening();
    button.classList.add('listening');
    button.setAttribute('aria-pressed', 'true');
    this.setHeroPreviewMicLabel(true);
    if (status) status.textContent = StorageManager.getLang() === 'te' ? 'వింటున్నాను... మీ ప్రశ్న చెప్పండి' : 'Listening... ask your question';
    try {
      recognition.start();
    } catch (error) {
      this.stopHeroPreviewListening();
      console.error('Could not start voice input for the tutor preview.', error);
      this.showToast('Voice input could not start. Please type your question.', '🎙️');
    }
  },

  stopHeroPreviewListening() {
    const button = document.getElementById('micBtn');
    if (button) {
      button.classList.remove('listening');
      button.setAttribute('aria-pressed', 'false');
      this.setHeroPreviewMicLabel(false);
    }
    clearTimeout(this.heroMicTimer);
    this.heroSpeechRecognition = null;
  },

  setHeroPreviewMicLabel(isListening) {
    const button = document.getElementById('micBtn');
    if (!button) return;
    const lang = StorageManager.getLang();
    button.setAttribute('aria-label', isListening
      ? (lang === 'te' ? 'వాయిస్ ఇన్‌పుట్ ఆపండి' : 'Stop voice input')
      : (lang === 'te' ? 'వాయిస్ ఇన్‌పుట్ ప్రారంభించండి' : 'Start voice input'));
  },

  toggleExploreMenu(event) {
    event?.stopPropagation();
    const menu = document.getElementById('nav-explore-menu');
    const button = document.getElementById('nav-explore-toggle');
    if (!menu || !button) return;
    const isOpen = menu.classList.toggle('show');
    button.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) this.closeGradeMenu();
  },

  closeExploreMenu() {
    document.getElementById('nav-explore-menu')?.classList.remove('show');
    document.getElementById('nav-explore-toggle')?.setAttribute('aria-expanded', 'false');
  },

  toggleGradeMenu(event) {
    event?.stopPropagation();
    const menu = document.getElementById('nav-grade-menu');
    const button = document.getElementById('nav-user-badge');
    if (!menu || !button) return;
    const isOpen = menu.classList.toggle('show');
    button.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) this.closeExploreMenu();
  },

  closeGradeMenu() {
    document.getElementById('nav-grade-menu')?.classList.remove('show');
    document.getElementById('nav-user-badge')?.setAttribute('aria-expanded', 'false');
  },

  chooseGrade(grade) {
    this.selectGrade(grade);
    this.closeGradeMenu();
  },

  openQuickQuiz() {
    const modal = document.getElementById('quick-quiz-modal');
    if (!modal) return;
    if (!modal.classList.contains('active')) this.quickQuizReturnFocus = document.activeElement;
    this.closeExploreMenu();
    this.closeGradeMenu();
    this.closeMobileMenu();
    this.quickQuizState = { index: 0, score: 0, answered: null, complete: false };
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    this.renderQuickQuiz();
    requestAnimationFrame(() => modal.querySelector('.quick-quiz-option')?.focus());
  },

  closeQuickQuiz() {
    const modal = document.getElementById('quick-quiz-modal');
    if (!modal?.classList.contains('active')) return;
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    const returnTarget = this.quickQuizReturnFocus;
    this.quickQuizReturnFocus = null;
    const returnTargetInClosedMobileMenu = returnTarget?.closest('#main-nav-links')
      && !document.getElementById('main-nav-links')?.classList.contains('mobile-open')
      && window.matchMedia('(max-width: 1024px)').matches;
    if (returnTargetInClosedMobileMenu) {
      document.getElementById('mobile-menu-btn')?.focus();
    } else if (returnTarget?.isConnected
      && returnTarget.getClientRects().length > 0
      && getComputedStyle(returnTarget).visibility !== 'hidden') {
      returnTarget.focus();
    } else if (window.matchMedia('(max-width: 1024px)').matches) {
      document.getElementById('mobile-menu-btn')?.focus();
    } else {
      document.getElementById('nav-quick-quiz')?.focus();
    }
  },

  renderQuickQuiz() {
    const state = this.quickQuizState;
    const modal = document.getElementById('quick-quiz-modal');
    if (!state || !modal) return;
    const lang = StorageManager.getLang() === 'te' ? 'te' : 'en';
    const questions = QUICK_QUIZ_QUESTIONS[lang];
    const questionPanel = document.getElementById('quick-quiz-question-panel');
    const resultPanel = document.getElementById('quick-quiz-result');
    const progressLabel = document.getElementById('quick-quiz-progress-label');
    const progressFill = document.getElementById('quick-quiz-progress-fill');
    const nextButton = document.getElementById('quick-quiz-next');

    if (state.complete) {
      questionPanel.hidden = true;
      resultPanel.hidden = false;
      progressLabel.textContent = lang === 'te' ? 'క్విజ్ పూర్తయింది' : 'Quiz complete';
      progressFill.style.width = '100%';
      document.getElementById('quick-quiz-score-badge').textContent = `${state.score} / ${questions.length}`;
      document.getElementById('quick-quiz-result-title').textContent = state.score === questions.length
        ? (lang === 'te' ? 'అద్భుతమైన పని!' : 'Perfect score!')
        : (lang === 'te' ? 'చక్కగా ప్రయత్నించారు!' : 'Nice work!');
      document.getElementById('quick-quiz-result-message').textContent = lang === 'te'
        ? `${questions.length} ప్రశ్నల్లో ${state.score} సరైన సమాధానాలు. నేర్చుకుంటూ ఉండండి!`
        : `You answered ${state.score} of ${questions.length} questions correctly. Keep learning!`;
      return;
    }

    questionPanel.hidden = false;
    resultPanel.hidden = true;
    progressLabel.textContent = lang === 'te'
      ? `ప్రశ్న ${state.index + 1} / ${questions.length}`
      : `Question ${state.index + 1} of ${questions.length}`;
    progressFill.style.width = `${((state.index + 1) / questions.length) * 100}%`;
    const question = questions[state.index];
    document.getElementById('quick-quiz-question').textContent = question.q;
    const options = document.getElementById('quick-quiz-options');
    options.replaceChildren();
    question.options.forEach((option, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'quick-quiz-option';
      button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;
      button.disabled = state.answered !== null;
      button.addEventListener('click', () => this.answerQuickQuiz(index));
      if (state.answered !== null) {
        if (index === question.correct) button.classList.add('correct');
        else if (index === state.answered) button.classList.add('incorrect');
      }
      options.appendChild(button);
    });

    const feedback = document.getElementById('quick-quiz-feedback');
    feedback.className = 'quick-quiz-feedback';
    feedback.textContent = state.answered === null
      ? ''
      : `${state.answered === question.correct
        ? (lang === 'te' ? 'సరైన సమాధానం! ' : 'Correct! ')
        : (lang === 'te' ? 'ఇంకోసారి ప్రయత్నించండి. ' : 'Not quite. ')}${question.explanation}`;
    if (state.answered !== null) feedback.classList.add(state.answered === question.correct ? 'correct' : 'incorrect');
    nextButton.hidden = state.answered === null;
    document.getElementById('quick-quiz-next-label').textContent = state.index === questions.length - 1
      ? (lang === 'te' ? 'ఫలితాలు చూడండి' : 'See results')
      : (lang === 'te' ? 'తదుపరి ప్రశ్న' : 'Next question');
  },

  answerQuickQuiz(index) {
    const state = this.quickQuizState;
    if (!state || state.complete || state.answered !== null) return;
    const lang = StorageManager.getLang() === 'te' ? 'te' : 'en';
    const question = QUICK_QUIZ_QUESTIONS[lang][state.index];
    state.answered = index;
    if (index === question.correct) state.score += 1;
    this.renderQuickQuiz();
  },

  nextQuickQuiz() {
    const state = this.quickQuizState;
    if (!state || state.answered === null || state.complete) return;
    if (state.index === QUICK_QUIZ_QUESTIONS.en.length - 1) {
      state.complete = true;
    } else {
      state.index += 1;
      state.answered = null;
    }
    this.renderQuickQuiz();
  },

  openFullQuiz() {
    this.closeQuickQuiz();
    this.navigate('quiz');
  },

  setAuthFormError(formName, message) {
    const error = document.getElementById(`${formName}-error`);
    if (!error) return;
    error.textContent = message;
    error.hidden = !message;
  },

  async hashStudentPassword(password, saltHex) {
    const cryptoApi = window.crypto;
    if (!cryptoApi?.subtle || !cryptoApi.getRandomValues || !window.TextEncoder) {
      throw new Error('Password hashing is unavailable in this browser. Open the site in a modern browser over HTTPS or localhost.');
    }

    if (saltHex && !/^[a-f0-9]{32}$/i.test(saltHex)) {
      throw new Error('Saved password data is invalid. Please register again.');
    }

    const salt = saltHex
      ? Uint8Array.from(saltHex.match(/.{2}/g), byte => parseInt(byte, 16))
      : cryptoApi.getRandomValues(new Uint8Array(16));
    const key = await cryptoApi.subtle.importKey(
      'raw',
      new TextEncoder().encode(password),
      'PBKDF2',
      false,
      ['deriveBits']
    );
    const bits = await cryptoApi.subtle.deriveBits(
      { name: 'PBKDF2', salt, iterations: 120000, hash: 'SHA-256' },
      key,
      256
    );
    const toHex = bytes => Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
    return { salt: toHex(salt), hash: toHex(new Uint8Array(bits)) };
  },

  handleAuthAction() {
    if (StorageManager.getUser().isLoggedIn) {
      this.handleLogout();
      return;
    }
    this.openAuthModal('login');
  },

  openAuthModal(tab = 'login') {
    const modal = document.getElementById('auth-modal');
    this.setAuthFormError('login', '');
    this.setAuthFormError('register', '');
    const successPanel = document.getElementById('login-success-panel');
    if (successPanel) successPanel.hidden = true;
    this.switchAuthTab(tab);
    if (modal) modal.classList.add('active');
  },

  closeAuthModal() {
    if (this._loginRedirectTimer) {
      clearTimeout(this._loginRedirectTimer);
      this._loginRedirectTimer = null;
    }
    const modal = document.getElementById('auth-modal');
    if (modal) modal.classList.remove('active');
    const successPanel = document.getElementById('login-success-panel');
    if (successPanel) successPanel.hidden = true;
  },

  switchAuthTab(tab) {
    this.setAuthFormError('login', '');
    this.setAuthFormError('register', '');
    const successPanel = document.getElementById('login-success-panel');
    if (successPanel) successPanel.hidden = true;
    const tabLogin = document.getElementById('tab-login');
    const tabRegister = document.getElementById('tab-register');
    const tabAdmin = document.getElementById('tab-admin');
    const formLogin = document.getElementById('form-login');
    const formRegister = document.getElementById('form-register');
    const formAdmin = document.getElementById('form-admin');

    tabLogin?.classList.remove('active');
    tabRegister?.classList.remove('active');
    tabAdmin?.classList.remove('active');
    if (formLogin) formLogin.style.display = 'none';
    if (formRegister) formRegister.style.display = 'none';
    if (formAdmin) formAdmin.style.display = 'none';

    if (tab === 'register') {
      tabRegister?.classList.add('active');
      if (formRegister) formRegister.style.display = 'block';
    } else if (tab === 'admin') {
      tabAdmin?.classList.add('active');
      if (formAdmin) formAdmin.style.display = 'block';
    } else {
      tabLogin?.classList.add('active');
      if (formLogin) formLogin.style.display = 'block';
    }
  },

  handleLogin() {
    this.setAuthFormError('login', '');
    const username = document.getElementById('login-username')?.value.trim() || '';
    const password = document.getElementById('login-password')?.value || '';

    if (!username || !password.trim()) {
      this.setAuthFormError('login', 'Please enter both username and password.');
      return;
    }

    const grade = StorageManager.getGrade();
    const lang = StorageManager.getLang();
    const user = {
      id: `demo_${Date.now()}`,
      name: username,
      email: username,
      grade: grade,
      board: 'AP State Board (SCERT)',
      lang: lang,
      role: 'student',
      isLoggedIn: true,
      isDemoLogin: true,
      points: 100,
      streak: 1
    };

    StorageManager.setUser(user);
    const navAdmin = document.getElementById('nav-item-admin');
    if (navAdmin) navAdmin.style.display = 'none';

    this.updateUserBadgeUI();
    this.renderDashboardData();

    const formLogin = document.getElementById('form-login');
    const successPanel = document.getElementById('login-success-panel');
    const successSub = document.getElementById('login-success-sub');
    if (successSub) {
      successSub.textContent = `Welcome, ${username}! Redirecting to your Dashboard...`;
    }
    if (formLogin && successPanel) {
      formLogin.style.display = 'none';
      successPanel.hidden = false;
    }

    if (this._loginRedirectTimer) clearTimeout(this._loginRedirectTimer);
    this._loginRedirectTimer = setTimeout(() => {
      this._loginRedirectTimer = null;
      this.closeAuthModal();
      document.getElementById('form-login')?.reset();
      this.navigate('dashboard');
      this.showToast(`Login Successful! Welcome, ${username}!`, "✅");
    }, 950);
  },

  async handleAdminLogin() {
    const email = document.getElementById('admin-login-email')?.value.trim() || "admin@aismartlearn.com";
    const adminUser = {
      name: "System Administrator",
      email,
      role: "admin",
      isLoggedIn: true,
      grade: 10,
      board: "Admin Portal",
      lang: "en",
      points: 9999,
      streak: 30
    };
    StorageManager.setUser(adminUser);
    const navAdmin = document.getElementById('nav-item-admin');
    if (navAdmin) navAdmin.style.display = 'inline-flex';
    this.updateUserBadgeUI();
    this.closeAuthModal();
    this.navigate('admin');
    this.showToast("Local demo admin session active 👑", "🛡️");
  },

  async handleRegister() {
    this.setAuthFormError('register', '');
    const name = document.getElementById('reg-name')?.value.trim();
    const email = document.getElementById('reg-email')?.value.trim().toLowerCase();
    const password = document.getElementById('reg-password')?.value || '';
    const grade = parseInt(document.getElementById('reg-grade')?.value, 10) || 8;
    const board = document.getElementById('reg-board')?.value || "AP";
    const lang = document.getElementById('reg-lang')?.value || 'en';
    const consent = document.getElementById('reg-consent')?.checked;

    if (!consent) {
      this.setAuthFormError('register', 'Parental or guardian consent is required to register.');
      return;
    }

    if (!name || name.length < 2) {
      this.setAuthFormError('register', 'Please enter a valid student name.');
      return;
    }

    if (!email || !password || password.length < 6) {
      this.setAuthFormError('register', 'Enter a valid email and a password with at least 6 characters.');
      return;
    }

    try {
      const accounts = StorageManager.getStudentAccounts();
      if (accounts.some(account => account && typeof account.email === 'string' && account.email.toLowerCase() === email)) {
        this.setAuthFormError('register', 'An account with this email already exists. Please sign in instead.');
        return;
      }

      const passwordData = await this.hashStudentPassword(password);
      const account = {
        id: `student_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        name,
        email,
        grade,
        board: "AP State Board (SCERT)",
        lang,
        passwordSalt: passwordData.salt,
        passwordHash: passwordData.hash,
        points: 100,
        streak: 1
      };
      StorageManager.setStudentAccounts([...accounts, account]);

      const newUser = {
        id: account.id,
        name: account.name,
        email: account.email,
        grade: account.grade,
        board: account.board,
        lang: account.lang,
        role: 'student',
        isLoggedIn: true,
        points: account.points,
        streak: account.streak
      };
      StorageManager.setUser(newUser);
      this.setLanguage(lang);
      this.selectGrade(grade);
      const navAdmin = document.getElementById('nav-item-admin');
      if (navAdmin) navAdmin.style.display = 'none';
      this.updateUserBadgeUI();
      this.closeAuthModal();
      document.getElementById('form-register')?.reset();
      this.navigate('dashboard');
      this.showToast(`Registration complete! Welcome, ${newUser.name}!`, "🎉");
    } catch (error) {
      console.error('Student registration failed.', error);
      this.setAuthFormError('register', error.message || 'Unable to register. Please try again.');
    }
  },

  toggleMobileMenu() {
    const navLinks = document.getElementById('main-nav-links');
    const button = document.getElementById('mobile-menu-btn');
    if (!navLinks || !button) return;
    const isOpen = navLinks.classList.toggle('mobile-open');
    button.setAttribute('aria-expanded', String(isOpen));
    const isTelugu = StorageManager.getLang() === 'te';
    button.setAttribute('aria-label', isTelugu
      ? (isOpen ? 'నావిగేషన్ మెనూని మూసివేయండి' : 'నావిగేషన్ మెనూని తెరవండి')
      : (isOpen ? 'Close navigation menu' : 'Open navigation menu'));
    button.textContent = isOpen ? '✕' : '☰';
    if (isOpen) {
      this.closeExploreMenu();
      this.closeGradeMenu();
    }
  },

  closeMobileMenu() {
    const navLinks = document.getElementById('main-nav-links');
    const button = document.getElementById('mobile-menu-btn');
    if (!navLinks || !button) return;
    navLinks.classList.remove('mobile-open');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', StorageManager.getLang() === 'te' ? 'నావిగేషన్ మెనూని తెరవండి' : 'Open navigation menu');
    button.textContent = '☰';
  },

  toggleMediaFullscreen(triggerBtn) {
    if (!triggerBtn || typeof document === 'undefined') return;
    const target = triggerBtn.closest('.hero-illustration-stage, .hero-video-card, .syl-diagram-frame') || triggerBtn.parentElement;
    if (!target) return;

    const syncButtons = (active) => {
      const lang = (typeof StorageManager !== 'undefined' && StorageManager.getLang) ? StorageManager.getLang() : 'en';
      const isHiContext = target.closest('#view-syllabus') && typeof SyllabusEngine !== 'undefined' && SyllabusEngine.resolveChapterLang && (() => {
        const ch = SyllabusEngine.getChapter(SyllabusEngine.selectedGrade, SyllabusEngine.selectedSubjectId, SyllabusEngine.selectedChapterId);
        const sub = SyllabusEngine.getSubject(SyllabusEngine.selectedGrade, SyllabusEngine.selectedSubjectId);
        return SyllabusEngine.resolveChapterLang(ch, sub) === 'hi';
      })();
      if (isHiContext) {
        triggerBtn.textContent = active ? '✕ बाहर निकलें' : '⛶ पूर्ण स्क्रीन';
      } else if (lang === 'te') {
        triggerBtn.textContent = active ? '✕ మూసివేయండి' : '⛶ పూర్తి స్క్రీన్';
      } else {
        triggerBtn.textContent = active ? '✕ Exit Full Screen' : '⛶ Full Screen';
      }
      triggerBtn.setAttribute('aria-pressed', String(Boolean(active)));
    };

    const exitFallback = () => {
      target.classList.remove('is-media-fullscreen');
      syncButtons(false);
    };

    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (fsEl === target) {
      if (document.exitFullscreen) document.exitFullscreen().catch(exitFallback);
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      exitFallback();
      return;
    }

    if (target.classList.contains('is-media-fullscreen')) {
      exitFallback();
      return;
    }

    target.classList.add('is-media-fullscreen');
    syncButtons(true);

    const onEsc = (e) => {
      if (e.key === 'Escape') {
        exitFallback();
        document.removeEventListener('keydown', onEsc);
      }
    };
    document.addEventListener('keydown', onEsc);

    if (target.requestFullscreen) {
      target.requestFullscreen().catch(() => {
        // Keep responsive CSS fullscreen fallback active cleanly
      });
      const onFsChange = () => {
        if (!document.fullscreenElement) {
          exitFallback();
          document.removeEventListener('fullscreenchange', onFsChange);
        }
      };
      document.addEventListener('fullscreenchange', onFsChange);
    } else if (target.webkitRequestFullscreen) {
      target.webkitRequestFullscreen();
    }
  }
};

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function escapeQuotes(str) {
  if (!str) return '';
  return str.replace(/'/g, "\\'").replace(/"/g, '&quot;').replace(/\n/g, ' ');
}

/* ==========================================================================
   7. WEBSITE STUDY-TIME ALERT AGENT (15-MINUTE CHECK-IN)
   ========================================================================== */
const SiteTimeAgent = {
  intervalSeconds: 900, // Alert strictly every 15 minutes (900 seconds)
  sessionSeconds: 0,
  todaySeconds: 0,
  nextAlertAtSessionSec: 900,
  isPaused: false,
  alertsEnabled: true,
  soundEnabled: true,
  desktopNotify: true,
  speakAlert: false,
  browserPopupAlert: false,
  alertHistory: [],
  _tickTimer: null,
  _lastTickMs: 0,
  _initialized: false,

  getTodayDateKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  },

  init() {
    this.loadState();
    this._lastTickMs = Date.now();
    this.startTicker();
    if (!this._initialized && typeof document !== 'undefined' && document.addEventListener) {
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          this._lastTickMs = Date.now();
        } else {
          this.saveState();
        }
      });
    }
    if (!this._initialized && typeof window !== 'undefined' && window.addEventListener) {
      window.addEventListener('pagehide', () => this.saveState());
      window.addEventListener('beforeunload', () => this.saveState());
    }
    this._initialized = true;
    this.updateUI();
  },

  loadState() {
    const today = this.getTodayDateKey();
    try {
      if (typeof localStorage === 'undefined') return;
      const raw = localStorage.getItem(StorageManager.KEYS.TIME_AGENT);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        this.todaySeconds = parsed.date === today ? Math.max(0, parseInt(parsed.todaySeconds, 10) || 0) : 0;
        if (typeof parsed.alertsEnabled === 'boolean') this.alertsEnabled = parsed.alertsEnabled;
        if (typeof parsed.soundEnabled === 'boolean') this.soundEnabled = parsed.soundEnabled;
        if (typeof parsed.desktopNotify === 'boolean') this.desktopNotify = parsed.desktopNotify;
        if (typeof parsed.speakAlert === 'boolean') this.speakAlert = parsed.speakAlert;
        if (typeof parsed.browserPopupAlert === 'boolean') this.browserPopupAlert = parsed.browserPopupAlert;
        if (parsed.date === today && Array.isArray(parsed.alertHistory)) {
          this.alertHistory = parsed.alertHistory.slice(0, 12);
        }
      }
    } catch (e) { /* ignore corrupt storage */ }
  },

  saveState() {
    try {
      if (typeof localStorage === 'undefined') return;
      localStorage.setItem(StorageManager.KEYS.TIME_AGENT, JSON.stringify({
        date: this.getTodayDateKey(),
        todaySeconds: this.todaySeconds,
        alertsEnabled: this.alertsEnabled,
        soundEnabled: this.soundEnabled,
        desktopNotify: this.desktopNotify,
        speakAlert: this.speakAlert,
        browserPopupAlert: this.browserPopupAlert,
        alertHistory: this.alertHistory.slice(0, 12)
      }));
    } catch (e) { /* ignore quota errors */ }
  },

  startTicker() {
    if (this._tickTimer) clearInterval(this._tickTimer);
    this._tickTimer = setInterval(() => this.tick(), 1000);
    if (this._tickTimer && typeof this._tickTimer.unref === 'function') {
      this._tickTimer.unref();
    }
  },

  stopTicker() {
    if (this._tickTimer) {
      clearInterval(this._tickTimer);
      this._tickTimer = null;
    }
  },

  tick() {
    const now = Date.now();
    if (this.isPaused) {
      this._lastTickMs = now;
      return;
    }
    if (typeof document !== 'undefined' && document.visibilityState === 'hidden') {
      this._lastTickMs = now;
      return;
    }
    const rawDelta = Math.floor((now - (this._lastTickMs || now)) / 1000);
    this._lastTickMs = now;
    if (rawDelta <= 0) return;
    // Cap per-tick jump so system sleep never inflates screen time
    const delta = Math.min(10, rawDelta);
    this.advanceSeconds(delta);
  },

  advanceSeconds(deltaSec) {
    const inc = Math.max(0, Math.floor(deltaSec || 0));
    if (!inc) return;
    this.sessionSeconds += inc;
    this.todaySeconds += inc;

    while (this.sessionSeconds >= this.nextAlertAtSessionSec) {
      if (this.alertsEnabled) {
        this.triggerTimeAlert(this.nextAlertAtSessionSec, false);
      }
      this.nextAlertAtSessionSec += this.intervalSeconds;
    }

    if (this.sessionSeconds % 5 === 0) {
      this.saveState();
    }
    this.updateUI();
  },

  formatClock(totalSec) {
    const s = Math.max(0, Math.floor(totalSec || 0));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    const mm = String(mins).padStart(2, '0');
    const ss = String(secs).padStart(2, '0');
    if (hrs > 0) return `${String(hrs).padStart(2, '0')}:${mm}:${ss}`;
    return `${mm}:${ss}`;
  },

  formatReadableDuration(totalSec, lang = 'en') {
    const s = Math.max(0, Math.floor(totalSec || 0));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    const isTe = lang === 'te';
    if (hrs > 0) {
      return isTe
        ? `${hrs} గం ${mins} ని ${secs} సె`
        : `${hrs}h ${mins}m ${String(secs).padStart(2, '0')}s`;
    }
    return isTe
      ? `${mins} ని ${String(secs).padStart(2, '0')} సె`
      : `${mins}m ${String(secs).padStart(2, '0')}s`;
  },

  getActiveSectionName(lang = 'en') {
    const isTe = lang === 'te';
    if (typeof document === 'undefined') return isTe ? 'హోమ్' : 'Home';
    const activeView = document.querySelector('.view-section.active');
    const vid = activeView?.id || 'view-landing';
    const map = {
      'view-landing': isTe ? 'హోమ్ పేజీ' : 'Home',
      'view-dashboard': isTe ? 'స్టూడెంట్ డ్యాష్‌బోర్డ్' : 'Student Dashboard',
      'view-chat': isTe ? 'AI రోబోట్ గురువు' : 'AI Robot Tutor',
      'view-syllabus': isTe ? 'AP సిలబస్' : 'AP Syllabus',
      'view-quiz': isTe ? 'AI క్విజ్' : 'AI Quiz',
      'view-analytics': isTe ? 'విశ్లేషణ' : 'Analytics',
      'view-planner': isTe ? 'స్టడీ ప్లానర్' : 'Study Planner'
    };
    return map[vid] || (isTe ? 'AI స్మార్ట్ లెర్న్' : 'AI SMART LEARN');
  },

  playChime() {
    if (!this.soundEnabled || typeof window === 'undefined') return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      [587.33, 880].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.14);
        gain.gain.setValueAtTime(0.001, now + idx * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.11, now + idx * 0.14 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.14 + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.14);
        osc.stop(now + idx * 0.14 + 0.3);
      });
    } catch (e) { /* audio autoplay may be blocked prior to gesture */ }
  },

  pushBellNotification(title, detailText) {
    if (typeof document === 'undefined') return;
    const dropdown = document.getElementById('notif-dropdown');
    const countEl = document.getElementById('notif-count');
    if (dropdown && typeof document.createElement === 'function') {
      const item = document.createElement('div');
      item.className = 'notif-item time-agent-notif-item';
      item.innerHTML = `
        <div class="notif-icon">⏱️</div>
        <div>
          <div style="font-weight: 700;">${escapeHtml(title)}</div>
          <div style="color: var(--color-text-secondary); font-size: 0.78rem;">${escapeHtml(detailText)}</div>
          <div class="notif-time">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
        </div>
      `;
      const header = dropdown.querySelector('.notif-header');
      if (header && header.nextSibling) {
        dropdown.insertBefore(item, header.nextSibling);
      } else {
        dropdown.appendChild(item);
      }
    }
    if (countEl) {
      const currentCount = parseInt(countEl.textContent, 10) || 0;
      countEl.textContent = String(currentCount + 1);
    }
  },

  triggerTimeAlert(milestoneSec = null, isManualTest = false) {
    const lang = typeof StorageManager !== 'undefined' && StorageManager.getLang ? StorageManager.getLang() : 'en';
    const isTe = lang === 'te';
    const targetMilestone = typeof milestoneSec === 'number' ? milestoneSec : this.sessionSeconds;
    const minsSpent = Math.max(1, Math.round(targetMilestone / 60));
    const sessionStr = this.formatReadableDuration(this.sessionSeconds, lang);
    const todayStr = this.formatReadableDuration(this.todaySeconds, lang);
    const sectionStr = this.getActiveSectionName(lang);

    const title = isManualTest
      ? (isTe ? '⏱️ వెబ్‌సైట్ సమయ అలర్ట్ (పరీక్ష)' : '⏱️ Website Time Check-In (Preview)')
      : (isTe ? `⏰ ${minsSpent} నిమిషాల వెబ్‌సైట్ సమయ అలర్ట్!` : `⏰ ${minsSpent}-Minute Website Time Alert!`);

    const msg = isTe
      ? `మీరు ఈ సెషన్‌లో ${sessionStr} (ఈరోజు మొత్తం: ${todayStr}) AI SMART LEARN వెబ్‌సైట్‌లో గడిపారు.`
      : `You have spent ${sessionStr} on AI SMART LEARN in this session (Total today: ${todayStr}).`;

    const tip = isTe
      ? 'మీ కళ్లకు 1 నిమిషం విశ్రాంతి ఇచ్చి నీరు త్రాగి చదువు కొనసాగించండి!'
      : 'Give your eyes a 1-minute rest, drink water, and keep up your great focus!';

    this.alertHistory.unshift({
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sessionText: sessionStr,
      todayText: todayStr,
      section: sectionStr,
      isTest: Boolean(isManualTest)
    });
    this.alertHistory = this.alertHistory.slice(0, 12);
    this.saveState();

    // Update Alert Modal Popup
    if (typeof document !== 'undefined') {
      const alertModal = document.getElementById('time-agent-alert-modal');
      const setTxt = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
      };
      setTxt('ta-alert-title', title);
      setTxt('ta-alert-message', msg);
      setTxt('ta-alert-session-val', sessionStr);
      setTxt('ta-alert-today-val', todayStr);
      setTxt('ta-alert-view-val', sectionStr);
      setTxt('ta-alert-tip', tip);
      if (alertModal) {
        alertModal.classList.add('active');
        alertModal.setAttribute('aria-hidden', 'false');
      }
    }

    this.pushBellNotification(title, msg);
    if (typeof App !== 'undefined' && App.showToast) {
      App.showToast(`${title} ${msg}`, '⏱️');
    }
    this.playChime();

    if (this.desktopNotify && typeof Notification !== 'undefined' && Notification.permission === 'granted') {
      try {
        new Notification(title, { body: msg });
      } catch (e) { /* ignore notification restrictions */ }
    }

    if (this.speakAlert && typeof VoiceAssistant !== 'undefined' && !VoiceAssistant.isSpeaking) {
      VoiceAssistant.speak(`${title}. ${msg}`, null, { lang });
    }

    if (this.browserPopupAlert && typeof window !== 'undefined' && typeof window.alert === 'function') {
      try {
        window.alert(`${title}\n\n${msg}\n${tip}`);
      } catch (e) { /* ignore */ }
    }

    this.updateUI();
  },

  togglePause() {
    this.isPaused = !this.isPaused;
    this._lastTickMs = Date.now();
    this.updateUI();
    const isTe = typeof StorageManager !== 'undefined' && StorageManager.getLang() === 'te';
    if (typeof App !== 'undefined' && App.showToast) {
      App.showToast(
        this.isPaused
          ? (isTe ? 'సమయ గణన విరామంలో ఉంది.' : 'Website time tracker paused.')
          : (isTe ? 'సమయ గణన తిరిగి ప్రారంభమైంది.' : 'Website time tracker resumed.'),
        this.isPaused ? '⏸' : '▶'
      );
    }
  },

  pauseFromAlert() {
    if (!this.isPaused) this.togglePause();
    this.closeAlertModal();
  },

  resetSession() {
    this.sessionSeconds = 0;
    this.nextAlertAtSessionSec = this.intervalSeconds;
    this._lastTickMs = Date.now();
    this.updateUI();
  },

  testAlertNow() {
    this.triggerTimeAlert(this.sessionSeconds || this.intervalSeconds, true);
  },

  openPanel() {
    if (typeof document === 'undefined') return;
    const modal = document.getElementById('time-agent-panel-modal');
    if (modal) {
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
    }
    this.updateUI();
  },

  closePanel() {
    if (typeof document === 'undefined') return;
    const modal = document.getElementById('time-agent-panel-modal');
    if (modal) {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
    }
  },

  closeAlertModal() {
    if (typeof document === 'undefined') return;
    const modal = document.getElementById('time-agent-alert-modal');
    if (modal) {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
    }
  },

  requestBrowserPermission() {
    if (typeof Notification === 'undefined' || typeof Notification.requestPermission !== 'function') {
      if (typeof App !== 'undefined' && App.showToast) {
        App.showToast('Browser notifications are not supported here; in-page alerts are active.', 'ℹ️');
      }
      return;
    }
    Notification.requestPermission().then((perm) => {
      if (typeof App !== 'undefined' && App.showToast) {
        App.showToast(
          perm === 'granted' ? 'Browser 15-minute alerts enabled!' : `Notification status: ${perm}`,
          perm === 'granted' ? '🔔' : 'ℹ️'
        );
      }
    }).catch(() => {});
  },

  updatePrefsFromUI() {
    if (typeof document === 'undefined') return;
    const chk = (id, fallback) => {
      const el = document.getElementById(id);
      return el ? Boolean(el.checked) : fallback;
    };
    this.alertsEnabled = chk('ta-pref-enabled', this.alertsEnabled);
    this.soundEnabled = chk('ta-pref-sound', this.soundEnabled);
    this.desktopNotify = chk('ta-pref-notify', this.desktopNotify);
    this.speakAlert = chk('ta-pref-speak', this.speakAlert);
    this.browserPopupAlert = chk('ta-pref-popup', this.browserPopupAlert);
    this.saveState();
    this.updateUI();
  },

  updateUI() {
    if (typeof document === 'undefined') return;
    const lang = typeof StorageManager !== 'undefined' && StorageManager.getLang ? StorageManager.getLang() : 'en';
    const isTe = lang === 'te';

    const clockEl = document.getElementById('nav-time-agent-clock');
    if (clockEl) clockEl.textContent = this.formatClock(this.sessionSeconds);

    const dotEl = document.getElementById('nav-time-agent-dot');
    if (dotEl && dotEl.classList) {
      dotEl.classList.toggle('paused', this.isPaused || !this.alertsEnabled);
    }

    const remaining = Math.max(0, this.nextAlertAtSessionSec - this.sessionSeconds);
    const setTxt = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setTxt('ta-val-session', this.formatClock(this.sessionSeconds));
    setTxt('ta-val-today', this.formatClock(this.todaySeconds));
    setTxt('ta-val-next', this.alertsEnabled ? this.formatReadableDuration(remaining, lang) : (isTe ? 'నిలిపివేయబడింది' : 'Muted'));

    setTxt('time-agent-panel-title', isTe ? '⏱ వెబ్‌సైట్ సమయ అలర్ట్ ఏజెంట్' : '⏱ Website Time Alert Agent');
    setTxt('time-agent-panel-subtitle', isTe
      ? 'మీరు AI SMART LEARN లో గడిపిన సమయాన్ని లెక్కించి ప్రతి 15 నిమిషాలకు అలర్ట్ ఇస్తుంది.'
      : 'Tracks how long you spend in AI SMART LEARN and alerts you every 15 minutes.');
    setTxt('time-agent-status-badge', this.isPaused
      ? (isTe ? 'విరామం' : 'PAUSED')
      : (this.alertsEnabled ? (isTe ? 'సక్రియం • ప్రతి 15 ని' : 'ACTIVE • 15-MIN ALERTS') : (isTe ? 'అలర్ట్స్ ఆఫ్' : 'ALERTS MUTED')));
    setTxt('ta-lbl-session', isTe ? 'ప్రస్తుత సెషన్' : 'Current Session');
    setTxt('ta-lbl-today', isTe ? 'ఈరోజు మొత్తం సమయం' : 'Today on Website');
    setTxt('ta-lbl-next', isTe ? 'తదుపరి 15 ని అలర్ట్' : 'Next 15-Min Alert');
    setTxt('btn-ta-pause-toggle', this.isPaused ? (isTe ? '▶ కొనసాగించు' : '▶ Resume Timer') : (isTe ? '⏸ విరామం' : '⏸ Pause Timer'));
    setTxt('btn-ta-test-alert', isTe ? '🔔 అలర్ట్ పరీక్షించు' : '🔔 Test 15-Min Alert');
    setTxt('btn-ta-reset-session', isTe ? '↺ సెషన్ రీసెట్' : '↺ Reset Session');
    setTxt('ta-pref-enabled-lbl', isTe ? 'ప్రతి 15 నిమిషాలకు మొత్తం సమయ అలర్ట్ ఇవ్వు' : 'Alert every 15 minutes with total time spent');
    setTxt('ta-pref-sound-lbl', isTe ? 'ప్రతి 15 నిమిషాల అలర్ట్ వద్ద శబ్దం ప్లే చేయి' : 'Play soft chime on every 15-minute alert');
    setTxt('ta-pref-notify-lbl', isTe ? 'బ్రౌజర్ డెస్క్‌టాప్ నోటిఫికేషన్ పంపించు' : 'Send browser desktop notification (when permitted)');
    setTxt('ta-pref-speak-lbl', isTe ? '15 నిమిషాల సమయ అలర్ట్‌ను వాయిస్‌తో చదువు' : 'Speak 15-min time alert aloud using AI Tutor voice');
    setTxt('ta-pref-popup-lbl', isTe ? 'బ్రౌజర్ popup alert() బాక్స్ కూడా చూపించు' : 'Also show browser native popup alert() box');
    setTxt('ta-history-title', isTe ? '📋 ఇటీవలి 15-నిమిషాల అలర్ట్‌లు' : '📋 Recent 15-Minute Check-Ins');
    setTxt('btn-ta-alert-continue', isTe ? '✓ చదువు కొనసాగించు' : '✓ Continue Learning');
    setTxt('btn-ta-alert-pause', isTe ? '⏸ టైమర్ ఆపు' : '⏸ Pause Timer');

    const syncChk = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.checked = Boolean(val);
    };
    syncChk('ta-pref-enabled', this.alertsEnabled);
    syncChk('ta-pref-sound', this.soundEnabled);
    syncChk('ta-pref-notify', this.desktopNotify);
    syncChk('ta-pref-speak', this.speakAlert);
    syncChk('ta-pref-popup', this.browserPopupAlert);

    const histEl = document.getElementById('ta-alert-history-list');
    if (histEl) {
      if (!this.alertHistory.length) {
        histEl.innerHTML = `<div class="time-agent-history-empty">${escapeHtml(
          isTe ? 'ఇంకా 15-నిమిషాల అలర్ట్‌లు నమోదు కాలేదు.' : 'No 15-minute alerts triggered yet in this session.'
        )}</div>`;
      } else {
        histEl.innerHTML = this.alertHistory
          .map((item) => `
            <div class="time-agent-history-row">
              <span><strong>${escapeHtml(item.time)}</strong> • ${escapeHtml(item.section || '')}</span>
              <span>${escapeHtml(item.sessionText)} (${escapeHtml(isTe ? 'మొత్తం' : 'Today')}: ${escapeHtml(item.todayText)})</span>
            </div>
          `)
          .join('');
      }
    }
  }
};

// Bootstrap on DOM ready
if (typeof window !== 'undefined') {
  window.App = App;
  window.ChatEngine = ChatEngine;
  window.QuizEngine = QuizEngine;
  window.AnalyticsEngine = AnalyticsEngine;
  window.PlannerEngine = PlannerEngine;
  window.AdminEngine = AdminEngine;
  window.VoiceService = VoiceService;
  window.VoiceAssistant = VoiceAssistant;
  window.StorageManager = StorageManager;
  window.SiteTimeAgent = SiteTimeAgent;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { App, ChatEngine, QuizEngine, AnalyticsEngine, PlannerEngine, AdminEngine, VoiceService, VoiceAssistant, StorageManager, SiteTimeAgent };
}

document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
