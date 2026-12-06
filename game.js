(() => {
  "use strict";

  const $ = id => document.getElementById(id);
  const canvas = $("gameCanvas");
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;

  const worlds = [
    {
      name:"THE LOST FOREST",
      sub:"Follow the flowers through the forest.",
      mission:"Collect the star, answer the question, then reach the gate.",
      theme:"forest",
      quiz:{
        q:"Which country has the most time zones?",
        a:["Russia","France","USA","China"],
        correct:1,
        why:"France has the most time zones when its overseas territories are included."
      }
    },
    {
      name:"THE CHESS DUNGEON",
      sub:"Make your way across the chessboard.",
      mission:"Collect the star and solve the chess question.",
      theme:"chess",
      quiz:{
        q:"Which chess piece can jump over other pieces?",
        a:["Bishop","Rook","Knight","Queen"],
        correct:2,
        why:"The knight moves in an L-shape and can jump over other pieces."
      }
    },
    {
      name:"THE WORD KINGDOM",
      sub:"Climb the books and find the right word.",
      mission:"Collect the star and solve the word riddle.",
      theme:"word",
      quiz:{
        q:"What five-letter word becomes shorter when you add two letters?",
        a:["Small","Short","Tiny","Little"],
        correct:1,
        why:"The word SHORT becomes SHORTER when you add E and R."
      }
    },
    {
      name:"THE UNDERGROUND",
      sub:"A little noise from the 90s.",
      mission:"Collect the star and prove your Weezer knowledge.",
      theme:"music",
      quiz:{
        q:"Which Weezer album features Buddy Holly, Say It Ain't So, and Undone?",
        a:["Pinkerton","Weezer (Blue Album)","Maladroit","Green Album"],
        correct:1,
        why:"Those songs are all on Weezer's 1994 self-titled Blue Album."
      }
    },
    {
      name:"THE IMPOSSIBLE OBBY",
      sub:"Jump across the colourful platforms.",
      mission:"Collect the star and answer the astrology question.",
      theme:"obby",
      quiz:{
        q:"Sagittarius belongs to which element?",
        a:["Water","Earth","Air","Fire"],
        correct:3,
        why:"Sagittarius is a fire sign, along with Aries and Leo."
      }
    },
    {
      name:"THE BIRTHDAY CASTLE",
      sub:"One last challenge before the castle.",
      mission:"Collect the final star and reach the castle gate.",
      theme:"castle",
      quiz:{
        q:"What is the name of Twilight Sparkle's dragon assistant in My Little Pony?",
        a:["Discord","Spike","Shining Armor","Big Macintosh"],
        correct:1,
        why:"Spike is Twilight Sparkle's loyal dragon assistant."
      }
    }
  ];

  const messages = [
    "Layan knew you could make it through the forest, birthday boy. ♥",
    "A chess dungeon? Convenient. I know you like a challenge. Think before you move.",
    "A little note from Layan: even when the world gets confusing, Anthony is still her favourite person to find. ♥",
    "This world is loud, messy and a little grungy. Kind of like your music taste. I love that about you.",
    "Anthony is getting closer! If he falls, he can try again. Layan believes in him. ♥",
    "Almost there, Anthony. Layan has been waiting at the castle. ♥"
  ];

  const layouts = [
    [
      {x:0,y:390,w:270,h:90,t:"grass"},
      {x:315,y:350,w:175,h:130,t:"log"},
      {x:535,y:305,w:165,h:175,t:"grass"},
      {x:745,y:350,w:190,h:130,t:"log"},
      {x:980,y:300,w:190,h:180,t:"grass"},
      {x:1215,y:345,w:190,h:135,t:"log"},
      {x:1450,y:390,w:250,h:90,t:"grass"}
    ],
    [
      {x:0,y:390,w:245,h:90,t:"white"},
      {x:285,y:345,w:145,h:135,t:"black"},
      {x:475,y:300,w:145,h:180,t:"white"},
      {x:665,y:350,w:145,h:130,t:"black"},
      {x:855,y:305,w:145,h:175,t:"white"},
      {x:1045,y:350,w:145,h:130,t:"black"},
      {x:1235,y:305,w:145,h:175,t:"white"},
      {x:1425,y:390,w:275,h:90,t:"black"}
    ],
    [
      {x:0,y:390,w:250,h:90,t:"book"},
      {x:300,y:350,w:160,h:130,t:"letter"},
      {x:505,y:305,w:170,h:175,t:"book"},
      {x:720,y:345,w:155,h:135,t:"letter"},
      {x:920,y:295,w:175,h:185,t:"book"},
      {x:1140,y:345,w:160,h:135,t:"letter"},
      {x:1345,y:390,w:355,h:90,t:"book"}
    ],
    [
      {x:0,y:390,w:260,h:90,t:"tape"},
      {x:310,y:345,w:155,h:135,t:"vinyl"},
      {x:515,y:295,w:165,h:185,t:"tape"},
      {x:730,y:350,w:155,h:130,t:"vinyl"},
      {x:935,y:305,w:165,h:175,t:"tape"},
      {x:1150,y:350,w:155,h:130,t:"vinyl"},
      {x:1355,y:390,w:345,h:90,t:"tape"}
    ],
    [
      {x:0,y:390,w:230,h:90,t:"pink"},
      {x:280,y:345,w:120,h:135,t:"blue"},
      {x:455,y:300,w:120,h:180,t:"yellow"},
      {x:630,y:350,w:120,h:130,t:"green"},
      {x:805,y:295,w:120,h:185,t:"pink"},
      {x:980,y:345,w:120,h:135,t:"blue"},
      {x:1155,y:300,w:120,h:180,t:"yellow"},
      {x:1330,y:350,w:120,h:130,t:"green"},
      {x:1505,y:390,w:195,h:90,t:"pink"}
    ],
    [
      {x:0,y:390,w:265,h:90,t:"stone"},
      {x:310,y:350,w:170,h:130,t:"gold"},
      {x:525,y:310,w:175,h:170,t:"stone"},
      {x:745,y:350,w:170,h:130,t:"gold"},
      {x:960,y:300,w:180,h:180,t:"stone"},
      {x:1185,y:345,w:175,h:135,t:"gold"},
      {x:1405,y:390,w:295,h:90,t:"stone"}
    ]
  ];

  let state = {
    started:false,
    world:0,
    x:55,
    y:0,
    vx:0,
    vy:0,
    onGround:false,
    keys:{},
    score:0,
    lives:3,
    stars:0,
    starFound:false,
    quizDone:false,
    paused:false,
    finished:false,
    dialogAction:null
  };

  const worldWidth = 1700;
  const gravity = .58;
  const playerW = 34;
  const playerH = 60;

  let camera = 0;
  let last = 0;
  let quizAnswered = false;
  let decorTime = 0;

  const butterflies = Array.from(
    {length:7},
    (_,i) => ({
      x:90+i*235,
      y:80+(i%3)*48,
      phase:i*.9,
      speed:.45+i*.08
    })
  );

  const hearts = Array.from(
    {length:9},
    (_,i) => ({
      x:55+i*190,
      y:130+(i%4)*62,
      phase:i*1.7
    })
  );

  function currentPlatforms() {
    return layouts[state.world];
  }

  function updateHUD() {
    $("worldNum").textContent = String(state.world+1).padStart(2,"0");
    $("lives").textContent = state.lives;
    $("score").textContent = String(state.score).padStart(4,"0");
    $("worldTitle").textContent = worlds[state.world].name;
    $("worldEyebrow").textContent =
      "WORLD "+String(state.world+1).padStart(2,"0")+" / 06";
    $("worldSub").textContent = worlds[state.world].sub;
    $("mission").textContent = worlds[state.world].mission;
    $("progressFill").style.width =
      ((state.world+(state.quizDone?1:0))/6*100)+"%";
  }

  function start() {
    if(state.started) return;

    $("intro").classList.add("hidden");
    $("game").classList.remove("hidden");
    $("below").classList.remove("hidden");

    state.started = true;
    resetPlayer();
    updateHUD();

    showMessage(
      "WELCOME, ANTHONY",
      "Your quest begins. Somewhere beyond these six worlds, Layan is waiting at the castle.\n\nMove with ← → or A / D. Press SPACE to jump, and press SPACE near a star or gate to interact."
    );

    last = 0;
    requestAnimationFrame(loop);
  }

  function resetPlayer() {
    const first = layouts[state.world][0];
    state.x = 55;
    state.y = first.y-playerH;
    state.vx = 0;
    state.vy = 0;
    state.onGround = true;
    state.starFound = false;
    camera = 0;
  }

  function showModal(title,body,eyebrow="A MESSAGE FOR YOU",options=null,onDone=null) {
    $("modalTitle").textContent = title;
    $("modalBody").textContent = body;
    $("modalEyebrow").textContent = eyebrow;

    const opt = $("modalOptions");
    opt.innerHTML = "";
    state.dialogAction = onDone;

    if(options) {
      options.forEach((label,i) => {
        const b = document.createElement("button");
        b.className = "option";
        b.textContent = label;

        b.addEventListener("click",() => {
          if(quizAnswered) return;

          quizAnswered = true;
          const correct = i === worlds[state.world].quiz.correct;

          if(correct) {
            state.score += 150;
            $("statusText").textContent = "Correct! +150 points ♥";
          } else {
            $("statusText").textContent = "Not quite — try the next one!";
            state.lives = Math.max(1,state.lives-1);
          }

          updateHUD();

          [...opt.children].forEach((el,j) => {
            if(j === worlds[state.world].quiz.correct) {
              el.classList.add("correct");
            }
            el.disabled = true;
          });

          $("modalBody").textContent = worlds[state.world].quiz.why;

          state.dialogAction = () => {
            quizAnswered = false;
            state.quizDone = true;
            updateHUD();
            closeModal();
          };

          $("modalContinue").textContent = "CONTINUE";
          $("modalContinue").classList.remove("hidden");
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
      if(state.dialogAction) {
        const fn = state.dialogAction;
        state.dialogAction = null;
        fn();
      } else {
        closeModal();
      }
    };
  }

  function showMessage(title,body) {
    showModal(title,body,"A LITTLE NOTE FROM LAYAN");
  }

  function closeModal() {
    $("modal").classList.add("hidden");
  }

  function openQuiz() {
    if(state.quizDone) return;

    quizAnswered = false;
    const q = worlds[state.world].quiz;

    showModal(
      "A CHALLENGE FOR YOU",
      q.q,
      "WORLD "+String(state.world+1).padStart(2,"0"),
      q.a
    );
  }

  function nextWorld() {
    if(state.world >= 5) {
      finish();
      return;
    }

    state.world++;
    state.quizDone = false;
    state.starFound = false;

    resetPlayer();
    updateHUD();

    showMessage(
      "WORLD "+(state.world+1)+" UNLOCKED",
      messages[state.world]
    );
  }

  function finish() {
    state.finished = true;
    state.paused = true;

    $("worldTitle").textContent = "THE CASTLE REUNION";
    $("worldSub").textContent = "Anthony and Layan found each other. ♥";
    $("mission").textContent = "QUEST COMPLETE";
    $("progressFill").style.width = "100%";

    drawFinalScene();

    showModal(
      "YOU FOUND LAYAN ♥",
      "Anthony crossed six worlds, solved every challenge, and finally reached Layan.\n\nHappy 26th birthday, Anthony. Layan hopes this year brings you everything you've been working for, all the music you could ever want, and a million reasons to smile.\n\nNo matter how many levels there are, Layan would always choose you as her favourite person to play with.\n\n— Layan ♥",
      "QUEST COMPLETE · LEVEL 26"
    );

    $("modalContinue").textContent = "SEE US AT THE CASTLE";

    $("modalContinue").onclick = () => {
      $("modal").classList.add("hidden");
      drawFinalScene();

      showModal(
        "HAPPY 26TH BIRTHDAY",
        "At the end of every adventure, Layan would still choose Anthony. ♥\n\nANTHONY + LAYAN",
        "MADE WITH LOVE"
      );

      $("modalContinue").textContent = "THE END ♥";
      $("modalContinue").onclick = () => {
        $("modal").classList.add("hidden");
      };
    };
  }

  function rect(x,y,w,h,color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x),Math.round(y),w,h);
  }

  function drawStar(x,y,r,color) {
    ctx.fillStyle = color;
    ctx.beginPath();

    for(let i=0;i<10;i++) {
      const a = -Math.PI/2+i*Math.PI/5;
      const rr = i%2 ? r*.45 : r;
      ctx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);
    }

    ctx.closePath();
    ctx.fill();
  }

  function drawHeart(x,y,s,color) {
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(s/18,s/18);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0,7);
    ctx.bezierCurveTo(-18,-4,-10,-16,0,-7);
    ctx.bezierCurveTo(10,-16,18,-4,0,7);
    ctx.fill();
    ctx.restore();
  }

  function drawFlower(x,y,scale=1) {
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(scale,scale);

    rect(-2,0,4,12,"#52764b");
    rect(-7,5,6,3,"#6c9a5e");

    ctx.fillStyle = "#f6b8c9";

    for(let i=0;i<5;i++) {
      const a = i*Math.PI*2/5;
      ctx.beginPath();
      ctx.arc(Math.cos(a)*5,Math.sin(a)*5,4,0,Math.PI*2);
      ctx.fill();
    }

    ctx.fillStyle = "#f6d77d";
    ctx.beginPath();
    ctx.arc(0,0,3,0,Math.PI*2);
    ctx.fill();
    ctx.restore();
  }

  function drawButterfly(x,y,t) {
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(Math.sin(t)*.16);

    const flap = Math.abs(Math.sin(t*5))*7+3;

    ctx.fillStyle = "#f7b6d2";
    ctx.beginPath();
    ctx.ellipse(-flap/2,-2,flap,6,-.5,0,Math.PI*2);
    ctx.ellipse(flap/2,-2,flap,6,.5,0,Math.PI*2);
    ctx.fill();

    rect(-1,-5,2,12,"#4c2940");

    ctx.strokeStyle = "#4c2940";
    ctx.beginPath();
    ctx.moveTo(-1,-5);
    ctx.lineTo(-4,-10);
    ctx.moveTo(1,-5);
    ctx.lineTo(4,-10);
    ctx.stroke();

    ctx.restore();
  }

  function drawBackground() {
    const theme = worlds[state.world].theme;

    const palettes = {
      forest:["#293c3d","#536b50","#d6b278"],
      chess:["#26243c","#5b4b6c","#b5a2a0"],
      word:["#343047","#74617b","#e2bd9e"],
      music:["#201b2c","#7d344d","#e0a47f"],
      obby:["#243345","#496a83","#e5bb75"],
      castle:["#3a2848","#8e5876","#f0c5a8"]
    };

    const [sky,far,accent] = palettes[theme];
    rect(0,0,W,H,sky);

    for(let i=0;i<8;i++) {
      const xx = ((i*190-camera*.25)%1100)-60;
      rect(xx,120+(i%3)*30,75,5,far);
      rect(xx+20,112+(i%3)*30,40,5,far);
    }

    for(let i=0;i<24;i++) {
      const x = ((i*137-camera*.12)%W+W)%W;
      rect(x,35+(i*47)%180,3,3,"#f5dfb8");
    }

    butterflies.forEach((b,i) => {
      drawButterfly(
        ((b.x+decorTime*b.speed-camera*.28)%(W+100)+W+100)%(W+100)-30,
        b.y+Math.sin(decorTime*1.5+b.phase)*13,
        decorTime+b.phase
      );
    });

    hearts.forEach((h,i) => {
      const x = ((h.x-camera*.18)%W+W)%W;
      drawHeart(x,h.y+Math.sin(decorTime+h.phase)*8,10,"#f2a7c1");
    });

    currentPlatforms().forEach((p,idx) => {
      const px = p.x-camera;

      if(px+p.w < -10 || px > W+10) return;

      drawPlatform(px,p.y,p.w,p.h,p.t,accent);

      if(state.world === 0) {
        for(let f=0;f<Math.max(1,Math.floor(p.w/95));f++) {
          drawFlower(px+25+f*90,p.y-4,0.8);
        }
      }
    });

    const gx = 1600-camera;
    drawGate(gx,278);

    if(!state.starFound) {
      drawStar(805-camera,255,14,"#ffe18a");
    }
  }

  function drawPlatform(x,y,w,h,type,accent) {
    const styles = {
      grass:["#536b50","#8fb77b"],
      log:["#76513e","#c58a58"],
      white:["#c6b9c8","#f2e8ef"],
      black:["#51435f","#a38ba9"],
      book:["#78536d","#e0a7a9"],
      letter:["#d4b58c","#f6e3bf"],
      tape:["#79394f","#d88b9a"],
      vinyl:["#33303e","#b8a0b8"],
      pink:["#b95b86","#f5a9ca"],
      blue:["#4d79a8","#a8d5ef"],
      yellow:["#bd934b","#f4d37c"],
      green:["#4e936d","#a9dfae"],
      stone:["#77647c","#c6a9bf"],
      gold:["#a87943","#f3cf83"]
    };

    const c = styles[type] || ["#536b50",accent];

    rect(x,y,w,h,c[0]);
    rect(x,y,w,8,c[1]);

    if(type === "log") {
      for(let xx=x+18;xx<x+w-10;xx+=42) {
        ctx.strokeStyle = "#4b3028";
        ctx.strokeRect(xx,y+18,25,18);
      }
    }

    if(type === "white" || type === "black") {
      for(let xx=x;xx<x+w;xx+=24) {
        for(let yy=y+8;yy<Math.min(y+45,y+h);yy+=24) {
          rect(xx,yy,12,12,type==="white"?"#776783":"#d2c2d2");
        }
      }
    }

    if(type === "book") {
      rect(x+12,y+18,w-24,5,"#f4d9b9");
      rect(x+12,y+29,w-24,3,"#f4d9b9");
    }

    if(type === "letter") {
      ctx.fillStyle = "#6e4b62";
      ctx.font = "bold 18px Georgia";
      ctx.fillText("A",x+w/2-5,y+38);
    }

    if(type === "tape") {
      rect(x+w/2-19,y+16,38,22,"#e9b5ae");
      rect(x+w/2-12,y+21,9,9,"#473143");
      rect(x+w/2+3,y+21,9,9,"#473143");
    }

    if(type === "vinyl") {
      ctx.fillStyle = "#211d2c";
      ctx.beginPath();
      ctx.arc(x+w/2,y+25,17,0,Math.PI*2);
      ctx.fill();

      ctx.fillStyle = "#e3a0b0";
      ctx.beginPath();
      ctx.arc(x+w/2,y+25,5,0,Math.PI*2);
      ctx.fill();
    }

    if(type==="pink"||type==="blue"||type==="yellow"||type==="green") {
      rect(x+8,y+16,w-16,5,"#ffffff55");
    }

    if(type === "gold") {
      for(let xx=x+20;xx<x+w-10;xx+=45) {
        drawStar(xx,y+25,5,"#fff0bd");
      }
    }
  }

  function drawGate(x,y) {
    rect(x,y,70,112,"#e9c18a");
    rect(x+10,y+12,50,100,"#4b2946");
    rect(x+22,y+27,26,85,"#c56b85");
    rect(x+28,y-13,14,14,"#f6d77d");
  }

  function drawHero() {
    const x = state.x-camera;
    const y = state.y;

    rect(x+5,y+playerH-3,28,4,"#17221e88");

    rect(x+7,y,22,10,"#5c3a2d");
    rect(x+5,y+5,6,15,"#5c3a2d");
    rect(x+26,y+5,5,15,"#5c3a2d");

    rect(x+8,y+8,20,19,"#f0c5a5");
    rect(x+12,y+15,3,3,"#4c83a0");
    rect(x+22,y+15,3,3,"#4c83a0");
    rect(x+14,y+23,9,2,"#795344");

    rect(x+4,y+28,28,25,"#31516a");

    ctx.fillStyle = "#f0e6d9";
    ctx.font = "bold 9px Arial";
    ctx.fillText("W",x+14,y+42);

    rect(x+7,y+51,8,9,"#292436");
    rect(x+22,y+51,8,9,"#292436");
  }

  function drawPrincess(x,y) {
    rect(x+5,y+1,25,12,"#251522");
    rect(x+2,y+9,7,34,"#251522");
    rect(x+27,y+9,7,34,"#251522");
    rect(x+7,y+9,22,20,"#e9b994");

    rect(x+12,y+16,3,3,"#4b302b");
    rect(x+22,y+16,3,3,"#4b302b");
    rect(x+14,y+23,9,2,"#b66e70");

    rect(x+5,y+29,27,28,"#314f70");
    rect(x+8,y+33,21,19,"#d4b38f");
    rect(x+2,y+55,33,16,"#314f70");
    rect(x+2,y+55,33,4,"#d4b38f");
  }

  function draw() {
    drawBackground();
    drawHero();

    if(!state.starFound && Math.abs(state.x-805)<100) {
      ctx.fillStyle = "#fff0ce";
      ctx.font = "14px monospace";
      ctx.fillText("SPACE: COLLECT STAR",state.x-camera-48,state.y-15);
    }

    if(state.x>1480 && !state.quizDone) {
      ctx.fillStyle = "#fff0ce";
      ctx.font = "13px monospace";
      ctx.fillText("ANSWER THE QUESTION FIRST",state.x-camera-75,state.y-15);
    }

    if(state.x>1480 && state.quizDone) {
      ctx.fillStyle = "#fff0ce";
      ctx.font = "14px monospace";
      ctx.fillText("SPACE: OPEN GATE",state.x-camera-38,state.y-15);
    }
  }

  function drawFinalScene() {
    rect(0,0,W,H,"#30233f");
    rect(0,0,W,300,"#30233f");
    rect(0,300,W,180,"#9a5265");

    ctx.fillStyle = "#f7d9a1";
    ctx.beginPath();
    ctx.arc(780,85,38,0,Math.PI*2);
    ctx.fill();

    rect(345,205,270,195,"#d5b5a4");
    rect(315,170,75,230,"#c99f9d");
    rect(570,170,75,230,"#c99f9d");
    rect(300,150,105,28,"#a64d64");
    rect(555,150,105,28,"#a64d64");
    rect(440,120,80,280,"#e1c2ae");
    rect(462,300,38,100,"#533044");

    for(let i=0;i<7;i++) {
      drawFlower(90+i*112,410+(i%2)*12,1.2);
    }

    for(let i=0;i<13;i++) {
      drawHeart(80+i*65,90+(i%3)*38,12,"#f2a7c1");
    }

    butterflies.slice(0,5).forEach((b,i) => {
      drawButterfly(
        120+i*175,
        120+Math.sin(decorTime+i)*18,
        decorTime+i
      );
    });

    drawHeroAt(425,335);
    drawPrincess(510,335);

    ctx.fillStyle = "#fff0dc";
    ctx.textAlign = "center";
    ctx.font = "bold 18px Georgia";
    ctx.fillText("ANTHONY + LAYAN ♥",480,455);
    ctx.textAlign = "left";
  }

  function drawHeroAt(x,y) {
    const oldX = state.x;
    const oldY = state.y;
    const oldCam = camera;

    state.x = x;
    state.y = y;
    camera = 0;

    drawHero();

    state.x = oldX;
    state.y = oldY;
    camera = oldCam;
  }

  function physics(dt) {
    if(
      !state.started ||
      state.finished ||
      !$("modal").classList.contains("hidden") ||
      state.paused
    ) return;

    const k = state.keys;

    const dir =
      (k.ArrowRight||k.d||k.D ? 1 : 0) -
      (k.ArrowLeft||k.a||k.A ? 1 : 0);

    state.vx = dir*3.1;
    state.x = Math.max(0,Math.min(worldWidth-playerW,state.x+state.vx*dt));

    const previousBottom = state.y+playerH;

    state.vy += gravity*dt;
    state.y += state.vy*dt;
    state.onGround = false;

    for(const p of currentPlatforms()) {
      if(
        state.x+playerW>p.x &&
        state.x<p.x+p.w &&
        previousBottom<=p.y+2 &&
        state.y+playerH>=p.y &&
        state.vy>=0
      ) {
        state.y = p.y-playerH;
        state.vy = 0;
        state.onGround = true;
      }
    }

    if(state.y>H+100) {
      state.lives = Math.max(1,state.lives-1);
      $("statusText").textContent = "A little fall! Try that jump again ♥";
      resetPlayer();
      updateHUD();
    }

    camera = Math.max(0,Math.min(worldWidth-W,state.x-300));

    if(state.x>730 && state.x<900 && !state.starFound) {
      state.starFound = true;
      state.stars++;
      state.score += 50;
      $("statusText").textContent = "You found a star! +50 ♥";
      updateHUD();
    }

    if(state.x>1570) {
      state.x = 1570;
    }

    draw();
  }

  function loop(t) {
    if(!state.started) return;

    const dt = Math.min((t-last)/16.67||1,2);
    last = t;
    decorTime += dt*.035;

    if(!state.finished) {
      physics(dt);

      if($("modal").classList.contains("hidden")) {
        draw();
      }
    }

    requestAnimationFrame(loop);
  }

  function jump() {
    if(
      state.started &&
      !state.finished &&
      state.onGround &&
      $("modal").classList.contains("hidden") &&
      !state.paused
    ) {
      state.vy = -11.2;
      state.onGround = false;
    }
  }

  function interact() {
    if(
      !state.started ||
      state.finished ||
      !$("modal").classList.contains("hidden")
    ) return;

    if(Math.abs(state.x-805)<125 && !state.quizDone) {
      if(!state.starFound) {
        state.starFound = true;
        state.stars++;
        state.score += 50;
        updateHUD();
      }

      openQuiz();
      return;
    }

    if(state.x>1480) {
      if(!state.starFound) {
        showMessage(
          "ONE LITTLE STAR…",
          "Collect the glowing star before opening the gate. ♥"
        );
        return;
      }

      if(!state.quizDone) {
        openQuiz();
        return;
      }

      state.score += 100;
      updateHUD();

      if(state.world===5) {
        finish();
      } else {
        nextWorld();
      }

      return;
    }

    showMessage(
      "A NOTE FROM LAYAN",
      "Keep going, birthday boy. Layan is cheering for you from the castle. ♥"
    );
  }

  // SPACE jumps normally, but interacts with a star or gate when nearby.
  function spaceAction() {
    if(
      !state.started ||
      state.finished ||
      state.paused ||
      !$("modal").classList.contains("hidden")
    ) return;

    const nearStar = Math.abs(state.x-805)<125;
    const nearGate = state.x>1480;

    if(nearStar || nearGate) {
      interact();
    } else {
      jump();
    }
  }

  window.addEventListener("keydown",e => {
    if(["ArrowLeft","ArrowRight"," ","ArrowUp"].includes(e.key)) {
      e.preventDefault();
    }

    if(e.key===" ") {
      if(!e.repeat) spaceAction();
    } else if(e.key==="ArrowUp") {
      jump();
    } else if(e.key.toLowerCase()==="p" && state.started) {
      pause();
    }

    state.keys[e.key] = true;
  });

  window.addEventListener("keyup",e => {
    state.keys[e.key] = false;
  });

  function bindHold(id,key) {
    const el = $(id);

    el.addEventListener("pointerdown",e => {
      e.preventDefault();
      state.keys[key] = true;
    });

    ["pointerup","pointerleave","pointercancel"].forEach(ev => {
      el.addEventListener(ev,() => {
        state.keys[key] = false;
      });
    });
  }

  bindHold("leftBtn","ArrowLeft");
  bindHold("rightBtn","ArrowRight");

  $("jumpBtn").addEventListener("click",spaceAction);
  $("startBtn").addEventListener("click",start);

  function loop(t) {
  if (!state.started) return;

  const dt = Math.min((t - last) / 16.67 || 1, 2);
  last = t;
  decorTime += dt * 0.035;

  if (state.finished) {
    drawFinalScene();
  } else {
    physics(dt);
    if ($("modal").classList.contains("hidden")) draw();
  }

  requestAnimationFrame(loop);
}

  $("pauseBtn").addEventListener("click",pause);

  $("resumeBtn").addEventListener("click",() => {
    $("pauseModal").classList.add("hidden");
    state.paused = false;
  });

  updateHUD();
})();
