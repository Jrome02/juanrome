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
    setTimeout(() => run({ announce: false }), 700);
  }
})();
