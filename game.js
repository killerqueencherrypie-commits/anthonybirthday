(() => {
  "use strict";

  const $ = id => document.getElementById(id);
  const canvas = $("gameCanvas");
  const ctx = canvas.getContext("2d");

  const worlds = [
    {
      name: "THE LOST FOREST",
      sub: "Find your way through the forest.",
      mission: "Reach the glowing gate and collect the stars.",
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
      mission: "Solve the chess riddle to unlock the dungeon.",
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
      mission: "Crack the word puzzle.",
      theme: "word",
      quiz: {
        q: "Which word means a word or phrase that reads the same backwards and forwards?",
        a: ["Anagram", "Palindrome", "Homonym", "Acronym"],
        correct: 1,
        why: "LEVEL, RADAR and MADAM are examples of palindromes."
      }
    },
    {
      name: "THE UNDERGROUND",
      sub: "A little noise from the 90s.",
      mission: "Prove your alternative-rock knowledge.",
      theme: "music",
      quiz: {
        q: "Which band released the blue self-titled album commonly called the 'Blue Album' in 1994?",
        a: ["Weezer", "Nirvana", "Hum", "NOFX"],
        correct: 0,
        why: "Weezer's 1994 debut is widely known as the Blue Album."
      }
    },
    {
      name: "THE IMPOSSIBLE OBBY",
      sub: "Keep moving. You've got this.",
      mission: "Cross the obstacle course and solve the final clue.",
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
      mission: "Complete the final challenge and reach the princess.",
      theme: "castle",
      quiz: {
        q: "Anthony was born under which zodiac sign if his birthday is December 13?",
        a: ["Scorpio", "Sagittarius", "Capricorn", "Leo"],
        correct: 1,
        why: "December 13 falls under Sagittarius."
      }
    }
  ];

  const messages = [
    "You made it into the forest! I knew you could do it. Keep going, birthday boy. ♥",
    "A chess dungeon? Convenient. I know you like a challenge. Here's a little hint: think before you move.",
    "You found my note: “Even when the world gets confusing, you're still my favourite person to find.”",
    "This world is loud, messy and a little grungy. Kind of like your music taste. I love that about you.",
    "You're getting closer! If you fall, just try again. I've got faith in you.",
    "You're almost here. I've been waiting for you, Anthony. ♥"
  ];

  let state = {
    started: false,
    world: 0,
    x: 65,
    y: 0,
    vx: 0,
    vy: 0,
    onGround: false,
    keys: {},
    score: 0,
    lives: 3,
    stars: 0,
    gate: false,
    quizDone: false,
    starFound: false,
    paused: false,
    worldProgress: 0,
    dialogAction: null
  };

  const groundY = 390;
  const worldWidth = 1700;
  const gravity = 0.62;

  const platforms = [
    { x: 0, y: 390, w: 360, h: 90 },
    { x: 430, y: 350, w: 210, h: 130 },
    { x: 710, y: 315, w: 190, h: 165 },
    { x: 990, y: 355, w: 230, h: 125 },
    { x: 1320, y: 320, w: 380, h: 160 }
  ];

  let camera = 0;
  let last = 0;
  let quizAnswered = false;

  function updateHUD() {
    $("worldNum").textContent = String(state.world + 1).padStart(2, "0");
    $("lives").textContent = state.lives;
    $("score").textContent = String(state.score).padStart(4, "0");
    $("worldTitle").textContent = worlds[state.world].name;
    $("worldEyebrow").textContent =
      "WORLD " + String(state.world + 1).padStart(2, "0") + " / 06";
    $("worldSub").textContent = worlds[state.world].sub;
    $("mission").textContent = worlds[state.world].mission;
    $("progressFill").style.width = ((state.world / 6) * 100) + "%";
  }

  function start() {
    $("intro").classList.add("hidden");
    $("game").classList.remove("hidden");
    $("below").classList.remove("hidden");

    state.started = true;
    state.x = 65;
    state.y = groundY - 54;

    updateHUD();

    showMessage(
      "WELCOME, ANTHONY",
      "Your quest begins. Somewhere beyond these six worlds, your favourite girl is waiting in a castle.\n\nMove with ← → or A / D. Jump with SPACE. Press E near a glowing star or gate.",
      null
    );

    requestAnimationFrame(loop);
  }

  function showModal(title, body, eyebrow = "A MESSAGE FOR YOU", options = null, onDone = null) {
    $("modalTitle").textContent = title;
    $("modalBody").textContent = body;
    $("modalEyebrow").textContent = eyebrow;

    const opt = $("modalOptions");
    opt.innerHTML = "";

    state.dialogAction = onDone;

    if (options) {
      options.forEach((label, i) => {
        const b = document.createElement("button");
        b.className = "option";
        b.textContent = label;

        b.addEventListener("click", () => {
          if (quizAnswered) return;

          quizAnswered = true;

          const ok = i === worlds[state.world].quiz.correct;

          b.classList.add(ok ? "correct" : "wrong");

          if (ok) {
            state.score += 150;
            $("statusText").textContent = "Correct! +150 points";
          } else {
            $("statusText").textContent = "Not quite — here's the explanation.";
            state.lives = Math.max(1, state.lives - 1);
          }

          updateHUD();

          [...opt.children].forEach((el, j) => {
            if (j === worlds[state.world].quiz.correct) {
              el.classList.add("correct");
            }
            el.disabled = true;
          });

          $("modalBody").textContent = worlds[state.world].quiz.why;

          state.dialogAction = () => {
            quizAnswered = false;
            state.quizDone = true;

            if (!state.starFound) {
              state.starFound = true;
              state.score += 50;
              $("statusText").textContent = "Star collected! +50";
              updateHUD();
            }

            closeModal();
          };

          $("modalContinue").textContent = "CONTINUE";
        });

        opt.appendChild(b);
      });

      $("modalContinue").classList.add("hidden");
    } else {
      $("modalContinue").classList.remove("hidden");
      $("modalContinue").textContent = "CONTINUE ♥";
    }

    $("modal").classList.remove("hidden");

    $("modalContinue").onclick = () => {
      if (state.dialogAction) {
        const fn = state.dialogAction;
        state.dialogAction = null;
        fn();
      } else {
        closeModal();
      }
    };
  }

  function showMessage(title, body, done) {
    showModal(title, body, "A LITTLE NOTE FROM YOUR GIRL", null, done);
  }

  function closeModal() {
    $("modal").classList.add("hidden");

    if (state.dialogAction) {
      const fn = state.dialogAction;
      state.dialogAction = null;
      fn();
    }
  }

  function openQuiz() {
    if (state.quizDone) return;

    const q = worlds[state.world].quiz;
    quizAnswered = false;

    showModal(
      "A CHALLENGE FOR YOU",
      q.q,
      "WORLD " + String(state.world + 1).padStart(2, "0"),
      q.a,
      () => {
        state.quizDone = true;
        closeModal();
      }
    );
  }

  function nextWorld() {
    if (state.world >= 5) {
      finish();
      return;
    }

    state.world++;
    state.x = 65;
    state.y = groundY - 54;
    state.vx = 0;
    state.vy = 0;

    state.quizDone = false;
    state.starFound = false;
    state.gate = false;

    camera = 0;

    updateHUD();

    showMessage(
      "WORLD " + (state.world + 1) + " UNLOCKED",
      messages[state.world],
      null
    );
  }

  function finish() {
    $("game").classList.add("hidden");
    $("below").classList.add("hidden");

    showModal(
      "YOU FOUND ME ♥",
      "You crossed six worlds, solved the puzzles, and made it all the way to my castle.\n\nHappy 26th birthday, Anthony.\n\nI hope this year brings you everything you've been working for, all the music you could ever want, and a million reasons to smile. I love doing life with you, and I'm so lucky I get to celebrate you.\n\nNo matter how many levels there are, you're my favourite person to play with.\n\n— Your girl ♥",
      "QUEST COMPLETE · LEVEL 26",
      null,
      () => {}
    );

    $("modalContinue").textContent = "SEE YOU AT THE CASTLE";

    $("modalContinue").onclick = () => {
      $("modalTitle").textContent = "HAPPY 26TH BIRTHDAY";
      $("modalBody").textContent =
        "Add your favourite photos and personal memories here before giving him the game. ♥\n\nQUEST COMPLETE · SCORE " +
        state.score;

      $("modalEyebrow").textContent = "ANTHONY + YOU";
      $("modalContinue").classList.add("hidden");
    };
  }

  function rect(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  }

  function drawBackground() {
    const theme = worlds[state.world].theme;

    const palettes = {
      forest: ["#293c3d", "#536b50", "#d6b278"],
      chess: ["#26243c", "#5b4b6c", "#b5a2a0"],
      word: ["#343047", "#74617b", "#e2bd9e"],
      music: ["#201b2c", "#7d344d", "#e0a47f"],
      obby: ["#243345", "#496a83", "#e5bb75"],
      castle: ["#3a2848", "#8e5876", "#f0c5a8"]
    };

    const [sky, far, accent] = palettes[theme];

    rect(0, 0, 960, 480, sky);

    for (let i = 0; i < 8; i++) {
      const xx = ((i * 190 - camera * 0.25) % 1100) - 60;

      rect(xx, 120 + (i % 3) * 30, 75, 5, far);
      rect(xx + 20, 112 + (i % 3) * 30, 40, 5, far);
    }

    rect(0, 390, 960, 90, "#293b32");

    platforms.forEach(p => {
      const px = p.x - camera;

      if (px + p.w > -10 && px < 980) {
        rect(px, p.y, p.w, p.h, far);
        rect(px, p.y, p.w, 9, accent);

        for (let x = px + 10; x < px + p.w - 8; x += 32) {
          rect(x, p.y + 20, 3, 3, "#ffffff22");
        }
      }
    });

    for (let i = 0; i < 30; i++) {
      const x = (i * 137 - camera * 0.12) % 960;
      rect(x, 35 + (i * 47) % 180, 3, 3, "#f5dfb8");
    }

    const gx = 1600 - camera;

    rect(gx, 278, 70, 112, "#e9c18a");
    rect(gx + 12, 292, 46, 98, "#4b2946");
    rect(gx + 24, 305, 22, 85, "#c56b85");
    rect(gx + 28, 265, 14, 14, "#f6d77d");
  }

  function drawStar(x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();

    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5;
      const rr = i % 2 ? r * 0.45 : r;

      ctx.lineTo(
        x + Math.cos(a) * rr,
        y + Math.sin(a) * rr
      );
    }

    ctx.closePath();
    ctx.fill();
  }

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
    rect(x + 14, y + 34, 9, 9, "#f0e6d9");

    ctx.fillStyle = "#31516a";
    ctx.font = "bold 9px Arial";
    ctx.fillText("W", 15 + x, y + 42);

    rect(x + 7, y + 51, 8, 9, "#292436");
    rect(x + 22, y + 51, 8, 9, "#292436");
  }

  function draw() {
    drawBackground();
    drawHero();

    const gateX = 1600 - camera;

    // Show the star until Anthony collects it
    if (!state.starFound) {
      drawStar(790 - camera, 270, 12, "#ffe18a");
    }

    // Princess in the castle
    if (state.x > 1250) {
      const px = gateX + 24;

      rect(px, 300, 22, 24, "#211525");
      rect(px + 3, 303, 16, 13, "#e7b48f");
      rect(px + 1, 298, 20, 7, "#251323");
      rect(px, 317, 22, 22, "#9c496b");
    }

    // Star prompt
    if (Math.abs(state.x - 790) < 120 && !state.starFound) {
      ctx.fillStyle = "#fff0ce";
      ctx.font = "14px monospace";
      ctx.fillText("E: COLLECT STAR", state.x - camera - 42, state.y - 16);
    }

    // Gate prompt
    if (state.x > 1450 && !state.gate) {
      ctx.fillStyle = "#fff0ce";
      ctx.font = "14px monospace";
      ctx.fillText("E: OPEN GATE", state.x - camera - 35, state.y - 16);
    }
  }

  function physics(dt) {
    if (
      !state.started ||
      $("modal").classList.contains("hidden") === false ||
      state.paused
    ) {
      return;
    }

    const k = state.keys;

    const dir =
      (k.ArrowRight || k.d ? 1 : 0) -
      (k.ArrowLeft || k.a ? 1 : 0);

    state.vx = dir * 3.2;

    state.x = Math.max(
      0,
      Math.min(worldWidth - 45, state.x + state.vx * dt)
    );

    state.vy += gravity * dt;
    state.y += state.vy * dt;

    state.onGround = false;

    const prevY = state.y - state.vy * dt;

    for (const p of platforms) {
      if (
        state.x + 32 > p.x &&
        state.x < p.x + p.w &&
        prevY + 54 <= p.y &&
        state.y + 54 >= p.y &&
        state.vy >= 0
      ) {
        state.y = p.y - 54;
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

    if (state.x > 1600 && !state.gate) {
      state.x = 1600;
    }

    if (state.x < 0) {
      state.x = 0;
    }

    draw();
  }

  function loop(t) {
    if (!state.started) return;

    const dt = Math.min((t - last) / 16.67 || 1, 2);
    last = t;

    physics(dt);

    requestAnimationFrame(loop);
  }

  function jump() {
    if (
      state.started &&
      state.onGround &&
      $("modal").classList.contains("hidden")
    ) {
      state.vy = -11.5;
      state.onGround = false;
    }
  }

  function interact() {
    if (
      !state.started ||
      !$("modal").classList.contains("hidden")
    ) {
      return;
    }

    // Collect the star with E
    if (Math.abs(state.x - 790) < 120 && !state.starFound) {
      state.starFound = true;
      state.score += 50;

      $("statusText").textContent = "Star collected! +50";
      updateHUD();

      openQuiz();
      return;
    }

    // Open the gate after completing the quiz
    if (state.x > 1510) {
      if (!state.quizDone) {
        showMessage(
          "ONE MORE THING…",
          "Complete this world's challenge first. You can do it!"
        );
        return;
      }

      state.gate = true;
      state.score += 100;

      updateHUD();

      if (state.world === 5) {
        finish();
      } else {
        nextWorld();
      }

      return;
    }

    showMessage(
      "A NOTE FROM ME",
      "Keep going, birthday boy. I'm cheering for you from the castle. ♥"
    );
  }

  window.addEventListener("keydown", e => {
    if (["ArrowLeft", "ArrowRight", " ", "ArrowUp"].includes(e.key)) {
      e.preventDefault();
    }

    if (e.key === " " || e.key === "ArrowUp") {
      jump();
    }

    if (e.key.toLowerCase() === "e") {
      interact();
    }

    if (e.key.toLowerCase() === "p" && state.started) {
      pause();
    }

    state.keys[e.key] = true;
  });

  window.addEventListener("keyup", e => {
    state.keys[e.key] = false;
  });

  function bindHold(id, key) {
    const el = $(id);

    el.addEventListener("pointerdown", e => {
      e.preventDefault();
      state.keys[key] = true;
    });

    ["pointerup", "pointerleave", "pointercancel"].forEach(ev => {
      el.addEventListener(ev, () => {
        state.keys[key] = false;
      });
    });
  }

  bindHold("leftBtn", "ArrowLeft");
  bindHold("rightBtn", "ArrowRight");

  $("jumpBtn").addEventListener("click", jump);
  $("interactBtn").addEventListener("click", interact);
  $("startBtn").addEventListener("click", start);

  function pause() {
    $("pauseModal").classList.remove("hidden");
    state.paused = true;
  }

  $("pauseBtn").addEventListener("click", pause);

  $("resumeBtn").addEventListener("click", () => {
    $("pauseModal").classList.add("hidden");
    state.paused = false;
  });

  // Initialise the game
  updateHUD();
})();
