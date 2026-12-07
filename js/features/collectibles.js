// ======================================
// FASE 4 · COLECCIONABLES Y TEMAS
// ======================================
(() => {
    const ITEMS = [
        { id: "tiny-heart", icon: "💗", name: "Corazón pequeñito", rarity: "Común", hint: "Abre tu primer sobre.", test: s => s.openedDays.length >= 1 },
        { id: "snowflake", icon: "❄️", name: "Copito de nieve", rarity: "Común", hint: "Abre cinco sobres diferentes.", test: s => s.openedDays.length >= 5 },
        { id: "plush-bear", icon: "🧸", name: "Osito guardián", rarity: "Especial", hint: "Completa tu primer minijuego.", test: s => s.completedGames.length >= 1 },
        { id: "star-jar", icon: "🌟", name: "Frasquito de estrellas", rarity: "Especial", hint: "Consigue diez estrellas.", test: s => s.stars >= 10 },
        { id: "pink-bow", icon: "🎀", name: "Lazo encantado", rarity: "Especial", hint: "Completa tres tipos distintos de minijuego.", test: s => new Set(s.completedGames.map(g => g.type)).size >= 3 },
        { id: "christmas-bell", icon: "🔔", name: "Campanita navideña", rarity: "Raro", hint: "Abre el sobre del 24 de diciembre.", test: s => s.openedDays.includes(18) },
        { id: "magic-key", icon: "🗝️", name: "Llave misteriosa", rarity: "Raro", hint: "Completa cinco minijuegos.", test: s => s.completedGames.length >= 5 },
        { id: "moon-lamp", icon: "🏮", name: "Farol de medianoche", rarity: "Raro", hint: "Abre quince sobres.", test: s => s.openedDays.length >= 15 },
        { id: "golden-crown", icon: "👑", name: "Corona dorada", rarity: "Épico", hint: "Consigue veinticinco estrellas.", test: s => s.stars >= 25 },
        { id: "new-year-firework", icon: "🎆", name: "Fuegos de Año Nuevo", rarity: "Legendario", hint: "Abre los veinticinco sobres.", test: s => s.openedDays.length >= 25 }
    ];

    const THEMES = [
        { id: "kawaii", name: "Rosa kawaii", icon: "💗", description: "El estilo original del calendario.", test: () => true },
        { id: "winter", name: "Invierno dulce", icon: "❄️", description: "Desbloquea al abrir cinco sobres.", test: s => s.openedDays.length >= 5 },
        { id: "starlight", name: "Noche estrellada", icon: "🌙", description: "Desbloquea al conseguir diez estrellas.", test: s => s.stars >= 10 },
        { id: "celebration", name: "Gran celebración", icon: "🎆", description: "Desbloquea al abrir los veinticinco sobres.", test: s => s.openedDays.length >= 25 }
    ];

    function state() { return window.AdventState.getState(); }
    function getUnlockedThemes(current = state()) { return THEMES.filter(theme => theme.test(current)); }
    function evaluate() {
        const current = state();
        const earned = ITEMS.filter(item => item.test(current)).map(item => item.id);
        const newlyEarned = earned.filter(id => !current.unlockedCollectibles.includes(id));
        if (newlyEarned.length) {
            window.AdventState.update(s => {
                s.unlockedCollectibles = [...new Set([...(s.unlockedCollectibles || []), ...newlyEarned])];
            }, "collectibles-unlocked");
        }
    }
    function setTheme(id) {
        const current = state();
        if (!getUnlockedThemes(current).some(theme => theme.id === id)) return false;
        if (current.selectedTheme === id) return true;
        return window.AdventState.update(s => { s.selectedTheme = id; }, "theme-selected");
    }
    function render() {
        const current = state();
        const container = document.getElementById("collectible-gallery");
        const unlocked = new Set(current.unlockedCollectibles || []);
        if (container) {
            container.innerHTML = ITEMS.map(item => {
                const earned = unlocked.has(item.id);
                return `<article class="collectible-card ${earned ? "is-unlocked" : "is-locked"}" aria-label="${earned ? item.name : 'Coleccionable bloqueado'}">
                    <span class="collectible-art" aria-hidden="true">${earned ? item.icon : "❔"}</span>
                    <strong>${earned ? item.name : "???"}</strong>
                    <span class="collectible-rarity">${earned ? item.rarity : "Por descubrir"}</span>
                    <p>${earned ? "¡Ya forma parte de tu colección!" : item.hint}</p>
                </article>`;
            }).join("");
        }
        const count = document.getElementById("collectible-count");
        if (count) count.textContent = `${unlocked.size} de ${ITEMS.length} objetos`;

        const themeContainer = document.getElementById("theme-options");
        const available = getUnlockedThemes(current);
        if (themeContainer) {
            themeContainer.innerHTML = THEMES.map(theme => {
                const isUnlocked = available.some(item => item.id === theme.id);
                const selected = current.selectedTheme === theme.id;
                return `<button type="button" class="theme-option ${selected ? "is-selected" : ""}" data-theme="${theme.id}" ${!isUnlocked ? "disabled" : ""} aria-pressed="${selected}">
                    <span aria-hidden="true">${isUnlocked ? theme.icon : "🔒"}</span><strong>${theme.name}</strong><small>${isUnlocked ? (selected ? "En uso" : "Disponible") : theme.description}</small>
                </button>`;
            }).join("");
            themeContainer.querySelectorAll(".theme-option:not(:disabled)").forEach(button => {
                button.addEventListener("click", () => setTheme(button.dataset.theme));
            });
        }
        document.documentElement.dataset.adventTheme = current.selectedTheme || "kawaii";
    }

    window.AdventCollectibles = { items: ITEMS, themes: THEMES, evaluate, render, setTheme, getUnlockedThemes };
    document.addEventListener("DOMContentLoaded", () => { evaluate(); render(); });
    window.addEventListener("advent:progress-changed", () => { evaluate(); render(); });
    evaluate();
})();
