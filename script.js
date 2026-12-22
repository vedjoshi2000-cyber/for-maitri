(() => {
  "use strict";

  const WEB3FORMS_URL = "https://api.web3forms.com/submit";
  const WEB3FORMS_KEY = "65e6d351-a37f-4ff7-a2d5-6b64b695b5ab";

  // Curated photos for the interactive Polaroid stack on Step 1
  const STACK_PHOTOS = [
    { src: "photos/IMG_20261021_221203_269.jpg", caption: "tap me for more ✨" },
    { src: "photos/Snapchat-1123621602.jpg", caption: "this smile ❤️" },
    { src: "photos/Snapchat-195071762.jpg", caption: "my favorite ✨" },
    { src: "photos/Snapchat-1606685606.jpg", caption: "main character 🌸" },
    { src: "photos/Snapchat-1666434332.jpg", caption: "10/10 vibe 💕" },
  ];

  // Strict date range: January 21, 2027 to January 29, 2027
  const AVAILABLE_DATES = [
    { id: "2027-01-21", day: "Thu", label: "Jan 21", full: "Thu, Jan 21, 2027" },
    { id: "2027-01-22", day: "Fri", label: "Jan 22", full: "Fri, Jan 22, 2027" },
    { id: "2027-01-23", day: "Sat", label: "Jan 23", full: "Sat, Jan 23, 2027" },
    { id: "2027-01-24", day: "Sun", label: "Jan 24", full: "Sun, Jan 24, 2027" },
    { id: "2027-01-25", day: "Mon", label: "Jan 25", full: "Mon, Jan 25, 2027" },
    { id: "2027-01-26", day: "Tue", label: "Jan 26", full: "Tue, Jan 26, 2027" },
    { id: "2027-01-27", day: "Wed", label: "Jan 27", full: "Wed, Jan 27, 2027" },
    { id: "2027-01-28", day: "Thu", label: "Jan 28", full: "Thu, Jan 28, 2027" },
    { id: "2027-01-29", day: "Fri", label: "Jan 29", full: "Fri, Jan 29, 2027" },
  ];

  const TIME_OPTIONS = [
    { id: "Morning Coffee (10:30 AM)", icon: "☀️", label: "Morning", sub: "10:30 AM" },
    { id: "Lunch Date (1:00 PM)", icon: "🍝", label: "Lunch", sub: "1:00 PM" },
    { id: "Evening / Golden Hour (5:00 PM)", icon: "🌅", label: "Evening", sub: "5:00 PM" },
    { id: "Dinner Date (7:30 PM)", icon: "🌙", label: "Dinner", sub: "7:30 PM" },
    { id: "Late Night Drive / Dessert (9:30 PM)", icon: "🍦", label: "Late Night", sub: "9:30 PM" },
    { id: "Flexible — You Pick!", icon: "✨", label: "Flexible", sub: "Anytime" },
  ];

  const SURAT_PLACE_OPTIONS = [
    { id: "Cozy Café in Piplod / Vesu", icon: "☕", label: "Piplod / Vesu Café", sub: "Coffee & talks" },
    { id: "Dumas Beach Sunset", icon: "🌊", label: "Dumas Beach", sub: "Sunset walk" },
    { id: "VR Mall / Food & Fun", icon: "🛍️", label: "VR Mall", sub: "Food & hangout" },
    { id: "Dinner in Adajan / Dumas Rd", icon: "🍽️", label: "Adajan / Dumas Rd", sub: "Dinner spot" },
    { id: "Tapi Riverfront Walk", icon: "🌿", label: "Tapi Riverfront", sub: "Breezy walk" },
    { id: "Surprise Me in Surat!", icon: "🎁", label: "Surprise Me", sub: "Anywhere in Surat" },
  ];

  const FOOD_CATEGORIES = [
    { id: "Chaat", icon: "🥙", label: "Chaat" },
    { id: "Chinese", icon: "🥡", label: "Chinese" },
    { id: "Indian", icon: "🍛", label: "Indian" },
    { id: "Pizza", icon: "🍕", label: "Pizza" },
    { id: "Café / Coffee", icon: "☕", label: "Café / Coffee" },
    { id: "Desserts / Ice Cream", icon: "🍨", label: "Desserts" },
    { id: "Street Food", icon: "🌮", label: "Street Food" },
    { id: "Surprise Me", icon: "✨", label: "Surprise Me" },
  ];

  const BRING_OPTIONS = [
    { id: "Flowers", icon: "💐", label: "Flowers" },
    { id: "Chocolates", icon: "🍫", label: "Chocolates" },
    { id: "Coffee/Snacks", icon: "☕", label: "Coffee / Snacks" },
    { id: "A Polaroid Camera", icon: "📸", label: "A Polaroid Camera" },
    { id: "Just Yourself", icon: "🥰", label: "Just Yourself" },
    { id: "Surprise Me", icon: "🎁", label: "Surprise Me" },
  ];

  const SAD_REACTIONS = [
    { emoji: "🥺", text: "Are you sure? Please?" },
    { emoji: "😢", text: "Wait... think about the snacks though!" },
    { emoji: "😭", text: "My heart is literally doing this rn 💔" },
    { emoji: "😿", text: "Pretty please with a cherry on top?" },
    { emoji: "🫠", text: "Okay you're just testing the button now..." },
    { emoji: "🥹", text: "I promise it'll be the cutest date ever!" },
  ];

  const state = {
    currentStep: 1,
    photoIndex: 0,
    noClicks: 0,
    saidYes: false,
    noNotificationSent: false,
    musicMuted: false,
    musicStarted: false,
    selectedDate: null,
    selectedTime: "",
    customTime: "",
    pickerChoice: "", // "she" | "me"
    selectedPlace: "",
    customPlace: "",
    vibeChoice: "", // "roam" | "food"
    scootyAnswer: "",
    selectedFoods: new Set(),
    customFood: "",
    selectedBring: new Set(),
    customNote: "",
    isSubmitting: false,
  };

  // DOM Elements
  const stepIndicator = document.getElementById("step-indicator");
  const stepDots = Array.from(document.querySelectorAll(".step-dot"));
  const stepSections = {
    1: document.getElementById("step-1"),
    2: document.getElementById("step-2"),
    3: document.getElementById("step-3"),
    4: document.getElementById("step-4"),
    5: document.getElementById("step-5"),
    6: document.getElementById("step-6"),
  };

  const polaroidStack = document.getElementById("polaroid-stack");
  const stackFrontImg = document.getElementById("stack-front-img");
  const stackCaption = document.getElementById("stack-caption");

  const btnYes = document.getElementById("btn-yes");
  const btnNo = document.getElementById("btn-no");
  const sadReaction = document.getElementById("sad-reaction");
  const sadEmoji = document.getElementById("sad-emoji");
  const sadText = document.getElementById("sad-text");
  const cryingVideoBox = document.getElementById("crying-video-box");
  const cryingVideo = document.getElementById("crying-video");
  const sadAudio = document.getElementById("sad-audio");
  const bgMusic = document.getElementById("bg-music");
  const musicToggle = document.getElementById("music-toggle");
  const songIntro = document.getElementById("song-intro");
  const btnPlaySong = document.getElementById("btn-play-song");
  const btnSkipSong = document.getElementById("btn-skip-song");

  function closeSongIntro() {
    if (!songIntro) return;
    songIntro.classList.add("is-hiding");
    setTimeout(() => {
      songIntro.hidden = true;
    }, 420);
  }

  if (btnPlaySong) {
    btnPlaySong.addEventListener("click", () => {
      state.musicMuted = false;
      startBgMusic();
      closeSongIntro();
    });
  }

  if (btnSkipSong) {
    btnSkipSong.addEventListener("click", () => {
      state.musicMuted = true;
      updateMusicToggleUI();
      closeSongIntro();
    });
  }

  function updateMusicToggleUI() {
    if (!musicToggle) return;
    const isPlaying = Boolean(bgMusic && !bgMusic.paused && !state.musicMuted);
    musicToggle.textContent = isPlaying ? "🎵 Music On" : "🔇 Music Off";
    musicToggle.setAttribute("aria-pressed", String(isPlaying));
  }

  function startBgMusic() {
    if (!bgMusic || state.musicMuted) return;
    // Don't overlap with sadAudio when crying video is active
    if (sadAudio && !sadAudio.paused) return;
    bgMusic.volume = 0.45;
    bgMusic
      .play()
      .then(() => {
        state.musicStarted = true;
        updateMusicToggleUI();
      })
      .catch(() => {
        updateMusicToggleUI();
      });
  }

  if (musicToggle) {
    musicToggle.addEventListener("click", (event) => {
      event.stopPropagation();
      if (!bgMusic) return;
      if (bgMusic.paused || state.musicMuted) {
        state.musicMuted = false;
        startBgMusic();
      } else {
        state.musicMuted = true;
        bgMusic.pause();
        updateMusicToggleUI();
      }
    });
  }

  // Start background music on first user interaction anywhere on the page
  document.addEventListener(
    "pointerdown",
    () => {
      if (!state.musicStarted && !state.musicMuted) {
        startBgMusic();
      }
    },
    { passive: true }
  );

  const dateGrid = document.getElementById("date-grid");
  const btnBack1 = document.getElementById("btn-back-1");
  const btnNextDate = document.getElementById("btn-next-date");

  const timeGrid = document.getElementById("time-grid");
  const customTimeInput = document.getElementById("custom-time");
  const btnBackToDate = document.getElementById("btn-back-to-date");
  const btnNextTime = document.getElementById("btn-next-time");

  const pickerChoiceEl = document.getElementById("picker-choice");
  const branchYouPickPlace = document.getElementById("branch-you-pick-place");
  const branchShePicksVibe = document.getElementById("branch-she-picks-vibe");
  const placeGrid = document.getElementById("place-grid");
  const customPlaceInput = document.getElementById("custom-place");
  const vibeChoiceEl = document.getElementById("vibe-choice");
  const branchRoam = document.getElementById("branch-roam");
  const scootyOptionsEl = document.getElementById("scooty-options");
  const branchFood = document.getElementById("branch-food");
  const foodGrid = document.getElementById("food-grid");
  const customFoodInput = document.getElementById("custom-food");
  const btnBackToTime = document.getElementById("btn-back-to-time");
  const btnNextPlan = document.getElementById("btn-next-plan");

  const chipsGrid = document.getElementById("chips-grid");
  const customNoteInput = document.getElementById("custom-note");
  const btnBackToPlan = document.getElementById("btn-back-to-plan");
  const btnConfirm = document.getElementById("btn-confirm");

  const summaryDate = document.getElementById("summary-date");
  const summaryTime = document.getElementById("summary-time");
  const summaryPlace = document.getElementById("summary-place");
  const summaryBring = document.getElementById("summary-bring");
  const summaryNoteRow = document.getElementById("summary-note-row");
  const summaryNote = document.getElementById("summary-note");
  const deliveryStatus = document.getElementById("delivery-status");
  const btnWhatsapp = document.getElementById("btn-whatsapp");

  // AudioContext singleton (initialized/resumed inside user gesture)
  let audioCtx = null;

  /**
   * Plays a cute, comical cartoon "wah-wah-waaah" crying sound effect
   * synchronously inside a click/tap handler so mobile & desktop browsers allow it.
   */
  function playCryingSound() {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;

      if (!audioCtx) {
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }

      const now = audioCtx.currentTime;
      const notes = [
        { start: 0.0, dur: 0.16, fStart: 520, fEnd: 430 },
        { start: 0.18, dur: 0.16, fStart: 470, fEnd: 370 },
        { start: 0.36, dur: 0.42, fStart: 410, fEnd: 240 },
      ];

      notes.forEach((n) => {
        const osc = audioCtx.createOscillator();
        const lfo = audioCtx.createOscillator();
        const lfoGain = audioCtx.createGain();
        const gain = audioCtx.createGain();

        osc.type = "triangle";
        osc.frequency.setValueAtTime(n.fStart, now + n.start);
        osc.frequency.exponentialRampToValueAtTime(n.fEnd, now + n.start + n.dur);

        // Subtle crying vibrato
        lfo.type = "sine";
        lfo.frequency.setValueAtTime(9, now + n.start);
        lfoGain.gain.setValueAtTime(14, now + n.start);
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);

        gain.gain.setValueAtTime(0.001, now + n.start);
        gain.gain.linearRampToValueAtTime(0.22, now + n.start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + n.start + n.dur);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(now + n.start);
        lfo.start(now + n.start);
        osc.stop(now + n.start + n.dur + 0.02);
        lfo.stop(now + n.start + n.dur + 0.02);
      });
    } catch {
      // Fail silently if Web Audio is unavailable
    }
  }

  function fireConfetti(big = false) {
    if (typeof window.confetti !== "function") return;
    const colors = ["#e2496a", "#f48fb1", "#ffd1dc", "#f3c6a5", "#ffffff"];

    window.confetti({
      particleCount: big ? 110 : 75,
      spread: big ? 95 : 70,
      origin: { y: 0.62 },
      colors,
    });

    if (big) {
      setTimeout(() => {
        window.confetti({
          particleCount: 55,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.65 },
          colors,
        });
        window.confetti({
          particleCount: 55,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.65 },
          colors,
        });
      }, 220);
    }
  }

  function goToStep(stepNumber) {
    state.currentStep = stepNumber;

    Object.entries(stepSections).forEach(([num, section]) => {
      const active = Number(num) === stepNumber;
      section.hidden = !active;
      section.classList.toggle("is-active", active);
    });

    if (stepNumber >= 2 && stepNumber <= 5) {
      stepIndicator.hidden = false;
      stepDots.forEach((dot) => {
        const dotStep = Number(dot.dataset.step);
        dot.classList.toggle("is-active", dotStep === stepNumber);
        dot.classList.toggle("is-done", dotStep < stepNumber);
      });
    } else {
      stepIndicator.hidden = true;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function initFloatingHearts() {
    const container = document.getElementById("floating-hearts");
    if (!container) return;
    const symbols = ["❤️", "🌸", "✨", "💕", "🩷"];
    const count = 12;

    for (let i = 0; i < count; i += 1) {
      const el = document.createElement("span");
      el.className = "floating-heart";
      el.textContent = symbols[i % symbols.length];
      el.style.left = `${(i * 8.5 + 3) % 96}%`;
      el.style.animationDuration = `${11 + (i % 5) * 2.5}s`;
      el.style.animationDelay = `${-(i * 1.9)}s`;
      el.style.fontSize = `${0.85 + (i % 3) * 0.25}rem`;
      container.appendChild(el);
    }
  }

  function renderDates() {
    dateGrid.innerHTML = "";
    AVAILABLE_DATES.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "date-card";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", "false");
      btn.dataset.dateId = item.id;

      btn.innerHTML = `
        <span class="date-day">${item.day}</span>
        <span class="date-num">${item.label}</span>
        <span class="date-year">2027</span>
      `;

      btn.addEventListener("click", () => {
        state.selectedDate = item;
        Array.from(dateGrid.children).forEach((card) => {
          const isMatch = card.dataset.dateId === item.id;
          card.classList.toggle("is-selected", isMatch);
          card.setAttribute("aria-checked", String(isMatch));
        });
        btnNextDate.disabled = false;
      });

      dateGrid.appendChild(btn);
    });
  }

  function getEffectiveTime() {
    return state.customTime.trim() || state.selectedTime;
  }

  function getEffectivePlace() {
    return state.customPlace.trim() || state.selectedPlace;
  }

  function updateTimeNextButton() {
    btnNextTime.disabled = !getEffectiveTime();
  }

  function isPlanComplete() {
    if (state.pickerChoice === "me") {
      return Boolean(getEffectivePlace());
    }
    if (state.pickerChoice === "she") {
      if (state.vibeChoice === "roam") {
        return Boolean(state.scootyAnswer);
      }
      if (state.vibeChoice === "food") {
        return state.selectedFoods.size > 0 || Boolean(state.customFood.trim());
      }
    }
    return false;
  }

  function updatePlanNextButton() {
    btnNextPlan.disabled = !isPlanComplete();
  }

  function getPlanSummaryText() {
    if (state.pickerChoice === "me") {
      return `${getEffectivePlace()} (picked by you)`;
    }
    if (state.vibeChoice === "roam") {
      return `Roam around Surat — ${state.scootyAnswer}`;
    }
    if (state.vibeChoice === "food") {
      const cats = Array.from(state.selectedFoods);
      const custom = state.customFood.trim();
      const parts = [];
      if (cats.length > 0) parts.push(cats.join(", "));
      if (custom) parts.push(custom);
      return `Food in Surat: ${parts.join(" • ")}`;
    }
    return "Surat";
  }

  function renderFoodChips() {
    if (!foodGrid) return;
    foodGrid.innerHTML = "";
    FOOD_CATEGORIES.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip-btn";
      btn.setAttribute("aria-pressed", "false");
      btn.innerHTML = `
        <span class="chip-icon" aria-hidden="true">${opt.icon}</span>
        <span>${opt.label}</span>
      `;

      btn.addEventListener("click", () => {
        const selected = !state.selectedFoods.has(opt.id);
        if (selected) {
          state.selectedFoods.add(opt.id);
        } else {
          state.selectedFoods.delete(opt.id);
        }
        btn.classList.toggle("is-selected", selected);
        btn.setAttribute("aria-pressed", String(selected));
        updatePlanNextButton();
      });

      foodGrid.appendChild(btn);
    });
  }

  function renderRadioOptions(container, options, onSelect) {
    container.innerHTML = "";
    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-card";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", "false");
      btn.dataset.value = opt.id;
      btn.innerHTML = `
        <span class="option-icon" aria-hidden="true">${opt.icon}</span>
        <span>${opt.label}</span>
        <span class="option-sub">${opt.sub}</span>
      `;

      btn.addEventListener("click", () => {
        Array.from(container.children).forEach((card) => {
          const isMatch = card.dataset.value === opt.id;
          card.classList.toggle("is-selected", isMatch);
          card.setAttribute("aria-checked", String(isMatch));
        });
        onSelect(opt.id);
      });

      container.appendChild(btn);
    });
  }

  function renderBringChips() {
    chipsGrid.innerHTML = "";
    BRING_OPTIONS.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip-btn";
      btn.setAttribute("aria-pressed", "false");
      btn.innerHTML = `
        <span class="chip-icon" aria-hidden="true">${opt.icon}</span>
        <span>${opt.label}</span>
      `;

      btn.addEventListener("click", () => {
        const selected = !state.selectedBring.has(opt.id);
        if (selected) {
          state.selectedBring.add(opt.id);
        } else {
          state.selectedBring.delete(opt.id);
        }
        btn.classList.toggle("is-selected", selected);
        btn.setAttribute("aria-pressed", String(selected));
      });

      chipsGrid.appendChild(btn);
    });
  }

  // Polaroid stack cycling
  polaroidStack.addEventListener("click", () => {
    state.photoIndex = (state.photoIndex + 1) % STACK_PHOTOS.length;
    const next = STACK_PHOTOS[state.photoIndex];
    stackFrontImg.src = next.src;
    stackCaption.textContent = next.caption;
  });

  function notifyNoAfterVideo() {
    if (state.noNotificationSent || state.saidYes) return;
    state.noNotificationSent = true;

    fetch(WEB3FORMS_URL, {
      method: "POST",
      keepalive: true,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: "Maitri said No even after the crying video 😢",
        status: "Clicked No after crying video",
        no_button_clicks: state.noClicks,
      }),
    }).catch(() => {
      // Fail silently in background
    });
  }

  if (cryingVideo) {
    cryingVideo.addEventListener("ended", () => {
      if (!state.saidYes) {
        notifyNoAfterVideo();
      }
    });
  }

  // Step 1: No & Yes buttons
  btnNo.addEventListener("click", () => {
    state.noClicks += 1;

    const reaction = SAD_REACTIONS[(state.noClicks - 1) % SAD_REACTIONS.length];
    sadEmoji.textContent = reaction.emoji;
    sadText.textContent = reaction.text;
    sadReaction.hidden = false;

    if (state.noClicks > 3) {
      cryingVideoBox.hidden = false;
      if (bgMusic && !bgMusic.paused) {
        bgMusic.pause();
        updateMusicToggleUI();
      }
      if (cryingVideo) {
        cryingVideo.muted = true;
        cryingVideo.currentTime = 0;
        cryingVideo.play().catch(() => {});
      }
      if (sadAudio) {
        if (sadAudio.paused) {
          sadAudio.currentTime = 0;
          sadAudio.play().catch(() => {});
        }
      }
      if (state.noClicks > 4) {
        notifyNoAfterVideo();
      }
    } else {
      startBgMusic();
      playCryingSound();
    }

    const scale = Math.min(1 + state.noClicks * 0.1, 1.45);
    btnYes.style.fontSize = `${scale}rem`;
    btnYes.style.padding = `${Math.round(12 * scale)}px ${Math.round(24 * scale)}px`;

    if (state.noClicks >= 3) {
      btnNo.textContent = "Still No? 😭";
    }
  });

  btnYes.addEventListener("click", () => {
    state.saidYes = true;
    if (cryingVideo) {
      cryingVideo.pause();
      cryingVideo.currentTime = 0;
    }
    if (sadAudio) {
      sadAudio.pause();
      sadAudio.currentTime = 0;
    }
    cryingVideoBox.hidden = true;
    startBgMusic();
    fireConfetti(false);
    btnYes.style.fontSize = "";
    btnYes.style.padding = "";
    goToStep(2);
  });

  // Step 2: Date Navigation
  btnBack1.addEventListener("click", () => goToStep(1));
  btnNextDate.addEventListener("click", () => {
    if (!state.selectedDate) return;
    goToStep(3);
  });

  // Step 3: Time Selection
  customTimeInput.addEventListener("input", () => {
    state.customTime = customTimeInput.value;
    updateTimeNextButton();
  });

  btnBackToDate.addEventListener("click", () => goToStep(2));
  btnNextTime.addEventListener("click", () => {
    if (!getEffectiveTime()) return;
    goToStep(4);
  });

  // Step 4: Place or Plan in Surat
  if (pickerChoiceEl) {
    Array.from(pickerChoiceEl.querySelectorAll(".choice-card")).forEach((card) => {
      card.addEventListener("click", () => {
        state.pickerChoice = card.dataset.picker;
        Array.from(pickerChoiceEl.querySelectorAll(".choice-card")).forEach((c) => {
          const match = c === card;
          c.classList.toggle("is-selected", match);
          c.setAttribute("aria-checked", String(match));
        });
        branchYouPickPlace.hidden = state.pickerChoice !== "me";
        branchShePicksVibe.hidden = state.pickerChoice !== "she";
        updatePlanNextButton();
      });
    });
  }

  customPlaceInput.addEventListener("input", () => {
    state.customPlace = customPlaceInput.value;
    updatePlanNextButton();
  });

  if (vibeChoiceEl) {
    Array.from(vibeChoiceEl.querySelectorAll(".choice-card")).forEach((card) => {
      card.addEventListener("click", () => {
        state.vibeChoice = card.dataset.vibe;
        Array.from(vibeChoiceEl.querySelectorAll(".choice-card")).forEach((c) => {
          const match = c === card;
          c.classList.toggle("is-selected", match);
          c.setAttribute("aria-checked", String(match));
        });
        branchRoam.hidden = state.vibeChoice !== "roam";
        branchFood.hidden = state.vibeChoice !== "food";
        updatePlanNextButton();
      });
    });
  }

  if (scootyOptionsEl) {
    Array.from(scootyOptionsEl.querySelectorAll(".option-card")).forEach((card) => {
      card.addEventListener("click", () => {
        state.scootyAnswer = card.dataset.scooty;
        Array.from(scootyOptionsEl.querySelectorAll(".option-card")).forEach((c) => {
          const match = c === card;
          c.classList.toggle("is-selected", match);
          c.setAttribute("aria-checked", String(match));
        });
        updatePlanNextButton();
      });
    });
  }

  if (customFoodInput) {
    customFoodInput.addEventListener("input", () => {
      state.customFood = customFoodInput.value;
      updatePlanNextButton();
    });
  }

  btnBackToTime.addEventListener("click", () => goToStep(3));
  btnNextPlan.addEventListener("click", () => {
    if (!isPlanComplete()) return;
    goToStep(5);
  });

  // Step 5: What to bring & Submit
  btnBackToPlan.addEventListener("click", () => goToStep(4));

  async function handleConfirm() {
    if (state.isSubmitting) return;
    state.isSubmitting = true;
    state.customNote = customNoteInput.value.trim();

    const selectedDateText = state.selectedDate ? state.selectedDate.full : "Not selected";
    const selectedTimeText = getEffectiveTime() || "Flexible";
    const planSummaryText = getPlanSummaryText();
    const bringList = Array.from(state.selectedBring);
    const whatToBringText = bringList.length > 0 ? bringList.join(", ") : "Just good vibes ✨";
    const customNoteText = state.customNote || "None";

    btnConfirm.disabled = true;
    btnConfirm.innerHTML = `<span class="spinner" aria-hidden="true"></span> Sending...`;

    let web3Success = false;
    try {
      const response = await fetch(WEB3FORMS_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: "Maitri said YES to the date! ❤️",
          selected_date: selectedDateText,
          selected_time: selectedTimeText,
          place_decision: state.pickerChoice === "she" ? "Maitri picked (Roam/Food)" : "You pick the place",
          selected_place: planSummaryText,
          roam_or_food: state.pickerChoice === "she" ? state.vibeChoice : "N/A",
          scooty_drive_ok: state.vibeChoice === "roam" ? state.scootyAnswer : "N/A",
          food_categories: state.vibeChoice === "food" ? (Array.from(state.selectedFoods).join(", ") || state.customFood || "None") : "N/A",
          what_to_bring: whatToBringText,
          custom_note: customNoteText,
          no_button_clicks: state.noClicks,
        }),
      });
      const result = await response.json();
      web3Success = Boolean(response.ok && result && result.success);
    } catch {
      web3Success = false;
    }

    summaryDate.textContent = selectedDateText;
    summaryTime.textContent = selectedTimeText;
    summaryPlace.textContent = planSummaryText;
    summaryBring.textContent = whatToBringText;
    if (state.customNote) {
      summaryNote.textContent = state.customNote;
      summaryNoteRow.hidden = false;
    } else {
      summaryNoteRow.hidden = true;
    }

    deliveryStatus.textContent = web3Success
      ? "Your choices were sent automatically — counting down the days already!"
      : "It's official! Tap below if you'd like to send me your picks on WhatsApp too 💕";

    const waLines = [
      "Hey! I said YES to our date ❤️",
      `📅 Date: ${selectedDateText}`,
      `⏰ Time: ${selectedTimeText}`,
      `📍 Plan (Surat): ${planSummaryText}`,
      `🎁 Bring: ${whatToBringText}`,
    ];
    if (state.customNote) {
      waLines.push(`💌 Note: ${state.customNote}`);
    }
    btnWhatsapp.href = `https://wa.me/?text=${encodeURIComponent(waLines.join("\n"))}`;

    state.isSubmitting = false;
    btnConfirm.disabled = false;
    btnConfirm.textContent = "Confirm Date ❤️";

    goToStep(6);
    fireConfetti(true);
  }

  btnConfirm.addEventListener("click", handleConfirm);

  // Keyboard support: Enter to advance on active steps
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    const tag = document.activeElement?.tagName;
    if (tag === "BUTTON" || tag === "A") return;

    if (songIntro && !songIntro.hidden) {
      btnPlaySong?.click();
      return;
    }

    if (state.currentStep === 1) {
      btnYes.click();
    } else if (state.currentStep === 2 && state.selectedDate) {
      btnNextDate.click();
    } else if (state.currentStep === 3 && getEffectiveTime()) {
      btnNextTime.click();
    } else if (state.currentStep === 4 && isPlanComplete()) {
      btnNextPlan.click();
    } else if (state.currentStep === 5) {
      handleConfirm();
    }
  });

  // Initialize
  initFloatingHearts();
  renderDates();
  renderRadioOptions(timeGrid, TIME_OPTIONS, (val) => {
    state.selectedTime = val;
    updateTimeNextButton();
  });
  renderRadioOptions(placeGrid, SURAT_PLACE_OPTIONS, (val) => {
    state.selectedPlace = val;
    updatePlanNextButton();
  });
  renderFoodChips();
  renderBringChips();
})();
