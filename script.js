/* Tanvi Patel portfolio v3 — vanilla JS life:
   rotating words, petals, Pebble, interactive ORDEXA tick demo,
   CookedGPT mood typewriter, reveal-on-scroll, tilt, magnetic buttons. */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- rotating hero words (typewriter) ---------- */
  var phrases = [
    "build live products",
    "design calm interfaces",
    "ship with AI tools",
    "finish what I start"
  ];
  var rotEl = document.getElementById("rotatorWord");
  if (rotEl) {
    if (reduced) {
      rotEl.textContent = phrases[0];
    } else {
      var pi = 0, ci = phrases[0].length, deleting = true;
      rotEl.textContent = phrases[0];
      (function typeLoop() {
        var word = phrases[pi];
        if (deleting) {
          ci--;
          rotEl.textContent = word.slice(0, ci);
          if (ci === 0) {
            deleting = false;
            pi = (pi + 1) % phrases.length;
            setTimeout(typeLoop, 320);
            return;
          }
          setTimeout(typeLoop, 34);
        } else {
          word = phrases[pi];
          ci++;
          rotEl.textContent = word.slice(0, ci);
          if (ci === word.length) {
            deleting = true;
            setTimeout(typeLoop, 2100);
            return;
          }
          setTimeout(typeLoop, 62);
        }
      })();
    }
  }

  /* ---------- falling petals / sparkles ---------- */
  var canvas = document.getElementById("petals");
  if (canvas && !reduced) {
    var ctx = canvas.getContext("2d");
    var W, H, petals = [];
    var COLORS = ["rgba(244,184,193,", "rgba(159,190,169,", "rgba(251,227,194,", "rgba(217,138,150,"];
    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);
    var COUNT = Math.min(42, Math.floor(window.innerWidth / 34));
    for (var i = 0; i < COUNT; i++) {
      petals.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 2.2 + Math.random() * 4.2,
        vy: 0.25 + Math.random() * 0.55,
        sway: Math.random() * Math.PI * 2,
        swaySpeed: 0.004 + Math.random() * 0.01,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.02,
        color: COLORS[i % COLORS.length],
        alpha: 0.35 + Math.random() * 0.4,
        petal: Math.random() > 0.45
      });
    }
    (function drawPetals() {
      ctx.clearRect(0, 0, W, H);
      for (var j = 0; j < petals.length; j++) {
        var p = petals[j];
        p.y += p.vy;
        p.sway += p.swaySpeed;
        p.x += Math.sin(p.sway) * 0.55;
        p.rot += p.vr;
        if (p.y > H + 16) { p.y = -16; p.x = Math.random() * W; }
        if (p.x > W + 16) p.x = -16;
        if (p.x < -16) p.x = W + 16;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color + p.alpha + ")";
        ctx.beginPath();
        if (p.petal) {
          ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);
        } else {
          ctx.arc(0, 0, p.r * 0.5, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.restore();
      }
      requestAnimationFrame(drawPetals);
    })();
  }

  /* ---------- Pebble says hello ---------- */
  var pebbleBtn = document.getElementById("pebbleBtn");
  var pebbleBubble = document.getElementById("pebbleBubble");
  var pebbleLines = [
    "hello, I'm Pebble!",
    "I live in ORDEXA ✿",
    "tick a task below!",
    "Tanvi built me live",
    "everything in its place"
  ];
  var pebbleIdx = 0, pebbleTimer = null;
  if (pebbleBtn) {
    pebbleBtn.addEventListener("click", function () {
      pebbleBubble.textContent = pebbleLines[pebbleIdx % pebbleLines.length];
      pebbleIdx++;
      pebbleBtn.classList.remove("happy");
      void pebbleBtn.offsetWidth; /* restart hop animation */
      pebbleBtn.classList.add("happy");
      clearTimeout(pebbleTimer);
      pebbleTimer = setTimeout(function () {
        pebbleBtn.classList.remove("happy");
      }, 2600);
    });
  }

  /* ---------- ORDEXA mini demo: satisfying tick ---------- */
  var ordexaDemo = document.getElementById("ordexaDemo");
  if (ordexaDemo) {
    var tasks = ordexaDemo.querySelectorAll(".mini-task");
    var bar = document.getElementById("ordexaBar");
    var count = document.getElementById("ordexaCount");
    var msg = document.getElementById("ordexaMsg");
    var msgs = [
      "a calm place for the whole year",
      "one down — Pebble noticed",
      "almost there, steady now",
      "all done for today ✓"
    ];
    function updateOrdexa() {
      var done = ordexaDemo.querySelectorAll(".mini-task.done").length;
      bar.style.width = (done / tasks.length) * 100 + "%";
      count.textContent = done + " of " + tasks.length + " done";
      msg.textContent = msgs[done];
      ordexaDemo.classList.toggle("celebrate", done === tasks.length);
    }
    tasks.forEach(function (task) {
      task.addEventListener("click", function () {
        task.classList.toggle("done");
        updateOrdexa();
      });
    });
    /* gentle auto-demo once, so visitors see it move */
    if (!reduced && "IntersectionObserver" in window) {
      var demoSeen = false;
      var demoIO = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting && !demoSeen) {
          demoSeen = true;
          setTimeout(function () {
            if (!tasks[0].classList.contains("done")) {
              tasks[0].classList.add("done");
              updateOrdexa();
            }
          }, 700);
          demoIO.disconnect();
        }
      }, { threshold: 0.45 });
      demoIO.observe(ordexaDemo);
    }
  }

  /* ---------- CookedGPT mini demo: mood + heat typewriter ---------- */
  var roasts = {
    diva: [
      "Darling, your camera roll has 400 selfies and somehow every single one is the same angle.",
      "You call it a 'main character moment'. Everyone else calls it Tuesday."
    ],
    savage: [
      "Your screen time report filed a complaint. Even your phone needs a break from you.",
      "You have 47 tabs open and zero of them is the thing you actually needed."
    ],
    sigma: [
      "Grindset update: you watched motivational videos for three hours. The grind remains unstarted.",
      "Silent. Focused. Still on the same level since March."
    ],
    parents: [
      "Beta, Sharma ji's son built an app. You built a sleep schedule of 3 a.m. to noon.",
      "Phone charge karne mein expert, career charge karne mein loading…"
    ],
    pookie: [
      "Pookie, your biggest achievement today was finding the charger you were already holding.",
      "You are not lazy, you are just in energy-saving mode since 2023."
    ],
    iced: [
      "Cold take: your 'I'll start Monday' has celebrated three birthdays.",
      "Zero degrees of effort, and somehow still melting under pressure."
    ]
  };
  var roastText = document.getElementById("roastText");
  var roastAgain = document.getElementById("roastAgain");
  var heatRange = document.getElementById("heatRange");
  var heatVal = document.getElementById("heatVal");
  var moodChips = document.querySelectorAll(".mood-chip");
  var currentMood = "diva", roastIdx = {}, typeTimer = null;

  function heatLabel(v) {
    if (v <= 3) return v + "/10 · mild";
    if (v <= 6) return v + "/10 · medium";
    if (v <= 8) return v + "/10 · spicy";
    return v + "/10 · nuclear";
  }
  function typeRoast(text) {
    clearInterval(typeTimer);
    if (reduced) { roastText.textContent = text; return; }
    var i = 0;
    roastText.textContent = "";
    typeTimer = setInterval(function () {
      i++;
      roastText.textContent = text.slice(0, i);
      if (i >= text.length) clearInterval(typeTimer);
    }, 22);
  }
  function serveRoast() {
    var list = roasts[currentMood];
    roastIdx[currentMood] = ((roastIdx[currentMood] || 0) + 1) % list.length;
    typeRoast(list[roastIdx[currentMood]]);
  }
  if (roastText) {
    roastIdx[currentMood] = 0;
    typeRoast(roasts[currentMood][0]);
    moodChips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        moodChips.forEach(function (c) { c.classList.remove("is-active"); });
        chip.classList.add("is-active");
        currentMood = chip.getAttribute("data-mood");
        roastIdx[currentMood] = -1;
        serveRoast();
      });
    });
    if (roastAgain) roastAgain.addEventListener("click", serveRoast);
    if (heatRange && heatVal) {
      heatVal.textContent = heatLabel(+heatRange.value);
      heatRange.addEventListener("input", function () {
        heatVal.textContent = heatLabel(+heatRange.value);
      });
    }
  }

  /* ---------- reveal on scroll + skill chips stagger ---------- */
  var chipsBox = document.querySelector(".chips");
  if (chipsBox) {
    chipsBox.querySelectorAll("span").forEach(function (chip, i) {
      chip.style.setProperty("--i", i);
    });
  }
  if ("IntersectionObserver" in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- animated stat counters ---------- */
  var counters = document.querySelectorAll("[data-count]");
  counters.forEach(function (el) {
    var target = +el.getAttribute("data-count");
    if (reduced) { el.textContent = target; return; }
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / 1100, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    setTimeout(function () { requestAnimationFrame(step); }, 650);
  });

  /* ---------- desktop card tilt + magnetic buttons ---------- */
  if (finePointer && !reduced) {
    document.querySelectorAll(".tilt").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform =
          "perspective(1100px) rotateY(" + (x * 3.2) + "deg) rotateX(" + (-y * 3.2) + "deg) translateY(-3px)";
      });
      card.addEventListener("pointerleave", function () {
        card.style.transform = "";
      });
    });
    document.querySelectorAll(".magnetic").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2;
        var y = e.clientY - r.top - r.height / 2;
        btn.style.transform = "translate(" + x * 0.14 + "px," + (y * 0.22 - 3) + "px)";
      });
      btn.addEventListener("pointerleave", function () {
        btn.style.transform = "";
      });
    });
  }
})();
