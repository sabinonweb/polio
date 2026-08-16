import { useState } from "react";
import { Prompt } from "./Prompt";

const COMMANDS = {
  help: {
    description: "List available commands",
    handler: () => [
      { text: "Available commands:", color: "#a78bfa" },
      { text: "  about        — Who am I", color: "#e2e8f0" },
      { text: "  skills       — Technical stack", color: "#e2e8f0" },
      { text: "  projects     — Things I've built", color: "#e2e8f0" },
      { text: "  contact      — Get in touch", color: "#e2e8f0" },
      { text: "  experience   — Work history", color: "#e2e8f0" },
      { text: "  clear        — Clear terminal", color: "#e2e8f0" },
      { text: "  help         — Show this message", color: "#e2e8f0" },
    ],
  },
  about: {
    description: "Who am I",
    handler: () => [
      { text: "I am Sabin Ranabhat.", color: "#f8fafc" },
      {
        text: "I am just another wannabe trying to make something out of this life.",
        color: "#f8fafc",
      },
      {
        text: "I love writing my thoughts and I don’t need anybody to like them, at all.",
        color: "#f8fafc",
      },
    ],
  },
  skills: {
    description: "Technical stack",
    handler: () => [
      { text: "Languages", color: "#a78bfa", bold: true },
      {
        text: " Rust · TypeScript · JavaScript · Python ",
        color: "#e2e8f0",
      },
      { text: "", color: "" },
      { text: "Frontend", color: "#34d399", bold: true },
      {
        text: "  React · Next.js · Tailwind · Framer Motion",
        color: "#e2e8f0",
      },
      { text: "", color: "" },
      { text: "Backend", color: "#f472b6", bold: true },
      {
        text: "  Axum · Actix ·  Node.js · FastAPI · PostgreSQL · Redis · MongoDB",
        color: "#e2e8f0",
      },
      { text: "", color: "" },
      { text: "Tools", color: "#fbbf24", bold: true },
      { text: "  Docker · AWS · Vercel · Git", color: "#e2e8f0" },
    ],
  },
  projects: {
    description: "Things I've built",
    handler: () => [
      { text: "01  /  Void", color: "#a78bfa", bold: true },
      {
        text: "     Collaborative code editor with live cursors",
        color: "#94a3b8",
      },
      { text: "     → github.com/alexchen/void", color: "#38bdf8" },
      { text: "", color: "" },
      { text: "02  /  Atlas", color: "#34d399", bold: true },
      {
        text: "     Open-source analytics for indie hackers",
        color: "#94a3b8",
      },
      { text: "     → github.com/alexchen/atlas", color: "#38bdf8" },
      { text: "", color: "" },
      { text: "03  /  Recall", color: "#f472b6", bold: true },
      { text: "     AI-powered spaced repetition system", color: "#94a3b8" },
      { text: "     → github.com/alexchen/recall", color: "#38bdf8" },
    ],
  },
  contact: {
    description: "Get in touch",
    handler: () => [
      { text: "Let's talk.", color: "#a78bfa", bold: true },
      { text: "", color: "" },
      { text: "  Email    →  sabinranabhat723@gmail.com", color: "#e2e8f0" },
      { text: "  GitHub   →  github.com/sabinoweb", color: "#e2e8f0" },
      { text: "  Twitter  →  @SabinOnWeb", color: "#e2e8f0" },
      { text: "  LinkedIn →  linkedin.com/in/sabinonweb", color: "#e2e8f0" },
    ],
  },
  experience: {
    description: "Work history",
    handler: () => [
      { text: "2023 — present", color: "#fbbf24", bold: true },
      { text: "  Senior Engineer · Stripe", color: "#f8fafc" },
      { text: "  Payment infrastructure & developer tools", color: "#94a3b8" },
      { text: "", color: "" },
      { text: "2021 — 2023", color: "#fbbf24", bold: true },
      { text: "  Software Engineer · Vercel", color: "#f8fafc" },
      { text: "  Edge runtime & build system", color: "#94a3b8" },
      { text: "", color: "" },
      { text: "2019 — 2021", color: "#fbbf24", bold: true },
      { text: "  Frontend Engineer · Linear", color: "#f8fafc" },
      { text: "  Issue tracking UI & real-time sync", color: "#94a3b8" },
    ],
  },
};

const SUGGESTIONS = [
  "help",
  "about",
  "skills",
  "projects",
  "contact",
  "experience",
  "clear",
];

const makePromptLine = (cmd) => ({
  parts: [
    { text: "sabinonweb", color: "#34d399" },
    { text: "@", color: "#475569" },
    { text: "portfolio", color: "#a78bfa" },
    { text: ":~$ ", color: "#475569" },
    { text: cmd, color: "#e2e8f0" },
  ],
});

const KHOJ = [
  { text: "  ██╗  ██╗██╗  ██╗ ██████╗      ██╗", color: "#fb923c" },
  { text: "  ██║ ██╔╝██║  ██║██╔═══██╗     ██║", color: "#fb923c" },
  { text: "  █████╔╝ ███████║██║   ██║     ██║", color: "#fdba74" },
  { text: "  ██╔═██╗ ██╔══██║██║   ██║██   ██║", color: "#fed7aa" },
  { text: "  ██║  ██╗██║  ██║╚██████╔╝╚█████╔╝", color: "#ffedd5" },
  { text: "  ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝  ╚════╝ ", color: "#fff7ed" },
  { text: "", color: "" },
  { text: "  खोज Terminal — type 'help' to start", color: "#475569" },
  { text: "", color: "" },
];

export default function Terminal() {
  const [lines, setLines] = useState([]);
  const [input, setInput] = useState("");

  const runCommand = () => {
    const cmd = input.trim().toLowerCase();

    const command = COMMANDS[cmd];

    if (cmd === "clear") {
      setLines([]);
      setInput("");
      return;
    }

    let outputLines;

    if (command) {
      outputLines = command.handler();
    } else {
      outputLines = [{ text: `command not found: ${cmd}`, color: "#ef4444" }];
    }

    setLines((prev) => [
      ...prev,
      { type: "prompt", cmd: input },

      ...outputLines,
    ]);
    setInput("");
  };

  return (
    <div className="flex flex-col bg-[#060a10] w-11/12 rounded-[10px] h-[500px] overflow-hidden">
      <div className="bg-[#161b22 p-[10px] flex items-center justify-between">
        <div style={{ display: "flex", gap: "6px" }}>
          {["#ff5f56", "#ffbd2e", "#27c93f"].map((c, i) => (
            <div
              key={i}
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: c,
                opacity: 0.9,
              }}
            />
          ))}
        </div>

        <div>sabinonweb — bash </div>
        <div></div>
      </div>

      <div className="bg-[#060a10] flex flex-col flex-1">
        <div className="p-[10px] font-mono text-sm leading-5">
          {KHOJ.map((line, index) => (
            <div
              key={index}
              style={{
                color: line.color,
                fontWeight: line.bold ? "bold" : "normal",
                whiteSpace: "pre",
              }}
            >
              {line.text}
            </div>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto overflow-x-hidden p-[20px]">
          <div className="space-y-1 overflow-x-hidden">
            {lines.map((line, i) =>
              line.type === "prompt" ? (
                <Prompt key={i} cmd={line.cmd} />
              ) : (
                <div className="whitespace-pre-wrap break-words max-w-full">
                  {line.text}
                </div>
              ),
            )}
          </div>
          <div className="flex items-center text-white font-mono">
            <Prompt cmd="" />

            {/* Input + fake cursor wrapper */}
            <div className="flex items-center">
              {/* Hidden real input */}
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && runCommand()}
                className="absolute left-0 top-0 opacity-0 w-full bg-transparent outline-none caret-transparent"
                autoFocus
              />

              {/* Visible text */}
              <span>{input}</span>

              {/* Cursor */}
              <span className="ml-1 animate-blink text-[#a78bfa]">█</span>
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          background: "#0d1117",
          borderTop: "1px solid #161b22",
          padding: "8px 24px",
          display: "flex",
          gap: "20px",
          fontSize: "10px",
          color: "#334155",
          letterSpacing: "0.05em",
        }}
      >
        <span>↑↓ history</span>
        <span>TAB autocomplete</span>
        <span>ENTER run</span>
      </div>
    </div>
  );
}
