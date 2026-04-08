import { useState } from "react";
import { useNavigate } from "react-router-dom";

// ─── your data ────────────────────────────────────────────────────────────────
const FILE_SYSTEM = {
  name: "~",
  type: "dir",
  children: [
    {
      name: "reading",
      type: "dir",
      children: [
        {
          name: "books",
          type: "dir",
          children: [
            {
              name: "atomic-habits.md",
              type: "file",
              size: "12 KB",
              modified: "Mar 2025",
              route: "/reading/books/atomic-habits",
            },
            {
              name: "deep-work.md",
              type: "file",
              size: "8 KB",
              modified: "Jan 2025",
              route: "/reading/books/deep-work",
            },
            {
              name: "the-almanack.md",
              type: "file",
              size: "15 KB",
              modified: "Feb 2025",
              route: "/reading/books/the-almanack",
            },
          ],
        },
        {
          name: "articles",
          type: "dir",
          children: [
            {
              name: "ai-trends.md",
              type: "file",
              size: "4 KB",
              modified: "Apr 2026",
              route: "/reading/articles/ai-trends",
            },
            {
              name: "web-performance.md",
              type: "file",
              size: "6 KB",
              modified: "Mar 2026",
              route: "/reading/articles/web-performance",
            },
          ],
        },
        {
          name: "papers",
          type: "dir",
          children: [
            {
              name: "attention-is-all-you-need.pdf",
              type: "file",
              size: "1.2 MB",
              modified: "2017",
              route: "/reading/papers/attention",
            },
          ],
        },
      ],
    },
    {
      name: "projects",
      type: "dir",
      children: [
        {
          name: "sabinonweb",
          type: "dir",
          children: [],
          route: "/projects/sabinonweb",
        },
        {
          name: "ku-bazar",
          type: "dir",
          children: [],
          route: "/projects/ku-bazar",
        },
        {
          name: "bananassync",
          type: "dir",
          children: [],
          route: "/projects/bananassync",
        },
      ],
    },
    {
      name: "notes",
      type: "dir",
      children: [
        {
          name: "ideas.md",
          type: "file",
          size: "3 KB",
          modified: "Apr 2026",
          route: "/notes/ideas",
        },
        {
          name: "journal.md",
          type: "file",
          size: "22 KB",
          modified: "Apr 2026",
          route: "/notes/journal",
        },
      ],
    },
  ],
};
// ─────────────────────────────────────────────────────────────────────────────

function fileIcon(node) {
  if (node.type === "dir") return "▤";
  if (node.name.endsWith(".pdf")) return "▣";
  if (node.name.endsWith(".md")) return "▦";
  return "▪";
}

function findNode(root, path) {
  let current = root;
  for (const segment of path) {
    if (!current.children) return null;
    const found = current.children.find((c) => c.name === segment);
    if (!found) return null;
    current = found;
  }
  return current;
}

function TreeItem({
  node,
  depth,
  currentPath,
  onNavigate,
  expanded,
  onToggle,
}) {
  const pathKey = node.name;
  const isActive = currentPath[currentPath.length - 1] === node.name;
  const isExpanded = expanded[pathKey];
  const hasChildren = node.type === "dir" && node.children?.length > 0;

  const indent = depth * 14;

  return (
    <>
      <div
        onClick={() => {
          if (node.type === "dir") {
            onToggle(pathKey);
            onNavigate(node);
          } else {
            onNavigate(node);
          }
        }}
        className={`flex items-center gap-1.5 py-1 px-2 cursor-pointer text-sm font-mono transition-colors duration-100
          ${
            isActive
              ? "text-[#8c6d31] bg-gray-900 border-l-2 border-[#8c6d31]"
              : "text-gray-400 hover:text-gray-200 hover:bg-gray-900 border-l-2 border-transparent"
          }`}
        style={{ paddingLeft: `${indent + 8}px` }}
      >
        <span className="text-gray-600 text-[10px] w-2.5 shrink-0">
          {node.type === "dir" ? (isExpanded ? "▾" : "▸") : " "}
        </span>
        <span className="text-[13px] shrink-0">{fileIcon(node)}</span>
        <span className="truncate">{node.name}</span>
      </div>

      {node.type === "dir" &&
        isExpanded &&
        node.children?.map((child) => (
          <TreeItem
            key={child.name}
            node={child}
            depth={depth + 1}
            currentPath={currentPath}
            onNavigate={onNavigate}
            expanded={expanded}
            onToggle={onToggle}
          />
        ))}
    </>
  );
}

export default function FileExplorer() {
  const navigate = useNavigate();

  const [currentPath, setCurrentPath] = useState(["~"]);
  const [selected, setSelected] = useState(null);
  const [expanded, setExpanded] = useState({ "~": true });

  const currentNode =
    findNode(FILE_SYSTEM, currentPath.slice(1)) ?? FILE_SYSTEM;
  const children = currentNode.children ?? [];

  function toggleExpanded(key) {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function handleTreeNavigate(node) {
    if (node.type === "dir") {
      // rebuild path by finding it
      setCurrentPath((prev) => {
        // if we're going deeper keep the path; otherwise reset
        return ["~", node.name];
      });
      setSelected(null);
    }
  }

  function handleFileClick(node) {
    if (node.type === "dir") {
      setCurrentPath((prev) => [...prev, node.name]);
      setSelected(null);
      setExpanded((prev) => ({ ...prev, [node.name]: true }));
    } else {
      setSelected(node.name);
      if (node.route) navigate(node.route);
    }
  }

  function handleBreadcrumb(idx) {
    setCurrentPath((prev) => prev.slice(0, idx + 1));
    setSelected(null);
  }

  return (
    <div className="flex h-[500px] font-mono text-sm border border-gray-700 rounded-lg overflow-hidden bg-gray-900">
      {/* ── sidebar ── */}
      <div className="w-52 shrink-0 flex flex-col border-r border-gray-700 bg-gray-950">
        <div className="px-3 py-2 text-[11px] text-gray-500 border-b border-gray-700 tracking-widest uppercase">
          explorer
        </div>
        <div className="flex-1 overflow-y-auto py-1">
          <TreeItem
            node={FILE_SYSTEM}
            depth={0}
            currentPath={currentPath}
            onNavigate={handleTreeNavigate}
            expanded={expanded}
            onToggle={toggleExpanded}
          />
        </div>
      </div>

      {/* ── main panel ── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* breadcrumb */}
        <div className="flex items-center gap-1 px-4 py-2 border-b border-gray-700 bg-gray-950 text-xs text-gray-500">
          {currentPath.map((seg, i) => (
            <span key={i} className="flex items-center gap-1">
              {i > 0 && <span className="text-gray-700">/</span>}
              <button
                onClick={() => handleBreadcrumb(i)}
                className={`hover:text-gray-200 transition-colors ${
                  i === currentPath.length - 1
                    ? "text-gray-300"
                    : "text-gray-500"
                }`}
              >
                {seg}
              </button>
            </span>
          ))}
        </div>

        {/* files grid */}
        <div className="flex-1 overflow-y-auto p-3 grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-2 content-start">
          {children.length === 0 && (
            <p className="text-gray-600 text-xs col-span-full pt-4 pl-1">
              empty directory
            </p>
          )}
          {children.map((node) => (
            <div
              key={node.name}
              onClick={() => handleFileClick(node)}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-md cursor-pointer text-center transition-colors duration-100 border
                ${
                  selected === node.name
                    ? "border-[#8c6d31] bg-gray-800"
                    : "border-transparent hover:border-gray-700 hover:bg-gray-800"
                }`}
            >
              <span className="text-2xl leading-none text-gray-400">
                {fileIcon(node)}
              </span>
              <span className="text-xs text-gray-300 break-all leading-tight">
                {node.name}
              </span>
              <span className="text-[11px] text-gray-600">
                {node.type === "dir" ? "folder" : node.size}
              </span>
            </div>
          ))}
        </div>

        {/* status bar */}
        <div className="flex justify-between items-center px-4 py-1.5 border-t border-gray-700 bg-gray-950 text-[11px] text-gray-500">
          <span>{children.length} items</span>
          <span>{currentPath.join("/")}</span>
        </div>
      </div>
    </div>
  );
}
