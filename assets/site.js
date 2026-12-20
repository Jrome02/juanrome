// Replays introduction.py: each output line appears while its source line is highlighted.
// Without JS (or with reduced motion) the console simply shows the finished run.
(() => {
  const editor = document.querySelector(".editor");
  if (!editor) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const button = editor.querySelector(".run");
  const label = editor.querySelector(".run-label");
  const consoleEl = editor.querySelector(".console");
  const cmd = editor.querySelector(".cmd");
  const items = [...editor.querySelectorAll(".out li")];
  const exit = editor.querySelector(".exit");
  const lineOf = (n) => editor.querySelector(`.line[data-line="${n}"]`);
  const code = editor.querySelector(".code");
  const expand = editor.querySelector(".expand");

  // On narrow screens the code shows through a short window that follows the running line,
  // so the plain-English output sits right below it instead of a long scroll away.
  const narrow = window.matchMedia("(max-width: 860px)");
  const capped = () => editor.classList.contains("capped");
  const markEnd = () => code.classList.toggle("at-end", code.scrollTop + code.clientHeight >= code.scrollHeight - 2);
  const follow = (line) => {
    if (!capped() || !line) return;
    const max = code.scrollHeight - code.clientHeight;
    const to = Math.min(max, Math.max(0, line.offsetTop - (code.clientHeight - line.offsetHeight) / 2));
    glide(to);
  };
  // a short eased scroll; native smooth scrolling is not reliable on overflow:hidden boxes
  let glideId = 0;
  const glide = (to) => {
    const from = code.scrollTop, id = ++glideId, t0 = performance.now(), dur = reduced ? 0 : 260;
    const step = (now) => {
      if (id !== glideId) return;
      const k = dur ? Math.min(1, (now - t0) / dur) : 1;
      code.scrollTop = from + (to - from) * (1 - Math.pow(1 - k, 3));
      if (k < 1) requestAnimationFrame(step); else markEnd();
    };
    requestAnimationFrame(step);
  };
  const setCap = (on) => {
    editor.classList.toggle("capped", on);
    expand.setAttribute("aria-expanded", String(!on));
    expand.textContent = on ? `Show all ${editor.querySelectorAll(".line").length} lines` : "Show fewer lines";
    if (on) { code.scrollTop = 0; markEnd(); }
  };
  const applyLayout = () => {
    expand.hidden = !narrow.matches;
    setCap(narrow.matches);
  };
  applyLayout();
  narrow.addEventListener("change", applyLayout);
  expand.addEventListener("click", () => setCap(!capped()));
  code.addEventListener("scroll", markEnd, { passive: true });

  const STEP = 520; // ms between printed lines
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  let running = false;

  const reset = () => {
    items.forEach((li) => li.classList.remove("shown"));
    exit.classList.remove("shown");
    editor.querySelectorAll(".line.is-running").forEach((l) => l.classList.remove("is-running"));
  };

  const showAll = () => {
    items.forEach((li) => li.classList.add("shown"));
    exit.classList.add("shown");
  };

  async function run({ announce }) {
    if (running) return;
    running = true;
    button.setAttribute("aria-busy", "true");
    label.textContent = "Running";
    consoleEl.setAttribute("aria-live", announce ? "polite" : "off");
    reset();

    if (reduced) {
      showAll();
    } else {
      cmd.classList.add("cursor");
      await wait(450);
      cmd.classList.remove("cursor");
      let prev = null;
      for (const li of items) {
        const line = lineOf(li.dataset.from);
        prev?.classList.remove("is-running");
        line?.classList.add("is-running");
        follow(line);
        prev = line;
        await wait(STEP * 0.45);
        li.classList.add("shown");
        await wait(STEP * 0.55);
      }
      prev?.classList.remove("is-running");
      exit.classList.add("shown");
    }

    button.removeAttribute("aria-busy");
    label.textContent = "Run again";
    running = false;
  }

  document.documentElement.classList.add("js");
  button.addEventListener("click", () => run({ announce: true }));

  if (reduced) {
    showAll();
    label.textContent = "Run again";
  } else {
    // start when the editor is actually on screen (on phones it sits below the portrait)
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      setTimeout(() => run({ announce: false }), 500);
    }, { threshold: 0.35 });
    io.observe(editor);
  }
})();
