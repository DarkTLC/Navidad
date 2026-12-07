// ======================================
// MISIONES Y DESAFIOS
// Depende de AdventProgress y AdventState
// ======================================
(() => {
    const TIME_ZONE = "America/Lima";
    let evaluating = false;

    const SPECIAL_MISSIONS = [
        {
            id: "special-five-doors",
            icon: "🚪",
            title: "Pequeños pasos",
            description: "Abre cinco sobres diferentes del calendario.",
            requirement: "Abre 5 sobres.",
            reward: { icon: "🎀", title: "Lazo de exploradora", description: "¡Has descubierto cinco pequeños momentos! Tu aventura ya está tomando forma." },
            test: state => state.openedDays.length >= 5
        },
        {
            id: "special-three-games",
            icon: "🎮",
            title: "A jugar se ha dicho",
            description: "Completa tres minijuegos diferentes o de distintos días.",
            requirement: "Completa 3 minijuegos.",
            reward: { icon: "🧸", title: "Osito gamer", description: "¡Tres desafíos superados! Este osito celebra tu curiosidad y tus ganas de jugar." },
            test: state => state.completedGames.length >= 3
        },
        {
            id: "special-ten-stars",
            icon: "⭐",
            title: "Un cielo brillante",
            description: "Reúne diez estrellas jugando y superando retos.",
            requirement: "Consigue 10 estrellas.",
            reward: { icon: "🌟", title: "Estrellita brillante", description: "¡Has reunido diez estrellas! Tu aventura ilumina todo diciembre." },
            test: state => state.stars >= 10
        }
    ];

    const SECRET_MISSIONS = [
        {
            id: "secret-game-collector",
            icon: "🪄",
            title: "Coleccionista misteriosa",
            description: "Descubre tres tipos distintos de minijuegos.",
            requirement: "Pista: prueba actividades diferentes.",
            reward: { icon: "🪄", title: "Varita de la curiosidad", description: "¡Has explorado distintos juegos y descubierto un secreto!" },
            test: state => new Set(state.completedGames.map(game => game.type)).size >= 3
        },
        {
            id: "secret-christmas-eve",
            icon: "🎄",
            title: "El secreto de Nochebuena",
            description: "Has encontrado el secreto que esperaba en una fecha muy especial.",
            requirement: "Pista: hay una puerta especial el 24 de diciembre.",
            reward: { icon: "🎄", title: "Magia de Nochebuena", description: "¡Descubriste el secreto navideño! Que esta noche esté llena de magia y alegría." },
            test: state => state.openedDays.includes(18)
        },
        {
            id: "secret-grand-finale",
            icon: "🎆",
            title: "Hasta el último destello",
            description: "Completa la aventura abriendo todos los sobres.",
            requirement: "Pista: ningún sobre debe quedarse sin descubrir.",
            reward: { icon: "🎆", title: "Estrella del nuevo año", description: "¡Llegaste al final de los 25 días! Gracias por completar esta aventura." },
            test: state => state.openedDays.length === 25
        }
    ];

    function getLimaDate() {
        const parts = new Intl.DateTimeFormat("en-CA", {
            timeZone: TIME_ZONE,
            year: "numeric", month: "2-digit", day: "2-digit"
        }).formatToParts(new Date());
        const value = type => Number(parts.find(part => part.type === type).value);
        return { year: value("year"), month: value("month"), day: value("day") };
    }

    function getAdventDay() {
        const date = getLimaDate();
        if (date.year < 2026 || (date.year === 2026 && date.month < 12)) return 1;
        if (date.year > 2026 || date.month > 12) return 25;
        return Math.max(1, Math.min(25, date.day - 6));
    }

    function createDailyMission(day) {
        const dateNumber = day + 6;
        return {
            id: `daily-open-day-${day}`,
            icon: "💌",
            title: `La sorpresa del ${dateNumber} de diciembre`,
            description: `Abre el sobre número ${day} para descubrir la sorpresa de ese día.`,
            requirement: `Abre el sobre ${day}.`,
            reward: { icon: "💗", title: `Detalle del día ${day}`, description: `¡Misión del día ${dateNumber} completada! Cada pequeño momento hace más especial esta aventura.` },
            test: state => state.openedDays.includes(day),
            day
        };
    }

    function getDailyMission() {
        return createDailyMission(getAdventDay());
    }

    function getAllMissions() {
        const dailyMissions = Array.from({ length: 25 }, (_, index) => createDailyMission(index + 1));
        return [...dailyMissions, ...SPECIAL_MISSIONS, ...SECRET_MISSIONS];
    }

    function evaluateMissions() {
        if (evaluating) return;
        evaluating = true;
        try {
            const state = window.AdventProgress.getState();
            getAllMissions().forEach(mission => {
                if (mission.test(state) && !window.AdventProgress.hasCompletedMission(mission.id)) {
                    window.AdventProgress.markMissionCompleted(mission.id);
                }
            });
        } finally {
            evaluating = false;
        }
    }

    function missionCard(mission, state, secret = false) {
        const completed = window.AdventProgress.hasCompletedMission(mission.id);
        const claimed = window.AdventProgress.hasMissionReward(mission.id);
        const locked = secret && !completed;
        const title = locked ? "??? Misión misteriosa" : mission.title;
        const description = locked ? mission.requirement : mission.description;
        const icon = locked ? "🔒" : mission.icon;
        const action = completed
            ? (claimed ? `<span class="mission-claimed">Recompensa recibida ✓</span>` : `<button class="mission-claim" type="button" data-mission="${mission.id}">Reclamar recompensa</button>`)
            : `<span class="mission-status">${secret ? "Secreto" : "Pendiente"}</span>`;

        return `<article class="mission-card ${completed ? "is-complete" : "is-pending"} ${locked ? "is-secret" : ""}">
            <span class="mission-icon" aria-hidden="true">${icon}</span>
            <div class="mission-copy">
                <div class="mission-title-row"><strong>${title}</strong>${completed ? `<span class="mission-check" aria-label="Completada">✓</span>` : ""}</div>
                <p>${description}</p>
                <small>${completed ? "¡Lo conseguiste!" : (locked ? "Completa la condición para revelar esta misión." : mission.requirement)}</small>
                <div class="mission-action">${action}</div>
            </div>
        </article>`;
    }

    function render() {
        const dailyContainer = document.getElementById("daily-missions");
        const specialContainer = document.getElementById("special-missions");
        const secretContainer = document.getElementById("secret-missions");
        if (!dailyContainer || !specialContainer || !secretContainer) return;

        evaluateMissions();
        const state = window.AdventProgress.getState();
        const missions = getAllMissions();
        const completed = missions.filter(mission => window.AdventProgress.hasCompletedMission(mission.id)).length;
        const label = document.getElementById("mission-progress-label");
        const hint = document.getElementById("mission-progress-hint");
        const count = document.getElementById("mission-progress-count");
        if (label) label.textContent = `${completed} de ${missions.length} misiones completadas`;
        if (hint) hint.textContent = completed === missions.length ? "¡Has completado todas las misiones disponibles! ✨" : "Completa retos y reclama tus pequeñas recompensas.";
        if (count) count.textContent = `${completed}/${missions.length}`;

        const currentDaily = getDailyMission();
        const visibleDailyMissions = getAllMissions().filter(mission => {
            if (!mission.id.startsWith("daily-")) return false;
            const completedDaily = window.AdventProgress.hasCompletedMission(mission.id);
            const claimedDaily = window.AdventProgress.hasMissionReward(mission.id);
            return mission.day === currentDaily.day || (completedDaily && !claimedDaily);
        });
        dailyContainer.innerHTML = visibleDailyMissions
            .map(mission => missionCard(mission, state)).join("");
        specialContainer.innerHTML = SPECIAL_MISSIONS.map(mission => missionCard(mission, state)).join("");
        secretContainer.innerHTML = SECRET_MISSIONS.map(mission => missionCard(mission, state, true)).join("");

        document.querySelectorAll(".mission-claim").forEach(button => {
            button.addEventListener("click", () => claimMission(button.dataset.mission));
        });
    }

    function claimMission(id) {
        const mission = getAllMissions().find(item => item.id === id);
        if (!mission || !window.AdventProgress.hasCompletedMission(id)) return;
        if (!window.AdventProgress.claimMissionReward(id)) return;
        render();
        if (window.AdventRewards && typeof window.AdventRewards.showGift === "function") {
            window.AdventRewards.showGift(mission.reward);
        }
    }

    function refresh() {
        evaluateMissions();
        render();
    }

    window.AdventChallenges = {
        render,
        refresh,
        getMissions: getAllMissions
    };

    document.addEventListener("DOMContentLoaded", refresh);
    window.addEventListener("advent:progress-changed", refresh);
})();
