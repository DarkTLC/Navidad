
(() => {
  const YEAR = 2026;
  const TZ = "America/Lima";

  const grid = document.getElementById("calendar-grid");
  const modal = document.getElementById("surprise-modal");
  const musicButton = document.getElementById("music-toggle");

  // Referencias reutilizables: evita búsquedas repetidas al abrir cada sobre.
  const letterDecoration = document.getElementById("letter-decoration");
  const letterDate = document.getElementById("letter-date");
  const letterTitle = document.getElementById("letter-title");
  const letterContent = document.getElementById("letter-content");
  const gameArea = document.getElementById("game-area");
  const modalCloseButton = document.getElementById("modal-close");

  let audioContext = null;
  let masterGain = null;
  let oscillators = [];
  let musicOn = false;

  // ======================================
  // FECHA Y DESBLOQUEO
  // ======================================

  function limaDateParts() {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: TZ,
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(new Date());

    const get = type =>
      Number(parts.find(p => p.type === type).value);

    return {
      year: get("year"),
      month: get("month"),
      day: get("day")
    };
  }

  function unlockedCount() {
    const p = limaDateParts();

    if (p.year < YEAR || (p.year === YEAR && p.month < 12)) {
      return 0;
    }

    if (p.year > YEAR || p.month > 12) {
      return 25;
    }

    return Math.max(0, Math.min(25, p.day - 6));
  }

  // ======================================
  // CONTENIDO DEL CALENDARIO
  // ======================================

  function getCalendarContent() {
    return typeof calendarContent !== "undefined"
      ? calendarContent
      : surprises;
  }

  // ======================================
  // DIBUJAR CALENDARIO
  // ======================================

  function renderCalendar() {
    const unlocked = unlockedCount();
    const content = getCalendarContent();

    grid.innerHTML = "";

    content.forEach((item, index) => {
      const number = index + 1;
      const date = number + 6;
      const available = number <= unlocked;

      const button = document.createElement("button");

      button.type = "button";

      button.className =
        `envelope${available ? " is-opened" : ""}${item.special ? " is-special" : ""}`;

      button.disabled = !available;

      button.setAttribute(
        "aria-label",
        available
          ? `Abrir sorpresa ${number}, ${date} de diciembre`
          : `Sorpresa ${number}, bloqueada hasta el ${date} de diciembre`
      );

      button.innerHTML = `
        <span class="flap" aria-hidden="true"></span>
        <span class="symbol">${available ? item.icon : "🔒"}</span>
        <span class="number">${String(number).padStart(2, "0")}</span>
      `;

      if (available) {
        button.addEventListener("click", () => {
          openSurprise(number);
        });
      }

      grid.appendChild(button);
    });

    const p = limaDateParts();

    const label = document.getElementById("today-label");
    const progress = document.getElementById("progress-label");

    if (p.year === YEAR && p.month === 12 && p.day >= 7 && p.day <= 31) {
      label.textContent = `Hoy es ${p.day} de diciembre 💗`;
      progress.textContent = `${unlocked} de 25 sorpresas disponibles`;
    } else if (unlocked === 0) {
      label.textContent = "¡La aventura está por comenzar! 🎀";
      progress.textContent =
        "La primera sorpresa se abre el 7 de diciembre";
    } else {
      label.textContent = "¡El calendario está completo! 🎉";
      progress.textContent = "Las 25 sorpresas ya están disponibles";
    }
  }

  // Permite que el editor actualice el calendario inmediatamente.
  window.refreshCalendar = renderCalendar;

  // ======================================
  // PANEL DE PROGRESO
  // ======================================

  function renderAdventureProgress() {
    if (!window.AdventProgress) return;
    const summary = window.AdventProgress.getSummary();
    const label = document.getElementById("adventure-progress-label");
    const bar = document.getElementById("adventure-progress-bar");
    const opened = document.getElementById("opened-count");
    const games = document.getElementById("games-count");
    const stars = document.getElementById("stars-count");
    if (label) label.textContent = `${summary.opened} de 25 sobres`;
    if (bar) bar.style.width = `${Math.min(100, summary.opened / 25 * 100)}%`;
    if (opened) opened.textContent = summary.opened;
    if (games) games.textContent = summary.games;
    if (stars) stars.textContent = summary.stars;
  }

  // ======================================
  // ABRIR SORPRESAS
  // ======================================

  let gameRenderToken = 0;

  function openSurprise(number, isPreview = false) {
    const content = getCalendarContent();
    const item = content[number - 1];

    // El calendario normal respeta las fechas.
    // La vista previa permite visualizar cualquier día.
    if (!item || (!isPreview && number > unlockedCount())) {
      return;
    }

    letterDecoration.textContent = item.icon;
    letterDate.textContent =
      `DÍA ${String(number).padStart(2, "0")} · ${number + 6} DE DICIEMBRE`;
    letterTitle.textContent = item.title;
    letterContent.textContent = item.text;

    const renderToken = ++gameRenderToken;
    gameArea.replaceChildren();

    // Mostrar primero el modal para que el navegador pueda pintar la carta.
    modal.classList.add("is-visible");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalCloseButton.focus();

    // Preparar el minijuego después del primer pintado de la carta.
    // El token invalida el trabajo pendiente si se abre otro sobre o se cierra el modal.
    if (item.game && item.game !== "none") {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (renderToken !== gameRenderToken) return;

          renderMiniGame(item.game, gameArea, {
            day: number,
            onComplete: result => {
              if (!isPreview && window.AdventProgress) {
                window.AdventProgress.markGameCompleted(
                  number,
                  result.type,
                  result.stars,
                  result.score
                );
              }
            }
          });
        });
      });
    }

    // Las vistas previas del editor no alteran los logros ni el álbum.
    if (!isPreview && window.AdventProgress) {
      window.AdventProgress.markOpened(number);
    }
  }

  // ======================================
  // VISTA PREVIA PARA EL EDITOR
  // ======================================

  window.previewSurprise = function(number) {
    const day = Number(number);

    if (!Number.isInteger(day) || day < 1 || day > 25) {
      return;
    }

    openSurprise(day, true);
  };

  // ======================================
  // CERRAR MODAL
  // ======================================

  function closeModal() {
    gameRenderToken++;
    modal.classList.remove("is-visible");
    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";
  }

  document.getElementById("modal-close")
    .addEventListener("click", closeModal);

  document.getElementById("letter-done")
    .addEventListener("click", closeModal);

  const giftModal = document.getElementById("gift-modal");
  function closeGiftModal() {
    if (!giftModal) return;
    giftModal.classList.remove("is-visible");
    giftModal.setAttribute("aria-hidden", "true");
  }
  document.getElementById("gift-close")?.addEventListener("click", closeGiftModal);
  document.getElementById("gift-done")?.addEventListener("click", closeGiftModal);
  giftModal?.addEventListener("click", event => {
    if (event.target.dataset.giftClose) closeGiftModal();
  });

  modal.addEventListener("click", event => {
    if (event.target.dataset.close) {
      closeModal();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      if (modal.classList.contains("is-visible")) closeModal();
      if (giftModal && giftModal.classList.contains("is-visible")) closeGiftModal();
    }
  });

  // ======================================
  // MÚSICA AMBIENTAL
  // ======================================

  function startMusic() {
    const AudioCtx =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioCtx) {
      document.getElementById("music-label").textContent =
        "Audio no disponible";
      musicOn = false;
      return;
    }

    audioContext = audioContext || new AudioCtx();
    audioContext.resume();

    masterGain = audioContext.createGain();
    masterGain.gain.value = 0.035;
    masterGain.connect(audioContext.destination);

    const notes = [
      261.63, 329.63, 392, 329.63,
      293.66, 349.23, 440, 349.23
    ];

    notes.forEach((freq, i) => {
      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();

      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.value = 0.12;

      osc.connect(gain);
      gain.connect(masterGain);
      osc.start();

      oscillators.push({
        osc,
        gain,
        offset: i
      });
    });

    let step = 0;

    const playNote = () => {
      if (!musicOn || !audioContext) return;

      const now = audioContext.currentTime;

      oscillators.forEach(({ gain, offset }) => {
        const active = (step + offset) % notes.length;

        gain.gain.cancelScheduledValues(now);
        gain.gain.setValueAtTime(0.015, now);

        gain.gain.linearRampToValueAtTime(
          active === 0 || active === 3 ? 0.16 : 0.07,
          now + 0.3
        );

        gain.gain.linearRampToValueAtTime(
          0.015,
          now + 1.25
        );
      });

      step++;

      window.musicTimer = setTimeout(playNote, 1250);
    };

    playNote();
  }

  function stopMusic() {
    musicOn = false;

    clearTimeout(window.musicTimer);

    if (masterGain && audioContext) {
      masterGain.gain.setTargetAtTime(
        0,
        audioContext.currentTime,
        0.15
      );
    }

    oscillators.forEach(({ osc }) => {
      try {
        osc.stop(audioContext.currentTime + 0.5);
      } catch (error) {
        // El oscilador ya puede estar detenido.
      }
    });

    oscillators = [];
    masterGain = null;
  }

  musicButton.addEventListener("click", () => {
    if (!musicOn) {
      musicOn = true;
      startMusic();

      musicButton.setAttribute("aria-pressed", "true");

      document.getElementById("music-label").textContent =
        "Pausar música";
    } else {
      stopMusic();

      musicButton.setAttribute("aria-pressed", "false");

      document.getElementById("music-label").textContent =
        "Activar música";
    }
  });

  // ======================================
  // INICIALIZACIÓN
  // ======================================

  renderCalendar();
  renderAdventureProgress();
  window.addEventListener("advent:progress-changed", renderAdventureProgress);

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      renderCalendar();
    }
  });

  // El calendario solo cambia al llegar un nuevo día en Lima.
  // Evita reconstruir los 25 sobres cada minuto sin necesidad.
  function scheduleCalendarRefresh() {
    const now = limaDateParts();
    const nextLimaMidnight = Date.UTC(now.year, now.month - 1, now.day + 1, 5, 0, 0);
    const delay = Math.max(1000, nextLimaMidnight - Date.now() + 1000);

    window.setTimeout(() => {
      renderCalendar();
      scheduleCalendarRefresh();
    }, delay);
  }

  scheduleCalendarRefresh();

})();
