import { useState, useEffect, useRef } from "react";
import "./Terminal.css";

const BOOT_LINES = [
  { t: "dim", v: "─────────────────────────────────────────────" },
  { t: "accent", v: "  sabin.dev — personal terminal v1.0.0" },
  { t: "dim", v: "─────────────────────────────────────────────" },
  { t: "dim", v: "" },
  { t: "green", v: "  system ready." },
  { t: "text", v: '  type "help" to see available commands.' },
  { t: "dim", v: "" },
];

const COMMANDS = {
  help: () => [
    { t: "purple", v: "commands:" },
    { t: "text", v: "  about        — who i am" },
    { t: "text", v: "  projects     — things i built" },
    { t: "text", v: "  skills       — my tech stack" },
    { t: "text", v: "  contact      — reach me" },
    { t: "text", v: "  experience   — work history" },
    { t: "dim", v: "" },
    { t: "purple", v: "modes:" },
    { t: "text", v: "  gui          — switch to GUI mode" },
    { t: "text", v: "  gui about    — open GUI on a page" },
    { t: "dim", v: "" },
    { t: "purple", v: "utils:" },
    { t: "text", v: "  clear        — clear terminal" },
    { t: "text", v: "  whoami       — quick bio" },
    { t: "text", v: "  date         — current date & time" },
  ],

  about: () => [
    { t: "purple", v: "[ about ]" },
    { t: "dim", v: "" },
    { t: "text", v: "  name     :  sabin" },
    { t: "text", v: "  role     :  developer & builder" },
    { t: "text", v: "  location :  kathmandu, nepal" },
    { t: "text", v: "  status   :  building things" },
    { t: "dim", v: "" },
    { t: "text", v: "  obsessed with clean UIs, fast code," },
    { t: "text", v: "  and having a terminal open at all times." },
  ],

  projects: () => [
    { t: "purple", v: "[ projects ]" },
    { t: "dim", v: "" },
    { t: "accent", v: "  01  terminal portfolio" },
    { t: "dim", v: "      dual-mode terminal + GUI site" },
    { t: "dim", v: "      react · vite · tailwind" },
    { t: "dim", v: "" },
    { t: "accent", v: "  02  weather dashboard" },
    { t: "dim", v: "      live weather with jetbrains mono aesthetic" },
    { t: "dim", v: "      react · openweather api" },
    { t: "dim", v: "" },
    { t: "accent", v: "  03  dev toolkit" },
    { t: "dim", v: "      collection of cli tools & scripts" },
    { t: "dim", v: "      node · bash" },
    { t: "dim", v: "" },
    { t: "text", v: '  → type "gui projects" to see full view' },
  ],

  skills: () => [
    { t: "purple", v: "[ skills ]" },
    { t: "dim", v: "" },
    { t: "yellow", v: "  frontend" },
    { t: "text", v: "    react  vite  tailwind  html  css" },
    { t: "dim", v: "" },
    { t: "yellow", v: "  backend" },
    { t: "text", v: "    node  express  rest apis" },
    { t: "dim", v: "" },
    { t: "yellow", v: "  tools" },
    { t: "text", v: "    git  linux  tmux  vscode  figma" },
    { t: "dim", v: "" },
    { t: "yellow", v: "  learning" },
    { t: "text", v: "    typescript  nextjs  postgresql" },
  ],

  contact: () => [
    { t: "purple", v: "[ contact ]" },
    { t: "dim", v: "" },
    { t: "text", v: "  github   →  github.com/sabin" },
    { t: "text", v: "  email    →  sabin@dev.com" },
    { t: "text", v: "  twitter  →  @sabin" },
    { t: "dim", v: "" },
    { t: "green", v: "  open to opportunities." },
  ],

  experience: () => [
    { t: "purple", v: "[ experience ]" },
    { t: "dim", v: "" },
    { t: "accent", v: "  2024 — present" },
    { t: "text", v: "    freelance developer" },
    { t: "dim", v: "    building web apps for clients" },
    { t: "dim", v: "" },
    { t: "accent", v: "  2023 — 2024" },
    { t: "text", v: "    junior frontend developer" },
    { t: "dim", v: "    react · tailwind · rest apis" },
  ],

  whoami: () => [
    { t: "green", v: "  sabin — developer, builder, terminal enjoyer." },
  ],

  date: () => [{ t: "text", v: "  " + new Date().toLocaleString() }],

  clear: () => "CLEAR",
};

export default function Terminal({ onSwitchMode }) {
  const [lines, setLines] = useState([]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [booted, setBooted] = useState(false);
  const outputRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < BOOT_LINES.length) {
        setLines((prev) => [...prev, { ...BOOT_LINES[i], id: Date.now() + i }]);
        i++;
      } else {
        clearInterval(interval);
        setBooted(true);
      }
    }, 60);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines]);

  useEffect(() => {
    if (booted) inputRef.current?.focus();
  }, [booted]);

  const printLines = (newLines) => {
    setLines((prev) => [
      ...prev,
      ...newLines.map((l, i) => ({ ...l, id: Date.now() + i })),
    ]);
  };

  const handleCommand = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev]);
    setHistIdx(-1);

    // echo command
    setLines((prev) => [
      ...prev,
      {
        t: "cmd",
        v: trimmed,
        id: Date.now(),
      },
    ]);

    const parts = trimmed.toLowerCase().split(" ");
    const cmd = parts[0];
    const arg = parts[1];

    // gui command
    if (cmd === "gui") {
      const validPages = [
        "about",
        "projects",
        "skills",
        "contact",
        "experience",
      ];
      const page = validPages.includes(arg) ? arg : "about";
      setLines((prev) => [
        ...prev,
        {
          t: "green",
          v: `  launching GUI mode${arg ? ` → ${page}` : ""}...`,
          id: Date.now(),
        },
      ]);
      setTimeout(() => onSwitchMode("gui", page), 400);
      return;
    }

    if (COMMANDS[cmd]) {
      const result = COMMANDS[cmd]();
      if (result === "CLEAR") {
        setLines([]);
        return;
      }
      printLines(result);
    } else {
      printLines([
        { t: "red", v: `  command not found: ${trimmed}` },
        { t: "dim", v: '  type "help" for available commands.' },
      ]);
    }

    setLines((prev) => [...prev, { t: "spacer", v: "", id: Date.now() + 99 }]);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleCommand(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(next);
      setInput(history[next] || "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.max(histIdx - 1, -1);
      setHistIdx(next);
      setInput(next === -1 ? "" : history[next]);
    }
  };

  const colorClass = {
    dim: "c-dim",
    text: "c-text",
    accent: "c-accent",
    green: "c-green",
    red: "c-red",
    purple: "c-purple",
    yellow: "c-yellow",
    cmd: "c-cmd",
    spacer: "c-spacer",
  };

  return (
    <div className="terminal-root" onClick={() => inputRef.current?.focus()}>
      <div className="terminal-header">
        <div className="header-dots">
          <span className="dot dot-red" />
          <span className="dot dot-yellow" />
          <span className="dot dot-green" />
        </div>
        <span className="header-title">sabin@dev: ~</span>
        <span className="header-hint">type "gui" to switch mode</span>
      </div>

      <div className="terminal-output" ref={outputRef}>
        {lines.map((line) =>
          line.t === "cmd" ? (
            <div key={line.id} className="terminal-line line-cmd">
              <span className="prompt">sabin@dev:~$</span> {line.v}
            </div>
          ) : (
            <div
              key={line.id}
              className={`terminal-line ${colorClass[line.t] || "c-text"}`}
            >
              {line.v}
            </div>
          ),
        )}
        {booted && (
          <div className="terminal-line line-input-row">
            <span className="prompt">sabin@dev:~$</span>
            <span className="input-display">{input}</span>
            <span className="cursor" />
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        className="hidden-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        autoFocus
        spellCheck={false}
        autoComplete="off"
      />
    </div>
  );
}
