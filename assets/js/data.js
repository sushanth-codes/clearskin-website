/* ==========================================================================
   ClearSkin — Educational Data, Search Index, Quiz, Checklist & Glossary
   Credible sources cited: AAD, NHS, MedlinePlus, NIAMS
   ========================================================================== */

window.ClearSkinData = {
  navItems: [
    {
      id: "home",
      label: "Home",
      href: "index.html",
      icon: "home",
      section: "Core Education"
    },
    {
      id: "understanding",
      label: "Understanding Acne",
      href: "understanding-acne.html",
      icon: "book",
      section: "Core Education",
      children: [
        { label: "What Is Acne?", href: "understanding-acne.html#what-is-acne" },
        { label: "How Acne Develops", href: "understanding-acne.html#how-it-develops" },
        { label: "Causes & Triggers", href: "understanding-acne.html#causes-triggers" },
        { label: "Hormonal Role", href: "understanding-acne.html#hormonal-role" }
      ]
    },
    {
      id: "types",
      label: "Types of Acne",
      href: "types-of-acne.html",
      icon: "grid",
      section: "Core Education",
      children: [
        { label: "Non-Inflammatory (Comedones)", href: "types-of-acne.html#non-inflammatory" },
        { label: "Inflammatory Acne", href: "types-of-acne.html#inflammatory" },
        { label: "Nodules & Cystic Acne", href: "types-of-acne.html#severe-acne" },
        { label: "Severity Levels", href: "types-of-acne.html#severity-levels" }
      ]
    },
    {
      id: "skin-types",
      label: "Skin Types & Conditions",
      href: "skin-types.html",
      icon: "face",
      section: "Core Education",
      children: [
        { label: "5 Skin Types Overview", href: "skin-types.html#five-skin-types" },
        { label: "Identify Your Skin Type", href: "skin-types.html#identify-skin" },
        { label: "Acne vs Marks vs Scars", href: "skin-types.html#marks-vs-scars" }
      ]
    },
    {
      id: "skincare",
      label: "Skincare Guide",
      href: "skincare-guide.html",
      icon: "bottle",
      section: "Daily Care & Habits",
      children: [
        { label: "Morning Routine (AM)", href: "skincare-guide.html#am-routine" },
        { label: "Night Routine (PM)", href: "skincare-guide.html#pm-routine" },
        { label: "Key Ingredients", href: "skincare-guide.html#key-ingredients" },
        { label: "Common Mistakes", href: "skincare-guide.html#common-mistakes" }
      ]
    },
    {
      id: "lifestyle",
      label: "Lifestyle & Diet",
      href: "lifestyle-diet.html",
      icon: "apple",
      section: "Daily Care & Habits",
      children: [
        { label: "Food & Glycemic Index", href: "lifestyle-diet.html#food-acne" },
        { label: "Sleep & Stress", href: "lifestyle-diet.html#sleep-stress" },
        { label: "Exercise & Sweat", href: "lifestyle-diet.html#exercise-habits" },
        { label: "Daily Hygiene Habits", href: "lifestyle-diet.html#daily-habits" }
      ]
    },
    {
      id: "myths",
      label: "Myths vs Facts",
      href: "myths-vs-facts.html",
      icon: "scale",
      section: "Evidence & Help"
    },
    {
      id: "treatments",
      label: "Treatments & Help",
      href: "treatments.html",
      icon: "medical",
      section: "Evidence & Help",
      children: [
        { label: "OTC Options Overview", href: "treatments.html#otc-options" },
        { label: "Prescription Pathways", href: "treatments.html#prescription-options" },
        { label: "Clinical Procedures", href: "treatments.html#procedures" },
        { label: "When to See a Dermatologist", href: "treatments.html#when-to-see" }
      ]
    },
    {
      id: "awareness",
      label: "Awareness Zone",
      href: "awareness-zone.html",
      icon: "quiz",
      section: "Interactive & Reference",
      children: [
        { label: "Acne Knowledge Quiz", href: "awareness-zone.html#knowledge-quiz" },
        { label: "Myth-or-Fact Challenge", href: "awareness-zone.html#myth-challenge" },
        { label: "Skincare Habit Checklist", href: "awareness-zone.html#habit-checklist" },
        { label: "FAQ Accordions", href: "awareness-zone.html#faq-section" }
      ]
    },
    {
      id: "resources",
      label: "Resources",
      href: "resources.html",
      icon: "download",
      section: "Interactive & Reference",
      children: [
        { label: "Downloadable Guides", href: "resources.html#downloads" },
        { label: "Ingredient Library", href: "resources.html#ingredient-library" },
        { label: "Acne Glossary (A-Z)", href: "resources.html#glossary" },
        { label: "Medical References", href: "resources.html#references" }
      ]
    },
    {
      id: "about",
      label: "About Us & Contact",
      href: "about.html",
      icon: "info",
      section: "Interactive & Reference"
    }
  ],

  searchIndex: [
    { title: "What Is Acne?", page: "Understanding Acne", url: "understanding-acne.html#what-is-acne", snippet: "Common pilosebaceous follicle condition involving sebum, dead cells, and inflammation." },
    { title: "How Acne Develops (4 Factors)", page: "Understanding Acne", url: "understanding-acne.html#how-it-develops", snippet: "Excess sebum, follicular hyperkeratinization, Cutibacterium acnes, and inflammation." },
    { title: "Hormonal Role & Triggers", page: "Understanding Acne", url: "understanding-acne.html#hormonal-role", snippet: "Androgens, puberty, menstrual cycles, stress cortisol, and friction triggers." },
    { title: "Whiteheads & Blackheads (Comedones)", page: "Types of Acne", url: "types-of-acne.html#non-inflammatory", snippet: "Non-inflammatory closed and open comedones formed by oil and dead skin." },
    { title: "Papules & Pustules", page: "Types of Acne", url: "types-of-acne.html#inflammatory", snippet: "Inflamed red bumps and pus-filled lesions on the skin surface." },
    { title: "Nodules & Cystic Acne", page: "Types of Acne", url: "types-of-acne.html#severe-acne", snippet: "Deep, tender lesions with higher scarring risk that warrant dermatologist evaluation." },
    { title: "Oily, Dry, Combination & Sensitive Skin", page: "Skin Types & Conditions", url: "skin-types.html#five-skin-types", snippet: "Understand sebum balance, barrier sensitivity, and acne-prone tendencies." },
    { title: "Acne vs Acne Marks (PIE/PIH) vs Scars", page: "Skin Types & Conditions", url: "skin-types.html#marks-vs-scars", snippet: "Difference between flat post-acne discoloration and structural depressed/raised scars." },
    { title: "Morning & Night Skincare Routine", page: "Skincare Guide", url: "skincare-guide.html#am-routine", snippet: "Gentle cleansing, non-comedogenic moisturizing, daily broad-spectrum SPF 30+, and targeted PM care." },
    { title: "Salicylic Acid, Benzoyl Peroxide & Retinoids", page: "Skincare Guide", url: "skincare-guide.html#key-ingredients", snippet: "Evidence-based OTC active ingredients and how they support clearer pores." },
    { title: "Common Skincare Mistakes", page: "Skincare Guide", url: "skincare-guide.html#common-mistakes", snippet: "Over-washing, harsh scrubs, picking lesions, and skipping sunscreen." },
    { title: "Diet, High-Glycemic Foods & Dairy", page: "Lifestyle & Diet", url: "lifestyle-diet.html#food-acne", snippet: "What clinical research says about blood sugar spikes, dairy, and balanced nutrition." },
    { title: "Sleep, Stress & Exercise Habits", page: "Lifestyle & Diet", url: "lifestyle-diet.html#sleep-stress", snippet: "Cortisol impact on sebum, post-workout cleansing, and pillowcase hygiene." },
    { title: "Myths vs Evidence-Based Facts", page: "Myths vs Facts", url: "myths-vs-facts.html", snippet: "Debunking dirty skin, toothpaste spot hacks, sun tanning, and chocolate myths." },
    { title: "OTC vs Prescription Acne Treatments", page: "Treatments & Help", url: "treatments.html#otc-options", snippet: "Educational overview of benzoyl peroxide, adapalene, topical/oral options, and clinic care." },
    { title: "When to See a Dermatologist", page: "Treatments & Help", url: "treatments.html#when-to-see", snippet: "Painful nodules, scarring, emotional distress, or lack of progress after 8-12 weeks." },
    { title: "Interactive Acne Knowledge Quiz", page: "Awareness Zone", url: "awareness-zone.html#knowledge-quiz", snippet: "Test your understanding with 10 dermatologist-aligned multiple-choice questions." },
    { title: "Skincare Habit Checklist", page: "Awareness Zone", url: "awareness-zone.html#habit-checklist", snippet: "Track healthy daily AM/PM and lifestyle habits with saved progress." },
    { title: "Frequently Asked Questions (FAQs)", page: "Awareness Zone", url: "awareness-zone.html#faq-section", snippet: "Answers on timelines, purging vs irritation, makeup, and teenager/adult acne." },
    { title: "Ingredient Library & Acne Glossary", page: "Resources", url: "resources.html#ingredient-library", snippet: "Searchable guide to dermatological terms, comedogenicity, and key ingredients." },
    { title: "Medical References & Disclaimer", page: "About Us & Contact", url: "about.html", snippet: "Mission, AAD/NHS/MedlinePlus editorial references, and educational disclaimer." }
  ],

  quizQuestions: [
    {
      q: "What are the four main biological factors involved in acne formation according to dermatology guidelines?",
      options: [
        "Poor hygiene, eating chocolate, cold weather, and dry towels",
        "Excess sebum, clogged pores (dead skin cells), C. acnes bacteria, and inflammation",
        "Vitamin C deficiency, drinking coffee, and wearing cotton shirts",
        "Sweating during exercise and washing with lukewarm water"
      ],
      answer: 1,
      explanation: "AAD and MedlinePlus explain that acne develops when hair follicles become blocked by sebum (oil) and dead skin cells, followed by Cutibacterium acnes overgrowth and inflammation."
    },
    {
      q: "Why do blackheads look dark on the surface of the skin?",
      options: [
        "Trapped dirt and pollution inside the pore",
        "Overuse of dark-colored moisturizers",
        "Melanin and sebum oxidizing when exposed to air in an open pore",
        "Bruising beneath the epidermis"
      ],
      answer: 2,
      explanation: "A blackhead is an open comedone. Its dark color comes from oxidation of melanin and lipid debris exposed to oxygen—not dirt."
    },
    {
      q: "Which type of acne lesion is deep, firm, painful, and carries a high risk of scarring?",
      options: [
        "Closed comedone (whitehead)",
        "Open comedone (blackhead)",
        "Nodule or cystic acne",
        "Sebaceous filament"
      ],
      answer: 2,
      explanation: "Nodules and cysts form deep within the dermis and cause significant inflammation. NHS and AAD advise consulting a dermatologist early to reduce scarring risk."
    },
    {
      q: "How long do evidence-based topical skincare routines typically take before showing visible improvement?",
      options: [
        "24 to 48 hours",
        "3 to 5 days",
        "6 to 12 weeks of consistent use",
        "Exactly 2 years"
      ],
      answer: 2,
      explanation: "Skin cell turnover and follicle normalization take time. Clinical guidance notes it usually takes 6 to 12 weeks to evaluate whether an acne routine is helping."
    },
    {
      q: "What is the main difference between post-inflammatory hyperpigmentation (PIH) and an acne scar?",
      options: [
        "PIH is a flat color change that gradually fades; a true scar alters skin texture (indented or raised)",
        "PIH is permanent while scars vanish in one week",
        "Scars only appear on dry skin, whereas PIH only appears on oily skin",
        "There is no difference; both terms mean the same thing"
      ],
      answer: 0,
      explanation: "Post-acne marks (red PIE or brown PIH) are flat discoloration left after inflammation heals, while true scars involve collagen damage creating indentations or raised tissue."
    },
    {
      q: "Why should people with acne-prone skin still use moisturizer and daily sunscreen?",
      options: [
        "Moisturizer cures cystic acne overnight",
        "Supporting the skin barrier prevents irritation, and broad-spectrum SPF 30+ prevents dark marks from worsening",
        "Sunscreen closes pores permanently",
        "Only dry skin needs sunscreen; acne-prone skin does not"
      ],
      answer: 1,
      explanation: "Non-comedogenic moisturizers protect the barrier from drying acne actives, and UV exposure darkens post-inflammatory marks and increases sun sensitivity with retinoids."
    },
    {
      q: "What does research suggest about diet and acne?",
      options: [
        "High-glycemic foods and certain dairy products may trigger breakouts in some individuals",
        "Drinking water eliminates all hormonal acne within days",
        "Touching a greasy food causes instant cystic acne",
        "Fruits and vegetables clog facial pores"
      ],
      answer: 0,
      explanation: "AAD notes evidence linking high-glycemic-index diets (rapid blood sugar spikes) and skim milk with increased acne severity in susceptible people."
    },
    {
      q: "What happens when you squeeze or pop a deep inflammatory pimple?",
      options: [
        "It heals twice as fast with zero marks",
        "Bacteria and debris can be pushed deeper, worsening inflammation, post-acne marks, and scarring",
        "It prevents nearby pores from ever clogging",
        "It removes the sebaceous gland completely"
      ],
      answer: 1,
      explanation: "Popping can rupture the follicle wall beneath the skin, spreading inflammation and raising the risk of persistent dark spots and permanent scarring."
    },
    {
      q: "Which ingredient works primarily by releasing oxygen inside pores to reduce C. acnes bacteria?",
      options: [
        "Hyaluronic acid",
        "Benzoyl peroxide",
        "Petrolatum",
        "Physical apricot scrub"
      ],
      answer: 1,
      explanation: "Benzoyl peroxide introduces oxygen into the follicle, reducing acne-associated bacteria without causing antibiotic resistance."
    },
    {
      q: "When is it strongly recommended to consult a healthcare provider or dermatologist?",
      options: [
        "Only if you have never had a single blackhead",
        "When acne is painful, nodular/cystic, leaving scars, or causing emotional distress",
        "Only after trying 15 harsh scrubs at home",
        "Dermatologists do not treat acne"
      ],
      answer: 1,
      explanation: "AAD and NHS recommend seeing a doctor or dermatologist for deep painful lesions, scarring, widespread breakouts, emotional impact, or acne unresponsive to gentle OTC care."
    }
  ],

  mythChallenges: [
    { statement: "Scrubbing your face vigorously 4 times a day clears acne faster.", isMyth: true, reason: "Myth! Over-washing strips your protective skin barrier, triggers irritation, and can worsen inflammation." },
    { statement: "Non-comedogenic products are formulated to avoid clogging pores.", isMyth: false, reason: "Fact! Choosing non-comedogenic, oil-free cleansers, moisturizers, and sunscreens helps reduce pore blockage." },
    { statement: "Dabbing household toothpaste on a pimple is a safe dermatologist-approved spot care.", isMyth: true, reason: "Myth! Toothpaste contains menthol, baking soda, and surfactants that can burn and irritate skin." },
    { statement: "Stress can worsen breakouts by influencing hormones like cortisol.", isMyth: false, reason: "Fact! Stress elevates cortisol and inflammatory mediators that can stimulate sebaceous glands." },
    { statement: "Acne only affects teenagers and disappears permanently at age 20.", isMyth: true, reason: "Myth! Adult acne is very common, especially among women due to hormonal fluctuations." },
    { statement: "Sunscreen helps prevent post-acne dark spots from becoming darker.", isMyth: false, reason: "Fact! UV rays stimulate pigment production; broad-spectrum SPF 30+ helps fade marks evenly." }
  ],

  checklistItems: [
    { id: "c1", category: "Morning", text: "Wash gently with lukewarm water and a mild, non-stripping cleanser (no harsh scrubbing)." },
    { id: "c2", category: "Morning", text: "Apply a lightweight, non-comedogenic moisturizer to protect the skin barrier." },
    { id: "c3", category: "Morning", text: "Finish with broad-spectrum SPF 30+ sunscreen (especially if using retinoids or acids)." },
    { id: "c4", category: "Evening", text: "Remove sunscreen and makeup thoroughly before bed using a gentle cleanser." },
    { id: "c5", category: "Evening", text: "Keep active steps simple—avoid layering multiple irritating acids at the same time." },
    { id: "c6", category: "Habits", text: "Keep hands off your face—avoid picking, popping, or resting your chin in your palms." },
    { id: "c7", category: "Habits", text: "Change pillowcases every 3–5 days and wipe down phone screens regularly." },
    { id: "c8", category: "Lifestyle", text: "Rinse sweat gently after workouts and wear breathable, non-restrictive fabrics." }
  ],

  faqs: [
    {
      q: "Is acne caused by dirty skin?",
      a: "No. According to the NHS and AAD, most biological reactions causing acne happen beneath the skin surface inside the hair follicle. Washing gently twice a day is enough; harsh scrubbing actually irritates skin."
    },
    {
      q: "What is the difference between skin purging and irritation?",
      a: "When starting exfoliating ingredients like retinoids or salicylic acid, temporary 'purging' can bring existing micro-comedones to the surface in usual breakout zones for 4–6 weeks. True irritation shows up as burning, stinging, peeling, or breakouts in unusual areas—if that happens, pause and consult a professional."
    },
    {
      q: "Can I wear makeup if I have acne-prone skin?",
      a: "Yes. Look for lightweight, oil-free, fragrance-free, and non-comedogenic formulas, clean brushes weekly, and always remove makeup gently before sleeping."
    },
    {
      q: "Why do I get breakouts along my jawline and chin?",
      a: "Adult breakouts concentrated around the lower face and jawline are often linked to cyclical hormonal fluctuations or friction (chin straps, phone contact, resting hands). A dermatologist can evaluate hormonal contributors."
    },
    {
      q: "Should I pop a whitehead if it looks ready?",
      a: "Dermatologists strongly advise against squeezing pimples. Even gentle squeezing can force bacteria deeper, prolong redness, and trigger lasting dark marks or indented scars."
    },
    {
      q: "Does drinking water cure acne?",
      a: "Staying hydrated supports overall health and skin barrier function, which is great—but hydration alone cannot stop hormonal sebum production or follicular clogging."
    }
  ],

  ingredients: [
    { name: "Salicylic Acid (BHA)", role: "Oil-Soluble Exfoliant", benefit: "Penetrates inside sebum-filled pores to help dissolve dead skin buildup and reduce blackheads/whiteheads.", note: "Commonly found at 0.5%–2% in OTC cleansers and leave-on liquids." },
    { name: "Benzoyl Peroxide", role: "Antimicrobial / Keratolytic", benefit: "Reduces acne-causing bacteria without causing bacterial resistance and helps calm inflamed bumps.", note: "Can bleach dark towels and fabrics; lower strengths (2.5%–5%) are often as effective with less dryness." },
    { name: "Adapalene (Topical Retinoid)", role: "Cell Turnover Regulator", benefit: "Normalizes skin cell shedding inside the follicle to prevent new comedones from forming.", note: "Use a pea-sized amount at night and pair with daily SPF 30+ sunscreen." },
    { name: "Niacinamide (Vitamin B3)", role: "Barrier & Tone Support", benefit: "Helps soothe redness, support ceramide production, and visibly balance surface oiliness.", note: "Well-tolerated by sensitive skin at 2%–5% concentrations." },
    { name: "Azelaic Acid", role: "Multi-Tasking Calming Acid", benefit: "Gently unclogs pores, calms redness, and helps fade post-inflammatory hyperpigmentation marks.", note: "Often recommended for sensitive skin and post-acne dark spots." },
    { name: "Ceramides & Hyaluronic Acid", role: "Hydration & Barrier Repair", benefit: "Replenishes moisture lost from drying acne treatments without feeling heavy or greasy.", note: "Essential companion ingredients in non-comedogenic moisturizers." }
  ],

  glossary: [
    { term: "Androgens", def: "Hormones (present in all sexes) that stimulate sebaceous glands to grow and produce more sebum, especially during puberty or hormonal shifts." },
    { term: "Comedone", def: "A clogged hair follicle. Open comedones are blackheads; closed comedones are whiteheads." },
    { term: "Cutibacterium acnes (C. acnes)", def: "A normal skin bacterium that lives in hair follicles; when trapped with excess sebum, it multiplies and triggers inflammation." },
    { term: "Non-Comedogenic", def: "A product tested or formulated to be unlikely to clog pores." },
    { term: "Papule", def: "A small, solid, inflamed pink or red bump on the skin without a visible pus center." },
    { term: "Post-Inflammatory Erythema (PIE)", def: "Flat pink or red marks left behind after an inflamed pimple heals, common in lighter skin tones." },
    { term: "Post-Inflammatory Hyperpigmentation (PIH)", def: "Flat brown or dark spots left after inflammation heals due to excess melanin, common in medium to deeper skin tones." },
    { term: "Pustule", def: "An inflamed bump containing visible white or yellow pus at the center." },
    { term: "Sebaceous Gland", def: "Microscopic oil gland attached to a hair follicle that produces sebum to lubricate skin and hair." },
    { term: "Sebum", def: "Natural waxy, oily substance secreted by sebaceous glands." }
  ]
};
