const PROJECTS = [
  {
    name: "DynamicIsland",
    categories: ["macos"],
    badge: "509 KB · v1.0.0",
    banner: "./assets/DynamicIsland-social-preview.png",
    description:
      "Native Dynamic Island for notched MacBooks in pure Swift — real-time Core Audio FFT equalizer, Liquid Glass lock-screen player, volume/brightness HUD, AirDrop file shelf & AirPods popup.",
    stack: ["Swift 6", "SwiftUI", "AppKit", "Core Audio FFT", "Objective-C"],
    repoUrl: "https://github.com/Kryzentop/DynamicIsland",
    releaseUrl: "https://github.com/Kryzentop/DynamicIsland/releases/latest",
    installCmd: "git clone https://github.com/Kryzentop/DynamicIsland.git && cd DynamicIsland && zsh build.sh",
  },
  {
    name: "WhisperKey",
    categories: ["macos", "ai-cli"],
    badge: "316 KB · v1.0.0",
    banner: "./assets/WhisperKey-social-preview.png",
    description:
      "100% local push-to-talk voice dictation for macOS. Floating frosted waveform HUD, strictly on-device Apple Speech recognition, optional whisper.cpp backend & auto-paste.",
    stack: ["Swift 6", "Speech", "AVAudioEngine", "whisper.cpp", "Zero Cloud"],
    repoUrl: "https://github.com/Kryzentop/WhisperKey",
    releaseUrl: "https://github.com/Kryzentop/WhisperKey/releases/latest",
    installCmd: "git clone https://github.com/Kryzentop/WhisperKey.git && cd WhisperKey && zsh build.sh --run",
  },
  {
    name: "AirBridge",
    categories: ["macos"],
    badge: "233 KB · v1.0.0",
    banner: "./assets/AirBridge-social-preview.png",
    description:
      "Universal local-network AirDrop alternative between macOS, Android, Windows, Linux & iOS — instant QR code sharing, optional 4-digit PIN lock & offline dark Web UI.",
    stack: ["Swift 6", "Network.framework", "CoreImage QR", "Offline Web UI"],
    repoUrl: "https://github.com/Kryzentop/AirBridge",
    releaseUrl: "https://github.com/Kryzentop/AirBridge/releases/latest",
    installCmd: "git clone https://github.com/Kryzentop/AirBridge.git && cd AirBridge && zsh build.sh",
  },
  {
    name: "ClipSync",
    categories: ["macos", "fullstack"],
    badge: "E2EE · v1.0.0",
    banner: "./assets/ClipSync-social-preview.png",
    description:
      "Zero-knowledge end-to-end encrypted (PBKDF2 + AES-256-GCM) clipboard & dev snippets platform — Node.js REST API, Web Crypto UI & native 151 KB macOS menu-bar client.",
    stack: ["Swift 6", "TypeScript", "Node.js", "AES-256-GCM", "Docker"],
    repoUrl: "https://github.com/Kryzentop/ClipSync",
    releaseUrl: "https://github.com/Kryzentop/ClipSync/releases/latest",
    installCmd: "git clone https://github.com/Kryzentop/ClipSync.git && cd ClipSync && docker compose up -d",
  },
  {
    name: "PulseWatch",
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

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  const filtered =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeFilter));

  grid.innerHTML = filtered
    .map((p) => {
      const stars = typeof starsMap[p.name] === "number" ? `★ ${starsMap[p.name]}` : "";
      const releaseBtn = p.releaseUrl
        ? `<a class="card-btn release" href="${p.releaseUrl}" target="_blank" rel="noreferrer">↓ v1.0.0</a>`
        : "";
      return `
        <article class="project-card">
          <a href="${p.repoUrl}" target="_blank" rel="noreferrer" aria-label="${p.name} repository">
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
        showToast("Copied command to clipboard");
      } catch {
        showToast(text);
      }
    });
  });
}

// Filters
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeFilter = btn.dataset.filter;
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects();
  });
});

// Theme toggle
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
if (savedTheme === "light" || savedTheme === "dark") {
  applyTheme(savedTheme);
} else {
  applyTheme("dark");
}

themeBtn.addEventListener("click", () => {
  applyTheme(rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

// Interactive Terminal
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
      "Commands: help, whoami, ls, stack, releases, open <project>, clear"
    );
    return;
  }
  if (lower === "whoami") {
    appendTerminal(
      cmd,
      "Edgar (@Kryzentop) — Full-Stack & Apple Platforms Developer"
    );
    return;
  }
  if (lower === "ls" || lower === "ls -la") {
    appendTerminal(
      cmd,
      PROJECTS.map((p) => `${p.name.padEnd(16)} ${p.badge}`).join("\n")
    );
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
      "v1.0.0 Apple Silicon zips ready:\n• DynamicIsland (509 KB)\n• WhisperKey    (316 KB)\n• AirBridge     (233 KB)\n• ClipSync      (151 KB)"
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
      appendTerminal(cmd, `Project not found: ${target}. Try 'ls'.`);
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

// Live GitHub star counts (best-effort, graceful fallback)
async function syncLiveStats() {
  try {
    const res = await fetch("https://api.github.com/users/Kryzentop/repos?per_page=30");
    if (!res.ok) return;
    const repos = await res.json();
    if (!Array.isArray(repos)) return;
    for (const r of repos) {
      starsMap[r.name] = r.stargazer_count ?? r.stargazers_count ?? 0;
    }
    renderProjects();
  } catch {
    // Offline or rate-limited: static UI stays intact
  }
}

renderProjects();
syncLiveStats();
