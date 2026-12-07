// ======================================
// STATE MANAGER - ESTADO LOCAL Y VERSIONADO
// ======================================
(() => {
    const STORAGE_KEY = "adventLove2026_progress_v6";
    const LEGACY_KEYS = ["adventLove2026_progress_v5", "adventLove2026_progress_v4", "adventLove2026_progress_v3", "adventLove2026_progress_v2", "adventLove2026_progress_v1"];
    const SCHEMA_VERSION = 6;

    const EMPTY_STATE = {
        schemaVersion: SCHEMA_VERSION,
        openedDays: [],
        completedGames: [],
        stars: 0,
        claimedRewards: [],
        completedMissions: [],
        claimedMissionRewards: [],
        gameStats: {},
        unlockedCollectibles: [],
        selectedTheme: "kawaii",
        discoveredEvents: [],
        claimedEventRewards: [],
        updatedAt: null
    };

    function clone(value) {
        return JSON.parse(JSON.stringify(value));
    }

    function uniqueNumbers(values, min, max) {
        if (!Array.isArray(values)) return [];
        return [...new Set(values.filter(value =>
            Number.isInteger(value) && value >= min && value <= max
        ))].sort((a, b) => a - b);
    }

    function normalizeState(input) {
        const source = input && typeof input === "object" ? input : {};
        const completedGames = [];
        const seenGames = new Set();

        if (Array.isArray(source.completedGames)) {
            source.completedGames.forEach(game => {
                if (
                    !game ||
                    !Number.isInteger(game.day) || game.day < 1 || game.day > 25 ||
                    typeof game.type !== "string" || !game.type.trim()
                ) return;

                const type = game.type.trim().slice(0, 40);
                const uniqueKey = `${game.day}:${type}`;
                if (seenGames.has(uniqueKey)) return;
                seenGames.add(uniqueKey);

                const stars = Number.isFinite(game.stars)
                    ? Math.max(1, Math.min(3, Math.floor(game.stars)))
                    : 1;

                completedGames.push({
                    day: game.day,
                    type,
                    completedAt: typeof game.completedAt === "string"
                        ? game.completedAt
                        : null,
                    stars
                });
            });
        }

        const claimedRewards = Array.isArray(source.claimedRewards)
            ? [...new Set(source.claimedRewards.filter(value =>
                typeof value === "string" && value.trim()
            ).map(value => value.trim().slice(0, 100)))]
            : [];

        const completedMissions = Array.isArray(source.completedMissions)
            ? [...new Set(source.completedMissions.filter(value =>
                typeof value === "string" && value.trim()
            ).map(value => value.trim().slice(0, 120)))]
            : [];

        const claimedMissionRewards = Array.isArray(source.claimedMissionRewards)
            ? [...new Set(source.claimedMissionRewards.filter(value =>
                typeof value === "string" && value.trim()
            ).map(value => value.trim().slice(0, 120)))]
            : [];

        const rawGameStats = source.gameStats && typeof source.gameStats === "object" ? source.gameStats : {};
        const gameStats = {};
        ["quiz", "heart", "memory", "word", "emoji", "sequence", "stars", "puzzle"].forEach(type => {
            const item = rawGameStats[type];
            if (!item || typeof item !== "object") return;
            gameStats[type] = {
                plays: Number.isFinite(item.plays) ? Math.max(0, Math.floor(item.plays)) : 0,
                wins: Number.isFinite(item.wins) ? Math.max(0, Math.floor(item.wins)) : 0,
                bestScore: Number.isFinite(item.bestScore) ? Math.max(0, Math.floor(item.bestScore)) : 0,
                bestStars: Number.isFinite(item.bestStars) ? Math.max(0, Math.min(3, Math.floor(item.bestStars))) : 0,
                lastPlayedAt: typeof item.lastPlayedAt === "string" ? item.lastPlayedAt : null
            };
        });

        const unlockedCollectibles = Array.isArray(source.unlockedCollectibles)
            ? [...new Set(source.unlockedCollectibles.filter(value =>
                typeof value === "string" && value.trim()
            ).map(value => value.trim().slice(0, 100)))]
            : [];
        const discoveredEvents = Array.isArray(source.discoveredEvents)
            ? [...new Set(source.discoveredEvents.filter(value => typeof value === "string" && value.trim()).map(value => value.trim().slice(0, 100)))]
            : [];
        const claimedEventRewards = Array.isArray(source.claimedEventRewards)
            ? [...new Set(source.claimedEventRewards.filter(value => typeof value === "string" && value.trim()).map(value => value.trim().slice(0, 100)))]
            : [];
        const allowedThemes = new Set(["kawaii", "winter", "starlight", "celebration"]);
        const selectedTheme = allowedThemes.has(source.selectedTheme) ? source.selectedTheme : "kawaii";

        const calculatedStars = completedGames.reduce((total, game) => total + game.stars, 0);
        const suppliedStars = Number.isFinite(source.stars)
            ? Math.max(0, Math.floor(source.stars))
            : calculatedStars;

        return {
            schemaVersion: SCHEMA_VERSION,
            openedDays: uniqueNumbers(source.openedDays, 1, 25),
            completedGames,
            // Conserva el total histórico si ya existía; evita perder progreso v1.
            stars: Math.max(suppliedStars, calculatedStars),
            claimedRewards,
            completedMissions,
            claimedMissionRewards,
            gameStats,
            unlockedCollectibles,
            selectedTheme,
            discoveredEvents,
            claimedEventRewards,
            updatedAt: typeof source.updatedAt === "string" ? source.updatedAt : null
        };
    }

    function readStorage(key) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : null;
        } catch (error) {
            console.warn(`No se pudieron leer los datos (${key}):`, error);
            return null;
        }
    }

    function writeStorage(value) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error("No se pudo guardar el progreso local:", error);
            return false;
        }
    }

    function loadInitialState() {
        const current = readStorage(STORAGE_KEY);
        if (current && typeof current === "object") {
            return normalizeState(current);
        }

        // Migración transparente desde cualquiera de las dos versiones anteriores.
        for (const legacyKey of LEGACY_KEYS) {
            const legacy = readStorage(legacyKey);
            if (legacy && typeof legacy === "object") {
                const migrated = normalizeState(legacy);
                writeStorage(migrated);
                return migrated;
            }
        }

        return clone(EMPTY_STATE);
    }

    let state = loadInitialState();

    function getState() {
        return clone(state);
    }

    // Consulta puntual sin clonar todo el progreso solo para comprobar un día.
    function hasOpenedDay(day) {
        return Number.isInteger(day) && state.openedDays.includes(day);
    }

    function update(mutator, reason = "state-updated") {
        if (typeof mutator !== "function") return false;

        const candidate = getState();
        try {
            mutator(candidate);
        } catch (error) {
            console.error("No se pudo actualizar el estado:", error);
            return false;
        }

        candidate.updatedAt = new Date().toISOString();
        const normalized = normalizeState(candidate);
        if (!writeStorage(normalized)) return false;

        state = normalized;
        if (window.AdventEvents) {
            window.AdventEvents.emit("state:changed", {
                reason,
                state: getState()
            });
        }
        return true;
    }

    function replace(input, reason = "state-restored") {
        if (!input || typeof input !== "object" || Array.isArray(input)) return false;
        const candidate = normalizeState(input);
        candidate.updatedAt = new Date().toISOString();
        if (!writeStorage(candidate)) return false;
        state = candidate;
        if (window.AdventEvents) {
            window.AdventEvents.emit("state:changed", {
                reason,
                state: getState()
            });
        }
        return true;
    }

    function reset() {
        return replace(EMPTY_STATE, "state-reset");
    }

    window.AdventState = {
        schemaVersion: SCHEMA_VERSION,
        getState,
        hasOpenedDay,
        update,
        replace,
        reset
    };
})();
