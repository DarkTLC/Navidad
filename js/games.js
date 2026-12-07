// ======================================
// ADVENT LOVE 2026 - MINIJUEGOS
// 8 juegos, sin dependencias externas
// ======================================

// ======================================
// SISTEMA DE ALEATORIEDAD SIN REPETICIONES
// ======================================

const gameRandomBags = {};

function getRandomWithoutRepeating(gameId, items) {
    if (!gameRandomBags[gameId] || gameRandomBags[gameId].length === 0) {
        gameRandomBags[gameId] = [...items];

        // Mezclar los elementos aleatoriamente (Fisher-Yates)
        for (let i = gameRandomBags[gameId].length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [
                gameRandomBags[gameId][i],
                gameRandomBags[gameId][j]
            ] = [
                gameRandomBags[gameId][j],
                gameRandomBags[gameId][i]
            ];
        }
    }

    return gameRandomBags[gameId].pop();
}

function renderMiniGame(type, container, options = {}) {
    container.innerHTML = "";
    if (!type || type === "none") return;

    const day = Number(options.day || 0);
    const onComplete = typeof options.onComplete === "function"
        ? options.onComplete
        : () => {};

    let completed = false;
    const difficulty = day >= 18 ? "Desafío" : day >= 9 ? "Aventura" : "Suave";
    const startedAt = Date.now();
    function finish(message, stars = 1, bonus = 0) {
        if (completed) return;
        completed = true;
        const feedback = container.querySelector(".game-feedback");
        const score = Math.max(50, stars * 100 + Math.max(0, bonus));
        if (feedback) {
            feedback.innerHTML = `<strong>${message}</strong><span class="game-result-score">🏆 ${score} puntos · ${"⭐".repeat(stars)} · ${difficulty}</span>`;
            feedback.classList.add("is-victory");
        }
        container.querySelectorAll("button, input").forEach(el => {
            if (el.dataset.keepEnabled !== "true") el.disabled = true;
        });
        onComplete({ day, type, stars, score, durationMs: Date.now() - startedAt, difficulty });
    }

    function shell(title, help, content) {
        container.innerHTML = `
            <p class="game-title">${title}</p>
            <p class="game-help">${help}</p>
            <div class="game-meta"><span>✨ Nivel: ${difficulty}</span><span>🏅 Puntos por victoria</span></div>
            <div class="game-body">${content}</div>
            <p class="game-feedback" aria-live="polite"></p>
        `;
    }

    
    if (type === "quiz") {
        const questions = [
            {
                question: "¿Qué ingrediente hace más bonito un día?",
                options: ["Amabilidad", "Tu Esposo", "Alegría"],
                message: "¡Buena elección! Las tres hacen falta jejejj. ✨"
            },
            {
                question: "¿Qué representa mejor la Navidad?",
                options: ["Compartir", "Union", "Dormir todo el día xd"],
                message: "¡Muy bien! Compartir hace especial la Navidad. 🎄"
            },
            {
                question: "¿Qué es importante en una amistad?",
                options: ["Confianza", "Competencia", "Lealtad"],
                message: "¡Exactamente! La confianza es fundamental y también la lealtad. 🌷"
            },
            {
                question: "¿Qué puede hacer más especial un regalo?",
                options: ["La intención", "El tamaño", "El peso"],
                message: "¡Exactamente! Lo importante es el cariño detrás del detalle. 🎁"
            }
        ];

        const question = getRandomWithoutRepeating("quiz", questions);

        const shuffledOptions = [...question.options];

        for (let i = shuffledOptions.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffledOptions[i], shuffledOptions[j]] =
                [shuffledOptions[j], shuffledOptions[i]];
        }

        shell(
            "Mini juego: elige una palabra :D 💗",
            question.question,
            `<div class="game-options">
                ${shuffledOptions.map(option =>
                    `<button class="game-choice" type="button">${option}</button>`
                ).join("")}
            </div>`
        );

        container.querySelectorAll(".game-choice").forEach(btn => {
            btn.addEventListener("click", () => {
                container.querySelectorAll(".game-choice").forEach(b =>
                    b.classList.remove("selected")
                );

                btn.classList.add("selected");
                finish(question.message);
            });
        });

        return;
    }


    if (type === "heart") {
        shell(
            "Mini juego: reúne corazones 💞",
            "Toca el botón hasta reunir cinco corazones xd.",
            `<div class="heart-meter" aria-live="polite">♡ ♡ ♡ ♡ ♡</div>
             <button class="game-choice" id="collect-heart" type="button" data-keep-enabled="true">¡Encontré uno!</button>`
        );
        let count = 0;
        const button = container.querySelector("#collect-heart");
        button.addEventListener("click", () => {
            if (completed) return;
            count = Math.min(5, count + 1);
            container.querySelector(".heart-meter").textContent =
                "♥ ".repeat(count) + "♡ ".repeat(5 - count);
            if (count === 5) finish("¡Colección completa! ¡Cinco corazones encontrados yey! 💗", 3, 50);
            else container.querySelector(".game-feedback").textContent = `${count} de 5 corazones`;
        });
        return;
    }

    if (type === "memory") {
        const symbols = ["🌸", "💗", "⭐", "🎀", "🌸", "💗", "⭐", "🎀"];
        const shuffled = symbols.map((v, i) => ({ v, sort: Math.random() + i * 0.00001 }))
            .sort((a, b) => a.sort - b.sort).map(x => x.v);
        shell(
            "Mini juego: parejas kawaiixd 🧸",
            "Encuentra las cuatro parejas. Toca dos tarjetas.",
            `<div class="memory-grid"></div>`
        );
        const grid = container.querySelector(".memory-grid");
        let first = null, locked = false, matches = 0;
        shuffled.forEach(symbol => {
            const btn = document.createElement("button");
            btn.className = "memory-tile";
            btn.type = "button";
            btn.textContent = "?";
            btn.setAttribute("aria-label", "Tarjeta oculta");
            btn.addEventListener("click", () => {
                if (locked || btn.classList.contains("revealed") || btn.dataset.matched) return;
                btn.classList.add("revealed");
                btn.textContent = symbol;
                btn.setAttribute("aria-label", symbol);
                if (!first) {
                    first = { btn, symbol };
                    return;
                }
                if (first.symbol === symbol) {
                    first.btn.dataset.matched = "true";
                    btn.dataset.matched = "true";
                    first = null;
                    matches++;
                    if (matches === 4) finish("¡Encontraste todas las parejas! ¡Excelente memoria amorr! 🎉", 3, Math.max(0, 100 - (matches * 10)));
                    else container.querySelector(".game-feedback").textContent = `Parejas: ${matches} de 4`;
                } else {
                    locked = true;
                    const previous = first;
                    first = null;
                    window.setTimeout(() => {
                        [previous.btn, btn].forEach(el => {
                            if (!el.isConnected) return;
                            el.classList.remove("revealed");
                            el.textContent = "?";
                            el.setAttribute("aria-label", "Tarjeta oculta");
                        });
                        locked = false;
                    }, 700);
                }
            });
            grid.appendChild(btn);
        });
        return;
    }

    if (type === "word") {
        const puzzles = [
            { word: "AMOR", scrambled: "R O M A", hint: "Un sentimiento que tengo hacia ti <3." },
            { word: "CAMA", scrambled: "A M C A", hint: "Donde se fabrican los niños rawr." },
            { word: "DULCE", scrambled: "C E D U L", hint: "Un sabor delicioso, como yo obvio" },
            { word: "MAGIA", scrambled: "G A M I A", hint: "Es lo que hace un mago xdxxdx" }
        ];
        const puzzle = getRandomWithoutRepeating("word", puzzles);
        shell(
            "Palabras desordenadas 🔤",
            "Acomoda las letras y descubre la palabra xd.",
            `<p class="word-letters">${puzzle.scrambled}</p>
             <p class="game-hint">${puzzle.hint}</p>
             <form class="game-form">
                <input class="game-input" type="text" maxlength="12" autocomplete="off" placeholder="Escribe tu respuesta" aria-label="Tu respuesta">
                <button class="game-choice" type="submit">Comprobar ✨</button>
             </form>`
        );
        const form = container.querySelector(".game-form");
        const input = container.querySelector(".game-input");
        form.addEventListener("submit", event => {
            event.preventDefault();
            if (input.value.trim().toLocaleUpperCase("es") === puzzle.word) {
                finish("¡Correcto! ¡Descubriste la palabraaa! 💗", 2, 50);
            } else {
                container.querySelector(".game-feedback").textContent = "¡Casi! Inténtalo otra vez nuv 🌷";
                input.select();
            }
        });
        return;
    }

    if (type === "emoji") {
        const riddles = [
            { icons: "🎄 + ⭐", answer: "Árbol de Navidad", choices: ["Árbol de Navidad", "Navidad de árbol", "Arbol estrellado"] },
            { icons: "🐻 + 💗", answer: "Osito cariñoso", choices: ["Osito cariñoso", "Conejito", "Gatito"] },
            { icons: "🌙 + ⭐", answer: "Noche estrellada", choices: ["Día soleado", "Noche estrellada", "Arcoíris"] },
            { icons: "🎁 + 🎀", answer: "Regalo", choices: ["Regalo", "Carta", "Pastel"] }
        ];
        const riddle = getRandomWithoutRepeating("emoji", riddles);
        shell(
            "Adivina el emoji 🧩",
            "¿Qué representan estos emojis juntos?",
            `<div class="emoji-riddle">${riddle.icons}</div>
             <div class="game-options">
                ${riddle.choices.map(choice => `<button class="game-choice" type="button">${choice}</button>`).join("")}
             </div>`
        );
        container.querySelectorAll(".game-choice").forEach(btn => {
            btn.addEventListener("click", () => {
                if (btn.textContent === riddle.answer) {
                    btn.classList.add("selected");
                    finish("¡Lo adivinaste! ¡Muy bien! 🎉", 2, 50);
                } else {
                    btn.classList.add("wrong");
                    btn.disabled = true;
                    container.querySelector(".game-feedback").textContent = "No era esa combinación. Prueba otra. 💭";
                }
            });
        });
        return;
    }

    if (type === "sequence") {
        const colors = [
            { id: "pink", icon: "🌸", name: "Rosa" },
            { id: "mint", icon: "🍀", name: "Menta" },
            { id: "lavender", icon: "💜", name: "Lavanda" },
            { id: "gold", icon: "⭐", name: "Dorado" }
        ];
        const sequence = getRandomWithoutRepeating(
            "sequence",
            [
                [0, 2, 1, 3, 0],
                [1, 3, 0, 2, 1],
                [2, 0, 3, 1, 2],
                [3, 1, 2, 0, 3],
                [0, 1, 3, 2, 0],
                [2, 3, 1, 0, 2]
            ]
        );
        shell(
            "Memoria de colores 🌈",
            "Memoriza la secuencia y repítela en el mismo orden. (Ta un poco dificil xd)",
            `<div class="sequence-display" aria-live="polite">Mira la secuencia:</div>
             <div class="sequence-buttons">
                ${colors.map((c, i) => `<button type="button" class="sequence-tile sequence-${c.id}" data-color="${i}" aria-label="${c.name}">${c.icon}</button>`).join("")}
             </div>`
        );
        const display = container.querySelector(".sequence-display");
        const buttons = [...container.querySelectorAll(".sequence-tile")];
        display.textContent = sequence.map(i => colors[i].icon).join(" ");
        buttons.forEach(btn => { btn.disabled = true; });
        window.setTimeout(() => {
            if (!display.isConnected || completed) return;
            display.textContent = "Ahora repítela: ☆ ☆ ☆ ☆ ☆";
            buttons.forEach(btn => { btn.disabled = false; });
        }, 2600);
        let position = 0;
        buttons.forEach(btn => btn.addEventListener("click", () => {
            if (completed) return;
            const chosen = Number(btn.dataset.color);
            if (chosen !== sequence[position]) {
                position = 0;
                display.textContent = "¡Inténtalo otra vez! " + sequence.map(i => colors[i].icon).join(" ");
                container.querySelector(".game-feedback").textContent = "La secuencia vuelve a empezar. 💗";
                return;
            }
            position++;
            display.textContent = `¡Bien! ${position} de ${sequence.length}`;
            if (position === sequence.length) finish("¡Secuencia perfecta! Tienes una memoria brillante amorr ✨", 3, 75);
        }));
        return;
    }

    if (type === "stars") {
        const items = ["🌷", "⭐", "🎀", "🍓", "⭐", "🧸", "🌙", "⭐", "💗", "☁️", "🎁", "🌸"];
        const shuffled = items.map((v, i) => ({ v, sort: Math.random() + i * 0.00001 }))
            .sort((a, b) => a.sort - b.sort).map(x => x.v);
        shell(
            "Encuentra las estrellas ✨",
            "Hay tres estrellas escondidas entre los adornos. Encuéntralas amorcito",
            `<div class="stars-grid"></div>`
        );
        const grid = container.querySelector(".stars-grid");
        let found = 0;
        shuffled.forEach(symbol => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "star-search-tile";
            btn.textContent = "♡";
            btn.setAttribute("aria-label", "Adorno oculto");
            btn.addEventListener("click", () => {
                if (btn.disabled || completed) return;
                btn.disabled = true;
                btn.textContent = symbol;
                if (symbol === "⭐") {
                    found++;
                    btn.classList.add("star-found");
                    container.querySelector(".game-feedback").textContent = `Estrellas encontradas: ${found} de 3`;
                    if (found === 3) finish("¡Encontraste las tres estrellas escondidas, Good Girl rawr! 🌟", 3, 75);
                } else {
                    btn.classList.add("star-miss");
                }
            });
            grid.appendChild(btn);
        });
        return;
    }

    if (type === "puzzle") {
        // Rompecabezas numérico 3x2, táctil y sin imágenes externas.
        const solved = [1, 2, 3, 4, 5, 0];
        let board = [1, 3, 0, 4, 2, 5];
        shell(
            "Rompecabezas kawaii xdd 🧩",
            "Ordena las piezas del 1 al 5. Toca una pieza junto al espacio vacío.",
            `<div class="puzzle-board"></div>
             <p class="puzzle-help">Orden correcto: 1 · 2 · 3 · 4 · 5</p>`
        );
        const boardEl = container.querySelector(".puzzle-board");
        const pieceLabels = ["", "1🌸", "2💗", "3⭐", "4🎀", "5🧸"];
        const pieceButtons = board.map((_, index) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "puzzle-piece";
            btn.addEventListener("click", () => {
                if (completed) return;
                const empty = board.indexOf(0);
                const adjacent =
                    Math.abs(Math.floor(index / 3) - Math.floor(empty / 3)) +
                    Math.abs(index % 3 - empty % 3) === 1;
                if (!adjacent) return;

                [board[index], board[empty]] = [board[empty], board[index]];
                draw();
                if (board.every((value, i) => value === solved[i])) {
                    finish("¡Rompecabezas completado! ¡Qué bien preciosa! 🎉", 3, 75);
                }
            });
            boardEl.appendChild(btn);
            return btn;
        });

        function draw() {
            const empty = board.indexOf(0);
            pieceButtons.forEach((btn, index) => {
                const value = board[index];
                const isEmpty = value === 0;
                btn.className = isEmpty ? "puzzle-piece empty" : "puzzle-piece";
                btn.textContent = isEmpty ? "♡" : pieceLabels[value];
                btn.setAttribute("aria-label", isEmpty ? "Espacio vacío" : `Pieza ${value}`);
                btn.disabled = isEmpty || (
                    Math.abs(Math.floor(index / 3) - Math.floor(empty / 3)) +
                    Math.abs(index % 3 - empty % 3) !== 1
                );
            });
        }
        draw();
                    if (board.every((v, i) => v === solved[i])) finish("¡Rompecabezas completado! ¡Qué bien preciosa! 🎉", 3, 75);
                });
                boardEl.appendChild(btn);
            });
        }
        draw();
        return;
    }

    container.innerHTML = `<p class="game-feedback">Este minijuego todavía no está disponible.</p>`;
}
