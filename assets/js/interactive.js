/* ==========================================================================
   ClearSkin — Interactive Widgets: Quiz, Myth Challenge, Checklist, Filters,
   FAQ Accordions, Skin Type Helper, Downloads & Contact Form
   ========================================================================== */

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    initFilterGroups();
    initAccordions();
    initSkinTypeChecker();
    initKnowledgeQuiz();
    initMythChallenge();
    initHabitChecklist();
    initGlossaryAndIngredients();
    initDownloads();
    initContactForm();
  });

  // 1. Generic Filter Buttons (Types of Acne, Myths vs Facts)
  function initFilterGroups() {
    document.querySelectorAll("[data-filter-group]").forEach((bar) => {
      const targetId = bar.dataset.filterGroup;
      const container = document.getElementById(targetId);
      if (!container) return;

      bar.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          bar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          const filter = btn.dataset.filter;
          container.querySelectorAll("[data-category]").forEach((card) => {
            const cats = card.dataset.category.split(" ");
            card.style.display = (filter === "all" || cats.includes(filter)) ? "" : "none";
          });
        });
      });
    });
  }

  // 2. FAQ Accordions
  function initAccordions() {
    const faqRoot = document.getElementById("faqAccordionList");
    if (faqRoot && window.ClearSkinData) {
      faqRoot.innerHTML = window.ClearSkinData.faqs.map((item, idx) => `
        <div class="accordion-item ${idx === 0 ? "open" : ""}">
          <button type="button" class="accordion-trigger" aria-expanded="${idx === 0 ? "true" : "false"}">
            <span>${item.q}</span>
            <svg class="accordion-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M6 9l6 6 6-6"/></svg>
          </button>
          <div class="accordion-panel">${item.a}</div>
        </div>`).join("");
    }

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest(".accordion-trigger");
      if (!trigger) return;
      const item = trigger.closest(".accordion-item");
      if (!item) return;
      const open = item.classList.toggle("open");
      trigger.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // 3. Skin Type Educational Self-Check (skin-types.html)
  function initSkinTypeChecker() {
    const form = document.getElementById("skinTypeForm");
    const resultBox = document.getElementById("skinTypeResult");
    if (!form || !resultBox) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const feel = form.querySelector('input[name="feel"]:checked')?.value;
      const tzone = form.querySelector('input[name="tzone"]:checked')?.value;
      const react = form.querySelector('input[name="react"]:checked')?.value;

      if (!feel || !tzone || !react) {
        resultBox.innerHTML = `<div class="callout callout-info"><div><strong>Please select an option for all three questions</strong> to see an educational summary.</div></div>`;
        return;
      }

      let profile = "Combination Skin";
      let tip = "Your responses suggest oilier T-zone areas paired with balanced or drier cheeks. Gentle foaming or gel cleansing with targeted lightweight moisturizing works well.";

      if (react === "often") {
        profile = "Sensitive / Reactive Skin";
        tip = "Your skin appears easily irritated by fragrance or strong actives. Prioritize fragrance-free, gentle cleansers, ceramide moisturizers, and introduce one mild active slowly.";
      } else if (feel === "tight" && tzone === "matte") {
        profile = "Dry Skin";
        tip = "Your skin tends to feel tight after cleansing with minimal shine. Cream cleansers and barrier-supporting moisturizers help prevent dryness and flaking.";
      } else if (feel === "greasy" && tzone === "allover") {
        profile = "Oily / Acne-Prone Skin";
        tip = "Your skin produces noticeable sebum across the face. Choose oil-free, non-comedogenic gel moisturizers and avoid harsh stripping cleansers that trigger rebound irritation.";
      }

      resultBox.innerHTML = `
        <div class="callout callout-success">
          <div>
            <h4>Educational Profile: ${profile}</h4>
            <p>${tip}</p>
            <p style="font-size:0.84rem;margin-top:6px;"><em>Note: This tool provides general skin-type education, not a clinical diagnosis.</em> <a href="skincare-guide.html">Explore Skincare Guide &rarr;</a></p>
          </div>
        </div>`;
    });
  }

  // 4. Interactive Acne Knowledge Quiz (awareness-zone.html)
  function initKnowledgeQuiz() {
    const root = document.getElementById("knowledgeQuizApp");
    if (!root || !window.ClearSkinData) return;

    const questions = window.ClearSkinData.quizQuestions;
    let current = 0;
    let score = 0;
    let answered = false;

    function renderQuestion() {
      answered = false;
      const item = questions[current];
      const pct = Math.round((current / questions.length) * 100);

      root.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <span class="tag">Question ${current + 1} of ${questions.length}</span>
          <span style="font-weight:600;color:var(--purple-primary);font-size:0.9rem;">Score: ${score} / ${questions.length}</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <h3 style="margin-bottom:16px;">${item.q}</h3>
        <div id="quizOptions">
          ${item.options.map((opt, i) => `
            <button type="button" class="quiz-option" data-idx="${i}">
              <span style="width:26px;height:26px;border-radius:50%;background:var(--lavender-soft);color:var(--purple-deep);display:grid;place-items:center;font-weight:700;font-size:0.82rem;flex-shrink:0;">${String.fromCharCode(65 + i)}</span>
              <span>${opt}</span>
            </button>`).join("")}
        </div>
        <div id="quizFeedback" style="margin-top:12px;"></div>
        <div style="display:flex;justify-content:flex-end;margin-top:16px;">
          <button type="button" id="quizNextBtn" class="btn btn-primary" style="display:none;">
            ${current === questions.length - 1 ? "See Final Score" : "Next Question →"}
          </button>
        </div>`;

      root.querySelectorAll(".quiz-option").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          const chosen = Number(btn.dataset.idx);
          const correctIdx = item.answer;
          const feedback = document.getElementById("quizFeedback");
          const nextBtn = document.getElementById("quizNextBtn");

          root.querySelectorAll(".quiz-option").forEach((b, idx) => {
            b.disabled = true;
            if (idx === correctIdx) b.classList.add("correct");
            else if (idx === chosen) b.classList.add("wrong");
          });

          if (chosen === correctIdx) {
            score++;
            feedback.innerHTML = `<div class="callout callout-success"><div><strong>Correct!</strong> ${item.explanation}</div></div>`;
          } else {
            feedback.innerHTML = `<div class="callout callout-alert"><div><strong>Not quite.</strong> ${item.explanation}</div></div>`;
          }

          if (nextBtn) nextBtn.style.display = "inline-flex";
        });
      });

      const nextBtn = document.getElementById("quizNextBtn");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          current++;
          if (current < questions.length) renderQuestion();
          else renderResult();
        });
      }
    }

    function renderResult() {
      const pct = Math.round((score / questions.length) * 100);
      let badge = "Skin Health Learner";
      let summary = "Great start! Revisit our Understanding Acne and Myths vs Facts pages to strengthen your skin literacy.";
      if (pct >= 80) {
        badge = "Evidence-Based Skin Champion";
        summary = "Excellent work! You have a strong grasp of acne biology, gentle skincare habits, and when to consult a dermatologist.";
      } else if (pct >= 50) {
        badge = "Growing Skin Advocate";
        summary = "Solid foundation! Reviewing the Skincare Guide and Types of Acne pages will sharpen the finer details.";
      }

      root.innerHTML = `
        <div class="progress-track"><div class="progress-fill" style="width:100%"></div></div>
        <div style="text-align:center;padding:14px 8px;">
          <span class="eyebrow-pill pill-sage">${badge}</span>
          <h2 style="margin:8px 0;">You Scored ${score} / ${questions.length} (${pct}%)</h2>
          <p style="max-width:56ch;margin:0 auto 22px;">${summary}</p>
          <div style="display:flex;justify-content:center;flex-wrap:wrap;gap:12px;">
            <button type="button" id="restartQuizBtn" class="btn btn-primary">Retake Quiz</button>
            <a href="myths-vs-facts.html" class="btn btn-secondary">Review Myths vs Facts</a>
            <a href="resources.html" class="btn btn-sage">Explore Resources</a>
          </div>
        </div>`;

      document.getElementById("restartQuizBtn")?.addEventListener("click", () => {
        current = 0;
        score = 0;
        renderQuestion();
      });
    }

    renderQuestion();
  }

  // 5. Myth-or-Fact Rapid Challenge (awareness-zone.html)
  function initMythChallenge() {
    const root = document.getElementById("mythChallengeApp");
    if (!root || !window.ClearSkinData) return;

    const list = window.ClearSkinData.mythChallenges;
    let idx = 0;
    let hits = 0;

    function render() {
      if (idx >= list.length) {
        root.innerHTML = `
          <div style="text-align:center;padding:12px;">
            <h3>Myth Challenge Complete: ${hits} / ${list.length} Correct!</h3>
            <p>Want to dive deeper into common misconceptions?</p>
            <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
              <button type="button" id="resetMythBtn" class="btn btn-primary btn-sm">Play Again</button>
              <a href="myths-vs-facts.html" class="btn btn-secondary btn-sm">Full Myths vs Facts Page</a>
            </div>
          </div>`;
        document.getElementById("resetMythBtn")?.addEventListener("click", () => {
          idx = 0;
          hits = 0;
          render();
        });
        return;
      }

      const item = list[idx];
      root.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <span class="tag">Statement ${idx + 1} of ${list.length}</span>
          <span style="font-size:0.86rem;font-weight:600;color:var(--purple-primary);">Score: ${hits}</span>
        </div>
        <p style="font-size:1.05rem;font-weight:600;color:var(--charcoal);margin-bottom:16px;">"${item.statement}"</p>
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:12px;">
          <button type="button" class="btn btn-secondary myth-choice" data-choice="myth">It's a Myth</button>
          <button type="button" class="btn btn-sage myth-choice" data-choice="fact">It's a Fact</button>
        </div>
        <div id="mythChallengeFeedback"></div>`;

      root.querySelectorAll(".myth-choice").forEach((btn) => {
        btn.addEventListener("click", () => {
          const pickedMyth = btn.dataset.choice === "myth";
          const correct = pickedMyth === item.isMyth;
          if (correct) hits++;
          root.querySelectorAll(".myth-choice").forEach((b) => (b.disabled = true));
          const fb = document.getElementById("mythChallengeFeedback");
          fb.innerHTML = `
            <div class="callout ${correct ? "callout-success" : "callout-alert"}">
              <div>
                <strong>${correct ? "Spot on!" : "Good try!"}</strong> ${item.reason}
                <div style="margin-top:10px;"><button type="button" id="nextMythBtn" class="btn btn-primary btn-sm">${idx === list.length - 1 ? "Finish Challenge" : "Next Statement →"}</button></div>
              </div>
            </div>`;
          document.getElementById("nextMythBtn")?.addEventListener("click", () => {
            idx++;
            render();
          });
        });
      });
    }

    render();
  }

  // 6. Skincare Habit Checklist with localStorage Persistence (awareness-zone.html)
  function initHabitChecklist() {
    const root = document.getElementById("habitChecklistApp");
    if (!root || !window.ClearSkinData) return;

    const items = window.ClearSkinData.checklistItems;
    const STORAGE_KEY = "clearskin_checklist_v1";
    let saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");

    function render() {
      const checkedCount = items.filter((it) => saved[it.id]).length;
      const pct = Math.round((checkedCount / items.length) * 100);

      root.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <strong>${checkedCount} of ${items.length} healthy habits checked (${pct}%)</strong>
          </div>
          <div style="display:flex;gap:8px;">
            <button type="button" id="resetChecklistBtn" class="btn btn-secondary btn-sm">Reset</button>
            <button type="button" id="printChecklistBtn" class="btn btn-sage btn-sm">Print Checklist</button>
          </div>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div>
          ${items.map((it) => `
            <label class="checklist-item ${saved[it.id] ? "checked" : ""}">
              <input type="checkbox" data-check-id="${it.id}" ${saved[it.id] ? "checked" : ""}>
              <div>
                <span class="tag" style="margin-right:6px;">${it.category}</span>
                <span>${it.text}</span>
              </div>
            </label>`).join("")}
        </div>`;

      root.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
        cb.addEventListener("change", () => {
          saved[cb.dataset.checkId] = cb.checked;
          localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
          render();
        });
      });

      document.getElementById("resetChecklistBtn")?.addEventListener("click", () => {
        saved = {};
        localStorage.removeItem(STORAGE_KEY);
        render();
      });

      document.getElementById("printChecklistBtn")?.addEventListener("click", () => {
        window.print();
      });
    }

    render();
  }

  // 7. Resources Page: Ingredient Library & Glossary Search/Filter
  function initGlossaryAndIngredients() {
    const ingGrid = document.getElementById("ingredientLibraryGrid");
    const ingSearch = document.getElementById("ingredientFilterInput");
    if (ingGrid && window.ClearSkinData) {
      const renderIngredients = (term = "") => {
        const q = term.trim().toLowerCase();
        const filtered = window.ClearSkinData.ingredients.filter((i) =>
          i.name.toLowerCase().includes(q) || i.role.toLowerCase().includes(q) || i.benefit.toLowerCase().includes(q)
        );
        ingGrid.innerHTML = filtered.length
          ? filtered.map((i) => `
            <article class="card">
              <span class="tag" style="margin-bottom:10px;">${i.role}</span>
              <h3>${i.name}</h3>
              <p>${i.benefit}</p>
              <p style="font-size:0.84rem;background:var(--cream);padding:10px 12px;border-radius:10px;margin-bottom:0;"><strong>Usage Note:</strong> ${i.note}</p>
            </article>`).join("")
          : `<p>No ingredients matched "${term}".</p>`;
      };
      renderIngredients();
      ingSearch?.addEventListener("input", (e) => renderIngredients(e.target.value));
    }

    const glossList = document.getElementById("glossaryList");
    const glossSearch = document.getElementById("glossaryFilterInput");
    if (glossList && window.ClearSkinData) {
      const renderGlossary = (term = "") => {
        const q = term.trim().toLowerCase();
        const filtered = window.ClearSkinData.glossary.filter((g) =>
          g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q)
        );
        glossList.innerHTML = filtered.length
          ? filtered.map((g) => `
            <div class="card" style="padding:18px 20px;">
              <h4 style="color:var(--purple-primary);margin-bottom:6px;">${g.term}</h4>
              <p style="margin-bottom:0;font-size:0.94rem;">${g.def}</p>
            </div>`).join("")
          : `<p>No glossary terms matched "${term}".</p>`;
      };
      renderGlossary();
      glossSearch?.addEventListener("input", (e) => renderGlossary(e.target.value));
    }
  }

  // 8. Real Client-Side Downloadable Educational Guides (resources.html)
  function initDownloads() {
    const guides = {
      "routine-guide": {
        filename: "ClearSkin-Daily-Routine-Guide.txt",
        content: `CLEARSKIN — DAILY SKINCARE ROUTINE REFERENCE GUIDE
==================================================
Educational Resource (Inspired by AAD & NHS Public Guidance)

MORNING ROUTINE (AM)
1. Gentle Cleanser: Lukewarm water + mild, fragrance-free cleanser. Pat dry.
2. Moisturizer: Lightweight, oil-free, non-comedogenic formula.
3. Broad-Spectrum Sunscreen: SPF 30+ daily to protect skin and prevent dark marks.

EVENING ROUTINE (PM)
1. Cleanse: Remove sunscreen, sweat, and makeup thoroughly.
2. Single Targeted Step (if recommended): e.g., salicylic acid, benzoyl peroxide, or adapalene (pea-sized).
3. Barrier Moisturizer: Apply generously if skin feels dry.

DOs & DON'Ts
+ Give gentle routines 6-12 weeks to show visible progress.
- Avoid picking, popping, harsh scrubs, or toothpaste hacks.
- See a dermatologist for painful nodules, cysts, or scarring.

Disclaimer: Educational only; not personal medical advice.`
      },
      "myths-poster": {
        filename: "ClearSkin-Myths-vs-Facts-Summary.txt",
        content: `CLEARSKIN — MYTHS VS FACTS AWARENESS SHEET
=========================================
1. MYTH: Dirty skin causes acne.
   FACT: Acne begins beneath the surface from sebum, dead skin cells, C. acnes bacteria, and inflammation.
2. MYTH: Popping pimples makes them vanish faster.
   FACT: Squeezing pushes inflammation deeper and increases dark marks and scarring risk.
3. MYTH: Sunscreen always clogs acne-prone pores.
   FACT: Non-comedogenic, oil-free SPF 30+ protects healing skin without clogging pores.
4. MYTH: Acne only affects teens.
   FACT: Adult acne is common and often linked to hormonal shifts and stress.`
      },
      "derm-prep": {
        filename: "ClearSkin-Dermatologist-Visit-Checklist.txt",
        content: `CLEARSKIN — PREPARING FOR YOUR DERMATOLOGIST VISIT
==================================================
Before your appointment, jot down:
[ ] How long breakouts have lasted and where they appear most (jawline, cheeks, back).
[ ] Every cleanser, serum, sunscreen, and OTC product you currently use.
[ ] Any medications or supplements you take.
[ ] Whether breakouts leave dark marks, scars, or feel deep and painful.
[ ] Questions about realistic timelines (typically 6-12 weeks) and gentle barrier care.`
      }
    };

    document.querySelectorAll("[data-download-guide]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.downloadGuide;
        const guide = guides[key];
        if (!guide) return;
        const blob = new Blob([guide.content], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = guide.filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      });
    });
  }

  // 9. Contact & Feedback Form (about.html)
  function initContactForm() {
    const form = document.getElementById("contactFeedbackForm");
    const status = document.getElementById("contactFormStatus");
    if (!form || !status) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.querySelector("#contactName")?.value.trim();
      const email = form.querySelector("#contactEmail")?.value.trim();
      const topic = form.querySelector("#contactTopic")?.value;
      const msg = form.querySelector("#contactMessage")?.value.trim();

      if (!name || !email || !msg) {
        status.innerHTML = `<div class="callout callout-alert"><div>Please complete your name, email address, and message before submitting.</div></div>`;
        return;
      }

      status.innerHTML = `
        <div class="callout callout-success">
          <div>
            <h4>Thank you, ${name}!</h4>
            <p>Your feedback regarding <strong>${topic}</strong> has been recorded locally for demonstration. Remember: ClearSkin cannot provide personal medical diagnoses—please contact a licensed dermatologist for clinical advice.</p>
          </div>
        </div>`;
      form.reset();
    });
  }
})();
