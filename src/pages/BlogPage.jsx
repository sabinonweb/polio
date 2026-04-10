import React, { useState } from "react";
import { blogs } from "../data/blogs";
import ReactMarkdown from "react-markdown";

export default function BlogPage() {
  const [activeBlog, setActiveBlog] = useState(blogs[0]);

  return (
    <div className="flex h-screen text-white font-mono">
      {/* LEFT: Explorer */}
      <div className="w-[250px] bg-[#252526] border-r border-[#333]">
        <div className="p-[10px] text-sm text-gray-400">EXPLORER</div>

        {blogs.map((blog) => (
          <div
            key={blog.id}
            onClick={() => setActiveBlog(blog)}
            className={`px-[12px] py-[4px] cursor-pointer hover:bg-[#37373d] ${
              activeBlog.id === blog.id ? "bg-[#37373d text-[#8c6d31]" : ""
            }`}
          >
            {blog.type === "essay" ? (
              <span>🦀 {blog.file_name}</span>
            ) : (
              <span>🐹 {blog.file_name}</span>
            )}
          </div>
        ))}
      </div>

      {/* RIGHT: Editor */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* Tab bar */}
        <div className="bg-[#2d2d2d] px-[12px] py-[8px] border-b border-[#333]">
          {activeBlog.title}
        </div>

        {/* Code content */}
        <pre className="flex-1 p-[20px] overflow-y-auto text-[16px] text-[#d4d4d4] whitespace-pre-wrap leading-relaxed">
          <ReactMarkdown
            components={{
              img: ({ src, alt }) => (
                <img
                  src={src}
                  alt={alt}
                  className="max-w-full max-h-[400px] object-contain rounded-md my-4"
                />
              ),
            }}
          >
            {activeBlog.content}
          </ReactMarkdown>
        </pre>
      </div>
    </div>
  );
}
