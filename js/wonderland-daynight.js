/* Wonderland Alive · ciclo de luz ambiental con modo automático y selector manual */
(() => {
  'use strict';
  const wonderland = document.querySelector('.wonderland');
  if (!wonderland || wonderland.dataset.daynightReady === 'true') return;
  wonderland.dataset.daynightReady = 'true';

  const modes = ['auto', 'dawn', 'day', 'sunset', 'night'];
  const labels = {
    auto: 'Ambiente: automático', dawn: 'Ambiente: amanecer',
    day: 'Ambiente: día', sunset: 'Ambiente: atardecer', night: 'Ambiente: noche'
  };
  let mode = 'auto';
  let timer = null;

  const control = document.createElement('button');
  control.type = 'button';
  control.className = 'wonderland-daynight-toggle';
  control.setAttribute('aria-label', 'Cambiar ambiente de la aldea');
  control.title = 'Cambiar entre ambiente automático y momentos del día';
  wonderland.appendChild(control);

  function automaticMode(hour) {
    if (hour >= 5 && hour < 8) return 'dawn';
    if (hour >= 8 && hour < 17) return 'day';
    if (hour >= 17 && hour < 20) return 'sunset';
    return 'night';
  }

  function applyMode() {
    const active = mode === 'auto' ? automaticMode(new Date().getHours()) : mode;
    const previous = wonderland.dataset.ambience;
    wonderland.dataset.ambience = active;
    if (previous !== active) wonderland.dispatchEvent(new CustomEvent('wonderland:ambiencechange', { detail: { ambience: active } }));
    control.textContent = labels[mode];
    control.setAttribute('aria-pressed', String(mode !== 'auto'));
    control.setAttribute('aria-label', `${labels[mode]}. Pulsa para cambiar el ambiente`);
  }

  control.addEventListener('click', () => {
    mode = modes[(modes.indexOf(mode) + 1) % modes.length];
    applyMode();
  });

  applyMode();
  timer = window.setInterval(() => {
    if (!document.hidden && mode === 'auto') applyMode();
  }, 60000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && mode === 'auto') applyMode();
  });
  window.addEventListener('pagehide', () => {
    if (timer !== null) window.clearInterval(timer);
  }, { once: true });
})();
