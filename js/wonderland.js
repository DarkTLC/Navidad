/* Christmas Wonderland · detalles interactivos decorativos.
 * No escribe en el progreso ni altera el editor o las sorpresas.
 */
(() => {
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.matchMedia?.('(max-width: 650px)').matches;
  const scene = document.querySelector('.wonderland');
  if (!scene || reduced) return;

  // En móviles las partículas se ocultan por CSS; no crearlas evita trabajo
  // innecesario cada vez que se abre un sobre o se pulsa un control.
  if (isMobile) return;

  // Un pequeño estallido de brillo en la zona pulsada, sin bloquear el control.
  const symbols = ['✦', '✧', '❀', '♡', '✧', '·'];
  document.addEventListener('click', event => {
    const target = event.target.closest('.envelope, .primary-button, .reward-claim, .theme-option');
    if (!target) return;
    const rect = target.getBoundingClientRect();
    for (let i = 0; i < 5; i += 1) {
      const particle = document.createElement('span');
      particle.className = 'wonder-click-spark';
      particle.setAttribute('aria-hidden', 'true');
      particle.textContent = symbols[(Math.random() * symbols.length) | 0];
      particle.style.left = `${rect.left + rect.width / 2 + (Math.random() * 46 - 23)}px`;
      particle.style.top = `${rect.top + rect.height / 2 + (Math.random() * 30 - 15)}px`;
      particle.style.setProperty('--spark-x', `${Math.random() * 70 - 35}px`);
      particle.style.setProperty('--spark-y', `${-24 - Math.random() * 46}px`);
      document.body.appendChild(particle);
      particle.addEventListener('animationend', () => particle.remove(), { once: true });
    }
  });

  // La mascota reacciona al tocarla, pero no es un botón ni intercepta eventos.
  const bear = document.querySelector('.village-bear');
  if (bear) {
    bear.title = '¡Hola!';
    bear.addEventListener('click', () => {
      bear.classList.remove('bear-happy');
      void bear.offsetWidth;
      bear.classList.add('bear-happy');
      window.setTimeout(() => bear.classList.remove('bear-happy'), 900);
    });
  }
})();
