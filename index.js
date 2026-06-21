/* ==========================================================================
   Learn With Abir - Word Book & Spoken English Book - Interaction Logic
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // --- 1. SEED DATA (WORD BOOK & CHAPTERS) ---
    // ==========================================
    
    const defaultWords = [
        // ── ADJECTIVES ──────────────────────────────────────────────────────────
        { id: "word-1",   spelling: "Eloquent",       pos: "Adjective", meaning: "বাকপটু / প্রাঞ্জল",                     ipa: "/ˈel.ə.kwənt/",      category: "adjectives", synonyms: "articulate, expressive, fluent",           antonyms: "inarticulate, hesitant",         example: "She delivered an eloquent speech that moved the entire audience.", isCustom: false, learned: false },
        { id: "word-2",   spelling: "Benevolent",     pos: "Adjective", meaning: "পরোপকারী / দয়ালু",                    ipa: "/bəˈnev.əl.ənt/",    category: "adjectives", synonyms: "kind, generous, charitable",              antonyms: "malevolent, cruel, selfish",      example: "The benevolent old man donated his savings to the children's hospital.", isCustom: false, learned: false },
        { id: "word-3",   spelling: "Resilient",      pos: "Adjective", meaning: "স্থিতিস্থাপক / দৃঢ়চেতা",              ipa: "/rɪˈzɪl.i.ənt/",     category: "adjectives", synonyms: "tough, strong, adaptable",               antonyms: "fragile, weak, sensitive",        example: "Abir is resilient; he always learns from his speaking mistakes.", isCustom: false, learned: false },
        { id: "word-4",   spelling: "Lucid",          pos: "Adjective", meaning: "সহজবোধ্য / স্পষ্ট",                   ipa: "/ˈluː.sɪd/",          category: "adjectives", synonyms: "clear, plain, coherent",               antonyms: "confusing, obscure, vague",       example: "Abir gave a lucid explanation of the grammatical rules.", isCustom: false, learned: false },
        { id: "word-5",   spelling: "Zealous",        pos: "Adjective", meaning: "আগ্রহী / উৎসাহী",                     ipa: "/ˈzel.əs/",           category: "adjectives", synonyms: "eager, enthusiastic, passionate",       antonyms: "apathetic, indifferent",         example: "She was a zealous student who practiced English every single day.", isCustom: false, learned: false },
        { id: "word-6",   spelling: "Audacious",      pos: "Adjective", meaning: "সাহসী / দুঃসাহসী",                    ipa: "/ɔːˈdeɪ.ʃəs/",       category: "adjectives", synonyms: "bold, daring, fearless",               antonyms: "cowardly, timid, cautious",      example: "It was an audacious move to start a business at the age of nineteen.", isCustom: false, learned: false },
        { id: "word-7",   spelling: "Tranquil",       pos: "Adjective", meaning: "শান্তিপূর্ণ / নিবিড়",                  ipa: "/ˈtræŋ.kwɪl/",       category: "adjectives", synonyms: "calm, serene, peaceful",               antonyms: "noisy, troubled, chaotic",       example: "The village by the river is a tranquil place to read and study.", isCustom: false, learned: false },
        { id: "word-8",   spelling: "Verbose",        pos: "Adjective", meaning: "বাগাড়ম্বরপূর্ণ / অধিক কথাবলা",        ipa: "/vɜːˈbəʊs/",         category: "adjectives", synonyms: "wordy, long-winded, talkative",         antonyms: "concise, brief, terse",          example: "The report was too verbose; the editor had to cut half the content.", isCustom: false, learned: false },
        { id: "word-9",   spelling: "Tenacious",      pos: "Adjective", meaning: "একগুঁয়ে / অধ্যবসায়ী",                ipa: "/tɪˈneɪ.ʃəs/",       category: "adjectives", synonyms: "persistent, stubborn, determined",      antonyms: "yielding, flexible, weak",       example: "Her tenacious spirit helped her master English pronunciation.", isCustom: false, learned: false },
        { id: "word-10",  spelling: "Prudent",        pos: "Adjective", meaning: "বিচক্ষণ / সতর্ক",                     ipa: "/ˈpruː.dənt/",       category: "adjectives", synonyms: "wise, careful, sensible",              antonyms: "reckless, careless, foolish",    example: "It is prudent to save money before starting any new project.", isCustom: false, learned: false },
        { id: "word-11",  spelling: "Vivid",          pos: "Adjective", meaning: "প্রাণবন্ত / উজ্জ্বল",                  ipa: "/ˈvɪv.ɪd/",          category: "adjectives", synonyms: "bright, intense, lively",             antonyms: "dull, faded, dim",              example: "She has a vivid imagination that shows in her English storytelling.", isCustom: false, learned: false },
        { id: "word-12",  spelling: "Cynical",        pos: "Adjective", meaning: "সন্দেহপরায়ণ / নৈরাশ্যবাদী",           ipa: "/ˈsɪn.ɪ.kəl/",       category: "adjectives", synonyms: "pessimistic, doubtful, skeptical",      antonyms: "optimistic, trusting, hopeful",  example: "He was cynical about learning English but changed his mind later.", isCustom: false, learned: false },
        { id: "word-13",  spelling: "Empathetic",     pos: "Adjective", meaning: "সহানুভূতিশীল / মানবিক",               ipa: "/ˌem.pəˈθet.ɪk/",   category: "adjectives", synonyms: "compassionate, understanding, caring",  antonyms: "cold, heartless, indifferent",  example: "A good English teacher is empathetic to the struggles of learners.", isCustom: false, learned: false },
        { id: "word-14",  spelling: "Inquisitive",    pos: "Adjective", meaning: "কৌতূহলী / জিজ্ঞাসু",                  ipa: "/ɪnˈkwɪz.ɪ.tɪv/",   category: "adjectives", synonyms: "curious, inquiring, nosy",             antonyms: "incurious, indifferent",         example: "Inquisitive students ask many questions to understand better.", isCustom: false, learned: false },
        { id: "word-15",  spelling: "Candid",         pos: "Adjective", meaning: "খোলামেলা / নির্ভীকভাবে সত্যবাদী",     ipa: "/ˈkæn.dɪd/",         category: "adjectives", synonyms: "honest, frank, open",                 antonyms: "dishonest, evasive, secretive",  example: "Be candid about your English mistakes so that you can fix them.", isCustom: false, learned: false },

        // ── VERBS ───────────────────────────────────────────────────────────────
        { id: "word-16",  spelling: "Acquire",        pos: "Verb",      meaning: "অর্জন করা / লাভ করা",                 ipa: "/əˈkwaɪər/",        category: "verbs",      synonyms: "obtain, gain, attain",                antonyms: "lose, forfeit, surrender",      example: "It takes patience and practice to acquire a new language naturally.", isCustom: false, learned: false },
        { id: "word-17",  spelling: "Abolish",        pos: "Verb",      meaning: "বাতিল করা / রদ করা",                 ipa: "/əˈbɒl.ɪʃ/",         category: "verbs",      synonyms: "eliminate, cancel, eradicate",        antonyms: "establish, create, initiate",   example: "The government decided to abolish the outdated corporate tax laws.", isCustom: false, learned: false },
        { id: "word-18",  spelling: "Express",        pos: "Verb",      meaning: "প্রকাশ করা / ব্যক্ত করা",             ipa: "/ɪkˈspres/",         category: "verbs",      synonyms: "state, declare, convey",              antonyms: "conceal, hide, suppress",       example: "It is important to express your ideas clearly in a group discussion.", isCustom: false, learned: false },
        { id: "word-19",  spelling: "Innovate",       pos: "Verb",      meaning: "নতুন কিছু প্রবর্তন করা",             ipa: "/ˈɪn.ə.veɪt/",       category: "verbs",      synonyms: "invent, introduce, launch",           antonyms: "copy, replicate, follow",       example: "Tech companies must constantly innovate to remain competitive.", isCustom: false, learned: false },
        { id: "word-20",  spelling: "Ameliorate",     pos: "Verb",      meaning: "উন্নতি সাধন করা",                   ipa: "/əˈmiːl.jə.reɪt/",  category: "verbs",      synonyms: "improve, better, enhance",            antonyms: "worsen, deteriorate",           example: "Steps were taken to ameliorate the students' English learning environment.", isCustom: false, learned: false },
        { id: "word-21",  spelling: "Acknowledge",    pos: "Verb",      meaning: "স্বীকার করা / মেনে নেওয়া",           ipa: "/əkˈnɒl.ɪdʒ/",       category: "verbs",      synonyms: "admit, recognize, accept",            antonyms: "deny, ignore, reject",          example: "You must acknowledge your errors to truly improve your speaking.", isCustom: false, learned: false },
        { id: "word-22",  spelling: "Collaborate",    pos: "Verb",      meaning: "সহযোগিতা করা / একসাথে কাজ করা",      ipa: "/kəˈlæb.ə.reɪt/",   category: "verbs",      synonyms: "cooperate, partner, team up",         antonyms: "compete, oppose, hinder",       example: "Students who collaborate tend to learn languages much faster.", isCustom: false, learned: false },
        { id: "word-23",  spelling: "Contemplate",    pos: "Verb",      meaning: "গভীরভাবে চিন্তা করা",               ipa: "/ˈkɒn.tɪm.pleɪt/",   category: "verbs",      synonyms: "ponder, reflect, consider",           antonyms: "ignore, disregard, neglect",    example: "Take time to contemplate the grammar rules before you speak.", isCustom: false, learned: false },
        { id: "word-24",  spelling: "Cultivate",      pos: "Verb",      meaning: "চর্চা করা / গড়ে তোলা",               ipa: "/ˈkʌl.tɪ.veɪt/",     category: "verbs",      synonyms: "develop, foster, nurture",            antonyms: "neglect, destroy, suppress",    example: "Cultivate a habit of reading English articles every morning.", isCustom: false, learned: false },
        { id: "word-25",  spelling: "Distinguish",    pos: "Verb",      meaning: "পার্থক্য করা / আলাদা করা",           ipa: "/dɪˈstɪŋ.ɡwɪʃ/",     category: "verbs",      synonyms: "differentiate, separate, discern",    antonyms: "confuse, mix up, blur",         example: "Can you distinguish between formal and informal English?", isCustom: false, learned: false },
        { id: "word-26",  spelling: "Elaborate",      pos: "Verb",      meaning: "বিস্তারিত বলা / ব্যাখ্যা করা",        ipa: "/ɪˈlæb.ər.eɪt/",    category: "verbs",      synonyms: "expand, explain, detail",             antonyms: "simplify, summarize, abridge",  example: "Please elaborate on your answer so we can understand better.", isCustom: false, learned: false },
        { id: "word-27",  spelling: "Fascinate",      pos: "Verb",      meaning: "মুগ্ধ করা / আকৃষ্ট করা",             ipa: "/ˈfæs.ɪ.neɪt/",      category: "verbs",      synonyms: "captivate, enchant, intrigue",        antonyms: "bore, repel, dull",             example: "English literature has the power to fascinate people of all ages.", isCustom: false, learned: false },
        { id: "word-28",  spelling: "Persist",        pos: "Verb",      meaning: "লেগে থাকা / অধ্যবসায়ী থাকা",         ipa: "/pəˈsɪst/",          category: "verbs",      synonyms: "continue, endure, persevere",         antonyms: "give up, quit, surrender",      example: "If you persist in practicing daily, you will master English speaking.", isCustom: false, learned: false },
        { id: "word-29",  spelling: "Persuade",       pos: "Verb",      meaning: "রাজি করানো / বোঝানো",               ipa: "/pəˈsweɪd/",         category: "verbs",      synonyms: "convince, influence, coax",           antonyms: "discourage, dissuade, deter",   example: "He used strong arguments to persuade his friend to join the course.", isCustom: false, learned: false },
        { id: "word-30",  spelling: "Reminisce",      pos: "Verb",      meaning: "স্মৃতিচারণ করা / পুরনো কথা ভাবা",    ipa: "/ˌrem.ɪˈnɪs/",       category: "verbs",      synonyms: "recall, reflect, remember",           antonyms: "forget, overlook, disregard",   example: "They reminisced about their first English class together.", isCustom: false, learned: false },

        // ── EXAM VOCABULARY (GRE / IELTS / TOEFL) ──────────────────────────────
        { id: "word-31",  spelling: "Meticulous",     pos: "Adjective", meaning: "অতি যত্নশীল / খুঁতখুঁতে",            ipa: "/məˈtɪk.jə.ləs/",   category: "exam",       synonyms: "precise, careful, thorough",          antonyms: "careless, sloppy, negligent",   example: "He is meticulous about keeping his coding files clean and documented.", isCustom: false, learned: false },
        { id: "word-32",  spelling: "Obsolete",       pos: "Adjective", meaning: "অচলিত / সেকেলে",                   ipa: "/ˌɒb.səl.iːt/",      category: "exam",       synonyms: "outdated, ancient, old-fashioned",    antonyms: "modern, current, cutting-edge", example: "Floppy disks and cassette tapes are now obsolete technology.", isCustom: false, learned: false },
        { id: "word-33",  spelling: "Pragmatic",      pos: "Adjective", meaning: "বাস্তবধর্মী / বাস্তবমুখী",             ipa: "/præɡˈmæt.ɪk/",     category: "exam",       synonyms: "practical, realistic, sensible",       antonyms: "idealistic, impractical",       example: "We must take a pragmatic approach to solve this coding conflict.", isCustom: false, learned: false },
        { id: "word-34",  spelling: "Superfluous",    pos: "Adjective", meaning: "অতিরিক্ত / অপ্রয়োজনীয়",             ipa: "/suːˈpɜː.flu.əs/",   category: "exam",       synonyms: "excess, redundant, extra",            antonyms: "necessary, essential, vital",   example: "Avoid writing superfluous paragraphs in your IELTS writing exam.", isCustom: false, learned: false },
        { id: "word-35",  spelling: "Diligence",      pos: "Noun",      meaning: "পরিশ্রম / অধ্যবসায়",                ipa: "/ˈdɪl.ɪ.dʒəns/",     category: "exam",       synonyms: "industry, hard work, persistence",    antonyms: "laziness, negligence, lethargy", example: "Success is the result of diligence and continuous effort.", isCustom: false, learned: false },
        { id: "word-36",  spelling: "Fortitude",      pos: "Noun",      meaning: "ধৈর্য ও সাহস / মানসিক দৃঢ়তা",         ipa: "/ˈfɔː.tɪ.tʃuːd/",    category: "exam",       synonyms: "courage, bravery, endurance",         antonyms: "cowardice, fear, weakness",     example: "She showed great fortitude during her difficult time in college.", isCustom: false, learned: false },
        { id: "word-37",  spelling: "Ambiguous",      pos: "Adjective", meaning: "দ্ব্যর্থবোধক / অস্পষ্ট",              ipa: "/æmˈbɪɡ.ju.əs/",     category: "exam",       synonyms: "unclear, vague, indefinite",          antonyms: "clear, explicit, definite",     example: "The question in the exam was ambiguous, so many students got confused.", isCustom: false, learned: false },
        { id: "word-38",  spelling: "Cogent",         pos: "Adjective", meaning: "যুক্তিপূর্ণ / প্রামাণিক",              ipa: "/ˈkəʊ.dʒənt/",       category: "exam",       synonyms: "convincing, compelling, logical",      antonyms: "weak, illogical, unconvincing", example: "She presented a cogent argument to support her IELTS essay.", isCustom: false, learned: false },
        { id: "word-39",  spelling: "Concise",        pos: "Adjective", meaning: "সংক্ষিপ্ত / স্বল্পবাক্যে সম্পূর্ণ",    ipa: "/kənˈsaɪs/",         category: "exam",       synonyms: "brief, succinct, terse",              antonyms: "verbose, wordy, long-winded",   example: "A concise answer is preferred in academic writing exams.", isCustom: false, learned: false },
        { id: "word-40",  spelling: "Consensus",      pos: "Noun",      meaning: "সর্বসম্মতি / মতৈক্য",                ipa: "/kənˈsen.səs/",      category: "exam",       synonyms: "agreement, unanimity, accord",        antonyms: "disagreement, discord, conflict", example: "The class reached a consensus that daily practice is the best method.", isCustom: false, learned: false },
        { id: "word-41",  spelling: "Defer",          pos: "Verb",      meaning: "মুলতবি রাখা / পরে রাখা",             ipa: "/dɪˈfɜː/",           category: "exam",       synonyms: "postpone, delay, put off",            antonyms: "advance, expedite, hurry",      example: "He decided to defer his English course until next semester.", isCustom: false, learned: false },
        { id: "word-42",  spelling: "Dilemma",        pos: "Noun",      meaning: "দ্বিধা / কঠিন পরিস্থিতি",            ipa: "/dɪˈlem.ə/",         category: "exam",       synonyms: "predicament, quandary, difficulty",   antonyms: "solution, answer, certainty",   example: "Choosing between two job offers was a real dilemma for her.", isCustom: false, learned: false },
        { id: "word-43",  spelling: "Eloquence",      pos: "Noun",      meaning: "বাগ্মিতা / মসৃণ বক্তব্য",             ipa: "/ˈel.ə.kwəns/",      category: "exam",       synonyms: "fluency, expressiveness, oratory",    antonyms: "incoherence, stammering",       example: "Her eloquence on stage impressed every judge at the competition.", isCustom: false, learned: false },
        { id: "word-44",  spelling: "Endeavor",       pos: "Verb",      meaning: "সচেষ্ট হওয়া / চেষ্টা করা",           ipa: "/ɪnˈdev.ər/",        category: "exam",       synonyms: "attempt, strive, try hard",           antonyms: "neglect, ignore, give up",      example: "You must endeavor to speak English at least one hour each day.", isCustom: false, learned: false },
        { id: "word-45",  spelling: "Exacerbate",     pos: "Verb",      meaning: "আরও খারাপ করা / তীব্র করা",          ipa: "/ɪɡˈzæs.ər.beɪt/",   category: "exam",       synonyms: "worsen, aggravate, intensify",        antonyms: "alleviate, improve, soothe",    example: "Skipping practice will only exacerbate your pronunciation problems.", isCustom: false, learned: false },
        { id: "word-46",  spelling: "Fastidious",     pos: "Adjective", meaning: "অতিরিক্ত বাছবিচারকারী / খুঁতখুঁতে",   ipa: "/fæˈstɪd.i.əs/",    category: "exam",       synonyms: "fussy, choosy, particular",           antonyms: "lenient, easy-going, tolerant", example: "He is so fastidious about grammar that he checks every sentence.", isCustom: false, learned: false },
        { id: "word-47",  spelling: "Frugal",         pos: "Adjective", meaning: "মিতব্যয়ী / সাশ্রয়ী",                ipa: "/ˈfruː.ɡəl/",        category: "exam",       synonyms: "thrifty, economical, sparing",        antonyms: "wasteful, extravagant, lavish", example: "A frugal learner uses free resources like dictionaries and apps.", isCustom: false, learned: false },
        { id: "word-48",  spelling: "Gregarious",     pos: "Adjective", meaning: "সামাজিক / মিশুক",                   ipa: "/ɡrɪˈɡeər.i.əs/",    category: "exam",       synonyms: "sociable, outgoing, friendly",        antonyms: "introverted, antisocial, reclusive", example: "Gregarious people learn spoken English faster due to more interactions.", isCustom: false, learned: false },
        { id: "word-49",  spelling: "Hypothesis",     pos: "Noun",      meaning: "অনুমান / প্রকল্প",                   ipa: "/haɪˈpɒθ.ɪ.sɪs/",    category: "exam",       synonyms: "assumption, theory, supposition",     antonyms: "fact, proof, certainty",        example: "His hypothesis was that daily reading improves writing skills.", isCustom: false, learned: false },
        { id: "word-50",  spelling: "Imminent",       pos: "Adjective", meaning: "আসন্ন / সমাগত",                     ipa: "/ˈɪm.ɪ.nənt/",       category: "exam",       synonyms: "impending, approaching, looming",     antonyms: "distant, remote, far-off",      example: "The exam is imminent so practice your vocabulary daily.", isCustom: false, learned: false },

        // ── IDIOMS & PHRASES ─────────────────────────────────────────────────────
        { id: "word-51",  spelling: "Break a leg",               pos: "Phrase", meaning: "শুভকামনা (Good Luck)",              ipa: "/breɪk ə leɡ/",                category: "idioms", synonyms: "good luck, best wishes",             antonyms: "bad luck",                   example: "Break a leg at your presentation tonight, I know you will do great!", isCustom: false, learned: false },
        { id: "word-52",  spelling: "A piece of cake",           pos: "Phrase", meaning: "খুব সহজ কাজ",                    ipa: "/ə piːs əv keɪk/",            category: "idioms", synonyms: "easy, simple, child's play",         antonyms: "difficult, arduous",         example: "Don't worry about the English grammar quiz; it's a piece of cake.", isCustom: false, learned: false },
        { id: "word-53",  spelling: "Under the weather",         pos: "Phrase", meaning: "অসুস্থ / শরীর ভালো না থাকা",     ipa: "/ˈʌn.dər ðə ˈweð.ər/",        category: "idioms", synonyms: "unwell, sick, ill",                  antonyms: "healthy, fit, active",        example: "I am feeling a bit under the weather, so I might skip class today.", isCustom: false, learned: false },
        { id: "word-54",  spelling: "Burn the midnight oil",     pos: "Phrase", meaning: "রাত জেগে কঠোর পরিশ্রম করা",   ipa: "/bɜːn ðə ˈmɪd.naɪt ɔɪl/",   category: "idioms", synonyms: "study late, work late",              antonyms: "sleep early",                 example: "She had to burn the midnight oil to prepare for the TOEFL test.", isCustom: false, learned: false },
        { id: "word-55",  spelling: "Hit the nail on the head",  pos: "Phrase", meaning: "একদম সঠিক কথা বলা",             ipa: "/hɪt ðə neɪl ɒn ðə hed/",    category: "idioms", synonyms: "exactly right, on point",            antonyms: "wrong, off the mark",        example: "She hit the nail on the head when she described the grammar rule.", isCustom: false, learned: false },
        { id: "word-56",  spelling: "Let the cat out of the bag", pos: "Phrase", meaning: "গোপন কথা ফাঁস করে দেওয়া",    ipa: "/let ðə kæt aʊt əv ðə bæɡ/", category: "idioms", synonyms: "reveal, disclose, spill",            antonyms: "conceal, hide, keep secret",  example: "He let the cat out of the bag about the surprise English party.", isCustom: false, learned: false },
        { id: "word-57",  spelling: "Once in a blue moon",       pos: "Phrase", meaning: "খুব কমই / বিরলে",               ipa: "/wʌns ɪn ə bluː muːn/",       category: "idioms", synonyms: "rarely, seldom, infrequently",        antonyms: "often, regularly, always",    example: "He only joins the English club once in a blue moon.", isCustom: false, learned: false },
        { id: "word-58",  spelling: "Bite off more than you can chew", pos: "Phrase", meaning: "সাধ্যের চেয়ে বেশি নেওয়া", ipa: "/baɪt ɒf mɔː ðæn juː kæn tʃuː/", category: "idioms", synonyms: "overcommit, take on too much",     antonyms: "be realistic, manage well",   example: "Don't bite off more than you can chew when choosing a difficult book.", isCustom: false, learned: false },
        { id: "word-59",  spelling: "Spill the beans",           pos: "Phrase", meaning: "গোপন তথ্য প্রকাশ করা",          ipa: "/spɪl ðə biːnz/",              category: "idioms", synonyms: "reveal, disclose, confess",          antonyms: "conceal, hide, keep quiet",   example: "Don't spill the beans about the English test tomorrow.", isCustom: false, learned: false },
        { id: "word-60",  spelling: "The ball is in your court", pos: "Phrase", meaning: "সিদ্ধান্ত এখন তোমার উপর নির্ভর",  ipa: "/ðə bɔːl ɪz ɪn jɔː kɔːt/",   category: "idioms", synonyms: "your decision, your move, your turn", antonyms: "not up to you",              example: "I've given you all the English resources. The ball is in your court.", isCustom: false, learned: false },
        { id: "word-61",  spelling: "Cost an arm and a leg",     pos: "Phrase", meaning: "অনেক ব্যয়বহুল / বেশি দামি",     ipa: "/kɒst ən ɑːm ænd ə leɡ/",    category: "idioms", synonyms: "very expensive, overpriced",          antonyms: "cheap, affordable",           example: "That premium English course costs an arm and a leg!", isCustom: false, learned: false },
        { id: "word-62",  spelling: "Jump on the bandwagon",     pos: "Phrase", meaning: "জনপ্রিয় ধারায় যোগ দেওয়া",      ipa: "/dʒʌmp ɒn ðə ˈbænd.wæɡ.ən/", category: "idioms", synonyms: "follow the trend, conform",          antonyms: "resist, be original, lead",   example: "Everyone jumped on the bandwagon of learning English online.", isCustom: false, learned: false },
        { id: "word-63",  spelling: "Beat around the bush",      pos: "Phrase", meaning: "সরাসরি কথা না বলা",            ipa: "/biːt əˈraʊnd ðə bʊʃ/",       category: "idioms", synonyms: "evade, dodge, avoid the point",       antonyms: "be direct, cut to the chase", example: "Stop beating around the bush and just ask your question in English!", isCustom: false, learned: false },
        { id: "word-64",  spelling: "Get out of hand",           pos: "Phrase", meaning: "নিয়ন্ত্রণের বাইরে চলে যাওয়া",   ipa: "/ɡet aʊt əv hænd/",           category: "idioms", synonyms: "become uncontrollable, go wild",      antonyms: "under control, manageable",   example: "The noise in the class got out of hand so the teacher spoke firmly.", isCustom: false, learned: false },
        { id: "word-65",  spelling: "Catch someone's eye",       pos: "Phrase", meaning: "দৃষ্টি আকর্ষণ করা",              ipa: "/kætʃ ˈsʌm.wʌnz aɪ/",        category: "idioms", synonyms: "attract, appeal, draw attention",     antonyms: "go unnoticed, be ignored",    example: "A good English vocabulary can really catch an employer's eye.", isCustom: false, learned: false },

        // ── ESSENTIAL EVERYDAY WORDS ─────────────────────────────────────────────
        { id: "word-66",  spelling: "Conversation",   pos: "Noun",      meaning: "কথোপকথন / আলাপচারিতা",             ipa: "/ˌkɒn.vəˈseɪ.ʃən/",   category: "essential", synonyms: "dialogue, chat, talk",               antonyms: "silence, monologue",          example: "Engaging in daily conversation helps build confidence quickly.", isCustom: false, learned: false },
        { id: "word-67",  spelling: "Accomplish",     pos: "Verb",      meaning: "সম্পন্ন করা / অর্জন করা",           ipa: "/əˈkʌm.plɪʃ/",        category: "essential", synonyms: "achieve, complete, fulfill",          antonyms: "fail, give up, abandon",      example: "I will accomplish my English speaking goal within three months.", isCustom: false, learned: false },
        { id: "word-68",  spelling: "Gratitude",      pos: "Noun",      meaning: "কৃতজ্ঞতা / ধন্যবাদ জ্ঞাপন",         ipa: "/ˈɡræt.ɪ.tʃuːd/",     category: "essential", synonyms: "thankfulness, appreciation, gratefulness", antonyms: "ingratitude, ungratefulness", example: "Express your gratitude in English by saying 'Thank you so much.'", isCustom: false, learned: false },
        { id: "word-69",  spelling: "Determine",      pos: "Verb",      meaning: "নির্ধারণ করা / ঠিক করা",             ipa: "/dɪˈtɜː.mɪn/",        category: "essential", synonyms: "decide, resolve, ascertain",          antonyms: "hesitate, doubt, waver",      example: "Determine your English learning goal before you start studying.", isCustom: false, learned: false },
        { id: "word-70",  spelling: "Fluency",        pos: "Noun",      meaning: "অনর্গলভাবে বলার ক্ষমতা",             ipa: "/ˈfluː.ən.si/",       category: "essential", synonyms: "smoothness, eloquence, proficiency",  antonyms: "stammering, hesitation",      example: "Daily speaking practice builds fluency in English over time.", isCustom: false, learned: false },
        { id: "word-71",  spelling: "Confident",      pos: "Adjective", meaning: "আত্মবিশ্বাসী / নিশ্চিত",             ipa: "/ˈkɒn.fɪ.dənt/",      category: "essential", synonyms: "assured, positive, bold",             antonyms: "shy, uncertain, timid",       example: "Be confident when you speak English — everyone makes mistakes.", isCustom: false, learned: false },
        { id: "word-72",  spelling: "Misunderstand",  pos: "Verb",      meaning: "ভুল বোঝা",                         ipa: "/ˌmɪs.ʌn.dəˈstænd/",  category: "essential", synonyms: "misinterpret, misconstrue",           antonyms: "understand, grasp, comprehend", example: "Don't be afraid if people misunderstand you; just clarify politely.", isCustom: false, learned: false },
        { id: "word-73",  spelling: "Polite",         pos: "Adjective", meaning: "ভদ্র / সৌজন্যপূর্ণ",                ipa: "/pəˈlaɪt/",          category: "essential", synonyms: "courteous, respectful, well-mannered", antonyms: "rude, impolite, discourteous", example: "Always be polite when speaking English in formal situations.", isCustom: false, learned: false },
        { id: "word-74",  spelling: "Progress",       pos: "Noun",      meaning: "অগ্রগতি / উন্নতি",                   ipa: "/ˈprəʊ.ɡres/",        category: "essential", synonyms: "improvement, advancement, growth",    antonyms: "decline, regression, setback", example: "Track your English progress by keeping a vocabulary journal.", isCustom: false, learned: false },
        { id: "word-75",  spelling: "Feedback",       pos: "Noun",      meaning: "মতামত / প্রতিক্রিয়া",                ipa: "/ˈfiːd.bæk/",         category: "essential", synonyms: "response, criticism, review",         antonyms: "silence, no response",        example: "Ask your teacher for feedback on your English essay.", isCustom: false, learned: false },
        { id: "word-76",  spelling: "Routine",        pos: "Noun",      meaning: "নিয়মিত রুটিন / দৈনন্দিন কার্যক্রম",  ipa: "/ruːˈtiːn/",          category: "essential", synonyms: "habit, schedule, pattern",            antonyms: "irregularity, disorder, chaos", example: "Build a daily English routine: read, listen, speak, and write.", isCustom: false, learned: false },
        { id: "word-77",  spelling: "Vocabulary",     pos: "Noun",      meaning: "শব্দভাণ্ডার",                       ipa: "/vəˈkæb.jʊ.lər.i/",   category: "essential", synonyms: "lexicon, wordstock, word list",       antonyms: "illiteracy",                  example: "A rich vocabulary is the foundation of excellent English speaking.", isCustom: false, learned: false },
        { id: "word-78",  spelling: "Pronunciation",  pos: "Noun",      meaning: "উচ্চারণ",                           ipa: "/prəˌnʌn.siˈeɪ.ʃən/", category: "essential", synonyms: "articulation, enunciation, diction",  antonyms: "mispronunciation",            example: "Correct pronunciation makes your spoken English far more effective.", isCustom: false, learned: false },
        { id: "word-79",  spelling: "Grammar",        pos: "Noun",      meaning: "ব্যাকরণ",                           ipa: "/ˈɡræm.ər/",          category: "essential", synonyms: "syntax, rules, structure",            antonyms: "ungrammatical speech",        example: "Good grammar helps you express ideas clearly and correctly.", isCustom: false, learned: false },
        { id: "word-80",  spelling: "Fluent",         pos: "Adjective", meaning: "অনর্গল / ধারাবাহিকভাবে বলতে পারা",   ipa: "/ˈfluː.ənt/",         category: "essential", synonyms: "flowing, articulate, smooth",         antonyms: "hesitant, halting, stilted",   example: "She became fluent in English after one year of consistent practice.", isCustom: false, learned: false },

        // ── ADVANCED / ACADEMIC ──────────────────────────────────────────────────
        { id: "word-81",  spelling: "Abstruse",        pos: "Adjective", meaning: "দুর্বোধ্য / জটিল",                   ipa: "/æbˈstruːs/",         category: "exam",       synonyms: "obscure, complex, difficult",         antonyms: "clear, simple, obvious",      example: "The abstruse grammar rules confused even the advanced learners.", isCustom: false, learned: false },
        { id: "word-82",  spelling: "Alacrity",        pos: "Noun",      meaning: "উৎসাহ ও ক্ষিপ্রতা",                 ipa: "/əˈlæk.rɪ.ti/",      category: "exam",       synonyms: "eagerness, enthusiasm, willingness",  antonyms: "reluctance, apathy, slowness", example: "She accepted the challenge of learning English with great alacrity.", isCustom: false, learned: false },
        { id: "word-83",  spelling: "Anachronism",     pos: "Noun",      meaning: "কালবৈপরীত্য / সময়বিরুদ্ধ বিষয়",    ipa: "/əˈnæk.rə.nɪ.zəm/",  category: "exam",       synonyms: "anomaly, misdate, archaism",          antonyms: "contemporary, modern, current", example: "Using old-fashioned English phrases can be an anachronism today.", isCustom: false, learned: false },
        { id: "word-84",  spelling: "Apathy",          pos: "Noun",      meaning: "উদাসীনতা / নির্লিপ্ততা",              ipa: "/ˈæp.ə.θi/",          category: "exam",       synonyms: "indifference, lethargy, passivity",   antonyms: "enthusiasm, passion, interest", example: "Apathy towards practice is the biggest enemy of language learning.", isCustom: false, learned: false },
        { id: "word-85",  spelling: "Articulate",      pos: "Adjective", meaning: "স্পষ্টভাবে কথা বলতে পারা",           ipa: "/ɑːˈtɪk.jʊ.lət/",    category: "exam",       synonyms: "eloquent, clear, expressive",         antonyms: "inarticulate, mumbling",       example: "An articulate speaker can clearly convey complex ideas in English.", isCustom: false, learned: false },
        { id: "word-86",  spelling: "Brevity",         pos: "Noun",      meaning: "সংক্ষিপ্ততা / সংহতি",               ipa: "/ˈbrev.ɪ.ti/",        category: "exam",       synonyms: "conciseness, terseness, shortness",   antonyms: "verbosity, length, prolixity", example: "Brevity is a virtue in IELTS writing: say more with fewer words.", isCustom: false, learned: false },
        { id: "word-87",  spelling: "Cacophony",       pos: "Noun",      meaning: "কর্কশ শব্দের মিশ্রণ",               ipa: "/kəˈkɒf.ə.ni/",      category: "exam",       synonyms: "noise, discord, din",                 antonyms: "harmony, melody, euphony",     example: "The cacophony of wrong pronunciation made it hard to understand.", isCustom: false, learned: false },
        { id: "word-88",  spelling: "Conundrum",       pos: "Noun",      meaning: "জটিল প্রশ্ন / ধাঁধা",               ipa: "/kəˈnʌn.drəm/",      category: "exam",       synonyms: "puzzle, riddle, problem",             antonyms: "solution, answer, explanation", example: "Learning English tenses can be a real conundrum for beginners.", isCustom: false, learned: false },
        { id: "word-89",  spelling: "Discern",         pos: "Verb",      meaning: "পার্থক্য বোঝা / উপলব্ধি করা",       ipa: "/dɪˈsɜːn/",           category: "exam",       synonyms: "perceive, detect, distinguish",       antonyms: "overlook, miss, ignore",       example: "With experience, you can discern the nuances of English idioms.", isCustom: false, learned: false },
        { id: "word-90",  spelling: "Emulate",         pos: "Verb",      meaning: "অনুকরণ করা / সমান হওয়ার চেষ্টা করা", ipa: "/ˈem.jʊ.leɪt/",      category: "exam",       synonyms: "imitate, copy, match",               antonyms: "ignore, shun, differ",         example: "Emulate native speakers by listening and repeating their phrases.", isCustom: false, learned: false },
        { id: "word-91",  spelling: "Enigmatic",       pos: "Adjective", meaning: "রহস্যময় / বোঝা কঠিন",               ipa: "/ˌen.ɪɡˈmæt.ɪk/",    category: "exam",       synonyms: "mysterious, cryptic, puzzling",       antonyms: "clear, obvious, straightforward", example: "English phrasal verbs can be enigmatic to non-native learners.", isCustom: false, learned: false },
        { id: "word-92",  spelling: "Ephemeral",       pos: "Adjective", meaning: "ক্ষণস্থায়ী / অল্পস্থায়ী",            ipa: "/ɪˈfem.ər.əl/",       category: "exam",       synonyms: "transient, short-lived, fleeting",    antonyms: "permanent, lasting, enduring", example: "Don't let your motivation to learn be ephemeral — keep it alive!", isCustom: false, learned: false },
        { id: "word-93",  spelling: "Frugality",       pos: "Noun",      meaning: "মিতব্যয়িতা",                       ipa: "/fruːˈɡæl.ɪ.ti/",     category: "exam",       synonyms: "economy, thrift, parsimony",          antonyms: "extravagance, lavishness",     example: "His frugality allowed him to buy an expensive English course.", isCustom: false, learned: false },
        { id: "word-94",  spelling: "Garrulous",       pos: "Adjective", meaning: "বাচাল / অতিরিক্ত কথা বলে",           ipa: "/ˈɡær.ʊ.ləs/",        category: "exam",       synonyms: "talkative, chatty, verbose",          antonyms: "quiet, reserved, taciturn",    example: "A garrulous person often has no trouble practicing spoken English.", isCustom: false, learned: false },
        { id: "word-95",  spelling: "Harbinger",       pos: "Noun",      meaning: "অগ্রদূত / পূর্বসূচক",               ipa: "/ˈhɑː.bɪn.dʒər/",     category: "exam",       synonyms: "herald, precursor, forerunner",       antonyms: "follower, successor",          example: "English fluency is often a harbinger of career success.", isCustom: false, learned: false },
        { id: "word-96",  spelling: "Impeccable",      pos: "Adjective", meaning: "নিখুঁত / ত্রুটিহীন",                ipa: "/ɪmˈpek.ə.bəl/",     category: "exam",       synonyms: "flawless, faultless, perfect",        antonyms: "flawed, imperfect, faulty",    example: "Her impeccable English accent earned her a top score on IELTS.", isCustom: false, learned: false },
        { id: "word-97",  spelling: "Incongruous",     pos: "Adjective", meaning: "বেমানান / অসামঞ্জস্যপূর্ণ",           ipa: "/ɪnˈkɒŋ.ɡru.əs/",    category: "exam",       synonyms: "inappropriate, out of place, mismatched", antonyms: "fitting, appropriate, apt",  example: "Using slang in a formal English essay is totally incongruous.", isCustom: false, learned: false },
        { id: "word-98",  spelling: "Juxtapose",       pos: "Verb",      meaning: "পাশাপাশি রাখা / তুলনা করা",          ipa: "/ˌdʒʌk.stəˈpəʊz/",   category: "exam",       synonyms: "compare, contrast, place side by side", antonyms: "separate, diverge",           example: "Juxtapose formal and informal English to see the difference clearly.", isCustom: false, learned: false },
        { id: "word-99",  spelling: "Loquacious",      pos: "Adjective", meaning: "বাচাল / স্বাচ্ছন্দ্যে বাকপটু",       ipa: "/ləˈkweɪ.ʃəs/",      category: "exam",       synonyms: "talkative, chatty, garrulous",        antonyms: "taciturn, quiet, reserved",    example: "Being loquacious is an asset when practising conversational English.", isCustom: false, learned: false },
        { id: "word-100", spelling: "Mundane",         pos: "Adjective", meaning: "সাধারণ / নিত্যনৈমিত্তিক",            ipa: "/mʌnˈdeɪn/",         category: "exam",       synonyms: "ordinary, routine, everyday",         antonyms: "exciting, extraordinary",      example: "Mundane daily conversations are perfect practice for English fluency.", isCustom: false, learned: false },
        { id: "word-101", spelling: "Nuance",          pos: "Noun",      meaning: "সূক্ষ্ম পার্থক্য / ছায়া",             ipa: "/ˈnjuː.ɑːns/",        category: "exam",       synonyms: "subtlety, shade, gradation",          antonyms: "obviousness, bluntness",       example: "Understanding the nuances of English idioms takes time and exposure.", isCustom: false, learned: false },
        { id: "word-102", spelling: "Obfuscate",       pos: "Verb",      meaning: "অস্পষ্ট করা / বিভ্রান্ত করা",        ipa: "/ˈɒb.fʌs.keɪt/",     category: "exam",       synonyms: "confuse, muddle, cloud",              antonyms: "clarify, explain, illuminate",  example: "Using too many complex words can obfuscate your English essay.", isCustom: false, learned: false },
        { id: "word-103", spelling: "Paramount",       pos: "Adjective", meaning: "সর্বোচ্চ গুরুত্বপূর্ণ",               ipa: "/ˈpær.ə.maʊnt/",     category: "exam",       synonyms: "supreme, chief, foremost",            antonyms: "minor, unimportant, trivial",  example: "Consistency is paramount when developing English fluency.", isCustom: false, learned: false },
        { id: "word-104", spelling: "Proliferate",     pos: "Verb",      meaning: "দ্রুত বাড়া / বিস্তার লাভ করা",      ipa: "/prəˈlɪf.ər.eɪt/",   category: "exam",       synonyms: "multiply, spread, increase",          antonyms: "decrease, shrink, dwindle",    example: "English learning apps proliferate rapidly in the digital era.", isCustom: false, learned: false },
        { id: "word-105", spelling: "Quintessential",  pos: "Adjective", meaning: "পুরোপুরি বৈশিষ্ট্যস্বরূপ",           ipa: "/ˌkwɪn.tɪˈsen.ʃəl/", category: "exam",       synonyms: "typical, classic, ideal",             antonyms: "atypical, uncharacteristic",   example: "'Romeo and Juliet' is the quintessential English love story.", isCustom: false, learned: false },
        { id: "word-106", spelling: "Recalcitrant",    pos: "Adjective", meaning: "অবাধ্য / একগুঁয়ে",                 ipa: "/rɪˈkæl.sɪ.trənt/",  category: "exam",       synonyms: "defiant, stubborn, unruly",           antonyms: "obedient, compliant, amenable", example: "A recalcitrant student refuses to practice English outside class.", isCustom: false, learned: false },
        { id: "word-107", spelling: "Sagacious",       pos: "Adjective", meaning: "জ্ঞানী / বিচক্ষণ",                 ipa: "/səˈɡeɪ.ʃəs/",       category: "exam",       synonyms: "wise, shrewd, perceptive",            antonyms: "foolish, unwise, obtuse",      example: "A sagacious learner always keeps a vocabulary notebook.", isCustom: false, learned: false },
        { id: "word-108", spelling: "Solace",          pos: "Noun",      meaning: "সান্ত্বনা / শান্তি",                  ipa: "/ˈsɒl.ɪs/",          category: "exam",       synonyms: "comfort, consolation, relief",        antonyms: "distress, anguish, grief",     example: "Reading English novels brought her solace during a tough period.", isCustom: false, learned: false },
        { id: "word-109", spelling: "Tacit",           pos: "Adjective", meaning: "অনুক্ত / অব্যক্ত / নীরব স্বীকৃতি",   ipa: "/ˈtæs.ɪt/",          category: "exam",       synonyms: "implied, unspoken, understood",       antonyms: "explicit, stated, spoken",     example: "There was a tacit agreement to practice English every morning.", isCustom: false, learned: false },
        { id: "word-110", spelling: "Tenacity",        pos: "Noun",      meaning: "অধ্যবসায় / দৃঢ়তা",                 ipa: "/tɪˈnæs.ɪ.ti/",      category: "exam",       synonyms: "persistence, determination, grit",    antonyms: "weakness, surrender, cowardice", example: "English fluency demands tenacity and commitment for years.", isCustom: false, learned: false },
        { id: "word-111", spelling: "Ubiquitous",      pos: "Adjective", meaning: "সর্বব্যাপী / সর্বত্র বিদ্যমান",      ipa: "/juːˈbɪk.wɪ.təs/",   category: "exam",       synonyms: "omnipresent, universal, pervasive",   antonyms: "rare, scarce, absent",         example: "English is ubiquitous in the world of technology and business.", isCustom: false, learned: false },
        { id: "word-112", spelling: "Vacillate",       pos: "Verb",      meaning: "দোদুল্যমান হওয়া / সিদ্ধান্তহীনতায় ভোগা", ipa: "/ˈvæs.ɪ.leɪt/",   category: "exam",       synonyms: "waver, hesitate, fluctuate",          antonyms: "decide, commit, resolve",      example: "Don't vacillate when speaking English — commit to your sentence.", isCustom: false, learned: false },
        { id: "word-113", spelling: "Venerate",        pos: "Verb",      meaning: "শ্রদ্ধা করা / মান্য করা",            ipa: "/ˈven.ər.eɪt/",      category: "exam",       synonyms: "revere, respect, honor",              antonyms: "disrespect, despise, mock",    example: "Many people venerate Shakespeare as the greatest English writer.", isCustom: false, learned: false },
        { id: "word-114", spelling: "Whimsical",       pos: "Adjective", meaning: "খেয়ালি / অদ্ভুত ধারণাপূর্ণ",        ipa: "/ˈwɪm.zɪ.kəl/",      category: "exam",       synonyms: "playful, fanciful, quirky",           antonyms: "serious, practical, conventional", example: "Lewis Carroll's Alice in Wonderland is a wonderfully whimsical book.", isCustom: false, learned: false },
        { id: "word-115", spelling: "Zealot",          pos: "Noun",      meaning: "উগ্র সমর্থক / গোঁড়া",               ipa: "/ˈzel.ət/",           category: "exam",       synonyms: "fanatic, extremist, enthusiast",      antonyms: "moderate, neutral, doubter",   example: "Be a zealot for learning — but keep balance in your study method.", isCustom: false, learned: false },

        // ── TECHNOLOGY & PROFESSIONAL ─────────────────────────────────────────────
        { id: "word-116", spelling: "Algorithm",       pos: "Noun",      meaning: "অ্যালগরিদম / ধাপে ধাপে সমাধান পদ্ধতি", ipa: "/ˈæl.ɡər.ɪ.ðəm/",  category: "essential", synonyms: "procedure, process, formula",         antonyms: "",                             example: "Understanding algorithms helps you explain tech ideas in English.", isCustom: false, learned: false },
        { id: "word-117", spelling: "Concur",          pos: "Verb",      meaning: "একমত হওয়া",                         ipa: "/kənˈkɜː/",          category: "essential", synonyms: "agree, consent, approve",             antonyms: "disagree, oppose, dissent",    example: "I concur that English fluency is crucial for tech careers.", isCustom: false, learned: false },
        { id: "word-118", spelling: "Implement",       pos: "Verb",      meaning: "বাস্তবায়ন করা / কার্যকর করা",        ipa: "/ˈɪm.plɪ.ment/",     category: "essential", synonyms: "execute, apply, carry out",           antonyms: "cancel, abandon, neglect",     example: "We will implement a new English practice schedule from Monday.", isCustom: false, learned: false },
        { id: "word-119", spelling: "Integrate",       pos: "Verb",      meaning: "একীভূত করা / সমন্বয় করা",           ipa: "/ˈɪn.tɪ.ɡreɪt/",     category: "essential", synonyms: "combine, merge, incorporate",         antonyms: "separate, divide, segregate",  example: "Integrate English into your daily life to improve faster.", isCustom: false, learned: false },
        { id: "word-120", spelling: "Navigate",        pos: "Verb",      meaning: "পরিচালনা করা / পথ খোঁজা",            ipa: "/ˈnæv.ɪ.ɡeɪt/",      category: "essential", synonyms: "guide, steer, direct",               antonyms: "lose one's way, wander",       example: "You must navigate difficult English conversations with confidence.", isCustom: false, learned: false },

        // ── COMMON GRAMMAR WORDS ─────────────────────────────────────────────────
        { id: "word-121", spelling: "Nevertheless",   pos: "Adverb",    meaning: "তবুও / তৎসত্ত্বেও",                  ipa: "/ˌnev.ə.ðəˈles/",   category: "essential", synonyms: "nonetheless, however, still",        antonyms: "therefore, consequently",      example: "The test was hard; nevertheless, she passed with flying colors.", isCustom: false, learned: false },
        { id: "word-122", spelling: "Furthermore",    pos: "Adverb",    meaning: "তদুপরি / এর পাশাপাশি",               ipa: "/ˈfɜː.ðə.mɔː/",      category: "essential", synonyms: "moreover, additionally, also",        antonyms: "however, but, on the contrary", example: "Practice speaking; furthermore, record yourself to hear mistakes.", isCustom: false, learned: false },
        { id: "word-123", spelling: "Consequently",   pos: "Adverb",    meaning: "ফলস্বরূপ / অতএব",                   ipa: "/ˈkɒn.sɪ.kwənt.li/", category: "essential", synonyms: "therefore, as a result, hence",       antonyms: "despite, regardless",          example: "She practiced daily; consequently, her English improved greatly.", isCustom: false, learned: false },
        { id: "word-124", spelling: "Albeit",         pos: "Conjunction", meaning: "যদিও / তথাপি",                    ipa: "/ɔːlˈbiː.ɪt/",        category: "essential", synonyms: "although, even though, though",       antonyms: "because, since",              example: "He spoke English slowly, albeit clearly and confidently.", isCustom: false, learned: false },
        { id: "word-125", spelling: "Henceforth",     pos: "Adverb",    meaning: "এখন থেকে / এর পর থেকে",             ipa: "/ˌhensˈfɔːθ/",       category: "essential", synonyms: "from now on, hereafter, in future",   antonyms: "previously, formerly",         example: "Henceforth, I will speak only English during my study sessions.", isCustom: false, learned: false }
    ];

    const spokenChapters = [
        {
            id: "chap-1",
            number: "অধ্যায় ১",
            titleEn: "Meeting & Greeting",
            titleBn: "পরিচিত হওয়া ও সম্ভাষণ জানানো",
            phrases: [
                { eng: "How have you been?", bng: "দিনকাল কেমন যাচ্ছে?", desc: "দীর্ঘদিন পর কারো সাথে দেখা হলে তার খোঁজখবর নিতে ব্যবহৃত হয়।" },
                { eng: "Nice to meet you.", bng: "আপনার সাথে পরিচিত হয়ে ভালো লাগলো।", desc: "প্রথমবার কারো সাথে দেখা ও পরিচিত হওয়ার পর বলতে হয়।" },
                { eng: "Long time no see.", bng: "অনেকদিন দেখা নেই!", desc: "পরিচিত কারো সাথে অনেক দিন পর হঠাৎ দেখা হলে ক্যাজুয়ালি ব্যবহার করা হয়।" },
                { eng: "How's everything going?", bng: "সব কেমন চলছে?", desc: "বন্ধুবান্ধব বা সহকর্মীদের সাথে অনানুষ্ঠানিক কুশল বিনিময়ের চমৎকার মাধ্যম।" }
            ],
            dialogue: [
                { sender: "Alex", text: "Hi Bristy! Long time no see. How have you been?", translation: "হাই বৃষ্টি! অনেকদিন দেখা নেই। কেমন আছো?" },
                { sender: "Bristy", text: "Hi Alex! I've been doing great, thanks. What about you?", translation: "হাই অ্যালেক্স! আমি খুব ভালো আছি, ধন্যবাদ। তোমার কী খবর?" },
                { sender: "Alex", text: "Not bad at all. I started a new web development job last week.", translation: "মন্দ নয়। আমি গত সপ্তাহে ওয়েব ডেভেলপমেন্টের একটি নতুন চাকরি শুরু করেছি।" },
                { sender: "Bristy", text: "Wow, congratulations! That is wonderful news. You'll do great there.", translation: "ওয়াও, অভিনন্দন! খুবই চমৎকার খবর। তুমি ওখানে অনেক ভালো করবে।" }
            ],
            grammar: [
                { title: "কুশল বিনিময়ে 'How are you' এর বিকল্প", tag: "ভোকাবুলারি", body: "সবসময় 'I am fine' না বলে ইংরেজি স্পিকিংয়ে বৈচিত্র্য আনতে নিচের এক্সপ্রেশনগুলো ব্যবহার করুন:", examples: [
                    { eng: "I'm doing well, thank you.", bng: "আমি ভালো করছি, ধন্যবাদ।" },
                    { eng: "Pretty good! Can't complain.", bng: "বেশ ভালো! অভিযোগ করার মতো কিছু নেই।" }
                ] }
            ]
        },
        {
            id: "chap-2",
            number: "অধ্যায় ২",
            titleEn: "At a Restaurant",
            titleBn: "রেস্তোরাঁয় কথোপকথন",
            phrases: [
                { eng: "Could we see the menu, please?", bng: "আমরা কি মেনুটি দেখতে পারি?", desc: "রেস্তোরাঁয় বসে ওয়েটারের কাছ থেকে মেনু কার্ড চাওয়ার বিনম্র রূপ।" },
                { eng: "I'd like to order...", bng: "আমি অর্ডার করতে চাই...", desc: "খাবার অর্ডার করার সময় 'I want' এর বদলে ভদ্রভাবে বলতে 'I would like' ব্যবহার করা হয়।" },
                { eng: "Can we have the bill, please?", bng: "বিলটি পেতে পারি?", desc: "খাওয়া শেষ করে বিল বা চেক চাওয়ার স্ট্যান্ডার্ড বাক্য।" },
                { eng: "Do you have any recommendations?", bng: "আপনার বিশেষ কোনো সাজেশন আছে?", desc: "রেস্তোরাঁর সেরা বা জনপ্রিয় খাবার কোনটি তা জানতে ওয়েটারকে জিজ্ঞেস করা হয়।" }
            ],
            dialogue: [
                { sender: "Waiter", text: "Good evening! Welcome to Food Studio. Are you ready to order?", translation: "শুভ সন্ধ্যা! ফুড স্টুডিওতে স্বাগতম। আপনারা কি অর্ডার করতে প্রস্তুত?" },
                { sender: "Customer", text: "Yes, we are. I'd like to order a grilled chicken steak and a fresh lemonade.", translation: "হ্যাঁ, আমরা প্রস্তুত। আমি একটি গ্রিলড চিকেন স্টেক এবং একটি ফ্রেশ লেমনেড অর্ডার করতে চাই।" },
                { sender: "Waiter", text: "Excellent choice! Would you like that with french fries or mashed potatoes?", translation: "চমৎকার পছন্দ! আপনি কি এটি ফ্রেঞ্চ ফ্রাই নাকি ম্যাশড পটেটোর সাথে পছন্দ করবেন?" },
                { sender: "Customer", text: "Mashed potatoes, please. And could we get some water as well?", translation: "ম্যাশড পটেটো, প্লিজ। আর সাথে কি আমাদের জন্য একটু পানি দেওয়া যাবে?" }
            ],
            grammar: [
                { title: "অর্ডার করার বিনম্র নিয়ম: 'I would like'", tag: "বিনম্রতা", body: "রেস্তোরাঁ বা দোকানে সরাসরি 'I want' (আমি চাই) বলা রুক্ষ শোনায়। এর পরিবর্তে 'I would like' (আই উড লাইক) বা এর সংক্ষিপ্ত রূপ 'I'd like' ব্যবহার করুন।", examples: [
                    { eng: "I'd like a cup of tea, please.", bng: "আমি এক কাপ চা চাচ্ছিলাম, দয়া করে।" }
                ] }
            ]
        },
        {
            id: "chap-3",
            number: "অধ্যায় ৩",
            titleEn: "Asking for Directions",
            titleBn: "পথঘাট জিজ্ঞেস করা",
            phrases: [
                { eng: "Excuse me, could you tell me how to get to...", bng: "মাফ করবেন, আমি কিভাবে ... এ যেতে পারি?", desc: "রাস্তায় অপরিচিত কারো দৃষ্টি আকর্ষণ করে দিকনির্দেশনা চাওয়ার সবচেয়ে উপযুক্ত ভদ্র উপায়।" },
                { eng: "Is it within walking distance?", bng: "এটা কি হেঁটে যাওয়ার মতো দূরত্বে?", desc: "গন্তব্যটি বেশি দূরে কিনা তা জানার জন্য চমৎকার প্রশ্ন।" },
                { eng: "Go straight and turn left at the corner.", bng: "সোজা গিয়ে মোড়ে বামে ঘুরুন।", desc: "কাউকে দিকনির্দেশনা দেওয়ার সাধারণ রূপ।" },
                { eng: "Sorry, I am not from around here.", bng: "দুঃখিত, আমি এই এলাকার নই।", desc: "কোনো জায়গার পথ জানা না থাকলে উত্তর দেওয়ার বিনম্র পদ্ধতি।" }
            ],
            dialogue: [
                { sender: "Traveler", text: "Excuse me, could you tell me how to get to the nearest metro station?", translation: "মাফ করবেন, আপনি কি দয়া করে বলবেন সবচেয়ে কাছের মেট্রো স্টেশন কিভাবে যাবো?" },
                { sender: "Local", text: "Sure! Go straight for two blocks, then turn left at the corner. It's next to the shopping mall.", translation: "অবশ্যই! সোজা দুই ব্লক যান, তারপর মোড়ে বামে ঘুরুন। এটি শপিং মলের ঠিক পাশেই।" },
                { sender: "Traveler", text: "Is it within walking distance, or should I take a rickshaw?", translation: "এটি কি হেঁটে যাওয়ার দূরত্বে, নাকি একটি রিকশা নেওয়া উচিত?" },
                { sender: "Local", text: "It's very close, just a 5-minute walk. You don't need a rickshaw.", translation: "এটি খুবই কাছে, মাত্র ৫ মিনিটের হাঁটা পথ। রিকশা নেওয়ার প্রয়োজন নেই।" }
            ],
            grammar: [
                { title: "Excuse me এর ব্যবহার", tag: "শিষ্টাচার", body: "অপরিচিত মানুষের সাথে কথা শুরু করার পূর্বে 'Excuse me' বলা ইংরেজি সংস্কৃতির একটি প্রধান অংশ। এটি মনোযোগ আকর্ষণে সাহায্য করে।", examples: [
                    { eng: "Excuse me, where is the washroom?", bng: "মাফ করবেন, ওয়াশ রুমটি কোথায়?" }
                ] }
            ]
        },
        {
            id: "chap-4",
            number: "অধ্যায় ৪",
            titleEn: "Job Interview Prep",
            titleBn: "চাকরির ইন্টারভিউ প্রস্তুতি",
            phrases: [
                { eng: "Tell me about yourself.", bng: "আপনার নিজের সম্পর্কে কিছু বলুন।", desc: "ইন্টারভিউতে সবচেয়ে বেশি জিজ্ঞেস করা প্রথম ও প্রধান প্রশ্ন।" },
                { eng: "I have experience in web development.", bng: "আমার ওয়েব ডেভেলপমেন্টের অভিজ্ঞতা আছে।", desc: "নিজের পেশাদার কাজের অভিজ্ঞতা সংক্ষেপে তুলে ধরার সেন্টেন্স ফরম্যাট।" },
                { eng: "I am looking for opportunities to grow.", bng: "আমি উন্নতির নতুন সুযোগ খুঁজছি।", desc: "ক্যারিয়ারের ভবিষ্যৎ পরিকল্পনা বা কেন চাকরি বদল করতে চান তা বোঝাতে ব্যবহৃত হয়।" },
                { eng: "I work well under pressure.", bng: "আমি চাপের মধ্যে ভালো কাজ করতে পারি।", desc: "নিজের মানসিক দৃঢ়তা ও সমস্যা সমাধানের ক্ষমতা প্রকাশ করার বাক্য।" }
            ],
            dialogue: [
                { sender: "Interviewer", text: "Welcome, Bristy. To start, could you please tell me a little about yourself?", translation: "স্বাগতম, বৃষ্টি। শুরু করার জন্য, আপনি কি আপনার নিজের সম্পর্কে সংক্ষেপে কিছু বলবেন?" },
                { sender: "Bristy", text: "Thank you. I have a background in web development with two years of experience. I specialize in HTML, CSS, and JavaScript.", translation: "ধন্যবাদ। আমি গত দুই বছর ধরে ওয়েব ডেভেলপার হিসেবে কাজ করছি। আমি এইচটিএমএল, সিএসএস এবং জাভাস্ক্রিপ্ট দিয়ে কাজ করতে পারদর্শী।" },
                { sender: "Interviewer", text: "Excellent. Why do you want to join our software house?", translation: "চমৎকার। আপনি কেন আমাদের এই সফটওয়্যার ফার্মে যোগ দিতে চান?" },
                { sender: "Bristy", text: "I admire your company's innovative projects, and I believe my skills align perfectly with your team's goals.", translation: "আমি আপনাদের কোম্পানির উদ্ভাবনী প্রজেক্টগুলোর প্রশংসা করি এবং বিশ্বাস করি আমার ফ্রন্টএন্ড দক্ষতা আপনাদের লক্ষ্য অর্জনে সাহায্য করবে।" }
            ],
            grammar: [
                { title: "অতীতের কাজ ব্যাখ্যা করতে Action Verbs", tag: "ইন্টারভিউ", body: "অতীতের দায়িত্বের কথা বলতে 'I did' বা 'My work was' না বলে Action Verbs (যেমন: designed, created, managed, improved) ব্যবহার করুন।", examples: [
                    { eng: "I designed the frontend layout.", bng: "আমি ফ্রন্টএন্ড লেআউট ডিজাইন করেছিলাম।" },
                    { eng: "I improved page speed by 20%.", bng: "আমি পেজের লোড স্পিড ২০% বাড়িয়েছিলাম।" }
                ] }
            ]
        },
        {
            id: "chap-5",
            number: "অধ্যায় ৫",
            titleEn: "At the Airport",
            titleBn: "বিমানবন্দরে কথোপকথন",
            phrases: [
                { eng: "Where is the check-in desk for flight...", bng: "কত নম্বর ডেস্কে চেক-ইন হচ্ছে?", desc: "নিজের ফ্লাইটের লাগেজ ও টিকিট কনফার্ম করতে জিজ্ঞেস করা হয়।" },
                { eng: "May I see your passport and boarding pass?", bng: "আপনার পাসপোর্ট এবং বোর্ডিং পাসটি দেখতে পারি?", desc: "নিরাপত্তা কর্মী বা বিমান কর্মকর্তা কর্তৃক কুশল জিজ্ঞেসের বাক্য।" },
                { eng: "Is this bag allowed as hand luggage?", bng: "এই ব্যাগটি কি হ্যান্ড লাগেজ হিসেবে নেওয়া যাবে?", desc: "ব্যাগের সাইজ নিয়ে প্রশ্ন করার সঠিক পদ্ধতি।" }
            ],
            dialogue: [
                { sender: "Agent", text: "Good morning! Where are you flying to today?", translation: "শুভ সকাল! আপনি আজকে কোথায় ভ্রমণ করছেন?" },
                { sender: "Passenger", text: "Good morning! I am flying to London on flight BA 204.", translation: "শুভ সকাল! আমি লন্ডন যাচ্ছি ফ্লাইটে বিএ ২০৪।" },
                { sender: "Agent", text: "Great. May I have your passport and ticket, please?", translation: "চমৎকার। দয়া করে আপনার পাসপোর্ট এবং টিকিট পেতে পারি?" },
                { sender: "Passenger", text: "Here they are. I have one suitcase to check in and one hand bag.", translation: "এই নিন। আমার একটি সুটকেস আছে চেক-ইন করার জন্য আর একটি হ্যান্ড ব্যাগ।" }
            ],
            grammar: [
                { title: "অনুমতি চাইতে May I এর ব্যবহার", tag: "অনুমতি", body: "আনুষ্ঠানিক পরিস্থিতিতে অনুমতি চাইতে 'Can I' এর পরিবর্তে 'May I' ব্যবহার করা সবচেয়ে নম্র ও ভদ্র।" , examples: [
                    { eng: "May I sit here?", bng: "আমি কি এখানে বসতে পারি?" }
                ] }
            ]
        },
        {
            id: "chap-6",
            number: "অধ্যায় ৬",
            titleEn: "Daily Life Activities",
            titleBn: "দৈনন্দিন জীবনের কথাবার্তা",
            phrases: [
                { eng: "What time do you usually wake up?", bng: "তুমি সাধারণত কখন ঘুম থেকে ওঠো?", desc: "কারো সকালের রুটিন সম্পর্কে জানার প্রশ্ন।" },
                { eng: "I need to run some errands today.", bng: "আজকে আমার কিছু টুকটাক কাজ সারতে হবে।", desc: "বাজার করা, ব্যাংকে যাওয়া ইত্যাদি টুকটাক কাজের ক্ষেত্রে ব্যবহৃত ফ্রেজ।" },
                { eng: "Let's catch up over coffee this evening.", bng: "চল আজ সন্ধ্যায় কফি খেতে খেতে আড্ডা দেই।", desc: "বন্ধুদের সাথে আড্ডার আমন্ত্রণ জানানোর চমৎকার উপায়।" }
            ],
            dialogue: [
                { sender: "Siam", text: "Hey Abir! What are your plans for the weekend?", translation: "হে আবির! ছুটির দিনে তোমার পরিকল্পনা কী?" },
                { sender: "Abir", text: "Not much. I think I will clean my room and practice some English dialogues.", translation: "তেমন কিছু না। ভাবছি ঘর পরিষ্কার করবো এবং কিছু ইংরেজি কথোপকথন অনুশীলন করবো।" },
                { sender: "Siam", text: "That sounds productive! Do you want to join us for a football match on Sunday?", translation: "তাতে কাজ হবে! তুমি কি রবিবারে আমাদের সাথে ফুটবল খেলায় অংশ নিতে চাও?" },
                { sender: "Abir", text: "I would love to! Just let me know the time and venue.", translation: "আমি খুব আনন্দিত হবো! আমাকে শুধু সময় আর খেলার জায়গাটা জানিয়ে দিও।" }
            ],
            grammar: [
                { title: "errands শব্দের অর্থ", tag: "ভোকাবুলারি", body: "Errands (এরান্ডস) বলতে বোঝায় ছোটখাটো কাজ যেমন বিল দেওয়া, বাজার করা, বা কাউকে কোনো পার্সেল পৌঁছে দেওয়া।", examples: [
                    { eng: "I have to do some errands.", bng: "আমার কিছু জরুরি টুকটাক কাজ আছে।" }
                ] }
            ]
        },
        {
            id: "chap-7", number: "অধ্যায় ৭", titleEn: "Phone & Online Communication", titleBn: "ফোন ও অনলাইন যোগাযোগ",
            phrases: [
                { eng: "Could I speak to the manager, please?", bng: "ম্যানেজার সাহেবকে ফোন দিতে পারি?", desc: "ফোনে নির্দিষ্ট কাউকে চাওয়ার সবচেয়ে ভদ্র ও প্রচলিত উপায়।" },
                { eng: "I'm calling to inquire about my application.", bng: "আমি আমার আবেদন সম্পর্কে জানতে ফোন করেছি।", desc: "ফোনে নিজের উদ্দেশ্য স্পষ্টভাবে প্রকাশ করার নিয়ম।" },
                { eng: "Could you please hold the line for a moment?", bng: "দয়া করে এক মুহূর্ত ফোনে থাকবেন?", desc: "ফোনে কাউকে দাড়াতে বলার ভদ্র উপায়।" },
                { eng: "I'm afraid I have the wrong number.", bng: "মনে হচ্ছে আমি ভুল নম্বরে ফোন করেছি।", desc: "ভুল নম্বরে ফোন করলে মাফ চাওয়ার ভদ্র উপায়।" }
            ],
            dialogue: [
                { sender: "Caller", text: "Good morning. This is Abir speaking. Could I speak to the HR Manager, please?", translation: "শুভ সকাল। আমি আবির বলছি। HR ম্যানেজারের সাথে কি কথা বলতে পারি?" },
                { sender: "Receptionist", text: "Of course! Please hold the line for a moment. I will transfer your call.", translation: "অবশ্যই! দয়া করে এক মুহূর্ত ফোনে থাকুন। আমি আপনার কল ট্রান্সফার করছি।" },
                { sender: "HR Manager", text: "Hello, this is Sarah from HR. How may I help you today?", translation: "হ্যালো, আমি HR থেকে সারা বলছি। আজ আপনাকে কিভাবে সাহায্য করতে পারি?" },
                { sender: "Caller", text: "I'm calling to follow up on my job application submitted last week. My name is Abir.", translation: "আমি গত সপ্তাহে দাখিল করা চাকরির আবেদনের খোঁজ নিতে ফোন করেছি। আমার নাম আবির।" }
            ],
            grammar: [{ title: "ফোনে পরিচয় দেওয়ার নিয়ম", tag: "ফোন ইংরেজি", body: "ফোনে পরিচয় দিতে 'This is [name] speaking' বা 'This is [name] from [company]' ব্যবহার করুন।", examples: [{ eng: "Hello, this is Abir speaking.", bng: "হ্যালো, আমি আবির বলছি।" }, { eng: "May I ask who is calling, please?", bng: "কি জানতে পারি কে ফোন করেছেন?" }] }]
        },
        {
            id: "chap-8", number: "অধ্যায় ৮", titleEn: "Shopping & Bargaining", titleBn: "কেনাকাটা ও দরদাম",
            phrases: [
                { eng: "How much does this cost?", bng: "এটার দাম কত?", desc: "দোকানে যেকোনো পণ্যের দাম জানতে সবচেয়ে সাধারণ উপায়।" },
                { eng: "Do you have this in a different size?", bng: "এটি কি অন্য সাইজে পাওয়া যাবে?", desc: "পোশাক কেনার সময় সাইজ সম্পর্কে জিজ্ঞেস করার দরকারী বাক্য।" },
                { eng: "Is there any discount available?", bng: "কোনো ছাড় পাওয়া যাবে?", desc: "দোকানে দরদাম বা ডিসকাউন্ট চাওয়ার ভদ্র উপায়।" },
                { eng: "I'll take it. Can I pay by card?", bng: "আমি নেবো। কার্ডে পেমেন্ট করতে পারবো?", desc: "পণ্য কেনার সিদ্ধান্ত নিয়ে পেমেন্ট পদ্ধতি জানতে চাওয়ার বাক্য।" }
            ],
            dialogue: [
                { sender: "Customer", text: "Excuse me, how much does this blue jacket cost?", translation: "মাফ করবেন, এই নীল জ্যাকেটটির দাম কত?" },
                { sender: "Shopkeeper", text: "That one is 1,500 taka. It's made of premium quality cotton.", translation: "ভ্যালাটা ১,৫০০ টাকা। এটি প্রিমিয়াম মানের কটন দিয়ে তৈরি।" },
                { sender: "Customer", text: "That's a bit expensive. Is there any discount available?", translation: "এটা একটু বেশি। কোনো ছাড় পাওয়া যাবে?" },
                { sender: "Shopkeeper", text: "For you, I can do 1,200. That's my best price. Shall I wrap it up?", translation: "আপনার জন্য ১,২০০ দিতে পারি। এটা আমার সর্বনিম্ন দাম। প্যাক করে দিবো?" }
            ],
            grammar: [{ title: "'Can' বনাম 'Could' অনুমতি চাইতে", tag: "ভদ্রতা", body: "'Could' সবসময় 'Can' এর চেয়ে বেশি ভদ্র। দোকান বা অফিসে 'Could I...?' ব্যবহার করুন।", examples: [{ eng: "Could I see the receipt, please?", bng: "দয়া করে কি রসিদটি দেখতে পারি?" }] }]
        },
        {
            id: "chap-9", number: "অধ্যায় ৯", titleEn: "At the Doctor's", titleBn: "ডাক্তারের সাথে কথাবার্তা",
            phrases: [
                { eng: "I'd like to make an appointment to see the doctor.", bng: "আমি ডাক্তারের সাথে অ্যাপয়েন্টমেন্ট নিতে চাই।", desc: "সিরিয়াল নিতে ডাক্তারের সাথে দেখা করতে যে বাক্য বলতে হয়।" },
                { eng: "I have a sharp pain in my chest.", bng: "আমার বুকে তীব্র ব্যথা হচ্ছে।", desc: "শরীরের রোগলক্ষণ বর্ণনা করতে ব্যথার সাথে স্থানের উল্লেখ করুন।" },
                { eng: "I've been feeling dizzy and have a headache.", bng: "আমার মাথা ঘুরছে ও মাথাব্যথা হচ্ছে।", desc: "রোগলক্ষণ বর্ণনা করতে Present Perfect Continuous Tense ব্যবহার করতে হয়।" },
                { eng: "How long should I take this medication?", bng: "আমাকে কতদিন এই ওষুধ খেতে হবে?", desc: "ডাক্তারের নির্দেশ সম্পর্কে জানতে জিজ্ঞেস করার সাধারণ পদ্ধতি।" }
            ],
            dialogue: [
                { sender: "Doctor", text: "Good morning! Please have a seat. What seems to be the problem today?", translation: "শুভ সকাল! দয়া করে বসুন। আজকে কোন সমস্যা বোধ হচ্ছে?" },
                { sender: "Patient", text: "Doctor, I've been feeling dizzy for two days and I have a terrible headache.", translation: "ডাক্তার, দুই দিন ধরে আমার মাথা ঘুরছে ও ভয়ানক মাথাব্যথা হচ্ছে।" },
                { sender: "Doctor", text: "I see. Have you been drinking enough water? Dehydration can cause these symptoms.", translation: "বুঝতে পারছি। আপনি কি যথেষ্ট পানি পান করছেন? ডিহাইড্রেশনে এই রকম লক্ষণ দেখা দিতে পারে।" },
                { sender: "Patient", text: "Probably not enough. I'll make sure to drink more. What medication do you recommend?", translation: "সম্ভবত যথেষ্ট নয়। আমি নিশ্চিতভাবে বেশি পানি খাবো। আপনি কোন ওষুধ সুপারিশ করবেন?" }
            ],
            grammar: [{ title: "Present Perfect Continuous: লক্ষণ কতদিন ধরে", tag: "ডাক্তারি", body: "ডাক্তারের কাছে রোগলক্ষণ বর্ণনা করতে 'I've been feeling...' ফরম্যাট ব্যবহার করুন। এটি বোঝায় লক্ষণটি কতদিন ধরে চলছে।", examples: [{ eng: "I've been having a fever for three days.", bng: "তিন দিন ধরে আমার জ্বর হচ্ছে।" }] }]
        },
        {
            id: "chap-10", number: "অধ্যায় ১০", titleEn: "Classroom & Academic English", titleBn: "শ্রেণিকর্ম ও পড়াশোনার ইংরেজি",
            phrases: [
                { eng: "Could you please clarify that point?", bng: "আপনি কি দয়া করে বিষয়টি স্পষ্ট করবেন?", desc: "শিক্ষকের কাছে স্পষ্টকরণ চাওয়ার ভদ্র উপায়।" },
                { eng: "I didn't quite catch that. Could you say it again?", bng: "ঠিক বুঝতে পারিনি। আবার বলতে পারবেন?", desc: "ক্লাসে আবার বলতে বলার সবচেয়ে ভালো উপায়।" },
                { eng: "In my opinion, this approach is more effective.", bng: "আমার মতে, এই পদ্ধতিটি আরও কার্যকর।", desc: "ক্লাস ডিসকাশনে নিজের মত প্রকাশ করতে ব্যবহার করা হয়।" },
                { eng: "Could I submit this assignment a day later?", bng: "আমি কি এই অ্যাসাইনমেন্ট একদিন পরে জমা দিতে পারি?", desc: "শিক্ষকের কাছে সময় বাড়ানোর অনুরোধ জানানোর ভদ্র পদ্ধতি।" }
            ],
            dialogue: [
                { sender: "Student", text: "Excuse me, Professor. I didn't quite catch the last point about passive voice. Could you clarify it?", translation: "মাফ করবেন স্যার। Passive Voice সম্পর্কে শেষ পয়েন্টটি আমি ঠিক বুঝতে পারিনি। আপনি কি বিস্তারিত বলবেন?" },
                { sender: "Professor", text: "Of course! In passive voice, the object of an action becomes the subject. For example: 'The book was written by Abir.'", translation: "অবশ্যই! Passive Voice-এ কাজের বস্তুটি Subject হয়ে যায়। যেমন: 'বইটি আবির লিখেছিলেন।'" },
                { sender: "Student", text: "Thank you! When do we use the present perfect tense?", translation: "ধন্যবাদ! Present Perfect Tense কখন ব্যবহার করতে হয়?" },
                { sender: "Professor", text: "We use it when a past action has a connection to the present. Example: 'I have studied English for five years.'", translation: "অতীতের কোনো কাজ যখন বর্তমানের সাথে সম্পর্কিত, তখন এটি ব্যবহার হয়। যেমন: 'আমি পাঁচ বছর ধরে ইংরেজি পড়েছি।'" }
            ],
            grammar: [{ title: "'In my opinion' দিয়ে মত প্রকাশ", tag: "মতামত", body: "নিজের মত বলতে বিভিন্ন expression ব্যবহার করুন: In my opinion / From my perspective / I believe that / As far as I'm concerned", examples: [{ eng: "In my opinion, listening to podcasts improves English fast.", bng: "আমার মতে, পডকাস্ট শোনা দ্রুত ইংরেজি উন্নত করে।" }] }]
        },
        {
            id: "chap-11", number: "অধ্যায় ১১", titleEn: "Talking About Weather", titleBn: "আবহাওয়া নিয়ে কথাবার্তা",
            phrases: [
                { eng: "What's the weather like today?", bng: "আজকের আবহাওয়া কেমন?", desc: "আবহাওয়া সম্পর্কে জানতে সবচেয়ে প্রচলিত প্রশ্ন।" },
                { eng: "It's absolutely scorching today, isn't it?", bng: "আজ ভয়ংকর গরম, তাই না?", desc: "অসহনীয় গরমের কথা বলতে 'scorching' ব্যবহার করুন।" },
                { eng: "I heard it might rain this afternoon.", bng: "শুনলাম আজ বিকেলে বৃষ্টি হতে পারে।", desc: "আবহাওয়ার পূর্বাভাস দিতে 'I heard' বা 'It might...' ব্যবহার করুন।" },
                { eng: "The monsoon season is just around the corner.", bng: "বর্ষাকাল প্রায় চলেই এসেছে।", desc: "কোনো ঘটনা আসন্ন বোঝাতে 'just around the corner' ইডিয়াম ব্যবহার করুন।" }
            ],
            dialogue: [
                { sender: "Mitu", text: "Wow, it's really hot today! What's the weather like where you are?", translation: "ওহ, আজ সত্যিই অনেক গরম! তোমার ওখানে আবহাওয়া কেমন?" },
                { sender: "Abir", text: "It's cloudy here but warm. I heard it might rain this afternoon. Did you bring an umbrella?", translation: "এখানে মেঘলা কিন্তু গরম। শুনলাম বিকেলে বৃষ্টি হতে পারে। তুমি কি ছাতা এনেছো?" },
                { sender: "Mitu", text: "No, I didn't! I should have checked the weather forecast this morning.", translation: "না, আনিনি! আজ সকালে আবহাওয়ার পূর্বাভাস দেখা উচিত ছিল।" },
                { sender: "Abir", text: "Don't worry! I have an extra one. Every cloud has a silver lining!", translation: "চিন্তা করো না! আমার কাছে একটা অতিরিক্ত আছে। প্রত্যেক দুর্দশার মধ্যেও ভালো কিছু থাকে!" }
            ],
            grammar: [{ title: "Tag Questions দিয়ে সম্মতি যাচাই", tag: "ব্যাকরণ", body: "'তাই না?' বলতে ইংরেজিতে Tag Question ব্যবহার করা হয়। বাক্য সদর্থক হলে বিপরীত Auxiliary Verb ব্যবহার করতে হয়।", examples: [{ eng: "It's hot today, isn't it?", bng: "আজ গরম, তাই না?" }, { eng: "You study English, don't you?", bng: "তুমি ইংরেজি পড়ো, তাই না?" }] }]
        },
        {
            id: "chap-12", number: "অধ্যায় ১২", titleEn: "Technology & Social Media", titleBn: "প্রযুক্তি ও সোশ্যাল মিডিয়া",
            phrases: [
                { eng: "Can you share that link with me?", bng: "তুমি কি আমার সাথে লিংকটা শেয়ার করতে পারবে?", desc: "অনলাইনে কোনো লিংক বা তথ্য শেয়ার করতে বলার সাধারণ উপায়।" },
                { eng: "My internet connection is not working properly.", bng: "আমার ইন্টারনেট কানেকশন ঠিকমতো কাজ করছে না।", desc: "ইন্টারনেট সমস্যা প্রকাশ করার সহজ বাক্য।" },
                { eng: "Could you turn on the camera during the meeting?", bng: "মিটিংয়ের সময় কি ক্যামেরা চালু করতে পারবেন?", desc: "অনলাইন মিটিংয়ে ক্যামেরা চালু করতে অনুরোধ করার ভদ্র উপায়।" },
                { eng: "I think we got disconnected. Let me call you back.", bng: "মনে হয় সংযোগ কেটে গেছে। আমি তোমাকে আবার ফোন করছি।", desc: "কলে সংযোগ বিচ্ছিন্ন হলে তা বলার উপায়।" }
            ],
            dialogue: [
                { sender: "Rafi", text: "Hey Abir! Have you seen the new AI chatbot everyone is talking about on social media?", translation: "হে আবির! সোশ্যাল মিডিয়ায় সবাই যে নতুন AI চ্যাটবটের কথা বলছে সেটা দেখেছো?" },
                { sender: "Abir", text: "Yes! I tried it yesterday. It's incredible. You can even practice English conversation with it.", translation: "হ্যাঁ! গতকাল ব্যবহার করে দেখেছি। এটা অবিশ্বাস্য। তুমি এমনকি এর সাথে ইংরেজি কথোপকথন অনুশীলনও করতে পারো।" },
                { sender: "Rafi", text: "Really? That's amazing! Do you think technology is making language learning easier?", translation: "সত্যিই? এটা দারুণ! তুমি কি মনে করো প্রযুক্তি ভাষা শেখা সহজ করে দিচ্ছে?" },
                { sender: "Abir", text: "Absolutely! Apps, podcasts, and AI tutors have made English accessible to everyone, anywhere.", translation: "একদম! অ্যাপ, পডকাস্ট এবং AI টিউটর পৃথিবীর যেকোনো জায়গায় সবার জন্য ইংরেজিকে সহজলভ্য করে দিয়েছে।" }
            ],
            grammar: [{ title: "প্রযুক্তি বর্ণনায় Present Perfect", tag: "আধুনিক ইংরেজি", body: "নতুন প্রযুক্তি বা সাম্প্রতিক পরিবর্তন বর্ণনা করতে Present Perfect Tense ব্যবহার করুন।", examples: [{ eng: "Technology has transformed the way we learn English.", bng: "প্রযুক্তি আমাদের ইংরেজি শেখার পদ্ধতিকে বদলে দিয়েছে।" }, { eng: "Social media has made global communication easier.", bng: "সোশ্যাল মিডিয়া বৈশ্বিক যোগাযোগ সহজ করে দিয়েছে।" }] }]
        },
        {
            id: "chap-13", number: "অধ্যায় ১৩", titleEn: "Expressing Emotions & Opinions", titleBn: "অনুভূতি ও মতামত প্রকাশ",
            phrases: [
                { eng: "I'm absolutely thrilled about this opportunity.", bng: "এই সুযোগ পেয়ে আমি সত্যিই উত্তেজিত।", desc: "অত্যন্ত খুশি বা উত্সাহিত অনুভব করার কথা প্রকাশ করার উপায়।" },
                { eng: "To be honest, I'm a bit nervous about the presentation.", bng: "সত্যি বলতে, উপস্থাপনা নিয়ে আমি একটু নার্ভাস।", desc: "সততার সাথে নিজের অনুভূতি প্রকাশ করার ভদ্র উপায়।" },
                { eng: "I'm not sure I agree with that point.", bng: "আমি নিশ্চিত নই যে আমি এই বিষয়ে একমত।", desc: "ভিন্নমত পোষণ করার সরাসরি কিন্তু ভদ্র উপায়।" },
                { eng: "That's a great point! I hadn't thought of it that way.", bng: "এটা একটি দুর্দান্ত বিষয়! আমি এভাবে ভাবিনি।", desc: "কারো ভালো ধারণার প্রশংসা করার এবং উত্সাহ দেওয়ার উপায়।" }
            ],
            dialogue: [
                { sender: "Sara", text: "Hey Abir, how did your English presentation go today?", translation: "হে আবির, আজ তোমার ইংরেজি উপস্থাপনা কেমন হলো?" },
                { sender: "Abir", text: "To be honest, I was terrified at first, but once I started speaking, I felt more confident.", translation: "সত্যি বলতে, প্রথমে ভয় পাচ্ছিলাম, কিন্তু বলা শুরু করার পর আরও আত্মবিশ্বাসী মনে হলো।" },
                { sender: "Sara", text: "That's amazing! I'm absolutely thrilled for you. How did the audience react?", translation: "এটা দারুণ! তোমার জন্য আমি সত্যিই উত্তেজিত। দর্শকরা কেমন প্রতিক্রিয়া দেখালো?" },
                { sender: "Abir", text: "They were engaged and asked lots of questions. I feel like my English is finally improving!", translation: "তারা মনোযোগ দিয়ে শুনলো এবং অনেক প্রশ্ন করলো। মনে হচ্ছে আমার ইংরেজি অবশেষে উন্নত হচ্ছে!" }
            ],
            grammar: [{ title: "অনুভূতি প্রকাশের বিভিন্ন উপায়", tag: "আবেগ", body: "ইংরেজিতে অনুভূতি প্রকাশ করতে সরাসরি adjective ব্যবহার করুন। 'Very happy' এর পরিবর্তে: thrilled, overjoyed, ecstatic। 'Very sad' এর পরিবর্তে: devastated, heartbroken, distraught ব্যবহার করুন।", examples: [{ eng: "I'm absolutely thrilled about this news.", bng: "এই খবরে আমি সত্যিই উত্তেজিত।" }, { eng: "I was devastated when I missed the exam.", bng: "পরীক্ষা মিস করলে আমি মানসিকভাবে ভেঙে পড়েছিলাম।" }] }]
        },
        {
            id: "chap-14", number: "অধ্যায় ১৪", titleEn: "Travel & Tourism", titleBn: "ভ্রমণ ও পর্যটন",
            phrases: [
                { eng: "Where can I exchange currency?", bng: "কোথায় টাকা ভাঙাতে পারবো?", desc: "বিদেশে বা নতুন দেশে গেলে মুদ্রা বিনিময়ের জায়গা জিজ্ঞেস করার উপায়।" },
                { eng: "Could I have a room with a view, please?", bng: "দয়া করে কি দৃশ্য দেখা যায় এমন একটি ঘর পেতে পারি?", desc: "হোটেলে নির্দিষ্ট ধরনের রুম চাওয়ার ভদ্র উপায়।" },
                { eng: "What are the must-see places around here?", bng: "এই এলাকায় অবশ্যই দেখার মতো জায়গাগুলো কি?", desc: "স্থানীয় পর্যটন আকর্ষণ সম্পর্কে জানতে চাওয়ার প্রশ্ন।" },
                { eng: "How long does the journey take from here?", bng: "এখান থেকে যাত্রায় কতক্ষণ সময় লাগে?", desc: "গন্তব্যে যেতে কত সময় লাগবে তা জানার উপায়।" }
            ],
            dialogue: [
                { sender: "Tourist", text: "Excuse me! We just arrived in Cox's Bazar. What are the must-see places around here?", translation: "মাফ করবেন! আমরা এইমাত্র কক্সবাজারে এসেছি। এখানে অবশ্যই দেখার মতো জায়গাগুলো কি?" },
                { sender: "Local", text: "Welcome! You must visit the Inani Beach, Himchori waterfall, and the local seafood market.", translation: "স্বাগতম! আপনাকে অবশ্যই ইনানী বিচ, হিমচুরি ঝরনা এবং স্থানীয় সামুদ্রিক খাবারের বাজার পরিদর্শন করতে হবে।" },
                { sender: "Tourist", text: "Sounds wonderful! How long does it take to get to Inani Beach from here?", translation: "শুনতে দারুণ! এখান থেকে ইনানী বিচে যেতে কতক্ষণ লাগে?" },
                { sender: "Local", text: "It's about a 45-minute drive south. You can rent a CNG or take a local bus.", translation: "প্রায় ৪৫ মিনিটের দক্ষিণে গাড়িতে। আপনি একটি সিএনজি ভাড়া করতে বা স্থানীয় বাসে যেতে পারেন।" }
            ],
            grammar: [{ title: "ভ্রমণে Question Tags ও Modal Verbs", tag: "ভ্রমণ", body: "ভ্রমণকালে সাহায্য চাইতে বিভিন্ন Modal Verb ব্যবহার করুন: Could, Would, Might, Should। এগুলো কথাকে আরও ভদ্র করে তোলে।", examples: [{ eng: "Could you recommend a good local restaurant?", bng: "আপনি কি একটি ভালো স্থানীয় রেস্তোরাঁ সুপারিশ করতে পারেন?" }, { eng: "Would you mind taking a photo of us?", bng: "আপনি কি আমাদের একটি ছবি তুলবেন?" }] }]
        },
        {
            id: "chap-15", number: "অধ্যায় ১৫", titleEn: "Business & Professional English", titleBn: "ব্যবসায়িক ও পেশাদার ইংরেজি",
            phrases: [
                { eng: "Let's schedule a meeting for next week.", bng: "আগামী সপ্তাহে একটি মিটিং নির্ধারণ করা যাক।", desc: "পেশাদার পরিবেশে মিটিং আয়োজন করার সরাসরি এবং কার্যকর বাক্য।" },
                { eng: "Could you please send me the report by Friday?", bng: "আপনি কি দয়া করে শুক্রবারের মধ্যে রিপোর্টটি পাঠাতে পারবেন?", desc: "কর্মক্ষেত্রে কোনো কাজ নির্দিষ্ট সময়ের মধ্যে সম্পন্ন করতে অনুরোধ করার ভদ্র উপায়।" },
                { eng: "I'd like to propose a new strategy for our marketing campaign.", bng: "আমি আমাদের মার্কেটিং ক্যাম্পেইনের জন্য একটি নতুন কৌশল প্রস্তাব করতে চাই।", desc: "মিটিংয়ে নতুন প্রস্তাব উপস্থাপন করার পেশাদার উপায়।" },
                { eng: "The project is on track and will be delivered on time.", bng: "প্রজেক্টটি সঠিক পথে আছে এবং সময়মতো ডেলিভারি হবে।", desc: "প্রজেক্টের অগ্রগতি সম্পর্কে ম্যানেজারকে আপডেট দেওয়ার বাক্য।" }
            ],
            dialogue: [
                { sender: "Manager", text: "Good morning, team. Let's start today's meeting. Abir, can you give us an update on the project?", translation: "শুভ সকাল, টিম। আজকের মিটিং শুরু করা যাক। আবির, তুমি কি আমাদের প্রজেক্টের আপডেট দিতে পারবে?" },
                { sender: "Abir", text: "Good morning! The project is on track. We've completed 75% of the development phase and will finish by Friday.", translation: "শুভ সকাল! প্রজেক্টটি সঠিক পথে আছে। আমরা ডেভেলপমেন্টের ৭৫% সম্পন্ন করেছি এবং শুক্রবারের মধ্যে শেষ করবো।" },
                { sender: "Manager", text: "Excellent work! I'd like to propose that we present our findings to the client next Tuesday.", translation: "চমৎকার কাজ! আমি প্রস্তাব করতে চাই যে আমরা আগামী মঙ্গলবার ক্লায়েন্টের কাছে আমাদের ফলাফল উপস্থাপন করি।" },
                { sender: "Abir", text: "That sounds perfect. I'll prepare a detailed presentation and have it ready by Monday morning.", translation: "এটি নিখুঁত শোনাচ্ছে। আমি একটি বিস্তারিত উপস্থাপনা তৈরি করবো এবং সোমবার সকালের মধ্যে প্রস্তুত করবো।" }
            ],
            grammar: [{ title: "পেশাদার ইংরেজিতে Formal Language", tag: "পেশাদারিত্ব", body: "অফিসে বা ব্যবসায়িক পরিবেশে কথা বলার সময় সংক্ষিপ্ত রূপ এড়িয়ে চলুন। 'I'm' এর বদলে 'I am', 'don't' এর বদলে 'do not' ব্যবহার করুন।", examples: [{ eng: "I would like to schedule a meeting at your earliest convenience.", bng: "আপনার সুবিধামতো সবচেয়ে দ্রুত সময়ে একটি মিটিং নির্ধারণ করতে চাই।" }, { eng: "Please find the attached report for your review.", bng: "দয়া করে পর্যালোচনার জন্য সংযুক্ত রিপোর্টটি দেখুন।" }] }]
        }
    ];

    const coachPhrases = [
        { eng: "Could you please tell me how to get to the railway station?", bng: "দয়া করে আমাকে বলবেন কিভাবে রেলওয়ে স্টেশনে যেতে হবে?" },
        { eng: "Would you mind closing the door, please?", bng: "দয়া করে কি দরজাটা বন্ধ করবেন?" },
        { eng: "I would like to order a cup of hot coffee.", bng: "আমি এক কাপ গরম কফি অর্ডার করতে চাই।" },
        { eng: "It is nice to meet you after such a long time.", bng: "অনেক দিন পর আপনার সাথে দেখা হয়ে ভালো লাগলো।" },
        { eng: "I am looking for an opportunity to improve my coding skills.", bng: "আমি আমার কোডিং দক্ষতা উন্নত করার একটি সুযোগ খুঁজছি।" },
        { eng: "Where is the nearest shopping mall around here?", bng: "এখানে সবচেয়ে কাছের শপিং মলটি কোথায়?" },
        { eng: "Could you repeat that more slowly, please?", bng: "দয়া করে কথাটি আর একটু আস্তে বলবেন কি?" },
        { eng: "Practice makes perfect when learning spoken English.", bng: "স্পোকেন ইংলিশ শেখার ক্ষেত্রে অনুশীলনই মানুষকে নিখুঁত করে তোলে।" },
        { eng: "Hello, I am practicing English with Abir on GitHub Pages.", bng: "হ্যালো, আমি গিটহাব পেজে আবিরের সাথে ইংরেজি অনুশীলন করছি।" },
        { eng: "Do you have any recommendations for a local restaurant?", bng: "আশেপাশের কোনো ভালো রেস্তোরাঁ সম্পর্কে আপনার কোনো পরামর্শ আছে?" },
        { eng: "Excuse me, does this bus go to the airport directly?", bng: "মাফ করবেন, এই বাসটি কি সরাসরি বিমানবন্দরে যায়?" },
        { eng: "I believe diligence is the key to acquiring new languages.", bng: "আমি বিশ্বাস করি নতুন ভাষা অর্জনের মূল চাবিকাঠি হলো অধ্যবসায়।" },
        { eng: "May I ask what time the library closes today?", bng: "কি জানতে পারি লাইব্রেরি আজ কটায় বন্ধ হয়?" },
        { eng: "I completely agree with what you just said.", bng: "আপনি যা বললেন তার সাথে আমি সম্পূর্ণ একমত।" },
        { eng: "I'm afraid I don't quite understand. Could you rephrase that?", bng: "আমি ঠিক বুঝতে পারছিনা। অন্যভাবে বলতে পারবেন?" },
        { eng: "Let me think about it and get back to you by tomorrow.", bng: "আমাকে একটু ভাবতে দিন এবং আগামীকালের মধ্যে জানাবো।" },
        { eng: "I really appreciate your help and ongoing support.", bng: "আপনার সাহায্য ও সমর্থনের জন্য আমি সত্যিই কৃতজ্ঞ।" },
        { eng: "Would it be possible to reschedule our meeting to Thursday?", bng: "কি আমাদের মিটিং বৃহস্পতিবারে পরিবর্তন করা সম্ভব?" },
        { eng: "I haven't seen you in ages! What have you been up to lately?", bng: "অনেক দিন দেখা নেই! আজকাল কি করছো?" },
        { eng: "Could you please send me the details via email?", bng: "আপনি কি দয়া করে বিস্তারিত তথ্য ইমেইলে পাঠাতে পারবেন?" },
        { eng: "On the other hand, there are many advantages to learning online.", bng: "অন্যদিকে, অনলাইনে শেখার অনেক সুবিধা আছে।" },
        { eng: "To be honest, speaking English in public was terrifying at first.", bng: "সত্যি বলতে, প্রথমে প্রকাশ্যে ইংরেজি বলা ভয়ানক লাগতো।" },
        { eng: "Consistency is more important than studying intensively just once a week.", bng: "নিয়মিততা সপ্তাহে একবার তীব্রভাবে পড়ার চেয়ে বেশি গুরুত্বপূর্ণ।" },
        { eng: "Don't hesitate to ask for help whenever you need it.", bng: "যখনই সাহায্য দরকার হয়, সংকোচ না করে জিজ্ঞেস করো।" },
        { eng: "You have made remarkable progress in your English speaking.", bng: "ইংরেজি বলার দক্ষতায় তুমি সত্যিই দুর্দান্ত উন্নতি করেছো।" },
        { eng: "There is no shortcut to mastering the English language.", bng: "ইংরেজি ভাষায় দক্ষতা অর্জনের কোনো শর্টকাট নেই।" },
        { eng: "I strongly suggest keeping a vocabulary journal every single day.", bng: "আমি দৃঢ়ভাবে পরামর্শ দিচ্ছি প্রতিদিন একটি শব্দের নোটবুক রাখার।" },
        { eng: "Not only did she practice daily, but she also taught others.", bng: "শুধু প্রতিদিন অনুশীলন নয়, সে অন্যদেরও শিখিয়েছিল।" }
    ];

    // ==========================================
    // --- 2. APPLICATION STATE MANAGEMENT ---
    // ==========================================

    let words = [];
    let customWords = [];
    let bookmarkedWords = [];
    let bookmarkedPhrases = [];
    let activeChapter = spokenChapters[0];
    let userXP = 0;
    let userStreak = 0;
    let quizAccuracyHistory = [];
    
    // Gemini API Setup
    let geminiApiKey = "";
    let tutorChatHistory = [];

    // UI Selectors
    const navItems = document.querySelectorAll(".nav-item");
    const contentSections = document.querySelectorAll(".content-section");
    
    // Profile Elements
    const profileAvatar = document.getElementById("profileAvatar");
    const profileXp = document.getElementById("profileXp");
    const sidebarStreakCount = document.getElementById("sidebarStreakCount");
    
    // Modal Selectors
    const addWordModal = document.getElementById("addWordModal");
    const addWordModalBtn = document.getElementById("addWordModalBtn");
    const closeAddWordModalBtn = document.getElementById("closeAddWordModalBtn");
    const btnCancelAddWord = document.getElementById("btnCancelAddWord");
    const addWordForm = document.getElementById("addWordForm");
    
    // Word Book Selectors
    const wordsGridContainer = document.getElementById("wordsGridContainer");
    const wordSearchInput = document.getElementById("wordSearchInput");
    const categoryBtns = document.querySelectorAll(".category-btn");
    const dictLoader = document.getElementById("dictLoader");
    
    // Quiz Selectors
    const quizView = document.getElementById("quizView");
    const wordbookMainView = document.getElementById("wordbook-main-view");
    const quizActiveCard = document.getElementById("quizActiveCard");
    const quizResultsCard = document.getElementById("quizResultsCard");
    const quizQuestionNum = document.getElementById("quizQuestionNum");
    const quizQuestionText = document.getElementById("quizQuestionText");
    const quizOptionsWrapper = document.getElementById("quizOptionsWrapper");
    const quizNextBtn = document.getElementById("quizNextBtn");
    const quizProgressFill = document.getElementById("quizProgressFill");
    const quizResultPercent = document.getElementById("quizResultPercent");
    const quizResultCircle = document.getElementById("quizResultCircle");
    const quizResultFraction = document.getElementById("quizResultFraction");
    const quizResultXp = document.getElementById("quizResultXp");
    const quizResultFeedback = document.getElementById("quizResultFeedback");
    const quizRetryBtn = document.getElementById("quizRetryBtn");
    const quizCloseBtn = document.getElementById("quizCloseBtn");
    const quizTimerVal = document.getElementById("quizTimerVal");
    
    // Flashcard Selectors
    const flashcardsView = document.getElementById("flashcardsView");
    const closeFlashcardsBtn = document.getElementById("closeFlashcardsBtn");
    const activeFlashcard = document.getElementById("activeFlashcard");
    const flashcardProgressCounter = document.getElementById("flashcardProgressCounter");
    const fcardPos = document.getElementById("fcardPos");
    const fcardSpelling = document.getElementById("fcardSpelling");
    const fcardIpa = document.getElementById("fcardIpa");
    const fcardMeaning = document.getElementById("fcardMeaning");
    const fcardExample = document.getElementById("fcardExample");
    const fcardPrevBtn = document.getElementById("fcardPrevBtn");
    const fcardNextBtn = document.getElementById("fcardNextBtn");
    const fcardSpeakBtn = document.getElementById("fcardSpeakBtn");
    
    // Spoken Book Selectors
    const spokenChaptersContainer = document.getElementById("spokenChaptersContainer");
    const activeChapTitleEn = document.getElementById("activeChapTitleEn");
    const activeChapTitleBn = document.getElementById("activeChapTitleBn");
    const chapterPhrasesList = document.getElementById("chapterPhrasesList");
    const dialogueBubblesContainer = document.getElementById("dialogueBubblesContainer");
    const chapterGrammarList = document.getElementById("chapterGrammarList");
    const charNameA = document.getElementById("charNameA");
    const charNameB = document.getElementById("charNameB");
    const btnPlayAllDialogue = document.getElementById("btnPlayAllDialogue");
    const btnStartRoleplay = document.getElementById("btnStartRoleplay");
    const roleplayHud = document.getElementById("roleplayHud");
    const rpHudCharName = document.getElementById("rpHudCharName");
    const rpHudPrevBtn = document.getElementById("rpHudPrevBtn");
    const rpHudNextBtn = document.getElementById("rpHudNextBtn");
    const rpHudRecordBtn = document.getElementById("rpHudRecordBtn");
    const rpHudExitBtn = document.getElementById("rpHudExitBtn");
    
    // Roleplay Modal
    const roleplayConfigModal = document.getElementById("roleplayConfigModal");
    const closeRoleplayConfigBtn = document.getElementById("closeRoleplayConfigBtn");
    const rpSelectCharA = document.getElementById("rpSelectCharA");
    const rpSelectCharB = document.getElementById("rpSelectCharB");
    const rpCharAName = document.getElementById("rpCharAName");
    const rpCharBName = document.getElementById("rpCharBName");
    const rpCharAInitial = document.getElementById("rpCharAInitial");
    const rpCharBInitial = document.getElementById("rpCharBInitial");
    const btnCancelRoleplay = document.getElementById("btnCancelRoleplay");
    const btnLaunchRoleplay = document.getElementById("btnLaunchRoleplay");
    
    // Voice Coach Selectors
    const coachSentenceTarget = document.getElementById("coachSentenceTarget");
    const coachSentenceTranslation = document.getElementById("coachSentenceTranslation");
    const coachBtnListen = document.getElementById("coachBtnListen");
    const coachBtnNext = document.getElementById("coachBtnNext");
    const coachMicBtn = document.getElementById("coachMicBtn");
    const coachWave = document.getElementById("coachWave");
    const coachStatusText = document.getElementById("coachStatusText");
    const coachResultsContainer = document.getElementById("coachResultsContainer");
    const coachVerdict = document.getElementById("coachVerdict");
    const coachScore = document.getElementById("coachScore");
    const coachComparisonDiff = document.getElementById("coachComparisonDiff");
    const coachUserTranscript = document.getElementById("coachUserTranscript");

    // AI Chat UI Selectors
    const tutorChatMessages = document.getElementById("tutorChatMessages");
    const tutorChatInput = document.getElementById("tutorChatInput");
    const tutorChatSendBtn = document.getElementById("tutorChatSendBtn");
    const suggestionChips = document.querySelectorAll(".suggestion-chip");
    const apiKeyStatusTag = document.getElementById("apiKeyStatusTag");
    const tempApiKeyInput = document.getElementById("tempApiKeyInput");
    const btnSaveTempApiKey = document.getElementById("btnSaveTempApiKey");
    
    // Saved Items Tab
    const bookmarkWordsGrid = document.getElementById("bookmarkWordsGrid");
    const bookmarkPhrasesList = document.getElementById("bookmarkPhrasesList");
    const btnBookmarkWordsTab = document.getElementById("btnBookmarkWordsTab");
    const btnBookmarkPhrasesTab = document.getElementById("btnBookmarkPhrasesTab");

    // Theme Selector
    const themeToggleBtn = document.getElementById("themeToggleBtn");

    // XP constants
    const XP_PER_QUIZ_QUESTION = 10;
    const XP_PER_ROLEPLAY = 50;
    const XP_PRONUNCIATION_COACH = 40;

    // ==========================================
    // --- 3. STORAGE & STATE INITIALIZATION ---
    // ==========================================

    async function loadState() {
        // Theme init
        const savedTheme = localStorage.getItem("em_theme") || "light"; // default light green
        document.documentElement.setAttribute("data-theme", savedTheme);

        // Stats init
        userXP = Number(localStorage.getItem("em_user_xp")) || 0;
        userStreak = Number(localStorage.getItem("em_user_streak")) || 0;
        
        const accuracyData = localStorage.getItem("em_quiz_accuracy");
        quizAccuracyHistory = accuracyData ? JSON.parse(accuracyData) : [];

        // Custom Words init
        const customSaved = localStorage.getItem("em_custom_words");
        customWords = customSaved ? JSON.parse(customSaved) : [];

        // Bookmarks init
        const savedBookmarkedWords = localStorage.getItem("em_bookmarked_words");
        bookmarkedWords = savedBookmarkedWords ? JSON.parse(savedBookmarkedWords) : [];

        const savedBookmarkedPhrases = localStorage.getItem("em_bookmarked_phrases");
        bookmarkedPhrases = savedBookmarkedPhrases ? JSON.parse(savedBookmarkedPhrases) : [];

        // Merge initial state
        words = [...defaultWords, ...customWords];
        
        // Chat History Init
        const chatSaved = localStorage.getItem("em_tutor_chats");
        if (chatSaved) {
            tutorChatHistory = JSON.parse(chatSaved);
            renderChatHistory();
        }

        // Setup stats in elements
        updateStatsDisplays();
        checkDailyStreak();

        // Load Gemini API credentials
        await loadCredentials();
    }

    async function loadCredentials() {
        // Attempt 1: Fetch credential.json
        try {
            const response = await fetch("credential.json");
            if (response.ok) {
                const data = await response.json();
                if (data.gemini_api_key && data.gemini_api_key !== "YOUR_GEMINI_API_KEY_HERE") {
                    geminiApiKey = data.gemini_api_key.trim();
                    apiKeyStatusTag.textContent = "সক্রিয় (Loaded from file)";
                    apiKeyStatusTag.className = "api-status-tag active";
                    tempApiKeyInput.value = "••••••••••••••••••••••••";
                    tempApiKeyInput.disabled = true;
                    btnSaveTempApiKey.style.display = "none";
                    return;
                }
            }
        } catch (e) {
            console.warn("credential.json not found or could not be loaded. Checking LocalStorage...");
        }

        // Attempt 2: LocalStorage
        const savedKey = localStorage.getItem("em_gemini_key");
        if (savedKey) {
            geminiApiKey = savedKey.trim();
            apiKeyStatusTag.textContent = "সক্রিয় (Loaded from Local)";
            apiKeyStatusTag.className = "api-status-tag active";
            tempApiKeyInput.value = geminiApiKey;
            return;
        }

        // Key missing
        apiKeyStatusTag.textContent = "নিষ্ক্রিয় (Key Missing)";
        apiKeyStatusTag.className = "api-status-tag inactive";
    }

    if (btnSaveTempApiKey) {
        btnSaveTempApiKey.addEventListener("click", () => {
            const val = tempApiKeyInput.value.trim();
            if (val) {
                localStorage.setItem("em_gemini_key", val);
                alert("এপিআই কী সফলভাবে সংরক্ষণ করা হয়েছে! পেজটি রিফ্রেশ হবে।");
                window.location.reload();
            } else {
                alert("অনুগ্রহ করে একটি সঠিক এপিআই কী টাইপ করুন।");
            }
        });
    }

    function saveCustomWords() {
        localStorage.setItem("em_custom_words", JSON.stringify(customWords));
    }

    function saveBookmarks() {
        localStorage.setItem("em_bookmarked_words", JSON.stringify(bookmarkedWords));
        localStorage.setItem("em_bookmarked_phrases", JSON.stringify(bookmarkedPhrases));
    }

    function addXP(amount) {
        userXP += amount;
        localStorage.setItem("em_user_xp", userXP);
        updateStatsDisplays();
    }

    function updateStatsDisplays() {
        if (profileXp) profileXp.textContent = `${userXP} XP`;
        if (sidebarStreakCount) sidebarStreakCount.textContent = `${userStreak} দিন`;
        
        const statsTotalWords = document.getElementById("statsTotalWords");
        const statsLearnedWords = document.getElementById("statsLearnedWords");
        const statsSpokenChaps = document.getElementById("statsSpokenChaps");
        const statsAccuracy = document.getElementById("statsAccuracy");
        
        if (statsTotalWords) statsTotalWords.textContent = words.length;
        if (statsLearnedWords) {
            const learnedCount = words.filter(w => w.learned || bookmarkedWords.includes(w.id)).length;
            statsLearnedWords.textContent = learnedCount;
        }
        
        if (statsSpokenChaps) {
            const practicedChaps = Number(localStorage.getItem("em_practiced_chapters_count")) || 1;
            statsSpokenChaps.textContent = `${practicedChaps} / ${spokenChapters.length}`;
        }
        
        if (statsAccuracy) {
            if (quizAccuracyHistory.length > 0) {
                const totalAcc = quizAccuracyHistory.reduce((sum, val) => sum + val, 0);
                const avgAcc = Math.round(totalAcc / quizAccuracyHistory.length);
                statsAccuracy.textContent = `${avgAcc}%`;
            } else {
                statsAccuracy.textContent = "০%";
            }
        }
    }

    function checkDailyStreak() {
        const lastActiveDate = localStorage.getItem("em_last_active_date");
        const today = new Date().toDateString();
        
        if (!lastActiveDate) {
            userStreak = 1;
            localStorage.setItem("em_user_streak", 1);
            localStorage.setItem("em_last_active_date", today);
        } else {
            const lastDate = new Date(lastActiveDate);
            const currentDate = new Date(today);
            const timeDiff = currentDate.getTime() - lastDate.getTime();
            const dayDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
            
            if (dayDiff === 1) {
                userStreak += 1;
                localStorage.setItem("em_user_streak", userStreak);
                localStorage.setItem("em_last_active_date", today);
            } else if (dayDiff > 1) {
                userStreak = 1;
                localStorage.setItem("em_user_streak", 1);
                localStorage.setItem("em_last_active_date", today);
            }
        }
        if (sidebarStreakCount) sidebarStreakCount.textContent = `${userStreak} দিন`;
    }

    // ==========================================
    // --- 4. NAVIGATION & TAB SYSTEM ---
    // ==========================================

    navItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const tabId = item.getAttribute("data-tab");
            
            navItems.forEach(n => n.classList.remove("active"));
            item.classList.add("active");
            
            contentSections.forEach(sec => {
                sec.classList.remove("active");
                if (sec.id === `${tabId}-section`) {
                    sec.classList.add("active");
                }
            });

            if (tabId === "wordbook") {
                exitFlashcardMode();
                exitQuizMode();
                renderWordBook();
            } else if (tabId === "spoken") {
                renderSpokenBook();
            } else if (tabId === "coach") {
                initVoiceCoach();
            } else if (tabId === "tutor") {
                scrollChatToBottom();
            } else if (tabId === "bookmarks") {
                renderBookmarks();
            } else if (tabId === "dashboard") {
                updateStatsDisplays();
            }
        });
    });

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            const currentTheme = document.documentElement.getAttribute("data-theme");
            const newTheme = currentTheme === "light" ? "dark" : "light";
            document.documentElement.setAttribute("data-theme", newTheme);
            localStorage.setItem("em_theme", newTheme);
        });
    }

    const welcomeStartBtn = document.getElementById("welcomeStartBtn");
    if (welcomeStartBtn) {
        welcomeStartBtn.addEventListener("click", () => {
            document.getElementById("nav-wordbook").click();
        });
    }

    const challengeStartBtn = document.getElementById("challengeStartBtn");
    if (challengeStartBtn) {
        challengeStartBtn.addEventListener("click", () => {
            document.getElementById("nav-coach").click();
        });
    }

    // ==========================================
    // --- 5. AUDIO SPEAKER (TEXT TO SPEECH) ---
    // ==========================================

    function speakText(text, callback) {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = "en-US";
            utterance.rate = 0.9;
            
            const voices = window.speechSynthesis.getVoices();
            const idealVoice = voices.find(voice => voice.lang.includes("en-US") || voice.lang.includes("en-GB"));
            if (idealVoice) {
                utterance.voice = idealVoice;
            }
            
            if (callback) {
                utterance.onend = () => callback();
                utterance.onerror = () => callback();
            }
            
            window.speechSynthesis.speak(utterance);
        } else {
            alert("আপনার ব্রাউজারে স্পিচ সিন্থেসিস সাপোর্ট করে না।");
            if (callback) callback();
        }
    }

    // ==========================================
    // --- 6. WORD BOOK & INFINITE DICTIONARY ---
    // ==========================================

    let currentCategory = "all";
    let liveDictionaryResult = null; // Storing dynamic fetched word

    function renderWordBook() {
        if (!wordsGridContainer) return;
        
        wordsGridContainer.innerHTML = "";
        const query = wordSearchInput.value.toLowerCase().trim();
        
        // 1. If we have a live dictionary result that matches the query, prepend it
        if (liveDictionaryResult && (liveDictionaryResult.spelling.toLowerCase().includes(query) || liveDictionaryResult.meaning.toLowerCase().includes(query))) {
            renderWordCard(liveDictionaryResult, true);
        }

        // 2. Filter local words
        const filtered = words.filter(word => {
            if (currentCategory !== "all") {
                if (currentCategory === "custom") {
                    if (!word.isCustom) return false;
                } else if (word.category !== currentCategory) {
                    return false;
                }
            }
            if (query !== "") {
                const spellingMatch = word.spelling.toLowerCase().includes(query);
                const meaningMatch = word.meaning.toLowerCase().includes(query);
                return spellingMatch || meaningMatch;
            }
            return true;
        });

        if (filtered.length === 0 && !liveDictionaryResult) {
            wordsGridContainer.innerHTML = `
                <div class="glass-panel empty-state-card">
                    <div class="empty-state-icon">🔍</div>
                    <h3>কোনো শব্দ খুঁজে পাওয়া যায়নি!</h3>
                    <p class="section-subtitle">টাইপ করে এন্টার চাপুন, এআই দিয়ে সরাসরি ওপেন সোর্স ডিকশনারি সার্চ করুন!</p>
                </div>
            `;
            return;
        }

        filtered.forEach(word => {
            renderWordCard(word, false);
        });

        addWordCardListeners();
    }

    function renderWordCard(word, isLiveDict = false) {
        const card = document.createElement("div");
        card.className = `glass-panel word-card ${isLiveDict ? 'live-dict-card' : ''}`;
        card.id = isLiveDict ? `live-wcard` : `wcard-${word.id}`;
        
        const isBookmarked = bookmarkedWords.includes(word.id);
        const customBadge = word.isCustom ? `<span class="custom-word-badge">আমার যোগ করা</span>` : "";
        const liveBadge = isLiveDict ? `<span class="live-badge">লাইভ সার্চ রেজাল্ট</span>` : "";

        card.innerHTML = `
            ${customBadge}
            <div class="word-card-header">
                <div>
                    <div class="live-dict-heading">
                        <h3 class="word-title">${word.spelling}</h3>
                        ${liveBadge}
                    </div>
                    <span class="word-pos">${word.pos}</span>
                </div>
                <div class="word-card-actions">
                    <button class="btn-card-action btn-speak-word" data-text="${word.spelling}" aria-label="Pronounce">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
                            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                            <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                        </svg>
                    </button>
                    ${isLiveDict ? `
                        <button class="btn-add-to-book" id="btnSaveLiveWord">লাইব্রেরিতে যোগ করুন</button>
                    ` : `
                        <button class="btn-card-action btn-bookmark-word ${isBookmarked ? 'active' : ''}" data-id="${word.id}" aria-label="Bookmark">
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="${isBookmarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                            </svg>
                        </button>
                    `}
                    ${word.isCustom ? `
                        <button class="btn-card-action btn-delete-custom" data-id="${word.id}" style="color:var(--color-danger);" aria-label="Delete">
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                        </button>
                    ` : ''}
                </div>
            </div>

            <div class="word-card-body">
                <div class="word-meaning-main">${word.meaning}</div>
                <div class="word-day-ipa" style="font-size:0.8rem; margin-bottom:0;">${word.ipa || ''}</div>
                
                <div class="word-card-details">
                    <div class="detail-row"><strong>সমার্থক (Synonyms):</strong> <span>${word.synonyms || 'নেই'}</span></div>
                    <div class="detail-row"><strong>বিপরীত (Antonyms):</strong> <span>${word.antonyms || 'নেই'}</span></div>
                    <div class="detail-row" style="margin-bottom:0;">
                        <strong>উদাহরণ বাক্য:</strong><br>
                        <span style="font-style:italic;">"${word.example || 'নেই'}"</span>
                    </div>
                </div>
            </div>

            <div class="word-card-footer">
                <button class="btn-expand-details">
                    <span>বিস্তারিত দেখুন</span>
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                </button>
            </div>
        `;

        wordsGridContainer.appendChild(card);
    }

    function addWordCardListeners() {
        const speakBtns = wordsGridContainer.querySelectorAll(".btn-speak-word");
        speakBtns.forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                speakText(btn.getAttribute("data-text"));
            });
        });

        const bookmarkBtns = wordsGridContainer.querySelectorAll(".btn-bookmark-word");
        bookmarkBtns.forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                toggleBookmarkWord(btn.getAttribute("data-id"), btn);
            });
        });

        const deleteBtns = wordsGridContainer.querySelectorAll(".btn-delete-custom");
        deleteBtns.forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                deleteCustomWord(btn.getAttribute("data-id"));
            });
        });

        const cards = wordsGridContainer.querySelectorAll(".word-card");
        cards.forEach(card => {
            const footerBtn = card.querySelector(".btn-expand-details");
            footerBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                card.classList.toggle("expanded");
                const isExpanded = card.classList.contains("expanded");
                footerBtn.querySelector("span").textContent = isExpanded ? "সংক্ষিপ্ত করুন" : "বিস্তারিত দেখুন";
                
                const wordId = card.id.replace("wcard-", "");
                const wordObj = words.find(w => w.id === wordId);
                if (wordObj && !wordObj.learned) {
                    wordObj.learned = true;
                    updateStatsDisplays();
                }
            });
        });

        // Live card save trigger
        const btnSaveLiveWord = document.getElementById("btnSaveLiveWord");
        if (btnSaveLiveWord && liveDictionaryResult) {
            btnSaveLiveWord.addEventListener("click", () => {
                const savingWord = {
                    ...liveDictionaryResult,
                    id: `cword-${Date.now()}`,
                    isCustom: true
                };
                customWords.push(savingWord);
                words.push(savingWord);
                saveCustomWords();
                liveDictionaryResult = null; // clear live card
                renderWordBook();
                addXP(20);
                alert(`"${savingWord.spelling}" শব্দটি সফলভাবে আপনার শব্দকোষে যুক্ত হয়েছে! +২০ XP`);
            });
        }
    }

    // Live search query checker on Enter keypress
    if (wordSearchInput) {
        wordSearchInput.addEventListener("keydown", async (e) => {
            if (e.key === "Enter") {
                const val = wordSearchInput.value.trim();
                if (val && /^[a-zA-Z\s]+$/.test(val)) {
                    // English word only
                    await triggerLiveDictionarySearch(val);
                } else if (val) {
                    renderWordBook();
                }
            }
        });
        wordSearchInput.addEventListener("input", () => {
            if (wordSearchInput.value.trim() === "") {
                liveDictionaryResult = null;
            }
            renderWordBook();
        });
    }

    async function triggerLiveDictionarySearch(word) {
        dictLoader.classList.add("active");
        liveDictionaryResult = null;

        try {
            // Step 1: Hit open source English dictionary
            const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
            if (!response.ok) {
                throw new Error("Word not found in open dictionary");
            }
            const data = await response.json();
            const entry = data[0];

            const spelling = entry.word;
            const phoneticsObj = entry.phonetics.find(p => p.text) || {};
            const ipa = phoneticsObj.text || "";
            const definitionObj = entry.meanings[0] || {};
            const pos = definitionObj.partOfSpeech || "Noun";
            const definitionDefObj = definitionObj.definitions[0] || {};
            const definition = definitionDefObj.definition || "";
            const example = definitionDefObj.example || "";
            const synonyms = definitionObj.synonyms ? definitionObj.synonyms.slice(0, 3).join(", ") : "";
            const antonyms = definitionObj.antonyms ? definitionObj.antonyms.slice(0, 3).join(", ") : "";

            let meaning = definition; // Fallback to English definition if no translation

            // Step 2: Hit Gemini AI translate API if Key is active
            if (geminiApiKey) {
                try {
                    const aiMeaning = await translateWordWithGemini(spelling, definition);
                    if (aiMeaning) {
                        meaning = aiMeaning;
                    }
                } catch (err) {
                    console.error("Gemini Translation failed", err);
                }
            }

            liveDictionaryResult = {
                id: "live-search",
                spelling: spelling.charAt(0).toUpperCase() + spelling.slice(1),
                pos: pos.charAt(0).toUpperCase() + pos.slice(1),
                meaning,
                ipa,
                category: "essential",
                synonyms,
                antonyms,
                example,
                isCustom: false,
                learned: false
            };

            renderWordBook();

        } catch (e) {
            console.error(e);
            alert(`"${word}" শব্দটি লাইভ ডিকশনারিতে খুঁজে পাওয়া যায়নি। বানান চেক করুন।`);
        } finally {
            dictLoader.classList.remove("active");
        }
    }

    async function translateWordWithGemini(spelling, definition) {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiApiKey}`;
        const prompt = `Translate the English word "${spelling}" and its meaning/definition "${definition}" into Bengali. Give a concise Bengali meaning (1 to 3 words) and a very brief Bengali translation of the definition. Respond strictly in this JSON format: {"bengali_meaning": "বাংলা অর্থ"}. Do not add any markdown formatting or comments outside the JSON object.`;

        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }]
            })
        });

        if (response.ok) {
            const data = await response.json();
            const text = data.candidates[0].content.parts[0].text.trim();
            // clean potential markdown wrappers
            const cleanedText = text.replace(/```json/g, "").replace(/```/g, "").trim();
            const parsed = JSON.parse(cleanedText);
            return parsed.bengali_meaning;
        }
        return null;
    }

    function toggleBookmarkWord(id, buttonEl) {
        const index = bookmarkedWords.indexOf(id);
        if (index > -1) {
            bookmarkedWords.splice(index, 1);
            if (buttonEl) {
                buttonEl.classList.remove("active");
                buttonEl.querySelector("svg").setAttribute("fill", "none");
            }
        } else {
            bookmarkedWords.push(id);
            if (buttonEl) {
                buttonEl.classList.add("active");
                buttonEl.querySelector("svg").setAttribute("fill", "currentColor");
            }
            addXP(5);
        }
        saveBookmarks();
        updateStatsDisplays();
    }

    function deleteCustomWord(id) {
        if (confirm("আপনি কি নিশ্চিতভাবে এই শব্দটি মুছে ফেলতে চান?")) {
            customWords = customWords.filter(w => w.id !== id);
            words = words.filter(w => w.id !== id);
            bookmarkedWords = bookmarkedWords.filter(bId => bId !== id);
            
            saveCustomWords();
            saveBookmarks();
            renderWordBook();
            updateStatsDisplays();
        }
    }

    categoryBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            categoryBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentCategory = btn.getAttribute("data-cat");
            renderWordBook();
        });
    });

    // Word of the day speech
    const wdaySpeakBtn = document.getElementById("wdaySpeakBtn");
    if (wdaySpeakBtn) {
        wdaySpeakBtn.addEventListener("click", () => speakText("Eloquent"));
    }
    const wdayLearnBtn = document.getElementById("wdayLearnBtn");
    if (wdayLearnBtn) {
        wdayLearnBtn.addEventListener("click", () => {
            addXP(10);
            wdayLearnBtn.disabled = true;
            wdayLearnBtn.textContent = "পঠিত";
            const eloquentObj = words.find(w => w.spelling === "Eloquent");
            if (eloquentObj) eloquentObj.learned = true;
            updateStatsDisplays();
        });
    }

    // ==========================================
    // --- 7. FLASHCARD MODE INTERFACE ---
    // ==========================================

    let flashcardIndex = 0;
    let flashcardList = [];

    function initFlashcardMode() {
        flashcardList = [...words];
        if (flashcardList.length === 0) {
            alert("ফ্ল্যাশকার্ড অনুশীলন শুরু করতে শব্দকোষে অন্তত ১টি শব্দ থাকা প্রয়োজন।");
            return;
        }
        
        flashcardIndex = 0;
        wordbookMainView.style.display = "none";
        flashcardsView.classList.add("active");
        renderActiveFlashcard();
    }

    function exitFlashcardMode() {
        flashcardsView.classList.remove("active");
        wordbookMainView.style.display = "block";
    }

    function renderActiveFlashcard() {
        const word = flashcardList[flashcardIndex];
        if (!word) return;

        activeFlashcard.classList.remove("flipped");
        fcardPos.textContent = word.pos;
        fcardSpelling.textContent = word.spelling;
        fcardIpa.textContent = word.ipa || "";
        fcardMeaning.textContent = word.meaning;
        fcardExample.textContent = word.example ? `"${word.example}"` : "";
        flashcardProgressCounter.textContent = `${flashcardIndex + 1} / ${flashcardList.length}`;
        
        word.learned = true;
        updateStatsDisplays();
    }

    if (activeFlashcard) {
        activeFlashcard.addEventListener("click", () => {
            activeFlashcard.classList.toggle("flipped");
        });
    }

    if (fcardPrevBtn) {
        fcardPrevBtn.addEventListener("click", () => {
            if (flashcardIndex > 0) {
                flashcardIndex--;
                renderActiveFlashcard();
            }
        });
    }

    if (fcardNextBtn) {
        fcardNextBtn.addEventListener("click", () => {
            if (flashcardIndex < flashcardList.length - 1) {
                flashcardIndex++;
                renderActiveFlashcard();
            } else {
                if (confirm("অভিনন্দন! আপনি সবগুলো ফ্ল্যাশকার্ড সম্পন্ন করেছেন। আবার শুরু করবেন?")) {
                    flashcardIndex = 0;
                    renderActiveFlashcard();
                    addXP(15);
                } else {
                    exitFlashcardMode();
                }
            }
        });
    }

    if (fcardSpeakBtn) {
        fcardSpeakBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            const word = flashcardList[flashcardIndex];
            if (word) speakText(word.spelling);
        });
    }

    const flashcardModeBtn = document.getElementById("flashcardModeBtn");
    if (flashcardModeBtn) flashcardModeBtn.addEventListener("click", initFlashcardMode);
    if (closeFlashcardsBtn) closeFlashcardsBtn.addEventListener("click", exitFlashcardMode);

    // ==========================================
    // --- 8. VOCABULARY MCQ QUIZ ENGINE ---
    // ==========================================

    let quizQuestions = [];
    let currentQuizIndex = 0;
    let quizScore = 0;
    let quizTimer = null;
    let timeRemaining = 15;

    function initQuizMode() {
        if (words.length < 5) {
            alert("কুইজ টেস্ট শুরু করতে শব্দকোষে কমপক্ষে ৫টি শব্দ থাকা আবশ্যক।");
            return;
        }

        quizQuestions = [];
        const shuffledWords = [...words].sort(() => 0.5 - Math.random());
        
        for (let i = 0; i < 5; i++) {
            const word = shuffledWords[i];
            const style = Math.random() > 0.5 ? 0 : 1;
            const otherWords = words.filter(w => w.id !== word.id);
            const shuffledOthers = otherWords.sort(() => 0.5 - Math.random());
            
            let questionText = "";
            let correctAnswer = "";
            let options = [];

            if (style === 0) {
                questionText = `ইংরেজি শব্দ '${word.spelling}' এর সঠিক বাংলা অর্থ কোনটি?`;
                correctAnswer = word.meaning;
                options = [
                    correctAnswer,
                    shuffledOthers[0].meaning,
                    shuffledOthers[1].meaning,
                    shuffledOthers[2].meaning
                ];
            } else {
                questionText = `'${word.meaning}' এর সঠিক ইংরেজি শব্দ কোনটি?`;
                correctAnswer = word.spelling;
                options = [
                    correctAnswer,
                    shuffledOthers[0].spelling,
                    shuffledOthers[1].spelling,
                    shuffledOthers[2].spelling
                ];
            }

            options.sort(() => 0.5 - Math.random());

            quizQuestions.push({
                wordId: word.id,
                questionText,
                correctAnswer,
                options
            });
        }

        currentQuizIndex = 0;
        quizScore = 0;
        wordbookMainView.style.display = "none";
        quizView.classList.add("active");
        quizActiveCard.style.display = "block";
        quizResultsCard.style.display = "none";
        
        loadQuizQuestion();
    }

    function exitQuizMode() {
        clearInterval(quizTimer);
        quizView.classList.remove("active");
        wordbookMainView.style.display = "block";
    }

    function loadQuizQuestion() {
        clearInterval(quizTimer);
        const question = quizQuestions[currentQuizIndex];
        if (!question) return;

        const progressPercent = (currentQuizIndex / quizQuestions.length) * 100;
        quizProgressFill.style.width = `${progressPercent}%`;

        quizQuestionNum.textContent = `প্রশ্ন ${currentQuizIndex + 1} / ${quizQuestions.length}`;
        quizQuestionText.textContent = question.questionText;
        quizNextBtn.disabled = true;

        quizOptionsWrapper.innerHTML = "";
        const letters = ["A", "B", "C", "D"];
        
        question.options.forEach((option, idx) => {
            const optEl = document.createElement("div");
            optEl.className = "quiz-option";
            optEl.innerHTML = `
                <span class="option-letter">${letters[idx]}</span>
                <span class="option-text-val">${option}</span>
            `;
            optEl.addEventListener("click", () => selectQuizOption(optEl, option));
            quizOptionsWrapper.appendChild(optEl);
        });

        timeRemaining = 15;
        quizTimerVal.textContent = `${timeRemaining} সেঃ`;
        
        quizTimer = setInterval(() => {
            timeRemaining--;
            quizTimerVal.textContent = `${timeRemaining} সেঃ`;
            if (timeRemaining <= 0) {
                clearInterval(quizTimer);
                revealQuizAnswer(null);
            }
        }, 1000);
    }

    function selectQuizOption(selectedEl, selectedVal) {
        clearInterval(quizTimer);
        const options = quizOptionsWrapper.querySelectorAll(".quiz-option");
        options.forEach(opt => opt.style.pointerEvents = "none");
        revealQuizAnswer(selectedEl, selectedVal);
    }

    function revealQuizAnswer(selectedEl, selectedVal) {
        const question = quizQuestions[currentQuizIndex];
        const options = quizOptionsWrapper.querySelectorAll(".quiz-option");
        let correctOptionEl = null;

        options.forEach(opt => {
            const optVal = opt.querySelector(".option-text-val").textContent;
            if (optVal === question.correctAnswer) {
                correctOptionEl = opt;
            }
        });

        const isCorrect = selectedVal === question.correctAnswer;
        if (isCorrect) {
            quizScore++;
            if (selectedEl) selectedEl.classList.add("correct");
        } else {
            if (selectedEl) selectedEl.classList.add("incorrect");
            if (correctOptionEl) correctOptionEl.classList.add("correct");
        }
        quizNextBtn.disabled = false;
    }

    function showQuizResults() {
        quizActiveCard.style.display = "none";
        quizResultsCard.style.display = "block";
        quizProgressFill.style.width = "100%";

        const scorePercent = Math.round((quizScore / quizQuestions.length) * 100);
        quizResultPercent.textContent = `${scorePercent}%`;
        
        const circleLength = 2 * Math.PI * 70;
        const strokeOffset = circleLength - (scorePercent / 100) * circleLength;
        setTimeout(() => {
            quizResultCircle.style.strokeDashoffset = strokeOffset;
        }, 100);

        quizResultFraction.textContent = `${quizScore} টি সঠিক উত্তর (${quizQuestions.length}টি প্রশ্নের মধ্যে)`;
        quizAccuracyHistory.push(scorePercent);
        localStorage.setItem("em_quiz_accuracy", JSON.stringify(quizAccuracyHistory));

        const xpEarned = quizScore * XP_PER_QUIZ_QUESTION;
        quizResultXp.textContent = `+${xpEarned} XP অর্জিত`;
        addXP(xpEarned);

        if (scorePercent === 100) {
            quizResultFeedback.textContent = "অসাধারণ! আপনি শতভাগ সঠিক উত্তর দিয়েছেন। আপনার ভোকাবুলারি চমৎকার!";
        } else if (scorePercent >= 80) {
            quizResultFeedback.textContent = "দারুণ পারফরম্যান্স! আপনার শব্দভাণ্ডার বেশ সমৃদ্ধ হচ্ছে। অনুশীলন জারি রাখুন!";
        } else if (scorePercent >= 50) {
            quizResultFeedback.textContent = "ভালো চেষ্টা! আরও কিছু শব্দ রিভিশন দিয়ে কুইজটি আবার ট্রাই করতে পারেন।";
        } else {
            quizResultFeedback.textContent = "আরেকটু চেষ্টা করতে হবে! শব্দগুলোর অর্থ মন দিয়ে দেখুন এবং পুনরায় কুইজে অংশ নিন।";
        }
    }

    if (quizNextBtn) {
        quizNextBtn.addEventListener("click", () => {
            if (currentQuizIndex < quizQuestions.length - 1) {
                currentQuizIndex++;
                loadQuizQuestion();
            } else {
                showQuizResults();
            }
        });
    }

    const quizModeBtn = document.getElementById("quizModeBtn");
    if (quizModeBtn) quizModeBtn.addEventListener("click", initQuizMode);
    if (quizRetryBtn) quizRetryBtn.addEventListener("click", initQuizMode);
    if (quizCloseBtn) quizCloseBtn.addEventListener("click", exitQuizMode);

    // ==========================================
    // --- 9. ADD CUSTOM WORD MODAL logic ---
    // ==========================================

    if (addWordModalBtn) {
        addWordModalBtn.addEventListener("click", () => {
            addWordModal.classList.add("active");
        });
    }

    function closeAddWordModal() {
        addWordModal.classList.remove("active");
        addWordForm.reset();
    }

    if (closeAddWordModalBtn) closeAddWordModalBtn.addEventListener("click", closeAddWordModal);
    if (btnCancelAddWord) btnCancelAddWord.addEventListener("click", closeAddWordModal);
    
    if (addWordForm) {
        addWordForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const spelling = document.getElementById("inputWordSpelling").value.trim();
            const pos = document.getElementById("inputWordPOS").value;
            const meaning = document.getElementById("inputWordMeaning").value.trim();
            const ipa = document.getElementById("inputWordIPA").value.trim() || "";
            const category = document.getElementById("inputWordCategory").value;
            const synonyms = document.getElementById("inputWordSynonyms").value.trim() || "";
            const antonyms = document.getElementById("inputWordAntonyms").value.trim() || "";
            const example = document.getElementById("inputWordExample").value.trim() || "";

            const exists = words.some(w => w.spelling.toLowerCase() === spelling.toLowerCase());
            if (exists) {
                alert("শব্দটি ইতিমধ্যেই আপনার শব্দকোষে বিদ্যমান আছে।");
                return;
            }

            const newWord = {
                id: `cword-${Date.now()}`,
                spelling,
                pos,
                meaning,
                ipa,
                category,
                synonyms,
                antonyms,
                example,
                isCustom: true,
                learned: false
            };

            customWords.push(newWord);
            words.push(newWord);
            saveCustomWords();
            closeAddWordModal();
            renderWordBook();
            updateStatsDisplays();
            
            addXP(20);
            alert(`"${spelling}" শব্দটি সফলভাবে আপনার শব্দকোষে যুক্ত হয়েছে! +২০ XP`);
        });
    }

    // ==========================================
    // --- 10. SPOKEN ENGLISH CHAPTERS ENGINE ---
    // ==========================================

    let activeSpokenTab = "phrases";
    let isRoleplayMode = false;
    let roleplayChar = "A"; 
    let roleplayActiveIndex = 0;

    function renderSpokenBook() {
        if (!spokenChaptersContainer) return;
        spokenChaptersContainer.innerHTML = "";
        
        spokenChapters.forEach(chap => {
            const btn = document.createElement("button");
            btn.className = `chapter-item-btn ${activeChapter.id === chap.id ? 'active' : ''}`;
            btn.innerHTML = `
                <span class="chap-num">${chap.number}</span>
                <span class="chap-title-en">${chap.titleEn}</span>
                <span class="chap-title-bn">${chap.titleBn}</span>
            `;
            
            btn.addEventListener("click", () => {
                if (isRoleplayMode) exitRoleplay();
                activeChapter = chap;
                renderSpokenBook();
            });
            spokenChaptersContainer.appendChild(btn);
        });

        loadActiveChapterDetails();
    }

    function loadActiveChapterDetails() {
        if (!activeChapter) return;

        activeChapTitleEn.textContent = activeChapter.titleEn;
        activeChapTitleBn.textContent = activeChapter.titleBn;

        chapterPhrasesList.innerHTML = "";
        activeChapter.phrases.forEach((phrase, idx) => {
            const isBookmarked = bookmarkedPhrases.some(p => p.eng === phrase.eng);
            const card = document.createElement("div");
            card.className = "phrase-card";
            card.innerHTML = `
                <div class="phrase-texts">
                    <div class="phrase-eng">${phrase.eng}</div>
                    <div class="phrase-bng">${phrase.bng}</div>
                    <div class="phrase-explanation">${phrase.desc}</div>
                </div>
                <div class="phrase-actions">
                    <button class="btn btn-secondary btn-icon btn-speak-phrase" data-text="${phrase.eng}">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                            <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                        </svg>
                    </button>
                    <button class="btn btn-secondary btn-icon btn-bookmark-phrase ${isBookmarked ? 'active' : ''}">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="${isBookmarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                        </svg>
                    </button>
                </div>
            `;

            card.querySelector(".btn-speak-phrase").addEventListener("click", () => speakText(phrase.eng));
            card.querySelector(".btn-bookmark-phrase").addEventListener("click", () => toggleBookmarkPhrase(phrase, card.querySelector(".btn-bookmark-phrase")));
            chapterPhrasesList.appendChild(card);
        });

        renderStandardDialogueBubbles();

        chapterGrammarList.innerHTML = "";
        activeChapter.grammar.forEach(hack => {
            const card = document.createElement("div");
            card.className = "hack-card";
            
            let examplesHTML = "";
            hack.examples.forEach(eg => {
                examplesHTML += `
                    <div class="hack-eg">
                        <span class="eg-eng">${eg.eng}</span>
                        <span class="eg-bng">${eg.bng}</span>
                    </div>
                `;
            });

            card.innerHTML = `
                <h4 class="hack-title">
                    <span class="hack-tag">${hack.tag}</span>
                    ${hack.title}
                </h4>
                <div class="hack-body">
                    <p>${hack.body}</p>
                    <div class="hack-examples-box">
                        ${examplesHTML}
                    </div>
                </div>
            `;
            chapterGrammarList.appendChild(card);
        });

        toggleSpokenTabContent();
    }

    function toggleBookmarkPhrase(phrase, btnEl) {
        const index = bookmarkedPhrases.findIndex(p => p.eng === phrase.eng);
        if (index > -1) {
            bookmarkedPhrases.splice(index, 1);
            btnEl.classList.remove("active");
            btnEl.querySelector("svg").setAttribute("fill", "none");
        } else {
            bookmarkedPhrases.push(phrase);
            btnEl.classList.add("active");
            btnEl.querySelector("svg").setAttribute("fill", "currentColor");
            addXP(5);
        }
        saveBookmarks();
        updateStatsDisplays();
    }

    function renderStandardDialogueBubbles() {
        dialogueBubblesContainer.innerHTML = "";
        const names = [...new Set(activeChapter.dialogue.map(d => d.sender))];
        charNameA.textContent = names[0] || "Character A";
        charNameB.textContent = names[1] || "Character B";

        activeChapter.dialogue.forEach((line, index) => {
            const row = document.createElement("div");
            const isSpeakerA = line.sender === names[0];
            row.className = `dialogue-bubble-row ${isSpeakerA ? 'char-a' : 'char-b'}`;
            row.id = `dbubble-row-${index}`;

            row.innerHTML = `
                <div class="bubble-wrap">
                    <span class="bubble-sender-name">${line.sender}</span>
                    <div class="bubble-body">
                        <span class="bubble-audio-btn">🔊</span>
                        <div class="bubble-eng-text">${line.text}</div>
                        <div class="bubble-translation">${line.translation}</div>
                    </div>
                </div>
            `;

            row.querySelector(".bubble-body").addEventListener("click", () => {
                if (!isRoleplayMode) speakText(line.text);
            });
            dialogueBubblesContainer.appendChild(row);
        });
    }

    const viewerTabBtns = document.querySelectorAll(".viewer-tab-btn");
    viewerTabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            viewerTabBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeSpokenTab = btn.getAttribute("data-spoken-tab");
            toggleSpokenTabContent();
        });
    });

    function toggleSpokenTabContent() {
        const panels = ["phrases", "dialogue", "grammar"];
        panels.forEach(p => {
            const el = document.getElementById(`spTab${p.charAt(0).toUpperCase() + p.slice(1)}`);
            if (el) {
                el.classList.remove("active");
                if (p === activeSpokenTab) el.classList.add("active");
            }
        });
    }

    if (btnPlayAllDialogue) {
        btnPlayAllDialogue.addEventListener("click", () => {
            let lineIdx = 0;
            btnPlayAllDialogue.disabled = true;

            function playNextLine() {
                const bubbleRow = document.getElementById(`dbubble-row-${lineIdx}`);
                const lines = activeChapter.dialogue;
                
                if (lineIdx >= lines.length) {
                    btnPlayAllDialogue.disabled = false;
                    document.querySelectorAll(".dialogue-bubble-row").forEach(r => r.classList.remove("currently-speaking"));
                    return;
                }

                document.querySelectorAll(".dialogue-bubble-row").forEach(r => r.classList.remove("currently-speaking"));
                if (bubbleRow) {
                    bubbleRow.classList.add("currently-speaking");
                    bubbleRow.scrollIntoView({ behavior: "smooth", block: "nearest" });
                }

                speakText(lines[lineIdx].text, () => {
                    lineIdx++;
                    setTimeout(playNextLine, 600);
                });
            }
            playNextLine();
        });
    }

    // ==========================================
    // --- 11. DYNAMIC INTERACTIVE ROLEPLAY ---
    // ==========================================

    if (btnStartRoleplay) {
        btnStartRoleplay.addEventListener("click", () => {
            const names = [...new Set(activeChapter.dialogue.map(d => d.sender))];
            rpCharAName.textContent = names[0];
            rpCharBName.textContent = names[1];
            rpCharAInitial.textContent = names[0].charAt(0);
            rpCharBInitial.textContent = names[1].charAt(0);
            roleplayConfigModal.classList.add("active");
        });
    }

    if (closeRoleplayConfigBtn) closeRoleplayConfigBtn.addEventListener("click", () => roleplayConfigModal.classList.remove("active"));
    if (btnCancelRoleplay) btnCancelRoleplay.addEventListener("click", () => roleplayConfigModal.classList.remove("active"));

    if (rpSelectCharA) {
        rpSelectCharA.addEventListener("click", () => {
            rpSelectCharA.classList.add("active");
            rpSelectCharB.classList.remove("active");
            roleplayChar = "A";
        });
    }

    if (rpSelectCharB) {
        rpSelectCharB.addEventListener("click", () => {
            rpSelectCharB.classList.add("active");
            rpSelectCharA.classList.remove("active");
            roleplayChar = "B";
        });
    }

    if (btnLaunchRoleplay) {
        btnLaunchRoleplay.addEventListener("click", () => {
            roleplayConfigModal.classList.remove("active");
            startRoleplayGame();
        });
    }

    function startRoleplayGame() {
        isRoleplayMode = true;
        roleplayActiveIndex = 0;
        btnPlayAllDialogue.style.display = "none";
        btnStartRoleplay.style.display = "none";
        roleplayHud.style.display = "flex";
        
        const names = [...new Set(activeChapter.dialogue.map(d => d.sender))];
        const userCharName = roleplayChar === "A" ? names[0] : names[1];
        rpHudCharName.textContent = userCharName;

        const lines = activeChapter.dialogue;
        lines.forEach((line, idx) => {
            const bubbleRow = document.getElementById(`dbubble-row-${idx}`);
            if (bubbleRow) {
                if (line.sender === userCharName) {
                    bubbleRow.classList.add("roleplay-blanked");
                } else {
                    bubbleRow.classList.remove("roleplay-blanked");
                }
                bubbleRow.classList.remove("roleplay-active-turn", "roleplay-revealed");
            }
        });

        executeRoleplayStep();
    }

    function executeRoleplayStep() {
        const lines = activeChapter.dialogue;
        document.querySelectorAll(".dialogue-bubble-row").forEach(r => {
            r.classList.remove("roleplay-active-turn", "currently-speaking");
        });

        if (roleplayActiveIndex >= lines.length) {
            alert(`অভিনন্দন! আপনি সফলভাবে এই চ্যাপ্টারের রোলপ্লে সমাপ্ত করেছেন। +${XP_PER_ROLEPLAY} XP!`);
            addXP(XP_PER_ROLEPLAY);
            
            const practicedCount = Number(localStorage.getItem("em_practiced_chapters_count")) || 1;
            if (practicedCount < spokenChapters.length) {
                localStorage.setItem("em_practiced_chapters_count", practicedCount + 1);
            }
            exitRoleplay();
            return;
        }

        const currentLine = lines[roleplayActiveIndex];
        const bubbleRow = document.getElementById(`dbubble-row-${roleplayActiveIndex}`);
        
        if (bubbleRow) {
            bubbleRow.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }

        const names = [...new Set(lines.map(d => d.sender))];
        const userCharName = roleplayChar === "A" ? names[0] : names[1];
        const isUserTurn = currentLine.sender === userCharName;

        if (isUserTurn) {
            bubbleRow.classList.add("roleplay-active-turn");
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            if (SpeechRecognition) {
                rpHudRecordBtn.style.display = "block";
            }
            bubbleRow.classList.add("roleplay-revealed");
        } else {
            rpHudRecordBtn.style.display = "none";
            bubbleRow.classList.add("currently-speaking");
            
            speakText(currentLine.text, () => {
                setTimeout(() => {
                    if (isRoleplayMode) {
                        roleplayActiveIndex++;
                        executeRoleplayStep();
                    }
                }, 1000);
            });
        }
    }

    function exitRoleplay() {
        isRoleplayMode = false;
        roleplayHud.style.display = "none";
        btnPlayAllDialogue.style.display = "block";
        btnStartRoleplay.style.display = "block";
        document.querySelectorAll(".dialogue-bubble-row").forEach(r => {
            r.classList.remove("roleplay-blanked", "roleplay-revealed", "roleplay-active-turn", "currently-speaking");
        });
    }

    if (rpHudExitBtn) rpHudExitBtn.addEventListener("click", exitRoleplay);
    if (rpHudNextBtn) {
        rpHudNextBtn.addEventListener("click", () => {
            roleplayActiveIndex++;
            executeRoleplayStep();
        });
    }

    if (rpHudPrevBtn) {
        rpHudPrevBtn.addEventListener("click", () => {
            if (roleplayActiveIndex > 0) {
                roleplayActiveIndex--;
                const lines = activeChapter.dialogue;
                const names = [...new Set(lines.map(d => d.sender))];
                const userCharName = roleplayChar === "A" ? names[0] : names[1];
                
                if (lines[roleplayActiveIndex].sender !== userCharName && roleplayActiveIndex > 0) {
                    roleplayActiveIndex--;
                }
                executeRoleplayStep();
            }
        });
    }

    if (rpHudRecordBtn) {
        rpHudRecordBtn.addEventListener("click", () => {
            const targetLine = activeChapter.dialogue[roleplayActiveIndex];
            if (!targetLine) return;

            triggerSpeechToTextCoach(targetLine.text, (accuracyScore) => {
                if (accuracyScore >= 70) {
                    alert(`চমৎকার! আপনার উচ্চারণ অ্যাকুরেসি ${accuracyScore}%! চলুন পরের লাইনে যাওয়া যাক।`);
                    roleplayActiveIndex++;
                    executeRoleplayStep();
                } else {
                    alert(`আপনার অ্যাকুরেসি ${accuracyScore}%। আরেকটু স্পষ্ট করে আবার বলুন অথবা ম্যানুয়ালি স্কিপ করুন।`);
                }
            });
        });
    }

    function triggerSpeechToTextCoach(targetText, callback) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) return;

        const rec = new SpeechRecognition();
        rec.lang = "en-US";
        rec.continuous = false;
        rec.interimResults = false;
        
        rpHudRecordBtn.style.background = "var(--color-danger)";
        
        rec.onstart = () => {
            rpHudRecordBtn.classList.add("recording");
        };

        rec.onresult = (event) => {
            const speechResult = event.results[0][0].transcript;
            const clean = str => str.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "").replace(/\s+/g, " ").trim();
            const cleanTarget = clean(targetText).split(" ");
            const cleanSpeech = clean(speechResult).split(" ");

            let matches = 0;
            cleanTarget.forEach(word => {
                if (cleanSpeech.includes(word)) matches++;
            });

            const accuracy = Math.round((matches / cleanTarget.length) * 100);
            callback(accuracy);
        };

        rec.onend = () => {
            rpHudRecordBtn.style.background = "";
            rpHudRecordBtn.classList.remove("recording");
        };

        rec.onerror = () => {
            alert("রেকর্ডিং ত্রুটি। অনুগ্রহ করে আবার চেষ্টা করুন।");
        };

        rec.start();
    }

    // ==========================================
    // --- 12. AI VOICE COACH ENGINE ---
    // ==========================================

    let coachIndex = 0;
    let voiceRecognitionObj = null;

    function initVoiceCoach() {
        coachIndex = 0;
        coachResultsContainer.classList.remove("active");
        coachWave.classList.remove("active");
        loadCoachSentence();
    }

    function loadCoachSentence() {
        coachResultsContainer.classList.remove("active");
        coachWave.classList.remove("active");
        coachStatusText.textContent = "ট্যাপ করে বলতে শুরু করুন...";
        coachMicBtn.classList.remove("recording");

        const target = coachPhrases[coachIndex];
        if (target) {
            coachSentenceTarget.textContent = target.eng;
            coachSentenceTranslation.textContent = target.bng;
        }
    }

    if (coachBtnListen) {
        coachBtnListen.addEventListener("click", () => {
            const sentence = coachPhrases[coachIndex];
            if (sentence) speakText(sentence.eng);
        });
    }

    if (coachBtnNext) {
        coachBtnNext.addEventListener("click", () => {
            coachIndex = (coachIndex + 1) % coachPhrases.length;
            loadCoachSentence();
        });
    }

    if (coachMicBtn) {
        coachMicBtn.addEventListener("click", () => {
            startPronunciationCoachRec();
        });
    }

    function startPronunciationCoachRec() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert("স্পিচ রিকগনিশন আপনার ব্রাউজারে সাপোর্ট করে না। ক্রোম ব্যবহার করুন।");
            return;
        }

        if (voiceRecognitionObj) {
            voiceRecognitionObj.stop();
            return;
        }

        voiceRecognitionObj = new SpeechRecognition();
        voiceRecognitionObj.lang = "en-US";
        voiceRecognitionObj.continuous = false;
        voiceRecognitionObj.interimResults = false;

        voiceRecognitionObj.onstart = () => {
            coachMicBtn.classList.add("recording");
            coachWave.classList.add("active");
            coachStatusText.textContent = "আমি শুনছি... স্পষ্ট করে বলুন...";
        };

        voiceRecognitionObj.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            processCoachEvaluation(transcript);
        };

        voiceRecognitionObj.onend = () => {
            coachMicBtn.classList.remove("recording");
            coachWave.classList.remove("active");
            voiceRecognitionObj = null;
        };

        voiceRecognitionObj.onerror = (e) => {
            coachStatusText.textContent = "উচ্চারণ সনাক্ত করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।";
            coachMicBtn.classList.remove("recording");
            coachWave.classList.remove("active");
            voiceRecognitionObj = null;
        };

        voiceRecognitionObj.start();
    }

    function processCoachEvaluation(speechText) {
        const targetSentence = coachPhrases[coachIndex].eng;
        const clean = str => str.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "").replace(/\s+/g, " ").trim();
        const targetClean = clean(targetSentence);
        const speechClean = clean(speechText);
        const targetWordsList = targetSentence.split(/\s+/);
        const speechWordsList = speechClean.split(/\s+/);

        let diffHTML = "";
        let matches = 0;

        targetWordsList.forEach(word => {
            const cleanWord = clean(word);
            if (speechWordsList.includes(cleanWord)) {
                matches++;
                diffHTML += `<span class="diff-word correct">${word}</span> `;
            } else {
                diffHTML += `<span class="diff-word incorrect">${word}</span> `;
            }
        });

        const targetCleanWords = targetClean.split(/\s+/);
        const accuracy = Math.round((matches / targetCleanWords.length) * 100);

        addXP(XP_PRONUNCIATION_COACH);

        coachVerdict.textContent = accuracy >= 85 ? "দারুণ উচ্চারণ! চমৎকার!" : accuracy >= 60 ? "বেশ ভালো, আর একটু চেষ্টা করুন!" : "আবার বলুন, স্পষ্ট উচ্চারণ প্রয়োজন।";
        coachScore.textContent = `${accuracy}%`;
        coachComparisonDiff.innerHTML = diffHTML;
        coachUserTranscript.textContent = `"${speechText}"`;
        coachStatusText.textContent = "বিশ্লেষণ সম্পন্ন!";
        coachResultsContainer.classList.add("active");
    }

    // ==========================================
    // --- 13. GEMINI AI TUTOR CHAT ENGINE ---
    // ==========================================

    async function sendMsgToGemini(userText) {
        if (!geminiApiKey) {
            appendChatBubble("ai", "দুঃখিত, এআই টিউটর ব্যবহার করতে প্রথমে এপিআই কী সেটআপ করুন। ডানের উইজেট বা credential.json ফাইলে কী লিখুন।");
            return;
        }

        appendChatBubble("ai", `<div class="spinner-icon" style="display:inline-block; width:14px; height:14px; margin-right:6px;"></div> এআই ভাবছে...`, true);

        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiApiKey}`;
        
        // System prompt context config
        const sysPrompt = "You are a professional, helpful, and highly encouraging English language tutor named Abir. Speak primarily in clear and concise English. Provide quick Bengali translations in brackets for advanced vocabularies or complex grammatical concepts. Correct any grammar mistakes the user makes politely. Keep responses concise (under 120 words).";

        // Map conversation history in Gemini model format
        const historyParts = tutorChatHistory.map(item => ({
            role: item.role === "ai" ? "model" : "user",
            parts: [{ text: item.text }]
        }));

        historyParts.push({
            role: "user",
            parts: [{ text: userText }]
        });

        try {
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: historyParts,
                    systemInstruction: {
                        parts: [{ text: sysPrompt }]
                    }
                })
            });

            // Remove loading bubble
            removeLoadingChatBubble();

            if (response.ok) {
                const data = await response.json();
                const replyText = data.candidates[0].content.parts[0].text;
                
                // Push & save
                tutorChatHistory.push({ role: "user", text: userText });
                tutorChatHistory.push({ role: "ai", text: replyText });
                localStorage.setItem("em_tutor_chats", JSON.stringify(tutorChatHistory));

                appendChatBubble("ai", replyText);
                addXP(10);
            } else {
                appendChatBubble("ai", "Gemini এপিআই সার্ভারে কানেক্ট করতে সমস্যা হচ্ছে। আপনার কী (Key) ভ্যালিড কিনা চেক করুন।");
            }

        } catch (e) {
            console.error(e);
            removeLoadingChatBubble();
            appendChatBubble("ai", "কানেকশন এরর! অনুগ্রহ করে ইন্টারনেট চেক করে আবার চেষ্টা করুন।");
        }
    }

    function appendChatBubble(role, text, isLoading = false) {
        const bubble = document.createElement("div");
        bubble.className = `chat-bubble-row ${role === 'user' ? 'user' : 'ai'}`;
        if (isLoading) {
            bubble.id = "chat-loading-bubble";
        }

        const senderLabel = role === "user" ? "আমার বার্তা" : "এআই টিউটর";
        bubble.innerHTML = `
            <div class="chat-bubble">
                <span class="chat-sender-label">${senderLabel}</span>
                <div>${text}</div>
            </div>
        `;
        tutorChatMessages.appendChild(bubble);
        scrollChatToBottom();
    }

    function removeLoadingChatBubble() {
        const loadEl = document.getElementById("chat-loading-bubble");
        if (loadEl) loadEl.remove();
    }

    function renderChatHistory() {
        tutorChatMessages.innerHTML = "";
        tutorChatHistory.forEach(msg => {
            appendChatBubble(msg.role, msg.text);
        });
        scrollChatToBottom();
    }

    function scrollChatToBottom() {
        tutorChatMessages.scrollTop = tutorChatMessages.scrollHeight;
    }

    // Input text listener
    if (tutorChatInput) {
        tutorChatInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                triggerChatSubmit();
            }
        });
    }
    if (tutorChatSendBtn) {
        tutorChatSendBtn.addEventListener("click", triggerChatSubmit);
    }

    function triggerChatSubmit() {
        const val = tutorChatInput.value.trim();
        if (val) {
            appendChatBubble("user", val);
            tutorChatInput.value = "";
            sendMsgToGemini(val);
        }
    }

    // Suggestion chips listeners
    suggestionChips.forEach(chip => {
        chip.addEventListener("click", () => {
            const prompt = chip.getAttribute("data-prompt");
            if (prompt) {
                appendChatBubble("user", prompt);
                sendMsgToGemini(prompt);
            }
        });
    });

    // ==========================================
    // --- 14. BOOKMARKS & SAVED LISTS ---
    // ==========================================

    let bookmarkActiveTab = "words";

    function renderBookmarks() {
        if (!bookmarkWordsGrid || !bookmarkPhrasesList) return;

        if (bookmarkActiveTab === "words") {
            bookmarkWordsGrid.style.display = "grid";
            bookmarkPhrasesList.style.display = "none";
            renderBookmarkWords();
        } else {
            bookmarkWordsGrid.style.display = "none";
            bookmarkPhrasesList.style.display = "flex";
            renderBookmarkPhrases();
        }
    }

    function renderBookmarkWords() {
        bookmarkWordsGrid.innerHTML = "";
        const bookmarkedList = words.filter(w => bookmarkedWords.includes(w.id));
        
        if (bookmarkedList.length === 0) {
            bookmarkWordsGrid.innerHTML = `
                <div class="glass-panel empty-state-card" style="grid-column: 1 / -1;">
                    <div class="empty-state-icon">📖</div>
                    <h3>কোনো বুকমার্কড শব্দ পাওয়া যায়নি!</h3>
                    <p class="section-subtitle">শব্দকোষ থেকে গুরুত্বপূর্ণ শব্দের পাশে থাকা স্টার আইকনটি ক্লিক করে এখানে যুক্ত করুন।</p>
                </div>
            `;
            return;
        }

        bookmarkedList.forEach(word => {
            const card = document.createElement("div");
            card.className = "glass-panel word-card";
            card.id = `bmcard-${word.id}`;
            card.innerHTML = `
                <div class="word-card-header">
                    <div>
                        <h3 class="word-title">${word.spelling}</h3>
                        <span class="word-pos">${word.pos}</span>
                    </div>
                    <div class="word-card-actions">
                        <button class="btn-card-action btn-speak-bmword" data-text="${word.spelling}">
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
                                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                            </svg>
                        </button>
                        <button class="btn-card-action btn-unbookmark-word active" data-id="${word.id}">
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" stroke="currentColor" stroke-width="2">
                                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                            </svg>
                        </button>
                    </div>
                </div>
                <div class="word-card-body">
                    <div class="word-meaning-main">${word.meaning}</div>
                    <div class="word-day-ipa" style="font-size:0.8rem;">${word.ipa || ''}</div>
                    <div class="detail-row" style="font-size:0.8rem; margin-top:0.5rem;">
                        <strong>উদাহরণ:</strong> <span style="font-style:italic;">"${word.example || 'নেই'}"</span>
                    </div>
                </div>
            `;

            card.querySelector(".btn-speak-bmword").addEventListener("click", () => speakText(word.spelling));
            card.querySelector(".btn-unbookmark-word").addEventListener("click", () => {
                toggleBookmarkWord(word.id, null);
                renderBookmarkWords();
            });
            bookmarkWordsGrid.appendChild(card);
        });
    }

    function renderBookmarkPhrases() {
        bookmarkPhrasesList.innerHTML = "";

        if (bookmarkedPhrases.length === 0) {
            bookmarkPhrasesList.innerHTML = `
                <div class="glass-panel empty-state-card" style="width: 100%;">
                    <div class="empty-state-icon">💬</div>
                    <h3>কোনো বুকমার্কড বাক্য পাওয়া যায়নি!</h3>
                    <p class="section-subtitle">স্পোকেন ইংলিশের বিভিন্ন চ্যাপ্টার থেকে বাক্যগুলো পছন্দের তালিকায় যুক্ত করুন।</p>
                </div>
            `;
            return;
        }

        bookmarkedPhrases.forEach(phrase => {
            const card = document.createElement("div");
            card.className = "phrase-card";
            card.innerHTML = `
                <div class="phrase-texts">
                    <div class="phrase-eng">${phrase.eng}</div>
                    <div class="phrase-bng">${phrase.bng}</div>
                    <div class="phrase-explanation">${phrase.desc}</div>
                </div>
                <div class="phrase-actions">
                    <button class="btn btn-secondary btn-icon btn-speak-bmphrase" data-text="${phrase.eng}">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                            <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                        </svg>
                    </button>
                    <button class="btn btn-secondary btn-icon btn-unbookmark-phrase active">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" stroke="currentColor" stroke-width="2">
                            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                        </svg>
                    </button>
                </div>
            `;

            card.querySelector(".btn-speak-bmphrase").addEventListener("click", () => speakText(phrase.eng));
            card.querySelector(".btn-unbookmark-phrase").addEventListener("click", () => {
                toggleBookmarkPhrase(phrase, card.querySelector(".btn-unbookmark-phrase"));
                renderBookmarkPhrases();
            });
            bookmarkPhrasesList.appendChild(card);
        });
    }

    if (btnBookmarkWordsTab) {
        btnBookmarkWordsTab.addEventListener("click", () => {
            btnBookmarkWordsTab.classList.add("active");
            btnBookmarkPhrasesTab.classList.remove("active");
            bookmarkActiveTab = "words";
            renderBookmarks();
        });
    }

    if (btnBookmarkPhrasesTab) {
        btnBookmarkPhrasesTab.addEventListener("click", () => {
            btnBookmarkPhrasesTab.classList.add("active");
            btnBookmarkWordsTab.classList.remove("active");
            bookmarkActiveTab = "phrases";
            renderBookmarks();
        });
    }

    // ==========================================
    // --- 15. INITIALIZE APP STATE ---
    // ==========================================
    loadState();
});
