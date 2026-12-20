// /experience: the career drawn as a transit map. Data comes from /assets/cv.js.
(() => {
  const { jobs, education, projects, skills, languages, interests, certifications } = CV;
  const { esc, range } = CVUtil;
  const J = Object.fromEntries(jobs.map((j) => [j.id, j]));
  const E = Object.fromEntries(education.map((e) => [e.id, e]));
  const P = Object.fromEntries(projects.map((p) => [p.id, p]));
  const lane = { cloud: 0, build: 1, research: 2, homelab: 3 };
  const col = { cloud: "var(--cloud)", build: "var(--build)", research: "var(--research)", homelab: "var(--homelab)" };
  const letter = { cloud: "C", build: "B", research: "R", homelab: "H" };

  // t: position along time (ordinal, unique per station). pos: label side on wide screens
  const S = {
    eng:     { t: 0,    line: "research", name: "Electronic Engineering", d: "2019", src: E.bsc, pos: "s" },
    gira:    { t: 2.2,  line: "research", name: "GIRA research lead", d: "2022", src: J.gira, pos: "n" },
    paper:   { t: 3.2,  line: "research", name: "Paper: speed from blur", d: "2023", src: P.blur, pos: "s", xfer: ["build"] },
    free:    { t: 4.2,  line: "build", name: "Freelance", d: "May 2023", src: J.freelance, pos: "n" },
    bsc:     { t: 5,    line: "research", name: "BSc, Summa Cum Laude", d: "Dec 2023", src: E.bsc, pos: "s" },
    vdev:    { t: 6,    line: "build", name: "Voxvit, Developer", d: "May 2024", src: J["voxvit-dev"], pos: "s" },
    vlead:   { t: 7,    line: "build", name: "Voxvit, Tech Lead", d: "Dec 2024", src: J["voxvit-lead"], pos: "n" },
    msc:     { t: 7.9,  line: "research", name: "MSc, AI & Data Science", d: "Feb 2025", src: E.msc, pos: "s" },
    thesis:  { t: 8.9,  line: "research", name: "Thesis: COLCAP", d: "2025–", src: P.thesis, pos: "n", xfer: ["homelab"] },
    vcor:    { t: 9.7,  line: "cloud", name: "Voxvit × Corona", d: "Nov 2025", src: J["voxvit-corona"], pos: "n", anchor: "end", xfer: ["build"] },
    billing: { t: 10.6, line: "cloud", name: "Billing in 30 min", d: "2026", src: J["voxvit-corona"], only: [0, 1], pos: "s" },
    dbx:     { t: 11.4, line: "cloud", name: "−$2,000 a month", d: "2026", src: J["voxvit-corona"], only: [2, 5], pos: "n" },
    corona:  { t: 12.3, line: "cloud", name: "Organización Corona", d: "Aug 2026", src: J.corona, pos: "s" },
    minipc:  { t: 13, line: "homelab", name: "The mini PC", d: "Nov 2026", src: P.homelab, pos: "s" },
    finops:  { t: 13.9, line: "cloud", name: "Cost platform", d: "2026", src: P.finops, pos: "n", here: true },
    site:    { t: 14.8, line: "homelab", name: "juanrome.com", d: "Dec 2026", src: P.portfolio, pos: "n" },
  };
  // routes: ordered station ids; a transfer station from another line can start a route
  const routes = [
    { line: "research", stops: ["eng", "gira", "paper", "bsc", "msc", "thesis"], future: true },
    { line: "build", stops: ["paper", "free", "vdev", "vlead", "vcor"] },
    { line: "cloud", stops: ["vcor", "billing", "dbx", "corona", "finops"] },
    { line: "homelab", stops: ["thesis", "minipc", "site"], future: true, early: true },
  ];
  // the journey the train rides, in order
  const journey = ["eng", "gira", "paper", "free", "vdev", "vlead", "vcor", "billing", "dbx", "corona", "finops"];
  const years = [["2019", 0], ["2022", 2.2], ["2023", 3.7], ["2024", 6], ["2025", 8.2], ["2026", 11]];

  const svg = document.querySelector(".map svg");
  const card = document.querySelector(".card");
  const ids = Object.keys(S);

  function layout() {
    const vertical = matchMedia("(max-width: 760px)").matches;
    const W = svg.getBoundingClientRect().width; // the svg itself, so 1 unit = 1px and the reserved height matches
    const tMax = 15.6;
    let pt, w, h;
    if (!vertical) {
      const sx = (W - 40) / tMax, sy = 108, ox = 30, oy = 70;
      pt = (id, ln = S[id].line) => [ox + S[id].t * sx, oy + lane[ln] * sy];
      w = W; h = oy + sy * 3 + 90;
    } else {
      const sy = 74, sx = 30, ox = 52, oy = 40;
      pt = (id, ln = S[id].line) => [ox + lane[ln] * sx, oy + S[id].t * sy];
      w = W; h = oy + tMax * sy + 20;
    }
    return { vertical, pt, w, h };
  }

  // octilinear segment: straight, then a 45° jog into the next point
  function seg(a, b, vertical, early) {
    const [x1, y1] = a, [x2, y2] = b;
    if (!vertical) {
      if (y1 === y2) return `L${x2},${y2}`;
      const d = Math.abs(y2 - y1);
      if (early) return x1 + d < x2 ? `L${x1 + d},${y2} L${x2},${y2}` : `L${x2},${y2}`;
      const mx = x2 - d;
      return mx > x1 ? `L${mx},${y1} L${x2},${y2}` : `L${x2},${y2}`;
    } else {
      if (x1 === x2) return `L${x2},${y2}`;
      const d = Math.abs(x2 - x1);
      if (early) return y1 + d < y2 ? `L${x2},${y1 + d} L${x2},${y2}` : `L${x2},${y2}`;
      const my = y2 - d;
      return my > y1 ? `L${x1},${my} L${x2},${y2}` : `L${x2},${y2}`;
    }
  }
  function routePath(r, L) {
    const pts = r.stops.map((id, i) => {
      // a route that starts at another line's station leaves from that station's own position
      const ln = i === 0 && S[id].line !== r.line ? S[id].line : (i === r.stops.length - 1 && S[id].line !== r.line ? S[id].line : r.line);
      return L.pt(id, ln);
    });
    return pts.reduce((d, p, i) => (i ? d + " " + seg(pts[i - 1], p, L.vertical, r.early && i === 1) : `M${p[0]},${p[1]}`), "");
  }

  let selected = null;
  function draw() {
    const L = layout();
    svg.setAttribute("viewBox", `0 0 ${L.w} ${L.h}`);
    const out = [];
    // year guides
    years.forEach(([y, t]) => {
      if (!L.vertical) {
        const x = L.pt("eng")[0] + (t * (L.pt("site")[0] - L.pt("eng")[0])) / S.site.t;
        out.push(`<line class="yr-line" x1="${x}" y1="20" x2="${x}" y2="${L.h - 30}"/><text class="yr" x="${x}" y="${L.h - 10}" text-anchor="middle">${y}</text>`);
      } else {
        const y0 = L.pt("eng")[1] + (t * (L.pt("site")[1] - L.pt("eng")[1])) / S.site.t;
        out.push(`<text class="yr" x="0" y="${y0 - 16}">${y}</text>`);
      }
    });
    // routes
    routes.forEach((r) => {
      out.push(`<path class="route" d="${routePath(r, L)}" stroke="${col[r.line]}"/>`);
      if (r.future) {
        const last = r.stops[r.stops.length - 1];
        const [x, y] = L.pt(last, r.line === S[last].line ? r.line : S[last].line);
        const end = L.vertical ? [x, y + 54] : [x + 60, y];
        out.push(`<path class="route future" d="M${x},${y} L${end[0]},${end[1]}" stroke="${col[r.line]}"/>`);
      }
    });
    // stations
    ids.forEach((id) => {
      const s = S[id], [x, y] = L.pt(id);
            const stop = s.xfer
        ? `<circle class="stop" cx="${x}" cy="${y}" r="13"/><circle cx="${x}" cy="${y}" r="5" fill="var(--ink)"/>`
        : `<circle class="stop" cx="${x}" cy="${y}" r="9"/>`;
      let label;
      if (!L.vertical) {
        const r = s.xfer ? 13 : 9;
        const ly = s.pos === "n" ? y - r - 25 : y + r + 21;
        const anchor = s.anchor || (s.t === 0 ? "start" : "middle");
        const lx = anchor === "start" ? x - 12 : anchor === "end" ? x - r - 6 : x;
        label = `<text class="lbl" x="${lx}" y="${ly}" text-anchor="${anchor}">${esc(s.name)}<tspan class="d" x="${lx}" dy="16">${esc(s.d)}</tspan></text>`;
      } else {
        const lx = 52 + 3 * 30 + 30;
        const sx = x + (s.xfer ? 16 : 12);
        label = `<line class="leader" x1="${sx}" y1="${y}" x2="${lx - 6}" y2="${y}"/><text class="lbl" x="${lx}" y="${y - 2}">${esc(s.name)}<tspan class="d" x="${lx}" dy="16">${esc(s.d)}</tspan></text>`;
      }
      const here = s.here
        ? (!L.vertical
          ? `<circle class="pulse" cx="${x}" cy="${y}" r="14"/><rect class="here-bg" x="${x + 16}" y="${y - 12}" width="96" height="24" rx="12"/><text class="here" x="${x + 64}" y="${y + 4.5}" text-anchor="middle">YOU ARE HERE</text>`
          : `<circle class="pulse" cx="${x}" cy="${y}" r="14"/>`)
        : "";
      out.push(`<g class="st${s.xfer ? " xfer" : ""}" data-id="${id}" tabindex="0" role="button" aria-pressed="${id === selected}">
        <circle class="halo" cx="${x}" cy="${y}" r="24"/>${here}${stop}${label}</g>`);
    });
    // the train
    // each station sits on its own line, and transfers use the same 45° jogs as the routes
    const pts = journey.map((id) => L.pt(id));
    const trainPath = pts.reduce((d, p, i) => (i ? d + " " + seg(pts[i - 1], p, L.vertical) : `M${p[0]},${p[1]}`), "");
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches && !draw.ran) {
      out.push(`<path id="trk" d="${trainPath}" fill="none" stroke="none"/>
        <g class="train"><rect x="-13" y="-6" width="26" height="12" rx="6"/>
        <animateMotion dur="5.5s" begin=".4s" fill="freeze" rotate="auto" keyPoints="0;1" keyTimes="0;1" calcMode="linear"><mpath href="#trk"/></animateMotion></g>`);
      draw.ran = true;
    }
    svg.innerHTML = out.join("");
  }

  const stateLine = (s) => s.src.start ? range(s.src.start, s.src.end) : s.src.year;
  function show(id) {
    selected = id;
    svg.querySelectorAll(".st").forEach((g) => g.setAttribute("aria-pressed", g.dataset.id === id));
    const s = S[id], src = s.src;
    const title = src.role || src.degree || src.name;
    const org = src.org || src.school || src.kind;
    const lines = s.only ? s.only.map((k) => src.highlights[k]) : (src.highlights || src.approach || src.notes || []);
    const facts = [...(src.metrics || []).map((m) => m.value ? `${m.value} ${m.unit}` : `${m.label}: ${m.before} → ${m.after}`), ...(src.facts || []).map((f) => `${f.k}: ${f.v}`)];
    card.style.borderColor = col[s.line];
    card.innerHTML = `
      <span class="roundel" style="--c:${col[s.line]}" aria-hidden="true">${letter[s.line]}</span>
      <span class="kick">${esc(s.name)}, ${esc(stateLine(s))}</span>
      <h2>${esc(title)}</h2>
      <p class="sub">${esc(org)}</p>
      <div class="body">
        ${src.summary || src.tagline ? `<p>${esc(src.summary || src.tagline)}</p>` : ""}
        <ul>${lines.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
        ${facts.length ? `<ul class="facts">${facts.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
      </div>`;
  }
  svg.addEventListener("click", (e) => { const g = e.target.closest(".st"); if (g) { show(g.dataset.id); if (matchMedia("(max-width: 760px)").matches) card.scrollIntoView({ behavior: "smooth", block: "nearest" }); } });
  svg.addEventListener("keydown", (e) => { const g = e.target.closest(".st"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); show(g.dataset.id); } });

  draw(); show("finops");
  document.querySelector(".extras").innerHTML = `
    <div><h2>Languages</h2><p>${languages.map((l) => `${esc(l.name)} (${esc(l.level)})`).join(", ")}</p></div>
    <div><h2>Certification</h2><p>${esc(certifications[0])}</p></div>
    <div><h2>How I work</h2><p>${skills.map(esc).join(", ")}</p></div>
    <div><h2>Outside work</h2><p>${interests.map(esc).join(", ")}</p></div>`;
  let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => { draw(); show(selected); }, 120); });
})();
