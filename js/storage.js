
const STORAGE_KEY = "adventLove2026_content";
const MIGRATION_KEY = "adventLove2026_games_migration_v1";

// ======================================
// JUEGOS PERMITIDOS
// ======================================

const AVAILABLE_GAMES = [
    "quiz",
    "heart",
    "memory",
    "word",
    "emoji",
    "sequence",
    "stars",
    "puzzle",
    "none"
];

// ======================================
// DISTRIBUCIÓN DE LOS 25 MINIJUEGOS
// ======================================

const GAME_DISTRIBUTION = [
    "quiz", "heart", "memory", "word", "emoji",
    "sequence", "stars", "puzzle", "quiz", "heart",
    "memory", "word", "emoji", "sequence", "stars",
    "puzzle", "quiz", "heart", "memory", "word",
    "emoji", "sequence", "stars", "puzzle", "quiz"
];

// ======================================
// CONTENIDO ORIGINAL
// ======================================

function getOriginalContent() {
    return surprises.map((item, index) => ({
        ...item,
        game: GAME_DISTRIBUTION[index]
    }));
}

// ======================================
// VALIDAR CALENDARIO
// ======================================

function isValidCalendar(content) {
    return (
        Array.isArray(content) &&
        content.length === 25 &&
        content.every(item =>
            item &&
            typeof item.title === "string" &&
            typeof item.icon === "string" &&
            typeof item.text === "string" &&
            typeof item.game === "string"
        )
    );
}

// ======================================
// VALIDAR MINIJUEGOS
// ======================================

function hasValidGames(content) {
    return content.every(item =>
        item.game === "" ||
        AVAILABLE_GAMES.includes(item.game)
    );
}

// ======================================
// MIGRACIÓN
// ======================================

function migrateGameAssignments(content) {
    if (localStorage.getItem(MIGRATION_KEY) === "true") {
        return content;
    }

    const migrated = content.map((day, index) => ({
        ...day,
        game: GAME_DISTRIBUTION[index]
    }));

    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(migrated)
        );

        localStorage.setItem(MIGRATION_KEY, "true");

        console.info("Minijuegos actualizados correctamente.");
    } catch (error) {
        console.error("Error durante la migración:", error);
    }

    return migrated;
}

// ======================================
// CARGAR CALENDARIO
// ======================================

function loadCalendarContent() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (saved) {
            const parsed = JSON.parse(saved);

            if (isValidCalendar(parsed)) {
                return migrateGameAssignments(parsed);
            }
        }
    } catch (error) {
        console.error("Error recuperando el calendario:", error);
    }

    return getOriginalContent();
}

// ======================================
// CONTENIDO ACTIVO
// ======================================

let calendarContent = loadCalendarContent();

// ======================================
// GUARDAR CALENDARIO
// ======================================

function saveCalendarContent(content) {
    try {
        if (!isValidCalendar(content)) {
            throw new Error(
                "El calendario debe tener 25 días válidos."
            );
        }

        if (!hasValidGames(content)) {
            throw new Error(
                "Se encontró un minijuego no válido."
            );
        }

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(content)
        );

        localStorage.setItem(MIGRATION_KEY, "true");

        calendarContent = content.map(item => ({
            ...item
        }));

        return true;

    } catch (error) {
        console.error("No se pudo guardar:", error);
        return false;
    }
}

// ======================================
// RESTABLECER CALENDARIO
// ======================================

function resetCalendarContent() {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(MIGRATION_KEY);

    calendarContent = getOriginalContent();

    return calendarContent;
}

// ======================================
// EXPORTAR CALENDARIO
// ======================================

function exportCalendarContent() {
    const blob = new Blob(
        [JSON.stringify(calendarContent, null, 2)],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "advent-love-2026-backup.json";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
}

// ======================================
// IMPORTAR CALENDARIO
// ======================================

function importCalendarContent(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => {
            try {
                const imported = JSON.parse(reader.result);

                if (!isValidCalendar(imported)) {
                    throw new Error(
                        "El archivo no contiene un calendario válido de 25 días."
                    );
                }

                if (!hasValidGames(imported)) {
                    throw new Error(
                        "El archivo contiene un minijuego desconocido."
                    );
                }

                resolve(imported);

            } catch (error) {
                reject(error);
            }
        };

        reader.onerror = () => {
            reject(new Error("No se pudo leer el archivo."));
        };

        reader.readAsText(file);
    });
}
