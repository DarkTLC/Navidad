// ======================================
// INSIGNIAS Y LOGROS
// ======================================
(() => {
    const BADGES = [
        { id: "first-door", icon: "🚪", title: "Primera aventura", description: "Abre tu primer sobre.", test: s => s.opened >= 1 },
        { id: "first-game", icon: "🎮", title: "A jugar", description: "Completa tu primer minijuego.", test: s => s.games >= 1 },
        { id: "game-lover", icon: "🕹️", title: "Coleccionista de juegos", description: "Completa cinco minijuegos.", test: s => s.games >= 5 },
        { id: "five-doors", icon: "🎀", title: "Pequeños momentos", description: "Abre cinco sobres diferentes.", test: s => s.opened >= 5 },
        { id: "star-hunter", icon: "⭐", title: "Cazador de estrellas", description: "Consigue diez estrellas.", test: s => s.stars >= 10 },
        { id: "calendar-finish", icon: "🏆", title: "Aventura completa", description: "Abre los 25 sobres.", test: s => s.opened >= 25 }
    ];

    function getUnlocked() {
        const summary = window.AdventProgress.getSummary();
        return BADGES.filter(badge => badge.test(summary));
    }

    function render() {
        const container = document.getElementById("badge-collection");
        if (!container) return;
        const unlocked = getUnlocked();
        container.innerHTML = BADGES.map(badge => {
            const earned = unlocked.some(item => item.id === badge.id);
            return `<article class="badge-card ${earned ? "is-earned" : "is-locked"}">
                <span class="badge-icon">${earned ? badge.icon : "🔒"}</span>
                <div><strong>${badge.title}</strong><p>${earned ? badge.description : "Sigue explorando para desbloquear esta insignia."}</p></div>
                <span class="badge-status">${earned ? "Desbloqueada" : "Bloqueada"}</span>
            </article>`;
        }).join("");
        const count = document.getElementById("badge-count");
        if (count) count.textContent = `${unlocked.length} de ${BADGES.length} insignias`;
    }

    window.AdventAchievements = { render, getUnlocked };
    document.addEventListener("DOMContentLoaded", render);
    window.addEventListener("advent:progress-changed", render);
})();
