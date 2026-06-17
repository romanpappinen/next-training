"use client";

import { useState } from "react";
import styles from "../final.module.css";

export default function EditorPage() {
  const [text, setText] = useState("");

  const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  const chars = text.length;
  const lines = text === "" ? 0 : text.split("\n").length;

  function transform(type: "upper" | "lower" | "title" | "reverse") {
    if (type === "upper") setText((t) => t.toUpperCase());
    else if (type === "lower") setText((t) => t.toLowerCase());
    else if (type === "title")
      setText((t) => t.replace(/\w\S*/g, (w) => w[0].toUpperCase() + w.slice(1).toLowerCase()));
    else if (type === "reverse") setText((t) => t.split(/\s+/).reverse().join(" "));
  }

  return (
      <main className={styles.page}>
        <h1 className={styles.h1}>Text editor</h1>
        <p className={styles.muted}>Type below, then apply a transformation.</p>

        <div className={styles.editorBox}>
        <textarea
            className={styles.editorTextarea}
            placeholder="Start typing here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
        />
          <div className={styles.editorActions}>
            <button onClick={() => transform("upper")} className={styles.editorBtn}>UPPERCASE</button>
            <button onClick={() => transform("lower")} className={styles.editorBtn}>lowercase</button>
            <button onClick={() => transform("title")} className={styles.editorBtn}>Title Case</button>
            <button onClick={() => transform("reverse")} className={styles.editorBtn}>Reverse words</button>
            <button onClick={() => setText("")} className={`${styles.editorBtn} ${styles.editorBtnDanger}`}>Clear</button>
          </div>
        </div>

        <div className={styles.editorStats}>
          {[
            { label: "Characters", value: chars },
            { label: "Words", value: words },
            { label: "Lines", value: lines },
          ].map(({ label, value }) => (
              <div key={label} className={styles.statCard}>
                <p className={styles.statLabel}>{label}</p>
                <p className={styles.statValue}>{value}</p>
              </div>
          ))}
        </div>
      </main>
  );
}