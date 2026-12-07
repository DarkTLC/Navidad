
// ======================================
// ADVENT LOVE 2026 - EDITOR
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // ELEMENTOS HTML
    // ======================================

    const accessButton = document.getElementById("editorAccess");
    const overlay = document.getElementById("editorOverlay");
    const closeButton = document.getElementById("closeEditor");

    const loginSection = document.getElementById("editorLogin");
    const workspace = document.getElementById("editorWorkspace");

    const passwordInput = document.getElementById("editorPassword");
    const loginButton = document.getElementById("loginEditor");
    const loginError = document.getElementById("loginError");

    const daySelector = document.getElementById("daySelector");
    const titleInput = document.getElementById("dayTitle");
    const messageInput = document.getElementById("dayMessage");
    const emojiInput = document.getElementById("dayEmoji");
    const gameInput = document.getElementById("dayGame");

    const saveButton = document.getElementById("saveDay");
    const previewButton = document.getElementById("previewDay");

    const exportButton = document.getElementById("exportContent");
    const importInput = document.getElementById("importContent");
    const resetButton = document.getElementById("resetContent");

    // ======================================
    // VARIABLES
    // ======================================

    let selectedDay = 0;
    let editorUnlocked = false;

    // ======================================
    // COMPROBAR ELEMENTOS
    // ======================================

    const requiredElements = {
        accessButton,
        overlay,
        closeButton,
        loginSection,
        workspace,
        passwordInput,
        loginButton,
        loginError,
        daySelector,
        titleInput,
        messageInput,
        emojiInput,
        gameInput,
        saveButton,
        previewButton,
        exportButton,
        importInput,
        resetButton
    };

    for (const [name, element] of Object.entries(requiredElements)) {
        if (!element) {
            console.error(`Editor: no se encontró el elemento HTML "${name}".`);
            return;
        }
    }

    // ======================================
    // CREAR SELECTOR DE DÍAS
    // ======================================

    function populateDaySelector() {

        daySelector.innerHTML = "";

        calendarContent.forEach((day, index) => {

            const option = document.createElement("option");

            option.value = index;
            option.textContent =
                `Día ${index + 1} - ${day.title}`;

            daySelector.appendChild(option);

        });

    }

    // ======================================
    // CARGAR DÍA
    // ======================================

    function loadDay(index) {

        const day = calendarContent[index];

        if (!day) return;

        selectedDay = index;

        titleInput.value = day.title || "";
        messageInput.value = day.text || "";
        emojiInput.value = day.icon || "";
        gameInput.value = day.game || "none";

        daySelector.value = index;

    }

    // ======================================
    // GUARDAR DÍA
    // ======================================

    function saveCurrentDay() {

        const title = titleInput.value.trim();
        const message = messageInput.value.trim();
        const emoji = emojiInput.value.trim();

        if (!title || !message || !emoji) {

            alert("Completa el título, mensaje y decoración.");

            return;
        }

        const updatedDay = {

            ...calendarContent[selectedDay],

            title: title,
            text: message,
            icon: emoji,

            game: gameInput.value === "none"
                ? ""
                : gameInput.value

        };

        calendarContent[selectedDay] = updatedDay;

        const success = saveCalendarContent(calendarContent);

        if (!success) {

            alert("No se pudieron guardar los cambios.");

            return;
        }

        populateDaySelector();

        daySelector.value = selectedDay;

        // Actualiza el calendario principal.
        if (typeof window.refreshCalendar === "function") {
            window.refreshCalendar();
        }

        if (window.AdventMemories) {
            window.AdventMemories.render();
        }

        alert(
            `¡Día ${selectedDay + 1} guardado correctamente! 💗`
        );

    }

    // ======================================
    // ABRIR VISTA PREVIA
    // ======================================

    function previewCurrentDay() {

        const dayNumber = selectedDay + 1;

        if (typeof window.previewSurprise !== "function") {

            alert("La vista previa todavía no está disponible.");

            return;
        }

        window.previewSurprise(dayNumber);

    }

    // ======================================
    // ABRIR EDITOR
    // ======================================

    function openEditor() {

        overlay.classList.remove("hidden");

        overlay.setAttribute("aria-hidden", "false");

        if (editorUnlocked) {

            loginSection.classList.add("hidden");
            workspace.classList.remove("hidden");

            loadDay(selectedDay);

        } else {

            loginSection.classList.remove("hidden");
            workspace.classList.add("hidden");

            passwordInput.value = "";
            loginError.textContent = "";

        }

    }

    // ======================================
    // CERRAR EDITOR
    // ======================================

    function closeEditor() {

        overlay.classList.add("hidden");

        overlay.setAttribute("aria-hidden", "true");

    }

    // ======================================
    // AUTENTICACIÓN
    // ======================================

    loginButton.addEventListener("click", () => {

        const password = passwordInput.value;

        if (validateEditorPassword(password)) {

            editorUnlocked = true;

            loginSection.classList.add("hidden");
            workspace.classList.remove("hidden");

            populateDaySelector();

            loadDay(selectedDay);

        } else {

            loginError.textContent =
                "Contraseña incorrecta. Inténtalo nuevamente.";

            passwordInput.value = "";
            passwordInput.focus();

        }

    });

    passwordInput.addEventListener("keydown", event => {

        if (event.key === "Enter") {
            loginButton.click();
        }

    });

    // ======================================
    // EVENTOS DEL EDITOR
    // ======================================

    accessButton.addEventListener("click", openEditor);

    closeButton.addEventListener("click", closeEditor);

    overlay.addEventListener("click", event => {

        if (event.target === overlay) {
            closeEditor();
        }

    });

    daySelector.addEventListener("change", () => {

        loadDay(Number(daySelector.value));

    });

    saveButton.addEventListener("click", saveCurrentDay);

    previewButton.addEventListener("click", previewCurrentDay);

    // ======================================
    // EXPORTAR CONTENIDO
    // ======================================

    exportButton.addEventListener("click", () => {

        exportCalendarContent();

    });

    // ======================================
    // IMPORTAR CONTENIDO
    // ======================================

    importInput.addEventListener("change", async () => {

        const file = importInput.files[0];

        if (!file) return;

        try {

            const imported = await importCalendarContent(file);

            const confirmed = confirm(
                "¿Quieres reemplazar el contenido actual por el archivo importado?"
            );

            if (!confirmed) return;

            if (!saveCalendarContent(imported)) {

                throw new Error(
                    "No se pudo guardar el calendario importado."
                );

            }

            populateDaySelector();

            loadDay(selectedDay);

            if (typeof window.refreshCalendar === "function") {
                window.refreshCalendar();
            }
            if (window.AdventMemories) window.AdventMemories.render();

            alert("¡Calendario importado correctamente! 💗");

        } catch (error) {

            alert(error.message);

        } finally {

            importInput.value = "";

        }

    });

    // ======================================
    // RESTAURAR CONTENIDO ORIGINAL
    // ======================================

    resetButton.addEventListener("click", () => {

        const confirmed = confirm(
            "¿Estás seguro? Se perderán las modificaciones guardadas."
        );

        if (!confirmed) return;

        resetCalendarContent();

        populateDaySelector();

        loadDay(selectedDay);

        if (typeof window.refreshCalendar === "function") {
            window.refreshCalendar();
        }
        if (window.AdventMemories) window.AdventMemories.render();

        alert("Se restauró el contenido original. 💗");

    });

    // ======================================
    // INICIALIZACIÓN
    // ======================================

    populateDaySelector();

    loadDay(0);

});
