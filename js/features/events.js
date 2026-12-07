// ======================================
// FASE 5 · SECRETOS Y EVENTOS ESPECIALES
// Descubrimientos persistentes y eventos por fecha/progreso.
// ======================================
(() => {
    const TIME_ZONE = "America/Lima";
    const EVENTS = [
        {
            id: "secret-first-spark", icon: "🕯️", title: "La primera lucecita",
            description: "Una pequeña luz aparece cuando comienza tu aventura.", hint: "Pista: abre tu primer sobre.",
            reward: { icon: "🕯️", title: "Luz de bienvenida", description: "¡Tu primera lucecita ya forma parte de esta historia!" },
            test: state => state.openedDays.length >= 1
        },
        {
            id: "secret-curious-heart", icon: "💌", title: "Una carta curiosa",
            description: "Has explorado suficientes rincones para encontrar una nota escondida.", hint: "Pista: prueba tres tipos diferentes de minijuego.",
            reward: { icon: "💌", title: "Carta encontrada", description: "¡Tu curiosidad te llevó a descubrir una nota secreta!" },
            test: state => new Set(state.completedGames.map(game => game.type)).size >= 3
        },
        {
            id: "secret-collector-room", icon: "🧸", title: "La habitación de los tesoros",
            description: "Una pequeña sala se abre para quienes reúnen varios recuerdos.",
            hint: "Pista: consigue cinco objetos de la colección.",
            reward: { icon: "🧸", title: "Habitación de tesoros", description: "¡Has reunido suficientes recuerdos para encontrar este lugar secreto!" },
            test: state => (state.unlockedCollectibles || []).length >= 5
        },
        {
            id: "event-christmas-eve", icon: "🎄", title: "La magia de Nochebuena",
            description: "Un pequeño evento especial espera detrás de la puerta de Nochebuena.",
            hint: "Pista: vuelve el 24 de diciembre y abre el sobre 18.",
            reward: { icon: "🎄", title: "Estrella de Nochebuena", description: "¡Encontraste el detalle especial de esta noche mágica!" },
            test: state => isOnOrAfter(24) && state.openedDays.includes(18)
        },
        {
            id: "event-new-year", icon: "🎆", title: "El último destello del año",
            description: "El calendario guarda una última sorpresa para cerrar la aventura.",
            hint: "Pista: el 31 de diciembre, abre el sobre 25.",
            reward: { icon: "🎆", title: "Destello de Año Nuevo", description: "¡Has llegado al último día y descubierto el cierre secreto de la aventura!" },
            test: state => isOnOrAfter(31) && state.openedDays.includes(25)
        }
    ];

    function limaDay() {
        const parts = new Intl.DateTimeFormat("en-US", { timeZone: TIME_ZONE, day: "2-digit", month: "2-digit", year: "numeric" }).formatToParts(new Date());
        const part = type => Number(parts.find(item => item.type === type).value);
        return { year: part("year"), month: part("month"), day: part("day") };
    }
    function isOnOrAfter(day) {
        const date = limaDay();
        return date.year > 2026 || (date.year === 2026 && (date.month > 12 || (date.month === 12 && date.day >= day)));
    }
    function evaluate() {
        const state = window.AdventProgress.getState();
        EVENTS.forEach(event => {
            if (event.test(state) && !window.AdventProgress.hasDiscoveredEvent(event.id)) {
                window.AdventProgress.discoverEvent(event.id);
            }
        });
    }
    function render() {
        const gallery = document.getElementById("event-gallery");
        if (!gallery) return;
        const state = window.AdventProgress.getState();
        const found = new Set(state.discoveredEvents || []);
        const count = document.getElementById("event-count");
        if (count) count.textContent = `${found.size} de ${EVENTS.length} descubrimientos`;
        gallery.innerHTML = EVENTS.map(event => {
            const discovered = found.has(event.id);
            const claimed = window.AdventProgress.hasEventReward(event.id);
            return `<article class="event-card ${discovered ? "is-discovered" : "is-hidden"}">
                <span class="event-art" aria-hidden="true">${discovered ? event.icon : "🔒"}</span>
                <div class="event-copy"><strong>${discovered ? event.title : "Un secreto por descubrir"}</strong>
                <p>${discovered ? event.description : event.hint}</p>
                <small>${discovered ? "¡Descubrimiento desbloqueado!" : "Sigue explorando para revelar este misterio."}</small>
                ${discovered ? (claimed ? `<span class="event-claimed">Detalle recibido ✓</span>` : `<button class="event-claim" type="button" data-event="${event.id}">Ver mi sorpresa</button>`) : ""}</div>
            </article>`;
        }).join("");
        gallery.querySelectorAll(".event-claim").forEach(button => button.addEventListener("click", () => claim(button.dataset.event)));
    }
    function claim(id) {
        const event = EVENTS.find(item => item.id === id);
        if (!event || !window.AdventProgress.hasDiscoveredEvent(id)) return;
        if (!window.AdventProgress.claimEventReward(id)) return;
        render();
        if (window.AdventRewards && typeof window.AdventRewards.showGift === "function") window.AdventRewards.showGift(event.reward);
    }
    function refresh() { evaluate(); render(); }
    window.AdventEventsFeature = { events: EVENTS, evaluate, render, refresh };
    document.addEventListener("DOMContentLoaded", refresh);
    window.addEventListener("advent:progress-changed", refresh);
    evaluate();
})();
