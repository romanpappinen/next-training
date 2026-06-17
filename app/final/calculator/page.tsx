"use client";

import { useState } from "react";
import styles from "../final.module.css";

type CalcState = {
  display: string;
  prev: number | null;
  op: string | null;
  reset: boolean;
};

const initial: CalcState = { display: "0", prev: null, op: null, reset: false };

export default function CalculatorPage() {
  const [state, setState] = useState<CalcState>(initial);
  const [expr, setExpr] = useState("");

  function handleNum(d: string) {
    setState((s) => ({
      ...s,
      display: s.reset ? d : s.display === "0" ? d : s.display + d,
      reset: false,
    }));
  }

  function handleDot() {
    setState((s) => {
      if (s.reset) return { ...s, display: "0.", reset: false };
      if (s.display.includes(".")) return s;
      return { ...s, display: s.display + "." };
    });
  }

  function handleAC() {
    setState(initial);
    setExpr("");
  }

  function handleSign() {
    setState((s) => ({ ...s, display: String(-parseFloat(s.display)) }));
  }

  function handlePct() {
    setState((s) => ({ ...s, display: String(parseFloat(s.display) / 100) }));
  }

  function compute(a: number, b: number, op: string): number {
    if (op === "+") return a + b;
    if (op === "−") return a - b;
    if (op === "×") return a * b;
    if (op === "÷") return b === 0 ? NaN : a / b;
    return b;
  }

  function handleOp(op: string) {
    setState((s) => {
      const cur = parseFloat(s.display);
      if (s.op && !s.reset) {
        const result = compute(s.prev!, cur, s.op);
        setExpr(`${result} ${op}`);
        return { display: String(parseFloat(result.toFixed(9))), prev: result, op, reset: true };
      }
      setExpr(`${cur} ${op}`);
      return { ...s, prev: cur, op, reset: true };
    });
  }

  function handleEq() {
    setState((s) => {
      if (!s.op || s.prev === null) return s;
      const b = parseFloat(s.display);
      const result = compute(s.prev, b, s.op);
      setExpr(`${s.prev} ${s.op} ${b} =`);
      return {
        display: isNaN(result) ? "Error" : String(parseFloat(result.toFixed(9))),
        prev: null,
        op: null,
        reset: true,
      };
    });
  }

  const fmt = (v: string) => {
    const n = parseFloat(v);
    if (isNaN(n)) return v;
    return Number.isInteger(n) ? String(n) : String(parseFloat(n.toFixed(9)));
  };

  return (
      <main className={styles.page}>
        <h1 className={styles.h1}>Calculator</h1>

        <div className={styles.calcWrap}>
          <div className={styles.calcDisplay}>
            <p className={styles.calcExpr}>{expr}</p>
            <p className={styles.calcValue}>{fmt(state.display)}</p>
          </div>

          <div className={styles.calcGrid}>
            <button onClick={handleAC} className={`${styles.calcBtn} ${styles.calcBtnGray}`}>AC</button>
            <button onClick={handleSign} className={`${styles.calcBtn} ${styles.calcBtnGray}`}>+/−</button>
            <button onClick={handlePct} className={`${styles.calcBtn} ${styles.calcBtnGray}`}>%</button>
            <button onClick={() => handleOp("÷")} className={`${styles.calcBtn} ${styles.calcBtnOp}`}>÷</button>

            <button onClick={() => handleNum("7")} className={styles.calcBtn}>7</button>
            <button onClick={() => handleNum("8")} className={styles.calcBtn}>8</button>
            <button onClick={() => handleNum("9")} className={styles.calcBtn}>9</button>
            <button onClick={() => handleOp("×")} className={`${styles.calcBtn} ${styles.calcBtnOp}`}>×</button>

            <button onClick={() => handleNum("4")} className={styles.calcBtn}>4</button>
            <button onClick={() => handleNum("5")} className={styles.calcBtn}>5</button>
            <button onClick={() => handleNum("6")} className={styles.calcBtn}>6</button>
            <button onClick={() => handleOp("−")} className={`${styles.calcBtn} ${styles.calcBtnOp}`}>−</button>

            <button onClick={() => handleNum("1")} className={styles.calcBtn}>1</button>
            <button onClick={() => handleNum("2")} className={styles.calcBtn}>2</button>
            <button onClick={() => handleNum("3")} className={styles.calcBtn}>3</button>
            <button onClick={() => handleOp("+")} className={`${styles.calcBtn} ${styles.calcBtnOp}`}>+</button>

            <button onClick={() => handleNum("0")} className={`${styles.calcBtn} ${styles.calcBtnWide}`}>0</button>
            <button onClick={handleDot} className={styles.calcBtn}>.</button>
            <button onClick={handleEq} className={`${styles.calcBtn} ${styles.calcBtnEq}`}>=</button>
          </div>
        </div>
      </main>
  );
}