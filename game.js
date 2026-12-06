(() => {
  "use strict";

  const $ = id => document.getElementById(id);

  const canvas = $("gameCanvas");
  const ctx = canvas.getContext("2d");

  const worlds = [
    {
      name: "THE LOST FOREST",
      sub: "Find your way through the forest.",
      mission: "Collect the star and solve the geography clue.",
      theme: "forest",
      quiz: {
        q: "Which country is shaped like a long, narrow strip along the western edge of South America?",
        a: ["Chile", "Portugal", "Norway", "Vietnam"],
        correct: 0,
        why: "Chile stretches along the Pacific coast beside the Andes."
      }
    },
    {
      name: "THE CHESS DUNGEON",
      sub: "A clever move opens the next door.",
      mission: "Collect the star and solve the chess riddle.",
      theme: "chess",
      quiz: {
        q: "In chess, which piece can jump over other pieces?",
        a: ["Bishop", "Knight", "Rook", "Queen"],
        correct: 1,
        why: "The knight moves in an L-shape and is the only piece that can jump."
      }
    },
    {
      name: "THE WORD KINGDOM",
      sub: "Words are the keys to this place.",
      mission: "Collect the star and crack the word puzzle.",
      theme: "word",
      quiz: {
        q: "Which word reads the same backwards and forwards?",
        a: ["Anagram", "Palindrome", "Homonym", "Acronym"],
        correct: 1,
        why: "LEVEL, RADAR and MADAM are examples of palindromes."
      }
    },
    {
      name: "THE UNDERGROUND",
      sub: "A little noise from the 90s.",
      mission: "Collect the star and prove your music knowledge.",
      theme: "music",
      quiz: {
        q: "Which band released the Blue Album in 1994?",
        a: ["Weezer", "Nirvana", "Hum", "NOFX"],
        correct: 0,
        why: "Weezer's 1994 debut album is widely known as the Blue Album."
      }
    },
    {
      name: "THE IMPOSSIBLE OBBY",
      sub: "Keep moving. You've got this.",
      mission: "Collect the star and cross the obstacle course.",
      theme: "obby",
      quiz: {
        q: "Which is the largest ocean on Earth?",
        a: ["Atlantic", "Indian", "Arctic", "Pacific"],
        correct: 3,
        why: "The Pacific Ocean is the largest and deepest ocean."
      }
    },
    {
      name: "THE BIRTHDAY CASTLE",
      sub: "One last challenge stands between you and the castle.",
      mission: "Collect the final star and reach the princess.",
      theme: "castle",
      quiz: {
        q: "Anthony was born under which zodiac sign if his birthday is December 13?",
        a: ["Scorpio", "Sagittarius", "Capricorn", "Leo"],
        correct: 1,
        why: "December 13 falls under Sagittarius."
      }
    }
  ];

  const notes = [
    "You made it into the forest! I knew you could do it. Keep going, birthday boy. ♥",
    "A chess dungeon? Convenient. I know you like a challenge. Think before you move. ♥",
    "Even when the world gets confusing, you're still my favourite person to find. ♥",
    "This world is loud, messy and a little grungy. Kind of like your music taste. I love that about you. ♥",
    "You're getting closer! If you fall, just try again. I've got faith in you. ♥",
    "You're almost here. I've been waiting for you, Anthony. ♥"
  ];

  const groundY = 390;
  const worldWidth = 1700;
  const gravity = 0.62;

  const platforms = [
    { x: 0, y: 390, w: 360 },
    { x: 430, y: 350, w: 210 },
    { x: 710, y: 315, w: 190 },
    { x: 990, y: 355, w: 230 },
    { x: 1320, y: 320, w: 380 }
  ];

  const state = {
    started: false,
    finished: false,
    world: 0,
    x: 65,
    y: groundY - 54,
    vx: 0,
    vy: 0,
    onGround: true,
    keys: {},
    score: 0,
    lives: 3,
    starFound: false,
    quizDone: false,
    gate: false,
    paused: false,
    modalAction: null
  };

  let camera = 0;
  let lastTime = 0;
  let animationStarted = false;
  let quizAnswered = false;
  let spaceLocked = false;

  function modalOpen() {
    return !$("modal").classList.contains("hidden");
  }

  function updateHUD() {
    $("worldNum").textContent =
      String(state.world + 1).padStart(2, "0");

    $("lives").textContent = state.lives;

    $("score").textContent =
      String(state.score).padStart(4, "0");

    $("worldTitle").textContent =
      worlds[state.world].name;

    $("worldEyebrow").textContent =
      `WORLD ${String(state.world + 1).padStart(2, "0")} / 06`;

    $("worldSub").textContent =
      worlds[state.world].sub;

    $("mission").textContent =
      worlds[state.world].mission;

    $("progressFill").style.width =
      `${(state.world / 6) * 100}%`;
  }

  function showModal(title, body, eyebrow, options = null, action = null) {
    $("modalTitle").textContent = title;
    $("modalBody").textContent = body;
    $("modalEyebrow").textContent = eyebrow;

    const list = $("modalOptions");
    list.innerHTML = "";

    state.modalAction = action;

    $("modalContinue").classList.remove("hidden");
    $("modalContinue").textContent = "CONTINUE ♥";

    if (options) {
      $("modalContinue").classList.add("hidden");

      options.forEach((label, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "option";
        button.textContent = label;

        button.addEventListener("click", () => {
          if (quizAnswered) return;

          quizAnswered = true;

          const correct =
            index === worlds[state.world].quiz.correct;

          if (correct) {
            state.score += 150;
            $("statusText").textContent = "CORRECT! +150";
          } else {
            state.lives = Math.max(1, state.lives - 1);
            $("statusText").textContent = "CHALLENGE COMPLETED";
          }

          [...list.children].forEach((option, i) => {
            if (i === worlds[state.world].quiz.correct) {
              option.classList.add("correct");
            }

            option.disabled = true;
          });

          if (!correct) {
            button.classList.add("wrong");
          }

          $("modalBody").textContent =
            worlds[state.world].quiz.why;

          $("modalContinue").classList.remove("hidden");
          $("modalContinue").textContent = "CONTINUE · SPACE";

          state.modalAction = () => {
            state.quizDone = true;
            quizAnswered = false;
            hideModal();
            draw();
          };

          updateHUD();
        });

        list.appendChild(button);
      });
    }

    $("modal").classList.remove("hidden");
  }

  function hideModal() {
    $("modal").classList.add("hidden");
  }

  function continueModal() {
    if (!modalOpen()) return;
    if ($("modalContinue").classList.contains("hidden")) return;

    const action = state.modalAction;
    state.modalAction = null;

    hideModal();

    if (action) {
      action();
    }
  }

  function showMessage(title, body, action = null) {
    showModal(
      title,
      body,
      "A LITTLE NOTE FROM YOUR GIRL",
      null,
      action
    );
  }

  /* START BUTTON */

  function startGame() {
    if (state.started) return;

    state.started = true;
    state.finished = false;

    $("intro").classList.add("hidden");
    $("game").classList.remove("hidden");
    $("below").classList.remove("hidden");

    state.x = 65;
    state.y = groundY - 54;
    state.vx = 0;
    state.vy = 0;

    updateHUD();
    draw();

    showMessage(
      "WELCOME, ANTHONY",
      "Your quest begins. Somewhere beyond these six worlds, your favourite girl is waiting in a castle.\n\nMove with ← → or A / D.\nJump with SPACE.\nPress SPACE near a glowing star or gate to interact."
    );

    if (!animationStarted) {
      animationStarted = true;
      lastTime = 0;
      requestAnimationFrame(gameLoop);
    }
  }

  /* QUIZ */

  function openQuiz() {
    const quiz = worlds[state.world].quiz;

    quizAnswered = false;

    showModal(
      "A CHALLENGE FOR YOU",
      quiz.q,
      `WORLD ${String(state.world + 1).padStart(2, "0")}`,
      quiz.a
    );
  }

  /* WORLD PROGRESSION */

  function nextWorld() {
    if (state.world === 5) {
      finishGame();
      return;
    }

    state.world++;

    state.x = 65;
    state.y = groundY - 54;
    state.vx = 0;
    state.vy = 0;

    state.starFound = false;
    state.quizDone = false;
    state.gate = false;

    camera = 0;

    updateHUD();
    draw();

    showMessage(
      `WORLD ${state.world + 1} UNLOCKED`,
      notes[state.world]
    );
  }

  /* FINAL RESCUE */

  function finishGame() {
    if (state.finished) return;

    state.finished = true;
    state.started = false;

    $("game").classList.add("finale");
    $("below").classList.add("hidden");

    drawFinalScene();

    showModal(
      "YOU FOUND ME ♥",
      "Happy 26th birthday, Anthony.\n\nYou crossed six worlds, solved every puzzle, and finally made it to me.\n\nI hope this year brings you everything you've been working for, all the music you could ever want, and a million reasons to smile.\n\nNo matter how many levels there are, you're my favourite person to play with.\n\nI love you.\n\n— Your girl ♥",
      "QUEST COMPLETE · LEVEL 26"
    );

    $("modalContinue").textContent = "ONE LAST THING ♥";

    state.modalAction = () => {
      $("modalTitle").textContent = "HAPPY 26TH BIRTHDAY";

      $("modalBody").textContent =
        `I love you, Anthony. ♥\n\nQUEST COMPLETE · SCORE ${state.score}`;

      $("modalEyebrow").textContent = "ANTHONY + YOU";

      $("modalContinue").classList.add("hidden");
    };
  }

  /* DRAWING HELPERS */

  function rect(x, y, width, height, color) {
    ctx.fillStyle = color;
    ctx.fillRect(
      Math.round(x),
      Math.round(y),
      width,
      height
    );
  }

  function drawStar(x, y, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();

    for (let i = 0; i < 10; i++) {
      const angle = -Math.PI / 2 + i * Math.PI / 5;
      const r = i % 2 ? radius * 0.45 : radius;

      ctx.lineTo(
        x + Math.cos(angle) * r,
        y + Math.sin(angle) * r
      );
    }

    ctx.closePath();
    ctx.fill();
  }

  /* BACKGROUND */

  function drawBackground() {
    const palettes = {
      forest: ["#293c3d", "#536b50", "#d6b278"],
      chess: ["#26243c", "#5b4b6c", "#b5a2a0"],
      word: ["#343047", "#74617b", "#e2bd9e"],
      music: ["#201b2c", "#7d344d", "#e0a47f"],
      obby: ["#243345", "#496a83", "#e5bb75"],
      castle: ["#3a2848", "#8e5876", "#f0c5a8"]
    };

    const [sky, far, accent] =
      palettes[worlds[state.world].theme];

    rect(0, 0, 960, 480, sky);

    for (let i = 0; i < 8; i++) {
      const x = ((i * 190 - camera * 0.25) % 1100) - 60;

      rect(x, 120 + (i % 3) * 30, 75, 5, far);
      rect(x + 20, 112 + (i % 3) * 30, 40, 5, far);
    }

    rect(0, groundY, 960, 90, "#293b32");

    platforms.forEach(platform => {
      const x = platform.x - camera;

      if (x + platform.w > -10 && x < 980) {
        rect(x, platform.y, platform.w, 9, accent);
        rect(x, platform.y + 9, platform.w, 90, far);
      }
    });

    for (let i = 0; i < 30; i++) {
      const x = (i * 137 - camera * 0.12) % 960;
      rect(x, 35 + (i * 47) % 180, 3, 3, "#f5dfb8");
    }

    const gateX = 1600 - camera;

    rect(gateX, 278, 70, 112, "#e9c18a");
    rect(gateX + 12, 292, 46, 98, "#4b2946");
    rect(gateX + 24, 305, 22, 85, "#c56b85");
    rect(gateX + 28, 265, 14, 14, "#f6d77d");

    if (!state.starFound) {
      drawStar(790 - camera, 270, 14, "#ffe18a");
    }
  }

  /* ANTHONY CHARACTER */

  function drawHero() {
    const x = state.x - camera;
    const y = state.y;

    rect(x + 5, groundY - 3, 28, 4, "#17221e88");

    rect(x + 7, y, 22, 9, "#5c3a2d");
    rect(x + 5, y + 5, 6, 12, "#5c3a2d");

    rect(x + 8, y + 8, 20, 19, "#f0c5a5");
    rect(x + 12, y + 15, 3, 3, "#4c83a0");
    rect(x + 22, y + 15, 3, 3, "#4c83a0");

    rect(x + 14, y + 23, 9, 2, "#795344");

    rect(x + 4, y + 28, 28, 25, "#31516a");

    ctx.fillStyle = "#f0e6d9";
    ctx.font = "bold 9px Arial";
    ctx.fillText("W", x + 14, y + 42);

    rect(x + 7, y + 51, 8, 9, "#292436");
    rect(x + 22, y + 51, 8, 9, "#292436");
  }

  /* GAME SCENE */

  function draw() {
    drawBackground();
    drawHero();

    if (
      !state.starFound &&
      Math.abs(state.x - 790) < 125
    ) {
      ctx.fillStyle = "#fff0ce";
      ctx.font = "14px monospace";
      ctx.fillText(
        "SPACE: COLLECT STAR",
        state.x - camera - 75,
        state.y - 18
      );
    }

    if (state.x > 1450 && !state.gate) {
      ctx.fillStyle = "#fff0ce";
      ctx.font = "14px monospace";

      ctx.fillText(
        state.quizDone
          ? "SPACE: NEXT WORLD"
          : "COLLECT THE STAR FIRST",
        state.x - camera - 75,
        state.y - 18
      );
    }
  }

  /* FINAL CASTLE SCENE */

  function drawFinalScene() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    rect(0, 0, 960, 480, "#382641");

    for (let i = 0; i < 35; i++) {
      drawStar(
        (i * 83) % 950,
        25 + (i * 37) % 210,
        4,
        "#ffe6b8"
      );
    }

    // Castle
    rect(170, 175, 620, 305, "#98627d");
    rect(205, 145, 550, 335, "#bd8299");
    rect(390, 85, 180, 100, "#d9a3b5");
    rect(420, 225, 120, 255, "#47263f");

    // Anthony
    rect(355, 300, 40, 50, "#f0c5a5");
    rect(352, 292, 45, 13, "#5c3a2d");
    rect(350, 350, 50, 70, "#31516a");
    rect(357, 418, 15, 42, "#292436");
    rect(380, 418, 15, 42, "#292436");

    // Princess: face
    rect(540, 280, 54, 54, "#edc0a5");

    // Long dark hair — no head covering
    rect(533, 267, 65, 23, "#211522");
    rect(530, 280, 13, 105, "#211522");
    rect(590, 280, 13, 105, "#211522");

    for (let i = 0; i < 5; i++) {
      rect(
        528 + i * 15,
        330 + (i % 2) * 8,
        8,
        55,
        "#211522"
      );
    }

    // Eyes and smile
    rect(548, 297, 5, 5, "#493047");
    rect(577, 297, 5, 5, "#493047");
    rect(553, 317, 22, 3, "#a94d65");

    // Sleeveless blue and brown dress
    ctx.fillStyle = "#426b91";
    ctx.beginPath();
    ctx.moveTo(542, 337);
    ctx.lineTo(592, 337);
    ctx.lineTo(630, 455);
    ctx.lineTo(510, 455);
    ctx.closePath();
    ctx.fill();

    // Brown stripe
    ctx.fillStyle = "#8a5a45";
    ctx.beginPath();
    ctx.moveTo(555, 338);
    ctx.lineTo(572, 338);
    ctx.lineTo(595, 455);
    ctx.lineTo(570, 455);
    ctx.closePath();
    ctx.fill();

    // Dress neckline and shoulders
    rect(542, 337, 50, 8, "#426b91");
    rect(549, 331, 36, 8, "#edc0a5");

    ctx.fillStyle = "#ffd8e4";
    ctx.font = "bold 34px Arial";
    ctx.fillText("♥", 455, 125);

    ctx.fillStyle = "#fff0e7";
    ctx.font = "bold 22px Arial";
    ctx.fillText("YOU FOUND ME!", 350, 65);
  }

  /* PHYSICS */

  function physics(dt) {
    if (
      !state.started ||
      state.paused ||
      modalOpen()
    ) {
      return;
    }

    const keys = state.keys;

    const direction =
      (keys.ArrowRight || keys.d || keys.D ? 1 : 0) -
      (keys.ArrowLeft || keys.a || keys.A ? 1 : 0);

    state.vx = direction * 3.2;

    state.x = Math.max(
      0,
      Math.min(worldWidth - 45, state.x + state.vx * dt)
    );

    state.vy += gravity * dt;

    const previousY = state.y;

    state.y += state.vy * dt;
    state.onGround = false;

    for (const platform of platforms) {
      if (
        state.x + 32 > platform.x &&
        state.x < platform.x + platform.w &&
        previousY + 54 <= platform.y &&
        state.y + 54 >= platform.y &&
        state.vy >= 0
      ) {
        state.y = platform.y - 54;
        state.vy = 0;
        state.onGround = true;
      }
    }

    if (state.y + 54 > groundY) {
      state.y = groundY - 54;
      state.vy = 0;
      state.onGround = true;
    }

    camera = Math.max(
      0,
      Math.min(worldWidth - 960, state.x - 300)
    );

    // Keep Anthony near the gate until it is unlocked
    if (state.x > 1600 && !state.gate) {
      state.x = 1600;
    }

    draw();
  }

  function gameLoop(time) {
    if (!state.started) return;

    const dt = Math.min(
      (time - lastTime) / 16.67 || 1,
      2
    );

    lastTime = time;

    physics(dt);

    requestAnimationFrame(gameLoop);
  }

  /* JUMP */

  function jump() {
    if (
      state.started &&
      !state.paused &&
      !modalOpen() &&
      state.onGround
    ) {
      state.vy = -11.5;
      state.onGround = false;
    }
  }

  /* SPACE INTERACTION */

  function interact() {
    if (
      !state.started ||
      state.paused ||
      modalOpen()
    ) {
      return;
    }

    // Collect the star
    if (
      !state.starFound &&
      Math.abs(state.x - 790) < 125
    ) {
      state.starFound = true;
      state.score += 50;

      $("statusText").textContent = "STAR COLLECTED! +50";

      updateHUD();
      draw();
      openQuiz();

      return;
    }

    // Open the next world gate
    if (state.x > 1510) {
      if (!state.quizDone) {
        showMessage(
          "ONE MORE THING…",
          "Collect the star and solve this world's challenge first. You can do it!"
        );

        return;
      }

      state.gate = true;
      state.score += 100;

      updateHUD();
      nextWorld();

      return;
    }

    // Jump if there is no nearby object to interact with
    jump();
  }

  function spaceAction() {
    if (modalOpen()) {
      continueModal();
      return;
    }

    if (!state.started || state.paused) return;

    const nearStar =
      !state.starFound &&
      Math.abs(state.x - 790) < 125;

    const nearGate = state.x > 1510;

    if (nearStar || nearGate) {
      interact();
    } else {
      jump();
    }
  }

  /* KEYBOARD */

  window.addEventListener("keydown", event => {
    if (
      ["ArrowLeft", "ArrowRight", "ArrowUp", " "].includes(event.key)
    ) {
      event.preventDefault();
    }

    if (event.code === "Space") {
      if (!spaceLocked) {
        spaceLocked = true;
        spaceAction();
      }
      return;
    }

    if (event.key === "ArrowUp") {
      jump();
      return;
    }

    if (event.key.toLowerCase() === "p" && state.started) {
      pauseGame();
      return;
    }

    state.keys[event.key] = true;
  });

  window.addEventListener("keyup", event => {
    if (event.code === "Space") {
      spaceLocked = false;
    }

    state.keys[event.key] = false;
  });

  /* MOBILE CONTROLS */

  function bindHold(buttonId, key) {
    const button = $(buttonId);

    button.addEventListener("pointerdown", event => {
      event.preventDefault();
      state.keys[key] = true;
    });

    ["pointerup", "pointerleave", "pointercancel"].forEach(type => {
      button.addEventListener(type, () => {
        state.keys[key] = false;
      });
    });
  }

  bindHold("leftBtn", "ArrowLeft");
  bindHold("rightBtn", "ArrowRight");

  $("spaceBtn").addEventListener("click", spaceAction);

  /* BUTTONS */

  $("startBtn").addEventListener("click", startGame);

  $("modalContinue").addEventListener("click", continueModal);

  function pauseGame() {
    if (!state.started || modalOpen()) return;

    state.paused = true;
    $("pauseModal").classList.remove("hidden");
  }

  $("pauseBtn").addEventListener("click", pauseGame);

  $("resumeBtn").addEventListener("click", () => {
    $("pauseModal").classList.add("hidden");
    state.paused = false;
  });

  /* INITIALISE */

  updateHUD();
  draw();

})();
