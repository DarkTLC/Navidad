/* Wonderland Pet Room · casita, cuidados y álbum local */
(() => {
  'use strict';
  const scene = document.querySelector('.village-scene');
  if (!scene || document.querySelector('.pet-room-toggle')) return;
  const STORE = 'wonderland-pet-room-v1';
  const pets = {
    bear: { name: 'Miel', emoji: '🧸', bed: 'Camita de nube', toy: 'Corazón de peluche', lines: ['¡Qué cómodo está mi rinconcito!', 'Un abrazo para ti. ♡', '¡Gracias por jugar conmigo!'] },
    penguin: { name: 'Pipo', emoji: '🐧', bed: 'Iglú calentito', toy: 'Pelota de nieve', lines: ['¡Pip pip! ¡Hora de jugar!', 'Encontré una bolita de nieve.', '¡Este lugar es genial!'] },
    reindeer: { name: 'Canela', emoji: '🦌', bed: 'Nido de estrellas', toy: 'Campanita brillante', lines: ['¡Tin tin! ¿Escuchaste eso?', 'Me encanta compartir contigo.', '¡Una estrellita para nuestra casita!'] }
  };
  let state = { visits: 0, cared: {}, memories: [] };
  try { state = { ...state, ...JSON.parse(localStorage.getItem(STORE) || '{}') }; } catch (_) {}
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (_) {} };
  const toggle = document.createElement('button');
  toggle.type = 'button'; toggle.className = 'pet-room-toggle'; toggle.textContent = '♡ Casita de mascotas';
  toggle.setAttribute('aria-haspopup', 'dialog');
  scene.appendChild(toggle);

  const overlay = document.createElement('div');
  overlay.className = 'pet-room-overlay';
  overlay.hidden = true;
  overlay.innerHTML = `<section class="pet-room" role="dialog" aria-modal="true" aria-labelledby="pet-room-title"><button class="pet-room-close" type="button" aria-label="Cerrar casita">×</button><div class="pet-room-heading"><span>✦ UN RINCONCITO ESPECIAL ✦</span><h2 id="pet-room-title">La casita de las mascotas</h2><p>Ven a descansar, jugar y guardar pequeños recuerdos.</p></div><div class="pet-room-pets">${Object.entries(pets).map(([id,p]) => `<article class="pet-room-card" data-pet-card="${id}"><div class="pet-room-bed"><span class="pet-room-pet">${p.emoji}</span><span class="pet-room-stars">✦ · ✧</span></div><h3>${p.name}</h3><p class="pet-room-status">Esperando un poquito de cariño</p><div class="pet-room-actions"><button type="button" data-care="${id}">♡ Dar cariño</button><button type="button" data-play="${id}">✧ Jugar</button><button type="button" data-rest="${id}">☾ Descansar</button></div></article>`).join('')}</div><div class="pet-room-bottom"><div class="pet-room-memory"><h3>📖 Álbum de recuerdos</h3><p class="pet-room-memory-count"></p><ul class="pet-room-memory-list"></ul></div><p class="pet-room-note">Los cuidados y recuerdos se guardan en este navegador.</p></div></section>`;
  document.body.appendChild(overlay);
  const memoryNames = { care: 'Un momento de cariño', play: 'Una tarde de juegos', rest: 'Una siestita tranquila' };
  function addMemory(id, type) {
    const name = pets[id].name;
    const key = `${id}-${type}`;
    if (!state.memories.includes(key)) state.memories.push(key);
    state.cared[id] = (state.cared[id] || 0) + 1;
    save();
    const list = overlay.querySelector('.pet-room-memory-list');
    list.innerHTML = state.memories.map(item => { const [pet, action] = item.split('-'); return `<li>✦ ${pets[pet].name}: ${memoryNames[action]}</li>`; }).join('');
    overlay.querySelector('.pet-room-memory-count').textContent = `${state.memories.length} recuerdos guardados`;
    const card = overlay.querySelector(`[data-pet-card="${id}"]`);
    const status = card.querySelector('.pet-room-status');
    const phrases = pets[id].lines;
    status.textContent = phrases[Math.floor(Math.random() * phrases.length)];
    const mascot = scene.querySelector(`[data-character="${id}"]`);
    if (mascot) {
      const classes = ['touch-hug','touch-hop','touch-dance','touch-shy','secret-burst'];
      mascot.classList.remove(...classes); void mascot.offsetWidth;
      mascot.classList.add(type === 'rest' ? 'mood-night-sleep' : type === 'play' ? 'touch-dance' : 'touch-hug');
      if (type !== 'rest') window.setTimeout(() => mascot.classList.remove('touch-dance','touch-hug'), 1300);
    }
  }
  function open() {
    state.visits += 1; save(); overlay.hidden = false;
    overlay.querySelector('.pet-room-memory-count').textContent = `${state.memories.length} recuerdos guardados`;
    overlay.querySelector('.pet-room-memory-list').innerHTML = state.memories.map(item => { const [pet, action] = item.split('-'); return `<li>✦ ${pets[pet].name}: ${memoryNames[action]}</li>`; }).join('');
    overlay.querySelector('.pet-room-close').focus();
  }
  function close() { overlay.hidden = true; toggle.focus(); }
  toggle.addEventListener('click', open);
  overlay.querySelector('.pet-room-close').addEventListener('click', close);
  overlay.addEventListener('click', event => {
    if (event.target === overlay) { close(); return; }
    const care = event.target.closest('[data-care]');
    const play = event.target.closest('[data-play]');
    const rest = event.target.closest('[data-rest]');
    if (care) addMemory(care.dataset.care, 'care');
    if (play) addMemory(play.dataset.play, 'play');
    if (rest) addMemory(rest.dataset.rest, 'rest');
  });
  document.addEventListener('keydown', event => { if (!overlay.hidden && event.key === 'Escape') close(); });
})();
