/* Tanvi Patel portfolio v3 — vanilla JS life:
   rotating words, Pebble, interactive ORDEXA tick demo,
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

  /* ---------- Pebble says hello ---------- */
  var pebbleBtn = document.getElementById("pebbleBtn");
  var pebbleBubble = document.getElementById("pebbleBubble");
  var pebbleLines = [
    "hello, I'm Pebble!",
    "I live in ORDEXA",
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
  /* lines per mood, per heat band: mild 1-3, medium 4-6, spicy 7-8, nuclear 9-10 */
  var roasts = {
    diva: {
      mild: ["Darling, even your mirror asked for a day off — 400 selfies, one angle.",
             "Your entrance is iconic. Your exit? Still loading."],
      medium: ["You call it a 'main character moment'. Everyone else calls it Tuesday.",
               "The spotlight follows you everywhere. Mostly because you keep moving it."],
      spicy: ["Your camera roll is 90% you, 10% screenshots you'll never open. A museum of one.",
              "Drama level: you rehearse arguments in the shower and still lose them."],
      nuclear: ["Breaking news: the main character has been recast. The audience voted with popcorn.",
                "Your ego entered the room five minutes before you did — and it took the best seat."]
    },
    savage: {
      mild: ["Your screen time report sighed. Even your phone wants a break from you.",
             "47 tabs open, and the one you need is playing hide and seek."],
      medium: ["Your to-do list is just a diary of things you'll feel guilty about tomorrow.",
               "You don't procrastinate. You professionally reschedule your own life."],
      spicy: ["Your alarm clock has given up. It now just watches you sleep, disappointed.",
              "Motivation called. It went to voicemail. Again."],
      nuclear: ["Your potential filed a missing-person report. Last seen: 'I'll start Monday.'",
                "Even your shadow left early today. It said the vibes were too unproductive."]
    },
    sigma: {
      mild: ["Grindset update: three hours of motivational videos. The grind remains unstarted.",
             "Silent. Focused. Still on the same level since March."],
      medium: ["You wake at 5 a.m. in your plans. In reality, the plan wakes up without you.",
               "Discipline is your wallpaper. Literally — it's only on the screen."],
      spicy: ["The lone wolf howls at the moon. The moon asked him to get a job.",
              "Your journal has goals. Your calendar has excuses. They don't talk anymore."],
      nuclear: ["Sigma rule #1: never explain. Good, because nobody can explain this routine.",
                "The grindset is a screensaver. Behind it, nothing is running."]
    },
    parents: {
      mild: ["Beta, phone charge karne mein expert, career charge karne mein loading…",
             "Sharma ji's son built an app. You built a 3 a.m. sleep schedule."],
      medium: ["Itna phone chalaya, ab phone tumhe chala raha hai.",
               "Padhai ka plan banaya tha, plan hi padh liya, bas."],
      spicy: ["Result aane par 'paper tough tha' — paper ne bhi yahi kaha tumhare baare mein.",
              "Ghar ka kaam: loading. Dost ki party: instantly ready. Wah beta."],
      nuclear: ["Beta, tumhari degree se zyada tumhara screen time impressive hai.",
                "Humne tumhe bada kiya, tumne sirf data pack bada kiya."]
    },
    pookie: {
      mild: ["Pookie, your biggest win today: finding the charger you were already holding.",
             "You're not lazy, you're in energy-saving mode since 2023."],
      medium: ["Pookie went to get water, came back with snacks, forgot the water. Iconic.",
               "Your blanket has a stronger grip on your life than your goals do."],
      spicy: ["Pookie's five-year plan is a nap with extra steps.",
              "You said 'five more minutes' in 2022. We're still counting."],
      nuclear: ["Pookie, even your teddy bear is asking about your career plans.",
                "Certified cutie, professionally horizontal. The couch has adopted you."]
    },
    iced: {
      mild: ["Cold take: your 'I'll start Monday' just celebrated another birthday.",
             "Zero degrees of effort, somehow still melting under pressure."],
      medium: ["Your enthusiasm has a freezer burn. Thaw pending since last year.",
               "Ice cold replies, ice cold plans. At least you're consistent."],
      spicy: ["Even Antarctica called — your motivation is colder than their winter.",
              "Frozen goals, frozen schedule. The defrost button is right there, bestie."],
      nuclear: ["Absolute zero. Scientists are studying your drive for a new temperature scale.",
                "Your ambition is in deep freeze. Archaeologists will find it perfectly preserved."]
    }
  };
  var roastText = document.getElementById("roastText");
  var roastAgain = document.getElementById("roastAgain");
  var heatRange = document.getElementById("heatRange");
  var heatVal = document.getElementById("heatVal");
  var moodChips = document.querySelectorAll(".mood-chip");
  var currentMood = "diva", lastLine = "", typeTimer = null;

  function heatBand(v) {
    if (v <= 3) return "mild";
    if (v <= 6) return "medium";
    if (v <= 8) return "spicy";
    return "nuclear";
  }
  function heatLabel(v) { return v + "/10 · " + heatBand(v); }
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
    var v = heatRange ? +heatRange.value : 7;
    var list = roasts[currentMood][heatBand(v)];
    var next = list[Math.floor(Math.random() * list.length)];
    if (list.length > 1) {
      var guard = 0;
      while (next === lastLine && guard++ < 10) {
        next = list[Math.floor(Math.random() * list.length)];
      }
    }
    lastLine = next;
    typeRoast(next);
  }
  if (roastText) {
    if (heatRange && heatVal) heatVal.textContent = heatLabel(+heatRange.value);
    serveRoast();
    moodChips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        moodChips.forEach(function (c) { c.classList.remove("is-active"); });
        chip.classList.add("is-active");
        currentMood = chip.getAttribute("data-mood");
        serveRoast();
      });
    });
    if (roastAgain) roastAgain.addEventListener("click", serveRoast);
    if (heatRange && heatVal) {
      var lastBand = heatBand(+heatRange.value);
      heatRange.addEventListener("input", function () {
        var v = +heatRange.value;
        heatVal.textContent = heatLabel(v);
        if (heatBand(v) !== lastBand) { lastBand = heatBand(v); serveRoast(); }
      });
      heatRange.addEventListener("change", serveRoast);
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
