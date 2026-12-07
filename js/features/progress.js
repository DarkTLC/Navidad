// ======================================
// PROGRESO LOCAL DEL CALENDARIO
// API COMPATIBLE CON LOS MODULOS EXISTENTES
// ======================================
(() => {
    const VALID_GAME_TYPES = new Set([
        "quiz", "heart", "memory", "word", "emoji", "sequence", "stars", "puzzle"
    ]);

    function getState() {
        return window.AdventState.getState();
    }

    function getSummary() {
        const state = getState();
        return {
            opened: state.openedDays.length,
            games: state.completedGames.length,
            stars: state.stars,
            totalDays: 25,
            totalGames: 25,
            completionPercent: Math.round(state.openedDays.length / 25 * 100),
            completedMissions: state.completedMissions.length,
            claimedMissionRewards: state.claimedMissionRewards.length,
            collectibles: (state.unlockedCollectibles || []).length,
            discoveredEvents: (state.discoveredEvents || []).length,
            lastActivityAt: state.updatedAt
        };
    }

    function notifyProgress(reason) {
        const detail = { ...getSummary(), reason };
        // Evento nuevo para módulos desacoplados.
        if (window.AdventEvents) {
            window.AdventEvents.emit("progress:changed", detail);
        }
        // Se conserva por compatibilidad con las funciones ya existentes.
        window.dispatchEvent(new CustomEvent("advent:progress-changed", { detail }));
    }

    function markOpened(day) {
        if (!Number.isInteger(day) || day < 1 || day > 25) return false;
        if (window.AdventState.hasOpenedDay(day)) return false;

        const saved = window.AdventState.update(state => {
            state.openedDays.push(day);
        }, "day-opened");

        return saved;
    }

    function markGameCompleted(day, type, stars = 1, score = null) {
        if (
            !Number.isInteger(day) || day < 1 || day > 25 ||
            typeof type !== "string" || !VALID_GAME_TYPES.has(type)
        ) return false;

        const awardedStars = Number.isFinite(stars)
            ? Math.max(1, Math.min(3, Math.floor(stars)))
            : 1;
        const awardedScore = Number.isFinite(score)
            ? Math.max(0, Math.floor(score))
            : awardedStars * 100;
        const current = getState();
        const alreadyCompleted = current.completedGames.some(game => game.day === day && game.type === type);

        return window.AdventState.update(state => {
            if (!alreadyCompleted) {
                state.completedGames.push({
                    day,
                    type,
                    completedAt: new Date().toISOString(),
                    stars: awardedStars,
                    score: awardedScore
                });
                state.stars += awardedStars;
            }
            const previous = state.gameStats[type] || { plays: 0, wins: 0, bestScore: 0, bestStars: 0, lastPlayedAt: null };
            state.gameStats[type] = {
                plays: previous.plays + 1,
                wins: previous.wins + 1,
                bestScore: Math.max(previous.bestScore, awardedScore),
                bestStars: Math.max(previous.bestStars, awardedStars),
                lastPlayedAt: new Date().toISOString()
            };
        }, alreadyCompleted ? "game-record-updated" : "game-completed");
    }

    function getGameStats(type) {
        const state = getState();
        if (type) return state.gameStats[type] || { plays: 0, wins: 0, bestScore: 0, bestStars: 0, lastPlayedAt: null };
        return state.gameStats;
    }

    function hasOpened(day) {
        return getState().openedDays.includes(day);
    }

    function hasCompletedGame(day, type) {
        return getState().completedGames.some(game => game.day === day && game.type === type);
    }

    function hasReward(id) {
        return getState().claimedRewards.includes(id);
    }

    function claimReward(id) {
        if (typeof id !== "string" || !id.trim() || hasReward(id)) return false;
        const saved = window.AdventState.update(state => {
            state.claimedRewards.push(id.trim());
        }, "reward-claimed");
        return saved;
    }

    function hasCompletedMission(id) {
        return typeof id === "string" && getState().completedMissions.includes(id);
    }

    function markMissionCompleted(id) {
        if (typeof id !== "string" || !id.trim() || hasCompletedMission(id)) return false;
        return window.AdventState.update(state => {
            state.completedMissions.push(id.trim().slice(0, 120));
        }, "mission-completed");
    }

    function hasMissionReward(id) {
        return typeof id === "string" && getState().claimedMissionRewards.includes(id);
    }

    function claimMissionReward(id) {
        if (typeof id !== "string" || !id.trim() || hasMissionReward(id)) return false;
        return window.AdventState.update(state => {
            state.claimedMissionRewards.push(id.trim().slice(0, 120));
        }, "mission-reward-claimed");
    }

    function hasDiscoveredEvent(id) {
        return typeof id === "string" && getState().discoveredEvents.includes(id);
    }

    function discoverEvent(id) {
        if (typeof id !== "string" || !id.trim() || hasDiscoveredEvent(id)) return false;
        return window.AdventState.update(state => { state.discoveredEvents.push(id.trim().slice(0, 100)); }, "event-discovered");
    }

    function hasEventReward(id) {
        return typeof id === "string" && getState().claimedEventRewards.includes(id);
    }

    function claimEventReward(id) {
        if (typeof id !== "string" || !id.trim() || hasEventReward(id)) return false;
        return window.AdventState.update(state => { state.claimedEventRewards.push(id.trim().slice(0, 100)); }, "event-reward-claimed");
    }

    function reset() {
        const saved = window.AdventState.reset();
        return saved;
    }

    function exportData() {
        return {
            format: "advent-love-progress",
            schemaVersion: window.AdventState.schemaVersion,
            exportedAt: new Date().toISOString(),
            progress: getState()
        };
    }

    function importData(data) {
        if (
            !data || typeof data !== "object" ||
            data.format !== "advent-love-progress" ||
            !data.progress || typeof data.progress !== "object" ||
            Array.isArray(data.progress)
        ) return false;

        const saved = window.AdventState.replace(data.progress, "progress-imported");
        return saved;
    }

    // La carga inicial y cualquier actualización del estado refrescan la interfaz.
    window.AdventProgress = {
        getState,
        getSummary,
        markOpened,
        markGameCompleted,
        getGameStats,
        hasOpened,
        hasCompletedGame,
        hasReward,
        claimReward,
        hasCompletedMission,
        markMissionCompleted,
        hasMissionReward,
        claimMissionReward,
        hasDiscoveredEvent, discoverEvent, hasEventReward, claimEventReward,
        reset,
        exportData,
        importData
    };

    if (window.AdventEvents) {
        window.AdventEvents.on("state:changed", event => {
            notifyProgress(event.reason || "state-changed");
        });
    }
})();
