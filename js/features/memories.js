// ======================================
// ÁLBUM DE RECUERDOS
// ======================================
(() => {
    function render() {
        const container = document.getElementById("memory-album");
        if (!container) return;
        const opened = window.AdventProgress.getState().openedDays;
        const content = typeof calendarContent !== "undefined" ? calendarContent : surprises;

        if (!opened.length) {
            container.innerHTML = `<div class="album-empty"><span>📖</span><p>Tu álbum está esperando su primer recuerdo. Abre un sobre para comenzar.</p></div>`;
            return;
        }

        container.innerHTML = opened.map(dayNumber => {
            const item = content[dayNumber - 1];
            if (!item) return "";
            return `<article class="memory-entry">
                <div class="memory-entry-icon">${escapeHTML(item.icon)}</div>
                <div class="memory-entry-copy">
                    <span>DÍA ${String(dayNumber).padStart(2, "0")} · ${dayNumber + 6} DE DICIEMBRE</span>
                    <h3>${escapeHTML(item.title)}</h3>
                    <p>${escapeHTML(item.text)}</p>
                </div>
            </article>`;
        }).join("");
    }

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, char => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
        })[char]);
    }

    window.AdventMemories = { render };
    document.addEventListener("DOMContentLoaded", render);
    window.addEventListener("advent:progress-changed", render);
})();
