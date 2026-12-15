const PROJECTS = [
  {
    name: "DynamicIsland",
    file: "DynamicIsland.swift",
    categories: ["macos"],
    featured: true,
    badge: "509 KB · v1.0.0",
    banner: "./assets/DynamicIsland-social-preview.png",
    description:
      "Native Dynamic Island for notched MacBooks in pure Swift — real-time Core Audio FFT equalizer, Liquid Glass lock-screen player, volume/brightness HUD, AirDrop file shelf & AirPods popup.",
    stack: ["Swift 6", "SwiftUI", "AppKit", "Core Audio FFT", "Objective-C"],
    repoUrl: "https://github.com/Kryzentop/DynamicIsland",
    releaseUrl: "https://github.com/Kryzentop/DynamicIsland/releases/latest",
    installCmd: "brew install --cask --no-quarantine Kryzentop/tap/dynamic-island",
  },
  {
    name: "WhisperKey",
    file: "WhisperKey.swift",
    categories: ["macos", "ai-cli"],
    badge: "316 KB · v1.0.0",
    banner: "./assets/WhisperKey-social-preview.png",
    description:
      "100% local push-to-talk voice dictation for macOS. Floating frosted waveform HUD, strictly on-device Apple Speech recognition, optional whisper.cpp backend & auto-paste.",
    stack: ["Swift 6", "Speech", "AVAudioEngine", "whisper.cpp", "Zero Cloud"],
    repoUrl: "https://github.com/Kryzentop/WhisperKey",
    releaseUrl: "https://github.com/Kryzentop/WhisperKey/releases/latest",
    installCmd: "brew install --cask --no-quarantine Kryzentop/tap/whisperkey",
  },
  {
    name: "AirBridge",
    file: "AirBridge.swift",
    categories: ["macos"],
    badge: "233 KB · v1.0.0",
    banner: "./assets/AirBridge-social-preview.png",
    description:
      "Universal local-network AirDrop alternative between macOS, Android, Windows, Linux & iOS — instant QR code sharing, optional 4-digit PIN lock & offline dark Web UI.",
    stack: ["Swift 6", "Network.framework", "CoreImage QR", "Offline Web UI"],
    repoUrl: "https://github.com/Kryzentop/AirBridge",
    releaseUrl: "https://github.com/Kryzentop/AirBridge/releases/latest",
    installCmd: "brew install --cask --no-quarantine Kryzentop/tap/airbridge",
  },
  {
    name: "ClipSync",
    file: "ClipSync.ts",
    categories: ["macos", "fullstack"],
    badge: "E2EE · v1.0.0",
    banner: "./assets/ClipSync-social-preview.png",
    description:
      "Zero-knowledge end-to-end encrypted (PBKDF2 + AES-256-GCM) clipboard & dev snippets platform — Node.js REST API, Web Crypto UI & native 151 KB macOS menu-bar client.",
    stack: ["Swift 6", "TypeScript", "Node.js", "AES-256-GCM", "Docker"],
    repoUrl: "https://github.com/Kryzentop/ClipSync",
    releaseUrl: "https://github.com/Kryzentop/ClipSync/releases/latest",
    installCmd: "brew install --cask --no-quarantine Kryzentop/tap/clipsync",
  },
  {
    name: "PulseWatch",
    file: "PulseWatch.tsx",
    categories: ["fullstack"],
    badge: "Next.js · Docker",
    banner: "./assets/PulseWatch-social-preview.png",
    description:
      "Self-hostable API uptime monitor & public status page with real-time SVG latency sparklines, rolling uptime strips, incident history & Discord/Slack webhook alerts.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Webhooks", "Docker"],
    repoUrl: "https://github.com/Kryzentop/PulseWatch",
    releaseUrl: null,
    installCmd: "git clone https://github.com/Kryzentop/PulseWatch.git && cd PulseWatch && docker compose up -d",
  },
  {
    name: "ScreenMind",
    file: "ScreenMind.py",
    categories: ["ai-cli"],
    badge: "Python · Vision OCR",
    banner: "./assets/ScreenMind-social-preview.png",
    description:
      "Local-first AI & Apple Vision OCR personal memory engine indexing notes, code, PDFs & screenshots into SQLite FTS5 with hybrid BM25/TF-IDF search and Ollama RAG.",
    stack: ["Python", "SQLite FTS5", "Apple Vision", "Ollama RAG", "Zero Deps"],
    repoUrl: "https://github.com/Kryzentop/ScreenMind",
    releaseUrl: null,
    installCmd: "git clone https://github.com/Kryzentop/ScreenMind.git && cd ScreenMind && python3 -m screenmind --help",
  },
  {
    name: "ShipCLI",
    file: "ShipCLI.ts",
    categories: ["ai-cli"],
    badge: "0 Runtime Deps",
    banner: "./assets/ShipCLI-social-preview.png",
    description:
      "Fast TypeScript Git CLI that audits diffs for leaked secrets & high-entropy tokens, generates conventional commits, builds semantic changelogs & drafts Pull Requests.",
    stack: ["TypeScript", "Node.js", "Git", "Security Scanner", "CLI"],
    repoUrl: "https://github.com/Kryzentop/ShipCLI",
    releaseUrl: null,
    installCmd: "git clone https://github.com/Kryzentop/ShipCLI.git && cd ShipCLI && npm ci && npm run build",
  },
];

const starsMap = {};
let activeFilter = "all";

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 2200);
}

// 1. Sidebar File Tree
function renderSidebarTree() {
  const tree = document.getElementById("sidebar-tree");
  tree.innerHTML = PROJECTS.map(
    (p) =>
      `<a class="tree-item" href="#card-${p.name}"><span class="ti-icon t-muted">·</span> ${p.file}</a>`
  ).join("");
}

// 2. Projects Bento Grid
function renderProjects() {
  const grid = document.getElementById("projects-grid");
  const filtered =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeFilter));

  grid.innerHTML = filtered
    .map((p) => {
      const stars = typeof starsMap[p.name] === "number" ? `★ ${starsMap[p.name]}` : "";
      const isFeatured = activeFilter === "all" && p.featured;
      const releaseBtn = p.releaseUrl
        ? `<a class="card-btn release" href="${p.releaseUrl}" target="_blank" rel="noreferrer">↓ v1.0.0</a>`
        : "";
      return `
        <article id="card-${p.name}" class="project-card spotlight-card ${isFeatured ? "featured" : ""}">
          <a class="project-banner-wrap" href="${p.repoUrl}" target="_blank" rel="noreferrer" aria-label="${p.name} repository">
            <img class="project-banner" src="${p.banner}" alt="${p.name} preview banner" loading="lazy" />
          </a>
          <div class="project-content">
            <div class="project-top">
              <h3 class="project-title">
                <a href="${p.repoUrl}" target="_blank" rel="noreferrer">${p.name}</a>
              </h3>
              <span class="project-badge">${p.badge}</span>
            </div>
            <p class="project-desc">${p.description}</p>
            <div class="pill-list">
              ${p.stack.map((s) => `<span>${s}</span>`).join("")}
            </div>
            <div class="project-actions">
              <a class="card-btn" href="${p.repoUrl}" target="_blank" rel="noreferrer">GitHub ↗</a>
              ${releaseBtn}
              <button class="card-btn" type="button" data-copy="${p.installCmd.replace(/"/g, "&quot;")}">Copy CLI</button>
              <span class="star-pill">${stars}</span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      try {
        await navigator.clipboard.writeText(text);
        showToast("Copied clone/build command");
      } catch {
        showToast(text);
      }
    });
  });
  attachSpotlightListeners();
}

// 3. Filters
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeFilter = btn.dataset.filter;
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects();
  });
});

// 4. Theme Toggle
const rootEl = document.documentElement;
const themeBtn = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

function applyTheme(theme) {
  rootEl.setAttribute("data-theme", theme);
  themeIcon.textContent = theme === "dark" ? "☀" : "☾";
  try {
    localStorage.setItem("kryzentop-theme", theme);
  } catch {}
}

const savedTheme = (() => {
  try {
    return localStorage.getItem("kryzentop-theme");
  } catch {
    return null;
  }
})();
applyTheme(savedTheme === "light" ? "light" : "dark");
themeBtn.addEventListener("click", () => {
  applyTheme(rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

// 5. Live Clock
function updateClock() {
  const el = document.getElementById("live-clock");
  if (!el) return;
  const now = new Date();
  el.textContent = now.toLocaleTimeString("en-GB", { hour12: false });
}
updateClock();
setInterval(updateClock, 1000);

// 6. Interactive Dynamic Island Pill + Mini FFT Canvas
const islandBtn = document.getElementById("dynamic-island");
function toggleIsland() {
  if (!islandBtn) return;
  const isOpen = islandBtn.classList.toggle("open");
  islandBtn.setAttribute("aria-expanded", String(isOpen));
}
if (islandBtn) {
  islandBtn.addEventListener("click", toggleIsland);
}

// 7. Mini Contribution Heatmap
(function buildHeatmap() {
  const wrap = document.getElementById("mini-heatmap");
  if (!wrap) return;
  const levels = [0,0,1,0,1,2,1,0,0,1,2,3,2,4,3,2, 0,1,0,0,2,1,2,1,1,2,3,4,3,4,4,3, 0,0,1,1,0,2,3,2,2,3,4,3,4,4,3,4, 1,0,0,1,2,2,3,3,2,4,3,4,3,2,4,3];
  wrap.innerHTML = levels.map((l) => `<span class="${l ? "l" + l : ""}"></span>`).join("");
})();

// 8. Animated Telemetry Wave + Dynamic Island FFT + Ambient Particles
(function startAnimations() {
  const waveCanvas = document.getElementById("wave-canvas");
  const wCtx = waveCanvas ? waveCanvas.getContext("2d") : null;
  const fftCanvas = document.getElementById("island-fft");
  const fCtx = fftCanvas ? fftCanvas.getContext("2d") : null;
  const ambCanvas = document.getElementById("ambient-canvas");
  const aCtx = ambCanvas ? ambCanvas.getContext("2d") : null;

  let particles = [];
  function resizeAmbient() {
    if (!ambCanvas) return;
    ambCanvas.width = window.innerWidth;
    ambCanvas.height = window.innerHeight;
    particles = Array.from({ length: 38 }, () => ({
      x: Math.random() * ambCanvas.width,
      y: Math.random() * ambCanvas.height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.6 + 0.7,
    }));
  }
  resizeAmbient();
  window.addEventListener("resize", resizeAmbient);

  let t = 0;
  function tick() {
    t += 0.045;

    // Right-rail live audio/latency wave
    if (wCtx) {
      const w = waveCanvas.width;
      const h = waveCanvas.height;
      wCtx.clearRect(0, 0, w, h);
      const bars = 28;
      const gap = w / bars;
      for (let i = 0; i < bars; i++) {
        const amp =
          0.25 +
          0.35 * Math.sin(t * 1.4 + i * 0.42) +
          0.25 * Math.cos(t * 2.1 - i * 0.28);
        const bh = Math.max(6, Math.abs(amp) * (h - 16));
        const x = i * gap + 2;
        const y = (h - bh) / 2;
        const grad = wCtx.createLinearGradient(0, y, 0, y + bh);
        grad.addColorStop(0, "#79c0ff");
        grad.addColorStop(0.5, "#d2a8ff");
        grad.addColorStop(1, "#3fb950");
        wCtx.fillStyle = grad;
        wCtx.beginPath();
        wCtx.roundRect(x, y, Math.max(3, gap - 4), bh, 3);
        wCtx.fill();
      }
    }

    // Island FFT mini visualizer
    if (fCtx) {
      const w = fftCanvas.width;
      const h = fftCanvas.height;
      fCtx.clearRect(0, 0, w, h);
      const count = 12;
      const step = w / count;
      for (let i = 0; i < count; i++) {
        const val = 0.25 + 0.65 * Math.abs(Math.sin(t * 2.3 + i * 0.65));
        const bh = Math.max(4, val * (h - 4));
        fCtx.fillStyle = i % 2 === 0 ? "#ffa657" : "#ff7b72";
        fCtx.beginPath();
        fCtx.roundRect(i * step + 1, h - bh, step - 2.5, bh, 2);
        fCtx.fill();
      }
    }

    // Subtle ambient particle network
    if (aCtx && ambCanvas) {
      const w = ambCanvas.width;
      const h = ambCanvas.height;
      aCtx.clearRect(0, 0, w, h);
      const isLight = rootEl.getAttribute("data-theme") === "light";
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x = (p.x + p.vx + w) % w;
        p.y = (p.y + p.vy + h) % h;
        aCtx.fillStyle = isLight ? "rgba(9,105,218,0.22)" : "rgba(121,192,255,0.34)";
        aCtx.beginPath();
        aCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        aCtx.fill();
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = dx * dx + dy * dy;
          if (dist < 17000) {
            aCtx.strokeStyle = isLight
              ? `rgba(9,105,218,${0.08 * (1 - dist / 17000)})`
              : `rgba(121,192,255,${0.12 * (1 - dist / 17000)})`;
            aCtx.beginPath();
            aCtx.moveTo(p.x, p.y);
            aCtx.lineTo(q.x, q.y);
            aCtx.stroke();
          }
        }
      }
    }

    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

// 9. Cursor Spotlight + Card Hover Glow
const cursorGlow = document.getElementById("cursor-glow");
window.addEventListener(
  "pointermove",
  (e) => {
    if (cursorGlow) {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    }
  },
  { passive: true }
);

function attachSpotlightListeners() {
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    if (card.dataset.spotBound) return;
    card.dataset.spotBound = "1";
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
}

// 10. Interactive Terminal
const termOut = document.getElementById("terminal-output");
const termForm = document.getElementById("terminal-form");
const termInput = document.getElementById("terminal-input");

function appendTerminal(cmd, response) {
  const line = document.createElement("div");
  line.className = "term-line";
  line.innerHTML = `<span class="t-arrow">❯</span> <span class="t-cmd"></span>`;
  line.querySelector(".t-cmd").textContent = cmd;
  termOut.appendChild(line);

  if (response) {
    const resp = document.createElement("div");
    resp.className = "term-resp";
    resp.textContent = response;
    termOut.appendChild(resp);
  }
  termOut.scrollTop = termOut.scrollHeight;
}

function runCommand(raw) {
  const cmd = raw.trim();
  if (!cmd) return;
  const lower = cmd.toLowerCase();

  if (lower === "clear") {
    termOut.innerHTML = "";
    return;
  }
  if (lower === "help") {
    appendTerminal(
      cmd,
      "Commands: help, whoami, ls, brew, stack, releases, island, theme, matrix, open <project>, clear"
    );
    return;
  }
  if (lower === "brew") {
    appendTerminal(
      cmd,
      "brew tap Kryzentop/tap\nbrew install --cask --no-quarantine dynamic-island whisperkey airbridge clipsync"
    );
    return;
  }
  if (lower === "whoami") {
    appendTerminal(cmd, "Edgar (@Kryzentop) — Full-Stack & Apple Platforms Developer");
    return;
  }
  if (lower === "ls" || lower === "ls -la") {
    appendTerminal(cmd, PROJECTS.map((p) => `${p.name.padEnd(15)} ${p.badge}`).join("\n"));
    return;
  }
  if (lower === "stack") {
    appendTerminal(
      cmd,
      "Swift 6 · SwiftUI · AppKit · TypeScript · React · Next.js · Node.js · Python · SQLite · Docker"
    );
    return;
  }
  if (lower === "releases") {
    appendTerminal(
      cmd,
      "Apple Silicon v1.0.0 zips:\n• DynamicIsland  509 KB\n• WhisperKey     316 KB\n• AirBridge      233 KB\n• ClipSync       151 KB"
    );
    return;
  }
  if (lower === "island") {
    toggleIsland();
    appendTerminal(cmd, "Toggled interactive Dynamic Island preview.");
    return;
  }
  if (lower === "theme") {
    const next = rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    appendTerminal(cmd, `Switched theme to ${next}.`);
    return;
  }
  if (lower === "matrix") {
    appendTerminal(
      cmd,
      "01001011 01110010 01111001 01111010\nWake up, Edgar... shipping native code on Apple Silicon."
    );
    return;
  }
  if (lower.startsWith("open ")) {
    const target = lower.slice(5).trim();
    const match = PROJECTS.find((p) => p.name.toLowerCase() === target);
    if (match) {
      appendTerminal(cmd, `Opening ${match.repoUrl} ...`);
      window.open(match.repoUrl, "_blank", "noopener,noreferrer");
    } else {
      appendTerminal(cmd, `Not found: ${target}. Run 'ls' to list repos.`);
    }
    return;
  }
  appendTerminal(cmd, `zsh: command not found: ${cmd} (type 'help')`);
}

termForm.addEventListener("submit", (e) => {
  e.preventDefault();
  runCommand(termInput.value);
  termInput.value = "";
});
document.querySelectorAll(".terminal-chips button").forEach((btn) => {
  btn.addEventListener("click", () => runCommand(btn.dataset.cmd));
});

// 11. ⌘K Raycast Command Palette
const cmdkBackdrop = document.getElementById("cmdk-backdrop");
const cmdkInput = document.getElementById("cmdk-input");
const cmdkList = document.getElementById("cmdk-list");
const CMDK_ACTIONS = [
  ...PROJECTS.map((p) => ({
    label: `Open ${p.name} on GitHub`,
    meta: p.badge,
    run: () => window.open(p.repoUrl, "_blank", "noopener,noreferrer"),
  })),
  ...PROJECTS.filter((p) => p.releaseUrl).map((p) => ({
    label: `Download ${p.name} v1.0.0 (.zip)`,
    meta: "Apple Silicon",
    run: () => window.open(p.releaseUrl, "_blank", "noopener,noreferrer"),
  })),
  {
    label: "Toggle Interactive Dynamic Island",
    meta: "Shortcut: I",
    run: () => toggleIsland(),
  },
  {
    label: "Toggle Dark / Light Theme",
    meta: "Shortcut: T",
    run: () => applyTheme(rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark"),
  },
];

function renderCmdk(query = "") {
  const q = query.trim().toLowerCase();
  const matches = q
    ? CMDK_ACTIONS.filter(
        (a) => a.label.toLowerCase().includes(q) || a.meta.toLowerCase().includes(q)
      )
    : CMDK_ACTIONS;
  cmdkList.innerHTML = matches
    .map(
      (a, idx) =>
        `<button type="button" class="cmdk-item ${idx === 0 ? "selected" : ""}" data-idx="${idx}"><span>${a.label}</span><small>${a.meta}</small></button>`
    )
    .join("");
  cmdkList.querySelectorAll(".cmdk-item").forEach((el) => {
    el.addEventListener("click", () => {
      matches[Number(el.dataset.idx)].run();
      closeCmdk();
    });
  });
}

function openCmdk() {
  cmdkBackdrop.hidden = false;
  cmdkInput.value = "";
  renderCmdk("");
  setTimeout(() => cmdkInput.focus(), 10);
}
function closeCmdk() {
  cmdkBackdrop.hidden = true;
}

document.getElementById("cmdk-trigger").addEventListener("click", openCmdk);
document.getElementById("hero-cmdk").addEventListener("click", openCmdk);
cmdkBackdrop.addEventListener("click", (e) => {
  if (e.target === cmdkBackdrop) closeCmdk();
});
cmdkInput.addEventListener("input", () => renderCmdk(cmdkInput.value));
cmdkInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const first = cmdkList.querySelector(".cmdk-item");
    if (first) first.click();
  }
});

// Global keyboard shortcuts
window.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    cmdkBackdrop.hidden ? openCmdk() : closeCmdk();
    return;
  }
  if (e.key === "Escape" && !cmdkBackdrop.hidden) {
    closeCmdk();
    return;
  }
  if (document.activeElement && ["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    return;
  }
  if (e.key === "/") {
    e.preventDefault();
    termInput.focus();
  } else if (e.key.toLowerCase() === "t") {
    applyTheme(rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark");
  } else if (e.key.toLowerCase() === "i") {
    toggleIsland();
  }
});

// 12. Live GitHub Repos & Activity Stream
async function syncLiveGitHub() {
  try {
    const [reposRes, eventsRes] = await Promise.all([
      fetch("https://api.github.com/users/Kryzentop/repos?per_page=30"),
      fetch("https://api.github.com/users/Kryzentop/events/public?per_page=8"),
    ]);
    if (reposRes.ok) {
      const repos = await reposRes.json();
      if (Array.isArray(repos)) {
        for (const r of repos) {
          starsMap[r.name] = r.stargazers_count ?? 0;
        }
        renderProjects();
      }
    }
    if (eventsRes.ok) {
      const events = await eventsRes.json();
      const feed = document.getElementById("activity-feed");
      const status = document.getElementById("feed-status");
      if (Array.isArray(events) && events.length && feed) {
        const rows = events.slice(0, 5).map((ev) => {
          const repo = (ev.repo?.name || "").replace("Kryzentop/", "");
          let action = ev.type.replace("Event", "");
          if (ev.type === "PushEvent") action = `Pushed commit(s)`;
          else if (ev.type === "CreateEvent") action = `Created ${ev.payload?.ref_type || "repo"}`;
          else if (ev.type === "ReleaseEvent") action = `Released ${ev.payload?.release?.tag_name || "v1.0.0"}`;
          else if (ev.type === "PullRequestEvent") action = `${ev.payload?.action === "closed" && ev.payload?.pull_request?.merged ? "Merged" : ev.payload?.action || "Updated"} PR`;
          else if (ev.type === "IssuesEvent") action = `${ev.payload?.action || "Updated"} issue`;
          else if (ev.type === "IssueCommentEvent") action = `Commented on issue`;
          else if (ev.type === "WatchEvent") action = `Starred repository`;
          return `<li><span class="act-dot"></span><div><strong>${repo}</strong><span>${action}</span></div></li>`;
        });
        feed.innerHTML = rows.join("");
        if (status) status.textContent = "live";
      }
    }
  } catch {
    const status = document.getElementById("feed-status");
    if (status) status.textContent = "cached";
  }
}

renderSidebarTree();
renderProjects();
attachSpotlightListeners();
syncLiveGitHub();
