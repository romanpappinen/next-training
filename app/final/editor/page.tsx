"use client";

import { useState } from "react";

export default function EditorPage() {
  const [text, setText] = useState("");

  const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  const chars = text.length;
  const lines = text === "" ? 0 : text.split("\n").length;

  function transform(type: "upper" | "lower" | "title" | "reverse") {
    if (type === "upper") setText((t) => t.toUpperCase());
    else if (type === "lower") setText((t) => t.toLowerCase());
    else if (type === "title")
      setText((t) =>
        t.replace(/\w\S*/g, (w) => w[0].toUpperCase() + w.slice(1).toLowerCase())
      );
    else if (type === "reverse") setText((t) => t.split(/\s+/).reverse().join(" "));
  }

  const btnClass =
    "px-4 py-2 text-sm border border-zinc-200 rounded-lg hover:bg-zinc-50 transition-colors";

  return (
    <main className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-medium mb-2">Text editor</h1>
      <p className="text-zinc-500 text-sm mb-6">Type below, then apply a transformation.</p>

      <div className="border border-zinc-200 rounded-xl overflow-hidden">
        <textarea
          className="w-full px-4 py-3 text-base leading-relaxed resize-none focus:outline-none min-h-[200px]"
          placeholder="Start typing here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="border-t border-zinc-200 px-4 py-3 flex flex-wrap gap-2 items-center">
          <button onClick={() => transform("upper")} className={btnClass}>
            UPPERCASE
          </button>
          <button onClick={() => transform("lower")} className={btnClass}>
            lowercase
          </button>
          <button onClick={() => transform("title")} className={btnClass}>
            Title Case
          </button>
          <button onClick={() => transform("reverse")} className={btnClass}>
            Reverse words
          </button>
          <button
            onClick={() => setText("")}
            className="px-4 py-2 text-sm border border-red-200 text-red-600 rounded-lg hover:bg-red-50 transition-colors ml-auto"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mt-4">
        {[
          { label: "Characters", value: chars },
          { label: "Words", value: words },
          { label: "Lines", value: lines },
        ].map(({ label, value }) => (
          <div key={label} className="bg-zinc-50 rounded-xl p-4">
            <p className="text-xs text-zinc-400 mb-1">{label}</p>
            <p className="text-2xl font-medium">{value}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
