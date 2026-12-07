/* Christmas Wonderland Deluxe · ilustraciones vectoriales y efectos ambientales */
(() => {
  "use strict";
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const palette = { pink:"#e99cbd", rose:"#d77fa6", lilac:"#ad9bd4", mint:"#83bda8", gold:"#edc978", cream:"#fff8ec", ink:"#806b82", blue:"#9bbbdc" };
  const drawings = {
    bow: `<path d="M40 37C13 7 5 23 19 43c8 11 17 5 21-6 4 11 13 17 21 6C75 23 67 7 40 37Z" fill="${palette.pink}" stroke="${palette.rose}" stroke-width="3"/><circle cx="40" cy="40" r="7" fill="${palette.gold}"/><path d="M36 46 27 68l13-8 13 8-9-22" fill="${palette.rose}"/>`,
    letter: `<rect x="13" y="20" width="54" height="42" rx="8" fill="${palette.cream}" stroke="${palette.rose}" stroke-width="3"/><path d="m15 25 25 20 25-20" fill="none" stroke="${palette.pink}" stroke-width="4" stroke-linecap="round"/><path d="m15 59 19-17m32 17L47 42" stroke="${palette.rose}" stroke-width="3"/><path d="M40 7c-7 8-9 13 0 17 9-4 7-9 0-17Z" fill="${palette.pink}"/>`,
    compass: `<circle cx="40" cy="40" r="29" fill="${palette.cream}" stroke="${palette.lilac}" stroke-width="4"/><path d="m48 20-7 22-19 18 8-23Z" fill="${palette.pink}" stroke="${palette.rose}" stroke-width="2"/><circle cx="40" cy="40" r="4" fill="${palette.gold}"/>`,
    sun: `<circle cx="40" cy="40" r="17" fill="${palette.gold}"/><g stroke="${palette.gold}" stroke-width="5" stroke-linecap="round"><path d="M40 8v9M40 63v9M8 40h9M63 40h9M17 17l7 7m32 32 7 7M63 17l-7 7M24 56l-7 7"/></g>`,
    star: `<path d="m40 7 9 22 24 2-18 15 6 24-21-13-21 13 6-24L7 31l24-2Z" fill="${palette.gold}" stroke="#dfb75f" stroke-width="3" stroke-linejoin="round"/>`,
    crystal: `<path d="m40 7 25 18-7 35-18 13-18-13-7-35Z" fill="#d9c8f0" stroke="${palette.lilac}" stroke-width="3"/><path d="m40 7 0 66M15 25l50 0M15 25l25 48 25-48" fill="none" stroke="#fff" stroke-width="2"/>`,
    flower: `<g fill="${palette.pink}" stroke="${palette.rose}" stroke-width="2"><ellipse cx="40" cy="22" rx="10" ry="17"/><ellipse cx="40" cy="58" rx="10" ry="17"/><ellipse cx="22" cy="40" rx="17" ry="10"/><ellipse cx="58" cy="40" rx="17" ry="10"/></g><circle cx="40" cy="40" r="10" fill="${palette.gold}"/>`,
    cloud: `<path d="M18 57a14 14 0 0 1 0-28 21 21 0 0 1 40-2 15 15 0 0 1 4 30Z" fill="#fff" stroke="${palette.blue}" stroke-width="3"/><path d="m30 62-4 8m22-8-4 8" stroke="${palette.blue}" stroke-width="3" stroke-linecap="round"/>`,
    bear: `<circle cx="23" cy="24" r="12" fill="${palette.cream}" stroke="#dfc7b4" stroke-width="3"/><circle cx="57" cy="24" r="12" fill="${palette.cream}" stroke="#dfc7b4" stroke-width="3"/><ellipse cx="40" cy="44" rx="27" ry="26" fill="${palette.cream}" stroke="#dfc7b4" stroke-width="3"/><circle cx="31" cy="40" r="3" fill="${palette.ink}"/><circle cx="49" cy="40" r="3" fill="${palette.ink}"/><ellipse cx="40" cy="49" rx="7" ry="5" fill="#d58e9d"/><path d="M30 59q10 8 20 0" fill="none" stroke="${palette.ink}" stroke-width="2.5" stroke-linecap="round"/>`,
    music: `<path d="M49 13v39a12 12 0 1 1-7-11V23l25-6v29a12 12 0 1 1-7-11V10Z" fill="${palette.lilac}" stroke="#9883c2" stroke-width="2"/>`,
    photo: `<rect x="12" y="19" width="56" height="43" rx="6" fill="${palette.cream}" stroke="${palette.lilac}" stroke-width="4"/><circle cx="51" cy="31" r="6" fill="${palette.gold}"/><path d="m17 55 16-17 10 10 8-8 14 15" fill="none" stroke="${palette.mint}" stroke-width="5" stroke-linejoin="round"/>`,
    gift: `<rect x="12" y="31" width="56" height="38" rx="5" fill="${palette.pink}" stroke="${palette.rose}" stroke-width="3"/><path d="M40 31v38M10 27h60v11H10Z" fill="${palette.lilac}" stroke="#9d8ac8" stroke-width="3"/><path d="M40 27C9 25 18 4 32 14c5 4 7 10 8 13 1-3 3-9 8-13 14-10 23 11-8 13Z" fill="${palette.gold}" stroke="#d9b65e" stroke-width="2"/>`,
    moon: `<path d="M57 12a29 29 0 1 0 11 47A30 30 0 0 1 57 12Z" fill="${palette.gold}" stroke="#dfba6d" stroke-width="3"/><path d="m20 16 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" fill="${palette.lilac}"/>`,
    tree: `<path d="m40 8 18 22H48l18 20H50l16 17H14l16-17H14l18-20H22Z" fill="${palette.mint}" stroke="#6ca58f" stroke-width="3" stroke-linejoin="round"/><rect x="35" y="65" width="10" height="10" rx="2" fill="#b98f9c"/><circle cx="40" cy="25" r="5" fill="${palette.gold}"/>`,
    key: `<circle cx="27" cy="34" r="16" fill="none" stroke="${palette.gold}" stroke-width="8"/><path d="m40 45 25 25m-9-9 8-8m-16 0 8-8" stroke="${palette.gold}" stroke-width="7" stroke-linecap="round"/>`,
    lamp: `<path d="M25 16h30l-5 12H30Z" fill="${palette.lilac}" stroke="#9d8ac8" stroke-width="3"/><path d="M30 28h20v29H30Z" fill="#ffe8a6" stroke="${palette.rose}" stroke-width="3"/><path d="M40 34c-10 10 2 15 0 19 12-7 7-14 0-19Z" fill="#f4b66e"/><path d="M40 57v15" stroke="${palette.ink}" stroke-width="5"/>`,
    crown: `<path d="m10 27 17 14 13-26 13 26 17-14-7 39H17Z" fill="${palette.gold}" stroke="#d2a94f" stroke-width="3" stroke-linejoin="round"/><circle cx="40" cy="47" r="5" fill="${palette.pink}"/>`,
    fireworks: `<path d="M40 40 40 8m0 64V40M8 40h32m32 0H40M17 17l23 23m23 23L40 40m23-23L40 40M17 63l23-23" stroke="${palette.pink}" stroke-width="4" stroke-linecap="round"/><circle cx="40" cy="40" r="8" fill="${palette.gold}"/>`,
    bell: `<path d="M18 55h44l-6-8V34a16 16 0 0 0-32 0v13Z" fill="${palette.gold}" stroke="#d4ad60" stroke-width="3"/><path d="M33 62q7 12 14 0" fill="none" stroke="${palette.rose}" stroke-width="4" stroke-linecap="round"/><circle cx="40" cy="20" r="4" fill="${palette.rose}"/>`,
    snow: `<path d="M40 8v64M12 24l56 32M68 24 12 56M40 8l-7 8m7-8 7 8M40 72l-7-8m7 8 7-8M12 24l11 1m-11-1 4 10M68 24l-11 1m11-1-4 10M12 56l11-1m-11 1 4-10M68 56l-11-1m11 1-4-10" stroke="${palette.blue}" stroke-width="4" stroke-linecap="round"/>`,
    heart: `<path d="M40 68 13 42C-2 24 21 6 40 25 59 6 82 24 67 42Z" fill="${palette.pink}" stroke="${palette.rose}" stroke-width="3"/>`,
    game: `<rect x="10" y="25" width="60" height="34" rx="14" fill="${palette.lilac}" stroke="#9581bf" stroke-width="3"/><path d="M25 42h14m-7-7v14" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="53" cy="38" r="3" fill="${palette.gold}"/><circle cx="60" cy="47" r="3" fill="${palette.gold}"/>`,
    door: `<rect x="19" y="10" width="42" height="62" rx="5" fill="${palette.pink}" stroke="${palette.rose}" stroke-width="3"/><path d="M28 18h24v54H28Z" fill="#f9d9e5"/><circle cx="46" cy="46" r="3" fill="${palette.gold}"/>`,
    wand: `<path d="m20 63 37-42" stroke="${palette.lilac}" stroke-width="8" stroke-linecap="round"/><path d="m58 7 4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" fill="${palette.gold}"/>`,
    lock: `<rect x="17" y="35" width="46" height="35" rx="7" fill="#c9c0d5" stroke="#9c90ad" stroke-width="3"/><path d="M27 35V25a13 13 0 0 1 26 0v10" fill="none" stroke="#9c90ad" stroke-width="6"/><circle cx="40" cy="51" r="4" fill="#fff"/>`,
    question: `<circle cx="40" cy="40" r="30" fill="#eee8f5" stroke="${palette.lilac}" stroke-width="3"/><path d="M29 30q2-13 14-10 15 4 3 18-7 6-6 13" fill="none" stroke="${palette.rose}" stroke-width="6" stroke-linecap="round"/><circle cx="40" cy="60" r="3" fill="${palette.rose}"/>`
  };
  const emojiMap = new Map([
    ["🎀","bow"],["💌","letter"],["🧭","compass"],["☀️","sun"],["🌟","star"],["⭐","star"],["✨","star"],["🔮","crystal"],["🌷","flower"],["🌸","flower"],["🌼","flower"],["☁️","cloud"],["🧸","bear"],["🐻‍❄️","bear"],["🎵","music"],["📸","photo"],["🖼️","photo"],["🎁","gift"],["🌙","moon"],["🎄","tree"],["🗝️","key"],["🏮","lamp"],["👑","crown"],["🎆","fireworks"],["🔔","bell"],["❄️","snow"],["💗","heart"],["♥","heart"],["🚪","door"],["🎮","game"],["🕹️","game"],["🪄","wand"],["🔒","lock"],["❔","question"],["🔐","lock"],["🍓","flower"],["🤝","heart"],["🍰","gift"],["🗺️","compass"],["✉️","letter"],["🏆","crown"],["💖","heart"],["💝","heart"],["🎨","flower"],["📖","photo"]
  ]);
  const iconSvg = name => `<svg viewBox="0 0 80 80" role="presentation" focusable="false"><ellipse cx="40" cy="72" rx="25" ry="4" fill="#9b7c9b" opacity=".13"/><circle cx="40" cy="40" r="36" fill="#fff" opacity=".58"/><g>${drawings[name] || drawings.star}</g></svg>`;
  function renderIcon(el, name) { if (!el || !name) return; el.innerHTML = iconSvg(name); el.dataset.vectorArt = name; }
  function convertKnownIcons() {
    document.querySelectorAll("[data-art]").forEach(el => renderIcon(el, el.dataset.art));
    const selectors = ".symbol,.mission-icon,.collectible-art,.event-art,.badge-icon,.reward-icon,.memory-entry-icon,#gift-icon,#letter-decoration,.countdown-icon,.mission-summary-icon,.theme-option span";
    document.querySelectorAll(selectors).forEach(el => {
      if (el.dataset.vectorArt) return;
      const key = emojiMap.get(el.textContent.trim());
      if (key) renderIcon(el, key);
    });
  }
  // El contenido de estas galerías se genera dinámicamente; observa solo sus nodos.
  convertKnownIcons();
  const dynamicRoots = ["calendar-grid","daily-missions","special-missions","secret-missions","collectible-gallery","theme-options","event-gallery","badge-collection","surprise-rewards","memory-album"]
    .map(id => document.getElementById(id)).filter(Boolean);
  const observer = new MutationObserver(() => convertKnownIcons());
  dynamicRoots.forEach(node => observer.observe(node,{childList:true,subtree:true}));
  ["gift-icon","letter-decoration"].forEach(id => { const el=document.getElementById(id); if(el) new MutationObserver(convertKnownIcons).observe(el,{childList:true,characterData:true,subtree:true}); });

  if (reduce) return;
  // Capa de nieve ligera: 34 copos reutilizables, solo CSS transform/opacity.
  const scene = document.querySelector(".wonderland");
  if (scene) {
    const flakes = document.createElement("div"); flakes.className="deluxe-flurry"; flakes.setAttribute("aria-hidden","true");
    for(let i=0;i<34;i++){const f=document.createElement("i");f.style.left=`${Math.random()*100}%`;f.style.animationDuration=`${7+Math.random()*10}s`;f.style.animationDelay=`${-Math.random()*16}s`;f.style.setProperty("--drift",`${Math.round(Math.random()*90-45)}px`);f.style.opacity=String(.35+Math.random()*.6);f.style.width=f.style.height=`${2+Math.random()*4}px`;flakes.appendChild(f)}
    scene.appendChild(flakes);
  }
  // Confeti geométrico discreto al abrir una carta o recibir un regalo.
  let lastBurst=0;
  function burst(x,y,celebrate=false){const now=Date.now();if(now-lastBurst<650)return;lastBurst=now;
    const tones=["#f1a9c6","#c9b9e9","#a9d8c7","#f4d58d","#fff"];
    const amount=celebrate?34:13;
    for(let i=0;i<amount;i++){const el=document.createElement("i");el.className=celebrate?"deluxe-confetti":"deluxe-particle";el.setAttribute("aria-hidden","true");el.style.setProperty("--x",`${x}px`);el.style.setProperty("--y",`${y}px`);el.style.setProperty("--tone",tones[i%tones.length]);el.style.setProperty("--size",`${3+Math.random()*5}px`);el.style.setProperty("--dx",`${Math.round(Math.random()*190-95)}px`);el.style.setProperty("--dy",`${Math.round(Math.random()*-170-20)}px`);el.style.setProperty("--rot",`${Math.round(Math.random()*720-360)}deg`);document.body.appendChild(el);el.addEventListener("animationend",()=>el.remove(),{once:true});}
  }
  document.addEventListener("click",event=>{
    const target=event.target.closest(".envelope:not(:disabled),.reward-claim:not(:disabled),.event-claim,.primary-button,#gift-done");if(!target)return;
    const r=target.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,target.matches(".reward-claim,.event-claim,#gift-done"));
  });
  // Reacción de mascota, nieve y celebración de logros sin afectar el estado.
  const bear=document.querySelector(".village-bear");if(bear){bear.setAttribute("role","img");bear.setAttribute("aria-label","Osito de la aldea navideña");}
})();
