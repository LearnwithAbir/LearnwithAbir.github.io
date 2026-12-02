/* ==========================================================================
   Learn With Abir - Word Book & Spoken English Book - Interaction Logic
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // --- 1. SEED DATA (WORD BOOK & CHAPTERS) ---
    // ==========================================
    
    const defaultWords = window.defaultWords || [];

    const spokenChapters = window.spokenChapters || [];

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
                return replyText; // Return the reply text
            } else {
                appendChatBubble("ai", "Gemini এপিআই সার্ভারে কানেক্ট করতে সমস্যা হচ্ছে। আপনার কী (Key) ভ্যালিড কিনা চেক করুন।");
                return null;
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
        
        if (role === "ai" && !isLoading) {
            // Clean text for display and add TTS button
            bubble.innerHTML = `
                <div class="chat-bubble">
                    <span class="chat-sender-label">${senderLabel}</span>
                    <div class="bubble-text-content">${text}</div>
                    <button class="ai-speech-btn" title="উচ্চারণ শুনুন">
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" style="display:block;">
                            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                            <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                        </svg>
                    </button>
                </div>
            `;
            const speechBtn = bubble.querySelector(".ai-speech-btn");
            if (speechBtn) {
                speechBtn.addEventListener("click", () => {
                    const textContent = bubble.querySelector(".bubble-text-content").innerText;
                    speakText(textContent);
                });
            }
        } else {
            bubble.innerHTML = `
                <div class="chat-bubble">
                    <span class="chat-sender-label">${senderLabel}</span>
                    <div>${text}</div>
                </div>
            `;
        }
        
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

    // --- VOICE INPUT FOR TUTOR CHAT ---
    const tutorChatMicBtn = document.getElementById("tutorChatMicBtn");
    let tutorSpeechRec = null;

    if (tutorChatMicBtn) {
        tutorChatMicBtn.addEventListener("click", () => {
            startTutorSpeechInput();
        });
    }

    function startTutorSpeechInput() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert("স্পিচ রিকগনিশন আপনার ব্রাউজারে সাপোর্ট করে না। ক্রোম ব্যবহার করুন।");
            return;
        }
        if (tutorSpeechRec) {
            tutorSpeechRec.stop();
            return;
        }
        tutorSpeechRec = new SpeechRecognition();
        tutorSpeechRec.lang = "en-US";
        tutorSpeechRec.continuous = false;
        tutorSpeechRec.interimResults = false;
        
        tutorSpeechRec.onstart = () => {
            tutorChatMicBtn.classList.add("recording");
            tutorChatInput.placeholder = "বলুন, আমি শুনছি...";
        };
        tutorSpeechRec.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            tutorChatInput.value = transcript;
            tutorChatInput.focus();
        };
        tutorSpeechRec.onend = () => {
            tutorChatMicBtn.classList.remove("recording");
            tutorChatInput.placeholder = "আপনার প্রশ্নটি লিখুন বা মাইক ট্যাপ করে কথা বলুন...";
            tutorSpeechRec = null;
        };
        tutorSpeechRec.onerror = () => {
            tutorChatMicBtn.classList.remove("recording");
            tutorSpeechRec = null;
        };
        tutorSpeechRec.start();
    }

    // --- CONTINUOUS VOICE CHAT LOOP ---
    let voiceChatActive = false;
    let voiceChatRecObj = null;
    
    const btnToggleVoiceChat = document.getElementById("btnToggleVoiceChat");
    const btnToggleVoiceChatText = document.getElementById("btnToggleVoiceChatText");
    const voiceChatBtnIcon = document.getElementById("voiceChatBtnIcon");
    const tutorVoiceIndicator = document.getElementById("tutorVoiceIndicator");
    const tutorVoiceStatus = document.getElementById("tutorVoiceStatus");
    
    if (btnToggleVoiceChat) {
        btnToggleVoiceChat.addEventListener("click", () => {
            voiceChatActive = !voiceChatActive;
            if (voiceChatActive) {
                btnToggleVoiceChat.classList.add("btn-primary");
                btnToggleVoiceChat.classList.remove("btn-secondary");
                btnToggleVoiceChatText.textContent = "ভয়েস চ্যাট বন্ধ করুন";
                voiceChatBtnIcon.textContent = "🛑";
                tutorVoiceIndicator.classList.add("active");
                startVoiceChatListening();
            } else {
                btnToggleVoiceChat.classList.remove("btn-primary");
                btnToggleVoiceChat.classList.add("btn-secondary");
                btnToggleVoiceChatText.textContent = "ভয়েস চ্যাট চালু করুন";
                voiceChatBtnIcon.textContent = "🎙️";
                tutorVoiceIndicator.classList.remove("active");
                stopVoiceChatListening();
                if ('speechSynthesis' in window) {
                    window.speechSynthesis.cancel();
                }
            }
        });
    }

    function startVoiceChatListening() {
        if (!voiceChatActive) return;
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert("স্পিচ রিকগনিশন আপনার ব্রাউজারে সাপোর্ট করে না। ক্রোম ব্যবহার করুন।");
            return;
        }
        
        if (voiceChatRecObj) {
            try { voiceChatRecObj.stop(); } catch(e) {}
        }
        
        voiceChatRecObj = new SpeechRecognition();
        voiceChatRecObj.lang = "en-US";
        voiceChatRecObj.continuous = false;
        voiceChatRecObj.interimResults = false;
        
        voiceChatRecObj.onstart = () => {
            tutorVoiceIndicator.className = "voice-chat-indicator active listening";
            tutorVoiceStatus.textContent = "আপনার কথা শুনছি...";
        };
        
        voiceChatRecObj.onresult = async (event) => {
            const transcript = event.results[0][0].transcript;
            appendChatBubble("user", transcript);
            
            tutorVoiceIndicator.className = "voice-chat-indicator active";
            tutorVoiceStatus.textContent = "এআই ভাবছে...";
            
            try {
                const reply = await sendMsgToGemini(transcript);
                if (voiceChatActive && reply) {
                    tutorVoiceIndicator.className = "voice-chat-indicator active speaking";
                    tutorVoiceStatus.textContent = "এআই কথা বলছে...";
                    
                    speakText(reply, () => {
                        if (voiceChatActive) {
                            startVoiceChatListening();
                        }
                    });
                } else if (voiceChatActive) {
                    startVoiceChatListening();
                }
            } catch(err) {
                console.error(err);
                if (voiceChatActive) {
                    startVoiceChatListening();
                }
            }
        };
        
        voiceChatRecObj.onend = () => {
            // Keep listening if active and it timed out or finished without result
            setTimeout(() => {
                if (voiceChatActive && tutorVoiceStatus.textContent === "আপনার কথা শুনছি...") {
                    try { voiceChatRecObj.start(); } catch(e) {}
                }
            }, 500);
        };
        
        voiceChatRecObj.onerror = (e) => {
            console.error("Voice chat speech recognition error:", e);
            if (voiceChatActive) {
                setTimeout(startVoiceChatListening, 1000);
            }
        };
        
        try {
            voiceChatRecObj.start();
        } catch(e) {
            console.error("Failed to start voice chat listening:", e);
        }
    }
    
    function stopVoiceChatListening() {
        if (voiceChatRecObj) {
            try { voiceChatRecObj.stop(); } catch(e) {}
            voiceChatRecObj = null;
        }
    }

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
