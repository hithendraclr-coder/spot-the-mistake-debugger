(function () {
  const USERS_KEY = "stm-users-v1";
  const ACTIVE_KEY = "stm-active-user-v1";
  const THEME_KEY = "stm-theme-v1";
  const CUSTOM_KEY = "stm-custom-challenges-v1";

  // Elements
  const authScreen = document.getElementById("authScreen");
  const appShell = document.getElementById("appShell");
  const authForm = document.getElementById("authForm");
  const nameGroup = document.getElementById("nameGroup");
  const authName = document.getElementById("authName");
  const authUser = document.getElementById("authUser");
  const authPass = document.getElementById("authPass");
  const authError = document.getElementById("authError");
  const authSubmitBtn = document.getElementById("authSubmitBtn");
  const guestBtn = document.getElementById("guestBtn");
  const headerGreeting = document.getElementById("headerGreeting");

  const hudLevel = document.getElementById("hudLevel");
  const hudScore = document.getElementById("hudScore");
  const hudStreak = document.getElementById("hudStreak");
  const hudLives = document.getElementById("hudLives");
  const hudTimer = document.getElementById("hudTimer");
  const timerBar = document.getElementById("timerBar");

  const badgeTopic = document.getElementById("badgeTopic");
  const badgeDiff = document.getElementById("badgeDiff");
  const badgeRound = document.getElementById("badgeRound");
  const promptTitle = document.getElementById("promptTitle");
  const promptDesc = document.getElementById("promptDesc");
  const hintBox = document.getElementById("hintBox");
  const fiftyBtn = document.getElementById("fiftyBtn");
  const hintBtn = document.getElementById("hintBtn");
  const skipBtn = document.getElementById("skipBtn");
  const linesContainer = document.getElementById("linesContainer");
  const feedbackCard = document.getElementById("feedbackCard");
  const feedbackTitle = document.getElementById("feedbackTitle");
  const feedbackPoints = document.getElementById("feedbackPoints");
  const feedbackExplain = document.getElementById("feedbackExplain");
  const feedbackFix = document.getElementById("feedbackFix");
  const nextBtn = document.getElementById("nextBtn");

  const topicSelect = document.getElementById("topicSelect");
  const createBtn = document.getElementById("createBtn");
  const soundToggle = document.getElementById("soundToggle");
  const soundIcon = document.getElementById("soundIcon");
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const statsBtn = document.getElementById("statsBtn");
  const logoutBtn = document.getElementById("logoutBtn");

  const statsModal = document.getElementById("statsModal");
  const statsBackdrop = document.getElementById("statsBackdrop");
  const closeStatsBtn = document.getElementById("closeStatsBtn");
  const exportStatsBtn = document.getElementById("exportStatsBtn");
  const resetProgressBtn = document.getElementById("resetProgressBtn");

  const createModal = document.getElementById("createModal");
  const createBackdrop = document.getElementById("createBackdrop");
  const closeCreateBtn = document.getElementById("closeCreateBtn");
  const createForm = document.getElementById("createForm");
  const createError = document.getElementById("createError");

  const toastEl = document.getElementById("toast");

  let authMode = "signin";
  let currentUser = null;
  let gameMode = "endless";
  let diffFilter = "all";
  let topicFilter = "all";

  let level = 1;
  let score = 0;
  let streak = 0;
  let lives = 3;
  let timeLimit = 30;
  let timeLeft = 30;
  let timerId = null;
  let currentChallenge = null;
  let answered = false;
  let hintUsed = false;
  let fiftyUsed = false;
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2000);
  }

  function loadCustomChallenges() {
    try {
      return JSON.parse(localStorage.getItem(CUSTOM_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveCustomChallenges(list) {
    localStorage.setItem(CUSTOM_KEY, JSON.stringify(list));
  }

  function loadUsers() {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY)) || {};
    } catch {
      return {};
    }
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function defaultProfile(name, username, password) {
    return {
      name,
      username,
      password,
      bestScore: 0,
      maxStreak: 0,
      maxLevel: 1,
      totalAttempts: 0,
      totalCorrect: 0,
      topics: {
        C: { attempts: 0, correct: 0 },
        Java: { attempts: 0, correct: 0 },
        Python: { attempts: 0, correct: 0 },
        JavaScript: { attempts: 0, correct: 0 },
        SQL: { attempts: 0, correct: 0 },
        Math: { attempts: 0, correct: 0 },
        English: { attempts: 0, correct: 0 }
      }
    };
  }

  function ensureTopicKeys(profile) {
    const base = defaultProfile(profile.name, profile.username, profile.password).topics;
    profile.topics = { ...base, ...(profile.topics || {}) };
    return profile;
  }

  function getActiveProfile() {
    if (!currentUser || currentUser === "__guest__") {
      try {
        const g = JSON.parse(localStorage.getItem("stm-guest-profile")) || defaultProfile("Guest", "guest", "");
        return ensureTopicKeys(g);
      } catch {
        return defaultProfile("Guest", "guest", "");
      }
    }
    const users = loadUsers();
    const u = users[currentUser] || defaultProfile(currentUser, currentUser, "");
    return ensureTopicKeys(u);
  }

  function saveActiveProfile(profile) {
    if (!currentUser || currentUser === "__guest__") {
      localStorage.setItem("stm-guest-profile", JSON.stringify(profile));
      return;
    }
    const users = loadUsers();
    users[currentUser] = profile;
    saveUsers(users);
  }

  // Auth Tabs
  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".auth-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      authMode = tab.dataset.authTab;
      nameGroup.classList.toggle("hidden", authMode === "signin");
      authSubmitBtn.textContent = authMode === "signin" ? "Sign In & Play" : "Create Account & Play";
      authError.classList.add("hidden");
    });
  });

  authForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const u = authUser.value.trim().toLowerCase();
    const p = authPass.value;
    const n = authName.value.trim() || u;
    const users = loadUsers();

    if (u.length < 2) {
      authError.textContent = "Username must be at least 2 characters.";
      authError.classList.remove("hidden");
      return;
    }
    if (p.length < 4) {
      authError.textContent = "Password must be at least 4 characters.";
      authError.classList.remove("hidden");
      return;
    }

    if (authMode === "signup") {
      if (users[u]) {
        authError.textContent = "Username already exists. Please Sign In.";
        authError.classList.remove("hidden");
        return;
      }
      users[u] = defaultProfile(n, u, p);
      saveUsers(users);
      showToast(`Account created! Welcome, ${n}`);
    } else {
      if (!users[u] || users[u].password !== p) {
        authError.textContent = "Invalid username or password.";
        authError.classList.remove("hidden");
        return;
      }
    }

    currentUser = u;
    localStorage.setItem(ACTIVE_KEY, u);
    enterApp();
  });

  guestBtn.addEventListener("click", () => {
    currentUser = "__guest__";
    localStorage.setItem(ACTIVE_KEY, currentUser);
    enterApp();
  });

  logoutBtn.addEventListener("click", () => {
    clearInterval(timerId);
    localStorage.removeItem(ACTIVE_KEY);
    currentUser = null;
    appShell.classList.add("hidden");
    authScreen.classList.remove("hidden");
    authPass.value = "";
  });

  function enterApp() {
    const profile = getActiveProfile();
    headerGreeting.textContent = `Welcome, ${profile.name} • Best: ${profile.bestScore}`;
    authScreen.classList.add("hidden");
    appShell.classList.remove("hidden");
    resetRun();
  }

  function resetRun() {
    level = 1;
    score = 0;
    streak = 0;
    lives = gameMode === "endless" ? 3 : 99;
    updateHud();
    loadNextLevel();
  }

  function updateHud() {
    hudLevel.textContent = level;
    hudScore.textContent = score;
    hudStreak.textContent = `${streak} 🔥`;
    hudLives.textContent = gameMode === "endless" ? ("❤️".repeat(Math.max(0, lives)) || "💀") : "∞";
    hudTimer.textContent = gameMode === "endless" ? `${timeLeft}s` : "Off";

    const pct = gameMode === "endless" ? Math.max(0, (timeLeft / timeLimit) * 100) : 100;
    timerBar.style.width = `${pct}%`;
    timerBar.classList.remove("warn", "danger");
    if (gameMode === "endless") {
      if (pct <= 30) timerBar.classList.add("danger");
      else if (pct <= 60) timerBar.classList.add("warn");
    }
  }

  function startTimer() {
    clearInterval(timerId);
    if (gameMode !== "endless") {
      updateHud();
      return;
    }
    timeLimit = Math.max(12, 32 - Math.floor(level / 2) * 2);
    timeLeft = timeLimit;
    updateHud();

    timerId = setInterval(() => {
      if (answered) {
        clearInterval(timerId);
        return;
      }
      timeLeft -= 1;
      if (timeLeft <= 5 && timeLeft > 0) window.SoundFX.tick();
      updateHud();
      if (timeLeft <= 0) {
        clearInterval(timerId);
        handleAnswer(-1, true);
      }
    }, 1000);
  }

  function loadNextLevel() {
    answered = false;
    hintUsed = false;
    fiftyUsed = false;
    hintBox.classList.add("hidden");
    feedbackCard.classList.add("hidden");
    feedbackFix.classList.add("hidden");
    hintBtn.disabled = false;
    fiftyBtn.disabled = false;

    currentChallenge = window.generateChallenge(level, topicFilter, diffFilter, loadCustomChallenges());

    badgeTopic.textContent = currentChallenge.topic;
    badgeDiff.textContent = currentChallenge.difficulty.charAt(0).toUpperCase() + currentChallenge.difficulty.slice(1);
    badgeDiff.className = `badge badge-${currentChallenge.difficulty}`;
    badgeRound.textContent = `Level ${level}`;
    promptTitle.textContent = currentChallenge.title;
    promptDesc.textContent = currentChallenge.desc;

    linesContainer.innerHTML = "";
    currentChallenge.lines.forEach((line, idx) => {
      const btn = document.createElement("button");
      btn.className = "line-btn";
      btn.dataset.idx = String(idx);
      btn.innerHTML = `
        <span class="line-num">${idx + 1}</span>
        <span class="line-text ${currentChallenge.isCode ? "" : "prose"}"></span>
      `;
      btn.querySelector(".line-text").textContent = line;
      btn.addEventListener("click", () => handleAnswer(idx, false));
      linesContainer.appendChild(btn);
    });

    if (currentChallenge.lines.length < 4) {
      fiftyBtn.disabled = true;
    }

    startTimer();
  }

  function handleAnswer(selectedIdx, timedOut) {
    if (answered) return;
    answered = true;
    clearInterval(timerId);

    const isCorrect = !timedOut && selectedIdx === currentChallenge.mistakeIndex;
    const buttons = linesContainer.querySelectorAll(".line-btn");
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === currentChallenge.mistakeIndex) btn.classList.add("correct");
      else if (idx === selectedIdx && !isCorrect) btn.classList.add("wrong");
    });

    const profile = getActiveProfile();
    profile.totalAttempts += 1;
    if (!profile.topics[currentChallenge.topic]) {
      profile.topics[currentChallenge.topic] = { attempts: 0, correct: 0 };
    }
    profile.topics[currentChallenge.topic].attempts += 1;

    if (isCorrect) {
      window.SoundFX.correct();
      streak += 1;
      const timeBonus = gameMode === "endless" ? timeLeft * 3 : 0;
      const penalty = (hintUsed ? 20 : 0) + (fiftyUsed ? 30 : 0);
      const pts = Math.max(20, 100 + timeBonus + streak * 10 - penalty);
      score += pts;
      profile.totalCorrect += 1;
      profile.topics[currentChallenge.topic].correct += 1;
      profile.bestScore = Math.max(profile.bestScore, score);
      profile.maxStreak = Math.max(profile.maxStreak, streak);
      profile.maxLevel = Math.max(profile.maxLevel, level + 1);

      feedbackCard.className = "feedback-card ok";
      feedbackTitle.textContent = "✅ Spot On! Mistake Found";
      feedbackPoints.textContent = `+${pts} pts`;
      nextBtn.textContent = `Next Level (${level + 1}) →`;
      level += 1;
    } else {
      window.SoundFX.wrong();
      streak = 0;
      if (gameMode === "endless") lives -= 1;
      feedbackCard.className = "feedback-card err";
      feedbackTitle.textContent = timedOut
        ? `⏰ Time's Up! Mistake was on line ${currentChallenge.mistakeIndex + 1}`
        : `❌ Not quite! Mistake was on line ${currentChallenge.mistakeIndex + 1}`;
      feedbackPoints.textContent = gameMode === "endless" && lives <= 0 ? "Game Over" : "0 pts";
      nextBtn.textContent = gameMode === "endless" && lives <= 0 ? "Play Again ↻" : "Continue →";
    }

    feedbackExplain.textContent = currentChallenge.explanation;
    if (currentChallenge.fix) {
      feedbackFix.textContent = `Fix: ${currentChallenge.fix}`;
      feedbackFix.classList.remove("hidden");
    }
    feedbackCard.classList.remove("hidden");
    saveActiveProfile(profile);
    headerGreeting.textContent = `Welcome, ${profile.name} • Best: ${profile.bestScore}`;
    updateHud();
  }

  // 50/50 lifeline: strike out two non-mistake lines
  fiftyBtn.addEventListener("click", () => {
    if (fiftyUsed || answered || !currentChallenge) return;
    const wrongIndices = currentChallenge.lines
      .map((_, idx) => idx)
      .filter((idx) => idx !== currentChallenge.mistakeIndex);
    if (wrongIndices.length < 2) return;

    fiftyUsed = true;
    fiftyBtn.disabled = true;
    window.SoundFX.click();

    // Shuffle wrongIndices and disable 2
    for (let i = wrongIndices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [wrongIndices[i], wrongIndices[j]] = [wrongIndices[j], wrongIndices[i]];
    }
    const toEliminate = new Set(wrongIndices.slice(0, 2));
    linesContainer.querySelectorAll(".line-btn").forEach((btn, idx) => {
      if (toEliminate.has(idx)) {
        btn.disabled = true;
        btn.classList.add("eliminated");
      }
    });
    showToast("Eliminated 2 wrong lines (-30 pts if solved)");
  });

  nextBtn.addEventListener("click", () => {
    window.SoundFX.click();
    if (gameMode === "endless" && lives <= 0) {
      resetRun();
    } else {
      loadNextLevel();
    }
  });

  hintBtn.addEventListener("click", () => {
    if (hintUsed || answered) return;
    hintUsed = true;
    hintBtn.disabled = true;
    hintBox.textContent = `💡 Hint: ${currentChallenge.hint}`;
    hintBox.classList.remove("hidden");
    window.SoundFX.click();
  });

  skipBtn.addEventListener("click", () => {
    if (answered) return;
    clearInterval(timerId);
    loadNextLevel();
    showToast("Skipped to a new challenge");
  });

  // Keyboard shortcuts (1-6 to select line, Enter for next)
  document.addEventListener("keydown", (e) => {
    if (appShell.classList.contains("hidden")) return;
    if (!statsModal.classList.contains("hidden") || !createModal.classList.contains("hidden")) {
      if (e.key === "Escape") {
        statsModal.classList.add("hidden");
        createModal.classList.add("hidden");
      }
      return;
    }
    if (!answered && /^[1-6]$/.test(e.key)) {
      const idx = Number(e.key) - 1;
      const btn = linesContainer.querySelectorAll(".line-btn")[idx];
      if (btn && !btn.disabled) {
        btn.click();
      }
    } else if (answered && e.key === "Enter") {
      nextBtn.click();
    }
  });

  // Mode / Diff / Topic selectors
  document.querySelectorAll("#modePills .pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll("#modePills .pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      gameMode = pill.dataset.mode;
      resetRun();
    });
  });

  document.querySelectorAll("#diffPills .pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll("#diffPills .pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      diffFilter = pill.dataset.diff;
      loadNextLevel();
    });
  });

  topicSelect.addEventListener("change", () => {
    topicFilter = topicSelect.value;
    loadNextLevel();
  });

  // Sound & Theme toggles
  function syncSoundUI() {
    const on = window.SoundFX.isEnabled();
    soundIcon.textContent = on ? "🔊" : "🔇";
  }
  syncSoundUI();
  soundToggle.addEventListener("click", () => {
    window.SoundFX.toggle();
    syncSoundUI();
  });

  const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  themeIcon.textContent = savedTheme === "dark" ? "☀️" : "🌙";
  themeToggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next);
    themeIcon.textContent = next === "dark" ? "☀️" : "🌙";
    themeToggle.querySelector(".btn-label").textContent = next === "dark" ? "Light" : "Dark";
  });

  // Custom Challenge Builder Modal
  createBtn.addEventListener("click", () => {
    createError.classList.add("hidden");
    createModal.classList.remove("hidden");
  });
  closeCreateBtn.addEventListener("click", () => createModal.classList.add("hidden"));
  createBackdrop.addEventListener("click", () => createModal.classList.add("hidden"));

  createForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const rawLines = document.getElementById("newLines").value
      .split("\n")
      .map((l) => l.trimEnd())
      .filter((l) => l.length > 0);

    if (rawLines.length < 2 || rawLines.length > 6) {
      createError.textContent = "Please enter between 2 and 6 non-empty lines.";
      createError.classList.remove("hidden");
      return;
    }

    const lineNum = Number(document.getElementById("newMistakeLine").value);
    if (lineNum < 1 || lineNum > rawLines.length) {
      createError.textContent = `Mistake line number must be between 1 and ${rawLines.length}.`;
      createError.classList.remove("hidden");
      return;
    }

    const topic = document.getElementById("newTopic").value;
    const difficulty = document.getElementById("newDiff").value;
    const title = document.getElementById("newTitle").value.trim() || `${topic} Custom Bug`;
    const hint = document.getElementById("newHint").value.trim() || "Inspect every line carefully.";
    const explanation = document.getElementById("newExplain").value.trim();
    const fix = document.getElementById("newFix").value.trim();

    const list = loadCustomChallenges();
    list.push({
      topic,
      difficulty,
      title,
      desc: "Custom student-created challenge",
      isCode: !["Math", "English"].includes(topic),
      lines: rawLines,
      mistakeIndex: lineNum - 1,
      hint,
      explanation,
      fix
    });
    saveCustomChallenges(list);
    createForm.reset();
    createModal.classList.add("hidden");
    showToast("Custom challenge added to pool!");
  });

  // Stats & Leaderboard Modal
  function openStats() {
    const profile = getActiveProfile();
    const acc = profile.totalAttempts ? Math.round((profile.totalCorrect / profile.totalAttempts) * 100) : 0;
    document.getElementById("statBestScore").textContent = profile.bestScore;
    document.getElementById("statMaxStreak").textContent = profile.maxStreak;
    document.getElementById("statMaxLevel").textContent = profile.maxLevel;
    document.getElementById("statAccuracy").textContent = `${acc}%`;

    const topicStatsList = document.getElementById("topicStatsList");
    topicStatsList.innerHTML = Object.entries(profile.topics)
      .map(([t, s]) => {
        const pct = s.attempts ? Math.round((s.correct / s.attempts) * 100) : 0;
        return `
        <div class="topic-row">
          <div class="topic-row-top">
            <span>${t}</span>
            <span>${s.correct}/${s.attempts} (${pct}%)</span>
          </div>
          <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
        </div>`;
      })
      .join("");

    const users = Object.values(loadUsers());
    if (currentUser === "__guest__") users.push(profile);
    users.sort((a, b) => b.bestScore - a.bestScore);
    const lbList = document.getElementById("leaderboardList");
    lbList.innerHTML = users.length
      ? users.slice(0, 8).map((u, i) => `
        <div class="lb-row">
          <span><strong>#${i + 1}</strong> ${u.name}</span>
          <span>${u.bestScore} pts • Lvl ${u.maxLevel}</span>
        </div>`).join("")
      : `<p class="subtitle">No scores saved yet.</p>`;

    statsModal.classList.remove("hidden");
  }

  statsBtn.addEventListener("click", openStats);
  closeStatsBtn.addEventListener("click", () => statsModal.classList.add("hidden"));
  statsBackdrop.addEventListener("click", () => statsModal.classList.add("hidden"));

  exportStatsBtn.addEventListener("click", () => {
    const profile = getActiveProfile();
    const report = {
      exportedAt: new Date().toISOString(),
      player: profile.name,
      bestScore: profile.bestScore,
      maxStreak: profile.maxStreak,
      maxLevel: profile.maxLevel,
      totalAttempts: profile.totalAttempts,
      totalCorrect: profile.totalCorrect,
      topics: profile.topics
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `spot-the-mistake-report-${profile.username || "player"}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Downloaded JSON report");
  });

  resetProgressBtn.addEventListener("click", () => {
    const profile = getActiveProfile();
    const fresh = defaultProfile(profile.name, profile.username, profile.password);
    saveActiveProfile(fresh);
    statsModal.classList.add("hidden");
    showToast("Progress reset");
    resetRun();
  });

  // Auto-login if session exists
  const savedUser = localStorage.getItem(ACTIVE_KEY);
  if (savedUser) {
    currentUser = savedUser;
    enterApp();
  }
})();
