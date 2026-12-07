/* Wonderland Alive · personajes 2D originales con animación por partes */
(() => {
  'use strict';
  const scene = document.querySelector('.village-scene');
  if (!scene || scene.dataset.charactersReady === 'true') return;

  // Pausa animaciones y rutinas cuando la aldea está lejos del viewport.
  // Evita trabajo de CPU/GPU mientras la persona lee otras secciones.
  let sceneInView = true;
  if ('IntersectionObserver' in window) {
    sceneInView = false;
    const sceneVisibilityObserver = new IntersectionObserver(entries => {
      const entry = entries[0];
      sceneInView = Boolean(entry && entry.isIntersecting);
      scene.classList.toggle('is-offscreen', !sceneInView);
    }, { rootMargin: '120px 0px', threshold: 0 });
    sceneVisibilityObserver.observe(scene);
  }
  scene.dataset.charactersReady = 'true';

  const characters = [
    { id: 'bear', name: 'Miel, el osito', className: 'alive-bear', left: 'calc(50% + 112px)', bottom: '54px', svg: `
      <g class="char-shadow"><ellipse cx="60" cy="116" rx="34" ry="7"/></g>
      <g class="char-body">
        <g class="char-legs"><ellipse cx="43" cy="103" rx="15" ry="11"/><ellipse cx="76" cy="103" rx="15" ry="11"/></g>
        <ellipse class="bear-torso" cx="60" cy="78" rx="31" ry="35"/>
        <ellipse cx="60" cy="83" rx="19" ry="22" fill="#f5dfce"/>
        <g class="char-arms"><ellipse cx="28" cy="76" rx="10" ry="22" transform="rotate(25 28 76)"/><ellipse cx="92" cy="76" rx="10" ry="22" transform="rotate(-25 92 76)"/></g>
        <circle cx="35" cy="30" r="17"/><circle cx="85" cy="30" r="17"/><circle cx="35" cy="30" r="8" fill="#e9b4b8"/><circle cx="85" cy="30" r="8" fill="#e9b4b8"/>
        <ellipse cx="60" cy="52" rx="39" ry="35"/>
        <g class="char-eyes"><ellipse cx="46" cy="48" rx="3.7" ry="5.2"/><ellipse cx="74" cy="48" rx="3.7" ry="5.2"/></g>
        <ellipse cx="60" cy="60" rx="11" ry="8" fill="#f4d9cf"/><ellipse cx="60" cy="56" rx="5" ry="3.5" fill="#8c6874"/><path d="M54 64q6 6 12 0" fill="none" stroke="#8c6874" stroke-width="2.5" stroke-linecap="round"/>
        <ellipse class="char-cheek" cx="36" cy="60" rx="7" ry="4"/><ellipse class="char-cheek" cx="84" cy="60" rx="7" ry="4"/>
        <path d="M29 77q31 13 62 0l-3 10q-28 13-56 0Z" fill="#e98fb3"/><path d="M71 84l-2 20 11-7 7 8-3-22" fill="#d77fa6" stroke="#d77fa6" stroke-width="2"/>
      </g>` },
    { id: 'penguin', name: 'Pipo, el pingüino', className: 'alive-penguin', left: '14%', bottom: '48px', svg: `
      <g class="char-shadow"><ellipse cx="60" cy="116" rx="29" ry="6"/></g>
      <g class="char-body">
        <g class="char-legs"><path d="M42 102q-15 12-24 7 3-11 23-13M76 102q15 12 24 7-3-11-23-13"/></g>
        <ellipse cx="60" cy="72" rx="36" ry="46" fill="#77758f"/><ellipse cx="60" cy="81" rx="25" ry="34" fill="#fffaf2"/>
        <g class="char-arms"><ellipse cx="24" cy="76" rx="9" ry="25" transform="rotate(20 24 76)"/><ellipse cx="96" cy="76" rx="9" ry="25" transform="rotate(-20 96 76)"/></g>
        <ellipse cx="47" cy="55" rx="4" ry="5" class="char-eyes"/><ellipse cx="73" cy="55" rx="4" ry="5" class="char-eyes"/><path d="m52 65 8 7 8-7q-8-7-16 0" fill="#edb56e"/>
        <ellipse class="char-cheek" cx="34" cy="67" rx="7" ry="4"/><ellipse class="char-cheek" cx="86" cy="67" rx="7" ry="4"/>
        <path d="M31 83q29 12 58 0l-2 10q-27 11-54 0Z" fill="#a6c9df"/><path d="m69 91 0 17 11-6 7 7-3-20" fill="#8db6d2"/>
      </g>` },
    { id: 'reindeer', name: 'Canela, la renita', className: 'alive-deer', left: 'auto', right: '13%', bottom: '49px', svg: `
      <g class="char-shadow"><ellipse cx="60" cy="116" rx="30" ry="6"/></g>
      <g class="char-body">
        <g class="char-legs"><rect x="38" y="88" width="12" height="25" rx="6"/><rect x="70" y="88" width="12" height="25" rx="6"/></g>
        <g class="deer-antlers"><path d="M39 30 30 12m2 9-12-2m12 2-2-12M81 30l9-18m-2 9 12-2m-12 2 2-12" fill="none" stroke="#b88a70" stroke-width="5" stroke-linecap="round"/></g>
        <ellipse cx="60" cy="78" rx="29" ry="34" fill="#c98f70"/><ellipse cx="60" cy="83" rx="18" ry="21" fill="#f7e4d3"/>
        <g class="char-arms"><ellipse cx="30" cy="78" rx="8" ry="20" transform="rotate(22 30 78)"/><ellipse cx="90" cy="78" rx="8" ry="20" transform="rotate(-22 90 78)"/></g>
        <circle cx="60" cy="48" r="32" fill="#c98f70"/><ellipse cx="60" cy="63" rx="18" ry="14" fill="#f7e4d3"/>
        <ellipse cx="47" cy="45" rx="3.5" ry="5" class="char-eyes"/><ellipse cx="73" cy="45" rx="3.5" ry="5" class="char-eyes"/><ellipse cx="60" cy="59" rx="6" ry="5" fill="#d97986"/>
        <ellipse class="char-cheek" cx="34" cy="60" rx="7" ry="4"/><ellipse class="char-cheek" cx="86" cy="60" rx="7" ry="4"/>
        <path d="M34 78q26 12 52 0l-2 9q-24 10-48 0Z" fill="#a9cbbd"/><circle cx="60" cy="83" r="4" fill="#f4d58d"/>
      </g>` }
  ];

  characters.forEach((character, index) => {
    const wrapper = document.createElement('div');
    wrapper.className = `alive-character ${character.className}`;
    wrapper.dataset.character = character.id;
    wrapper.setAttribute('role', 'button');
    wrapper.setAttribute('tabindex', '0');
    wrapper.setAttribute('aria-label', `Jugar con ${character.name}`);
    Object.assign(wrapper.style, { left: character.left, bottom: character.bottom });
    if (character.right) { wrapper.style.left = 'auto'; wrapper.style.right = character.right; }
    wrapper.innerHTML = `<svg viewBox="0 0 120 124" aria-hidden="true" focusable="false"><g class="character-art">${character.svg}</g></svg><span class="character-name" aria-hidden="true">${character.name}</span><span class="character-speech" aria-hidden="true"></span>`;
    scene.appendChild(wrapper);
    wrapper.addEventListener('pointerenter', () => react(wrapper, 'curious'));
    wrapper.addEventListener('click', () => playWithMascot(wrapper, character.id));
    wrapper.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        playWithMascot(wrapper, character.id);
      }
    });
  });

  function react(element, mood = 'happy') {
    element.classList.remove('is-happy', 'is-curious');
    void element.offsetWidth;
    element.classList.add(mood === 'curious' ? 'is-curious' : 'is-happy');
    window.setTimeout(() => element.classList.remove('is-happy', 'is-curious'), 1150);
  }

  // Cada toque elige una reacción diferente y evita repetir la anterior.
  const touchReactions = {
    bear: ['hug', 'twirl', 'giggle', 'hop', 'shy', 'dance', 'stretch'],
    penguin: ['waddle', 'flap', 'slide', 'twirl', 'hop', 'dance', 'peek'],
    reindeer: ['prance', 'antler', 'twirl', 'hop', 'shy', 'dance', 'stretch']
  };
  const previousReaction = new Map();
  // Mini-juego de caricias: cinco toques rápidos desbloquean una animación secreta.
  const petStreaks = new Map();
  const secretKey = 'wonderland-pet-secrets-v1';
  let unlockedSecrets = {};
  try { unlockedSecrets = JSON.parse(localStorage.getItem(secretKey) || '{}') || {}; } catch (_) { unlockedSecrets = {}; }
  const secretPhrases = { bear: '¡Abrazo mágico desbloqueado! ♡', penguin: '¡Torbellino de copitos! ❄', reindeer: '¡Estrellitas mágicas! ✨' };
  const reactionLabels = {
    hug: '¡Un abrazo calentito! ♡', twirl: '¡Qué divertido!', giggle: '¡Ji, ji, ji!',
    hop: '¡Boing!', shy: '¡Qué cosquillitas!', dance: '¡Baile navideño!', stretch: '¡A estirarse!',
    waddle: '¡Pasito, pasito!', flap: '¡Mira mis alitas!', slide: '¡Deslizandooo!',
    peek: '¡Aquí estoy!', prance: '¡Trote, trote!', antler: '¡Brillan mis cuernitos! ✨'
  };
  function playWithMascot(element, id) {
    trackPetting(element, id);
    const options = touchReactions[id] || touchReactions.bear;
    const previous = previousReaction.get(id);
    const choices = options.filter(action => action !== previous);
    const action = choices[Math.floor(Math.random() * choices.length)];
    previousReaction.set(id, action);
    const classes = options.map(item => `touch-${item}`);
    element.classList.remove(...classes, 'is-happy', 'is-curious');
    void element.offsetWidth;
    element.classList.add(`touch-${action}`);
    speak(element, reactionLabels[action]);
    window.setTimeout(() => element.classList.remove(`touch-${action}`), 1450);
  }

  function trackPetting(element, id) {
    const now = Date.now();
    const previous = petStreaks.get(id) || { count: 0, last: 0 };
    const count = now - previous.last <= 2600 ? previous.count + 1 : 1;
    petStreaks.set(id, { count, last: now });
    if (count >= 5) {
      petStreaks.set(id, { count: 0, last: 0 });
      if (!unlockedSecrets[id]) {
        unlockedSecrets[id] = true;
        try { localStorage.setItem(secretKey, JSON.stringify(unlockedSecrets)); } catch (_) { /* almacenamiento opcional */ }
        element.classList.remove('secret-burst');
        void element.offsetWidth;
        element.classList.add('secret-burst');
        speak(element, secretPhrases[id]);
        window.setTimeout(() => element.classList.remove('secret-burst'), 2100);
      } else {
        element.classList.remove('secret-burst');
        void element.offsetWidth;
        element.classList.add('secret-burst');
        speak(element, '¡Otra ronda de mimos! ♡');
        window.setTimeout(() => element.classList.remove('secret-burst'), 2100);
      }
    } else if (count === 3) {
      speak(element, `${5 - count} toquecitos más... ♡`);
    }
  }

  // Pequeñas rutinas autónomas: saludos, paseos y saltitos.
  // Se ejecutan con pausas largas para que el escenario respire y no distraiga.
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const routines = [
    { id: 'bear', delay: 1800, action: 'wave', phrase: '¡Hola! ♡', duration: 1450, repeat: [15000, 22000] },
    { id: 'penguin', delay: 6200, action: 'stroll', phrase: '¡Qué nieve tan bonita!', duration: 2400, repeat: [17000, 25000] },
    { id: 'reindeer', delay: 9800, action: 'run', phrase: '¡Vamos a jugar!', duration: 1850, repeat: [19000, 28000] }
  ];

  function speak(element, phrase) {
    const bubble = element.querySelector('.character-speech');
    if (!bubble) return;
    bubble.textContent = phrase;
    bubble.classList.remove('is-visible');
    void bubble.offsetWidth;
    bubble.classList.add('is-visible');
    window.setTimeout(() => bubble.classList.remove('is-visible'), 2200);
  }

  function runRoutine(routine) {
    const mascot = scene.querySelector(`[data-character="${routine.id}"]`);
    if (!mascot || document.hidden || !sceneInView || scene.classList.contains('motion-reduced')) return;
    mascot.classList.remove('routine-wave', 'routine-stroll', 'routine-run');
    void mascot.offsetWidth;
    mascot.classList.add(`routine-${routine.action}`);
    speak(mascot, routine.phrase);
    window.setTimeout(() => mascot.classList.remove(`routine-${routine.action}`), routine.duration);
  }

  if (!reducedMotion) {
    routines.forEach(routine => {
      const schedule = () => {
        window.setTimeout(() => {
          if (!document.hidden) runRoutine(routine);
          const [min, max] = routine.repeat;
          routine.timer = window.setTimeout(schedule, min + Math.random() * (max - min));
        }, routine.delay);
      };
      schedule();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) scene.querySelectorAll('.routine-wave,.routine-stroll,.routine-run').forEach(el => el.classList.remove('routine-wave','routine-stroll','routine-run'));
    });
  }

  // Personalidad contextual: cada personaje reacciona a la hora del día.
  function updateDailyPersonality() {
    const ambience = document.querySelector('.wonderland')?.dataset.ambience || 'day';
    const bear = scene.querySelector('[data-character="bear"]');
    const penguin = scene.querySelector('[data-character="penguin"]');
    const deer = scene.querySelector('[data-character="reindeer"]');
    [bear, penguin, deer].forEach(el => el?.classList.remove('mood-night-sleep', 'mood-day-explore', 'mood-night-lights'));
    if (ambience === 'night') {
      bear?.classList.add('mood-night-sleep');
      deer?.classList.add('mood-night-lights');
      if (bear) speak(bear, 'Dulces sueños... zZ');
      if (deer) speak(deer, '¡Mira las lucecitas!');
    } else if (ambience === 'day' || ambience === 'dawn') {
      penguin?.classList.add('mood-day-explore');
      if (penguin) speak(penguin, ambience === 'dawn' ? '¡Buenos días!' : '¡A explorar!');
    } else if (ambience === 'sunset') {
      if (bear) speak(bear, '¡Qué bonito atardecer!');
    }
  }

  document.querySelector('.wonderland')?.addEventListener('wonderland:ambiencechange', updateDailyPersonality);
  // La primera aplicación puede ocurrir antes de que este archivo termine de iniciar.
  updateDailyPersonality();

  // Pequeños encuentros entre ellos: conversaciones breves y espaciadas.
  const conversations = [
    { a: 'bear', b: 'penguin', first: '¡Hola, Pipo!', second: '¡Hola, Miel! ♡' },
    { a: 'penguin', b: 'reindeer', first: '¿Vamos a pasear?', second: '¡Sí, vamos!' },
    { a: 'reindeer', b: 'bear', first: '¡Te guardé una estrella!', second: '¡Es preciosa!' }
  ];
  let conversationTimer = null;
  function scheduleConversation() {
    conversationTimer = window.setTimeout(() => {
      if (!document.hidden && sceneInView && !reducedMotion) {
        const pair = conversations[Math.floor(Math.random() * conversations.length)];
        const first = scene.querySelector(`[data-character="${pair.a}"]`);
        const second = scene.querySelector(`[data-character="${pair.b}"]`);
        if (first && second) {
          speak(first, pair.first);
          react(first, 'happy');
          window.setTimeout(() => {
            if (!document.hidden) {
              speak(second, pair.second);
              react(second, 'curious');
            }
          }, 1250);
        }
      }
      scheduleConversation();
    }, 28000 + Math.random() * 17000);
  }
  if (!reducedMotion) scheduleConversation();
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && conversationTimer !== null) {
      window.clearTimeout(conversationTimer);
      conversationTimer = null;
    } else if (!document.hidden && !reducedMotion && conversationTimer === null) {
      scheduleConversation();
    }
  });

  // Celebran cuando se interactúa con sobres, logros y recompensas.
  document.addEventListener('click', event => {
    const trigger = event.target.closest('.envelope:not(:disabled), .reward-claim:not(:disabled), .event-claim, .primary-button, #gift-done');
    if (!trigger) return;
    const selected = characters[Math.floor(Math.random() * characters.length)];
    const mascot = scene.querySelector(`[data-character="${selected.id}"]`);
    if (mascot) react(mascot, 'happy');
  });

  // El panel permite reducir efectos ambientales sin desactivar la animación de personajes.
  const controls = document.createElement('button');
  controls.type = 'button';
  controls.className = 'wonderland-effects-toggle';
  controls.setAttribute('aria-pressed', 'true');
  controls.textContent = 'Efectos: activos';
  controls.addEventListener('click', () => {
    const enabled = controls.getAttribute('aria-pressed') !== 'true';
    controls.setAttribute('aria-pressed', String(enabled));
    controls.textContent = enabled ? 'Efectos: activos' : 'Efectos: suaves';
    scene.classList.toggle('effects-soft', !enabled);
  });
  scene.appendChild(controls);

  if (reducedMotion) {
    scene.classList.add('motion-reduced');
  }
})();
