// ======================================
// REGALOS SORPRESA
// ======================================
(() => {
    const REWARDS = [
        { id: "little-gift", icon: "🎁", title: "Un detalle escondido", description: "Has abierto tres sobres. ¡Aquí tienes una pequeña dosis extra de ternura!", requirement: "Abre 3 sobres diferentes.", test: s => s.opened >= 3 },
        { id: "game-gift", icon: "🧸", title: "Osito de celebración", description: "Has completado tres minijuegos. ¡Tu osito te manda un abrazo de felicitación!", requirement: "Completa 3 minijuegos.", test: s => s.games >= 3 },
        { id: "star-gift", icon: "🌟", title: "Bolsa de estrellitas", description: "Has reunido diez estrellas. ¡Tu colección brilla muchísimo!", requirement: "Consigue 10 estrellas.", test: s => s.stars >= 10 },
        { id: "grand-gift", icon: "🎆", title: "Gran regalo final", description: "Has completado los 25 días de esta aventura. ¡Que el nuevo año esté lleno de cosas bonitas!", requirement: "Abre los 25 sobres.", test: s => s.opened >= 25 }
    ];

    function render() {
        const container = document.getElementById("surprise-rewards");
        if (!container) return;
        const summary = window.AdventProgress.getSummary();
        container.innerHTML = REWARDS.map(reward => {
            const unlocked = reward.test(summary);
            const claimed = window.AdventProgress.hasReward(reward.id);
            return `<article class="reward-card ${unlocked ? "is-unlocked" : "is-locked"}">
                <span class="reward-icon">${unlocked ? reward.icon : "🎁"}</span>
                <div class="reward-copy">
                    <strong>${reward.title}</strong>
                    <p>${unlocked ? (claimed ? reward.description : "¡Tu sorpresa está lista!") : reward.requirement}</p>
                </div>
                <button type="button" class="reward-claim" data-reward="${reward.id}" ${!unlocked || claimed ? "disabled" : ""}>
                    ${claimed ? "Recibido ✓" : unlocked ? "Abrir regalo" : "Por desbloquear"}
                </button>
            </article>`;
        }).join("");

        container.querySelectorAll(".reward-claim:not(:disabled)").forEach(button => {
            button.addEventListener("click", () => {
                const reward = REWARDS.find(item => item.id === button.dataset.reward);
                if (!reward || !window.AdventProgress.claimReward(reward.id)) return;
                window.AdventRewards.render();
                window.AdventRewards.showGift(reward);
            });
        });
    }

    function showGift(reward) {
        const modal = document.getElementById("gift-modal");
        if (!modal) return;
        document.getElementById("gift-icon").textContent = reward.icon;
        document.getElementById("gift-title").textContent = reward.title;
        document.getElementById("gift-message").textContent = reward.description;
        modal.classList.add("is-visible");
        modal.setAttribute("aria-hidden", "false");
    }

    window.AdventRewards = { render, showGift };
    document.addEventListener("DOMContentLoaded", render);
    window.addEventListener("advent:progress-changed", render);
})();
