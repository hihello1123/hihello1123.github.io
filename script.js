const output = document.querySelector("#terminal-output");
const form = document.querySelector("#terminal-form");
const input = document.querySelector("#terminal-input");
const keyboardArea = document.querySelector("#keyboard-area");
let audioContext;
let isPrinting = false;

const links = {
  github: "https://github.com/hihello1123",
  notion:
    "https://app.notion.com/p/sonyonghwi/255ed0c6a8788029ac34dd6c7177f02b?v=255ed0c6a878806b88f7000c4d563a5a",
  email: "mailto:hihello1123@naver.com",
};

const projects = {
  "auto-music-maker": {
    title: "Local AI Song Studio",
    url: "https://github.com/hihello1123/auto-music-maker",
    stack: "FastAPI, Next.js, Python, TypeScript, Ollama, ACE-Step",
    lines: [
      "로컬에서 쓰는 AI 음악 제작 작업실.",
      "가사 버전 관리, 곡 스펙 생성, 음악 생성 요청, job 상태 확인, publish 정보 관리를 한 흐름으로 묶는 프로젝트.",
      "AI를 단발성 생성기가 아니라 작업 파이프라인 안에 넣는 쪽에 초점.",
    ],
  },
  "stock-recommender": {
    title: "Global Equity Lens Bot",
    url: "https://github.com/hihello1123/stock-recommender",
    stack: "Python, Django, Telegram Bot, financial data pipeline",
    lines: [
      "텔레그램에서 미국 상장기업을 조회하고 품질 점수를 확인하는 개인용 봇.",
      "회사 기본 정보, 데이터 출처, 기준일, 누락 필드, Quality Lens v1 점수와 신뢰도를 보여준다.",
      "자동 매수보다 정보 탐색과 의사결정 보조에 범위를 고정한 점이 핵심.",
    ],
  },
  horse_collect: {
    title: "Horse Collect",
    url: "https://github.com/hihello1123/horse_collect",
    stack: "Python, MySQL, KRA API, SMTP, Telegram, macOS launchd",
    lines: [
      "한국 경마 데이터를 자동 수집하고 운영 알림까지 처리하는 배치 자동화.",
      "KRA 데이터 수집, MySQL 저장, CSV 내보내기, 이메일 발송, 텔레그램 알림, launchd 예약 실행을 포함한다.",
      "데이터 수집에서 운영 알림까지 이어지는 실전 자동화 증거.",
    ],
  },
};

const bootLines = [
  { text: "booting hihello1123 profile...", className: "muted" },
  { text: "loading identity: 손용휘", className: "success" },
  { text: "loading focus: AI automation builder", className: "success" },
  { text: 'type "help" to begin', className: "highlight" },
  { text: "" },
];

const commands = {
  help: [
    ["available commands", "section-title"],
    ["summary              빠른 소개", "success"],
    ["about                조금 더 자세한 소개", "success"],
    ["projects             대표 프로젝트 목록", "success"],
    ["project auto-music-maker", "highlight"],
    ["project stock-recommender", "highlight"],
    ["project horse_collect", "highlight"],
    ["skills               기술과 작업 방식", "success"],
    ["github               GitHub 링크", "success"],
    ["contact              연락처", "success"],
    ["clear                화면 정리", "success"],
  ],
  summary: [
    ["손용휘", "section-title"],
    ["AI와 자동화로 실제 작업 흐름을 만드는 개발자.", "success"],
    [
      "로컬 AI 음악 제작 도구, 텔레그램 기반 주식 정보 봇, 데이터 수집/알림 배치 자동화처럼 직접 쓰는 시스템을 만든다.",
      "",
    ],
    ["recruiter path: summary -> projects -> contact", "muted"],
    ["developer path: projects -> project auto-music-maker -> github", "muted"],
  ],
  about: [
    ["about 손용휘", "section-title"],
    [
      "관심사는 AI를 데모가 아니라 실제 작업 흐름에 붙이는 것. 반복 작업을 줄이고, 데이터 수집과 생성 작업을 자동화하고, 결과를 사람이 바로 쓸 수 있는 형태로 정리하는 프로젝트를 만든다.",
      "",
    ],
    [
      "포트폴리오도 같은 기준으로 만든다. 평범한 소개 페이지보다, 사용자가 직접 명령어로 탐색하는 작은 도구처럼 동작해야 한다.",
      "",
    ],
  ],
  projects: [
    ["featured projects", "section-title"],
    ["auto-music-maker     로컬 AI 음악 제작 작업실", "highlight"],
    ["stock-recommender    텔레그램 기반 미국 주식 정보 봇", "highlight"],
    ["horse_collect        경마 데이터 수집/리포트/알림 자동화", "highlight"],
    ["", ""],
    ['자세히 보려면 "project auto-music-maker"처럼 입력하세요.', "muted"],
  ],
  skills: [
    ["skills", "section-title"],
    ["Languages: Python, TypeScript, JavaScript", "success"],
    ["Backend: FastAPI, Django, NestJS, API design", "success"],
    ["Frontend: Next.js, React, interactive UI", "success"],
    ["Automation: Telegram bots, batch jobs, email reports, launchd", "success"],
    ["AI workflow: local LLM tooling, generation pipelines, job tracking", "success"],
    ["Data: MySQL, CSV exports, external API collection", "success"],
  ],
  github: [
    ["GitHub", "section-title"],
    ["https://github.com/hihello1123", "highlight"],
  ],
  contact: [
    ["contact", "section-title"],
    ["email  hihello1123@naver.com", "success"],
    ["github https://github.com/hihello1123", "success"],
    [
      "notion https://app.notion.com/p/sonyonghwi/255ed0c6a8788029ac34dd6c7177f02b?v=255ed0c6a878806b88f7000c4d563a5a",
      "success",
    ],
  ],
};

function appendLine(text = "", className = "") {
  const line = document.createElement("div");
  line.className = `terminal-line ${className}`.trim();
  line.textContent = text;
  output.appendChild(line);
  output.scrollTop = output.scrollHeight;
  return line;
}

function appendPrompt(command) {
  const line = document.createElement("div");
  line.className = "terminal-line";
  line.innerHTML = `<span class="prompt">hihello1123@portfolio:~$</span> <span class="command"></span>`;
  line.querySelector(".command").textContent = command;
  output.appendChild(line);
  output.scrollTop = output.scrollHeight;
}

function appendRows(rows) {
  rows.forEach((row) => {
    if (typeof row === "string") {
      appendLine(row);
      return;
    }
    appendLine(row[0], row[1] || "");
  });
}

function wait(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

async function printLine(text = "", className = "") {
  const line = appendLine("", className);
  const targetLineMs = 900;
  const delay = Math.max(12, Math.min(34, targetLineMs / Math.max(text.length, 1)));

  for (const char of text) {
    line.textContent += char;
    output.scrollTop = output.scrollHeight;
    await wait(char === " " ? Math.max(4, delay * 0.35) : delay);
  }
}

async function printRows(rows) {
  for (const row of rows) {
    if (typeof row === "string") {
      await printLine(row);
    } else {
      await printLine(row[0], row[1] || "");
    }
    await wait(28);
  }
}

async function showProject(slug) {
  const project = projects[slug];
  if (!project) {
    await printLine(`unknown project: ${slug}`, "error");
    await printLine('try "projects"', "muted");
    return;
  }

  await printLine(project.title, "section-title");
  await printLine(project.stack, "muted");
  for (const line of project.lines) {
    await printLine(line);
  }
  await printLine(project.url, "highlight");
}

async function runCommand(rawCommand) {
  const command = rawCommand.trim();
  if (!command) return;

  appendPrompt(command);

  if (command === "clear") {
    output.innerHTML = "";
    return;
  }

  if (command.startsWith("project ")) {
    await showProject(command.replace("project ", "").trim());
    return;
  }

  const rows = commands[command];
  if (rows) {
    await printRows(rows);
    return;
  }

  await printLine(`command not found: ${command}`, "error");
  await printLine('type "help" to see available commands', "muted");
}

let typingTimer;

function setTypingState() {
  keyboardArea.classList.add("is-typing");
  window.clearTimeout(typingTimer);
  typingTimer = window.setTimeout(() => {
    keyboardArea.classList.remove("is-typing");
  }, 360);
}

function getAudioContext() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;

  audioContext ||= new AudioContextClass();
  return audioContext;
}

function playKeyClick(key) {
  if (key === "Shift" || key === "Meta" || key === "Control" || key === "Alt" || key === "Tab") {
    return;
  }

  const context = getAudioContext();
  if (!context) return;

  if (context.state === "suspended") {
    context.resume();
  }

  const now = context.currentTime;

  const thock = context.createOscillator();
  const thockGain = context.createGain();
  const thockFilter = context.createBiquadFilter();
  thock.type = "sine";
  thock.frequency.setValueAtTime(82 + Math.random() * 18, now);
  thock.frequency.exponentialRampToValueAtTime(58 + Math.random() * 8, now + 0.032);
  thockFilter.type = "lowpass";
  thockFilter.frequency.setValueAtTime(420, now);
  thockGain.gain.setValueAtTime(0.085, now);
  thockGain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);

  const tick = context.createOscillator();
  const tickGain = context.createGain();
  const tickFilter = context.createBiquadFilter();
  tick.type = "triangle";
  tick.frequency.setValueAtTime(1450 + Math.random() * 220, now);
  tickFilter.type = "bandpass";
  tickFilter.frequency.setValueAtTime(1700, now);
  tickFilter.Q.setValueAtTime(0.9, now);
  tickGain.gain.setValueAtTime(0.012, now);
  tickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.018);

  thock.connect(thockFilter);
  thockFilter.connect(thockGain);
  thockGain.connect(context.destination);
  tick.connect(tickFilter);
  tickFilter.connect(tickGain);
  tickGain.connect(context.destination);

  thock.start(now);
  thock.stop(now + 0.07);
  tick.start(now);
  tick.stop(now + 0.02);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (isPrinting) return;

  const command = input.value;
  input.value = "";
  isPrinting = true;
  input.disabled = true;
  runCommand(command).finally(() => {
    isPrinting = false;
    input.disabled = false;
    input.focus();
  });
});

input.addEventListener("input", setTypingState);
input.addEventListener("keydown", (event) => playKeyClick(event.key));
document.querySelector("#screen").addEventListener("click", () => input.focus());

function boot() {
  bootLines.forEach((line, index) => {
    window.setTimeout(() => appendLine(line.text, line.className || ""), index * 130);
  });
}

boot();
