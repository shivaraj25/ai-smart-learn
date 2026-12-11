/* ==========================================================================
   AI SMART LEARN - AP SCERT CLASS-WISE SYLLABUS & CHAPTER LEARNING ENGINE
   Pure client-side HTML/CSS/JavaScript module.
   Delivers syllabus content, explanations, examples, quizzes, and AI replies
   in the active language ('en' or 'te'), while keeping Classes 6-10 Hindi
   strictly in Hindi ('hi') regardless of website language.
   ========================================================================== */

(function (global) {
  "use strict";

  const PROGRESS_KEY = "asl_chapter_progress";
  const BOOKMARK_KEY = "asl_chapter_bookmarks";
  const TOPIC_BOOKMARK_KEY = "asl_topic_bookmarks";
  const HISTORY_KEY = "asl_syllabus_history";
  const TEST_SCORES_KEY = "asl_chapter_test_scores";

  /**
   * Ensures a string conforms strictly to the active language ('en', 'te', or 'hi').
   * - 'en': removes Telugu script and extracts English text from bilingual strings.
   * - 'te': removes English parenthetical glosses and stray Latin words.
   * - 'hi': preserves Devanagari Hindi strictly and strips non-Hindi prose glosses.
   */
  function strictLangText(text, lang) {
    let str = String(text || "").trim();
    if (!str) return "";

    if (lang === "hi") {
      str = str.replace(/[\u0C00-\u0C7F]+/g, " ");
      if (/[\u0900-\u097F]/.test(str)) {
        str = str
          .replace(/\([^)]*[A-Za-z][^)]*\)/g, (m) => (/AP\s*SCERT/i.test(m) ? m : ""))
          .replace(/[A-Za-z][A-Za-z0-9 .,/'"&+:-]*/g, (match) => {
            const trimmed = match.trim();
            if (/^(?:AP|SCERT|NCERT)$/i.test(trimmed)) return match;
            return " ";
          })
          .replace(/\(\s*[-–—:,]*\s*\)/g, "")
          .replace(/[ \t]{2,}/g, " ")
          .replace(/\n{3,}/g, "\n\n")
          .trim();
      }
      return str;
    }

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
            .replace(/[ \t]{2,}/g, " ")
            .replace(/\n{3,}/g, "\n\n")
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
        .replace(/\(\s*[-–—:, \t]*\)/g, "")
        .replace(/^[-–—:,\s]+|[-–—:,\s]+$/g, "")
        .replace(/[ \t]{2,}/g, " ")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
    }

    // Telugu mode ('te'): strip English parentheticals and stray Latin words if Telugu is present
    if (/[\u0C00-\u0C7F]/.test(str)) {
      str = str
        .replace(/\([A-Za-z0-9 .,'"\/&+-]+\)/g, "")
        .replace(/[A-Za-z][A-Za-z0-9 .,/'"&+:-]*/g, (match) => {
          const trimmed = match.trim();
          if (/^(?:[xyzabcmn]|cm|km|kg|mL|pH|ATP|DNA|CO|H|O)$/i.test(trimmed)) return match;
          return " ";
        })
        .replace(/\(\s*[-–—:,]*\s*\)/g, "")
        .replace(/^[-–—:,\s]+|[-–—:,\s]+$/g, "")
        .replace(/[ \t]{2,}/g, " ")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
    }
    return str;
  }

  function hasLatinProse(text) {
    return /[A-Za-z]{3,}/.test(String(text || ""));
  }

  function toHindiSemesterLabel(sem) {
    const s = String(sem || "").trim();
    if (/प्रथम|द्वितीय|वार्षिक/.test(s) && /[\u0900-\u097F]/.test(s)) return s;
    if (/1|first/i.test(s)) return "प्रथम सेमेस्टर";
    if (/2|second/i.test(s)) return "द्वितीय सेमेस्टर";
    return "वार्षिक";
  }

  function pickByLang(lang, enVal, teVal, hiVal) {
    if (lang === "hi") return hiVal;
    if (lang === "te") return teVal;
    return enVal;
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
    browserHubMode: "all",
    chapterTestActive: {},
    chapterTestSelections: {},
    chapterTestResults: {},
    practiceSolutionShown: {},
    hindiHelperOpen: {},
    vocabPracticeMode: {},
    vocabRevealed: {},
    speakSimpleExplanation: false,
    c9RobotVoiceLang: null,
    c9HeroPlaying: false,
    c9ActiveBubbleText: "",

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

    isFixedHindiSubject(sub, grade = null) {
      if (!sub) return false;
      const id = String(sub.id || "").toLowerCase();
      if (sub.forceHindi === true || /^c(?:6|7|8|9|10)-hindi$/.test(id)) return true;
      const g = grade !== null && grade !== undefined ? this.clampGrade(grade) : this.clampGrade(this.selectedGrade);
      if (g < 6 || g > 10) return false;
      const nm = String(sub.name || "").trim().toLowerCase();
      return nm === "hindi" || nm.includes("हिन्द") || nm.includes("हिंदी");
    },

    isFixedHindiChapter(ch, sub = null) {
      if (!ch) return Boolean(sub && this.isFixedHindiSubject(sub));
      if (ch.forceHindi === true) return true;
      const id = String(ch.id || "").toLowerCase();
      const sId = String(ch.subjectId || "").toLowerCase();
      if (/^c(?:6|7|8|9|10)-hin(?:-|$)/.test(id) || /^c(?:6|7|8|9|10)-hin$/.test(sId)) return true;
      if (sub && this.isFixedHindiSubject(sub)) return true;
      const clsMatch = String(ch.classId || "").match(/class-(\d+)/i);
      const clsGrade = clsMatch ? Number(clsMatch[1]) : this.selectedGrade;
      const activeSub = sub || this.getSubject(clsGrade, this.selectedSubjectId);
      return clsGrade >= 6 && clsGrade <= 10 && this.isFixedHindiSubject(activeSub, clsGrade);
    },

    isFixedTeluguSubject(sub) {
      if (!sub) return false;
      const id = String(sub.id || "").toLowerCase();
      if (sub.forceTelugu === true || /^c(?:[1-9]|10)-telugu$/.test(id)) return true;
      const nm = String(sub.name || "").trim().toLowerCase();
      return nm === "telugu" || nm.includes("తెలుగు");
    },

    isFixedTeluguChapter(ch, sub = null) {
      if (!ch) return Boolean(sub && this.isFixedTeluguSubject(sub));
      if (ch.forceTelugu === true) return true;
      const id = String(ch.id || "").toLowerCase();
      const sId = String(ch.subjectId || "").toLowerCase();
      if (/^c(?:[1-9]|10)-tel(?:-|$)/.test(id) || /^c(?:[1-9]|10)-tel$/.test(sId)) return true;
      if (sub && this.isFixedTeluguSubject(sub)) return true;
      const clsMatch = String(ch.classId || "").match(/class-(\d+)/i);
      const clsGrade = clsMatch ? Number(clsMatch[1]) : this.selectedGrade;
      const activeSub = sub || this.getSubject(clsGrade, this.selectedSubjectId);
      return this.isFixedTeluguSubject(activeSub);
    },

    resolveSubjectLang(sub, grade = null, fallbackLang = null) {
      if (this.isFixedHindiSubject(sub, grade)) return "hi";
      if (this.isFixedTeluguSubject(sub)) return "te";
      return fallbackLang || this.getUILang();
    },

    resolveChapterLang(ch, sub = null, fallbackLang = null) {
      if (this.isFixedHindiChapter(ch, sub)) return "hi";
      if (this.isFixedTeluguChapter(ch, sub)) return "te";
      return fallbackLang || this.getUILang();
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
        const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, chapterId);
        const effLang = this.resolveChapterLang(ch);
        App.showToast(
          next
            ? pickByLang(effLang, "Chapter bookmarked for quick revision!", "అధ్యాయం బుక్‌మార్క్ చేయబడింది!", "त्वरित दोहराव के लिए अध्याय बुकमार्क किया गया!")
            : pickByLang(effLang, "Bookmark removed.", "బుక్‌మార్క్ తొలగించబడింది.", "बुकमार्क हटाया गया।"),
          next ? "⭐" : "🔖"
        );
      }
      this.render();
    },

    getTopicBookmarkMap() {
      try {
        return JSON.parse(localStorage.getItem(TOPIC_BOOKMARK_KEY) || "{}");
      } catch (e) {
        return {};
      }
    },

    saveTopicBookmarkMap(map) {
      try {
        localStorage.setItem(TOPIC_BOOKMARK_KEY, JSON.stringify(map));
      } catch (e) {
        // Ignore quota errors
      }
    },

    isTopicBookmarked(chapterId, topicIdx) {
      const map = this.getTopicBookmarkMap();
      return Boolean(map[`${chapterId}::${topicIdx}`]);
    },

    toggleTopicBookmark(chapterId, topicIdx, event) {
      if (event) event.stopPropagation();
      const map = this.getTopicBookmarkMap();
      const key = `${chapterId}::${topicIdx}`;
      const next = !map[key];
      if (next) {
        map[key] = {
          chapterId,
          topicIdx: Number(topicIdx),
          grade: this.selectedGrade,
          subjectId: this.selectedSubjectId,
          savedAt: new Date().toISOString()
        };
      } else {
        delete map[key];
      }
      this.saveTopicBookmarkMap(map);

      if (typeof App !== "undefined" && App.showToast) {
        const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, chapterId);
        const effLang = this.resolveChapterLang(ch);
        App.showToast(
          next
            ? pickByLang(effLang, "Topic bookmarked for quick revision!", "ఈ అంశం బుక్‌మార్క్ చేయబడింది!", "त्वरित दोहराव के लिए विषय बुकमार्क किया गया!")
            : pickByLang(effLang, "Topic bookmark removed.", "అంశం బుక్‌మార్క్ తొలగించబడింది.", "विषय बुकमार्क हटाया गया।"),
          next ? "★" : "🔖"
        );
      }
      this.render();
    },

    toggleVocabPractice(chapterId) {
      this.vocabPracticeMode[chapterId] = !this.vocabPracticeMode[chapterId];
      this.renderChapterView();
    },

    revealVocabMeaning(chapterId, idx) {
      const key = `${chapterId}-v-${idx}`;
      this.vocabRevealed[key] = !this.vocabRevealed[key];
      const box = document.getElementById(`syl-vocab-meaning-wrap-${idx}`);
      const btn = document.getElementById(`syl-vocab-rev-btn-${idx}`);
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, chapterId);
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      const lang = this.resolveChapterLang(ch, sub);
      if (box) box.hidden = !this.vocabRevealed[key];
      if (btn) {
        btn.textContent = this.vocabRevealed[key]
          ? pickByLang(lang, "Hide Meaning", "అర్థం దాచు", "अर्थ छिपाएँ")
          : pickByLang(lang, "Check Meaning", "అర్థం చూడండి", "अर्थ देखें");
      }
    },

    speakVocabCard(chapterId, idx) {
      if (typeof VoiceAssistant === "undefined" || !VoiceAssistant.speak) return;
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, chapterId);
      if (!ch || !sub) return;
      const lang = this.resolveChapterLang(ch, sub);
      const list = this.getLocalizedVocabulary(ch, sub, lang);
      const item = list[idx];
      if (!item) return;
      const text = `${item.word}. ${item.meaning}. ${item.simpleExplanation}. ${item.exampleSentence}`;
      VoiceAssistant.speak(text, null, { lang });
    },

    getLearningHistory() {
      try {
        return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      } catch (e) {
        return [];
      }
    },

    recordLearningHistory(ch, sub, action, scoreMeta = null) {
      if (!ch || !sub) return;
      try {
        const list = this.getLearningHistory();
        const entry = {
          chapterId: ch.id,
          grade: this.selectedGrade,
          subjectId: sub.id,
          subjectName: sub.name,
          subjectNameTe: sub.nameTe || sub.name,
          title: ch.title,
          titleTe: ch.titleTe || ch.title,
          action: action || "studied",
          scoreMeta: scoreMeta || null,
          timestamp: new Date().toISOString()
        };
        const filtered = list.filter((item) => !(item.chapterId === ch.id && item.action === entry.action));
        filtered.unshift(entry);
        localStorage.setItem(HISTORY_KEY, JSON.stringify(filtered.slice(0, 40)));
      } catch (e) {
        // Ignore storage errors
      }
    },

    getTestScoresMap() {
      try {
        return JSON.parse(localStorage.getItem(TEST_SCORES_KEY) || "{}");
      } catch (e) {
        return {};
      }
    },

    getChapterTestScore(chapterId) {
      const map = this.getTestScoresMap();
      return map[chapterId] || null;
    },

    saveChapterTestScore(chapterId, score, total) {
      const pct = total > 0 ? Math.round((score / total) * 100) : 0;
      const gradeLetter = pct >= 90 ? "A+" : pct >= 75 ? "A" : pct >= 60 ? "B" : pct >= 40 ? "C" : "Needs Revision";
      const record = { score, total, pct, gradeLetter, completedAt: new Date().toISOString() };
      try {
        const map = this.getTestScoresMap();
        map[chapterId] = record;
        localStorage.setItem(TEST_SCORES_KEY, JSON.stringify(map));
      } catch (e) {
        // Ignore storage errors
      }
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, chapterId);
      if (ch && sub) {
        this.recordLearningHistory(ch, sub, "chapter_test", { score, total, pct });
        if (pct >= 60 && !this.isChapterCompleted(ch.id)) {
          const prog = this.getProgressMap();
          prog[ch.id] = { ...(prog[ch.id] || {}), completed: true, updatedAt: new Date().toISOString() };
          this.saveProgressMap(prog);
        }
        if (typeof StorageManager !== "undefined" && StorageManager.saveQuizResult) {
          try {
            StorageManager.saveQuizResult({
              subject: sub.name,
              grade: this.selectedGrade,
              chapterTitle: ch.title,
              score,
              total,
              pct,
              date: new Date().toLocaleDateString(),
              difficulty: "Chapter Test",
              timeSpent: "05:00"
            });
          } catch (err) {
            // Ignore optional bridge error
          }
        }
      }
      return record;
    },

    setBrowserHubMode(mode) {
      this.browserHubMode = mode || "all";
      this.render();
    },

    toggleHindiHelper(chapterId) {
      this.hindiHelperOpen[chapterId] = !this.hindiHelperOpen[chapterId];
      const box = document.getElementById("syl-hindi-helper-box");
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, chapterId);
      if (!box || !ch || !ch.bilingualHelper) return;
      if (!this.hindiHelperOpen[chapterId]) {
        box.hidden = true;
        box.innerHTML = "";
        return;
      }
      const helper = ch.bilingualHelper;
      box.hidden = false;
      box.innerHTML = `
        <div class="syl-helper-line"><strong>English Guide:</strong> ${escapeHtml(helper.summaryEn || "")}</div>
        <div class="syl-helper-line"><strong>తెలుగు సహాయం:</strong> ${escapeHtml(helper.summaryTe || "")}</div>
      `;
    },

    togglePracticeSolution(chapterId, idx) {
      const k = `${chapterId}-p-${idx}`;
      this.practiceSolutionShown[k] = !this.practiceSolutionShown[k];
      const ansEl = document.getElementById(`syl-prac-sol-${idx}`);
      const btnEl = document.getElementById(`syl-prac-btn-${idx}`);
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, chapterId);
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      const lang = this.resolveChapterLang(ch, sub);
      if (ansEl) ansEl.hidden = !this.practiceSolutionShown[k];
      if (btnEl) {
        btnEl.textContent = this.practiceSolutionShown[k]
          ? pickByLang(lang, "Hide Solution & Hint", "సమాధానం దాచు", "समाधान छिपाएँ")
          : pickByLang(lang, "Show Hint & Solution", "సూచన & సమాధానం చూడండి", "संकेत और समाधान देखें");
      }
    },

    startChapterTest(chapterId) {
      this.chapterTestActive[chapterId] = true;
      this.chapterTestResults[chapterId] = null;
      this.renderChapterTestBlock(chapterId);
    },

    selectTestOption(chapterId, qIdx, oIdx) {
      if (!this.chapterTestSelections[chapterId]) this.chapterTestSelections[chapterId] = {};
      this.chapterTestSelections[chapterId][qIdx] = oIdx;
      this.renderChapterTestBlock(chapterId);
    },

    submitChapterTest(chapterId) {
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, chapterId);
      if (!ch || !sub) return;
      const lang = this.resolveChapterLang(ch, sub);
      const mcqs = this.getLocalizedMcqs(ch, sub, lang);
      const picks = this.chapterTestSelections[chapterId] || {};
      let score = 0;
      mcqs.forEach((m, idx) => {
        if (picks[idx] === m.correctIndex) score++;
      });
      const result = this.saveChapterTestScore(chapterId, score, mcqs.length);
      this.chapterTestResults[chapterId] = result;
      this.markSectionVisited(chapterId, "chapter_test");
      this.renderChapterTestBlock(chapterId);
      if (typeof App !== "undefined" && App.showToast) {
        App.showToast(
          pickByLang(
            lang,
            `Chapter Test Submitted: ${score}/${mcqs.length} (${result.pct}%)`,
            `చాప్టర్ పరీక్ష పూర్తయింది: ${score}/${mcqs.length} (${result.pct}%)`,
            `अध्याय परीक्षा पूर्ण: ${score}/${mcqs.length} (${result.pct}%)`
          ),
          "🏆"
        );
      }
    },

    resetChapterTest(chapterId) {
      this.chapterTestSelections[chapterId] = {};
      this.chapterTestResults[chapterId] = null;
      this.chapterTestActive[chapterId] = true;
      this.renderChapterTestBlock(chapterId);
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
      const effLang = this.resolveChapterLang(ch, sub);
      if (fill) fill.style.width = `${pct}%`;
      if (lbl) lbl.textContent = pickByLang(effLang, `Reading Progress: ${pct}%`, `పఠన పురోగతి: ${pct}%`, `पठन प्रगति: ${pct}%`);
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
        const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, chapterId);
        const effLang = this.resolveChapterLang(ch);
        App.showToast(
          nextCompleted
            ? pickByLang(effLang, "Chapter marked as completed!", "అధ్యాయం పూర్తయినట్లు గుర్తించబడింది!", "अध्याय पूर्ण चिह्नित किया गया!")
            : pickByLang(effLang, "Chapter marked as in progress.", "పూర్తి గుర్తు తొలగించబడింది.", "अध्याय प्रगति में चिह्नित किया गया।"),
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
      if (!sub) return "";
      const l = this.resolveSubjectLang(sub, null, lang);
      if (l === "hi") return strictLangText(sub.nameHi || sub.nameTe || sub.name, "hi");
      return strictLangText(l === "te" ? sub.nameTe : sub.name, l);
    },

    getSubBook(sub, lang) {
      if (!sub) return "";
      const l = this.resolveSubjectLang(sub, null, lang);
      if (l === "hi") {
        return strictLangText(sub.textbookTitleHi || sub.textbookTitleTe || sub.textbookTitle, "hi") || this.getSubName(sub, "hi");
      }
      const raw = l === "te" ? sub.textbookTitleTe : sub.textbookTitle;
      const cleaned = strictLangText(raw, l);
      return cleaned || this.getSubName(sub, l);
    },

    getSubDesc(sub, lang) {
      if (!sub) return "";
      const l = this.resolveSubjectLang(sub, null, lang);
      if (l === "hi") {
        return strictLangText(sub.descriptionHi || sub.descriptionTe || sub.description, "hi");
      }
      const raw = l === "te" ? sub.descriptionTe : sub.description;
      const cleaned = strictLangText(raw, l);
      if (l === "te" && (!cleaned || hasLatinProse(cleaned))) {
        return `${this.getSubName(sub, "te")} అధికారిక పాఠ్యపుస్తకంలోని అధ్యాయాలు, ముఖ్య అంశాలు మరియు అభ్యాసాలు.`;
      }
      return cleaned || sub.description;
    },

    getChTitle(ch, lang) {
      if (!ch) return "";
      const l = this.resolveChapterLang(ch, null, lang);
      if (l === "hi") {
        return strictLangText(ch.title || ch.titleTe, "hi") || `अध्याय ${ch.number}`;
      }
      const raw = l === "te" ? ch.titleTe : ch.title;
      const cleaned = strictLangText(raw, l);
      return cleaned || (l === "te" ? `అధ్యాయం ${ch.number}` : `Chapter ${ch.number}`);
    },

    getTopicTitle(tp, lang, chOverride = null) {
      if (!tp) return "";
      const ch = chOverride || this.getChapter(this.selectedGrade, this.selectedSubjectId, this.selectedChapterId);
      const l = tp.forceHindi ? "hi" : (tp.forceTelugu ? "te" : this.resolveChapterLang(ch, null, lang));
      if (l === "hi") {
        return strictLangText(tp.title || tp.titleTe, "hi") || "प्रमुख विषय";
      }
      const raw = l === "te" ? tp.titleTe : tp.title;
      const cleaned = strictLangText(raw, l);
      return cleaned || (l === "te" ? "ప్రధాన అంశం" : "Core Topic");
    },

    getConceptName(co, lang, chOverride = null) {
      if (!co) return "";
      const ch = chOverride || this.getChapter(this.selectedGrade, this.selectedSubjectId, this.selectedChapterId);
      const l = co.forceHindi ? "hi" : (co.forceTelugu ? "te" : this.resolveChapterLang(ch, null, lang));
      if (l === "hi") {
        return strictLangText(co.name || co.nameTe, "hi") || "मुख्य बिंदु";
      }
      const raw = l === "te" ? co.nameTe : co.name;
      const cleaned = strictLangText(raw, l);
      return cleaned || (l === "te" ? "ముఖ్య భావన" : "Key Concept");
    },

    getConceptExp(co, ch, lang) {
      const l = this.resolveChapterLang(ch, null, lang);
      if (l === "hi") return strictLangText(co.explanation || co.explanationTe, "hi");
      const raw = l === "te" ? co.explanationTe : co.explanation;
      const cleaned = strictLangText(raw, l);
      if (l === "te" && (!cleaned || hasLatinProse(cleaned))) {
        return `${this.getChTitle(ch, "te")} పాఠంలోని ఈ భావన ప్రాథమిక నియమాలను సులభమైన ఉదాహరణలతో వివరిస్తుంది.`;
      }
      return cleaned;
    },

    getSimpleExample(co, ch, lang) {
      const l = this.resolveChapterLang(ch, null, lang);
      if (l === "hi") return strictLangText(co.simpleExample, "hi");
      if (l === "en") return strictLangText(co.simpleExample, "en");
      if (!hasLatinProse(co.simpleExample)) return strictLangText(co.simpleExample, "te");
      return `${this.getChTitle(ch, "te")} పాఠంలోని ఒక చిన్న అభ్యాస ఉదాహరణను దశలవారీగా చదివి అర్థం చేసుకోండి.`;
    },

    getRealExample(co, ch, lang) {
      const l = this.resolveChapterLang(ch, null, lang);
      if (l === "hi") return strictLangText(co.realLifeExample, "hi");
      if (l === "en") return strictLangText(co.realLifeExample, "en");
      if (!hasLatinProse(co.realLifeExample)) return strictLangText(co.realLifeExample, "te");
      return `${this.getChTitle(ch, "te")} లోని భావన మన రోజువారీ ఇల్లు మరియు పాఠశాల జీవితంలో ఎలా ఉపయోగపడుతుందో గమనించండి.`;
    },

    getChapterIntro(ch, sub, lang) {
      const l = this.resolveChapterLang(ch, sub, lang);
      if (l === "hi") return strictLangText(ch.introduction || ch.introductionTe, "hi");
      const raw = l === "te" ? ch.introductionTe : ch.introduction;
      const cleaned = strictLangText(raw, l);
      if (l === "te" && (!cleaned || hasLatinProse(cleaned))) {
        return `"${this.getChTitle(ch, "te")}" పాఠం ${this.selectedGrade}వ తరగతి ${this.getSubName(sub, "te")} పాఠ్యపుస్తకంలోనిది. ఇది స్పష్టమైన ఉదాహరణలు మరియు అభ్యాసాలతో పాఠ్యాంశాన్ని వివరిస్తుంది.`;
      }
      return cleaned;
    },

    getChapterSummary(ch, sub, lang) {
      const l = this.resolveChapterLang(ch, sub, lang);
      if (l === "hi") return strictLangText(ch.summary || ch.summaryTe, "hi");
      const raw = l === "te" ? ch.summaryTe : ch.summary;
      const cleaned = strictLangText(raw, l);
      if (l === "te" && (!cleaned || !/[\u0C00-\u0C7F]/.test(cleaned) || (this.isFixedTeluguChapter(ch, sub) && hasLatinProse(cleaned)))) {
        return `అధ్యాయం ${ch.number} ("${this.getChTitle(ch, "te")}") ${this.selectedGrade}వ తరగతి విద్యార్థులకు ${this.getSubName(sub, "te")} ముఖ్యాంశాలను సులభంగా అందిస్తుంది.`;
      }
      return cleaned;
    },

    getLocalizedObjectives(ch, sub, lang) {
      const l = this.resolveChapterLang(ch, sub, lang);
      if (l === "hi") return (ch.learningObjectives || []).map((o) => strictLangText(o, "hi"));
      if (l === "en") return (ch.learningObjectives || []).map((o) => strictLangText(o, "en"));
      const chTitle = this.getChTitle(ch, "te");
      const subName = this.getSubName(sub, "te");
      if (!ch.verified) {
        return ["ఇంకా ధృవీకరించబడలేదు: అధికారిక పాఠ్యపుస్తకం ద్వారా ఈ పాఠం వివరాలు నిర్ధారించబడాలి."];
      }
      if (Array.isArray(ch.learningObjectivesTe) && ch.learningObjectivesTe.length) {
        return ch.learningObjectivesTe.map((o) => strictLangText(o, "te"));
      }
      return [
        `"${chTitle}" లోని ప్రధాన భావనలు మరియు పదాలను స్పష్టంగా అర్థం చేసుకోవడం.`,
        `${subName} పాఠ్యపుస్తక అంశాలను నిజజీవిత ఉదాహరణలతో అనుసంధానించడం.`,
        `"${chTitle}" లోని అభ్యాస ప్రశ్నలను స్వయంగా సాధించగలగడం.`
      ];
    },

    getLocalizedPoints(ch, lang) {
      const l = this.resolveChapterLang(ch, null, lang);
      if (l === "hi") return (ch.importantPoints || []).map((p) => strictLangText(p, "hi"));
      if (l === "en") return (ch.importantPoints || []).map((p) => strictLangText(p, "en"));
      const chTitle = this.getChTitle(ch, "te");
      if (!ch.verified) {
        return ["ఇంకా ధృవీకరించబడలేదు — అధికారిక పాఠ్యపుస్తకం ద్వారా నిర్ధారించబడాలి."];
      }
      if (Array.isArray(ch.importantPointsTe) && ch.importantPointsTe.length) {
        return ch.importantPointsTe.map((p) => strictLangText(p, "te"));
      }
      return [
        `"${chTitle}" లోని ముఖ్య నిర్వచనాలు మరియు సూత్రాలను శ్రద్ధగా గమనించండి.`,
        "ప్రతి అంశాన్ని చదివిన తర్వాత ఇచ్చిన ఉదాహరణలను స్వయంగా సాధించండి.",
        "పాఠం చివరిలో ఉన్న ప్రశ్నలను ప్రయత్నించి మీ అవగాహనను తనిఖీ చేసుకోండి."
      ];
    },

    getLocalizedPractice(ch, lang) {
      const l = this.resolveChapterLang(ch, null, lang);
      if (l === "hi") return (ch.practiceQuestions || []).map((p) => strictLangText(p, "hi"));
      if (l === "en") return (ch.practiceQuestions || []).map((p) => strictLangText(p, "en"));
      const chTitle = this.getChTitle(ch, "te");
      if (!ch.verified) {
        return ["ఇంకా ధృవీకరించబడలేదు."];
      }
      if (this.isFixedTeluguChapter(ch, null) && Array.isArray(ch.practiceQuestions) && ch.practiceQuestions.length && ch.practiceQuestions.every((p) => /[\u0C00-\u0C7F]/.test(p))) {
        return ch.practiceQuestions.map((p) => strictLangText(p, "te"));
      }
      return [
        `"${chTitle}" పాఠంలోని ముఖ్యాంశాన్ని మూడు సరళ వాక్యాలలో రాయండి.`,
        `"${chTitle}" కు సంబంధించిన ఒక నిజజీవిత ఉదాహరణను తెలపండి.`,
        `అధ్యాయం ${ch.number} చివర ఉన్న పాఠ్యపుస్తక అభ్యాస ప్రశ్నలను సాధించండి.`
      ];
    },

    getLocalizedMcqs(ch, sub, lang) {
      const l = this.resolveChapterLang(ch, sub, lang);
      if (l === "hi" || l === "en") {
        return (ch.mcqs || []).map((m) => ({
          question: strictLangText(m.question, l),
          options: (m.options || []).map((o) => strictLangText(o, l)),
          correctIndex: m.correctIndex,
          explanation: strictLangText(m.explanation, l)
        }));
      }
      if (!ch.verified || !ch.mcqs || !ch.mcqs.length) return [];
      const chTitle = this.getChTitle(ch, "te");
      const subName = this.getSubName(sub, "te");
      const tpTitle = ch.topics && ch.topics[0] ? this.getTopicTitle(ch.topics[0], "te") : chTitle;
      return ch.mcqs.map((m, idx) => {
        if (m.questionTe && Array.isArray(m.optionsTe) && m.optionsTe.length) {
          return {
            question: strictLangText(m.questionTe, "te"),
            options: m.optionsTe.map((o) => strictLangText(o, "te")),
            correctIndex: m.correctIndex,
            explanation: strictLangText(m.explanationTe || m.explanation, "te")
          };
        }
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
      const l = this.resolveChapterLang(ch, sub, lang);
      if (l === "hi" || l === "en") {
        return (ch.shortAnswers || []).map((sa) => ({
          question: strictLangText(sa.question, l),
          answer: strictLangText(sa.answer, l),
          explanation: strictLangText(sa.explanation || "", l)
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
      const list = Array.isArray(ch.shortAnswers) ? ch.shortAnswers : [];
      const hasTeFields = list.some((sa) => sa.questionTe && sa.answerTe);
      if (hasTeFields) {
        return list.map((sa) => ({
          question: strictLangText(sa.questionTe || sa.question, "te"),
          answer: strictLangText(sa.answerTe || sa.answer, "te"),
          explanation: strictLangText(sa.explanationTe || sa.explanation || "", "te")
        }));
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
      const l = this.resolveChapterLang(ch, null, lang);
      const defs = Array.isArray(ch.definitions) ? ch.definitions : [];
      if (!defs.length) return [];
      return defs.map((d) => ({
        term: l === "te" ? strictLangText(d.termTe || d.term, "te") : strictLangText(d.term, l),
        definition: l === "te" ? strictLangText(d.definitionTe || d.definition, "te") : strictLangText(d.definition, l)
      }));
    },

    getLocalizedFormulas(ch, lang) {
      const l = this.resolveChapterLang(ch, null, lang);
      const list = Array.isArray(ch.formulas) ? ch.formulas : [];
      if (!list.length) return [];
      return list.map((f) => ({
        name: l === "te" ? strictLangText(f.nameTe || f.name, "te") : strictLangText(f.name, l),
        expression: String(f.expression || ""),
        meaning: l === "te" ? strictLangText(f.meaningTe || f.meaning, "te") : strictLangText(f.meaning, l)
      }));
    },

    getLocalizedWorkedExamples(ch, lang) {
      const l = this.resolveChapterLang(ch, null, lang);
      const list = Array.isArray(ch.stepByStepExamples) ? ch.stepByStepExamples : [];
      if (!list.length) return [];
      return list.map((w) => {
        const rawAns = l === "te" ? (w.finalAnswerTe || w.finalAnswer) : w.finalAnswer;
        let finalAns = strictLangText(rawAns, l);
        if (l === "te" && (!finalAns || (hasLatinProse(finalAns) && !/[\u0C00-\u0C7F]/.test(finalAns)))) {
          finalAns = "ఇచ్చిన ఉదాహరణను దశలవారీగా సాధించి సరిచూసుకోండి.";
        }
        return {
          title: l === "te" ? strictLangText(w.titleTe || w.title, "te") : strictLangText(w.title, l),
          problem: l === "te" ? strictLangText(w.problemTe || w.problem, "te") : strictLangText(w.problem, l),
          steps: l === "te"
            ? (w.stepsTe || w.steps || []).map((st) => strictLangText(st, "te"))
            : (w.steps || []).map((st) => strictLangText(st, l)),
          finalAnswer: finalAns
        };
      });
    },

    getLocalizedRevisionNotes(ch, lang) {
      const l = this.resolveChapterLang(ch, null, lang);
      if (l === "hi" || l === "en") {
        const list = Array.isArray(ch.quickRevisionNotes) ? ch.quickRevisionNotes : [];
        return list.map((r) => strictLangText(r, l));
      }
      const chTitle = this.getChTitle(ch, "te");
      if (!ch.verified) return ["విషయ ధృవీకరణ పెండింగ్‌లో ఉంది."];
      if (Array.isArray(ch.quickRevisionNotesTe) && ch.quickRevisionNotesTe.length) {
        return ch.quickRevisionNotesTe.map((r) => strictLangText(r, "te"));
      }
      return [
        `ప్రధాన సారాంశం: "${chTitle}" లోని ముఖ్య నిర్వచనాలు మరియు నియమాలను శ్రద్ధగా గుర్తుంచుకోండి.`,
        `దశలవారీ అభ్యాసం: ప్రతి ఉదాహరణను స్వయంగా రాసి సరిచూసుకోండి.`,
        `త్వరిత పునశ్చరణ: పాఠం చివరిలో ఉన్న అభ్యాస ప్రశ్నలను మరియు క్విజ్‌ను పూర్తి చేయండి.`
      ];
    },

    getLocalizedDetailedExplanation(ch, sub, lang) {
      const l = this.resolveChapterLang(ch, sub, lang);
      const raw = l === "te" ? (ch.detailedExplanationTe || ch.detailedExplanation) : ch.detailedExplanation;
      if (raw) {
        return String(raw)
          .split(/\n{2,}/)
          .map((p) => strictLangText(p, l))
          .filter(Boolean);
      }
      return [this.getChapterIntro(ch, sub, l)];
    },

    getLocalizedRealApplications(ch, sub, lang) {
      const l = this.resolveChapterLang(ch, sub, lang);
      const list = l === "te" && Array.isArray(ch.realLifeApplicationsTe) && ch.realLifeApplicationsTe.length
        ? ch.realLifeApplicationsTe
        : (Array.isArray(ch.realLifeApplications) ? ch.realLifeApplications : []);
      return list.map((a) => strictLangText(a, l)).filter(Boolean);
    },

    getLocalizedLongAnswers(ch, sub, lang) {
      const l = this.resolveChapterLang(ch, sub, lang);
      const list = Array.isArray(ch.longAnswers) ? ch.longAnswers : [];
      return list.map((la) => ({
        question: l === "te" ? strictLangText(la.questionTe || la.question, "te") : strictLangText(la.question, l),
        answer: l === "te" ? strictLangText(la.answerTe || la.answer, "te") : strictLangText(la.answer, l)
      }));
    },

    getLocalizedPracticeExercises(ch, sub, lang) {
      const l = this.resolveChapterLang(ch, sub, lang);
      const list = Array.isArray(ch.practiceExercises) ? ch.practiceExercises : [];
      return list.map((pe) => ({
        q: l === "te" ? strictLangText(pe.qTe || pe.q, "te") : strictLangText(pe.q, l),
        hint: l === "te" ? strictLangText(pe.hintTe || pe.hint, "te") : strictLangText(pe.hint, l),
        sol: l === "te" ? strictLangText(pe.solTe || pe.sol, "te") : strictLangText(pe.sol, l)
      }));
    },

    getLocalizedImportantQuestions(ch, sub, lang) {
      const l = this.resolveChapterLang(ch, sub, lang);
      const list = Array.isArray(ch.importantQuestions) ? ch.importantQuestions : [];
      return list.map((iq) => ({
        q: l === "te" ? strictLangText(iq.qTe || iq.q, "te") : strictLangText(iq.q, l),
        type: l === "te" ? strictLangText(iq.typeTe || iq.type, "te") : strictLangText(iq.type, l)
      }));
    },

    getLocalizedVocabulary(ch, sub, lang) {
      const l = this.resolveChapterLang(ch, sub, lang);
      const list = Array.isArray(ch.vocabulary) ? ch.vocabulary : [];
      return list.map((v) => {
        const isTe = l === "te";
        const isHi = l === "hi";
        return {
          word: isHi ? strictLangText(v.word, "hi") : isTe ? strictLangText(v.wordTe || v.word, "te") : strictLangText(v.word, "en"),
          meaning: isHi ? strictLangText(v.meaning, "hi") : isTe ? strictLangText(v.meaningTe || v.teluguMeaning || v.meaning, "te") : strictLangText(v.meaning, "en"),
          simpleExplanation: isHi
            ? strictLangText(v.simpleExplanation, "hi")
            : isTe
              ? strictLangText(v.simpleExplanationTe || v.simpleExplanation, "te")
              : strictLangText(v.simpleExplanation, "en"),
          exampleSentence: isHi
            ? strictLangText(v.exampleSentence, "hi")
            : isTe
              ? strictLangText(v.exampleSentenceTe || v.exampleSentence, "te")
              : strictLangText(v.exampleSentence, "en"),
          teluguMeaning: !isHi && v.teluguMeaning ? strictLangText(v.teluguMeaning, "te") : "",
          pronunciation: l === "en" && v.pronunciation ? String(v.pronunciation).trim() : ""
        };
      }).filter((v) => v.word);
    },

    buildVocabularySectionHTML(ch, sub, lang) {
      const list = this.getLocalizedVocabulary(ch, sub, lang);
      if (!list.length) return "";
      const isPractice = Boolean(this.vocabPracticeMode[ch.id]);
      const isEn = lang === "en";
      const cardsHTML = list.map((v, idx) => {
        const revealed = !isPractice || Boolean(this.vocabRevealed[`${ch.id}-v-${idx}`]);
        return `
          <article class="syl-vocab-card ${isPractice ? "practice-mode" : ""}">
            <div class="syl-vocab-top">
              <div>
                <h4 class="syl-vocab-word">${escapeHtml(v.word)}</h4>
                ${v.pronunciation && isEn ? `<span class="syl-vocab-pron">🗣️ ${escapeHtml(v.pronunciation)}</span>` : ""}
              </div>
              <button type="button" class="syl-vocab-listen-btn" onclick="SyllabusEngine.speakVocabCard('${ch.id}', ${idx})" title="${pickByLang(lang, "Listen", "వినండి", "सुनें")}">🔊</button>
            </div>
            ${isPractice ? `
              <button type="button" class="btn btn-outline btn-sm" id="syl-vocab-rev-btn-${idx}" onclick="SyllabusEngine.revealVocabMeaning('${ch.id}', ${idx})">
                ${revealed ? pickByLang(lang, "Hide Meaning", "అర్థం దాచు", "अर्थ छिपाएँ") : pickByLang(lang, "Check Meaning", "అర్థం చూడండి", "अर्थ देखें")}
              </button>
            ` : ""}
            <div class="syl-vocab-body" id="syl-vocab-meaning-wrap-${idx}" ${revealed ? "" : "hidden"}>
              <p class="syl-vocab-meaning"><strong>${pickByLang(lang, "Meaning:", "అర్థం:", "अर्थ:")}</strong> ${escapeHtml(v.meaning)}</p>
              <p class="syl-vocab-simple"><strong>${pickByLang(lang, "Simple Explanation:", "సరళ వివరణ:", "सरल व्याख्या:")}</strong> ${escapeHtml(v.simpleExplanation)}</p>
              <p class="syl-vocab-example"><strong>${pickByLang(lang, "Example:", "ఉదాహరణ:", "वाक्य प्रयोग:")}</strong> ${escapeHtml(v.exampleSentence)}</p>
              ${v.teluguMeaning && isEn ? `<div class="syl-vocab-te-pill">తెలుగు అర్థం: ${escapeHtml(v.teluguMeaning)}</div>` : ""}
            </div>
          </article>
        `;
      }).join("");

      return `
        <section class="syl-card syl-vocabulary-section" id="syl-sec-vocabulary">
          <div class="syl-card-title-row">
            <h3>🔤 ${pickByLang(lang, "Vocabulary & Word Meanings (Interactive Cards)", "పదజాలం & శబ్దార్థాలు (సులభ సాధన)", "प्रमुख शब्दावली एवं शब्दार्थ")}</h3>
            <div class="syl-vocab-tools">
              <span class="syl-count-pill">${list.length} ${pickByLang(lang, "Key Terms", "ముఖ్య పదాలు", "मुख्य शब्द")}</span>
              <button type="button" class="btn ${isPractice ? "btn-primary" : "btn-outline"} btn-sm" onclick="SyllabusEngine.toggleVocabPractice('${ch.id}')">
                ${isPractice
                  ? pickByLang(lang, "✓ Exit Quiz Mode", "✓ సాధన పూర్తి", "✓ अभ्यास बंद करें")
                  : pickByLang(lang, "🎯 Vocabulary Practice", "🎯 పదజాలం సాధన", "🎯 शब्दार्थ अभ्यास")}
              </button>
            </div>
          </div>
          <div class="syl-vocab-grid">${cardsHTML}</div>
        </section>
      `;
    },

    renderChapterDiagramSVG(ch, sub, lang) {
      if (global._AP_SCERT_DIAGRAMS && typeof global._AP_SCERT_DIAGRAMS.renderDiagramHTML === "function" && ch.diagramSpec && (ch.diagramSpec.tpl || ch.diagramSpec.parts)) {
        return global._AP_SCERT_DIAGRAMS.renderDiagramHTML(ch, sub, lang, strictLangText);
      }
      const spec = ch.diagramSpec;
      if (!spec) return "";
      const title = escapeHtml(lang === "te" ? strictLangText(spec.titleTe || spec.title, "te") : strictLangText(spec.title, lang));

      if (spec.kind === "place-value" && Array.isArray(spec.indian) && Array.isArray(spec.intl)) {
        const indBoxes = spec.indian.map((lbl, idx) => `
          <g transform="translate(${24 + idx * 145}, 42)">
            <rect width="132" height="44" rx="10" fill="#10265B" stroke="#00DFFF" stroke-width="1.5"/>
            <text x="66" y="27" text-anchor="middle" fill="#FFE44D" font-size="13" font-weight="700">${escapeHtml(lbl)}</text>
          </g>`).join("");
        const intlBoxes = spec.intl.map((lbl, idx) => `
          <g transform="translate(${24 + idx * 194}, 126)">
            <rect width="178" height="44" rx="10" fill="#1A1554" stroke="#873BFF" stroke-width="1.5"/>
            <text x="89" y="27" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="700">${escapeHtml(lbl)}</text>
          </g>`).join("");
        return `
          <div class="syl-diagram-frame">
            <div class="syl-diagram-caption">${title}</div>
            <svg viewBox="0 0 620 190" class="syl-concept-svg" role="img" aria-label="${title}">
              <text x="24" y="28" fill="#00DFFF" font-size="12" font-weight="700">${lang === "te" ? "భారతీయ పద్ధతి (3-2-2 కామాలు):" : "INDIAN SYSTEM (3-2-2 Commas):"}</text>
              ${indBoxes}
              <text x="24" y="114" fill="#B88CFF" font-size="12" font-weight="700">${lang === "te" ? "అంతర్జాతీయ పద్ధతి (3-3-3 కామాలు):" : "INTERNATIONAL SYSTEM (3-3-3 Commas):"}</text>
              ${intlBoxes}
            </svg>
          </div>`;
      }

      const nodes = (spec.nodes || []).slice(0, 4).map((n) => strictLangText(n, lang)).filter(Boolean);
      if (!nodes.length) return "";
      const cardsSvg = nodes.map((txt, idx) => {
        const x = 18 + idx * 150;
        const shortTxt = txt.length > 24 ? txt.slice(0, 22) + "…" : txt;
        const arrow = idx < nodes.length - 1
          ? `<path d="M ${x + 132} 66 L ${x + 148} 66" stroke="#00DFFF" stroke-width="2.4" stroke-linecap="round"/><polygon points="${x + 148},66 ${x + 142},61 ${x + 142},71" fill="#00DFFF"/>`
          : "";
        return `
          <g>
            <rect x="${x}" y="30" width="132" height="72" rx="14" fill="#10265B" stroke="${idx % 2 === 0 ? "#00DFFF" : "#873BFF"}" stroke-width="1.8"/>
            <circle cx="${x + 20}" cy="48" r="10" fill="${idx % 2 === 0 ? "#008CFF" : "#873BFF"}"/>
            <text x="${x + 20}" y="52" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">${idx + 1}</text>
            <text x="${x + 66}" y="82" text-anchor="middle" fill="#FFE44D" font-size="11.5" font-weight="700">${escapeHtml(shortTxt)}</text>
            ${arrow}
          </g>`;
      }).join("");

      return `
        <div class="syl-diagram-frame">
          <div class="syl-diagram-caption">${title}</div>
          <svg viewBox="0 0 620 124" class="syl-concept-svg" role="img" aria-label="${title}">
            ${cardsSvg}
          </svg>
        </div>`;
    },

    buildDomainModulesHTML(ch, sub, lang) {
      const blocks = [];
      const isHi = lang === "hi";
      const isTe = lang === "te";

      if (ch.experimentNote) {
        const exp = ch.experimentNote;
        blocks.push(`
          <div class="syl-domain-box syl-exp-box">
            <h4>🔬 ${escapeHtml(isTe ? strictLangText(exp.titleTe || exp.title, "te") : strictLangText(exp.title, lang))}</h4>
            <p>${escapeHtml(isTe ? strictLangText(exp.textTe || exp.text, "te") : strictLangText(exp.text, lang))}</p>
          </div>
        `);
      }

      if (Array.isArray(ch.timelineEvents) && ch.timelineEvents.length) {
        const rows = ch.timelineEvents.map((ev) => `
          <div class="syl-timeline-row">
            <span class="syl-tl-tag">${escapeHtml(isTe ? (ev.tagTe || ev.tag) : ev.tag)}</span>
            <span>${escapeHtml(isTe ? strictLangText(ev.detailTe || ev.detail, "te") : strictLangText(ev.detail, lang))}</span>
          </div>
        `).join("");
        blocks.push(`
          <div class="syl-domain-box syl-timeline-box">
            <h4>🗺️ ${pickByLang(lang, "Key Chronology, Maps & Social Connections", "చారిత్రక కాలక్రమం, పటాలు & సామాజిక అంశాలు", "प्रमुख तिथियाँ एवं मानचित्र बिंदु")}</h4>
            ${rows}
          </div>
        `);
      }

      if (Array.isArray(ch.wordMeanings) && ch.wordMeanings.length) {
        const wmRows = ch.wordMeanings.map((w) => `
          <div class="syl-wm-item">
            <strong>${escapeHtml(w.word)}</strong>: ${escapeHtml(isTe && w.meaningTe ? w.meaningTe : w.meaning)}
            <div class="syl-wm-usage">${escapeHtml(w.usage || "")}</div>
          </div>
        `).join("");
        blocks.push(`
          <div class="syl-domain-box syl-lang-box">
            <h4>📖 ${pickByLang(lang, "Word Meanings & Vocabulary", "పదజాలం & అర్థాలు", "शब्दार्थ एवं शब्दावली")}</h4>
            <div class="syl-wm-grid">${wmRows}</div>
          </div>
        `);
      }

      if (ch.grammarFocus) {
        const gf = ch.grammarFocus;
        blocks.push(`
          <div class="syl-domain-box syl-grammar-box">
            <h4>✍️ ${escapeHtml(isTe && gf.titleTe ? gf.titleTe : gf.title)}</h4>
            <p>${escapeHtml(isTe && gf.explanationTe ? gf.explanationTe : gf.explanation)}</p>
            <div class="syl-wm-usage"><strong>${pickByLang(lang, "Model Usage:", "ఉదాహరణ:", "उदाहरण:")}</strong> ${escapeHtml(gf.example || "")}</div>
          </div>
        `);
      }

      if (ch.readingComprehension) {
        const rc = ch.readingComprehension;
        blocks.push(`
          <div class="syl-domain-box syl-comp-box">
            <h4>📑 ${pickByLang(lang, "Reading Comprehension & Writing Practice", "పఠన అవగాహన & రచనా అభ్యాసం", "पठन बोध एवं रचनात्मक लेखन")}</h4>
            <p class="syl-comp-passage">${escapeHtml(isTe && rc.passageTe ? rc.passageTe : rc.passage)}</p>
            <div><strong>${pickByLang(lang, "Check Question:", "ప్రశ్న:", "प्रश्न:")}</strong> ${escapeHtml(isTe && rc.questionTe ? rc.questionTe : rc.question)}</div>
            <div><strong>${pickByLang(lang, "Model Answer:", "సమాధానం:", "उत्तर:")}</strong> ${escapeHtml(isTe && rc.answerTe ? rc.answerTe : rc.answer)}</div>
            ${ch.writingExercise ? `<div class="syl-writing-task"><strong>📝 ${escapeHtml(isTe && ch.writingExercise.taskTe ? ch.writingExercise.taskTe : ch.writingExercise.task)}</strong><div class="syl-wm-usage">${escapeHtml(ch.writingExercise.outline || "")}</div></div>` : ""}
          </div>
        `);
      }

      if (isHi && ch.bilingualHelper) {
        blocks.push(`
          <div class="syl-hindi-helper-wrap">
            <button type="button" class="btn btn-outline btn-sm" onclick="SyllabusEngine.toggleHindiHelper('${ch.id}')">
              🌐 अर्थ सहायता / द्विभाषी सारांश देखें
            </button>
            <div class="syl-hindi-helper-box" id="syl-hindi-helper-box" hidden></div>
          </div>
        `);
      }

      if (ch.poemModule) {
        const pm = ch.poemModule;
        const padRows = Array.isArray(pm.padartha)
          ? pm.padartha.map((pr) => `<div class="syl-padartha-row"><strong>${escapeHtml(strictLangText(pr.word, lang))}</strong> <span>→ ${escapeHtml(strictLangText(pr.meaning, lang))}</span></div>`).join("")
          : "";
        const pratRows = Array.isArray(pm.pratiPadaBhavam)
          ? pm.pratiPadaBhavam.map((line) => `<li>${escapeHtml(strictLangText(line, lang))}</li>`).join("")
          : "";
        const saTxt = pm.synonymsAntonyms ? strictLangText(pm.synonymsAntonyms, lang) : "";
        const srcTxt = isTe ? strictLangText(pm.sourceStatusTe || pm.sourceStatus, "te") : strictLangText(pm.sourceStatus, lang);
        blocks.push(`
          <div class="syl-domain-box syl-poem-box">
            <h4>🎭 ${pickByLang(lang, "Poem / Verse Complete Study — Poet, Word Meaning & Bhavam", "పద్యం / గేయ పాఠం — కవి పరిచయం, ప్రతిపదార్థం & భావం", "कविता / पद्य अध्ययन — कवि परिचय एवं पूर्ण भावार्थ")}</h4>
            ${srcTxt ? `<p class="syl-poem-source">📚 ${escapeHtml(srcTxt)}</p>` : ""}
            <p><strong>${pickByLang(lang, "Poet Introduction:", "కవి పరిచయం:", "कवि परिचय:")}</strong> ${escapeHtml(strictLangText(pm.poetIntro, lang))}</p>
            ${padRows ? `<div class="syl-subhead-sm">🔹 ${pickByLang(lang, "Word-by-Word Meaning (Padartha):", "పదాల అర్థాలు (ప్రతిపదార్థం):", "शब्द-अर्थ:")}</div><div class="syl-padartha-grid">${padRows}</div>` : ""}
            ${pratRows ? `<div class="syl-subhead-sm">🔸 ${pickByLang(lang, "Line-by-Line Meaning (Prati Pada Bhavam):", "పాదాల వారీ భావం:", "पंक्ति-दर-पंक्ति भावार्थ:")}</div><ul class="syl-prati-list">${pratRows}</ul>` : ""}
            <p class="syl-bhavam-box"><strong>${pickByLang(lang, "Full Poem Meaning (Poorthi Bhavam):", "పూర్తి భావం (తాత్పర్యం):", "संपूर्ण भावार्थ:")}</strong> ${escapeHtml(strictLangText(pm.poorthiBhavam, lang))}</p>
            <p><strong>${pickByLang(lang, "Moral & Everyday Life Use:", "నీతి & నిత్యజీవిత ఉపయోగం:", "नैतिक संदेश एवं दैनिक उपयोग:")}</strong> ${escapeHtml(strictLangText(pm.moral, lang))} ${escapeHtml(strictLangText(pm.dailyApplication, lang))}</p>
            ${saTxt ? `<p class="syl-wm-usage"><strong>${pickByLang(lang, "Synonyms & Antonyms:", "పర్యాయపదాలు & వ్యతిరేకపదాలు:", "पर्यायवाची व विलोम:")}</strong> ${escapeHtml(saTxt)}</p>` : ""}
          </div>
        `);
      }

      if (ch.proseModule) {
        const prm = ch.proseModule;
        const saTxt = prm.synonymsAntonyms ? strictLangText(prm.synonymsAntonyms, lang) : "";
        blocks.push(`
          <div class="syl-domain-box syl-prose-box">
            <h4>📚 ${pickByLang(lang, "Prose Lesson Guide — Author, Characters & Moral", "వచన పాఠ విశ్లేషణ — రచయిత, పాత్రలు & నీతి", "गद्य पाठ मार्गदर्शन — लेखक, पात्र एवं संदेश")}</h4>
            <p><strong>${pickByLang(lang, "Author Introduction:", "రచయిత పరిచయం:", "लेखक परिचय:")}</strong> ${escapeHtml(strictLangText(prm.authorIntro, lang))}</p>
            <p><strong>${pickByLang(lang, "Main Characters & Roles:", "ప్రధాన పాత్రలు:", "मुख्य पात्र एवं भूमिकाएँ:")}</strong> ${escapeHtml(strictLangText(prm.characters, lang))}</p>
            ${saTxt ? `<p><strong>${pickByLang(lang, "Synonyms & Antonyms:", "పర్యాయపదాలు & వ్యతిరేకపదాలు:", "पर्यायवाची व विलोम:")}</strong> ${escapeHtml(saTxt)}</p>` : ""}
            <p><strong>${pickByLang(lang, "Moral & Learning Outcomes:", "నీతి & అభ్యసన ఫలితాలు:", "सीख एवं नैतिक मूल्य:")}</strong> ${escapeHtml(strictLangText(prm.moralAndOutcomes, lang))}</p>
          </div>
        `);
      }

      if (ch.englishModule && !isHi) {
        const em = ch.englishModule;
        blocks.push(`
          <div class="syl-domain-box syl-english-mod-box">
            <h4>📘 ${pickByLang(lang, "English Literature & Grammar Blueprint", "ఇంగ్లీష్ సాహిత్యం & వ్యాకరణ మార్గదర్శి", "")}</h4>
            <p><strong>${pickByLang(lang, "Author / Poet Introduction:", "రచయిత / కవి:", "")}</strong> ${escapeHtml(strictLangText(isTe ? em.authorIntroTe || em.authorIntro : em.authorIntro, lang))}</p>
            <p><strong>${pickByLang(lang, "Characters & Setting:", "పాత్రలు & నేపథ్యం:", "")}</strong> ${escapeHtml(strictLangText(isTe ? em.charactersTe || em.charactersAndSetting : em.charactersAndSetting, lang))}</p>
            <p><strong>${pickByLang(lang, "Synonyms & Antonyms:", "పర్యాయ & వ్యతిరేక పదాలు:", "")}</strong> ${escapeHtml(strictLangText(isTe ? em.synonymsAntonymsTe || em.synonymsAntonyms : em.synonymsAntonyms, lang))}</p>
            <p><strong>${pickByLang(lang, "Tenses & Sentence Construction:", "వ్యాకరణం & వాక్య నిర్మాణం:", "")}</strong> ${escapeHtml(strictLangText(isTe ? em.tenseAndSentenceRuleTe || em.tenseAndSentenceRule : em.tenseAndSentenceRule, lang))}</p>
          </div>
        `);
      }

      if (isHi && ch.hindiModule) {
        const hm = ch.hindiModule;
        blocks.push(`
          <div class="syl-domain-box syl-hindi-mod-box">
            <h4>🪶 हिंदी साहित्य व भाषा अध्ययन — लेखक/कवि, शब्द-भंडार एवं भावार्थ</h4>
            <p><strong>लेखक / कवि परिचय:</strong> ${escapeHtml(strictLangText(hm.authorIntro, "hi"))}</p>
            <p><strong>पर्यायवाची शब्द:</strong> ${escapeHtml(strictLangText(hm.paryayvachi, "hi"))}</p>
            <p><strong>विलोम शब्द:</strong> ${escapeHtml(strictLangText(hm.vilom, "hi"))}</p>
            <p class="syl-bhavam-box"><strong>मुख्य भावार्थ व संदेश:</strong> ${escapeHtml(strictLangText(hm.bhavarth, "hi"))}</p>
          </div>
        `);
      }

      if (ch.scienceTable && Array.isArray(ch.scienceTable.rows) && !isHi) {
        const defaultHdrs = isTe
          ? ["కీలక అంశం", "వివరణ & నియమం", "ఉదాహరణ / పరిశీలన"]
          : ["Key Concept", "Detailed Role / Principle", "Example / Observation"];
        const hdrList = Array.isArray(ch.scienceTable.headers)
          ? (isTe && ch.scienceTable.headersTe ? ch.scienceTable.headersTe : ch.scienceTable.headers)
          : defaultHdrs;
        const hdrs = hdrList.map((h) => `<th>${escapeHtml(strictLangText(h, lang))}</th>`).join("");
        const rawRows = (isTe && ch.scienceTable.rowsTe ? ch.scienceTable.rowsTe : ch.scienceTable.rows);
        const bodyRows = rawRows.map((row) => {
          if (Array.isArray(row)) {
            return `<tr>${row.map((cell) => `<td>${escapeHtml(strictLangText(cell, lang))}</td>`).join("")}</tr>`;
          }
          const c1 = isTe ? (row.aspectTe || row.aspect) : row.aspect;
          const c2 = isTe ? (row.detailTe || row.detail) : row.detail;
          const c3 = isTe ? (row.exampleTe || row.example || "పాఠ్యపుస్తక కృత్యం ద్వారా గమనించండి") : (row.example || "Textbook observation");
          return `<tr><td><strong>${escapeHtml(strictLangText(c1, lang))}</strong></td><td>${escapeHtml(strictLangText(c2, lang))}</td><td>${escapeHtml(strictLangText(c3, lang))}</td></tr>`;
        }).join("");
        blocks.push(`
          <div class="syl-domain-box syl-table-box">
            <h4>📊 ${escapeHtml(strictLangText(isTe ? ch.scienceTable.titleTe || ch.scienceTable.title : ch.scienceTable.title, lang))}</h4>
            <div class="syl-table-scroll">
              <table class="syl-sci-table">
                <thead><tr>${hdrs}</tr></thead>
                <tbody>${bodyRows}</tbody>
              </table>
            </div>
          </div>
        `);
      }

      if (ch.mathGuide && Array.isArray(ch.mathGuide.tieredProblems) && !isHi) {
        const tierCards = ch.mathGuide.tieredProblems.map((tp) => {
          const lvl = isTe ? strictLangText(tp.levelTe || tp.level, "te") : strictLangText(tp.level, lang);
          const q = isTe ? strictLangText(tp.problemTe || tp.qTe || tp.problem || tp.q, "te") : strictLangText(tp.problem || tp.q, lang);
          const rawSteps = isTe ? (tp.stepsTe || tp.steps || []) : (tp.steps || []);
          const stepsArr = Array.isArray(rawSteps)
            ? rawSteps
            : String(rawSteps || "").split(/\s*(?=\d+\))/).map((s) => s.replace(/^\d+\)\s*/, "").trim()).filter(Boolean);
          const steps = stepsArr.map((st) => `<li>${escapeHtml(strictLangText(st, lang))}</li>`).join("");
          return `
            <article class="syl-tier-card">
              <span class="syl-tier-badge">${escapeHtml(lvl)}</span>
              <p class="syl-tier-q">${escapeHtml(q)}</p>
              <details class="syl-tier-sol">
                <summary>${isTe ? "దశలవారీ సాధన చూడండి" : "View Step-by-Step Solution"}</summary>
                <ol>${steps}</ol>
              </details>
            </article>
          `;
        }).join("");
        const mistakes = (isTe ? ch.mathGuide.commonMistakesTe || ch.mathGuide.commonMistakes || [] : ch.mathGuide.commonMistakes || [])
          .map((m) => `<li>${escapeHtml(strictLangText(m, lang))}</li>`).join("");
        blocks.push(`
          <div class="syl-domain-box syl-math-guide-box">
            <h4>🧮 ${pickByLang(lang, "Progressive Practice (Easy → Medium → Challenging) & Mistake Alerts", "దశలవారీ గణిత సాధన & సాధారణ తప్పుల నివారణ", "")}</h4>
            <div class="syl-tier-grid">${tierCards}</div>
            ${mistakes ? `<div class="syl-mistake-box"><h5>⚠️ ${pickByLang(lang, "Common Mistakes & How to Avoid Them", "సాధారణ తప్పులు — జాగ్రత్తలు", "")}</h5><ul>${mistakes}</ul></div>` : ""}
          </div>
        `);
      }

      if (ch.socialDetails && !isHi) {
        const sd = ch.socialDetails;
        blocks.push(`
          <div class="syl-domain-box syl-social-mod-box">
            <h4>🧭 ${pickByLang(lang, "People, Places, Civic Institutions & Map Activity", "చారిత్రక వ్యక్తులు, ప్రదేశాలు & పట కృత్యం", "")}</h4>
            <p><strong>${pickByLang(lang, "Key People & Places:", "ముఖ్య వ్యక్తులు & ప్రాంతాలు:", "")}</strong> ${escapeHtml(strictLangText(isTe ? sd.keyPeopleAndPlacesTe || sd.keyPeopleAndPlaces : sd.keyPeopleAndPlaces, lang))}</p>
            <p><strong>${pickByLang(lang, "Map / Atlas Activity:", "పట అభ్యాసం:", "")}</strong> ${escapeHtml(strictLangText(isTe ? sd.mapActivityTe || sd.mapActivity : sd.mapActivity, lang))}</p>
          </div>
        `);
      }

      return blocks.join("");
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
        const q = (subjectName || "").toLowerCase().trim();
        const isHindiQuery = q === "hindi" || q.includes("हिन्द") || q.includes("हिंदी") || q.includes("హిందీ");
        const isTeluguQuery = q === "telugu" || q.includes("తెలుగు");
        const match =
          cls.subjects.find((s) => s.id.toLowerCase() === q || s.name.toLowerCase() === q || (s.nameHi || "").toLowerCase() === q || (s.nameTe || "").toLowerCase() === q) ||
          (isHindiQuery ? cls.subjects.find((s) => this.isFixedHindiSubject(s, val)) : null) ||
          (isTeluguQuery ? cls.subjects.find((s) => this.isFixedTeluguSubject(s)) : null) ||
          cls.subjects.find((s) => s.name.toLowerCase().includes(q) || q.includes(s.name.toLowerCase())) ||
          cls.subjects[0];
        this.selectedSubjectId = match.id;
      }

      if (typeof App !== "undefined" && App.selectGrade) {
        App.selectGrade(val, true, true);
      } else if (typeof StorageManager !== "undefined" && StorageManager.setGrade) {
        StorageManager.setGrade(val);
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
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      this.selectedChapterId = ch.id;
      this.activeTopicIndex = 0;
      this.sentenceIndex = 0;
      this.aiLang = this.resolveChapterLang(ch, sub);
      this.ensureChapterChatWelcome(ch);
      this.recordLearningHistory(ch, sub, "studied");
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
        const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, chapterId);
        const effLang = this.resolveChapterLang(ch);
        btn.textContent = shown
          ? pickByLang(effLang, "Hide Answer & Explanation", "సమాధానం దాచు", "उत्तर और व्याख्या छिपाएँ")
          : pickByLang(effLang, "Show Answer & Explanation", "సమాధానం & వివరణ చూడండి", "उत्तर और व्याख्या देखें");
      }
    },

    /* ---------------- Chapter AI Learning Assistant (Strict Single Language) ---------------- */
    setAiLanguage(lang) {
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, this.selectedChapterId);
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      if (ch && this.isFixedHindiChapter(ch, sub)) {
        this.aiLang = "hi";
        this.ensureChapterChatWelcome(ch);
        this.renderAiAssistant(ch, sub);
        return;
      }
      if (ch && this.isFixedTeluguChapter(ch, sub)) {
        this.aiLang = "te";
        this.ensureChapterChatWelcome(ch);
        this.renderAiAssistant(ch, sub);
        return;
      }
      const nextLang = lang === "te" ? "te" : "en";
      this.aiLang = nextLang;
      if (typeof App !== "undefined" && App.setLanguage && typeof StorageManager !== "undefined" && StorageManager.getLang() !== nextLang) {
        App.setLanguage(nextLang, true);
        return;
      }
      if (ch) {
        const topic = ch.topics[this.activeTopicIndex] || ch.topics[0];
        const chTitle = this.getChTitle(ch, nextLang);
        const subName = this.getSubName(sub, nextLang);
        const tpTitle = topic ? this.getTopicTitle(topic, nextLang) : chTitle;
        const notice =
          nextLang === "te"
            ? `నమస్కారం! నేను మీ ${this.selectedGrade}వ తరగతి ${subName} AI గురువును. "${chTitle}" (${tpTitle}) గురించి ఏ సందేహమైనా అడగండి!`
            : `Hello! I am your Class ${this.selectedGrade} ${subName} AI Assistant. Ask anything about "${chTitle}" (${tpTitle})!`;
        this.aiChatsByChapter[ch.id] = [{ role: "ai", text: notice, topicTitle: tpTitle, lang: nextLang }];
        this.renderAiAssistant(ch, sub);
      }
    },

    ensureChapterChatWelcome(ch) {
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      const lang = this.resolveChapterLang(ch, sub);
      this.aiLang = lang;
      const existing = this.aiChatsByChapter[ch.id];
      if (existing && existing.length && existing[0].lang === lang) return;

      const topic = ch.topics[this.activeTopicIndex] || ch.topics[0];
      const chTitle = this.getChTitle(ch, lang);
      const subName = this.getSubName(sub, lang);
      const tpTitle = topic ? this.getTopicTitle(topic, lang) : chTitle;

      const welcome = !ch.verified
        ? pickByLang(
            lang,
            `Note: Official AP SCERT textbook details for "${chTitle}" are currently marked Content Verification Pending.`,
            `గమనిక: "${chTitle}" పాఠం విషయ ధృవీకరణ పెండింగ్‌లో ఉంది.`,
            `सूचना: "${chTitle}" इकाई के लिए आधिकारिक एपी एससीईआरटी (AP SCERT) पाठ्यपुस्तक विवरणों का विषय सत्यापन लंबित है।`
          )
        : pickByLang(
            lang,
            `Hello! I am your AP SCERT Class ${this.selectedGrade} ${subName} AI Assistant. We are studying Chapter ${ch.number}: "${chTitle}" — Topic: "${tpTitle}". Ask me to explain any concept simply, give real-life examples, or ask follow-up questions!`,
            `నమస్కారం! నేను మీ ${this.selectedGrade}వ తరగతి ${subName} AI గురువును. మనం ఇప్పుడు అధ్యాయం ${ch.number}: "${chTitle}" లోని "${tpTitle}" అంశాన్ని చదువుతున్నాము. సులభ వివరణ, ఉదాహరణలు లేదా తదుపరి ప్రశ్నలు అడగండి!`,
            `नमस्ते! मैं कक्षा ${this.selectedGrade} ${subName} का एआई शिक्षक हूँ। अभी हम अध्याय ${ch.number}: "${chTitle}" — विषय: "${tpTitle}" का अध्ययन कर रहे हैं। आप सरल व्याख्या, उदाहरण, व्याकरण या अभ्यास प्रश्न पूछ सकते हैं!`
          );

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

      const lang = this.resolveChapterLang(ch, sub);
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
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      const lang = this.resolveChapterLang(ch, sub);
      const tpTitle = this.getTopicTitle(ch.topics[topicIdx], lang);
      const prompt = pickByLang(
        lang,
        `Please explain the topic "${tpTitle}" in simple language with a real-life example.`,
        `"${tpTitle}" అంశాన్ని సులభమైన భాషలో, నిజజీవిత ఉదాహరణతో వివరించండి.`,
        `"${tpTitle}" विषय को सरल हिंदी में व्यावहारिक उदाहरण सहित समझाइए।`
      );
      this.askChapterAI(prompt);
      document.getElementById("syl-ai-assistant-card")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    },

    speakAiReply(msgIdx) {
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, this.selectedChapterId);
      if (!ch || typeof VoiceAssistant === "undefined") return;
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      const lang = this.resolveChapterLang(ch, sub);
      const msgEl = document.querySelector(`#syl-ai-feed .syl-ai-msg[data-msg-idx="${msgIdx}"] .syl-ai-msg-text`);
      if (msgEl && VoiceAssistant.readDomAloud) {
        VoiceAssistant.readDomAloud(msgEl, { autoScroll: false, lang });
        return;
      }
      const msgs = this.aiChatsByChapter[ch.id] || [];
      const msg = msgs[msgIdx];
      if (!msg || !msg.text) {
        if (VoiceAssistant.notifyNoContentAvailable) VoiceAssistant.notifyNoContentAvailable();
        return;
      }
      VoiceAssistant.speak(msg.text, null, { lang });
    },

    generateChapterAIReply(query, ctx, lang) {
      const { grade, subject, chapter, topic } = ctx;
      const activeLang = this.resolveChapterLang(chapter, subject, lang);
      const isTe = activeLang === "te";
      const isHi = activeLang === "hi";
      const q = query.toLowerCase();
      const chTitle = this.getChTitle(chapter, activeLang);
      const subName = this.getSubName(subject, activeLang);

      if (!chapter.verified) {
        return pickByLang(
          activeLang,
          `This unit ("${chTitle}") is currently marked Content Verification Pending. Unverified chapter details are never presented as official AP SCERT textbook material.`,
          `ఈ పాఠం ("${chTitle}") విషయ ధృవీకరణ పెండింగ్‌లో ఉంది. ధృవీకరించని సమాచారాన్ని అధికారిక సిలబస్‌గా చూపించలేము.`,
          `यह इकाई ("${chTitle}") अभी विषय सत्यापन लंबित स्थिति में है। आधिकारिक पाठ्यपुस्तक सत्यापन पूर्ण होने तक असत्यापित सामग्री को आधिकारिक पाठ्यक्रम के रूप में प्रस्तुत नहीं किया जाता।`
        );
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

      if (q.includes("example") || q.includes("ఉదాహరణ") || q.includes("उदाहरण")) {
        if (isHi) {
          return `कक्षा ${grade} ${subName} — "${chTitle}" (${tpTitle}) के उदाहरण:\n\n• सरल उदाहरण: ${simpleEx}\n• दैनिक जीवन से संबंध: ${realEx}\n\nक्या आप इस विषय पर एक और उदाहरण या अभ्यास प्रश्न चाहेंगे?`;
        }
        return isTe
          ? `${grade}వ తరగతి ${subName} — "${chTitle}" (${tpTitle}) కోసం ఉదాహరణలు:\n\n• సులభ ఉదాహరణ: ${simpleEx}\n• నిజ జీవిత ఉదాహరణ: ${realEx}\n\nమరో ఉదాహరణ కావాలా లేక చిన్న ప్రశ్న ప్రయత్నిద్దామా?`
          : `Here are clear examples for Class ${grade} ${subName} — "${chTitle}" (${tpTitle}):\n\n• Simple Example: ${simpleEx}\n• Real-Life Example: ${realEx}\n\nWould you like another example or a practice question on this topic?`;
      }

      if (
        q.includes("important") ||
        q.includes("point") ||
        q.includes("exam") ||
        q.includes("ముఖ్య") ||
        q.includes("महत्वपूर्ण") ||
        q.includes("मुख्य बिंदु")
      ) {
        const pts = this.getLocalizedPoints(chapter, activeLang).map((p, i) => `${i + 1}. ${p}`).join("\n");
        const sum = this.getChapterSummary(chapter, subject, activeLang);
        if (isHi) {
          return `कक्षा ${grade} ${subName} — अध्याय ${chapter.number}: "${chTitle}" के प्रमुख बिंदु:\n${pts}\n\nसारांश: ${sum}`;
        }
        return isTe
          ? `${grade}వ తరగతి ${subName} — "${chTitle}" లోని ముఖ్యమైన పాయింట్లు:\n${pts}\n\nసారాంశం: ${sum}`
          : `Important Points for Class ${grade} ${subName} — Chapter ${chapter.number}: "${chTitle}":\n${pts}\n\nSummary: ${sum}`;
      }

      if (q.includes("step") || q.includes("calculat") || q.includes("solve") || q.includes("దశ") || q.includes("గణన") || q.includes("हल") || q.includes("चरण")) {
        const wks = this.getLocalizedWorkedExamples(chapter, activeLang);
        if (wks.length) {
          const wk = wks[0];
          const stepsTxt = (wk.steps || []).map((s, idx) => `${idx + 1}. ${s}`).join("\n");
          if (isHi) return `[एआई शिक्षक — चरणबद्ध हल] ${wk.title}\nप्रश्न: ${wk.problem}\n${stepsTxt}\nअंतिम उत्तर: ${wk.finalAnswer}`;
          return isTe
            ? `[AI గురువు — దశలవారీ సాధన] ${wk.title}\nసమస్య: ${wk.problem}\n${stepsTxt}\nచివరి జవాబు: ${wk.finalAnswer}`
            : `[AI Tutor Step-by-Step Solution] ${wk.title}\nProblem: ${wk.problem}\n${stepsTxt}\nFinal Answer: ${wk.finalAnswer}`;
        }
      }

      if (q.includes("vocab") || q.includes("word meaning") || q.includes("పదజాలం") || q.includes("శబ్ద") || q.includes("शब्दावली")) {
        const vocs = this.getLocalizedVocabulary(chapter, subject, activeLang);
        if (vocs.length) {
          const rows = vocs.map((v) => `• ${v.word}: ${v.meaning} — ${v.simpleExplanation}`).join("\n");
          if (isHi) return `[एआई शिक्षक — शब्दावली] "${chTitle}" के प्रमुख शब्द एवं अर्थ:\n${rows}`;
          return isTe
            ? `[AI గురువు — పదజాలం] "${chTitle}" లోని ముఖ్య పదాలు & అర్థాలు:\n${rows}`
            : `[AI Tutor — Vocabulary Guide] Key terms in "${chTitle}":\n${rows}`;
        }
      }

      if (q.includes("diagram") || q.includes("part") || q.includes("చిత్ర") || q.includes("భాగా") || q.includes("आरेख")) {
        const sp = chapter.diagramSpec;
        if (sp && Array.isArray(sp.parts) && sp.parts.length) {
          const dTitle = isTe ? strictLangText(sp.titleTe || sp.title, "te") : strictLangText(sp.title, activeLang);
          const dDesc = isTe ? strictLangText(sp.summaryTe || sp.summary, "te") : strictLangText(sp.summary, activeLang);
          const partsStr = sp.parts.map((pt, i) => `${i + 1}. ${isTe ? strictLangText(pt.labelTe || pt.label, "te") : strictLangText(pt.label, activeLang)} — ${isTe ? strictLangText(pt.roleTe || pt.role, "te") : strictLangText(pt.role, activeLang)}`).join("\n");
          if (isHi) return `[एआई शिक्षक — आरेख व्याख्या] ${dTitle}\n${dDesc}\nप्रमुख भाग:\n${partsStr}`;
          return isTe
            ? `[AI గురువు — చిత్రపట వివరణ] ${dTitle}\n${dDesc}\nముఖ్య భాగాలు:\n${partsStr}`
            : `[AI Tutor — Labelled Diagram Guide] ${dTitle}\n${dDesc}\nKey Parts:\n${partsStr}`;
        }
      }

      if (q.includes("poem") || q.includes("bhavam") || q.includes("padartha") || q.includes("moral") || q.includes("పద్య") || q.includes("గేయ") || q.includes("భావ") || q.includes("भावार्थ")) {
        if (chapter.poemModule) {
          const pm = chapter.poemModule;
          return pickByLang(
            activeLang,
            `[AI Tutor — Poem Meaning] Poet: ${pm.poetIntro}\n\nPoorthi Bhavam: ${pm.poorthiBhavam}\nMoral: ${pm.moral}`,
            `[AI గురువు — పద్య/గేయ భావం] కవి: ${strictLangText(pm.poetIntro, "te")}\n\nపూర్తి భావం: ${strictLangText(pm.poorthiBhavam, "te")}\nనీతి: ${strictLangText(pm.moral, "te")}`,
            `[एआई शिक्षक — कविता भावार्थ] ${strictLangText(pm.poorthiBhavam, "hi")}`
          );
        }
        if (chapter.proseModule) {
          const pr = chapter.proseModule;
          return pickByLang(
            activeLang,
            `[AI Tutor — Prose Guide] ${pr.authorIntro}\nMoral & Outcomes: ${pr.moralAndOutcomes}`,
            `[AI గురువు — వచన పాఠ వివరణ] ${strictLangText(pr.authorIntro, "te")}\nనీతి & ఫలితాలు: ${strictLangText(pr.moralAndOutcomes, "te")}`,
            `[एआई शिक्षक — पाठ संदेश] ${this.getChapterSummary(chapter, subject, "hi")}`
          );
        }
      }

      if (q.includes("mistake") || q.includes("avoid") || q.includes("error") || q.includes("తప్పు") || q.includes("सावधानी")) {
        if (chapter.mathGuide && Array.isArray(chapter.mathGuide.commonMistakes)) {
          const ms = (isTe ? chapter.mathGuide.commonMistakesTe || chapter.mathGuide.commonMistakes : chapter.mathGuide.commonMistakes)
            .map((m, i) => `${i + 1}. ${strictLangText(m, activeLang)}`).join("\n");
          return isTe
            ? `[AI గురువు — జాగ్రత్తలు] "${chTitle}" లో విద్యార్థులు చేసే సాధారణ తప్పులు & నివారణ:\n${ms}`
            : `[AI Tutor — Common Mistakes to Avoid] In "${chTitle}":\n${ms}`;
        }
      }

      if (q.includes("experiment") || q.includes("lab") || q.includes("ప్రయోగ") || q.includes("प्रयोग")) {
        if (chapter.experimentNote) {
          const exTitle = isTe ? strictLangText(chapter.experimentNote.titleTe || chapter.experimentNote.title, "te") : strictLangText(chapter.experimentNote.title, activeLang);
          const exBody = isTe ? strictLangText(chapter.experimentNote.textTe || chapter.experimentNote.text, "te") : strictLangText(chapter.experimentNote.text, activeLang);
          return `${exTitle}:\n${exBody}`;
        }
      }

      if (q.includes("grammar") || q.includes("meaning") || q.includes("వ్యాకరణ") || q.includes("అర్థ") || q.includes("व्याकरण")) {
        if (chapter.grammarFocus) {
          const gf = chapter.grammarFocus;
          return `${isTe && gf.titleTe ? gf.titleTe : gf.title}\n${isTe && gf.explanationTe ? gf.explanationTe : gf.explanation}\n${gf.example || ""}`;
        }
      }

      if (q.includes("long") || q.includes("essay") || q.includes("వ్యాస") || q.includes("దీర్ఘ") || q.includes("दीर्घ")) {
        const las = this.getLocalizedLongAnswers(chapter, subject, activeLang);
        if (las.length) {
          return `${las[0].question}\n\n${las[0].answer}`;
        }
      }

      if (q.includes("quiz") || q.includes("question") || q.includes("test") || q.includes("ప్రశ్న") || q.includes("प्रश्न") || q.includes("क्विज़")) {
        const mcqs = this.getLocalizedMcqs(chapter, subject, activeLang);
        if (mcqs.length) {
          const mcq = mcqs[0];
          if (isHi) {
            return `"${chTitle}" पाठ का यह त्वरित अभ्यास प्रश्न हल कीजिए:\nप्रश्न: ${mcq.question}\nविकल्प: ${mcq.options.map((o, i) => `${i + 1}) ${o}`).join(" | ")}\n\nअपना उत्तर लिखें या संकेत माँगें!`;
          }
          return isTe
            ? `ఈ అభ్యాస ప్రశ్నను ప్రయత్నించండి (${chTitle}):\nప్రశ్న: ${mcq.question}\nఎంపికలు: ${mcq.options.map((o, i) => `${i + 1}) ${o}`).join(" | ")}\n\nమీ సమాధానాన్ని చెప్పండి!`
            : `Try this quick check from "${chTitle}":\nQuestion: ${mcq.question}\nOptions: ${mcq.options.map((o, i) => `${String.fromCharCode(65 + i)}) ${o}`).join(" | ")}\n\nReply with your answer or ask for a hint!`;
        }
      }

      if (q.includes("formula") || q.includes("సూత్ర") || q.includes("सूत्र")) {
        const fms = this.getLocalizedFormulas(chapter, activeLang);
        if (fms.length) {
          const text = fms.map((f) => `• ${f.name}: ${f.expression} (${f.meaning})`).join("\n");
          if (isHi) return `[एआई शिक्षक] "${chTitle}" के मुख्य नियम:\n${text}`;
          return isTe
            ? `[AI గురువు సూత్ర సహాయం] "${chTitle}" లోని ముఖ్య సూత్రాలు:\n${text}`
            : `[AI Tutor Formula Guide] Key formulas in "${chTitle}":\n${text}`;
        }
      }

      if (q.includes("define") || q.includes("definition") || q.includes("నిర్వచన") || q.includes("परिभाष") || q.includes("शब्दार्थ")) {
        const defs = this.getLocalizedDefinitions(chapter, activeLang);
        if (defs.length) {
          const text = defs.map((d) => `• ${d.term}: ${d.definition}`).join("\n");
          if (isHi) return `[एआई शिक्षक परिभाषाएँ] "${chTitle}" के प्रमुख शब्द एवं परिभाषाएँ:\n${text}`;
          return isTe
            ? `[AI గురువు నిర్వచనాలు] "${chTitle}" లోని ముఖ్య నిర్వచనాలు:\n${text}`
            : `[AI Tutor Definitions] Key definitions in "${chTitle}":\n${text}`;
        }
      }

      if (q.includes("summary") || q.includes("సారాంశం") || q.includes("सारांश")) {
        const sum = this.getChapterSummary(chapter, subject, activeLang);
        if (isHi) return `अध्याय ${chapter.number} सारांश ("${chTitle}"):\n${sum}`;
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
        q.includes("అర్థం") ||
        q.includes("सरल") ||
        q.includes("समझा") ||
        q.includes("क्या")
      ) {
        if (isHi) {
          return `कक्षा ${grade} ${subName} — "${chTitle}" (${tpTitle}):\n\n1. सरल व्याख्या: ${exp}\n2. पाठ्य उदाहरण: ${simpleEx}\n3. व्यावहारिक जुड़ाव: ${realEx}\n\nयदि आप किसी पंक्ति या व्याकरण बिंदु को और विस्तार से समझना चाहते हैं, तो पूछ सकते हैं!`;
        }
        return isTe
          ? `${grade}వ తరగతి ${subName} — ${tpTitle}:\n\n1. సులభ వివరణ: ${exp}\n2. సరళ ఉదాహరణ: ${simpleEx}\n3. నిజ జీవిత అనువర్తనం: ${realEx}\n\nదీనిలో ఏ భాగాన్ని మరింత వివరంగా చెప్పమంటారు?`
          : `Class ${grade} ${subName} — ${chTitle} (${tpTitle}):\n\n1. Simple Explanation: ${exp}\n2. Simple Example: ${simpleEx}\n3. Real-Life Connection: ${realEx}\n\nAsk a follow-up question anytime if you would like me to explain further!`;
      }

      if (isHi) {
        return `कक्षा ${grade} ${subName} — अध्याय ${chapter.number}: "${chTitle}" (${tpTitle}) के संदर्भ में आपका उत्तर:\n\n• मुख्य भाव व व्याख्या: ${exp}\n• उदाहरण: ${simpleEx}\n• जीवन में उपयोग: ${realEx}`;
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

      const isClass9 = this.selectedGrade === 9;
      root.classList.toggle("syl-c9-premium", isClass9);
      if (typeof document !== "undefined" && document.body) {
        document.body.classList.toggle("c9-learning-active", isClass9 && Boolean(document.getElementById("view-syllabus")?.classList?.contains("active")));
      }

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
      this.syncClass9RobotUI();
    },

    /* ---------------- Class 9 Ultra-Premium AI Learning Components ---------------- */
    getClass9TopicIcon(ch, sub) {
      const id = String(ch?.id || "");
      const num = Number(ch?.number || 1);
      const telIcons = {
        1: "⚖️",
        2: "💡",
        3: "🌈",
        4: "📓",
        5: "🤝",
        6: "🗣️",
        7: "🏡",
        8: "🎭",
        9: "✉️"
      };
      if (id.startsWith("c9-tel") && telIcons[num]) return telIcons[num];
      const fallbackBySub = {
        "c8-science": ["🔬", "🧪", "🔥", "🔊", "💡", "🧬"],
        "c9-math": ["🔢", "📐", "📊", "📈", "🔺", "📏", "⭕", "📦", "🎲", "🧮", "📉", "✏️"],
        "c9-physci": ["🏃", "⚖️", "🌍", "💧", "⚛️", "🔊", "🔥", "⚡", "💡", "🧲", "🔬", "🚀"],
        "c9-biosci": ["🔬", "🧬", "🌿", "🦴", "🌍", "🐛", "🛡️", "🌾", "♻️"],
        "c9-english": ["📖", "🏅", "🏫", "🌿", "🌊", "🕊️"],
        "c9-hindi": ["📝", "✒️"]
      };
      const arr = fallbackBySub[String(sub?.id || "")];
      if (arr && arr.length) return arr[(num - 1) % arr.length];
      return sub?.icon || "📘";
    },

    buildClass9BooksCapSVG() {
      return `
        <div class="c9-hero-books-art" aria-hidden="true">
          <div class="c9-cap-orb"></div>
          <svg class="c9-books-cap-svg" viewBox="0 0 220 200" fill="none">
            <defs>
              <linearGradient id="c9CapTop" x1="25" y1="20" x2="185" y2="85" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#38bdf8" />
                <stop offset="52%" stop-color="#6366f1" />
                <stop offset="100%" stop-color="#a855f7" />
              </linearGradient>
              <linearGradient id="c9BookCyan" x1="30" y1="100" x2="190" y2="145" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#0284c7" />
                <stop offset="100%" stop-color="#22d3ee" />
              </linearGradient>
              <linearGradient id="c9BookPurple" x1="35" y1="138" x2="185" y2="180" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#6d28d9" />
                <stop offset="100%" stop-color="#c084fc" />
              </linearGradient>
              <linearGradient id="c9Gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#fde047" />
                <stop offset="100%" stop-color="#f59e0b" />
              </linearGradient>
            </defs>
            <!-- Soft glowing base shadow -->
            <ellipse cx="110" cy="182" rx="76" ry="12" fill="rgba(56, 189, 248, 0.25)" />
            <!-- Bottom 3D Book (Purple) -->
            <path d="M32 142 L152 126 L192 146 L72 166 Z" fill="url(#c9BookPurple)" stroke="#e9d5ff" stroke-opacity="0.45" stroke-width="1.5" />
            <path d="M32 142 L72 166 L72 180 L32 156 Z" fill="#4c1d95" />
            <path d="M72 166 L192 146 L192 159 L72 180 Z" fill="#e2e8f0" />
            <path d="M76 171 L188 152" stroke="#94a3b8" stroke-width="1.2" />
            <!-- Top 3D Book (Cyan/Blue) -->
            <path d="M40 108 L156 92 L188 110 L74 128 Z" fill="url(#c9BookCyan)" stroke="#bae6fd" stroke-opacity="0.55" stroke-width="1.5" />
            <path d="M40 108 L74 128 L74 143 L40 122 Z" fill="#075985" />
            <path d="M74 128 L188 110 L188 124 L74 143 Z" fill="#f8fafc" />
            <path d="M78 134 L184 117" stroke="#94a3b8" stroke-width="1.2" />
            <!-- 3D Graduation Cap floating above books -->
            <g class="c9-float-cap">
              <path d="M74 57 L74 79 C74 87 90 94 110 94 C130 94 146 87 146 79 L146 57 Z" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5" />
              <path d="M110 22 L176 47 L110 73 L44 47 Z" fill="url(#c9CapTop)" stroke="#e0f2fe" stroke-width="1.8" />
              <circle cx="110" cy="47" r="4.5" fill="url(#c9Gold)" />
              <path d="M110 47 L166 56 L166 84" stroke="url(#c9Gold)" stroke-width="2.6" stroke-linecap="round" />
              <circle cx="166" cy="87" r="4.5" fill="url(#c9Gold)" />
            </g>
            <!-- Sparkles -->
            <circle cx="34" cy="64" r="3" fill="#22d3ee" />
            <circle cx="186" cy="38" r="3.5" fill="#c084fc" />
            <circle cx="188" cy="92" r="2.5" fill="#fde047" />
          </svg>
        </div>
      `;
    },

    buildClass9RobotAvatarSVG(small = false) {
      const cls = small ? "c9-robot-svg c9-robot-svg-sm" : "c9-robot-svg";
      return `
        <svg class="${cls}" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="c9BotBody${small ? "Sm" : ""}" x1="20" y1="22" x2="100" y2="106" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#38bdf8" />
              <stop offset="55%" stop-color="#4f46e5" />
              <stop offset="100%" stop-color="#9333ea" />
            </linearGradient>
            <linearGradient id="c9BotVisor${small ? "Sm" : ""}" x1="30" y1="42" x2="90" y2="70" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#041026" />
              <stop offset="100%" stop-color="#0f254f" />
            </linearGradient>
          </defs>
          <!-- Antenna with glowing node -->
          <line x1="60" y1="14" x2="60" y2="27" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" />
          <circle cx="60" cy="11" r="6" fill="#22d3ee" class="c9-bot-beacon" />
          <!-- Teacher Headset Ears -->
          <rect x="14" y="44" width="10" height="24" rx="5" fill="#8b5cf6" />
          <rect x="96" y="44" width="10" height="24" rx="5" fill="#8b5cf6" />
          <!-- Robot Head -->
          <rect x="24" y="27" width="72" height="54" rx="20" fill="url(#c9BotBody${small ? "Sm" : ""})" stroke="#bae6fd" stroke-width="2" />
          <!-- Glowing Visor -->
          <rect x="33" y="38" width="54" height="30" rx="12" fill="url(#c9BotVisor${small ? "Sm" : ""})" stroke="#38bdf8" stroke-opacity="0.7" stroke-width="1.5" />
          <!-- Expressive Glowing Eyes -->
          <circle cx="48" cy="51" r="5" fill="#22d3ee" class="c9-bot-eye" />
          <circle cx="72" cy="51" r="5" fill="#22d3ee" class="c9-bot-eye" />
          <!-- Friendly Smile -->
          <path d="M51 60 Q60 66 69 60" stroke="#7dd3fc" stroke-width="2.6" stroke-linecap="round" fill="none" />
          <!-- Mini Shoulder Base -->
          <path d="M36 86 C36 82 84 82 84 86 L90 105 C90 109 30 109 30 105 Z" fill="url(#c9BotBody${small ? "Sm" : ""})" stroke="#bae6fd" stroke-opacity="0.6" stroke-width="1.5" />
          <circle cx="60" cy="95" r="5" fill="#22d3ee" opacity="0.9" />
        </svg>
      `;
    },

    getClass9DefaultBubble(sub, ch, uiLang) {
      const subLang = ch ? this.resolveChapterLang(ch, sub) : this.resolveSubjectLang(sub, 9, uiLang);
      if (subLang === "hi") {
        if (ch) {
          const chTitle = this.getChTitle(ch, "hi");
          return `नमस्ते! मैं कक्षा 9 हिन्दी का एआई रोबोट शिक्षक हूँ। "${chTitle}" सुनने के लिए ऑडियो बटन दबाएँ!`;
        }
        const subName = this.getSubName(sub, "hi");
        return `नमस्ते! कक्षा 9 एआई रोबोट शिक्षक तैयार है। "${subName}" के ${sub.chapters.length} अध्याय सुनने के लिए ऑडियो बटन दबाएँ!`;
      }
      const vLang = this.c9RobotVoiceLang || subLang;
      if (ch) {
        const chTitle = this.getChTitle(ch, subLang);
        return vLang === "en"
          ? `Hello! I'm your AI Robot Teacher for "${chTitle}". Press Play Audio to listen to the complete lesson!`
          : `నమస్కారం! నేను మీ AI రోబోట్ గురువును. "${chTitle}" పూర్తి పాఠాన్ని స్పష్టంగా వినడానికి Play Audio నొక్కండి!`;
      }
      const subName = this.getSubName(sub, subLang);
      return vLang === "en"
        ? `Welcome to Class 9 AI Learning! Explore ${sub.chapters.length} ${subName} lessons below or press Play Audio to listen now.`
        : `నమస్కారం! 9వ తరగతి AI రోబోట్ గురువు సిద్ధంగా ఉన్నాడు. "${subName}" లోని ${sub.chapters.length} పాఠాలను వినడానికి Play Audio నొక్కండి!`;
    },

    buildClass9RobotTutorHTML(sub, ch, uiLang) {
      const subLang = ch ? this.resolveChapterLang(ch, sub) : this.resolveSubjectLang(sub, 9, uiLang);
      const isFixedHi = subLang === "hi";
      const voiceLang = isFixedHi ? "hi" : (this.c9RobotVoiceLang || (subLang === "te" ? "te" : "en"));
      const isSpeaking = Boolean((typeof VoiceAssistant !== "undefined" && VoiceAssistant.isSpeaking) || this.c9HeroPlaying);
      const bubbleText = this.c9ActiveBubbleText || this.getClass9DefaultBubble(sub, ch, uiLang);
      const voicePillsHTML = isFixedHi
        ? `<div class="c9-voice-lang-pills" role="group" aria-label="Robot Voice Output Language"><span class="c9-voice-lang-btn active">🎙️ हिन्दी</span></div>`
        : `<div class="c9-voice-lang-pills" role="group" aria-label="Robot Voice Output Language">
              <button type="button" class="c9-voice-lang-btn ${voiceLang === "te" ? "active" : ""}" onclick="SyllabusEngine.setClass9VoiceLang('te')">🎙️ తెలుగు</button>
              <button type="button" class="c9-voice-lang-btn ${voiceLang === "en" ? "active" : ""}" onclick="SyllabusEngine.setClass9VoiceLang('en')">🎙️ English</button>
            </div>`;

      return `
        <aside class="c9-hero-robot-card ${isSpeaking ? "is-speaking" : ""}" id="c9-robot-figure" aria-label="AI Robot Tutor">
          <div class="c9-robot-speech-wrap">
            <div class="c9-robot-bubble" id="c9-robot-bubble" role="status">${escapeHtml(bubbleText)}</div>
          </div>
          <div class="c9-robot-stage">
            <div class="c9-robot-halo"></div>
            ${this.buildClass9RobotAvatarSVG(false)}
            <div class="c9-robot-wave" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
          </div>
          <div class="c9-robot-controls">
            ${voicePillsHTML}
            <div class="c9-robot-audio-btns">
              <button type="button" class="btn-c9-play" id="btn-c9-hero-play" ${isSpeaking ? "disabled" : ""} onclick="SyllabusEngine.playClass9RobotAudio()">${isFixedHi ? "▶ ऑडियो सुनें" : "▶ Play Audio"}</button>
              <button type="button" class="btn-c9-stop" id="btn-c9-hero-stop" ${!isSpeaking ? "disabled" : ""} onclick="SyllabusEngine.stopClass9RobotAudio()">${isFixedHi ? "⏹ रोकें" : "⏹ Stop"}</button>
            </div>
          </div>
        </aside>
      `;
    },

    buildClass9ProgressHTML(sub, uiLang) {
      if (!sub) return "";
      const st = this.getSubjectStats(sub);
      const remaining = Math.max(0, st.total - st.done);
      const subLang = this.resolveSubjectLang(sub, 9, uiLang);
      const isHi = subLang === "hi";
      const isTe = !isHi && (uiLang === "te" || subLang === "te");
      const subName = this.getSubName(sub, subLang);
      return `
        <section class="c9-progress-dashboard" id="c9-learning-progress" aria-label="Class 9 Learning Progress">
          <div class="c9-prog-top">
            <div>
              <span class="c9-prog-eyebrow">⚡ ${pickByLang(isHi ? "hi" : (isTe ? "te" : "en"), "CLASS 9 LEARNING PROGRESS", "9వ తరగతి అభ్యాస పురోగతి", "कक्षा 9 शिक्षण प्रगति")}</span>
              <h3>${escapeHtml(subName)} — ${pickByLang(isHi ? "hi" : (isTe ? "te" : "en"), `Total ${st.total} Lessons`, `మొత్తం ${st.total} పాఠాలు`, `कुल ${st.total} अध्याय`)}</h3>
            </div>
            <div class="c9-prog-pct-badge" id="c9-prog-pct-badge">${st.pct}%</div>
          </div>
          <div class="c9-prog-stats-row">
            <div class="c9-stat-tile">
              <span class="c9-stat-val" id="c9-stat-total">${st.total}</span>
              <span class="c9-stat-lbl">${pickByLang(isHi ? "hi" : (isTe ? "te" : "en"), "Total Lessons", "మొత్తం పాఠాలు", "कुल अध्याय")}</span>
            </div>
            <div class="c9-stat-tile is-done">
              <span class="c9-stat-val" id="c9-stat-done">${st.done}</span>
              <span class="c9-stat-lbl">${pickByLang(isHi ? "hi" : (isTe ? "te" : "en"), "Completed", "పూర్తయినవి", "पूर्ण")}</span>
            </div>
            <div class="c9-stat-tile is-rem">
              <span class="c9-stat-val" id="c9-stat-rem">${remaining}</span>
              <span class="c9-stat-lbl">${pickByLang(isHi ? "hi" : (isTe ? "te" : "en"), "Remaining", "మిగిలినవి", "शेष")}</span>
            </div>
          </div>
          <div class="c9-prog-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${st.pct}">
            <div class="c9-prog-fill" id="c9-prog-fill" style="width:${st.pct}%;"></div>
          </div>
        </section>
      `;
    },

    buildClass9BottomBarHTML(ch, sub, uiLang) {
      const subLang = ch ? this.resolveChapterLang(ch, sub) : this.resolveSubjectLang(sub, 9, uiLang);
      const isHi = subLang === "hi";
      const isSpeaking = Boolean((typeof VoiceAssistant !== "undefined" && VoiceAssistant.isSpeaking) || this.c9HeroPlaying);
      const defaultMsg = isHi
        ? (ch
            ? `नमस्ते! "${this.getChTitle(ch, "hi")}" सुनने के लिए ऑडियो बटन दबाएँ।`
            : `नमस्ते! कक्षा 9 हिन्दी पाठ्यक्रम सुनने के लिए ऑडियो बटन दबाएँ।`)
        : (ch
            ? `నమస్కారం! "${this.getChTitle(ch, subLang)}" పూర్తి పాఠాన్ని వినడానికి Play Audio నొక్కండి.`
            : `నమస్కారం! 9వ తరగతి AI రోబోట్ గురువు సహాయం కోసం సిద్ధంగా ఉన్నాడు — ఏదైనా పాఠాన్ని ఎంచుకోండి లేదా Play Audio నొక్కండి.`);
      const barMsg = this.c9ActiveBubbleText || defaultMsg;
      const barTitle = isHi ? "🤖 कक्षा 9 एआई रोबोट शिक्षक" : "🤖 AI Smart Robot Tutor • 9వ తరగతి";
      return `
        <div class="c9-bottom-bar-spacer" aria-hidden="true"></div>
        <aside class="c9-floating-tutor-bar ${isSpeaking ? "is-speaking" : ""}" id="c9-floating-tutor-bar" role="region" aria-label="AI Robot Tutor Control Bar">
          <div class="c9-bar-left">
            <div class="c9-bar-robot">${this.buildClass9RobotAvatarSVG(true)}</div>
            <div class="c9-bar-copy">
              <div class="c9-bar-title">${barTitle}</div>
              <div class="c9-bar-msg" id="c9-bar-status-msg">${escapeHtml(barMsg)}</div>
            </div>
          </div>
          <div class="c9-bar-actions">
            <button type="button" class="btn-c9-play btn-c9-bar-play" id="btn-c9-bar-play" ${isSpeaking ? "disabled" : ""} onclick="SyllabusEngine.playClass9RobotAudio()">${isHi ? "▶ ऑडियो सुनें" : "▶ Play Audio"}</button>
            <button type="button" class="btn-c9-stop btn-c9-bar-stop" id="btn-c9-bar-stop" ${!isSpeaking ? "disabled" : ""} onclick="SyllabusEngine.stopClass9RobotAudio()">${isHi ? "⏹ रोकें" : "⏹ Stop"}</button>
          </div>
        </aside>
      `;
    },

    setClass9VoiceLang(lang) {
      this.c9RobotVoiceLang = lang === "en" ? "en" : "te";
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      const ch = this.selectedChapterId ? this.getChapter(this.selectedGrade, this.selectedSubjectId, this.selectedChapterId) : null;
      this.c9ActiveBubbleText = this.getClass9DefaultBubble(sub, ch, this.getUILang());
      if (this.selectedGrade === 9) {
        this.render();
      }
    },

    playClass9RobotAudio() {
      if (typeof VoiceAssistant === "undefined") return;
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      const ch = this.selectedChapterId ? this.getChapter(this.selectedGrade, this.selectedSubjectId, this.selectedChapterId) : null;

      if (ch) {
        const list = this.getDomLessonParagraphItems(ch);
        if (list.length) {
          const requestedLang = this.c9RobotVoiceLang || this.resolveChapterLang(ch, sub);
          const chLang = this.resolveChapterLang(ch, sub);
          if (requestedLang !== chLang && chLang !== "hi") {
            const subEnName = sub ? strictLangText(sub.name, "en") : "Class 9";
            const sumParts = String(strictLangText(ch.summary, "en") || this.getChapterSummary(ch, sub, chLang) || "")
              .split(/\n{2,}/)
              .map((p) => p.trim())
              .filter(Boolean);
            const itemsEn = [
              { el: null, text: `Class 9 ${subEnName}, Lesson ${ch.number}: ${strictLangText(ch.title, "en") || this.getChTitle(ch, chLang)}.`, sectionLabel: "Lesson Introduction" },
              { el: null, text: strictLangText(ch.introduction, "en") || this.getChapterIntro(ch, sub, chLang), sectionLabel: "Overview" },
              ...sumParts.map((txt, idx) => ({ el: null, text: txt, sectionLabel: `Complete Summary — Part ${idx + 1}` }))
            ].filter((it) => it.text);
            this.c9HeroPlaying = true;
            VoiceAssistant.readDomAloud(null, {
              items: itemsEn,
              startIndex: 0,
              lang: "en",
              autoScroll: false,
              onSentenceChange: (_, item) => {
                this.c9ActiveBubbleText = item?.text || "";
                this.syncClass9RobotUI();
              },
              onComplete: () => {
                this.c9HeroPlaying = false;
                this.c9ActiveBubbleText = "";
                this.syncClass9RobotUI();
              }
            });
            this.syncClass9RobotUI();
            return;
          }
          this.autoPlayAllSentences(0);
          this.syncClass9RobotUI();
          return;
        }
      }

      if (!sub) return;
      const isFixedHiSub = this.isFixedHindiSubject(sub, 9);
      const vLang = isFixedHiSub ? "hi" : (this.c9RobotVoiceLang || (this.isFixedTeluguSubject(sub) ? "te" : this.getUILang()));
      const subName = vLang === "hi"
        ? this.getSubName(sub, "hi")
        : (vLang === "en" ? strictLangText(sub.name, "en") : this.getSubName(sub, "te"));
      const overviewItems = [
        {
          el: null,
          text: vLang === "hi"
            ? `नमस्ते! कक्षा 9 ${subName} में आपका स्वागत है।`
            : (vLang === "en"
              ? `Welcome to Class 9 AI Smart Learn! We have ${sub.chapters.length} lessons in ${subName}.`
              : `నమస్కారం! 9వ తరగతి AI స్మార్ట్ లెర్న్ కు స్వాగతం. "${subName}" లోని మొత్తం ${sub.chapters.length} పాఠాలను ఇప్పుడు తెలుసుకుందాం.`),
          sectionLabel: isFixedHiSub ? "कक्षा 9 हिन्दी" : "Class 9 AI Learning"
        }
      ];

      (sub.chapters || []).forEach((lesson) => {
        const lLang = vLang === "hi" ? "hi" : (vLang === "en" ? "en" : "te");
        const lTitle = lLang === "en" ? strictLangText(lesson.title, "en") || this.getChTitle(lesson, "te") : this.getChTitle(lesson, lLang);
        const lIntro = lLang === "en" ? strictLangText(lesson.introduction, "en") : this.getChapterIntro(lesson, sub, lLang);
        overviewItems.push({
          el: null,
          text: lLang === "hi"
            ? `अध्याय ${lesson.number}: ${lTitle}. ${lIntro}`
            : (lLang === "en"
              ? `Lesson ${lesson.number}: ${lTitle}. ${lIntro}`
              : `పాఠం ${lesson.number}: ${lTitle}. ${lIntro}`),
          sectionLabel: lTitle
        });
      });

      this.c9HeroPlaying = true;
      VoiceAssistant.readDomAloud(null, {
        items: overviewItems,
        startIndex: 0,
        lang: vLang,
        autoScroll: false,
        onSentenceChange: (_, item) => {
          this.c9ActiveBubbleText = item?.text || "";
          this.syncClass9RobotUI();
        },
        onComplete: () => {
          this.c9HeroPlaying = false;
          this.c9ActiveBubbleText = "";
          this.syncClass9RobotUI();
        }
      });
      this.syncClass9RobotUI();
    },

    stopClass9RobotAudio() {
      this.c9HeroPlaying = false;
      this.c9ActiveBubbleText = "";
      this.stopSentenceAutoPlay();
      this.syncClass9RobotUI();
    },

    syncClass9RobotUI() {
      if (this.selectedGrade !== 9) return;
      const isSpeaking = Boolean((typeof VoiceAssistant !== "undefined" && VoiceAssistant.isSpeaking) || this.c9HeroPlaying);
      const fig = document.getElementById("c9-robot-figure");
      const bar = document.getElementById("c9-floating-tutor-bar");
      if (fig) fig.classList.toggle("is-speaking", isSpeaking);
      if (bar) bar.classList.toggle("is-speaking", isSpeaking);

      const heroPlay = document.getElementById("btn-c9-hero-play");
      const heroStop = document.getElementById("btn-c9-hero-stop");
      const barPlay = document.getElementById("btn-c9-bar-play");
      const barStop = document.getElementById("btn-c9-bar-stop");
      if (heroPlay) heroPlay.disabled = isSpeaking;
      if (heroStop) heroStop.disabled = !isSpeaking;
      if (barPlay) barPlay.disabled = isSpeaking;
      if (barStop) barStop.disabled = !isSpeaking;

      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      const ch = this.selectedChapterId ? this.getChapter(this.selectedGrade, this.selectedSubjectId, this.selectedChapterId) : null;
      const msgText = this.c9ActiveBubbleText || (sub ? this.getClass9DefaultBubble(sub, ch, this.getUILang()) : "");
      const bubbleEl = document.getElementById("c9-robot-bubble");
      const barMsgEl = document.getElementById("c9-bar-status-msg");
      if (bubbleEl && msgText) bubbleEl.textContent = msgText;
      if (barMsgEl && msgText) barMsgEl.textContent = msgText;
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
          const sLang = this.resolveSubjectLang(sub, this.selectedGrade, lang);
          const badge = sub.verified
            ? ""
            : `<span class="syl-badge syl-badge-unverified">${pickByLang(sLang, "⚠ Content Verification Pending", "⚠ విషయ ధృవీకరణ పెండింగ్", "⚠ विषय सत्यापन लंबित")}</span>`;
          return `
            <article class="syl-subject-card ${isActive ? "active" : ""}" onclick="SyllabusEngine.selectSubject('${sub.id}')" role="button" tabindex="0">
              <div class="syl-sub-card-top">
                <div class="syl-sub-icon">${sub.icon}</div>
                <div class="syl-sub-meta">
                  <h4>${escapeHtml(this.getSubName(sub, sLang))}</h4>
                </div>
                ${badge}
              </div>
              <div class="syl-sub-book">📘 ${escapeHtml(this.getSubBook(sub, sLang))}</div>
              <p class="syl-sub-desc">${escapeHtml(this.getSubDesc(sub, sLang))}</p>
              <div class="syl-sub-progress-row">
                <span>${sub.chapters.length} ${pickByLang(sLang, "Chapters", "అధ్యాయాలు", "अध्याय")} • ${st.done}/${st.total} ${pickByLang(sLang, "Done", "పూర్తి", "पूर्ण")}</span>
                <span>${st.pct}%</span>
              </div>
              <div class="syl-progress-track">
                <div class="syl-progress-fill" style="width: ${st.pct}%;"></div>
              </div>
            </article>
          `;
        })
        .join("");

      if (this.selectedGrade === 9) {
        const subLang = activeSubject ? this.resolveSubjectLang(activeSubject, 9, lang) : lang;
        const isHiSub = subLang === "hi";
        const telSubTitle = isHiSub
          ? `${this.getSubName(activeSubject, "hi")} — एपी एससीईआरटी पाठ्यक्रम और एआई शिक्षक मार्गदर्शन`
          : (activeSubject
            ? `${this.getSubName(activeSubject, subLang)} — AI రోబోట్ గురువుతో ప్రతి పాఠాన్ని అర్థవంతంగా, సులభంగా నేర్చుకోండి`
            : "9వ తరగతి AI స్మార్ట్ లెర్నింగ్ — మీ వ్యక్తిగత రోబోట్ గురువుతో అభ్యాస ప్రయాణం");
        root.innerHTML = `
          <div class="c9-ambient-bg" aria-hidden="true">
            <span class="c9-bg-orb c9-bg-orb-1"></span>
            <span class="c9-bg-orb c9-bg-orb-2"></span>
            <span class="c9-bg-grid"></span>
          </div>

          <section class="c9-hero-card">
            <div class="c9-hero-left">
              ${this.buildClass9BooksCapSVG()}
            </div>

            <div class="c9-hero-center">
              <div class="syl-board-pills">
                <span class="syl-pill-accent c9-pill-neon">⚡ CLASS 9 AI LEARNING PLATFORM</span>
                <span class="syl-pill-neutral">🏛️ AP SCERT • ${cls.academicYear}</span>
                <span class="syl-pill-neutral">🎯 ${escapeHtml(isTe ? strictLangText(cls.stageTe, "te") : strictLangText(cls.stage, "en"))}</span>
              </div>
              <h1 class="syl-main-title c9-glow-title">
                ${isTe ? "9వ తరగతి AI స్మార్ట్ లెర్నింగ్" : "Class 9 AI Learning"}
              </h1>
              <p class="c9-telugu-subtitle">${escapeHtml(telSubTitle)}</p>
              <p class="syl-main-desc">
                ${isTe
                  ? "కింద ఉన్న 9 పాఠాలపై క్లిక్ చేసి పూర్తి వివరణలు, ఉదాహరణలు, క్విజ్ మరియు వాయిస్ రీడర్‌తో చదవండి."
                  : "Explore all 9 interactive lessons below with your glowing AI Robot Tutor, live voice narration, and real-time learning progress."}
              </p>
            </div>

            ${this.buildClass9RobotTutorHTML(activeSubject || cls.subjects[0], null, lang)}
          </section>

          <nav class="syl-class-tabs-bar" aria-label="Select Class 1 to 10">
            ${this.renderClassNavHTML()}
          </nav>

          ${this.buildClass9ProgressHTML(activeSubject || cls.subjects[0], lang)}

          <section class="syl-section-block c9-subjects-section">
            <div class="syl-section-head">
              <div>
                <h2>${isTe ? "9వ తరగతి సబ్జెక్టులు (AP SCERT)" : "Class 9 Subjects (AP SCERT)"}</h2>
                <p>${isTe ? "సబ్జెక్టును ఎంచుకుని దాని అన్ని పాఠాలను చూడండి" : "Select any Class 9 subject to view its interactive AI lessons"}</p>
              </div>
              ${this.buildStudentLearningHubBar(lang)}
            </div>
            <div class="syl-subjects-grid">${subjectCardsHTML}</div>
          </section>

          ${this.browserHubMode !== "all" ? this.buildHubContentPanel(cls, lang) : ""}

          <section class="syl-section-block c9-lessons-section" id="syllabus-chapters-panel">
            ${activeSubject ? this.buildChaptersPanelHTML(activeSubject) : ""}
          </section>

          ${this.buildClass9BottomBarHTML(null, activeSubject || cls.subjects[0], lang)}
        `;
        return;
      }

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
            ${this.buildStudentLearningHubBar(lang)}
          </div>
          <div class="syl-subjects-grid">${subjectCardsHTML}</div>
        </section>

        ${this.browserHubMode !== "all" ? this.buildHubContentPanel(cls, lang) : ""}

        <section class="syl-section-block" id="syllabus-chapters-panel">
          ${activeSubject ? this.buildChaptersPanelHTML(activeSubject) : ""}
        </section>
      `;
    },

    buildStudentLearningHubBar(lang) {
      const bmCount = Object.keys(this.getBookmarkMap()).length + Object.keys(this.getTopicBookmarkMap()).length;
      const scoresCount = Object.keys(this.getTestScoresMap()).length;
      const isTe = lang === "te";
      const tabs = [
        { id: "all", icon: "📚", label: isTe ? "అన్ని పాఠాలు" : "All Subjects" },
        { id: "bookmarks", icon: "★", label: isTe ? `బుక్‌మార్క్‌లు (${bmCount})` : `Bookmarks (${bmCount})` },
        { id: "revision", icon: "⚡", label: isTe ? "త్వరిత పునశ్చరణ" : "Revision Hub" },
        { id: "history", icon: "📜", label: isTe ? `అభ్యసన చరిత్ర & స్కోర్లు (${scoresCount})` : `History & Scores (${scoresCount})` }
      ];
      return `
        <div class="syl-hub-tabs" role="tablist" aria-label="Student Learning Tools">
          ${tabs.map((t) => `<button type="button" class="syl-hub-tab ${this.browserHubMode === t.id ? "active" : ""}" onclick="SyllabusEngine.setBrowserHubMode('${t.id}')">${t.icon} ${escapeHtml(t.label)}</button>`).join("")}
        </div>
      `;
    },

    buildHubContentPanel(cls, lang) {
      const isTe = lang === "te";
      const mode = this.browserHubMode;
      const allEntries = [];
      for (let g = 1; g <= 10; g++) {
        const cObj = this.getClassData(g);
        if (!cObj) continue;
        cObj.subjects.forEach((s) => {
          (s.chapters || []).forEach((c) => allEntries.push({ grade: g, sub: s, ch: c }));
        });
      }

      if (mode === "bookmarks") {
        const bmMap = this.getBookmarkMap();
        const topicMap = this.getTopicBookmarkMap();
        const items = allEntries.filter((e) => bmMap[e.ch.id]);
        const listHTML = items.length
          ? items.map((e) => {
              const eLang = this.resolveChapterLang(e.ch, e.sub, lang);
              return `
                <div class="syl-hub-row">
                  <div>
                    <div class="syl-hub-meta">Class ${e.grade} • ${escapeHtml(this.getSubName(e.sub, eLang))}</div>
                    <strong>${escapeHtml(this.getChTitle(e.ch, eLang))}</strong>
                  </div>
                  <div class="syl-hub-actions">
                    <button type="button" class="btn btn-primary btn-sm" onclick="SyllabusEngine.openFromHub(${e.grade}, '${e.sub.id}', '${e.ch.id}')">${isTe ? "చదువు" : "Study"}</button>
                    <button type="button" class="btn btn-outline btn-sm" onclick="SyllabusEngine.toggleChapterBookmark('${e.ch.id}')">★</button>
                  </div>
                </div>
              `;
            }).join("")
          : `<div class="syl-empty-card">${isTe ? "ఇంకా ఏ పాఠమూ బుక్‌మార్క్ చేయలేదు. ఏదైనా పాఠాన్ని తెరిచి '☆ బుక్‌మార్క్' పై నొక్కండి." : "No bookmarked lessons yet. Open any chapter and click '☆ Bookmark' to save it for revision."}</div>`;

        const topicEntries = Object.values(topicMap).map((rec) => {
          const found = allEntries.find((e) => e.ch.id === rec.chapterId);
          if (!found || !found.ch.topics || !found.ch.topics[rec.topicIdx]) return null;
          return { ...found, topicIdx: rec.topicIdx, topic: found.ch.topics[rec.topicIdx] };
        }).filter(Boolean);

        const topicListHTML = topicEntries.length
          ? topicEntries.map((te) => {
              const eLang = this.resolveChapterLang(te.ch, te.sub, lang);
              return `
                <div class="syl-hub-row">
                  <div>
                    <div class="syl-hub-meta">Class ${te.grade} • ${escapeHtml(this.getChTitle(te.ch, eLang))} • ${isTe ? `అంశం ${te.topicIdx + 1}` : `Topic ${te.topicIdx + 1}`}</div>
                    <strong>${escapeHtml(this.getTopicTitle(te.topic, eLang))}</strong>
                  </div>
                  <div class="syl-hub-actions">
                    <button type="button" class="btn btn-primary btn-sm" onclick="SyllabusEngine.openTopicFromHub(${te.grade}, '${te.sub.id}', '${te.ch.id}', ${te.topicIdx})">${isTe ? "చదువు" : "Open Topic"}</button>
                    <button type="button" class="btn btn-outline btn-sm" onclick="SyllabusEngine.toggleTopicBookmark('${te.ch.id}', ${te.topicIdx})">★</button>
                  </div>
                </div>
              `;
            }).join("")
          : "";

        return `
          <section class="syl-card syl-hub-panel" id="syl-hub-bookmarks-panel">
            <h3>★ ${isTe ? "బుక్‌మార్క్ చేసిన పాఠాలు & అంశాలు" : "Bookmarked Lessons & Topics for Quick Access"}</h3>
            <div class="syl-hub-grid">${listHTML}</div>
            ${topicListHTML ? `<h4 class="syl-subhead" style="margin-top:1.1rem;">📌 ${isTe ? "బుక్‌మార్క్ చేసిన అంశాలు" : "Saved Topic Bookmarks"}</h4><div class="syl-hub-grid">${topicListHTML}</div>` : ""}
          </section>
        `;
      }

      if (mode === "revision") {
        const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId) || (cls && cls.subjects[0]);
        const chList = sub ? sub.chapters.slice(0, 6) : [];
        const sLang = sub ? this.resolveSubjectLang(sub, this.selectedGrade, lang) : lang;
        const revCards = chList.map((c) => {
          const notes = this.getLocalizedRevisionNotes(c, sLang).slice(0, 2).map((n) => `<li>${escapeHtml(n)}</li>`).join("");
          return `
            <div class="syl-rev-mini-card">
              <h4>${escapeHtml(this.getChTitle(c, sLang))}</h4>
              <ul>${notes}</ul>
              <button type="button" class="btn btn-outline btn-sm" onclick="SyllabusEngine.openChapter('${c.id}')">${pickByLang(sLang, "Open Full Notes →", "పూర్తి పాఠం →", "पूरा पाठ खोलें →")}</button>
            </div>
          `;
        }).join("");
        return `
          <section class="syl-card syl-hub-panel" id="syl-hub-revision-panel">
            <h3>⚡ ${isTe ? "త్వరిత పునశ్చరణ & సూత్రాల బోర్డు" : "Quick Revision & Formulas Shelf"}</h3>
            <div class="syl-rev-grid">${revCards}</div>
          </section>
        `;
      }

      const history = this.getLearningHistory();
      const scoresMap = this.getTestScoresMap();
      const scoreKeys = Object.keys(scoresMap);
      const avgPct = scoreKeys.length
        ? Math.round(scoreKeys.reduce((acc, k) => acc + (scoresMap[k].pct || 0), 0) / scoreKeys.length)
        : 0;
      const rowsHTML = history.length
        ? history.slice(0, 12).map((h) => {
            const subObj = this.getSubject(h.grade, h.subjectId);
            const chObj = subObj ? this.getChapter(h.grade, h.subjectId, h.chapterId) : null;
            const eLang = chObj ? this.resolveChapterLang(chObj, subObj, lang) : lang;
            const titleText = chObj ? this.getChTitle(chObj, eLang) : (isTe ? h.titleTe : h.title);
            const subText = subObj ? this.getSubName(subObj, eLang) : (isTe ? h.subjectNameTe : h.subjectName);
            const scoreBadge = h.scoreMeta
              ? `<span class="syl-score-pill">${h.scoreMeta.score}/${h.scoreMeta.total} (${h.scoreMeta.pct}%)</span>`
              : `<span class="syl-sem-pill">${isTe ? "చదివిన పాఠం" : "Studied"}</span>`;
            return `
              <div class="syl-hub-row">
                <div>
                  <div class="syl-hub-meta">Class ${h.grade} • ${escapeHtml(subText)}</div>
                  <strong>${escapeHtml(titleText)}</strong>
                </div>
                <div class="syl-hub-actions">
                  ${scoreBadge}
                  <button type="button" class="btn btn-primary btn-sm" onclick="SyllabusEngine.openFromHub(${h.grade}, '${h.subjectId}', '${h.chapterId}')">${isTe ? "పునఃప్రారంభం" : "Open"}</button>
                </div>
              </div>
            `;
          }).join("")
        : `<div class="syl-empty-card">${isTe ? "మీరు చదివిన పాఠాలు మరియు పూర్తి చేసిన చాప్టర్ పరీక్ష స్కోర్లు ఇక్కడ కనిపిస్తాయి." : "Your studied chapters and Chapter Test scores will appear here automatically as you learn."}</div>`;

      return `
        <section class="syl-card syl-hub-panel" id="syl-hub-history-panel">
          <div class="syl-card-title-row">
            <h3>📜 ${isTe ? "విద్యార్థి అభ్యసన చరిత్ర & పరీక్ష స్కోర్లు" : "Student Learning History & Quiz Scores"}</h3>
            <span class="syl-count-pill">${isTe ? `సగటు స్కోరు: ${avgPct}% (${scoreKeys.length} పరీక్షలు)` : `Avg Score: ${avgPct}% (${scoreKeys.length} Tests)`}</span>
          </div>
          <div class="syl-hub-grid">${rowsHTML}</div>
        </section>
      `;
    },

    openFromHub(grade, subjectId, chapterId) {
      this.selectedGrade = this.clampGrade(grade);
      this.selectedSubjectId = subjectId;
      this.browserHubMode = "all";
      this.openChapter(chapterId);
    },

    openTopicFromHub(grade, subjectId, chapterId, topicIdx) {
      this.selectedGrade = this.clampGrade(grade);
      this.selectedSubjectId = subjectId;
      this.browserHubMode = "all";
      this.openChapter(chapterId);
      this.selectTopic(Number(topicIdx) || 0);
      setTimeout(() => {
        document.getElementById(`syl-topic-block-${Number(topicIdx) || 0}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    },

    buildChaptersPanelHTML(subject) {
      const lang = this.resolveSubjectLang(subject, this.selectedGrade);
      const st = this.getSubjectStats(subject);
      const cardsHTML = this.buildChapterCardsHTML(subject);
      const editionLabel = subject.verified
        ? pickByLang(lang, strictLangText(subject.edition, "en"), "అధికారిక పాఠ్యపుస్తకం", strictLangText(subject.editionHi || subject.edition, "hi"))
        : pickByLang(lang, "Content Verification Pending", "విషయ ధృవీకరణ పెండింగ్‌లో ఉంది", "विषय सत्यापन लंबित");

      return `
        <div class="syl-chapters-header">
          <div>
            <div class="syl-ch-sub-eyebrow">
              <span>${subject.icon} ${escapeHtml(this.getSubName(subject, lang))}</span>
              <span>•</span>
              <span>${escapeHtml(editionLabel)}</span>
              ${subject.verified
                ? ""
                : `<span class="syl-badge syl-badge-unverified">${pickByLang(lang, "⚠ Content Verification Pending", "⚠ విషయ ధృవీకరణ పెండింగ్", "⚠ विषय सत्यापन लंबित")}</span>`}
            </div>
            <h3>${escapeHtml(this.getSubBook(subject, lang))}</h3>
            <p>${pickByLang(lang, `${st.done} of ${st.total} chapters completed`, `${st.done} లో ${st.total} అధ్యాయాలు పూర్తయ్యాయి`, `${st.total} में से ${st.done} अध्याय पूर्ण`)}</p>
          </div>
          <div class="syl-search-wrap">
            <input type="search" class="syl-search-input" placeholder="${pickByLang(lang, "Search chapter or topic...", "అధ్యాయం లేదా అంశం వెతకండి...", "अध्याय या विषय खोजें...")}" value="${escapeHtml(this.chapterSearchQuery)}" oninput="SyllabusEngine.onSearchChapters(this.value)">
          </div>
        </div>
        <div class="syl-chapters-grid ${this.selectedGrade === 9 ? "c9-nine-grid" : ""}" id="syl-chapters-grid">${cardsHTML}</div>
      `;
    },

    buildChapterCardsHTML(subject) {
      const lang = this.resolveSubjectLang(subject, this.selectedGrade);
      const filtered = subject.chapters.filter((ch) => {
        if (!this.chapterSearchQuery) return true;
        const chLang = this.resolveChapterLang(ch, subject, lang);
        const hay = [
          this.getChTitle(ch, chLang),
          ch.semester,
          ...(ch.topics || []).map((t) => this.getTopicTitle(t, chLang))
        ]
          .join(" ")
          .toLowerCase();
        return hay.includes(this.chapterSearchQuery);
      });

      if (!filtered.length) {
        return `<div class="syl-empty-card">${pickByLang(lang, "No matching chapters found for your search.", "సరిపోయే అధ్యాయాలు కనుగొనబడలేదు.", "आपकी खोज से मिलता कोई अध्याय नहीं मिला।")}</div>`;
      }

      return filtered
        .map((ch) => {
          const chLang = this.resolveChapterLang(ch, subject, lang);
          const done = this.isChapterCompleted(ch.id);
          const bookmarked = this.isChapterBookmarked(ch.id);
          const semText = chLang === "hi"
            ? toHindiSemesterLabel(ch.semester)
            : chLang === "te"
              ? (ch.semester.includes("1") ? "సెమిస్టర్ 1" : ch.semester.includes("2") ? "సెమిస్టర్ 2" : "వార్షిక")
              : ch.semester;
          const topicPreview = (ch.topics || [])
            .slice(0, 2)
            .map((t) => `<li>${escapeHtml(this.getTopicTitle(t, chLang))}</li>`)
            .join("");

          if (this.selectedGrade === 9) {
            const numBadge = String(ch.number).padStart(2, "0");
            const topicIcon = this.getClass9TopicIcon(ch, subject);
            const rawDesc = this.getChapterIntro(ch, subject, chLang);
            const shortDesc = rawDesc.length > 125 ? rawDesc.slice(0, 122).trim() + "..." : rawDesc;
            return `
              <article class="syl-chapter-card c9-topic-card ${done ? "completed" : ""}" onclick="SyllabusEngine.openChapter('${ch.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();SyllabusEngine.openChapter('${ch.id}');}" role="button" tabindex="0">
                <div class="c9-card-top-row">
                  <div class="c9-card-num-group">
                    <span class="c9-num-badge">${numBadge}</span>
                    <span class="syl-ch-num">${pickByLang(chLang, `Chapter ${ch.number}`, `అధ్యాయం ${ch.number}`, `अध्याय ${ch.number}`)}</span>
                  </div>
                  <div class="syl-ch-badges">
                    ${bookmarked ? `<span class="syl-bookmark-pill" title="${pickByLang(chLang, "Bookmarked", "బుక్‌మార్క్ చేయబడింది", "बुकमार्क किया गया")}">★</span>` : ""}
                    <span class="syl-sem-pill">${escapeHtml(semText)}</span>
                    ${ch.verified ? "" : `<span class="syl-badge syl-badge-unverified">${pickByLang(chLang, "Content Verification Pending", "ధృవీకరణ పెండింగ్", "विषय सत्यापन लंबित")}</span>`}
                  </div>
                </div>
                <div class="c9-card-icon-row">
                  <div class="c9-card-icon" aria-hidden="true">${topicIcon}</div>
                  <h4 class="syl-ch-title">${escapeHtml(this.getChTitle(ch, chLang))}</h4>
                </div>
                <p class="c9-card-desc">${escapeHtml(shortDesc)}</p>
                <ul class="syl-ch-topic-preview">${topicPreview}</ul>
                <div class="syl-ch-card-footer c9-card-footer">
                  <button type="button" class="syl-done-toggle ${done ? "is-done" : ""}" onclick="SyllabusEngine.toggleChapterComplete('${ch.id}', event)">
                    ${done
                      ? pickByLang(chLang, "✓ Completed", "✓ పూర్తయింది", "✓ पूर्ण")
                      : pickByLang(chLang, "○ Mark Complete", "○ పూర్తిగా గుర్తించండి", "○ पूर्ण चिह्नित करें")}
                  </button>
                  <span class="c9-open-pill">
                    <span class="syl-open-link">${pickByLang(chLang, "Open Lesson", "పాఠం చదవండి", "पाठ खोलें")}</span>
                    <span class="c9-card-arrow-btn" aria-label="${escapeHtml(this.getChTitle(ch, chLang))}">→</span>
                  </span>
                </div>
              </article>
            `;
          }

          return `
            <article class="syl-chapter-card ${done ? "completed" : ""}" onclick="SyllabusEngine.openChapter('${ch.id}')">
              <div class="syl-ch-card-top">
                <span class="syl-ch-num">${pickByLang(chLang, `Chapter ${ch.number}`, `అధ్యాయం ${ch.number}`, `अध्याय ${ch.number}`)}</span>
                <div class="syl-ch-badges">
                  ${bookmarked ? `<span class="syl-bookmark-pill" title="${pickByLang(chLang, "Bookmarked", "బుక్‌మార్క్ చేయబడింది", "बुकमार्क किया गया")}">★</span>` : ""}
                  <span class="syl-sem-pill">${escapeHtml(semText)}</span>
                  ${ch.verified
                    ? ""
                    : `<span class="syl-badge syl-badge-unverified">${pickByLang(chLang, "Content Verification Pending", "ధృవీకరణ పెండింగ్", "विषय सत्यापन लंबित")}</span>`}
                </div>
              </div>
              <h4 class="syl-ch-title">${escapeHtml(this.getChTitle(ch, chLang))}</h4>
              <ul class="syl-ch-topic-preview">${topicPreview}</ul>
              <div class="syl-ch-card-footer">
                <button type="button" class="syl-done-toggle ${done ? "is-done" : ""}" onclick="SyllabusEngine.toggleChapterComplete('${ch.id}', event)">
                  ${done
                    ? pickByLang(chLang, "✓ Completed", "✓ పూర్తయింది", "✓ पूर्ण")
                    : pickByLang(chLang, "○ Mark Complete", "○ పూర్తిగా గుర్తించండి", "○ पूर्ण चिह्नित करें")}
                </button>
                <span class="syl-open-link">${pickByLang(chLang, "Open Chapter →", "పాఠం చదవండి →", "पाठ खोलें →")}</span>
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
      const effLang = this.resolveChapterLang(ch, sub, lang);
      const isTe = effLang === "te";
      const isHi = effLang === "hi";
      const label = item.sectionLabel || this.getChTitle(ch, effLang);
      const topics = ch.topics || [];
      const activeTopic = topics[this.activeTopicIndex] || topics[0];
      const concepts = activeTopic?.concepts || [];

      let matchedConcept = concepts[0] || null;
      for (const tp of topics) {
        for (const co of tp.concepts || []) {
          const coName = this.getConceptName(co, effLang);
          if (coName && label.toLowerCase().includes(coName.toLowerCase().slice(0, 8))) {
            matchedConcept = co;
            break;
          }
        }
      }

      const defs = this.getLocalizedDefinitions(ch, effLang);
      const defHint = defs[0] ? `${defs[0].term}: ${defs[0].definition}` : "";
      const simpleEx = matchedConcept ? this.getSimpleExample(matchedConcept, ch, effLang) : "";
      const realEx = matchedConcept ? this.getRealExample(matchedConcept, ch, effLang) : "";
      const exampleText = simpleEx && realEx && simpleEx !== realEx
        ? `${simpleEx} (${realEx})`
        : (simpleEx || realEx || pickByLang(effLang, "Connect this concept to an everyday example.", "పాఠ్యపుస్తక ఉదాహరణతో అర్థం చేసుకోండి.", "इस बिंदु को पाठ्यपुस्तक के सरल उदाहरण से जोड़कर समझें।"));

      const cleanSent = String(item.text || "").trim().replace(/\.$/, "");
      const explanation = isHi
        ? `सरल व्याख्या (${label}): "${cleanSent}" — इस पंक्ति के मुख्य भाव और भाषा नियम को ध्यान से समझें।${defHint ? " " + defHint : ""}`
        : isTe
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
        lang: this.resolveChapterLang(ch, sub),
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
        lang: this.resolveChapterLang(ch, sub),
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
        lang: this.resolveChapterLang(ch, sub),
        autoScroll: true,
        onSentenceChange: (idx, item) => {
          this.sentenceIndex = idx;
          if (item && item.text) this.c9ActiveBubbleText = item.text;
          this.markSectionVisited(ch.id, item?.sectionLabel || "reader");
          this.onVoicePlaybackStateChange(item);
        },
        onComplete: () => {
          this.sentenceAutoPlaying = false;
          this.sentenceIndex = 0;
          this.c9ActiveBubbleText = "";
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
      this.c9HeroPlaying = false;
      this.c9ActiveBubbleText = "";
      if (this.sentenceAutoTimer) {
        clearTimeout(this.sentenceAutoTimer);
        this.sentenceAutoTimer = null;
      }
      if (typeof VoiceAssistant !== "undefined" && VoiceAssistant.stopSpeaking) {
        VoiceAssistant.stopSpeaking();
      }
      this.onVoicePlaybackStateChange();
      this.syncClass9RobotUI();
    },

    onVoicePlaybackStateChange(activeItem = null) {
      if (activeItem && activeItem.text) {
        this.c9ActiveBubbleText = activeItem.text;
      }
      this.syncClass9RobotUI();
      const box = document.getElementById("syl-sentence-reader-card");
      if (!box) return;
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, this.selectedChapterId);
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      if (!ch || !sub) return;
      const lang = this.resolveChapterLang(ch, sub);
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
        counterEl.textContent = pickByLang(
          lang,
          `Step ${safeIdx + 1} of ${list.length} (${progressPct}%)`,
          `దశ ${safeIdx + 1} / ${list.length} (${progressPct}%)`,
          `चरण ${safeIdx + 1} / ${list.length} (${progressPct}%)`
        );
      }

      const readerFill = document.getElementById("syl-reader-bar-fill");
      if (readerFill) readerFill.style.width = `${progressPct}%`;

      const statusPill = document.getElementById("syl-reader-status-pill");
      if (statusPill) {
        statusPill.textContent = isSpeaking
          ? (this.stepByStepMode
              ? pickByLang(lang, `👣 Reading Step ${safeIdx + 1}...`, `👣 దశ ${safeIdx + 1} చదువుతోంది...`, `👣 चरण ${safeIdx + 1} पढ़ रहा है...`)
              : pickByLang(lang, "🔊 Reading Aloud", "🔊 చదువుతోంది...", "🔊 पाठ पढ़ा जा रहा है..."))
          : isPaused
            ? pickByLang(lang, "⏸ Paused", "⏸ విరామం", "⏸ विराम")
            : this.stepWaitingNext
              ? pickByLang(lang, `✓ Step ${safeIdx + 1} done — click Next Step`, `✓ దశ ${safeIdx + 1} పూర్తయింది — తదుపరి దశ నొక్కండి`, `✓ चरण ${safeIdx + 1} पूर्ण — अगला चरण दबाएँ`)
              : pickByLang(lang, "Ready", "సిద్ధంగా ఉంది", "तैयार");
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
      const lang = this.resolveChapterLang(ch, sub);
      const list = this.getDomLessonParagraphItems(ch);

      if (!list.length) {
        box.innerHTML = `
          <div class="syl-card-title-row">
            <h3>🤖 ${pickByLang(lang, "AI Robot Tutor — Read Lesson Aloud", "AI రోబోట్ గురువు — పాఠం చదవడం", "एआई रोबोट शिक्षक — पाठ का सस्वर वाचन")}</h3>
            <button type="button" class="btn btn-primary btn-sm" onclick="SyllabusEngine.autoPlayAllSentences()">🔊 ${pickByLang(lang, "Read Aloud", "చదువు", "सस्वर पढ़ें")}</button>
          </div>
          <div class="syl-reader-empty" id="syl-reader-empty-msg">${lang === "hi" ? "पढ़ने के लिए विषय-वस्तु उपलब्ध नहीं है।" : "No content available to read."}</div>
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
            <h3>🤖 ${pickByLang(lang, "AI Robot Tutor — Interactive Lesson Teacher", "AI రోబోట్ గురువు — పూర్తి బోధనా రీడర్", "एआई रोबोट शिक्षक — संवादात्मक पाठ वाचक")}</h3>
            <div class="syl-muted-note" id="syl-reader-active-section">${escapeHtml(current.sectionLabel || this.getChTitle(ch, lang))}</div>
          </div>
          <div class="syl-reader-badges">
            <span class="syl-count-pill" id="syl-reader-progress-text">${pickByLang(lang, `Step ${this.sentenceIndex + 1} of ${list.length} (${progressPct}%)`, `దశ ${this.sentenceIndex + 1} / ${list.length} (${progressPct}%)`, `चरण ${this.sentenceIndex + 1} / ${list.length} (${progressPct}%)`)}</span>
            <span class="syl-count-pill" id="syl-reader-status-pill">${
              isSpeaking
                ? (this.stepByStepMode
                    ? pickByLang(lang, `👣 Reading Step ${this.sentenceIndex + 1}...`, `👣 దశ ${this.sentenceIndex + 1} చదువుతోంది...`, `👣 चरण ${this.sentenceIndex + 1} पढ़ रहा है...`)
                    : pickByLang(lang, "🔊 Reading Aloud", "🔊 చదువుతోంది...", "🔊 पाठ पढ़ा जा रहा है..."))
                : isPaused
                  ? pickByLang(lang, "⏸ Paused", "⏸ విరామం", "⏸ विराम")
                  : this.stepWaitingNext
                    ? pickByLang(lang, `✓ Step ${this.sentenceIndex + 1} done — click Next Step`, `✓ దశ ${this.sentenceIndex + 1} పూర్తయింది — తదుపరి దశ నొక్కండి`, `✓ चरण ${this.sentenceIndex + 1} पूर्ण — अगला चरण दबाएँ`)
                    : pickByLang(lang, "Ready", "సిద్ధంగా ఉంది", "तैयार")
            }</span>
          </div>
        </div>

        <div class="syl-reader-scope-row">
          <div class="syl-scope-pills" role="group" aria-label="Reading Scope">
            <button type="button" class="syl-scope-btn ${this.readerScope !== "topic" ? "active" : ""}" onclick="SyllabusEngine.setReaderScope('chapter')">
              📚 ${pickByLang(lang, "Full Chapter", "పూర్తి అధ్యాయం చదువు", "पूरा अध्याय")}
            </button>
            <button type="button" class="syl-scope-btn ${this.readerScope === "topic" ? "active" : ""}" onclick="SyllabusEngine.setReaderScope('topic')">
              🎯 ${pickByLang(lang, "Selected Topic Only", "ఎంచుకున్న అంశం మాత్రమే", "केवल चयनित विषय")}
            </button>
          </div>
          <div class="syl-scope-pills" role="group" aria-label="Reading Mode">
            <button type="button" class="syl-scope-btn ${!this.stepByStepMode ? "active" : ""}" onclick="SyllabusEngine.setStepByStepMode(false)">
              ▶ ${pickByLang(lang, "Auto Flow", "వరుసగా చదువు", "क्रम से पढ़ें")}
            </button>
            <button type="button" class="syl-scope-btn ${this.stepByStepMode ? "active" : ""}" id="btn-syl-step-mode" onclick="SyllabusEngine.setStepByStepMode(true)">
              👣 ${pickByLang(lang, "Step-by-Step", "దశలవారీగా (Step-by-Step)", "चरण-दर-चरण")}
            </button>
          </div>
          <div class="syl-progress-track syl-reader-track">
            <div class="syl-progress-fill" id="syl-reader-bar-fill" style="width:${progressPct}%"></div>
          </div>
        </div>

        <div class="syl-reader-two-grid">
          <div class="syl-reader-preview">
            <div class="syl-sent-lbl">📖 ${pickByLang(lang, "Currently Reading From Lesson", "ప్రస్తుతం చదువుతున్న వాక్యం", "पाठ से वर्तमान वाक्य")}</div>
            <p id="syl-reader-active-text">${escapeHtml(current.text)}</p>
          </div>
          <div class="syl-reader-explain-box" id="syl-reader-explain-box">
            <div class="syl-sent-lbl">💡 ${pickByLang(lang, "Simple Explanation & Concept Example", "సరళ వివరణ & ఉదాహరణ", "सरल व्याख्या और उदाहरण")}</div>
            <p id="syl-reader-explain-text">${escapeHtml(teachNote.explanation)}</p>
            <div class="syl-reader-ex-line"><strong>${pickByLang(lang, "Example:", "ఉదాహరణ:", "उदाहरण:")}</strong> <span id="syl-reader-example-text">${escapeHtml(teachNote.example)}</span></div>
          </div>
        </div>

        <div class="syl-reader-toolbar">
          <button type="button" class="btn btn-primary btn-sm" id="btn-syl-read-aloud" ${isSpeaking ? "disabled" : ""} onclick="SyllabusEngine.autoPlayAllSentences()">
            ▶ ${pickByLang(lang, "Play All", "ప్లే (Play All)", "सभी पढ़ें")}
          </button>
          <button type="button" class="btn btn-primary btn-sm" id="btn-syl-read-step" ${isSpeaking ? "disabled" : ""} onclick="SyllabusEngine.readCurrentStep()">
            👣 ${pickByLang(lang, "Read Step", "ఈ దశ చదువు", "यह चरण पढ़ें")}
          </button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-syl-next-step" ${this.sentenceIndex >= list.length - 1 ? "disabled" : ""} onclick="SyllabusEngine.nextStep()">
            ⏭ ${pickByLang(lang, "Next Step", "తదుపరి దశ", "अगला चरण")}
          </button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-syl-pause" ${!isSpeaking ? "disabled" : ""} onclick="SyllabusEngine.pauseReader()">
            ⏸ ${pickByLang(lang, "Pause", "విరామం (Pause)", "रोकें")}
          </button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-syl-resume" ${!isPaused ? "disabled" : ""} onclick="SyllabusEngine.resumeReader()">
            ▶ ${pickByLang(lang, "Resume", "కొనసాగించు (Resume)", "जारी रखें")}
          </button>
          <button type="button" class="btn btn-danger btn-sm" id="btn-syl-stop" ${(!isSpeaking && !isPaused) ? "disabled" : ""} onclick="SyllabusEngine.stopSentenceAutoPlay()">
            ⏹ ${pickByLang(lang, "Stop", "ఆపు (Stop)", "बंद करें")}
          </button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-syl-repeat" onclick="SyllabusEngine.repeatCurrentParagraph()">
            🔁 ${pickByLang(lang, "Repeat", "మళ్ళీ చదువు (Repeat)", "दोहराएँ")}
          </button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-syl-restart" onclick="SyllabusEngine.restartReader()">
            ⏮ ${pickByLang(lang, "Restart", "మొదటి నుండి (Restart)", "शुरू से")}
          </button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-syl-prev" ${this.sentenceIndex <= 0 ? "disabled" : ""} onclick="SyllabusEngine.goToSentence(${this.sentenceIndex - 1})">
            ◀ ${pickByLang(lang, "Prev", "ముందు", "पिछला")}
          </button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-syl-next" ${this.sentenceIndex >= list.length - 1 ? "disabled" : ""} onclick="SyllabusEngine.goToSentence(${this.sentenceIndex + 1})">
            ${pickByLang(lang, "Next", "తర్వాత", "अगला")} ▶
          </button>
          <select class="syl-reader-select" id="syl-reader-gender" aria-label="AI Robot Voice" onchange="VoiceAssistant.setVoiceGender(this.value)">
            <option value="boy" ${gender !== "girl" ? "selected" : ""}>🎙️ ${pickByLang(lang, "Reference Teacher Voice", "గురువు సహజ స్వరం (Reference)", "शिक्षक की स्वाभाविक आवाज़")}</option>
            <option value="girl" ${gender === "girl" ? "selected" : ""}>👧 ${pickByLang(lang, "Girl Voice", "అమ్మాయి వాయిస్", "बालिका आवाज़")}</option>
          </select>
          <select class="syl-reader-select" id="syl-reader-speed" aria-label="Speaking Speed" onchange="VoiceAssistant.setRate(this.value)">
            <option value="0.68" ${rateVal === "0.68" ? "selected" : ""}>0.68x (${pickByLang(lang, "Extra Slow", "చాలా నెమ్మదిగా", "अति धीमी")})</option>
            <option value="0.72" ${rateVal === "0.72" ? "selected" : ""}>0.72x (${pickByLang(lang, "Slow & Clear", "నెమ్మదిగా & స్పష్టంగా", "धीमी एवं स्पष्ट")})</option>
            <option value="0.8" ${rateVal === "0.8" ? "selected" : ""}>0.8x (${pickByLang(lang, "Gentle", "మృదువుగా", "सौम्य")})</option>
            <option value="0.9" ${rateVal === "0.9" ? "selected" : ""}>0.9x</option>
            <option value="1.0" ${rateVal === "1" || rateVal === "1.0" ? "selected" : ""}>1.0x</option>
            <option value="1.2" ${rateVal === "1.2" ? "selected" : ""}>1.2x</option>
          </select>
        </div>

        <div class="syl-reader-all-wrap" id="syl-reader-all-paragraphs-wrap">
          <div class="syl-reader-all-head">
            <span>📜 ${pickByLang(lang, `All Lesson Paragraphs & Numbered Content (${list.length})`, `పాఠంలోని అన్ని పేరాలు & సంఖ్యలు (${list.length})`, `पाठ के सभी अनुच्छेद एवं क्रमांकित सामग्री (${list.length})`)}</span>
            <span class="syl-reader-all-hint">${pickByLang(lang, "Click any paragraph to read aloud", "ఏ పేరానైనా క్లిక్ చేసి వినండి", "सुनने के लिए किसी भी अनुच्छेद पर क्लिक करें")}</span>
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

      const lang = this.resolveChapterLang(ch, sub);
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
      const semText = lang === "hi"
        ? toHindiSemesterLabel(ch.semester)
        : isTe
          ? (ch.semester.includes("1") ? "సెమిస్టర్ 1" : ch.semester.includes("2") ? "సెమిస్టర్ 2" : "వార్షిక")
          : ch.semester;

      const unverifiedAlert = !ch.verified
        ? `<div class="syl-unverified-alert">
             ${pickByLang(
               lang,
               "<strong>⚠ Content Verification Pending:</strong> Exact official AP SCERT textbook chapter details for this unit have not yet been verified against the official textbook PDF.",
               "<strong>⚠ విషయ ధృవీకరణ పెండింగ్‌లో ఉంది:</strong> ఈ పాఠానికి అధికారిక పాఠ్యపుస్తక వివరాలు ఇంకా ధృవీకరించబడలేదు.",
               "<strong>⚠ विषय सत्यापन लंबित:</strong> इस इकाई के सटीक आधिकारिक एपी एससीईआरटी (AP SCERT) पाठ्यपुस्तक विवरणों का सत्यापन किया जाना अभी शेष है।"
             )}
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
            : (tp.subTopics || []).map((st) => `<span class="syl-subtopic-chip">${escapeHtml(strictLangText(st, lang))}</span>`);

          const conceptsHTML = (tp.concepts || [])
            .map(
              (co) => `
              <div class="syl-concept-box">
                <div class="syl-concept-head">
                  <h5>💡 ${escapeHtml(this.getConceptName(co, lang))}</h5>
                </div>
                <p class="syl-concept-exp">${escapeHtml(this.getConceptExp(co, ch, lang))}</p>
                ${co.diagramNote && (lang === "en" || lang === "hi") ? `<div class="syl-note-callout">🔬 ${escapeHtml(strictLangText(co.diagramNote, lang))}</div>` : ""}
                ${co.grammarNote && (lang === "en" || lang === "hi") ? `<div class="syl-note-callout">✍️ ${escapeHtml(strictLangText(co.grammarNote, lang))}</div>` : ""}
                <div class="syl-examples-grid">
                  <div class="syl-example-card syl-ex-simple">
                    <div class="syl-ex-label">✏️ ${pickByLang(lang, "Simple Example", "సరళమైన ఉదాహరణ", "सरल उदाहरण")}</div>
                    <p>${escapeHtml(this.getSimpleExample(co, ch, lang))}</p>
                  </div>
                  <div class="syl-example-card syl-ex-real">
                    <div class="syl-ex-label">🌍 ${pickByLang(lang, "Real-Life Application", "నిజ జీవిత ఉదాహరణ", "दैनिक जीवन में उपयोग")}</div>
                    <p>${escapeHtml(this.getRealExample(co, ch, lang))}</p>
                  </div>
                </div>
              </div>
            `
            )
            .join("");

          const isTopicBm = this.isTopicBookmarked(ch.id, idx);
          return `
            <div class="syl-topic-section ${idx === this.activeTopicIndex ? "highlighted" : ""}" id="syl-topic-block-${idx}">
              <div class="syl-topic-head">
                <div>
                  <span class="syl-topic-eyebrow">${pickByLang(lang, `Topic ${idx + 1}`, `అంశం ${idx + 1}`, `विषय ${idx + 1}`)}</span>
                  <h4>${escapeHtml(tpTitle)}</h4>
                </div>
                <div class="syl-topic-actions">
                  <button type="button" class="syl-topic-bm-btn ${isTopicBm ? "active" : ""}" onclick="SyllabusEngine.toggleTopicBookmark('${ch.id}', ${idx})">
                    ${isTopicBm
                      ? pickByLang(lang, "★ Saved Topic", "★ సేవ్ చేసిన అంశం", "★ सहेजा गया विषय")
                      : pickByLang(lang, "☆ Save Topic", "☆ అంశం సేవ్", "☆ विषय सहेजें")}
                  </button>
                  <button type="button" class="btn btn-primary btn-sm" onclick="SyllabusEngine.readSelectedTopic(${idx})">
                    🔊 ${pickByLang(lang, "Read Topic", "ఈ అంశాన్ని చదువు", "इस विषय को पढ़ें")}
                  </button>
                  <button type="button" class="btn btn-secondary btn-sm" onclick="SyllabusEngine.askAboutTopic(${idx})">
                    🤖 ${pickByLang(lang, "Explain Topic", "AI గురువును అడగండి", "एआई शिक्षक से समझें")}
                  </button>
                </div>
              </div>
              <div class="syl-subtopics-row">
                <span class="syl-subtopics-lbl">${pickByLang(lang, "Sub-Topics:", "ఉప-అంశాలు:", "उप-विषय:")}</span>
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
            <p class="syl-worked-problem"><strong>${pickByLang(lang, "Problem:", "సమస్య / కృత్యం:", "अभ्यास प्रश्न:")}</strong> ${escapeHtml(wk.problem)}</p>
            <ol class="syl-worked-steps">${(wk.steps || []).map((st) => `<li>${escapeHtml(st)}</li>`).join("")}</ol>
            <div class="syl-worked-answer"><strong>${pickByLang(lang, "Final Answer:", "చివరి సమాధానం:", "अंतिम उत्तर:")}</strong> ${escapeHtml(wk.finalAnswer)}</div>
          </article>
        `)
        .join("");
      const pointsHTML = this.getLocalizedPoints(ch, lang)
        .map((pt) => `<li>${escapeHtml(pt)}</li>`)
        .join("");
      const practiceHTML = this.getLocalizedPractice(ch, lang)
        .map((pq, i) => `<li><strong>${pickByLang(lang, `Q${i + 1}.`, `ప్రశ్న ${i + 1}.`, `प्रश्न ${i + 1}.`)}</strong> ${escapeHtml(pq)}</li>`)
        .join("");
      const revisionNotesHTML = this.getLocalizedRevisionNotes(ch, lang)
        .map((rn) => `<li>${escapeHtml(rn)}</li>`)
        .join("");
      const detailedParagraphsHTML = this.getLocalizedDetailedExplanation(ch, sub, lang)
        .map((dp) => `<p class="syl-detailed-p">${escapeHtml(dp)}</p>`)
        .join("");
      const domainModulesHTML = this.buildDomainModulesHTML(ch, sub, lang);
      const vocabularyHTML = this.buildVocabularySectionHTML(ch, sub, lang);
      const diagramHTML = this.renderChapterDiagramSVG(ch, sub, lang);
      const diffLabel = ch.difficultyBand
        ? pickByLang(
            lang,
            ch.difficultyBand,
            ch.difficultyBandTe || ch.difficultyBand,
            this.selectedGrade <= 8 ? "कक्षा 6–8 • विषय बोध एवं प्रयोग" : "कक्षा 9–10 • बोर्ड परीक्षा सन्नद्धता"
          )
        : "";
      const summaryParagraphsHTML = String(this.getChapterSummary(ch, sub, lang) || "")
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => {
          const colonIdx = p.indexOf(":");
          if (colonIdx > 2 && colonIdx < 80) {
            const lead = p.slice(0, colonIdx + 1);
            const rest = p.slice(colonIdx + 1).trim();
            return `<p class="syl-summary-p"><strong class="syl-sum-lead">${escapeHtml(lead)}</strong> ${escapeHtml(rest)}</p>`;
          }
          return `<p class="syl-summary-p">${escapeHtml(p)}</p>`;
        })
        .join("");
      const realAppsHTML = this.getLocalizedRealApplications(ch, sub, lang)
        .map((ap) => `<li>${escapeHtml(ap)}</li>`)
        .join("");
      const importantQHTML = this.getLocalizedImportantQuestions(ch, sub, lang)
        .map((iq) => `
          <div class="syl-iq-pill-row">
            <span class="syl-sem-pill">${escapeHtml(iq.type)}</span>
            <span>${escapeHtml(iq.q)}</span>
          </div>
        `)
        .join("");
      const longAnswersHTML = this.getLocalizedLongAnswers(ch, sub, lang)
        .map((la, lIdx) => `
          <div class="syl-la-card">
            <div class="syl-sa-q"><strong>${pickByLang(lang, `Long Answer Q${lIdx + 1}.`, `వ్యాసరూప ప్రశ్న ${lIdx + 1}.`, `दीर्घ उत्तरीय प्रश्न ${lIdx + 1}.`)}</strong> ${escapeHtml(la.question)}</div>
            <div class="syl-la-a">${escapeHtml(la.answer).replace(/\n/g, "<br>")}</div>
          </div>
        `)
        .join("");
      const practiceExHTML = this.getLocalizedPracticeExercises(ch, sub, lang)
        .map((pe, pIdx) => {
          const shown = Boolean(this.practiceSolutionShown[`${ch.id}-p-${pIdx}`]);
          return `
            <div class="syl-prac-ex-card">
              <div class="syl-sa-q"><strong>${pickByLang(lang, `Exercise ${pIdx + 1}.`, `అభ్యాసం ${pIdx + 1}.`, `अभ्यास ${pIdx + 1}.`)}</strong> ${escapeHtml(pe.q)}</div>
              <div class="syl-prac-hint">💡 <strong>${pickByLang(lang, "Hint:", "సూచన:", "संकेत:")}</strong> ${escapeHtml(pe.hint)}</div>
              <button type="button" class="btn btn-outline btn-sm" id="syl-prac-btn-${pIdx}" onclick="SyllabusEngine.togglePracticeSolution('${ch.id}', ${pIdx})">
                ${shown
                  ? pickByLang(lang, "Hide Solution & Hint", "సమాధానం దాచు", "समाधान छिपाएँ")
                  : pickByLang(lang, "Show Hint & Solution", "సూచన & సమాధానం చూడండి", "संकेत और समाधान देखें")}
              </button>
              <div class="syl-sa-a" id="syl-prac-sol-${pIdx}" ${shown ? "" : "hidden"}>
                <strong>${pickByLang(lang, "Solution & Explanation:", "సమాధానం & వివరణ:", "उत्तर एवं व्याख्या:")}</strong> ${escapeHtml(pe.sol)}
              </div>
            </div>
          `;
        })
        .join("");

      const shortAnswersHTML = this.getLocalizedShortAnswers(ch, sub, lang)
        .map((sa, idx) => {
          const shown = Boolean(this.revealedShortAnswers[`${ch.id}-${idx}`]);
          return `
            <div class="syl-sa-card">
              <div class="syl-sa-q"><strong>${pickByLang(lang, `Q${idx + 1}.`, `ప్రశ్న ${idx + 1}.`, `प्रश्न ${idx + 1}.`)}</strong> ${escapeHtml(sa.question)}</div>
              <button type="button" class="btn btn-outline btn-sm" id="syl-sa-btn-${idx}" onclick="SyllabusEngine.toggleShortAnswer('${ch.id}', ${idx})">
                ${shown
                  ? pickByLang(lang, "Hide Answer & Explanation", "సమాధానం దాచు", "उत्तर और व्याख्या छिपाएँ")
                  : pickByLang(lang, "Show Answer & Explanation", "సమాధానం & వివరణ చూడండి", "उत्तर और व्याख्या देखें")}
              </button>
              <div class="syl-sa-a" id="syl-sa-ans-${idx}" ${shown ? "" : "hidden"}>
                <div><strong>${pickByLang(lang, "Answer:", "సమాధానం:", "उत्तर:")}</strong> ${escapeHtml(sa.answer)}</div>
                ${sa.explanation ? `<div class="syl-sa-exp"><strong>${pickByLang(lang, "Explanation:", "వివరణ:", "व्याख्या:")}</strong> ${escapeHtml(sa.explanation)}</div>` : ""}
              </div>
            </div>
          `;
        })
        .join("");

      root.innerHTML = `
        <div class="syl-chapter-topbar">
          <div class="syl-breadcrumb">
            <button type="button" class="syl-crumb-btn" onclick="SyllabusEngine.backToChapters()">
              ← ${escapeHtml(pickByLang(lang, `Back to ${subName} Chapters`, `${subName} అధ్యాయాలు`, `${subName} अध्याय`))}
            </button>
            <span class="syl-crumb-sep">/</span>
            <span>${pickByLang(lang, `Class ${this.selectedGrade}`, `${this.selectedGrade}వ తరగతి`, `कक्षा ${this.selectedGrade}`)}</span>
            <span class="syl-crumb-sep">/</span>
            <span>${escapeHtml(semText)}</span>
          </div>
          <div class="syl-topbar-actions">
            <button type="button" class="syl-bookmark-btn ${bookmarked ? "active" : ""}" id="btn-syl-bookmark" onclick="SyllabusEngine.toggleChapterBookmark('${ch.id}')">
              ${bookmarked
                ? pickByLang(lang, "★ Bookmarked", "★ బుక్‌మార్క్ చేయబడింది", "★ बुकमार्क किया गया")
                : pickByLang(lang, "☆ Bookmark", "☆ బుక్‌మార్క్", "☆ बुकमार्क")}
            </button>
            <button type="button" class="syl-done-toggle ${done ? "is-done" : ""}" onclick="SyllabusEngine.toggleChapterComplete('${ch.id}')">
              ${done
                ? pickByLang(lang, "✓ Completed", "✓ అధ్యాయం పూర్తయింది", "✓ अध्याय पूर्ण")
                : pickByLang(lang, "○ Mark Complete", "○ పూర్తిగా గుర్తించండి", "○ पूर्ण चिह्नित करें")}
            </button>
            <button type="button" class="btn btn-outline btn-sm" ${hasPrev ? "" : "disabled"} onclick="SyllabusEngine.navigateAdjacentChapter(-1)">‹ ${pickByLang(lang, "Prev", "ముందు", "पिछला")}</button>
            <button type="button" class="btn btn-outline btn-sm" ${hasNext ? "" : "disabled"} onclick="SyllabusEngine.navigateAdjacentChapter(1)">${pickByLang(lang, "Next", "తర్వాత", "अगला")} ›</button>
          </div>
        </div>

        <div class="syl-chapter-hero">
          <div class="syl-board-pills">
            <span class="syl-pill-accent">📚 ${pickByLang(lang, `Official AP SCERT Curriculum • Class ${this.selectedGrade}`, `AP SCERT పాఠ్యపుస్తకం • ${this.selectedGrade}వ తరగతి`, `आधिकारिक एपी एससीईआरटी पाठ्यक्रम • कक्षा ${this.selectedGrade}`)}</span>
            <span class="syl-pill-neutral">${sub.icon} ${escapeHtml(subName)}</span>
            <span class="syl-pill-neutral">📖 ${pickByLang(lang, `Chapter ${ch.number}`, `అధ్యాయం ${ch.number}`, `अध्याय ${ch.number}`)}</span>
            ${diffLabel ? `<span class="syl-diff-badge">🎯 ${escapeHtml(diffLabel)}</span>` : ""}
            ${ch.verified
              ? ""
              : `<span class="syl-badge syl-badge-unverified">${pickByLang(lang, "⚠ Content Verification Pending", "⚠ విషయ ధృవీకరణ పెండింగ్", "⚠ विषय सत्यापन लंबित")}</span>`}
          </div>
          <h1>${escapeHtml(chTitle)}</h1>
          <div class="syl-ch-hero-alt">${escapeHtml(bookTitle)}</div>

          <div class="syl-reading-progress-wrap" aria-label="Reading progress">
            <div class="syl-reading-progress-head">
              <span id="syl-reading-progress-lbl">${pickByLang(lang, `Reading Progress: ${readPct}%`, `పఠన పురోగతి: ${readPct}%`, `पठन प्रगति: ${readPct}%`)}</span>
              <span>${pickByLang(lang, `${(ch.topics || []).length} Topics`, `${(ch.topics || []).length} అంశాలు`, `${(ch.topics || []).length} विषय`)}</span>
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
              <div class="syl-nav-panel-title">📑 ${pickByLang(lang, "Jump to Section", "పాఠం విభాగాలు", "पाठ के भाग")}</div>
              <div class="syl-sec-jump-list">
                <button type="button" onclick="SyllabusEngine.jumpToSection('syl-sec-intro', '${ch.id}')">📘 ${pickByLang(lang, "Introduction", "పరిచయం & లక్ష్యాలు", "परिचय एवं उद्देश्य")}</button>
                <button type="button" onclick="SyllabusEngine.jumpToSection('syl-sec-detailed', '${ch.id}')">📖 ${pickByLang(lang, "Detailed Explanation", "వివరణాత్మక పాఠం", "विस्तृत व्याख्या")}</button>
                ${vocabularyHTML ? `<button type="button" onclick="SyllabusEngine.jumpToSection('syl-sec-vocabulary', '${ch.id}')">🔤 ${pickByLang(lang, "Vocabulary & Words", "పదజాలం & అర్థాలు", "शब्दावली एवं अर्थ")}</button>` : ""}
                <button type="button" onclick="SyllabusEngine.jumpToSection('syl-sec-topics', '${ch.id}')">🧩 ${pickByLang(lang, "Topics & Concepts", "అంశాలు & వివరణలు", "विषय और व्याख्या")}</button>
                ${diagramHTML ? `<button type="button" onclick="SyllabusEngine.jumpToSection('syl-sec-diagram', '${ch.id}')">🖼️ ${pickByLang(lang, "Diagrams & Visuals", "చిత్రపటాలు & నమూనాలు", "चित्र एवं आरेख")}</button>` : ""}
                ${definitions.length ? `<button type="button" onclick="SyllabusEngine.jumpToSection('syl-sec-definitions', '${ch.id}')">📌 ${pickByLang(lang, "Definitions", "ముఖ్య నిర్వచనాలు", "प्रमुख परिभाषाएँ")}</button>` : ""}
                ${formulas.length ? `<button type="button" onclick="SyllabusEngine.jumpToSection('syl-sec-formulas', '${ch.id}')">🧮 ${pickByLang(lang, "Formulas", "సూత్రాలు", "मुख्य नियम")}</button>` : ""}
                ${workedExamples.length ? `<button type="button" onclick="SyllabusEngine.jumpToSection('syl-sec-worked', '${ch.id}')">✏️ ${pickByLang(lang, "Worked Examples", "దశలవారీ ఉదాహరణలు", "अभ्यास उदाहरण")}</button>` : ""}
                <button type="button" onclick="SyllabusEngine.jumpToSection('syl-sec-applications', '${ch.id}')">🌍 ${pickByLang(lang, "Real-Life Uses", "నిజ జీవిత ఉపయోగాలు", "व्यावहारिक उपयोग")}</button>
                <button type="button" onclick="SyllabusEngine.jumpToSection('syl-sec-exercises', '${ch.id}')">📝 ${pickByLang(lang, "Short & Long Q&A", "ప్రశ్నలు & జవాబులు", "अभ्यास प्रश्नोत्तर")}</button>
                <button type="button" onclick="SyllabusEngine.jumpToSection('syl-sec-chapter-test', '${ch.id}')">🏆 ${pickByLang(lang, "Chapter Test", "చాప్టర్ పరీక్ష", "अध्याय परीक्षा")}</button>
                <button type="button" onclick="SyllabusEngine.jumpToSection('syl-sec-revision', '${ch.id}')">⚡ ${pickByLang(lang, "Summary & Revision", "సారాంశం & పునశ్చరణ", "सारांश एवं दोहराव")}</button>
              </div>
              <div class="syl-nav-panel-divider"></div>
              <div class="syl-nav-panel-title">📚 ${escapeHtml(pickByLang(lang, `${subName} Chapters`, `${subName} అధ్యాయాలు`, `${subName} के अध्याय`))}</div>
              <div class="syl-nav-ch-list">${leftChapterListHTML}</div>
            </div>
          </nav>

          <div class="syl-chapter-main">
            <section class="syl-card" id="syl-sec-intro">
              <div class="syl-source-tag">📚 ${pickByLang(lang, "Textbook Curriculum Content • Overview", "పాఠ్యపుస్తక విభాగం • పరిచయం", "पाठ्यपुस्तक पाठ्यक्रम • परिचय")}</div>
              <h3>📘 ${pickByLang(lang, "Chapter Introduction & Learning Objectives", "పాఠం పరిచయం & అభ్యసన లక్ష్యాలు", "अध्याय परिचय एवं सीखने के उद्देश्य")}</h3>
              <p class="syl-intro-text">${escapeHtml(this.getChapterIntro(ch, sub, lang))}</p>
              <div class="syl-objectives-box">
                <h4>🎯 ${pickByLang(lang, "Learning Objectives", "అభ్యసన లక్ష్యాలు", "सीखने के उद्देश्य")}</h4>
                <ul>${objectivesHTML}</ul>
              </div>
            </section>

            <section class="syl-card syl-sentence-card" id="syl-sentence-reader-card"></section>

            <section class="syl-card syl-detailed-section" id="syl-sec-detailed">
              <h3>📖 ${pickByLang(lang, "Detailed Explanation & Subject Study Guide", "సమగ్ర పాఠ్య వివరణ & సబ్జెక్ట్ మార్గదర్శి", "विस्तृत व्याख्या एवं विषय अध्ययन मार्गदर्शिका")}</h3>
              ${detailedParagraphsHTML}
              ${domainModulesHTML}
            </section>

            ${vocabularyHTML}

            <section class="syl-card" id="syl-sec-topics">
              <div class="syl-card-title-row">
                <h3>🧩 ${pickByLang(lang, "Complete Chapter Content — Topics & Detailed Explanations", "పాఠ్యాంశాలు, ఉప-అంశాలు & సమగ్ర వివరణలు", "संपूर्ण अध्याय सामग्री — मुख्य विषय एवं विस्तृत व्याख्या")}</h3>
                <span class="syl-count-pill">${(ch.topics || []).length} ${pickByLang(lang, "Topics", "ప్రధాన అంశాలు", "मुख्य विषय")}</span>
              </div>
              <div class="syl-topics-nav">${topicsTabsHTML}</div>
              <div class="syl-topics-container">${allTopicsHTML}</div>
            </section>

            ${diagramHTML ? `
              <section class="syl-card" id="syl-sec-diagram">
                <h3>🖼️ ${pickByLang(lang, "Diagrams, Visual Charts & Concept Illustrations", "చిత్రపటాలు, రేఖాచిత్రాలు & దృశ్య నమూనాలు", "चित्र, आरेख एवं अवधारणा मानचित्र")}</h3>
                ${diagramHTML}
              </section>
            ` : ""}

            ${definitions.length ? `
              <section class="syl-card syl-definitions-section" id="syl-sec-definitions">
                <h3>📌 ${pickByLang(lang, "Important Definitions", "ముఖ్యమైన నిర్వచనాలు", "महत्वपूर्ण परिभाषाएँ एवं मुख्य बिंदु")}</h3>
                <div class="syl-def-grid">${definitionsHTML}</div>
              </section>
            ` : ""}

            ${formulas.length ? `
              <section class="syl-card syl-formulas-section" id="syl-sec-formulas">
                <h3>🧮 ${pickByLang(lang, "Formulas & Key Rules", "ముఖ్యమైన సూత్రాలు & నియమాలు", "प्रमुख नियम एवं सिद्धांत")}</h3>
                <div class="syl-formula-grid">${formulasHTML}</div>
              </section>
            ` : ""}

            ${workedExamples.length ? `
              <section class="syl-card syl-worked-section" id="syl-sec-worked">
                <h3>✏️ ${pickByLang(lang, "Step-by-Step Worked Examples", "దశలవారీ ఉదాహరణలు", "चरणबद्ध अभ्यास उदाहरण")}</h3>
                <div class="syl-worked-list">${workedHTML}</div>
              </section>
            ` : ""}

            ${realAppsHTML ? `
              <section class="syl-card" id="syl-sec-applications">
                <h3>🌍 ${pickByLang(lang, "Real-Life Applications", "నిజ జీవిత ఉపయోగాలు & అనువర్తనాలు", "दैनिक जीवन में व्यावहारिक उपयोग")}</h3>
                <ul class="syl-apps-list">${realAppsHTML}</ul>
              </section>
            ` : ""}

            <section class="syl-card syl-two-col" id="syl-sec-points">
              <div class="syl-points-panel">
                <h3>⭐ ${pickByLang(lang, "Important Points", "ముఖ్యమైన పాయింట్లు", "महत्वपूर्ण बिंदु")}</h3>
                <ul>${pointsHTML}</ul>
              </div>
              <div class="syl-practice-panel">
                <h3>✍️ ${pickByLang(lang, "Practice Questions", "అభ్యాస ప్రశ్నలు", "अभ्यास प्रश्न")}</h3>
                <ol>${practiceHTML}</ol>
              </div>
            </section>

            ${practiceExHTML ? `
              <section class="syl-card" id="syl-sec-practice">
                <h3>🛠️ ${pickByLang(lang, "Guided Practice Exercises & Step Solutions", "సూచనలు & పరిష్కారాలతో అభ్యాసాలు", "संकेत एवं हल सहित अभ्यास प्रश्न")}</h3>
                <div class="syl-sa-list">${practiceExHTML}</div>
              </section>
            ` : ""}

            <section class="syl-card" id="syl-mcq-section"></section>

            <section class="syl-card" id="syl-sec-exercises">
              <h3>📝 ${pickByLang(lang, "Important Questions, Short Answers & Long Answers", "ముఖ్య ప్రశ్నలు, లఘు & వ్యాసరూప సమాధానాలు", "महत्वपूर्ण प्रश्न, लघु और दीर्घ उत्तरीय प्रश्नोत्तर")}</h3>
              ${importantQHTML ? `<div class="syl-iq-box"><h4>🎯 ${pickByLang(lang, "High-Priority Exam Questions", "పరీక్షకు ముఖ్యమైన ప్రశ్నలు", "परीक्षा हेतु प्रमुख प्रश्न")}</h4>${importantQHTML}</div>` : ""}
              <h4 class="syl-subhead">🔹 ${pickByLang(lang, "Short Answer Questions (with Explanations)", "లఘు సమాధాన ప్రశ్నలు (వివరణలతో)", "लघु उत्तरीय प्रश्न एवं व्याख्या")}</h4>
              <div class="syl-sa-list">${shortAnswersHTML}</div>
              ${longAnswersHTML ? `<h4 class="syl-subhead" style="margin-top:1.25rem;">🔸 ${pickByLang(lang, "Long Answer Questions (Detailed Essay / Steps)", "వ్యాసరూప సమాధానాలు (వివరమైన దశలు)", "दीर्घ उत्तरीय प्रश्न एवं विस्तृत समाधान")}</h4><div class="syl-sa-list">${longAnswersHTML}</div>` : ""}
            </section>

            <section class="syl-card" id="syl-sec-chapter-test"></section>

            <section class="syl-card syl-summary-card syl-revision-card" id="syl-sec-revision">
              <h3>📌 ${pickByLang(lang, "Complete Chapter Summary & Learning Outcomes", "పాఠం సారాంశం — సంపూర్ణ పాఠ్య వివరాలు & ఫలితాలు", "अध्याय सारांश — संपूर्ण पाठ एवं सीखने के परिणाम")}</h3>
              <div class="syl-summary-stack">${summaryParagraphsHTML}</div>
              <div class="syl-revision-box">
                <h4>⚡ ${pickByLang(lang, "Quick Revision Notes", "త్వరిత పునశ్చరణ నోట్స్", "त्वरित दोहराव नोट्स")}</h4>
                <ul>${revisionNotesHTML}</ul>
              </div>
            </section>

            <div class="syl-chapter-footer-nav">
              <button type="button" class="btn btn-outline" ${hasPrev ? "" : "disabled"} onclick="SyllabusEngine.navigateAdjacentChapter(-1)">
                ← ${prevCh ? escapeHtml(this.getChTitle(prevCh, lang)) : pickByLang(lang, "Previous Chapter", "ముందు అధ్యాయం", "पिछला अध्याय")}
              </button>
              <button type="button" class="btn btn-outline" ${hasNext ? "" : "disabled"} onclick="SyllabusEngine.navigateAdjacentChapter(1)">
                ${nextCh ? escapeHtml(this.getChTitle(nextCh, lang)) : pickByLang(lang, "Next Chapter", "తర్వాత అధ్యాయం", "अगला अध्याय")} →
              </button>
            </div>
          </div>

          <aside class="syl-chapter-sidebar">
            <div class="syl-ai-card" id="syl-ai-assistant-card"></div>
            ${this.selectedGrade === 9 ? this.buildClass9RobotTutorHTML(sub, ch, this.getUILang()) : ""}
          </aside>
        </div>
        ${this.selectedGrade === 9 ? this.buildClass9BottomBarHTML(ch, sub, this.getUILang()) : ""}
      `;

      this.renderSentenceReader(ch, sub);
      this.renderMcqBlock(ch.id);
      this.renderChapterTestBlock(ch.id);
      this.renderAiAssistant(ch, sub);
      this.syncClass9RobotUI();
    },

    renderChapterTestBlock(chapterId) {
      const box = document.getElementById("syl-sec-chapter-test");
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, chapterId);
      if (!box || !ch || !sub) return;
      const lang = this.resolveChapterLang(ch, sub);
      const mcqs = this.getLocalizedMcqs(ch, sub, lang);
      const savedScore = this.getChapterTestScore(ch.id);
      const active = Boolean(this.chapterTestActive[ch.id]);
      const result = this.chapterTestResults[ch.id];
      const picks = this.chapterTestSelections[ch.id] || {};

      if (!active && !result) {
        const lastInfo = savedScore
          ? `<span class="syl-score-pill">${pickByLang(lang, `Best/Last Score: ${savedScore.score}/${savedScore.total} (${savedScore.pct}%)`, `చివరి స్కోరు: ${savedScore.score}/${savedScore.total} (${savedScore.pct}%)`, `अंतिम स्कोर: ${savedScore.score}/${savedScore.total} (${savedScore.pct}%)`)}</span>`
          : "";
        box.innerHTML = `
          <div class="syl-card-title-row">
            <div>
              <h3>🏆 ${pickByLang(lang, `Chapter ${ch.number} Evaluation Test`, `అధ్యాయం ${ch.number} మూల్యాంకన పరీక్ష`, `अध्याय ${ch.number} मूल्यांकन परीक्षा`)}</h3>
              <p class="syl-muted-note">${pickByLang(lang, `Attempt all ${mcqs.length} questions under exam rules and record your score to Learning History.`, `మొత్తం ${mcqs.length} ప్రశ్నలకు సమాధానం ఇచ్చి మీ స్కోరును అభ్యసన చరిత్రలో నమోదు చేయండి.`, `सभी ${mcqs.length} प्रश्नों के उत्तर देकर अपना परीक्षा स्कोर सहेजें।`)}</p>
            </div>
            <div class="syl-hub-actions">
              ${lastInfo}
              <button type="button" class="btn btn-primary" id="btn-start-chapter-test" onclick="SyllabusEngine.startChapterTest('${ch.id}')">
                📝 ${pickByLang(lang, "Start Chapter Test", "చాప్టర్ పరీక్ష ప్రారంభించు", "अध्याय परीक्षा शुरू करें")}
              </button>
            </div>
          </div>
        `;
        return;
      }

      const answeredCount = Object.keys(picks).length;
      const qsHTML = mcqs.map((m, qIdx) => {
        const sel = picks[qIdx];
        const opts = m.options.map((opt, oIdx) => {
          let cls = "syl-mcq-opt";
          if (result) {
            if (oIdx === m.correctIndex) cls += " correct";
            else if (sel === oIdx) cls += " wrong";
          } else if (sel === oIdx) {
            cls += " selected";
          }
          const letter = lang === "en" ? String.fromCharCode(65 + oIdx) : String(oIdx + 1);
          return `<button type="button" class="${cls}" ${result ? "disabled" : ""} onclick="SyllabusEngine.selectTestOption('${ch.id}', ${qIdx}, ${oIdx})">
            <span class="syl-opt-letter">${letter}</span>
            <span>${escapeHtml(opt)}</span>
          </button>`;
        }).join("");

        const expBlock = result
          ? `<div class="syl-mcq-fb ${sel === m.correctIndex ? "ok" : "bad"}">
               ${sel === m.correctIndex
                 ? pickByLang(lang, "✓ Correct!", "✓ సరైన సమాధానం!", "✓ सही उत्तर!")
                 : pickByLang(lang, "✗ Review Solution:", "✗ సరైన వివరణ:", "✗ सही व्याख्या:")} ${escapeHtml(m.explanation)}
             </div>`
          : "";

        return `
          <div class="syl-mcq-item">
            <div class="syl-mcq-q"><strong>${pickByLang(lang, `Test Q${qIdx + 1}.`, `పరీక్ష ప్రశ్న ${qIdx + 1}.`, `परीक्षा प्रश्न ${qIdx + 1}.`)}</strong> ${escapeHtml(m.question)}</div>
            <div class="syl-mcq-opts">${opts}</div>
            ${expBlock}
          </div>
        `;
      }).join("");

      const summaryBanner = result
        ? `<div class="syl-test-result-banner">
             <div>
               <strong>🏆 ${pickByLang(lang, `Result: ${result.score} / ${result.total} (${result.pct}%)`, `ఫలితం: ${result.score} / ${result.total} (${result.pct}%)`, `परिणाम: ${result.score} / ${result.total} (${result.pct}%)`)}</strong>
               <div class="syl-muted-note">${pickByLang(lang, `Saved to Quiz Scores & Learning History • Grade: ${result.gradeLetter}`, `మీ స్కోరు & అభ్యసన చరిత్రలో నమోదైంది`, `अंक और अध्ययन इतिहास में सहेजा गया`)}</div>
             </div>
             <button type="button" class="btn btn-outline btn-sm" onclick="SyllabusEngine.resetChapterTest('${ch.id}')">🔄 ${pickByLang(lang, "Retake Test", "మళ్ళీ రాయండి", "पुनः परीक्षा दें")}</button>
           </div>`
        : `<div class="syl-test-submit-bar">
             <span>${pickByLang(lang, `Answered ${answeredCount} of ${mcqs.length}`, `${mcqs.length} లో ${answeredCount} ఎంచుకున్నారు`, `${mcqs.length} में से ${answeredCount} चयनित`)}</span>
             <button type="button" class="btn btn-primary" id="btn-submit-chapter-test" onclick="SyllabusEngine.submitChapterTest('${ch.id}')">
               ✅ ${pickByLang(lang, "Submit Chapter Test", "పరీక్ష సమర్పించు", "परीक्षा जमा करें")}
             </button>
           </div>`;

      box.innerHTML = `
        <div class="syl-card-title-row">
          <h3>🏆 ${pickByLang(lang, `Chapter ${ch.number} Evaluation Test`, `అధ్యాయం ${ch.number} మూల్యాంకన పరీక్ష`, `अध्याय ${ch.number} मूल्यांकन परीक्षा`)}</h3>
          <span class="syl-count-pill">${mcqs.length} ${pickByLang(lang, "Questions", "ప్రశ్నలు", "प्रश्न")}</span>
        </div>
        ${summaryBanner}
        <div class="syl-mcq-list">${qsHTML}</div>
      `;
    },

    renderMcqBlock(chapterId) {
      const box = document.getElementById("syl-mcq-section");
      const sub = this.getSubject(this.selectedGrade, this.selectedSubjectId);
      const ch = this.getChapter(this.selectedGrade, this.selectedSubjectId, chapterId);
      if (!box || !ch || !sub) return;
      const lang = this.resolveChapterLang(ch, sub);
      const mcqs = this.getLocalizedMcqs(ch, sub, lang);

      if (!mcqs.length) {
        box.innerHTML = `
          <h3>✅ ${pickByLang(lang, "Multiple Choice Questions (MCQs)", "బహుళైచ్ఛిక ప్రశ్నలు", "बहुविकल्पीय प्रश्न")}</h3>
          <p class="syl-muted-note">${pickByLang(lang, "Content Verification Pending — MCQs will appear once this unit's official AP SCERT textbook content is verified.", "విషయ ధృవీకరణ పెండింగ్‌లో ఉంది — ఈ పాఠం ధృవీకరించిన తర్వాత ప్రశ్నలు అందుబాటులో ఉంటాయి.", "विषय सत्यापन लंबित — इस इकाई के आधिकारिक पाठ्यपुस्तक विवरण सत्यापित होने के बाद बहुविकल्पीय प्रश्न उपलब्ध होंगे।")}</p>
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
              const letter = lang === "en" ? String.fromCharCode(65 + oIdx) : String(oIdx + 1);
              return `<button type="button" class="${cls}" onclick="SyllabusEngine.selectMcqOption('${ch.id}', ${qIdx}, ${oIdx})">
                <span class="syl-opt-letter">${letter}</span>
                <span>${escapeHtml(opt)}</span>
              </button>`;
            })
            .join("");

          const feedback = hasPicked
            ? `<div class="syl-mcq-fb ${picked === mcq.correctIndex ? "ok" : "bad"}">
                 ${picked === mcq.correctIndex
                   ? pickByLang(lang, "✓ Correct!", "✓ సరియైన సమాధానం!", "✓ सही उत्तर!")
                   : pickByLang(lang, "✗ Not quite.", "✗ మరోసారి ప్రయత్నించండి.", "✗ फिर से प्रयास करें।")} ${escapeHtml(mcq.explanation)}
               </div>`
            : "";

          return `
            <div class="syl-mcq-item">
              <div class="syl-mcq-q"><strong>${pickByLang(lang, `Q${qIdx + 1}.`, `ప్రశ్న ${qIdx + 1}.`, `प्रश्न ${qIdx + 1}.`)}</strong> ${escapeHtml(mcq.question)}</div>
              <div class="syl-mcq-opts">${optsHTML}</div>
              ${feedback}
            </div>
          `;
        })
        .join("");

      box.innerHTML = `
        <div class="syl-card-title-row">
          <h3>✅ ${pickByLang(lang, "Multiple Choice Questions (MCQs)", "బహుళైచ్ఛిక ప్రశ్నలు", "बहुविकल्पीय प्रश्न")}</h3>
          <span class="syl-count-pill">${pickByLang(lang, `Score: ${correctCount} / ${mcqs.length}`, `స్కోరు: ${correctCount} / ${mcqs.length}`, `अंक: ${correctCount} / ${mcqs.length}`)}</span>
        </div>
        <div class="syl-mcq-list">${itemsHTML}</div>
      `;
    },

    renderAiAssistant(ch, sub) {
      const card = document.getElementById("syl-ai-assistant-card");
      if (!card || !ch || !sub) return;
      this.ensureChapterChatWelcome(ch);

      const lang = this.resolveChapterLang(ch, sub);
      const isTe = lang === "te";
      const isHi = lang === "hi";
      const topic = (ch.topics && ch.topics[this.activeTopicIndex]) || (ch.topics && ch.topics[0]);
      const msgs = this.aiChatsByChapter[ch.id] || [];
      const subName = this.getSubName(sub, lang);
      const tpTitle = topic ? this.getTopicTitle(topic, lang) : this.getChTitle(ch, lang);

      const msgsHTML = msgs
        .map((m, idx) => {
          const isUser = m.role === "user";
          const listenTxt = pickByLang(lang, "Listen", "వినండి", "सुनें");
          return `
            <div class="syl-ai-msg ${isUser ? "user" : "ai"}" data-msg-idx="${idx}">
              <div class="syl-ai-msg-text">${escapeHtml(m.text).replace(/\n/g, "<br>")}</div>
              ${!isUser
                ? `<button type="button" class="syl-ai-listen-btn" onclick="SyllabusEngine.speakAiReply(${idx})" title="${listenTxt}">🔊 ${listenTxt}</button>`
                : ""}
            </div>
          `;
        })
        .join("");

      const firstConcept = topic && topic.concepts && topic.concepts[0];
      const firstConceptName = firstConcept ? this.getConceptName(firstConcept, lang) : tpTitle;
      const defs = this.getLocalizedDefinitions(ch, lang);
      const formulas = this.getLocalizedFormulas(ch, lang);

      const quickPrompts = isHi
        ? [
            { label: `"${tpTitle}" सरल व्याख्या`, q: `"${tpTitle}" को सरल हिंदी शब्दों में समझाइए` },
            { label: "शब्दावली एवं शब्दार्थ", q: "इस पाठ की प्रमुख शब्दावली और शब्दार्थ बताइए" },
            { label: "आरेख के भाग", q: "इस पाठ के आरेख के प्रमुख भाग समझाइए" },
            ...(ch.poemModule || ch.hindiModule ? [{ label: "कविता / पाठ का भावार्थ", q: "इस कविता या पाठ का पूरा भावार्थ और संदेश बताइए" }] : []),
            ...(defs.length ? [{ label: "मुख्य परिभाषाएँ", q: "इस पाठ की महत्वपूर्ण परिभाषाएँ और शब्दार्थ बताइए" }] : []),
            { label: "महत्वपूर्ण बिंदु", q: "इस पाठ के प्रमुख परीक्षा बिंदु बताइए" },
            { label: "सारांश एवं अभ्यास प्रश्न", q: "इस विषय पर एक अभ्यास प्रश्न पूछिए" }
          ]
        : isTe
          ? [
              { label: `"${tpTitle}" ను సులభంగా వివరించండి`, q: `"${tpTitle}" ను సులభమైన భాషలో వివరించండి` },
              { label: "పదజాలం & అర్థాలు", q: "ఈ పాఠంలోని ముఖ్య పదజాలం మరియు అర్థాలు చెప్పండి" },
              { label: "చిత్రపట భాగాలు", q: "ఈ పాఠంలోని చిత్రపటం మరియు దాని భాగాలను వివరించండి" },
              ...(ch.poemModule || ch.proseModule ? [{ label: "పద్యం / పాఠం భావం", q: "ఈ పద్యం లేదా పాఠం పూర్తి భావం మరియు నీతిని చెప్పండి" }] : []),
              ...(ch.mathGuide ? [{ label: "సాధారణ తప్పులు", q: "ఈ గణిత పాఠంలో సాధారణ తప్పులను ఎలా నివారించాలి?" }] : []),
              ...(defs.length ? [{ label: "ముఖ్య నిర్వచనాలు", q: "ఈ పాఠంలోని ముఖ్యమైన నిర్వచనాలు చెప్పండి" }] : []),
              ...(formulas.length ? [{ label: "ముఖ్య సూత్రాలు", q: "ఈ పాఠంలోని ముఖ్యమైన సూత్రాలు చూపండి" }] : []),
              { label: "ముఖ్య పాయింట్లు", q: "ఈ పాఠంలోని ముఖ్యమైన పాయింట్లు చెప్పండి" },
              { label: "సారాంశం & క్విజ్", q: "ఈ అంశంపై ఒక ప్రశ్న అడగండి" }
            ]
          : [
              { label: `Explain "${tpTitle}" simply`, q: `Explain "${tpTitle}" in simple words` },
              { label: "Vocabulary Words", q: "Explain the vocabulary words and meanings in this chapter" },
              { label: "Explain Diagram Parts", q: "Explain the diagram and its labelled parts in this chapter" },
              ...(ch.poemModule || ch.proseModule ? [{ label: "Poem / Lesson Meaning", q: "Explain the poem or lesson full bhavam and moral" }] : []),
              ...(ch.mathGuide ? [{ label: "Common Math Mistakes", q: "What common mistakes should I avoid in this math chapter?" }] : []),
              { label: `Examples of ${firstConceptName}`, q: `Give simple and real-life examples for "${firstConceptName}"` },
              ...(defs.length ? [{ label: "Important Definitions", q: "What are the important definitions in this chapter?" }] : []),
              ...(formulas.length ? [{ label: "Key Formulas & Rules", q: "Show the key formulas for this chapter" }] : []),
              { label: "Important Exam Points", q: "What are the important points in this chapter?" },
              { label: "Topic Practice Question", q: "Ask me a quick practice question" }
            ];

      const isFixedTe = this.isFixedTeluguChapter(ch, sub);
      const langControlHTML = isHi
        ? `<div class="syl-ai-lang-switch" role="group" aria-label="Language"><span class="syl-lang-pill active">हिन्दी (अनिवार्य)</span></div>`
        : isFixedTe
          ? `<div class="syl-ai-lang-switch" role="group" aria-label="Language"><span class="syl-lang-pill active">తెలుగు (తప్పనిసరి)</span></div>`
          : `<div class="syl-ai-lang-switch" role="group" aria-label="Language">
            <button type="button" class="syl-lang-pill ${!isTe ? "active" : ""}" onclick="SyllabusEngine.setAiLanguage('en')">English</button>
            <button type="button" class="syl-lang-pill ${isTe ? "active" : ""}" onclick="SyllabusEngine.setAiLanguage('te')">తెలుగు</button>
          </div>`;

      card.innerHTML = `
        <div class="syl-ai-header">
          <div class="syl-ai-title-wrap">
            <span class="syl-ai-bot-badge">🤖</span>
            <div>
              <h4>${pickByLang(lang, "Chapter AI Assistant", "పాఠం సహాయకుడు", "अध्याय एआई सहायक")}</h4>
              <div class="syl-ai-ctx">
                ${pickByLang(
                  lang,
                  `Class ${this.selectedGrade} • ${escapeHtml(subName)} • Ch ${ch.number}`,
                  `${this.selectedGrade}వ తరగతి • ${escapeHtml(subName)} • అధ్యాయం ${ch.number}`,
                  `कक्षा ${this.selectedGrade} • ${escapeHtml(subName)} • अध्याय ${ch.number}`
                )}
              </div>
            </div>
          </div>
          ${langControlHTML}
        </div>

        <div class="syl-ai-topic-ctx">
          🤖 <span>${pickByLang(lang, "Additional AI Tutor Explanation", "అదనపు AI గురువు వివరణ", "अतिरिक्त एआई शिक्षक सहायता")}</span> •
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
          <input type="text" id="syl-ai-input" class="syl-ai-input" placeholder="${pickByLang(lang, "Ask a question about this topic...", "ఈ అంశంపై సందేహం అడగండి...", "इस विषय के बारे में प्रश्न पूछें...")}" autocomplete="off">
          <button type="submit" class="btn btn-primary btn-sm">${pickByLang(lang, "Ask", "పంపు", "पूछें")}</button>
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
