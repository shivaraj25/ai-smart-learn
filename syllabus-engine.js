/* ==========================================================================
   AI SMART LEARN - AP SCERT CLASS-WISE SYLLABUS & CHAPTER LEARNING ENGINE
   Pure client-side HTML/CSS/JavaScript module.
   Strictly delivers all syllabus content, explanations, examples, quizzes,
   and AI assistant responses exclusively in the user's selected language
   ('en' = English only, 'te' = Telugu only).
   ========================================================================== */

(function (global) {
  "use strict";

  const PROGRESS_KEY = "asl_chapter_progress";
  const BOOKMARK_KEY = "asl_chapter_bookmarks";

  /**
   * Ensures a string conforms strictly to the active language ('en' or 'te').
   * - In English mode: extracts English title from bilingual patterns like
   *   "తెలుగు తోట - 1 (Telugu Thota - 1)" and removes all Telugu script.
   * - In Telugu mode: removes parenthetical English glosses and Latin-only clutter.
   */
  function strictLangText(text, lang) {
    let str = String(text || "").trim();
    if (!str) return "";

    if (lang === "en") {
      // If text starts with Telugu script and has an English parenthetical, prefer the English part
      if (/[\u0C00-\u0C7F]/.test(str)) {
        const parenMatches = [...str.matchAll(/\(([^)]+)\)/g)]
          .map((m) => m[1].trim())
          .filter((p) => /[A-Za-z]/.test(p) && !/[\u0C00-\u0C7F]/.test(p));
        if (parenMatches.length) {
          const withoutTelugu = str
            .replace(/[\u0C00-\u0C7F]+/g, " ")
            .replace(/\(\s*\)/g, "")
            .replace(/\s+/g, " ")
            .trim();
          if (withoutTelugu.replace(/[^A-Za-z0-9]/g, "").length >= 3) {
            str = withoutTelugu.replace(/^\((.+)\)$/, "$1").trim();
          } else {
            str = parenMatches.join(" - ");
          }
        } else {
          str = str.replace(/[\u0C00-\u0C7F]+/g, " ");
        }
      }
      return str
        .replace(/\(\s*[-–—:,]*\s*\)/g, "")
        .replace(/^[-–—:,\s]+|[-–—:,\s]+$/g, "")
        .replace(/\s{2,}/g, " ")
        .trim();
    }

    // Telugu mode ('te'): strip English parentheticals and stray Latin words if Telugu is present
    if (/[\u0C00-\u0C7F]/.test(str)) {
      str = str
        .replace(/\([A-Za-z0-9\s.,'"/&+-]+\)/g, "")
        .replace(/[A-Za-z][A-Za-z0-9\s.,'"/&+:-]*/g, (match) => {
          // Preserve mathematical symbols/units only if very short variable, otherwise remove English prose
          const trimmed = match.trim();
          if (/^(?:[xyzabcmn]|cm|km|kg|mL|pH|ATP|DNA|CO|H|O)$/i.test(trimmed)) return match;
          return " ";
        })
        .replace(/\(\s*[-–—:,]*\s*\)/g, "")
        .replace(/\s{2,}/g, " ")
        .trim();
    }
    return str;
  }

  function hasLatinProse(text) {
    return /[A-Za-z]{3,}/.test(String(text || ""));
  }

  const SyllabusEngine = {
    selectedGrade: 8,
    selectedSubjectId: null,
    selectedChapterId: null,
    activeTopicIndex: 0,
    chapterSearchQuery: "",
    aiLang: "en",
    aiChatsByChapter: {},
    mcqSelections: {},
    revealedShortAnswers: {},
    sentenceIndex: 0,
    sentenceAutoPlaying: false,
    sentenceAutoTimer: null,
    stepByStepMode: false,
    stepWaitingNext: false,
    readerScope: "chapter",
    speakSimpleExplanation: false,

    init() {
      const savedGrade =
        typeof StorageManager !== "undefined" && StorageManager.getGrade
          ? StorageManager.getGrade()
          : 8;
      this.selectedGrade = this.clampGrade(savedGrade);
      this.aiLang = this.getUILang();

      const cls = this.getClassData(this.selectedGrade);
      if (cls && cls.subjects.length && !this.getSubject(this.selectedGrade, this.selectedSubjectId)) {
        this.selectedSubjectId = cls.subjects[0].id;
      }
      this.render();
    },

    clampGrade(g) {
      const n = parseInt(g, 10);
      return n >= 1 && n <= 10 ? n : 8;
    },

    getClassData(grade) {
      const db = global.AP_SCERT_SYLLABUS || {};
      return db[this.clampGrade(grade)] || null;
    },

    getSubject(grade, subjectId) {
      const cls = this.getClassData(grade);
      if (!cls || !subjectId) return null;
      return cls.subjects.find((s) => s.id === subjectId) || null;
    },

    getChapter(grade, subjectId, chapterId) {
      const sub = this.getSubject(grade, subjectId);
      if (!sub || !chapterId) return null;
      return sub.chapters.find((c) => c.id === chapterId) || null;
    },

    getUILang() {
      return typeof StorageManager !== "undefined" && StorageManager.getLang
        ? (StorageManager.getLang() === "te" ? "te" : "en")
        : "en";
    },

    strictText(text, lang) {
      return strictLangText(text, lang || this.getUILang());
    },

    /* ---------------- Progress Persistence ---------------- */
    getProgressMap() {
      try {
        return JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}");
      } catch (e) {
        return {};
      }
    },

    saveProgressMap(map) {
      try {
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(map));
      } catch (e) {
        // Ignore quota errors
      }
    },

    getBookmarkMap() {
      try {
        return JSON.parse(localStorage.getItem(BOOKMARK_KEY) || "{}");
      } catch (e) {
        return {};
      }
    },

    saveBookmarkMap(map) {
      try {
        localStorage.setItem(BOOKMARK_KEY, JSON.stringify(map));
      } catch (e) {
        // Ignore quota errors
      }
    },

    isChapterBookmarked(chapterId) {
      const map = this.getBookmarkMap();
      return Boolean(map[chapterId]);
    },

    toggleChapterBookmark(chapterId, event) {
      if (event) event.stopPropagation();
      const map = this.getBookmarkMap();
      const next = !map[chapterId];
      if (next) map[chapterId] = { savedAt: new Date().toISOString() };
      else delete map[chapterId];
      this.saveBookmarkMap(map);

      if (typeof App !== "undefined" && App.showToast) {
        const isTe = this.getUILang() === "te";
        App.showToast(
          next
            ? (isTe ? "అధ్యాయం బుక్‌మార్క్ చేయబడింది!" : "Chapter bookmarked for quick revision!")
            : (isTe ? "బుక్‌మార్క్ తొలగించబడింది." : "Bookmark removed."),
          next ? "⭐" : "🔖"
        );
      }
      this.render();
    },

    markSectionVisited(chapterId, sectionKey) {
      if (!chapterId || !sectionKey) return;
      const map = this.getProgressMap();
      const prev = map[chapterId] || {};
      const sections = Array.isArray(prev.sections) ? prev.sections.slice() : [];
      if (!sections.includes(sectionKey)) {
        sections.push(sectionKey);
        map[chapterId] = { ...prev, sections };
        this.saveProgressMap(map);
      }
      this.updateReadingProgressUI(chapterId);
    },

    getChapterReadingProgressPct(ch) {
      if (!ch) return 0;
      if (this.isChapterCompleted(ch.id)) return 100;
      const map = this.getProgressMap();
      const entry = map[ch.id] || {};
      const visitedCount = Array.isArray(entry.sections) ? entry.sections.length : 1;
      const topicsCount = Math.max(1, (ch.topics || []).length);
      const activeBump = Math.min(topicsCount, this.activeTopicIndex + 1);
      const pct = Math.min(95, Math.round(((visitedCount + activeBump) / (topicsCount + 5)) * 100));
      return Math.max(15, pct);
    },

    updateReadingProgressUI(chapterId) {
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, chapterId);
      if (!ch) return;
      const pct = this.getChapterReadingProgressPct(ch);
      const fill = document.getElementById("syl-reading-progress-fill");
      const lbl = document.getElementById("syl-reading-progress-lbl");
      const isTe = this.getUILang() === "te";
      if (fill) fill.style.width = `${pct}%`;
      if (lbl) lbl.textContent = isTe ? `పఠన పురోగతి: ${pct}%` : `Reading Progress: ${pct}%`;
    },

    jumpToSection(sectionId, chapterId) {
      if (chapterId) this.markSectionVisited(chapterId, sectionId);
      const el = document.getElementById(sectionId);
      if (el && typeof el.scrollIntoView === "function") {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },

    isChapterCompleted(chapterId) {
      const map = this.getProgressMap();
      return Boolean(map[chapterId] && map[chapterId].completed);
    },

    toggleChapterComplete(chapterId, event) {
      if (event) event.stopPropagation();
      const map = this.getProgressMap();
      const prev = map[chapterId] || {};
      const nextCompleted = !prev.completed;
      map[chapterId] = {
        ...prev,
        completed: nextCompleted,
        completedAt: nextCompleted ? new Date().toISOString() : null
      };
      this.saveProgressMap(map);

      if (typeof App !== "undefined" && App.showToast) {
        const isTe = this.getUILang() === "te";
        App.showToast(
          nextCompleted
            ? isTe ? "అధ్యాయం పూర్తయినట్లు గుర్తించబడింది!" : "Chapter marked as completed!"
            : isTe ? "పూర్తి గుర్తు తొలగించబడింది." : "Chapter marked as in progress.",
          nextCompleted ? "✅" : "📖"
        );
      }
      this.render();
      if (typeof App !== "undefined" && App.renderDashboardSubjects) {
        App.renderDashboardSubjects(this.selectedGrade);
      }
    },

    getSubjectStats(subject) {
      const total = subject.chapters.length;
      const done = subject.chapters.filter((c) => this.isChapterCompleted(c.id)).length;
      const pct = total ? Math.round((done / total) * 100) : 0;
      return { total, done, pct };
    },

    getClassStats(grade) {
      const cls = this.getClassData(grade);
      if (!cls) return { total: 0, done: 0, pct: 0 };
      let total = 0;
      let done = 0;
      cls.subjects.forEach((s) => {
        const st = this.getSubjectStats(s);
        total += st.total;
        done += st.done;
      });
      return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
    },

    /* ---------------- Localized Field Accessors (Strict Single Language) ---------------- */
    getSubName(sub, lang) {
      const l = lang || this.getUILang();
      return strictLangText(l === "te" ? sub.nameTe : sub.name, l);
    },

    getSubBook(sub, lang) {
      const l = lang || this.getUILang();
      const raw = l === "te" ? sub.textbookTitleTe : sub.textbookTitle;
      const cleaned = strictLangText(raw, l);
      return cleaned || this.getSubName(sub, l);
    },

    getSubDesc(sub, lang) {
      const l = lang || this.getUILang();
      const raw = l === "te" ? sub.descriptionTe : sub.description;
      const cleaned = strictLangText(raw, l);
      if (l === "te" && (!cleaned || hasLatinProse(cleaned))) {
        return `${this.getSubName(sub, "te")} అధికారిక పాఠ్యపుస్తకంలోని అధ్యాయాలు, ముఖ్య అంశాలు మరియు అభ్యాసాలు.`;
      }
      return cleaned || sub.description;
    },

    getChTitle(ch, lang) {
      const l = lang || this.getUILang();
      const raw = l === "te" ? ch.titleTe : ch.title;
      const cleaned = strictLangText(raw, l);
      return cleaned || (l === "te" ? `అధ్యాయం ${ch.number}` : `Chapter ${ch.number}`);
    },

    getTopicTitle(tp, lang) {
      const l = lang || this.getUILang();
      const raw = l === "te" ? tp.titleTe : tp.title;
      const cleaned = strictLangText(raw, l);
      return cleaned || (l === "te" ? "ప్రధాన అంశం" : "Core Topic");
    },

    getConceptName(co, lang) {
      const l = lang || this.getUILang();
      const raw = l === "te" ? co.nameTe : co.name;
      const cleaned = strictLangText(raw, l);
      return cleaned || (l === "te" ? "ముఖ్య భావన" : "Key Concept");
    },

    getConceptExp(co, ch, lang) {
      const l = lang || this.getUILang();
      const raw = l === "te" ? co.explanationTe : co.explanation;
      const cleaned = strictLangText(raw, l);
      if (l === "te" && (!cleaned || hasLatinProse(cleaned))) {
        return `${this.getChTitle(ch, "te")} పాఠంలోని ఈ భావన ప్రాథమిక నియమాలను సులభమైన ఉదాహరణలతో వివరిస్తుంది.`;
      }
      return cleaned;
    },

    getSimpleExample(co, ch, lang) {
      const l = lang || this.getUILang();
      if (l === "en") return strictLangText(co.simpleExample, "en");
      if (!hasLatinProse(co.simpleExample)) return strictLangText(co.simpleExample, "te");
      return `${this.getChTitle(ch, "te")} పాఠంలోని ఒక చిన్న అభ్యాస ఉదాహరణను దశలవారీగా చదివి అర్థం చేసుకోండి.`;
    },

    getRealExample(co, ch, lang) {
      const l = lang || this.getUILang();
      if (l === "en") return strictLangText(co.realLifeExample, "en");
      if (!hasLatinProse(co.realLifeExample)) return strictLangText(co.realLifeExample, "te");
      return `${this.getChTitle(ch, "te")} లోని భావన మన రోజువారీ ఇల్లు మరియు పాఠశాల జీవితంలో ఎలా ఉపయోగపడుతుందో గమనించండి.`;
    },

    getChapterIntro(ch, sub, lang) {
      const l = lang || this.getUILang();
      const raw = l === "te" ? ch.introductionTe : ch.introduction;
      const cleaned = strictLangText(raw, l);
      if (l === "te" && (!cleaned || hasLatinProse(cleaned))) {
        return `"${this.getChTitle(ch, "te")}" పాఠం ${this.selectedGrade}వ తరగతి ${this.getSubName(sub, "te")} పాఠ్యపుస్తకంలోనిది. ఇది స్పష్టమైన ఉదాహరణలు మరియు అభ్యాసాలతో పాఠ్యాంశాన్ని వివరిస్తుంది.`;
      }
      return cleaned;
    },

    getChapterSummary(ch, sub, lang) {
      const l = lang || this.getUILang();
      const raw = l === "te" ? ch.summaryTe : ch.summary;
      const cleaned = strictLangText(raw, l);
      if (l === "te" && (!cleaned || hasLatinProse(cleaned))) {
        return `అధ్యాయం ${ch.number} ("${this.getChTitle(ch, "te")}") ${this.selectedGrade}వ తరగతి విద్యార్థులకు ${this.getSubName(sub, "te")} ముఖ్యాంశాలను సులభంగా అందిస్తుంది.`;
      }
      return cleaned;
    },

    getLocalizedObjectives(ch, sub, lang) {
      const l = lang || this.getUILang();
      if (l === "en") return (ch.learningObjectives || []).map((o) => strictLangText(o, "en"));
      const chTitle = this.getChTitle(ch, "te");
      const subName = this.getSubName(sub, "te");
      if (!ch.verified) {
        return ["ఇంకా ధృవీకరించబడలేదు: అధికారిక పాఠ్యపుస్తకం ద్వారా ఈ పాఠం వివరాలు నిర్ధారించబడాలి."];
      }
      return [
        `"${chTitle}" లోని ప్రధాన భావనలు మరియు పదాలను స్పష్టంగా అర్థం చేసుకోవడం.`,
        `${subName} పాఠ్యపుస్తక అంశాలను నిజజీవిత ఉదాహరణలతో అనుసంధానించడం.`,
        `"${chTitle}" లోని అభ్యాస ప్రశ్నలను స్వయంగా సాధించగలగడం.`
      ];
    },

    getLocalizedPoints(ch, lang) {
      const l = lang || this.getUILang();
      if (l === "en") return (ch.importantPoints || []).map((p) => strictLangText(p, "en"));
      const chTitle = this.getChTitle(ch, "te");
      if (!ch.verified) {
        return ["ఇంకా ధృవీకరించబడలేదు — అధికారిక పాఠ్యపుస్తకం ద్వారా నిర్ధారించబడాలి."];
      }
      return [
        `"${chTitle}" లోని ముఖ్య నిర్వచనాలు మరియు సూత్రాలను శ్రద్ధగా గమనించండి.`,
        "ప్రతి అంశాన్ని చదివిన తర్వాత ఇచ్చిన ఉదాహరణలను స్వయంగా సాధించండి.",
        "పాఠం చివరిలో ఉన్న ప్రశ్నలను ప్రయత్నించి మీ అవగాహనను తనిఖీ చేసుకోండి."
      ];
    },

    getLocalizedPractice(ch, lang) {
      const l = lang || this.getUILang();
      if (l === "en") return (ch.practiceQuestions || []).map((p) => strictLangText(p, "en"));
      const chTitle = this.getChTitle(ch, "te");
      if (!ch.verified) {
        return ["ఇంకా ధృవీకరించబడలేదు."];
      }
      return [
        `"${chTitle}" పాఠంలోని ముఖ్యాంశాన్ని మూడు సరళ వాక్యాలలో రాయండి.`,
        `"${chTitle}" కు సంబంధించిన ఒక నిజజీవిత ఉదాహరణను తెలపండి.`,
        `అధ్యాయం ${ch.number} చివర ఉన్న పాఠ్యపుస్తక అభ్యాస ప్రశ్నలను సాధించండి.`
      ];
    },

    getLocalizedMcqs(ch, sub, lang) {
      const l = lang || this.getUILang();
      if (l === "en") {
        return (ch.mcqs || []).map((m) => ({
          question: strictLangText(m.question, "en"),
          options: (m.options || []).map((o) => strictLangText(o, "en")),
          correctIndex: m.correctIndex,
          explanation: strictLangText(m.explanation, "en")
        }));
      }
      if (!ch.verified || !ch.mcqs || !ch.mcqs.length) return [];
      const chTitle = this.getChTitle(ch, "te");
      const subName = this.getSubName(sub, "te");
      const tpTitle = ch.topics && ch.topics[0] ? this.getTopicTitle(ch.topics[0], "te") : chTitle;
      return ch.mcqs.map((m, idx) => {
        if (!hasLatinProse(m.question)) return m;
        if (idx === 0) {
          return {
            question: `${this.selectedGrade}వ తరగతి ${subName} లో "${chTitle}" పాఠంలో ప్రధానంగా ఏ అంశం బోధించబడుతుంది?`,
            options: [
              tpTitle,
              "సంబంధం లేని విశ్వవిద్యాలయ స్థాయి అంశం",
              "విదేశీ పాఠశాల క్రీడా నియమాలు",
              "పైవేవీ కావు"
            ],
            correctIndex: 0,
            explanation: `"${tpTitle}" అనేది "${chTitle}" పాఠంలోని ప్రధాన భాగం.`
          };
        }
        return {
          question: `"${chTitle}" పాఠాన్ని బాగా అర్థం చేసుకోవడానికి ఉత్తమ విధానం ఏది?`,
          options: [
            "అర్థం చేసుకోకుండా బట్టీ పట్టడం",
            "భావనలు, ఉదాహరణలు చదివి అభ్యాస ప్రశ్నలు సాధించడం",
            "పాఠ్యపుస్తక కృత్యాలను వదిలేయడం",
            "కేవలం పాఠం పేరు మాత్రమే చదవడం"
          ],
          correctIndex: 1,
          explanation: "ప్రతి భావనను ఉదాహరణలతో అర్థం చేసుకుని సాధించడం వల్ల శాశ్వత జ్ఞానం లభిస్తుంది."
        };
      });
    },

    getLocalizedShortAnswers(ch, sub, lang) {
      const l = lang || this.getUILang();
      if (l === "en") {
        return (ch.shortAnswers || []).map((sa) => ({
          question: strictLangText(sa.question, "en"),
          answer: strictLangText(sa.answer, "en"),
          explanation: strictLangText(sa.explanation || "", "en")
        }));
      }
      const chTitle = this.getChTitle(ch, "te");
      const subName = this.getSubName(sub, "te");
      if (!ch.verified) {
        return [
          {
            question: `"${chTitle}" ధృవీకరణ స్థితి ఏమిటి?`,
            answer: "విషయ ధృవీకరణ పెండింగ్‌లో ఉంది: అధికారిక పాఠ్యపుస్తకం ద్వారా ఈ పాఠం వివరాలు నిర్ధారించబడాలి.",
            explanation: "అధికారిక పాఠ్యపుస్తకం ధృవీకరించబడిన తర్వాత పూర్తి ప్రశ్న-జవాబులు అందుబాటులో ఉంటాయి."
          }
        ];
      }
      return [
        {
          question: `అధ్యాయం ${ch.number} ("${chTitle}") లో విద్యార్థులు ఏమి నేర్చుకుంటారు?`,
          answer: `${this.selectedGrade}వ తరగతి ${subName} లోని "${chTitle}" పాఠం ద్వారా విద్యార్థులు ప్రధాన భావనలు, ఉదాహరణలు మరియు నిజజీవిత అనువర్తనాలను నేర్చుకుంటారు.`,
          explanation: `ఈ పాఠంలోని ప్రతి అంశాన్ని నిర్వచనం మరియు ఉదాహరణలతో కలిపి చదవడం ద్వారా పూర్తి అవగాహన లభిస్తుంది.`
        },
        {
          question: `"${chTitle}" కు ఒక నిజజీవిత అనుబంధం తెలపండి.`,
          answer: `${chTitle} లోని అంశాలు మన నిత్యజీవితంలో ఇల్లు, పాఠశాల మరియు పరిసరాల పరిశీలనలతో నేరుగా ముడిపడి ఉంటాయి.`,
          explanation: `రోజూ చూసే ఉదాహరణలతో పోల్చి గుర్తుంచుకోవడం వల్ల పరీక్షలో సులభంగా రాయవచ్చు.`
        }
      ];
    },

    getLocalizedDefinitions(ch, lang) {
      const l = lang || this.getUILang();
      const defs = Array.isArray(ch.definitions) ? ch.definitions : [];
      if (!defs.length) return [];
      return defs.map((d) => ({
        term: l === "te" ? strictLangText(d.termTe || d.term, "te") : strictLangText(d.term, "en"),
        definition: l === "te" ? strictLangText(d.definitionTe || d.definition, "te") : strictLangText(d.definition, "en")
      }));
    },

    getLocalizedFormulas(ch, lang) {
      const l = lang || this.getUILang();
      const list = Array.isArray(ch.formulas) ? ch.formulas : [];
      if (!list.length) return [];
      return list.map((f) => ({
        name: l === "te" ? strictLangText(f.nameTe || f.name, "te") : strictLangText(f.name, "en"),
        expression: String(f.expression || ""),
        meaning: l === "te" ? strictLangText(f.meaningTe || f.meaning, "te") : strictLangText(f.meaning, "en")
      }));
    },

    getLocalizedWorkedExamples(ch, lang) {
      const l = lang || this.getUILang();
      const list = Array.isArray(ch.stepByStepExamples) ? ch.stepByStepExamples : [];
      if (!list.length) return [];
      return list.map((w) => ({
        title: l === "te" ? strictLangText(w.titleTe || w.title, "te") : strictLangText(w.title, "en"),
        problem: l === "te" ? strictLangText(w.problemTe || w.problem, "te") : strictLangText(w.problem, "en"),
        steps: l === "te"
          ? (w.stepsTe || w.steps || []).map((st) => strictLangText(st, "te"))
          : (w.steps || []).map((st) => strictLangText(st, "en")),
        finalAnswer: l === "te" ? strictLangText(w.finalAnswerTe || w.finalAnswer, "te") : strictLangText(w.finalAnswer, "en")
      }));
    },

    getLocalizedRevisionNotes(ch, lang) {
      const l = lang || this.getUILang();
      if (l === "en") {
        const list = Array.isArray(ch.quickRevisionNotes) ? ch.quickRevisionNotes : [];
        return list.map((r) => strictLangText(r, "en"));
      }
      const chTitle = this.getChTitle(ch, "te");
      if (!ch.verified) return ["విషయ ధృవీకరణ పెండింగ్‌లో ఉంది."];
      return [
        `ప్రధాన సారాంశం: "${chTitle}" లోని ముఖ్య నిర్వచనాలు మరియు నియమాలను శ్రద్ధగా గుర్తుంచుకోండి.`,
        `దశలవారీ అభ్యాసం: ప్రతి ఉదాహరణను స్వయంగా రాసి సరిచూసుకోండి.`,
        `త్వరిత పునశ్చరణ: పాఠం చివరిలో ఉన్న అభ్యాస ప్రశ్నలను మరియు క్విజ్‌ను పూర్తి చేయండి.`
      ];
    },

    /* ---------------- Navigation Actions ---------------- */
    selectClass(grade, syncApp = true) {
      const val = this.clampGrade(grade);
      this.selectedGrade = val;
      this.selectedChapterId = null;
      this.activeTopicIndex = 0;
      this.chapterSearchQuery = "";

      const cls = this.getClassData(val);
      this.selectedSubjectId = cls && cls.subjects.length ? cls.subjects[0].id : null;

      if (syncApp && typeof App !== "undefined" && App.selectGrade) {
        App.selectGrade(val, true, true);
      }
      this.render();
    },

    selectSubject(subjectId) {
      const sub = this.getSubject(this.selectedGrade, subjectId);
      if (!sub) return;
      this.selectedSubjectId = sub.id;
      this.selectedChapterId = null;
      this.activeTopicIndex = 0;
      this.chapterSearchQuery = "";
      this.render();
      document.getElementById("syllabus-chapters-panel")?.scrollIntoView({ behavior: "smooth", block: "start" });
    },

    openSubjectByName(grade, subjectName) {
      const val = this.clampGrade(grade);
      this.selectedGrade = val;
      this.selectedChapterId = null;
      this.activeTopicIndex = 0;
      this.chapterSearchQuery = "";

      const cls = this.getClassData(val);
      if (cls && cls.subjects.length) {
        const q = (subjectName || "").toLowerCase();
        const match =
          cls.subjects.find((s) => s.name.toLowerCase() === q) ||
          cls.subjects.find((s) => s.name.toLowerCase().includes(q) || q.includes(s.name.toLowerCase())) ||
          cls.subjects[0];
        this.selectedSubjectId = match.id;
      }

      if (typeof App !== "undefined" && App.navigate) {
        App.navigate("syllabus");
      } else {
        this.render();
      }
    },

    openChapter(chapterId) {
      this.stopSentenceAutoPlay();
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, chapterId);
      if (!ch) return;
      this.selectedChapterId = ch.id;
      this.activeTopicIndex = 0;
      this.sentenceIndex = 0;
      this.aiLang = this.getUILang();
      this.ensureChapterChatWelcome(ch);
      this.render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    backToChapters() {
      this.stopSentenceAutoPlay();
      this.selectedChapterId = null;
      this.activeTopicIndex = 0;
      this.sentenceIndex = 0;
      this.render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    selectTopic(idx) {
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, this.selectedChapterId);
      if (!ch || !ch.topics || !ch.topics[idx]) return;
      this.activeTopicIndex = idx;
      this.renderChapterView();
    },

    navigateAdjacentChapter(delta) {
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      if (!sub) return;
      const idx = sub.chapters.findIndex((c) => c.id === this.selectedChapterId);
      const next = sub.chapters[idx + delta];
      if (next) this.openChapter(next.id);
    },

    onSearchChapters(value) {
      this.chapterSearchQuery = (value || "").trim().toLowerCase();
      this.renderChaptersListOnly();
    },

    /* ---------------- Interactive Quiz & Short Answers ---------------- */
    selectMcqOption(chapterId, qIdx, optIdx) {
      this.mcqSelections[`${chapterId}-${qIdx}`] = optIdx;
      this.renderMcqBlock(chapterId);
    },

    toggleShortAnswer(chapterId, qIdx) {
      const key = `${chapterId}-${qIdx}`;
      this.revealedShortAnswers[key] = !this.revealedShortAnswers[key];
      const box = document.getElementById(`syl-sa-ans-${qIdx}`);
      const btn = document.getElementById(`syl-sa-btn-${qIdx}`);
      if (box && btn) {
        const shown = this.revealedShortAnswers[key];
        box.hidden = !shown;
        const isTe = this.getUILang() === "te";
        btn.textContent = shown
          ? isTe ? "సమాధానం దాచు" : "Hide Answer"
          : isTe ? "సమాధానం చూడండి" : "Show Answer";
      }
    },

    /* ---------------- Chapter AI Learning Assistant (Strict Single Language) ---------------- */
    setAiLanguage(lang) {
      const nextLang = lang === "te" ? "te" : "en";
      this.aiLang = nextLang;
      if (typeof App !== "undefined" && App.setLanguage && typeof StorageManager !== "undefined" && StorageManager.getLang() !== nextLang) {
        App.setLanguage(nextLang, true);
        return;
      }
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, this.selectedChapterId);
      if (ch) {
        const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
        const topic = ch.topics[this.activeTopicIndex] || ch.topics[0];
        const chTitle = this.getChTitle(ch, nextLang);
        const subName = this.getSubName(sub, nextLang);
        const tpTitle = topic ? this.getTopicTitle(topic, nextLang) : chTitle;
        const notice =
          nextLang === "te"
            ? `నమస్కారం! నేను మీ ${this.selectedGrade}వ తరగతి ${subName} AI గురువును. "${chTitle}" (${tpTitle}) గురించి ఏ సందేహమైనా అడగండి!`
            : `Hello! I am your Class ${this.selectedGrade} ${subName} AI Assistant. Ask anything about "${chTitle}" (${tpTitle})!`;
        this.aiChatsByChapter[ch.id] = [{ role: "ai", text: notice, topicTitle: tpTitle }];
        this.renderAiAssistant(ch, sub);
      }
    },

    ensureChapterChatWelcome(ch) {
      const lang = this.getUILang();
      this.aiLang = lang;
      const existing = this.aiChatsByChapter[ch.id];
      if (existing && existing.length && existing[0].lang === lang) return;

      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      const topic = ch.topics[this.activeTopicIndex] || ch.topics[0];
      const chTitle = this.getChTitle(ch, lang);
      const subName = this.getSubName(sub, lang);
      const tpTitle = topic ? this.getTopicTitle(topic, lang) : chTitle;

      const welcome = !ch.verified
        ? lang === "te"
          ? `గమనిక: "${chTitle}" పాఠం విషయ ధృవీకరణ పెండింగ్‌లో ఉంది.`
          : `Note: Official AP SCERT textbook details for "${chTitle}" are currently marked Content Verification Pending.`
        : lang === "te"
          ? `నమస్కారం! నేను మీ ${this.selectedGrade}వ తరగతి ${subName} AI గురువును. మనం ఇప్పుడు అధ్యాయం ${ch.number}: "${chTitle}" లోని "${tpTitle}" అంశాన్ని చదువుతున్నాము. సులభ వివరణ, ఉదాహరణలు లేదా తదుపరి ప్రశ్నలు అడగండి!`
          : `Hello! I am your AP SCERT Class ${this.selectedGrade} ${subName} AI Assistant. We are studying Chapter ${ch.number}: "${chTitle}" — Topic: "${tpTitle}". Ask me to explain any concept simply, give real-life examples, or ask follow-up questions!`;

      this.aiChatsByChapter[ch.id] = [
        { role: "ai", text: welcome, topicTitle: tpTitle, lang }
      ];
    },

    pushAiMessage(chapterId, role, text, topicTitle, lang) {
      if (!this.aiChatsByChapter[chapterId]) this.aiChatsByChapter[chapterId] = [];
      this.aiChatsByChapter[chapterId].push({ role, text, topicTitle, lang: lang || this.getUILang() });
    },

    askChapterAI(customPrompt = null) {
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, this.selectedChapterId);
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      if (!ch || !sub) return;

      const lang = this.getUILang();
      this.aiLang = lang;

      const input = document.getElementById("syl-ai-input");
      const query = (customPrompt !== null ? customPrompt : input ? input.value : "").trim();
      if (!query) return;
      if (customPrompt === null && input) input.value = "";

      const topic = ch.topics[this.activeTopicIndex] || ch.topics[0];
      const tpTitle = topic ? this.getTopicTitle(topic, lang) : this.getChTitle(ch, lang);
      this.pushAiMessage(ch.id, "user", query, tpTitle, lang);

      const reply = this.generateChapterAIReply(query, {
        grade: this.selectedGrade,
        subject: sub,
        chapter: ch,
        topic: topic
      }, lang);

      this.pushAiMessage(ch.id, "ai", reply, tpTitle, lang);
      this.renderAiAssistant(ch, sub);
    },

    askAboutTopic(topicIdx) {
      this.selectTopic(topicIdx);
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, this.selectedChapterId);
      if (!ch || !ch.topics[topicIdx]) return;
      const lang = this.getUILang();
      const tpTitle = this.getTopicTitle(ch.topics[topicIdx], lang);
      const prompt =
        lang === "te"
          ? `"${tpTitle}" అంశాన్ని సులభమైన భాషలో, నిజజీవిత ఉదాహరణతో వివరించండి.`
          : `Please explain the topic "${tpTitle}" in simple language with a real-life example.`;
      this.askChapterAI(prompt);
      document.getElementById("syl-ai-assistant-card")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    },

    speakAiReply(msgIdx) {
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, this.selectedChapterId);
      if (!ch || typeof VoiceAssistant === "undefined") return;
      const msgEl = document.querySelector(`#syl-ai-feed .syl-ai-msg[data-msg-idx="${msgIdx}"] .syl-ai-msg-text`);
      if (msgEl && VoiceAssistant.readDomAloud) {
        VoiceAssistant.readDomAloud(msgEl, { autoScroll: false, lang: this.getUILang() });
        return;
      }
      const msgs = this.aiChatsByChapter[ch.id] || [];
      const msg = msgs[msgIdx];
      if (!msg || !msg.text) {
        if (VoiceAssistant.notifyNoContentAvailable) VoiceAssistant.notifyNoContentAvailable();
        return;
      }
      VoiceAssistant.speak(msg.text, null, { lang: this.getUILang() });
    },

    generateChapterAIReply(query, ctx, lang) {
      const activeLang = lang === "te" ? "te" : "en";
      const isTe = activeLang === "te";
      const q = query.toLowerCase();
      const { grade, subject, chapter, topic } = ctx;
      const chTitle = this.getChTitle(chapter, activeLang);
      const subName = this.getSubName(subject, activeLang);

      if (!chapter.verified) {
        return isTe
          ? `ఈ పాఠం ("${chTitle}") విషయ ధృవీకరణ పెండింగ్‌లో ఉంది. ధృవీకరించని సమాచారాన్ని అధికారిక సిలబస్‌గా చూపించలేము.`
          : `This unit ("${chTitle}") is currently marked Content Verification Pending. Unverified chapter details are never presented as official AP SCERT textbook material.`;
      }

      const activeTopic = topic || chapter.topics[0];
      const concepts = activeTopic ? activeTopic.concepts || [] : [];
      const firstConcept = concepts[0];
      let matchedTopic = activeTopic;
      let matchedConcept = firstConcept;

      for (const tp of chapter.topics || []) {
        const tpHit =
          q.includes((tp.title || "").toLowerCase()) ||
          q.includes((tp.titleTe || "").toLowerCase()) ||
          (tp.subTopics || []).some((st) => q.includes(st.toLowerCase().split("(")[0].trim()));
        if (tpHit) {
          matchedTopic = tp;
          matchedConcept = (tp.concepts && tp.concepts[0]) || firstConcept;
        }
        for (const co of tp.concepts || []) {
          const coKey = (co.name || "").toLowerCase().split("(")[0].trim();
          if (coKey.length > 3 && q.includes(coKey)) {
            matchedTopic = tp;
            matchedConcept = co;
            break;
          }
        }
      }

      const tpTitle = this.getTopicTitle(matchedTopic, activeLang);
      const exp = matchedConcept
        ? this.getConceptExp(matchedConcept, chapter, activeLang)
        : this.getChapterIntro(chapter, subject, activeLang);
      const simpleEx = matchedConcept ? this.getSimpleExample(matchedConcept, chapter, activeLang) : "";
      const realEx = matchedConcept ? this.getRealExample(matchedConcept, chapter, activeLang) : "";

      if (q.includes("example") || q.includes("ఉదాహరణ")) {
        return isTe
          ? `${grade}వ తరగతి ${subName} — "${chTitle}" (${tpTitle}) కోసం ఉదాహరణలు:\n\n• సులభ ఉదాహరణ: ${simpleEx}\n• నిజ జీవిత ఉదాహరణ: ${realEx}\n\nమరో ఉదాహరణ కావాలా లేక చిన్న ప్రశ్న ప్రయత్నిద్దామా?`
          : `Here are clear examples for Class ${grade} ${subName} — "${chTitle}" (${tpTitle}):\n\n• Simple Example: ${simpleEx}\n• Real-Life Example: ${realEx}\n\nWould you like another example or a practice question on this topic?`;
      }

      if (q.includes("important") || q.includes("point") || q.includes("exam") || q.includes("ముఖ్య")) {
        const pts = this.getLocalizedPoints(chapter, activeLang).map((p, i) => `${i + 1}. ${p}`).join("\n");
        const sum = this.getChapterSummary(chapter, subject, activeLang);
        return isTe
          ? `${grade}వ తరగతి ${subName} — "${chTitle}" లోని ముఖ్యమైన పాయింట్లు:\n${pts}\n\nసారాంశం: ${sum}`
          : `Important Points for Class ${grade} ${subName} — Chapter ${chapter.number}: "${chTitle}":\n${pts}\n\nSummary: ${sum}`;
      }

      if (q.includes("quiz") || q.includes("question") || q.includes("test") || q.includes("ప్రశ్న")) {
        const mcqs = this.getLocalizedMcqs(chapter, subject, activeLang);
        if (mcqs.length) {
          const mcq = mcqs[0];
          return isTe
            ? `ఈ అభ్యాస ప్రశ్నను ప్రయత్నించండి (${chTitle}):\nప్రశ్న: ${mcq.question}\nఎంపికలు: ${mcq.options.map((o, i) => `${i + 1}) ${o}`).join(" | ")}\n\nమీ సమాధానాన్ని చెప్పండి!`
            : `Try this quick check from "${chTitle}":\nQuestion: ${mcq.question}\nOptions: ${mcq.options.map((o, i) => `${String.fromCharCode(65 + i)}) ${o}`).join(" | ")}\n\nReply with your answer or ask for a hint!`;
        }
      }

      if (q.includes("formula") || q.includes("సూత్ర")) {
        const fms = this.getLocalizedFormulas(chapter, activeLang);
        if (fms.length) {
          const text = fms.map((f) => `• ${f.name}: ${f.expression} (${f.meaning})`).join("\n");
          return isTe
            ? `[AI గురువు సూత్ర సహాయం] "${chTitle}" లోని ముఖ్య సూత్రాలు:\n${text}`
            : `[AI Tutor Formula Guide] Key formulas in "${chTitle}":\n${text}`;
        }
      }

      if (q.includes("define") || q.includes("definition") || q.includes("నిర్వచన")) {
        const defs = this.getLocalizedDefinitions(chapter, activeLang);
        if (defs.length) {
          const text = defs.map((d) => `• ${d.term}: ${d.definition}`).join("\n");
          return isTe
            ? `[AI గురువు నిర్వచనాలు] "${chTitle}" లోని ముఖ్య నిర్వచనాలు:\n${text}`
            : `[AI Tutor Definitions] Key definitions in "${chTitle}":\n${text}`;
        }
      }

      if (q.includes("summary") || q.includes("సారాంశం")) {
        const sum = this.getChapterSummary(chapter, subject, activeLang);
        return isTe ? `"${chTitle}" సారాంశం:\n${sum}` : `Chapter ${chapter.number} Summary ("${chTitle}"):\n${sum}`;
      }

      if (
        q.includes("simply") ||
        q.includes("simple") ||
        q.includes("explain") ||
        q.includes("what is") ||
        q.includes("why") ||
        q.includes("how") ||
        q.includes("వివరించండి") ||
        q.includes("అర్థం")
      ) {
        return isTe
          ? `${grade}వ తరగతి ${subName} — ${tpTitle}:\n\n1. సులభ వివరణ: ${exp}\n2. సరళ ఉదాహరణ: ${simpleEx}\n3. నిజ జీవిత అనువర్తనం: ${realEx}\n\nదీనిలో ఏ భాగాన్ని మరింత వివరంగా చెప్పమంటారు?`
          : `Class ${grade} ${subName} — ${chTitle} (${tpTitle}):\n\n1. Simple Explanation: ${exp}\n2. Simple Example: ${simpleEx}\n3. Real-Life Connection: ${realEx}\n\nAsk a follow-up question anytime if you would like me to explain further!`;
      }

      const fallback =
        typeof generateLocalOfflinePedagogicalAnswer === "function"
          ? generateLocalOfflinePedagogicalAnswer(query, grade, activeLang, subject.name)
          : "";

      return isTe
        ? `${grade}వ తరగతి ${subName} — అధ్యాయం ${chapter.number}: "${chTitle}" (${tpTitle}) ప్రకారం మీ ప్రశ్నకు సమాధానం:\n\n• ముఖ్య భావన: ${exp}\n• ఉదాహరణ: ${simpleEx}\n\n${fallback ? "---\n" + fallback : ""}`
        : `In Class ${grade} ${subName} — Chapter ${chapter.number}: "${chTitle}" (Topic: ${tpTitle}), regarding "${query}":\n\n• Concept Insight: ${exp}\n• Example: ${simpleEx}\n\n${fallback ? "---\n" + fallback : ""}`;
    },

    /* ---------------- Rendering ---------------- */
    render() {
      const root = document.getElementById("syllabus-dynamic-root");
      if (!root) return;

      const cls = this.getClassData(this.selectedGrade);
      if (!cls) {
        root.innerHTML = `<div class="syl-empty-card">AP SCERT syllabus data not loaded.</div>`;
        return;
      }

      if (this.selectedChapterId) {
        this.renderChapterView();
      } else {
        this.renderBrowserView();
      }
    },

    renderClassNavHTML() {
      const isTe = this.getUILang() === "te";
      const pills = [];
      for (let g = 1; g <= 10; g++) {
        const active = g === this.selectedGrade ? "active" : "";
        const label = isTe ? `${g}వ తరగతి` : `Class ${g}`;
        pills.push(
          `<button type="button" class="syl-class-tab ${active}" data-grade="${g}" onclick="SyllabusEngine.selectClass(${g})">${label}</button>`
        );
      }
      return pills.join("");
    },

    renderBrowserView() {
      const root = document.getElementById("syllabus-dynamic-root");
      if (!root) return;
      const cls = this.getClassData(this.selectedGrade);
      const lang = this.getUILang();
      const isTe = lang === "te";
      const stats = this.getClassStats(this.selectedGrade);

      if (!this.getSubject(this.selectedGrade, this.selectedSubjectId) && cls.subjects.length) {
        this.selectedSubjectId = cls.subjects[0].id;
      }
      const activeSubject = this.getSubject(this.selectedGrade, this.selectedSubjectId);

      const subjectCardsHTML = cls.subjects
        .map((sub) => {
          const st = this.getSubjectStats(sub);
          const isActive = activeSubject && sub.id === activeSubject.id;
          const badge = sub.verified
            ? ""
            : `<span class="syl-badge syl-badge-unverified">${isTe ? "⚠ విషయ ధృవీకరణ పెండింగ్" : "⚠ Content Verification Pending"}</span>`;
          return `
            <article class="syl-subject-card ${isActive ? "active" : ""}" onclick="SyllabusEngine.selectSubject('${sub.id}')" role="button" tabindex="0">
              <div class="syl-sub-card-top">
                <div class="syl-sub-icon">${sub.icon}</div>
                <div class="syl-sub-meta">
                  <h4>${escapeHtml(this.getSubName(sub, lang))}</h4>
                </div>
                ${badge}
              </div>
              <div class="syl-sub-book">📘 ${escapeHtml(this.getSubBook(sub, lang))}</div>
              <p class="syl-sub-desc">${escapeHtml(this.getSubDesc(sub, lang))}</p>
              <div class="syl-sub-progress-row">
                <span>${sub.chapters.length} ${isTe ? "అధ్యాయాలు" : "Chapters"} • ${st.done}/${st.total} ${isTe ? "పూర్తి" : "Done"}</span>
                <span>${st.pct}%</span>
              </div>
              <div class="syl-progress-track">
                <div class="syl-progress-fill" style="width: ${st.pct}%;"></div>
              </div>
            </article>
          `;
        })
        .join("");

      root.innerHTML = `
        <div class="syl-hero-banner">
          <div>
            <div class="syl-board-pills">
              <span class="syl-pill-accent">🏛️ ${isTe ? "ఆంధ్రప్రదేశ్ రాష్ట్ర బోర్డు అధికారిక సిలబస్" : "Andhra Pradesh State Board (AP SCERT) Only"}</span>
              <span class="syl-pill-neutral">📅 ${cls.academicYear}</span>
              <span class="syl-pill-neutral">🎯 ${escapeHtml(isTe ? strictLangText(cls.stageTe, "te") : strictLangText(cls.stage, "en"))}</span>
            </div>
            <h1 class="syl-main-title">
              ${isTe ? `${this.selectedGrade}వ తరగతి — పూర్తి సిలబస్` : `Class ${this.selectedGrade} — Official AP SCERT Syllabus`}
            </h1>
            <p class="syl-main-desc">
              ${isTe
                ? "ప్రతి తరగతికి ప్రత్యేక సబ్జెక్టులు, పాఠాలు, ఉప-అంశాలు, సరళమైన వివరణలు మరియు పాఠం లోపలే గురువు సహాయం పొందండి."
                : "Select any class from Class 1 to Class 10 to explore class-specific AP SCERT subjects, chapters, topics, sub-concepts, quizzes, and your chapter AI assistant."}
            </p>
          </div>
          <div class="syl-class-progress-card">
            <div class="syl-cp-label">${isTe ? `${this.selectedGrade}వ తరగతి పురోగతి` : `Class ${this.selectedGrade} Progress`}</div>
            <div class="syl-cp-value">${stats.done} / ${stats.total} <span>(${stats.pct}%)</span></div>
            <div class="syl-progress-track"><div class="syl-progress-fill" style="width:${stats.pct}%"></div></div>
            <div class="syl-cp-note">${cls.subjects.length} ${isTe ? "అధికారిక సబ్జెక్టులు" : "Prescribed Subjects"}</div>
          </div>
        </div>

        <nav class="syl-class-tabs-bar" aria-label="Select Class 1 to 10">
          ${this.renderClassNavHTML()}
        </nav>

        <section class="syl-section-block">
          <div class="syl-section-head">
            <div>
              <h2>${isTe ? `${this.selectedGrade}వ తరగతి సబ్జెక్టులు` : `Class ${this.selectedGrade} Subjects (AP SCERT)`}</h2>
              <p>${isTe ? "అధ్యాయాల జాబితా చూడటానికి ఒక సబ్జెక్టును ఎంచుకోండి" : "Click a subject card to view its complete chapter list and detailed concepts"}</p>
            </div>
          </div>
          <div class="syl-subjects-grid">${subjectCardsHTML}</div>
        </section>

        <section class="syl-section-block" id="syllabus-chapters-panel">
          ${activeSubject ? this.buildChaptersPanelHTML(activeSubject) : ""}
        </section>
      `;
    },

    buildChaptersPanelHTML(subject) {
      const lang = this.getUILang();
      const isTe = lang === "te";
      const st = this.getSubjectStats(subject);
      const cardsHTML = this.buildChapterCardsHTML(subject);
      const editionLabel = subject.verified
        ? (isTe ? "అధికారిక పాఠ్యపుస్తకం" : strictLangText(subject.edition, "en"))
        : (isTe ? "విషయ ధృవీకరణ పెండింగ్‌లో ఉంది" : "Content Verification Pending");

      return `
        <div class="syl-chapters-header">
          <div>
            <div class="syl-ch-sub-eyebrow">
              <span>${subject.icon} ${escapeHtml(this.getSubName(subject, lang))}</span>
              <span>•</span>
              <span>${escapeHtml(editionLabel)}</span>
              ${subject.verified
                ? ""
                : `<span class="syl-badge syl-badge-unverified">${isTe ? "⚠ విషయ ధృవీకరణ పెండింగ్" : "⚠ Content Verification Pending"}</span>`}
            </div>
            <h3>${escapeHtml(this.getSubBook(subject, lang))}</h3>
            <p>${st.done} ${isTe ? "లో" : "of"} ${st.total} ${isTe ? "అధ్యాయాలు పూర్తయ్యాయి" : "chapters completed"}</p>
          </div>
          <div class="syl-search-wrap">
            <input type="search" class="syl-search-input" placeholder="${isTe ? "అధ్యాయం లేదా అంశం వెతకండి..." : "Search chapter or topic..."}" value="${escapeHtml(this.chapterSearchQuery)}" oninput="SyllabusEngine.onSearchChapters(this.value)">
          </div>
        </div>
        <div class="syl-chapters-grid" id="syl-chapters-grid">${cardsHTML}</div>
      `;
    },

    buildChapterCardsHTML(subject) {
      const lang = this.getUILang();
      const isTe = lang === "te";
      const filtered = subject.chapters.filter((ch) => {
        if (!this.chapterSearchQuery) return true;
        const hay = [
          this.getChTitle(ch, lang),
          ch.semester,
          ...(ch.topics || []).map((t) => this.getTopicTitle(t, lang))
        ]
          .join(" ")
          .toLowerCase();
        return hay.includes(this.chapterSearchQuery);
      });

      if (!filtered.length) {
        return `<div class="syl-empty-card">${isTe ? "సరిపోయే అధ్యాయాలు కనుగొనబడలేదు." : "No matching chapters found for your search."}</div>`;
      }

      return filtered
        .map((ch) => {
          const done = this.isChapterCompleted(ch.id);
          const bookmarked = this.isChapterBookmarked(ch.id);
          const semText = isTe
            ? (ch.semester.includes("1") ? "సెమిస్టర్ 1" : ch.semester.includes("2") ? "సెమిస్టర్ 2" : "వార్షిక")
            : ch.semester;
          const topicPreview = (ch.topics || [])
            .slice(0, 2)
            .map((t) => `<li>${escapeHtml(this.getTopicTitle(t, lang))}</li>`)
            .join("");
          return `
            <article class="syl-chapter-card ${done ? "completed" : ""}" onclick="SyllabusEngine.openChapter('${ch.id}')">
              <div class="syl-ch-card-top">
                <span class="syl-ch-num">${isTe ? `అధ్యాయం ${ch.number}` : `Chapter ${ch.number}`}</span>
                <div class="syl-ch-badges">
                  ${bookmarked ? `<span class="syl-bookmark-pill" title="${isTe ? "బుక్‌మార్క్ చేయబడింది" : "Bookmarked"}">★</span>` : ""}
                  <span class="syl-sem-pill">${escapeHtml(semText)}</span>
                  ${ch.verified
                    ? ""
                    : `<span class="syl-badge syl-badge-unverified">${isTe ? "ధృవీకరణ పెండింగ్" : "Content Verification Pending"}</span>`}
                </div>
              </div>
              <h4 class="syl-ch-title">${escapeHtml(this.getChTitle(ch, lang))}</h4>
              <ul class="syl-ch-topic-preview">${topicPreview}</ul>
              <div class="syl-ch-card-footer">
                <button type="button" class="syl-done-toggle ${done ? "is-done" : ""}" onclick="SyllabusEngine.toggleChapterComplete('${ch.id}', event)">
                  ${done ? (isTe ? "✓ పూర్తయింది" : "✓ Completed") : (isTe ? "○ పూర్తిగా గుర్తించండి" : "○ Mark Complete")}
                </button>
                <span class="syl-open-link">${isTe ? "పాఠం చదవండి →" : "Open Chapter →"}</span>
              </div>
            </article>
          `;
        })
        .join("");
    },

    renderChaptersListOnly() {
      const grid = document.getElementById("syl-chapters-grid");
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      if (grid && sub) {
        grid.innerHTML = this.buildChapterCardsHTML(sub);
      }
    },

    /* ---------------- Live DOM Paragraph Reader (AI Robot Tutor) ---------------- */
    getDomLessonParagraphItems(ch, scopeOverride = null) {
      if (!ch || !ch.verified) return [];
      const activeScope = scopeOverride || this.readerScope || "chapter";
      const scopeEl = document.querySelector("#view-syllabus .syl-chapter-main")
        ? document.querySelector("#view-syllabus")
        : document.querySelector("#syllabus-dynamic-root");
      if (!scopeEl || typeof VoiceAssistant === "undefined" || !VoiceAssistant.extractDomLessonItems) {
        return [];
      }
      if (activeScope === "topic") {
        const topicItems = VoiceAssistant.extractDomLessonItems(scopeEl, {
          mode: "syllabus",
          topicIndex: this.activeTopicIndex
        });
        if (topicItems.length) return topicItems;
      }
      return VoiceAssistant.extractDomLessonItems(scopeEl, { mode: "syllabus" });
    },

    getSimpleParagraphTeachingNote(item, ch, sub, lang) {
      if (!item || !ch || !ch.verified) return { explanation: "", example: "" };
      const isTe = lang === "te";
      const label = item.sectionLabel || this.getChTitle(ch, lang);
      const topics = ch.topics || [];
      const activeTopic = topics[this.activeTopicIndex] || topics[0];
      const concepts = activeTopic?.concepts || [];

      let matchedConcept = concepts[0] || null;
      for (const tp of topics) {
        for (const co of tp.concepts || []) {
          const coName = this.getConceptName(co, lang);
          if (coName && label.toLowerCase().includes(coName.toLowerCase().slice(0, 8))) {
            matchedConcept = co;
            break;
          }
        }
      }

      const defs = this.getLocalizedDefinitions(ch, lang);
      const defHint = defs[0] ? `${defs[0].term}: ${defs[0].definition}` : "";
      const simpleEx = matchedConcept ? this.getSimpleExample(matchedConcept, ch, lang) : "";
      const realEx = matchedConcept ? this.getRealExample(matchedConcept, ch, lang) : "";
      const exampleText = simpleEx && realEx && simpleEx !== realEx
        ? `${simpleEx} (${realEx})`
        : (simpleEx || realEx || (isTe ? "పాఠ్యపుస్తక ఉదాహరణతో అర్థం చేసుకోండి." : "Connect this concept to an everyday example."));

      const cleanSent = String(item.text || "").trim().replace(/\.$/, "");
      const explanation = isTe
        ? `సులభ వివరణ (${label}): "${cleanSent}" అంటే మన పాఠంలోని ముఖ్యాంశాన్ని సరళంగా గుర్తుంచుకోవడం.${defHint ? " " + defHint : ""}`
        : `Simple Explanation (${label}): Think of this step clearly — ${cleanSent.charAt(0).toLowerCase() + cleanSent.slice(1)}. Understand the rule first so you can apply it to any textbook question.`;

      return { explanation, example: exampleText };
    },

    setReaderScope(scope) {
      this.readerScope = scope === "topic" ? "topic" : "chapter";
      this.sentenceIndex = 0;
      this.stepWaitingNext = false;
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, this.selectedChapterId);
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      if (ch && sub) this.renderSentenceReader(ch, sub);
    },

    setStepByStepMode(enabled) {
      this.stepByStepMode = Boolean(enabled);
      this.stepWaitingNext = false;
      if (this.stepByStepMode) {
        this.sentenceAutoPlaying = false;
      }
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, this.selectedChapterId);
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      if (ch && sub) this.renderSentenceReader(ch, sub);
    },

    readCurrentStep(startOverride = null) {
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, this.selectedChapterId);
      if (!sub || !ch || typeof VoiceAssistant === "undefined") return;
      const list = this.getDomLessonParagraphItems(ch);
      if (!list.length) {
        VoiceAssistant.notifyNoContentAvailable();
        return;
      }
      const stepIdx = typeof startOverride === "number"
        ? Math.max(0, Math.min(list.length - 1, startOverride))
        : Math.max(0, Math.min(list.length - 1, this.sentenceIndex));
      this.sentenceIndex = stepIdx;
      this.stepByStepMode = true;
      this.stepWaitingNext = false;
      this.sentenceAutoPlaying = false;
      VoiceAssistant.readDomAloud(null, {
        items: list,
        startIndex: stepIdx,
        singleSentenceOnly: true,
        lang: this.getUILang(),
        autoScroll: true,
        onSentenceChange: (idx, item) => {
          this.sentenceIndex = idx;
          this.markSectionVisited(ch.id, item?.sectionLabel || "reader");
          this.onVoicePlaybackStateChange(item);
        },
        onComplete: () => {
          this.stepWaitingNext = stepIdx < list.length - 1;
          this.onVoicePlaybackStateChange(list[stepIdx]);
        }
      });
      this.onVoicePlaybackStateChange(list[stepIdx]);
    },

    nextStep() {
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, this.selectedChapterId);
      if (!ch) return;
      const list = this.getDomLessonParagraphItems(ch);
      if (!list.length) return;
      const nextIdx = Math.min(list.length - 1, this.sentenceIndex + 1);
      this.readCurrentStep(nextIdx);
    },

    prevStep() {
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, this.selectedChapterId);
      if (!ch) return;
      const list = this.getDomLessonParagraphItems(ch);
      if (!list.length) return;
      const prevIdx = Math.max(0, this.sentenceIndex - 1);
      this.readCurrentStep(prevIdx);
    },

    toggleSpeakExplanation(checked) {
      this.speakSimpleExplanation = Boolean(checked);
    },

    readSelectedTopic(topicIdx = null) {
      if (typeof topicIdx === "number" && topicIdx !== this.activeTopicIndex) {
        this.activeTopicIndex = topicIdx;
        this.renderChapterView();
      }
      this.readerScope = "topic";
      this.sentenceIndex = 0;
      this.autoPlayAllSentences(0);
    },

    goToSentence(idx) {
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, this.selectedChapterId);
      if (!sub || !ch) return;
      const list = this.getDomLessonParagraphItems(ch);
      if (!list.length) {
        if (typeof VoiceAssistant !== "undefined" && VoiceAssistant.notifyNoContentAvailable) {
          VoiceAssistant.notifyNoContentAvailable();
        }
        return;
      }
      this.sentenceIndex = Math.max(0, Math.min(list.length - 1, idx));
      const item = list[this.sentenceIndex];
      const wasPlaying = Boolean(
        typeof VoiceAssistant !== "undefined" &&
        (VoiceAssistant.isSpeaking || VoiceAssistant.isPaused || this.sentenceAutoPlaying)
      );
      if (wasPlaying) {
        if (this.stepByStepMode) {
          this.readCurrentStep(this.sentenceIndex);
        } else {
          this.autoPlayAllSentences(this.sentenceIndex);
        }
      } else if (this.stepByStepMode) {
        this.readCurrentStep(this.sentenceIndex);
      } else {
        if (typeof VoiceAssistant !== "undefined" && VoiceAssistant.highlightSentenceElement && item?.el) {
          VoiceAssistant.highlightSentenceElement(item.el);
          if (typeof item.el.scrollIntoView === "function") {
            try { item.el.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) { /* ignore */ }
          }
        }
        this.onVoicePlaybackStateChange(item);
      }
    },

    speakCurrentSentence(onDone = null) {
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, this.selectedChapterId);
      if (!sub || !ch || typeof VoiceAssistant === "undefined") return;
      const list = this.getDomLessonParagraphItems(ch);
      if (!list.length) {
        VoiceAssistant.notifyNoContentAvailable();
        return;
      }
      const startAt = Math.max(0, Math.min(list.length - 1, this.sentenceIndex));
      this.sentenceAutoPlaying = false;
      VoiceAssistant.readDomAloud(null, {
        items: list,
        startIndex: startAt,
        singleSentenceOnly: true,
        lang: this.getUILang(),
        autoScroll: true,
        onSentenceChange: (idx, item) => {
          this.sentenceIndex = idx;
          this.onVoicePlaybackStateChange(item);
        },
        onComplete: () => {
          this.onVoicePlaybackStateChange();
          if (typeof onDone === "function") onDone();
        }
      });
    },

    autoPlayAllSentences(startOverride = null) {
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, this.selectedChapterId);
      if (!sub || !ch || typeof VoiceAssistant === "undefined") return;
      const list = this.getDomLessonParagraphItems(ch);
      if (!list.length) {
        this.sentenceAutoPlaying = false;
        this.renderSentenceReader(ch, sub);
        VoiceAssistant.notifyNoContentAvailable();
        return;
      }
      const startAt = typeof startOverride === "number"
        ? Math.max(0, Math.min(list.length - 1, startOverride))
        : (VoiceAssistant.isPaused ? (VoiceAssistant.resume(), null) : Math.max(0, Math.min(list.length - 1, this.sentenceIndex)));
      if (startAt === null) {
        this.sentenceAutoPlaying = true;
        this.onVoicePlaybackStateChange();
        return;
      }
      if (this.stepByStepMode && typeof startOverride !== "number") {
        this.readCurrentStep(startAt);
        return;
      }
      this.stepWaitingNext = false;
      this.sentenceAutoPlaying = true;
      VoiceAssistant.readDomAloud(null, {
        items: list,
        startIndex: startAt,
        lang: this.getUILang(),
        autoScroll: true,
        onSentenceChange: (idx, item) => {
          this.sentenceIndex = idx;
          this.markSectionVisited(ch.id, item?.sectionLabel || "reader");
          this.onVoicePlaybackStateChange(item);
        },
        onComplete: () => {
          this.sentenceAutoPlaying = false;
          this.sentenceIndex = 0;
          this.onVoicePlaybackStateChange();
        }
      });
      this.onVoicePlaybackStateChange(list[startAt]);
    },

    pauseReader() {
      if (typeof VoiceAssistant !== "undefined" && VoiceAssistant.pause) {
        VoiceAssistant.pause();
        this.onVoicePlaybackStateChange();
      }
    },

    resumeReader() {
      if (typeof VoiceAssistant !== "undefined" && VoiceAssistant.resume) {
        if (VoiceAssistant.isPaused) {
          VoiceAssistant.resume();
          this.onVoicePlaybackStateChange();
        } else if (!VoiceAssistant.isSpeaking) {
          this.autoPlayAllSentences(this.sentenceIndex);
        }
      }
    },

    repeatCurrentParagraph() {
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, this.selectedChapterId);
      if (!ch || typeof VoiceAssistant === "undefined") return;
      const list = this.getDomLessonParagraphItems(ch);
      if (!list.length) {
        VoiceAssistant.notifyNoContentAvailable();
        return;
      }
      const curIdx = Math.max(0, Math.min(list.length - 1, this.sentenceIndex));
      this.speakCurrentSentence();
      this.onVoicePlaybackStateChange(list[curIdx]);
    },

    restartReader() {
      this.sentenceIndex = 0;
      this.autoPlayAllSentences(0);
    },

    togglePauseReader() {
      if (typeof VoiceAssistant === "undefined") return;
      VoiceAssistant.togglePause();
      this.onVoicePlaybackStateChange();
    },

    stopSentenceAutoPlay() {
      this.sentenceAutoPlaying = false;
      this.stepWaitingNext = false;
      if (this.sentenceAutoTimer) {
        clearTimeout(this.sentenceAutoTimer);
        this.sentenceAutoTimer = null;
      }
      if (typeof VoiceAssistant !== "undefined" && VoiceAssistant.stopSpeaking) {
        VoiceAssistant.stopSpeaking();
      }
      this.onVoicePlaybackStateChange();
    },

    onVoicePlaybackStateChange(activeItem = null) {
      const box = document.getElementById("syl-sentence-reader-card");
      if (!box) return;
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, this.selectedChapterId);
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      if (!ch || !sub) return;
      const lang = this.getUILang();
      const isTe = lang === "te";
      const list = this.getDomLessonParagraphItems(ch);
      if (!list.length) {
        this.renderSentenceReader(ch, sub);
        return;
      }

      const safeIdx = Math.max(0, Math.min(list.length - 1, this.sentenceIndex));
      const item = activeItem || list[safeIdx];
      const isSpeaking = Boolean(typeof VoiceAssistant !== "undefined" && VoiceAssistant.isSpeaking);
      const isPaused = Boolean(typeof VoiceAssistant !== "undefined" && VoiceAssistant.isPaused);
      const progressPct = Math.round(((safeIdx + 1) / list.length) * 100);
      const teachNote = this.getSimpleParagraphTeachingNote(item, ch, sub, lang);

      const previewEl = document.getElementById("syl-reader-active-text");
      if (previewEl && item) {
        const curPrevText = (previewEl.dataset && previewEl.dataset.robotOrigText) || previewEl.textContent || "";
        if (curPrevText !== item.text) {
          if (previewEl.dataset) delete previewEl.dataset.robotOrigText;
          previewEl.textContent = item.text;
        }
      }

      const explainEl = document.getElementById("syl-reader-explain-text");
      if (explainEl) explainEl.textContent = teachNote.explanation;

      const exampleEl = document.getElementById("syl-reader-example-text");
      if (exampleEl) exampleEl.textContent = teachNote.example;

      const sourceEl = document.getElementById("syl-reader-active-section");
      if (sourceEl && item) sourceEl.textContent = item.sectionLabel || this.getChTitle(ch, lang);

      const counterEl = document.getElementById("syl-reader-progress-text");
      if (counterEl) {
        counterEl.textContent = isTe
          ? `దశ ${safeIdx + 1} / ${list.length} (${progressPct}%)`
          : `Step ${safeIdx + 1} of ${list.length} (${progressPct}%)`;
      }

      const readerFill = document.getElementById("syl-reader-bar-fill");
      if (readerFill) readerFill.style.width = `${progressPct}%`;

      const statusPill = document.getElementById("syl-reader-status-pill");
      if (statusPill) {
        statusPill.textContent = isSpeaking
          ? (this.stepByStepMode
              ? (isTe ? `👣 దశ ${safeIdx + 1} చదువుతోంది...` : `👣 Reading Step ${safeIdx + 1}...`)
              : (isTe ? "🔊 చదువుతోంది..." : "🔊 Reading Aloud"))
          : isPaused
            ? (isTe ? "⏸ విరామం" : "⏸ Paused")
            : this.stepWaitingNext
              ? (isTe ? `✓ దశ ${safeIdx + 1} పూర్తయింది — తదుపరి దశ నొక్కండి` : `✓ Step ${safeIdx + 1} done — click Next Step`)
              : (isTe ? "సిద్ధంగా ఉంది" : "Ready");
      }

      const playBtn = document.getElementById("btn-syl-read-aloud");
      const readStepBtn = document.getElementById("btn-syl-read-step");
      const nextStepBtn = document.getElementById("btn-syl-next-step");
      const pauseBtn = document.getElementById("btn-syl-pause");
      const resumeBtn = document.getElementById("btn-syl-resume");
      const stopBtn = document.getElementById("btn-syl-stop");
      const prevBtn = document.getElementById("btn-syl-prev");
      const nextBtn = document.getElementById("btn-syl-next");

      if (playBtn) playBtn.disabled = isSpeaking;
      if (readStepBtn) readStepBtn.disabled = isSpeaking;
      if (nextStepBtn) nextStepBtn.disabled = safeIdx >= list.length - 1;
      if (pauseBtn) pauseBtn.disabled = !isSpeaking;
      if (resumeBtn) resumeBtn.disabled = !isPaused;
      if (stopBtn) stopBtn.disabled = !isSpeaking && !isPaused;
      if (prevBtn) prevBtn.disabled = safeIdx <= 0;
      if (nextBtn) nextBtn.disabled = safeIdx >= list.length - 1;

      const allParaBox = document.getElementById("syl-reader-all-paragraphs");
      if (allParaBox) {
        const rows = allParaBox.querySelectorAll(".syl-reader-para-item");
        if (rows.length !== list.length) {
          this.renderSentenceReader(ch, sub);
        } else {
          rows.forEach((row, rIdx) => {
            const match = rIdx === safeIdx;
            row.classList.toggle("active", match);
            if (match && typeof row.scrollIntoView === "function") {
              try { row.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (e) { /* ignore */ }
            }
          });
        }
      }
    },

    renderSentenceReader(ch, sub) {
      const box = document.getElementById("syl-sentence-reader-card");
      if (!box || !ch || !sub) return;
      const lang = this.getUILang();
      const isTe = lang === "te";
      const list = this.getDomLessonParagraphItems(ch);

      if (!list.length) {
        box.innerHTML = `
          <div class="syl-card-title-row">
            <h3>🤖 ${isTe ? "AI రోబోట్ గురువు — పాఠం చదవడం" : "AI Robot Tutor — Read Lesson Aloud"}</h3>
            <button type="button" class="btn btn-primary btn-sm" onclick="SyllabusEngine.autoPlayAllSentences()">🔊 ${isTe ? "చదువు" : "Read Aloud"}</button>
          </div>
          <div class="syl-reader-empty" id="syl-reader-empty-msg">No content available to read.</div>
        `;
        return;
      }

      if (this.sentenceIndex >= list.length) this.sentenceIndex = 0;
      const current = list[this.sentenceIndex];
      const progressPct = Math.round(((this.sentenceIndex + 1) / list.length) * 100);
      const teachNote = this.getSimpleParagraphTeachingNote(current, ch, sub, lang);
      const isSpeaking = Boolean(typeof VoiceAssistant !== "undefined" && VoiceAssistant.isSpeaking);
      const isPaused = Boolean(typeof VoiceAssistant !== "undefined" && VoiceAssistant.isPaused);
      const gender = typeof VoiceAssistant !== "undefined" ? VoiceAssistant.voiceGender : "boy";
      const rateVal = typeof VoiceAssistant !== "undefined" ? String(VoiceAssistant.rate || 0.72) : "0.72";
      const allParagraphsHTML = list
        .map((pItem, idx) => {
          const isAct = idx === this.sentenceIndex;
          const secBadge = pItem.sectionLabel
            ? `<span class="syl-reader-para-sec">${escapeHtml(pItem.sectionLabel)}</span>`
            : "";
          return `<button type="button" class="syl-reader-para-item ${isAct ? "active" : ""}" data-reader-idx="${idx}" onclick="SyllabusEngine.goToSentence(${idx})">
            <span class="syl-reader-para-num">${idx + 1}.</span>
            <span class="syl-reader-para-body">
              ${secBadge}
              <span class="syl-reader-para-text">${escapeHtml(pItem.text)}</span>
            </span>
          </button>`;
        })
        .join("");

      box.innerHTML = `
        <div class="syl-card-title-row">
          <div>
            <h3>🤖 ${isTe ? "AI రోబోట్ గురువు — పూర్తి బోధనా రీడర్" : "AI Robot Tutor — Interactive Lesson Teacher"}</h3>
            <div class="syl-muted-note" id="syl-reader-active-section">${escapeHtml(current.sectionLabel || this.getChTitle(ch, lang))}</div>
          </div>
          <div class="syl-reader-badges">
            <span class="syl-count-pill" id="syl-reader-progress-text">${isTe ? `దశ ${this.sentenceIndex + 1} / ${list.length} (${progressPct}%)` : `Step ${this.sentenceIndex + 1} of ${list.length} (${progressPct}%)`}</span>
            <span class="syl-count-pill" id="syl-reader-status-pill">${
              isSpeaking
                ? (this.stepByStepMode
                    ? (isTe ? `👣 దశ ${this.sentenceIndex + 1} చదువుతోంది...` : `👣 Reading Step ${this.sentenceIndex + 1}...`)
                    : (isTe ? "🔊 చదువుతోంది..." : "🔊 Reading Aloud"))
                : isPaused
                  ? (isTe ? "⏸ విరామం" : "⏸ Paused")
                  : this.stepWaitingNext
                    ? (isTe ? `✓ దశ ${this.sentenceIndex + 1} పూర్తయింది — తదుపరి దశ నొక్కండి` : `✓ Step ${this.sentenceIndex + 1} done — click Next Step`)
                    : (isTe ? "సిద్ధంగా ఉంది" : "Ready")
            }</span>
          </div>
        </div>

        <div class="syl-reader-scope-row">
          <div class="syl-scope-pills" role="group" aria-label="Reading Scope">
            <button type="button" class="syl-scope-btn ${this.readerScope !== "topic" ? "active" : ""}" onclick="SyllabusEngine.setReaderScope('chapter')">
              📚 ${isTe ? "పూర్తి అధ్యాయం చదువు" : "Full Chapter"}
            </button>
            <button type="button" class="syl-scope-btn ${this.readerScope === "topic" ? "active" : ""}" onclick="SyllabusEngine.setReaderScope('topic')">
              🎯 ${isTe ? "ఎంచుకున్న అంశం మాత్రమే" : "Selected Topic Only"}
            </button>
          </div>
          <div class="syl-scope-pills" role="group" aria-label="Reading Mode">
            <button type="button" class="syl-scope-btn ${!this.stepByStepMode ? "active" : ""}" onclick="SyllabusEngine.setStepByStepMode(false)">
              ▶ ${isTe ? "వరుసగా చదువు" : "Auto Flow"}
            </button>
            <button type="button" class="syl-scope-btn ${this.stepByStepMode ? "active" : ""}" id="btn-syl-step-mode" onclick="SyllabusEngine.setStepByStepMode(true)">
              👣 ${isTe ? "దశలవారీగా (Step-by-Step)" : "Step-by-Step"}
            </button>
          </div>
          <div class="syl-progress-track syl-reader-track">
            <div class="syl-progress-fill" id="syl-reader-bar-fill" style="width:${progressPct}%"></div>
          </div>
        </div>

        <div class="syl-reader-two-grid">
          <div class="syl-reader-preview">
            <div class="syl-sent-lbl">📖 ${isTe ? "ప్రస్తుతం చదువుతున్న వాక్యం" : "Currently Reading From Lesson"}</div>
            <p id="syl-reader-active-text">${escapeHtml(current.text)}</p>
          </div>
          <div class="syl-reader-explain-box" id="syl-reader-explain-box">
            <div class="syl-sent-lbl">💡 ${isTe ? "సరళ వివరణ & ఉదాహరణ" : "Simple Explanation & Concept Example"}</div>
            <p id="syl-reader-explain-text">${escapeHtml(teachNote.explanation)}</p>
            <div class="syl-reader-ex-line"><strong>${isTe ? "ఉదాహరణ:" : "Example:"}</strong> <span id="syl-reader-example-text">${escapeHtml(teachNote.example)}</span></div>
          </div>
        </div>

        <div class="syl-reader-toolbar">
          <button type="button" class="btn btn-primary btn-sm" id="btn-syl-read-aloud" ${isSpeaking ? "disabled" : ""} onclick="SyllabusEngine.autoPlayAllSentences()">
            ▶ ${isTe ? "ప్లే (Play All)" : "Play All"}
          </button>
          <button type="button" class="btn btn-primary btn-sm" id="btn-syl-read-step" ${isSpeaking ? "disabled" : ""} onclick="SyllabusEngine.readCurrentStep()">
            👣 ${isTe ? "ఈ దశ చదువు" : "Read Step"}
          </button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-syl-next-step" ${this.sentenceIndex >= list.length - 1 ? "disabled" : ""} onclick="SyllabusEngine.nextStep()">
            ⏭ ${isTe ? "తదుపరి దశ" : "Next Step"}
          </button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-syl-pause" ${!isSpeaking ? "disabled" : ""} onclick="SyllabusEngine.pauseReader()">
            ⏸ ${isTe ? "విరామం (Pause)" : "Pause"}
          </button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-syl-resume" ${!isPaused ? "disabled" : ""} onclick="SyllabusEngine.resumeReader()">
            ▶ ${isTe ? "కొనసాగించు (Resume)" : "Resume"}
          </button>
          <button type="button" class="btn btn-danger btn-sm" id="btn-syl-stop" ${(!isSpeaking && !isPaused) ? "disabled" : ""} onclick="SyllabusEngine.stopSentenceAutoPlay()">
            ⏹ ${isTe ? "ఆపు (Stop)" : "Stop"}
          </button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-syl-repeat" onclick="SyllabusEngine.repeatCurrentParagraph()">
            🔁 ${isTe ? "మళ్ళీ చదువు (Repeat)" : "Repeat"}
          </button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-syl-restart" onclick="SyllabusEngine.restartReader()">
            ⏮ ${isTe ? "మొదటి నుండి (Restart)" : "Restart"}
          </button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-syl-prev" ${this.sentenceIndex <= 0 ? "disabled" : ""} onclick="SyllabusEngine.goToSentence(${this.sentenceIndex - 1})">
            ◀ ${isTe ? "ముందు" : "Prev"}
          </button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-syl-next" ${this.sentenceIndex >= list.length - 1 ? "disabled" : ""} onclick="SyllabusEngine.goToSentence(${this.sentenceIndex + 1})">
            ${isTe ? "తర్వాత" : "Next"} ▶
          </button>
          <select class="syl-reader-select" id="syl-reader-gender" aria-label="AI Robot Voice" onchange="VoiceAssistant.setVoiceGender(this.value)">
            <option value="boy" ${gender !== "girl" ? "selected" : ""}>🎙️ ${isTe ? "గురువు సహజ స్వరం (Reference)" : "Reference Teacher Voice"}</option>
            <option value="girl" ${gender === "girl" ? "selected" : ""}>👧 ${isTe ? "అమ్మాయి వాయిస్" : "Girl Voice"}</option>
          </select>
          <select class="syl-reader-select" id="syl-reader-speed" aria-label="Speaking Speed" onchange="VoiceAssistant.setRate(this.value)">
            <option value="0.68" ${rateVal === "0.68" ? "selected" : ""}>0.68x (${isTe ? "చాలా నెమ్మదిగా" : "Extra Slow"})</option>
            <option value="0.72" ${rateVal === "0.72" ? "selected" : ""}>0.72x (${isTe ? "నెమ్మదిగా & స్పష్టంగా" : "Slow & Clear"})</option>
            <option value="0.8" ${rateVal === "0.8" ? "selected" : ""}>0.8x (${isTe ? "మృదువుగా" : "Gentle"})</option>
            <option value="0.9" ${rateVal === "0.9" ? "selected" : ""}>0.9x</option>
            <option value="1.0" ${rateVal === "1" || rateVal === "1.0" ? "selected" : ""}>1.0x</option>
            <option value="1.2" ${rateVal === "1.2" ? "selected" : ""}>1.2x</option>
          </select>
        </div>

        <div class="syl-reader-all-wrap" id="syl-reader-all-paragraphs-wrap">
          <div class="syl-reader-all-head">
            <span>📜 ${isTe ? `పాఠంలోని అన్ని పేరాలు & సంఖ్యలు (${list.length})` : `All Lesson Paragraphs & Numbered Content (${list.length})`}</span>
            <span class="syl-reader-all-hint">${isTe ? "ఏ పేరానైనా క్లిక్ చేసి వినండి" : "Click any paragraph to read aloud"}</span>
          </div>
          <div class="syl-reader-all-paragraphs" id="syl-reader-all-paragraphs">
            ${allParagraphsHTML}
          </div>
        </div>
      `;
    },

    /* ---------------- Chapter Details Learning Page ---------------- */
    renderChapterView() {
      const root = document.getElementById("syllabus-dynamic-root");
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, this.selectedChapterId);
      if (!root || !sub || !ch) return;

      const lang = this.getUILang();
      const isTe = lang === "te";
      const done = this.isChapterCompleted(ch.id);
      const bookmarked = this.isChapterBookmarked(ch.id);
      const readPct = this.getChapterReadingProgressPct(ch);
      const chIdx = sub.chapters.findIndex((c) => c.id === ch.id);
      const hasPrev = chIdx > 0;
      const hasNext = chIdx < sub.chapters.length - 1;
      const prevCh = hasPrev ? sub.chapters[chIdx - 1] : null;
      const nextCh = hasNext ? sub.chapters[chIdx + 1] : null;

      const subName = this.getSubName(sub, lang);
      const chTitle = this.getChTitle(ch, lang);
      const bookTitle = this.getSubBook(sub, lang);
      const semText = isTe
        ? (ch.semester.includes("1") ? "సెమిస్టర్ 1" : ch.semester.includes("2") ? "సెమిస్టర్ 2" : "వార్షిక")
        : ch.semester;

      const unverifiedAlert = !ch.verified
        ? `<div class="syl-unverified-alert">
             ${isTe
               ? "<strong>⚠ విషయ ధృవీకరణ పెండింగ్‌లో ఉంది:</strong> ఈ పాఠానికి అధికారిక పాఠ్యపుస్తక వివరాలు ఇంకా ధృవీకరించబడలేదు."
               : "<strong>⚠ Content Verification Pending:</strong> Exact official AP SCERT textbook chapter details for this unit have not yet been verified against the official textbook PDF."}
           </div>`
        : "";

      const leftChapterListHTML = (sub.chapters || [])
        .map((cItem) => {
          const isCur = cItem.id === ch.id;
          const isDone = this.isChapterCompleted(cItem.id);
          const isBm = this.isChapterBookmarked(cItem.id);
          return `<button type="button" class="syl-nav-ch-btn ${isCur ? "active" : ""} ${isDone ? "done" : ""}" onclick="SyllabusEngine.openChapter('${cItem.id}')">
            <span class="syl-nav-ch-num">${cItem.number}.</span>
            <span class="syl-nav-ch-title">${escapeHtml(this.getChTitle(cItem, lang))}</span>
            <span class="syl-nav-ch-marks">${isBm ? "★" : ""}${isDone ? "✓" : ""}</span>
          </button>`;
        })
        .join("");

      const topicsTabsHTML = (ch.topics || [])
        .map((tp, idx) => {
          const isAct = idx === this.activeTopicIndex;
          return `<button type="button" class="syl-topic-tab ${isAct ? "active" : ""}" onclick="SyllabusEngine.selectTopic(${idx})">
            <span class="syl-topic-num">${idx + 1}</span>
            <span>${escapeHtml(this.getTopicTitle(tp, lang))}</span>
          </button>`;
        })
        .join("");

      const allTopicsHTML = (ch.topics || [])
        .map((tp, idx) => {
          const tpTitle = this.getTopicTitle(tp, lang);
          const subChips = isTe
            ? [`<span class="syl-subtopic-chip">${escapeHtml(tpTitle)}</span>`]
            : (tp.subTopics || []).map((st) => `<span class="syl-subtopic-chip">${escapeHtml(strictLangText(st, "en"))}</span>`);

          const conceptsHTML = (tp.concepts || [])
            .map(
              (co) => `
              <div class="syl-concept-box">
                <div class="syl-concept-head">
                  <h5>💡 ${escapeHtml(this.getConceptName(co, lang))}</h5>
                </div>
                <p class="syl-concept-exp">${escapeHtml(this.getConceptExp(co, ch, lang))}</p>
                ${co.diagramNote && lang === "en" ? `<div class="syl-note-callout">🔬 ${escapeHtml(co.diagramNote)}</div>` : ""}
                ${co.grammarNote && lang === "en" ? `<div class="syl-note-callout">✍️ ${escapeHtml(co.grammarNote)}</div>` : ""}
                <div class="syl-examples-grid">
                  <div class="syl-example-card syl-ex-simple">
                    <div class="syl-ex-label">✏️ ${isTe ? "సరళమైన ఉదాహరణ" : "Simple Example"}</div>
                    <p>${escapeHtml(this.getSimpleExample(co, ch, lang))}</p>
                  </div>
                  <div class="syl-example-card syl-ex-real">
                    <div class="syl-ex-label">🌍 ${isTe ? "నిజ జీవిత ఉదాహరణ" : "Real-Life Application"}</div>
                    <p>${escapeHtml(this.getRealExample(co, ch, lang))}</p>
                  </div>
                </div>
              </div>
            `
            )
            .join("");

          return `
            <div class="syl-topic-section ${idx === this.activeTopicIndex ? "highlighted" : ""}" id="syl-topic-block-${idx}">
              <div class="syl-topic-head">
                <div>
                  <span class="syl-topic-eyebrow">${isTe ? `అంశం ${idx + 1}` : `Topic ${idx + 1}`}</span>
                  <h4>${escapeHtml(tpTitle)}</h4>
                </div>
                <div class="syl-topic-actions">
                  <button type="button" class="btn btn-primary btn-sm" onclick="SyllabusEngine.readSelectedTopic(${idx})">
                    🔊 ${isTe ? "ఈ అంశాన్ని చదువు" : "Read Topic"}
                  </button>
                  <button type="button" class="btn btn-secondary btn-sm" onclick="SyllabusEngine.askAboutTopic(${idx})">
                    🤖 ${isTe ? "AI గురువును అడగండి" : "Explain Topic"}
                  </button>
                </div>
              </div>
              <div class="syl-subtopics-row">
                <span class="syl-subtopics-lbl">${isTe ? "ఉప-అంశాలు:" : "Sub-Topics:"}</span>
                ${subChips.join("")}
              </div>
              <div class="syl-concepts-stack">${conceptsHTML}</div>
            </div>
          `;
        })
        .join("");

      const objectivesHTML = this.getLocalizedObjectives(ch, sub, lang)
        .map((obj) => `<li>${escapeHtml(obj)}</li>`)
        .join("");
      const definitions = this.getLocalizedDefinitions(ch, lang);
      const definitionsHTML = definitions
        .map((df) => `
          <article class="syl-def-card">
            <h4>📌 ${escapeHtml(df.term)}</h4>
            <p>${escapeHtml(df.definition)}</p>
          </article>
        `)
        .join("");
      const formulas = this.getLocalizedFormulas(ch, lang);
      const formulasHTML = formulas
        .map((fm) => `
          <article class="syl-formula-card">
            <h4>🧮 ${escapeHtml(fm.name)}</h4>
            <div class="syl-formula-expr">${escapeHtml(fm.expression)}</div>
            <p class="syl-formula-meaning">${escapeHtml(fm.meaning)}</p>
          </article>
        `)
        .join("");
      const workedExamples = this.getLocalizedWorkedExamples(ch, lang);
      const workedHTML = workedExamples
        .map((wk) => `
          <article class="syl-worked-card">
            <h4>✏️ ${escapeHtml(wk.title)}</h4>
            <p class="syl-worked-problem"><strong>${isTe ? "సమస్య / కృత్యం:" : "Problem:"}</strong> ${escapeHtml(wk.problem)}</p>
            <ol class="syl-worked-steps">${(wk.steps || []).map((st) => `<li>${escapeHtml(st)}</li>`).join("")}</ol>
            <div class="syl-worked-answer"><strong>${isTe ? "చివరి సమాధానం:" : "Final Answer:"}</strong> ${escapeHtml(wk.finalAnswer)}</div>
          </article>
        `)
        .join("");
      const pointsHTML = this.getLocalizedPoints(ch, lang)
        .map((pt) => `<li>${escapeHtml(pt)}</li>`)
        .join("");
      const practiceHTML = this.getLocalizedPractice(ch, lang)
        .map((pq, i) => `<li><strong>${isTe ? `ప్రశ్న ${i + 1}.` : `Q${i + 1}.`}</strong> ${escapeHtml(pq)}</li>`)
        .join("");
      const revisionNotesHTML = this.getLocalizedRevisionNotes(ch, lang)
        .map((rn) => `<li>${escapeHtml(rn)}</li>`)
        .join("");

      const shortAnswersHTML = this.getLocalizedShortAnswers(ch, sub, lang)
        .map((sa, idx) => {
          const shown = Boolean(this.revealedShortAnswers[`${ch.id}-${idx}`]);
          return `
            <div class="syl-sa-card">
              <div class="syl-sa-q"><strong>${isTe ? `ప్రశ్న ${idx + 1}.` : `Q${idx + 1}.`}</strong> ${escapeHtml(sa.question)}</div>
              <button type="button" class="btn btn-outline btn-sm" id="syl-sa-btn-${idx}" onclick="SyllabusEngine.toggleShortAnswer('${ch.id}', ${idx})">
                ${shown ? (isTe ? "సమాధానం దాచు" : "Hide Answer & Explanation") : (isTe ? "సమాధానం & వివరణ చూడండి" : "Show Answer & Explanation")}
              </button>
              <div class="syl-sa-a" id="syl-sa-ans-${idx}" ${shown ? "" : "hidden"}>
                <div><strong>${isTe ? "సమాధానం:" : "Answer:"}</strong> ${escapeHtml(sa.answer)}</div>
                ${sa.explanation ? `<div class="syl-sa-exp"><strong>${isTe ? "వివరణ:" : "Explanation:"}</strong> ${escapeHtml(sa.explanation)}</div>` : ""}
              </div>
            </div>
          `;
        })
        .join("");

      root.innerHTML = `
        <div class="syl-chapter-topbar">
          <div class="syl-breadcrumb">
            <button type="button" class="syl-crumb-btn" onclick="SyllabusEngine.backToChapters()">
              ← ${escapeHtml(isTe ? `${subName} అధ్యాయాలు` : `Back to ${subName} Chapters`)}
            </button>
            <span class="syl-crumb-sep">/</span>
            <span>${isTe ? `${this.selectedGrade}వ తరగతి` : `Class ${this.selectedGrade}`}</span>
            <span class="syl-crumb-sep">/</span>
            <span>${escapeHtml(semText)}</span>
          </div>
          <div class="syl-topbar-actions">
            <button type="button" class="syl-bookmark-btn ${bookmarked ? "active" : ""}" id="btn-syl-bookmark" onclick="SyllabusEngine.toggleChapterBookmark('${ch.id}')">
              ${bookmarked ? (isTe ? "★ బుక్‌మార్క్ చేయబడింది" : "★ Bookmarked") : (isTe ? "☆ బుక్‌మార్క్" : "☆ Bookmark")}
            </button>
            <button type="button" class="syl-done-toggle ${done ? "is-done" : ""}" onclick="SyllabusEngine.toggleChapterComplete('${ch.id}')">
              ${done ? (isTe ? "✓ అధ్యాయం పూర్తయింది" : "✓ Completed") : (isTe ? "○ పూర్తిగా గుర్తించండి" : "○ Mark Complete")}
            </button>
            <button type="button" class="btn btn-outline btn-sm" ${hasPrev ? "" : "disabled"} onclick="SyllabusEngine.navigateAdjacentChapter(-1)">‹ ${isTe ? "ముందు" : "Prev"}</button>
            <button type="button" class="btn btn-outline btn-sm" ${hasNext ? "" : "disabled"} onclick="SyllabusEngine.navigateAdjacentChapter(1)">${isTe ? "తర్వాత" : "Next"} ›</button>
          </div>
        </div>

        <div class="syl-chapter-hero">
          <div class="syl-board-pills">
            <span class="syl-pill-accent">📚 ${isTe ? `AP SCERT పాఠ్యపుస్తకం • ${this.selectedGrade}వ తరగతి` : `Official AP SCERT Curriculum • Class ${this.selectedGrade}`}</span>
            <span class="syl-pill-neutral">${sub.icon} ${escapeHtml(subName)}</span>
            <span class="syl-pill-neutral">📖 ${isTe ? `అధ్యాయం ${ch.number}` : `Chapter ${ch.number}`}</span>
            ${ch.verified
              ? ""
              : `<span class="syl-badge syl-badge-unverified">${isTe ? "⚠ విషయ ధృవీకరణ పెండింగ్" : "⚠ Content Verification Pending"}</span>`}
          </div>
          <h1>${escapeHtml(chTitle)}</h1>
          <div class="syl-ch-hero-alt">${escapeHtml(bookTitle)}</div>

          <div class="syl-reading-progress-wrap" aria-label="Reading progress">
            <div class="syl-reading-progress-head">
              <span id="syl-reading-progress-lbl">${isTe ? `పఠన పురోగతి: ${readPct}%` : `Reading Progress: ${readPct}%`}</span>
              <span>${isTe ? `${(ch.topics || []).length} అంశాలు` : `${(ch.topics || []).length} Topics`}</span>
            </div>
            <div class="syl-progress-track">
              <div class="syl-progress-fill" id="syl-reading-progress-fill" style="width:${readPct}%"></div>
            </div>
          </div>
        </div>

        ${unverifiedAlert}

        <div class="syl-chapter-layout syl-three-col-layout">
          <nav class="syl-chapter-nav-sidebar" aria-label="Chapter Navigation Panel">
            <div class="syl-nav-panel-card">
              <div class="syl-nav-panel-title">📑 ${isTe ? "పాఠం విభాగాలు" : "Jump to Section"}</div>
              <div class="syl-sec-jump-list">
                <button type="button" onclick="SyllabusEngine.jumpToSection('syl-sec-intro', '${ch.id}')">📘 ${isTe ? "పరిచయం & లక్ష్యాలు" : "Introduction"}</button>
                <button type="button" onclick="SyllabusEngine.jumpToSection('syl-sec-topics', '${ch.id}')">🧩 ${isTe ? "అంశాలు & వివరణలు" : "Topics & Concepts"}</button>
                ${definitions.length ? `<button type="button" onclick="SyllabusEngine.jumpToSection('syl-sec-definitions', '${ch.id}')">📌 ${isTe ? "ముఖ్య నిర్వచనాలు" : "Definitions"}</button>` : ""}
                ${formulas.length ? `<button type="button" onclick="SyllabusEngine.jumpToSection('syl-sec-formulas', '${ch.id}')">🧮 ${isTe ? "సూత్రాలు" : "Formulas"}</button>` : ""}
                ${workedExamples.length ? `<button type="button" onclick="SyllabusEngine.jumpToSection('syl-sec-worked', '${ch.id}')">✏️ ${isTe ? "దశలవారీ ఉదాహరణలు" : "Worked Examples"}</button>` : ""}
                <button type="button" onclick="SyllabusEngine.jumpToSection('syl-sec-exercises', '${ch.id}')">📝 ${isTe ? "అభ్యాసాలు & ప్రశ్నలు" : "Exercises & Answers"}</button>
                <button type="button" onclick="SyllabusEngine.jumpToSection('syl-sec-revision', '${ch.id}')">⚡ ${isTe ? "త్వరిత పునశ్చరణ" : "Revision Notes"}</button>
              </div>
              <div class="syl-nav-panel-divider"></div>
              <div class="syl-nav-panel-title">📚 ${isTe ? `${subName} అధ్యాయాలు` : `${escapeHtml(subName)} Chapters`}</div>
              <div class="syl-nav-ch-list">${leftChapterListHTML}</div>
            </div>
          </nav>

          <div class="syl-chapter-main">
            <section class="syl-card" id="syl-sec-intro">
              <div class="syl-source-tag">📚 ${isTe ? "పాఠ్యపుస్తక విభాగం • పరిచయం" : "Textbook Curriculum Content • Overview"}</div>
              <h3>📘 ${isTe ? "పాఠం పరిచయం & అభ్యసన లక్ష్యాలు" : "Chapter Introduction & Learning Objectives"}</h3>
              <p class="syl-intro-text">${escapeHtml(this.getChapterIntro(ch, sub, lang))}</p>
              <div class="syl-objectives-box">
                <h4>🎯 ${isTe ? "అభ్యసన లక్ష్యాలు" : "Learning Objectives"}</h4>
                <ul>${objectivesHTML}</ul>
              </div>
            </section>

            <section class="syl-card syl-sentence-card" id="syl-sentence-reader-card"></section>

            <section class="syl-card" id="syl-sec-topics">
              <div class="syl-card-title-row">
                <h3>🧩 ${isTe ? "పాఠ్యాంశాలు, ఉప-అంశాలు & సమగ్ర వివరణలు" : "Complete Chapter Content — Topics & Detailed Explanations"}</h3>
                <span class="syl-count-pill">${(ch.topics || []).length} ${isTe ? "ప్రధాన అంశాలు" : "Topics"}</span>
              </div>
              <div class="syl-topics-nav">${topicsTabsHTML}</div>
              <div class="syl-topics-container">${allTopicsHTML}</div>
            </section>

            ${definitions.length ? `
              <section class="syl-card syl-definitions-section" id="syl-sec-definitions">
                <h3>📌 ${isTe ? "ముఖ్యమైన నిర్వచనాలు" : "Important Definitions"}</h3>
                <div class="syl-def-grid">${definitionsHTML}</div>
              </section>
            ` : ""}

            ${formulas.length ? `
              <section class="syl-card syl-formulas-section" id="syl-sec-formulas">
                <h3>🧮 ${isTe ? "ముఖ్యమైన సూత్రాలు & నియమాలు" : "Formulas & Key Rules"}</h3>
                <div class="syl-formula-grid">${formulasHTML}</div>
              </section>
            ` : ""}

            ${workedExamples.length ? `
              <section class="syl-card syl-worked-section" id="syl-sec-worked">
                <h3>✏️ ${isTe ? "దశలవారీ ఉదాహరణలు" : "Step-by-Step Worked Examples"}</h3>
                <div class="syl-worked-list">${workedHTML}</div>
              </section>
            ` : ""}

            <section class="syl-card syl-two-col" id="syl-sec-points">
              <div class="syl-points-panel">
                <h3>⭐ ${isTe ? "ముఖ్యమైన పాయింట్లు" : "Important Points"}</h3>
                <ul>${pointsHTML}</ul>
              </div>
              <div class="syl-practice-panel">
                <h3>✍️ ${isTe ? "అభ్యాస ప్రశ్నలు" : "Practice Questions"}</h3>
                <ol>${practiceHTML}</ol>
              </div>
            </section>

            <section class="syl-card" id="syl-mcq-section"></section>

            <section class="syl-card" id="syl-sec-exercises">
              <h3>📝 ${isTe ? "పాఠ్యపుస్తక అభ్యాస ప్రశ్నలు, సమాధానాలు & వివరణలు" : "Textbook Exercise Questions, Answers & Explanations"}</h3>
              <div class="syl-sa-list">${shortAnswersHTML}</div>
            </section>

            <section class="syl-card syl-summary-card syl-revision-card" id="syl-sec-revision">
              <h3>📌 ${isTe ? "పాఠం సారాంశం" : "Chapter Summary"}</h3>
              <p>${escapeHtml(this.getChapterSummary(ch, sub, lang))}</p>
              <div class="syl-revision-box">
                <h4>⚡ ${isTe ? "త్వరిత పునశ్చరణ నోట్స్" : "Quick Revision Notes"}</h4>
                <ul>${revisionNotesHTML}</ul>
              </div>
            </section>

            <div class="syl-chapter-footer-nav">
              <button type="button" class="btn btn-outline" ${hasPrev ? "" : "disabled"} onclick="SyllabusEngine.navigateAdjacentChapter(-1)">
                ← ${prevCh ? escapeHtml(this.getChTitle(prevCh, lang)) : (isTe ? "ముందు అధ్యాయం" : "Previous Chapter")}
              </button>
              <button type="button" class="btn btn-outline" ${hasNext ? "" : "disabled"} onclick="SyllabusEngine.navigateAdjacentChapter(1)">
                ${nextCh ? escapeHtml(this.getChTitle(nextCh, lang)) : (isTe ? "తర్వాత అధ్యాయం" : "Next Chapter")} →
              </button>
            </div>
          </div>

          <aside class="syl-chapter-sidebar">
            <div class="syl-ai-card" id="syl-ai-assistant-card"></div>
          </aside>
        </div>
      `;

      this.renderSentenceReader(ch, sub);
      this.renderMcqBlock(ch.id);
      this.renderAiAssistant(ch, sub);
    },

    renderMcqBlock(chapterId) {
      const box = document.getElementById("syl-mcq-section");
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, chapterId);
      if (!box || !ch || !sub) return;
      const lang = this.getUILang();
      const isTe = lang === "te";
      const mcqs = this.getLocalizedMcqs(ch, sub, lang);

      if (!mcqs.length) {
        box.innerHTML = `
          <h3>✅ ${isTe ? "బహుళైచ్ఛిక ప్రశ్నలు" : "Multiple Choice Questions (MCQs)"}</h3>
          <p class="syl-muted-note">${isTe ? "విషయ ధృవీకరణ పెండింగ్‌లో ఉంది — ఈ పాఠం ధృవీకరించిన తర్వాత ప్రశ్నలు అందుబాటులో ఉంటాయి." : "Content Verification Pending — MCQs will appear once this unit's official AP SCERT textbook content is verified."}</p>
        `;
        return;
      }

      let correctCount = 0;

      const itemsHTML = mcqs
        .map((mcq, qIdx) => {
          const picked = this.mcqSelections[`${ch.id}-${qIdx}`];
          const hasPicked = typeof picked === "number";
          if (hasPicked && picked === mcq.correctIndex) correctCount++;

          const optsHTML = mcq.options
            .map((opt, oIdx) => {
              let cls = "syl-mcq-opt";
              if (hasPicked) {
                if (oIdx === mcq.correctIndex) cls += " correct";
                else if (oIdx === picked) cls += " wrong";
              }
              const letter = isTe ? String(oIdx + 1) : String.fromCharCode(65 + oIdx);
              return `<button type="button" class="${cls}" onclick="SyllabusEngine.selectMcqOption('${ch.id}', ${qIdx}, ${oIdx})">
                <span class="syl-opt-letter">${letter}</span>
                <span>${escapeHtml(opt)}</span>
              </button>`;
            })
            .join("");

          const feedback = hasPicked
            ? `<div class="syl-mcq-fb ${picked === mcq.correctIndex ? "ok" : "bad"}">
                 ${picked === mcq.correctIndex
                   ? (isTe ? "✓ సరియైన సమాధానం!" : "✓ Correct!")
                   : (isTe ? "✗ మరోసారి ప్రయత్నించండి." : "✗ Not quite.")} ${escapeHtml(mcq.explanation)}
               </div>`
            : "";

          return `
            <div class="syl-mcq-item">
              <div class="syl-mcq-q"><strong>${isTe ? `ప్రశ్న ${qIdx + 1}.` : `Q${qIdx + 1}.`}</strong> ${escapeHtml(mcq.question)}</div>
              <div class="syl-mcq-opts">${optsHTML}</div>
              ${feedback}
            </div>
          `;
        })
        .join("");

      box.innerHTML = `
        <div class="syl-card-title-row">
          <h3>✅ ${isTe ? "బహుళైచ్ఛిక ప్రశ్నలు" : "Multiple Choice Questions (MCQs)"}</h3>
          <span class="syl-count-pill">${isTe ? `స్కోరు: ${correctCount} / ${mcqs.length}` : `Score: ${correctCount} / ${mcqs.length}`}</span>
        </div>
        <div class="syl-mcq-list">${itemsHTML}</div>
      `;
    },

    renderAiAssistant(ch, sub) {
      const card = document.getElementById("syl-ai-assistant-card");
      if (!card || !ch || !sub) return;
      this.ensureChapterChatWelcome(ch);

      const lang = this.getUILang();
      const isTe = lang === "te";
      const topic = (ch.topics && ch.topics[this.activeTopicIndex]) || (ch.topics && ch.topics[0]);
      const msgs = this.aiChatsByChapter[ch.id] || [];
      const subName = this.getSubName(sub, lang);
      const tpTitle = topic ? this.getTopicTitle(topic, lang) : this.getChTitle(ch, lang);

      const msgsHTML = msgs
        .map((m, idx) => {
          const isUser = m.role === "user";
          return `
            <div class="syl-ai-msg ${isUser ? "user" : "ai"}" data-msg-idx="${idx}">
              <div class="syl-ai-msg-text">${escapeHtml(m.text).replace(/\n/g, "<br>")}</div>
              ${!isUser
                ? `<button type="button" class="syl-ai-listen-btn" onclick="SyllabusEngine.speakAiReply(${idx})" title="${isTe ? "వినండి" : "Listen"}">🔊 ${isTe ? "వినండి" : "Listen"}</button>`
                : ""}
            </div>
          `;
        })
        .join("");

      const firstConcept = topic && topic.concepts && topic.concepts[0];
      const firstConceptName = firstConcept ? this.getConceptName(firstConcept, lang) : tpTitle;
      const defs = this.getLocalizedDefinitions(ch, lang);
      const formulas = this.getLocalizedFormulas(ch, lang);

      const quickPrompts = isTe
        ? [
            { label: `"${tpTitle}" ను సులభంగా వివరించండి`, q: `"${tpTitle}" ను సులభమైన భాషలో వివరించండి` },
            { label: `"${firstConceptName}" ఉదాహరణలు`, q: `"${firstConceptName}" కి సరళమైన మరియు నిజ జీవిత ఉదాహరణలు ఇవ్వండి` },
            ...(defs.length ? [{ label: "ముఖ్య నిర్వచనాలు", q: "ఈ పాఠంలోని ముఖ్యమైన నిర్వచనాలు చెప్పండి" }] : []),
            ...(formulas.length ? [{ label: "ముఖ్య సూత్రాలు", q: "ఈ పాఠంలోని ముఖ్యమైన సూత్రాలు చూపండి" }] : []),
            { label: "ముఖ్య పాయింట్లు", q: "ఈ పాఠంలోని ముఖ్యమైన పాయింట్లు చెప్పండి" },
            { label: "సారాంశం & క్విజ్", q: "ఈ అంశంపై ఒక ప్రశ్న అడగండి" }
          ]
        : [
            { label: `Explain "${tpTitle}" simply`, q: `Explain "${tpTitle}" in simple words` },
            { label: `Examples of ${firstConceptName}`, q: `Give simple and real-life examples for "${firstConceptName}"` },
            ...(defs.length ? [{ label: "Important Definitions", q: "What are the important definitions in this chapter?" }] : []),
            ...(formulas.length ? [{ label: "Key Formulas & Rules", q: "Show the key formulas for this chapter" }] : []),
            { label: "Important Exam Points", q: "What are the important points in this chapter?" },
            { label: "Topic Practice Question", q: "Ask me a quick practice question" }
          ];

      card.innerHTML = `
        <div class="syl-ai-header">
          <div class="syl-ai-title-wrap">
            <span class="syl-ai-bot-badge">🤖</span>
            <div>
              <h4>${isTe ? "పాఠం సహాయకుడు" : "Chapter AI Assistant"}</h4>
              <div class="syl-ai-ctx">
                ${isTe ? `${this.selectedGrade}వ తరగతి • ${escapeHtml(subName)} • అధ్యాయం ${ch.number}` : `Class ${this.selectedGrade} • ${escapeHtml(subName)} • Ch ${ch.number}`}
              </div>
            </div>
          </div>
          <div class="syl-ai-lang-switch" role="group" aria-label="Language">
            <button type="button" class="syl-lang-pill ${!isTe ? "active" : ""}" onclick="SyllabusEngine.setAiLanguage('en')">English</button>
            <button type="button" class="syl-lang-pill ${isTe ? "active" : ""}" onclick="SyllabusEngine.setAiLanguage('te')">తెలుగు</button>
          </div>
        </div>

        <div class="syl-ai-topic-ctx">
          🤖 <span>${isTe ? "అదనపు AI గురువు వివరణ" : "Additional AI Tutor Explanation"}</span> •
          <strong>${escapeHtml(tpTitle)}</strong>
        </div>

        <div class="syl-ai-quick-chips">
          ${quickPrompts
            .map(
              (p) =>
                `<button type="button" class="syl-ai-chip" onclick="SyllabusEngine.askChapterAI('${escapeQuotes(p.q)}')">${escapeHtml(p.label)}</button>`
            )
            .join("")}
        </div>

        <div class="syl-ai-feed" id="syl-ai-feed">${msgsHTML}</div>

        <form class="syl-ai-form" onsubmit="event.preventDefault(); SyllabusEngine.askChapterAI();">
          <input type="text" id="syl-ai-input" class="syl-ai-input" placeholder="${isTe ? "ఈ అంశంపై సందేహం అడగండి..." : "Ask a question about this topic..."}" autocomplete="off">
          <button type="submit" class="btn btn-primary btn-sm">${isTe ? "పంపు" : "Ask"}</button>
        </form>
      `;

      const feed = document.getElementById("syl-ai-feed");
      if (feed) feed.scrollTop = feed.scrollHeight;
    }
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeQuotes(str) {
    return String(str || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
  }

  global.SyllabusEngine = SyllabusEngine;
})(window);
