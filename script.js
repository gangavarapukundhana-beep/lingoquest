/**
 * LinguaQuest Language Learning Platform
 * Core JavaScript Logic - SPA Router, Auth System & Dynamic Quiz
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. STATE VARIABLES & PERSISTENCE
  // ==========================================
  let userState = {
    isLoggedIn: localStorage.getItem('lq_logged_in') === 'true',
    username: localStorage.getItem('lq_username') || '',
    email: localStorage.getItem('lq_email') || '',
    streak: parseInt(localStorage.getItem('lq_streak')) || 3,
    xp: parseInt(localStorage.getItem('lq_xp')) || 120,
    lessonsCompleted: parseInt(localStorage.getItem('lq_lessons')) || 8,
    currentLanguage: 'spanish'
  };

  const DAILY_GOAL_XP = 150;

  // Language Quiz Database (Separate questions for all 6 languages)
  const quizDatabase = {
    spanish: [
      {
        question: "Which of the following is 'Hello' in Spanish?",
        options: ["Bonjour", "Hola", "Ciao", "Hallo"],
        correct: 1,
        explanation: "¡Hola! is the standard greeting in Spanish."
      },
      {
        question: "How do you say 'Thank you' in Spanish?",
        options: ["Gracias", "Merci", "Danke", "Prego"],
        correct: 0,
        explanation: "Gracias is used to express gratitude."
      },
      {
        question: "What is 'Cat' in Spanish?",
        options: ["Perro", "Pájaro", "Gato", "Caballo"],
        correct: 2,
        explanation: "Un gato is a cat. Perro is a dog."
      },
      {
        question: "What does 'Buenos días' mean?",
        options: ["Good afternoon", "Good night", "Good morning", "Goodbye"],
        correct: 2,
        explanation: "Buenos días translates to Good morning."
      },
      {
        question: "How do you write 'Goodbye' in Spanish?",
        options: ["Hola", "Adiós", "Por favor", "De nada"],
        correct: 1,
        explanation: "Adiós is the Spanish word for goodbye."
      }
    ],
    french: [
      {
        question: "How do you say 'Hello' in French?",
        options: ["Ciao", "Hola", "Bonjour", "Hallo"],
        correct: 2,
        explanation: "Bonjour is the polite way to say hello in French."
      },
      {
        question: "What is the French translation for 'Thank you'?",
        options: ["Merci", "Grazie", "Danke", "Arigato"],
        correct: 0,
        explanation: "Merci is 'Thank you' in French."
      },
      {
        question: "What does the French word 'Chat' mean?",
        options: ["Dog", "Bird", "Cat", "Rabbit"],
        correct: 2,
        explanation: "Le chat is the French word for cat."
      },
      {
        question: "What does 'S'il vous plaît' mean in French?",
        options: ["Thank you", "You're welcome", "Please", "Excuse me"],
        correct: 2,
        explanation: "S'il vous plaît means 'Please' in polite speech."
      },
      {
        question: "How do you say 'Goodbye' in French?",
        options: ["Salut", "Au revoir", "Bonsoir", "Enchanté"],
        correct: 1,
        explanation: "Au revoir translates to 'Until we see each other again' or 'Goodbye'."
      }
    ],
    german: [
      {
        question: "What is the German word for 'Hello'?",
        options: ["Hola", "Hallo", "Bonjour", "Salut"],
        correct: 1,
        explanation: "Hallo is the standard way to say hello in German."
      },
      {
        question: "How do you say 'Thank you' in German?",
        options: ["Prego", "Merci", "Danke", "Bitte"],
        correct: 2,
        explanation: "Danke is the German word for thank you."
      },
      {
        question: "What is 'Katze' in English?",
        options: ["Dog", "Cat", "Horse", "Mouse"],
        correct: 1,
        explanation: "Katze means cat in German."
      },
      {
        question: "What does 'Guten Tag' mean?",
        options: ["Good day", "Good morning", "Goodbye", "Please"],
        correct: 0,
        explanation: "Guten Tag translates to 'Good day' or 'Hello'."
      },
      {
        question: "How do you say 'Goodbye' in German (formal)?",
        options: ["Tschüss", "Auf Wiedersehen", "Hallo", "Gute Nacht"],
        correct: 1,
        explanation: "Auf Wiedersehen is formal German for goodbye."
      }
    ],
    japanese: [
      {
        question: "Which Hiragana character is pronounced as 'A'?",
        options: ["い (i)", "あ (a)", "う (u)", "え (e)"],
        correct: 1,
        explanation: "あ is the first Hiragana vowel character, representing the 'ah' sound."
      },
      {
        question: "How do you say 'Thank you' in Japanese (polite)?",
        options: ["Arigatou gozaimasu", "Konnichiwa", "Sayounara", "Sumimasen"],
        correct: 0,
        explanation: "Arigatou gozaimasu is the standard polite form of thank you."
      },
      {
        question: "What does the greeting 'こんにちは' (Konnichiwa) mean?",
        options: ["Good morning", "Good night", "Hello / Good afternoon", "Goodbye"],
        correct: 2,
        explanation: "Konnichiwa is a common daytime greeting meaning hello."
      },
      {
        question: "What is the Japanese word for 'Water'?",
        options: ["おちゃ (Ocha)", "さけ (Sake)", "みず (Mizu)", "すし (Sushi)"],
        correct: 2,
        explanation: "みず (Mizu) is water. おちゃ (Ocha) is green tea."
      },
      {
        question: "How do you say 'Goodbye' in Japanese?",
        options: ["Sayounara", "Ohayou", "Oyasumi", "Moshi Moshi"],
        correct: 0,
        explanation: "Sayounara is the traditional term for goodbye."
      }
    ],
    korean: [
      {
        question: "What is the friendly, informal word for 'Hello' in Korean?",
        options: ["감사합니다 (Gamsahabnida)", "안녕 (Annyeong)", "사랑해 (Saranghae)", "네 (Ne)"],
        correct: 1,
        explanation: "안녕 (Annyeong) means 'Hello' or 'Goodbye' among friends."
      },
      {
        question: "How do you say 'Thank you' politely in Korean?",
        options: ["고마워 (Gomawo)", "감사합니다 (Gamsahabnida)", "미안합니다 (Mianhabnida)", "여보세요 (Yeoboseyo)"],
        correct: 1,
        explanation: "감사합니다 (Gamsahabnida) is the polite, formal phrase for thank you."
      },
      {
        question: "What is 'Mul' (물) in Korean?",
        options: ["Rice", "Tea", "Water", "Fire"],
        correct: 2,
        explanation: "물 (pronounced Mul) means water."
      },
      {
        question: "What does '사랑해' (Saranghae) translate to?",
        options: ["I love you", "Happy birthday", "Good luck", "Congratulations"],
        correct: 0,
        explanation: "사랑해 is informal Korean for 'I love you'."
      },
      {
        question: "Which word means 'Yes' in polite Korean?",
        options: ["아니요 (Aniyo)", "네 (Ne)", "괜찮아요 (Gwaenchanhayo)", "진짜 (Jinjja)"],
        correct: 1,
        explanation: "네 (Ne) means yes. 아니요 (Aniyo) means no."
      }
    ],
    english: [
      {
        question: "What is the antonym (opposite) of the word 'Hot'?",
        options: ["Warm", "Spicy", "Cold", "Dry"],
        correct: 2,
        explanation: "Cold is the direct opposite of hot."
      },
      {
        question: "Fill in the blank: 'She _____ to the library every Wednesday.'",
        options: ["go", "goes", "going", "gone"],
        correct: 1,
        explanation: "Third-person singular 'she' requires the present tense verb 'goes'."
      },
      {
        question: "Which of the following is a synonym for 'Happy'?",
        options: ["Gloomy", "Angry", "Joyful", "Tired"],
        correct: 2,
        explanation: "Joyful shares a similar positive meaning with happy."
      },
      {
        question: "Choose the correct preposition: 'I have been studying English ____ three years.'",
        options: ["since", "for", "during", "ago"],
        correct: 1,
        explanation: "We use 'for' to describe a duration or length of time."
      },
      {
        question: "What is the plural form of the noun 'Child'?",
        options: ["Childs", "Childrens", "Children", "Childes"],
        correct: 2,
        explanation: "Children is the irregular plural form of child."
      }
    ]
  };

  let currentQuizIndex = 0;
  let quizScore = 0;
  let quizAnswered = false;

  // Language visual metadata
  const languageMetadata = {
    spanish: { title: "Spanish 🇪🇸", badge: "Spanish Quiz" },
    french: { title: "French 🇫🇷", badge: "French Quiz" },
    german: { title: "German 🇩🇪", badge: "German Quiz" },
    japanese: { title: "Japanese 🇯🇵", badge: "Japanese Quiz" },
    korean: { title: "Korean 🇰🇷", badge: "Korean Quiz" },
    english: { title: "English 🇺🇸", badge: "English Quiz" }
  };


  // ==========================================
  // 2. DOM ELEMENT SELECTORS
  // ==========================================

  // Navigation elements
  const navbarHeader = document.querySelector('.navbar-header');
  const hamburger = document.getElementById('hamburger-menu');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const navActions = document.getElementById('nav-actions');
  const navLogoBtn = document.getElementById('nav-logo-btn');

  // Footer
  const footerSection = document.querySelector('.footer-section');

  // SPA Routing views
  const pageViews = document.querySelectorAll('.page-view');

  // ---- AUTH PAGE Elements (Full-screen onboarding) ----
  const pageTabLogin = document.getElementById('page-tab-login');
  const pageTabSignup = document.getElementById('page-tab-signup');
  const pageLoginForm = document.getElementById('page-login-form');
  const pageSignupForm = document.getElementById('page-signup-form');
  const pageErrorBanner = document.getElementById('page-error-banner');
  const pageLoginEmail = document.getElementById('page-login-email');
  const pageLoginPassword = document.getElementById('page-login-password');
  const pageSignupName = document.getElementById('page-signup-name');
  const pageSignupEmail = document.getElementById('page-signup-email');
  const pageSignupPassword = document.getElementById('page-signup-password');

  // ---- HERO PROFILE Elements ----
  const heroHeading = document.getElementById('hero-heading');
  const heroProfileCard = document.getElementById('hero-profile-card');
  const profileNameEl = document.getElementById('profile-name');
  const profileEmailEl = document.getElementById('profile-email');
  const profileStreakEl = document.getElementById('profile-streak');
  const profileXpEl = document.getElementById('profile-xp');

  // Progress UI elements
  const streakCountEl = document.getElementById('streak-count');
  const xpCountEl = document.getElementById('xp-count');
  const lessonsCountEl = document.getElementById('lessons-count');
  const progressBarFill = document.getElementById('progress-bar-fill');
  const progressPercentageEl = document.getElementById('progress-percentage');

  // Quiz UI elements
  const activeQuizLangEl = document.getElementById('active-quiz-lang');
  const quizLangBadge = document.getElementById('quiz-lang-badge');
  const quizQuestionEl = document.getElementById('quiz-question');
  const quizOptionsContainer = document.getElementById('quiz-options');
  const quizFeedbackEl = document.getElementById('quiz-feedback');
  const feedbackIconEl = document.getElementById('feedback-icon');
  const feedbackMessageEl = document.getElementById('feedback-message');
  const nextQuestionBtn = document.getElementById('next-question-btn');
  const quizScoreValEl = document.getElementById('quiz-score-val');
  const quizProgressFill = document.getElementById('quiz-progress-fill');
  const quizSummaryEl = document.getElementById('quiz-summary');
  const quizQuestionContainer = document.querySelector('.quiz-question-container');
  const quizSummaryTextEl = document.getElementById('quiz-summary-text');
  const restartQuizBtn = document.getElementById('restart-quiz-btn');

  // Leaderboard elements
  const leaderboardUserName = document.getElementById('leaderboard-user-name');
  const leaderboardUserXp = document.getElementById('leaderboard-user-xp');

  // Toast System
  const toastNotify = document.getElementById('toast-notify');
  const toastMessage = document.getElementById('toast-message');

  // Contact Form
  const contactFormEl = document.getElementById('contact-form-el');


  // ==========================================
  // 3. AUTHENTICATION STATE CONTROLLER
  // ==========================================

  function checkAuthStatus() {
    if (userState.isLoggedIn) {
      // --- LOGGED IN: Show full UI ---
      navMenu.style.display = '';
      navActions.style.display = '';
      footerSection.style.display = '';

      // Replace nav action buttons with user greeting + logout
      navActions.innerHTML = `
        <span class="user-greeting">Hi, <strong>${userState.username}</strong>! 🦉</span>
        <button class="btn btn-secondary" id="logout-btn">Log Out</button>
      `;
      document.getElementById('logout-btn').addEventListener('click', handleLogout);

      // Personalize the Home hero section
      if (heroHeading) {
        heroHeading.innerHTML = `Welcome back, <span class="highlight-text">${userState.username}!</span>`;
      }
      if (heroProfileCard) {
        heroProfileCard.classList.remove('hidden');
        if (profileNameEl) profileNameEl.textContent = userState.username;
        if (profileEmailEl) profileEmailEl.textContent = userState.email;
        if (profileStreakEl) profileStreakEl.textContent = `🔥 ${userState.streak} Days`;
        if (profileXpEl) profileXpEl.textContent = `⚡ ${userState.xp} XP`;
      }

      // Update leaderboard with user's name
      if (leaderboardUserName) leaderboardUserName.textContent = `${userState.username} (You)`;

    } else {
      // --- LOGGED OUT: Hide navigation, footer ---
      navMenu.style.display = 'none';
      navActions.style.display = 'none';
      footerSection.style.display = 'none';

      // Reset hero to default
      if (heroHeading) {
        heroHeading.innerHTML = 'Learn a Language for Free. <span class="highlight-text">Forever.</span>';
      }
      if (heroProfileCard) {
        heroProfileCard.classList.add('hidden');
      }
    }
  }


  // ==========================================
  // 4. SPA VIEW ROUTING ENGINE (with Auth Guard)
  // ==========================================

  function navigateTo(targetId) {
    // AUTH GUARD: Force to auth page if not logged in
    if (!userState.isLoggedIn && targetId !== 'page-auth') {
      targetId = 'page-auth';
    }

    // Hide all views
    pageViews.forEach(view => view.classList.remove('active'));

    // Reveal targeted view
    const activeView = document.getElementById(targetId);
    if (activeView) {
      activeView.classList.add('active');
    }

    // Update active state in nav link highlights
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('data-target') === targetId) {
        link.classList.add('active');
      }
    });

    // Reset hamburger mobile toggle status
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');

    // Scroll back to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Bind navigation links
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.getAttribute('data-target');
      navigateTo(target);
    });
  });

  // Footer links
  document.querySelectorAll('.footer-nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.getAttribute('data-target');
      navigateTo(target);
    });
  });

  // Logo button returns Home (or Auth if not logged in)
  navLogoBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (userState.isLoggedIn) {
      navigateTo('page-home');
    } else {
      navigateTo('page-auth');
    }
  });

  // Hamburger mobile menu toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });


  // ==========================================
  // 5. AUTH FORM HANDLERS (Page-based)
  // ==========================================

  // Tab switching between Login and Signup
  pageTabLogin.addEventListener('click', () => switchAuthTab('login'));
  pageTabSignup.addEventListener('click', () => switchAuthTab('signup'));

  function switchAuthTab(tab) {
    pageErrorBanner.classList.add('hidden');
    if (tab === 'login') {
      pageTabLogin.classList.add('active');
      pageTabSignup.classList.remove('active');
      pageLoginForm.classList.remove('hidden');
      pageSignupForm.classList.add('hidden');
    } else {
      pageTabSignup.classList.add('active');
      pageTabLogin.classList.remove('active');
      pageSignupForm.classList.remove('hidden');
      pageLoginForm.classList.add('hidden');
    }
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showAuthError(msg) {
    pageErrorBanner.textContent = msg;
    pageErrorBanner.classList.remove('hidden');
  }

  // ---- SIGNUP Form Submission ----
  pageSignupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    pageErrorBanner.classList.add('hidden');

    const name = pageSignupName.value.trim();
    const email = pageSignupEmail.value.trim();
    const password = pageSignupPassword.value.trim();

    if (!name || !email || !password) {
      showAuthError('Please fill out all fields.');
      return;
    }
    if (!validateEmail(email)) {
      showAuthError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      showAuthError('Password must be at least 6 characters.');
      return;
    }

    // Store the account in localStorage so login can find it later
    localStorage.setItem('lq_account_' + email, JSON.stringify({ name, email, password }));

    // Set logged-in state
    userState.isLoggedIn = true;
    userState.username = name;
    userState.email = email;
    userState.xp = 30; // Fresh registration bonus XP
    userState.streak = 1;
    userState.lessonsCompleted = 0;

    localStorage.setItem('lq_logged_in', 'true');
    localStorage.setItem('lq_username', name);
    localStorage.setItem('lq_email', email);
    localStorage.setItem('lq_xp', userState.xp);
    localStorage.setItem('lq_streak', userState.streak);
    localStorage.setItem('lq_lessons', userState.lessonsCompleted);

    // Update UI
    checkAuthStatus();
    updateProgressUI();
    showToast(`🎉 Account created! Welcome, ${name}! +30 XP bonus!`);
    navigateTo('page-home');
  });

  // ---- LOGIN Form Submission ----
  pageLoginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    pageErrorBanner.classList.add('hidden');

    const email = pageLoginEmail.value.trim();
    const password = pageLoginPassword.value.trim();

    if (!email || !password) {
      showAuthError('Please fill out all fields.');
      return;
    }
    if (!validateEmail(email)) {
      showAuthError('Please enter a valid email address.');
      return;
    }

    // Look up stored account
    const storedData = localStorage.getItem('lq_account_' + email);
    if (storedData) {
      const account = JSON.parse(storedData);
      if (account.password !== password) {
        showAuthError('Incorrect password. Please try again.');
        return;
      }
      userState.username = account.name;
    } else {
      // No stored account — allow login with email prefix as name
      userState.username = email.split('@')[0];
    }

    // Set logged-in state
    userState.isLoggedIn = true;
    userState.email = email;

    localStorage.setItem('lq_logged_in', 'true');
    localStorage.setItem('lq_username', userState.username);
    localStorage.setItem('lq_email', email);

    // Update UI
    checkAuthStatus();
    updateProgressUI();
    showToast(`👋 Welcome back, ${userState.username}!`);
    navigateTo('page-home');
  });

  // ---- LOGOUT Handler ----
  function handleLogout() {
    userState.isLoggedIn = false;
    userState.username = '';
    userState.email = '';

    localStorage.removeItem('lq_logged_in');
    localStorage.removeItem('lq_username');
    localStorage.removeItem('lq_email');

    // Reset forms
    pageLoginForm.reset();
    pageSignupForm.reset();
    pageErrorBanner.classList.add('hidden');
    switchAuthTab('login');

    checkAuthStatus();
    showToast('👋 Logged out successfully. See you soon!');
    navigateTo('page-auth');
  }


  // ==========================================
  // 6. PROGRESS MANAGER & LEADERBOARD
  // ==========================================

  function updateProgressUI() {
    // Update stat elements
    if (streakCountEl) streakCountEl.textContent = userState.streak;
    if (xpCountEl) xpCountEl.textContent = userState.xp;
    if (lessonsCountEl) lessonsCountEl.textContent = userState.lessonsCompleted;

    // Calculate percentage toward daily goal
    const percentage = Math.min(Math.round((userState.xp / DAILY_GOAL_XP) * 100), 100);
    if (progressPercentageEl) progressPercentageEl.textContent = `${percentage}%`;

    // Animate progress bar fill width
    if (progressBarFill) progressBarFill.style.width = `${percentage}%`;

    // Sync user stats to Leaderboard
    if (leaderboardUserXp) {
      leaderboardUserXp.textContent = `${userState.xp.toLocaleString()} XP`;
    }
    if (leaderboardUserName && userState.username) {
      leaderboardUserName.textContent = `${userState.username} (You)`;
    }

    // Update hero profile card if visible
    if (profileStreakEl) profileStreakEl.textContent = `🔥 ${userState.streak} Days`;
    if (profileXpEl) profileXpEl.textContent = `⚡ ${userState.xp} XP`;

    // Save states locally
    localStorage.setItem('lq_streak', userState.streak);
    localStorage.setItem('lq_xp', userState.xp);
    localStorage.setItem('lq_lessons', userState.lessonsCompleted);
  }

  function addXP(amount) {
    const prevXP = userState.xp;
    userState.xp += amount;

    // Check if goal completed trigger
    if (prevXP < DAILY_GOAL_XP && userState.xp >= DAILY_GOAL_XP) {
      showToast('🏆 Daily Goal Achieved! Emerald League rank updated.');
    }
    updateProgressUI();
  }


  // ==========================================
  // 7. LANGUAGE-SPECIFIC QUIZ CONTROLLER
  // ==========================================

  function initQuizForLanguage(languageKey) {
    userState.currentLanguage = languageKey;
    currentQuizIndex = 0;
    quizScore = 0;
    if (quizScoreValEl) quizScoreValEl.textContent = '0';

    // Update headers and titles dynamically based on language choice
    const meta = languageMetadata[languageKey] || { title: "Language", badge: "Practice Quiz" };
    if (activeQuizLangEl) activeQuizLangEl.textContent = meta.title;
    if (quizLangBadge) quizLangBadge.textContent = meta.badge;

    loadQuizQuestion();
  }

  function loadQuizQuestion() {
    quizAnswered = false;

    // Toggle active display states
    if (quizQuestionContainer) quizQuestionContainer.classList.remove('hidden');
    if (quizFeedbackEl) quizFeedbackEl.classList.add('hidden');
    if (quizSummaryEl) quizSummaryEl.classList.add('hidden');

    // Get question pool
    const pool = quizDatabase[userState.currentLanguage] || quizDatabase.spanish;
    const currentQuestion = pool[currentQuizIndex];

    if (quizQuestionEl) quizQuestionEl.textContent = currentQuestion.question;
    if (quizOptionsContainer) quizOptionsContainer.innerHTML = '';

    currentQuestion.options.forEach((optionText, idx) => {
      const optionBtn = document.createElement('button');
      optionBtn.className = 'option-btn';
      optionBtn.innerHTML = `<span>${String.fromCharCode(65 + idx)}.</span> ${optionText}`;

      // Setup validation
      optionBtn.addEventListener('click', () => handleOptionSelection(idx, optionBtn));

      quizOptionsContainer.appendChild(optionBtn);
    });

    // Update progress tracker bar inside quiz card
    const progressPercent = (currentQuizIndex / pool.length) * 100;
    if (quizProgressFill) quizProgressFill.style.width = `${progressPercent}%`;
  }

  function handleOptionSelection(selectedIdx, clickedBtn) {
    if (quizAnswered) return;

    quizAnswered = true;
    const pool = quizDatabase[userState.currentLanguage] || quizDatabase.spanish;
    const currentQuestion = pool[currentQuizIndex];
    const optionButtons = quizOptionsContainer.querySelectorAll('.option-btn');

    optionButtons.forEach(btn => btn.disabled = true);

    if (selectedIdx === currentQuestion.correct) {
      clickedBtn.classList.add('correct');
      feedbackIconEl.textContent = '🎉';
      feedbackMessageEl.textContent = 'Correct! ' + currentQuestion.explanation;
      quizFeedbackEl.className = 'quiz-feedback correct-state';

      quizScore++;
      quizScoreValEl.textContent = quizScore;

      // Grant dynamic XP
      addXP(10);
    } else {
      clickedBtn.classList.add('wrong');
      optionButtons[currentQuestion.correct].classList.add('correct');

      feedbackIconEl.textContent = '❌';
      feedbackMessageEl.textContent = `Incorrect. Correct: ${currentQuestion.options[currentQuestion.correct]}.`;
      quizFeedbackEl.className = 'quiz-feedback wrong-state';
    }
  }

  // Next Button click handler
  if (nextQuestionBtn) {
    nextQuestionBtn.addEventListener('click', () => {
      currentQuizIndex++;
      const pool = quizDatabase[userState.currentLanguage] || quizDatabase.spanish;

      if (currentQuizIndex < pool.length) {
        loadQuizQuestion();
      } else {
        // Quiz Finished Summary
        if (quizProgressFill) quizProgressFill.style.width = '100%';
        showQuizSummary(pool.length);
      }
    });
  }

  function showQuizSummary(totalQuestions) {
    if (quizQuestionContainer) quizQuestionContainer.classList.add('hidden');
    if (quizFeedbackEl) quizFeedbackEl.classList.add('hidden');
    if (quizSummaryEl) quizSummaryEl.classList.remove('hidden');

    // Add completed stats
    userState.lessonsCompleted++;
    addXP(30); // Bonus XP
    updateProgressUI();

    if (quizSummaryTextEl) {
      quizSummaryTextEl.innerHTML = `You completed the ${languageMetadata[userState.currentLanguage].title} Quiz!<br>
        Score: <strong>${quizScore} / ${totalQuestions}</strong> correct.<br>
        You earned <strong>+30 XP completion bonus</strong>!`;
    }
  }

  // Restart Quiz Controller
  if (restartQuizBtn) {
    restartQuizBtn.addEventListener('click', () => {
      initQuizForLanguage(userState.currentLanguage);
    });
  }


  // ==========================================
  // 8. HERO AND COURSE INTERACTIVITY & REDIRECTS
  // ==========================================

  // Hero: Start Learning redirects to Courses page view
  const heroStartBtn = document.getElementById('hero-start-btn');
  if (heroStartBtn) {
    heroStartBtn.addEventListener('click', () => {
      navigateTo('page-courses');
    });
  }

  // Hero: Quick Quiz redirects to Practice page view with Spanish (default)
  const heroQuizBtn = document.getElementById('hero-quiz-btn');
  if (heroQuizBtn) {
    heroQuizBtn.addEventListener('click', () => {
      initQuizForLanguage('spanish');
      navigateTo('page-practice');
    });
  }

  // Course Grid cards: selecting course maps dynamic quiz and redirects to Practice view
  const courseCards = document.querySelectorAll('.course-card');
  courseCards.forEach(card => {
    const startBtn = card.querySelector('.course-start-btn');
    const langKey = card.getAttribute('data-lang');

    if (startBtn) {
      startBtn.addEventListener('click', () => {
        const langName = languageMetadata[langKey].title;
        showToast(`Selected ${langName}! Let's attempt the practice quiz.`);

        // Initialize the quiz with specific selected language database questions
        initQuizForLanguage(langKey);

        // Redirect page view
        navigateTo('page-practice');
      });
    }
  });


  // ==========================================
  // 9. CONTACT FORM HANDLER
  // ==========================================

  if (contactFormEl) {
    contactFormEl.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast("✉️ Thank you! Your support message has been sent.");
      contactFormEl.reset();
    });
  }


  // ==========================================
  // 10. TOAST NOTIFICATION UTILITY
  // ==========================================

  function showToast(message, duration = 3000) {
    if (!toastNotify || !toastMessage) return;
    toastMessage.textContent = message;
    toastNotify.classList.add('show');
    toastNotify.classList.remove('hidden');

    setTimeout(() => {
      toastNotify.classList.remove('show');
      setTimeout(() => toastNotify.classList.add('hidden'), 400);
    }, duration);
  }


  // ==========================================
  // 11. INITIALIZATION
  // ==========================================

  // Apply auth state (show/hide nav, footer, profile)
  checkAuthStatus();

  // Route to correct initial page
  if (userState.isLoggedIn) {
    navigateTo('page-home');
  } else {
    navigateTo('page-auth');
  }

  // Initialize default language quiz
  initQuizForLanguage('spanish');

  // Sync stats display
  updateProgressUI();

});
