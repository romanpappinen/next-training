"use client";

import { useState } from "react";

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

  const btnBase =
    "flex items-center justify-center rounded-xl text-lg py-4 cursor-pointer select-none transition-all active:scale-95";

  return (
    <main className="max-w-sm mx-auto px-6 py-12">
      <h1 className="text-2xl font-medium mb-6">Calculator</h1>

      <div className="bg-zinc-50 border border-zinc-200 rounded-2xl overflow-hidden">
        <div className="px-5 py-4 text-right">
          <p className="text-zinc-400 text-sm min-h-[20px]">{expr}</p>
          <p className="text-4xl font-medium tracking-tight break-all">{fmt(state.display)}</p>
        </div>

        <div className="grid grid-cols-4 gap-px bg-zinc-200">
          {[
            { label: "AC", fn: handleAC, style: "bg-zinc-100 text-zinc-700" },
            { label: "+/−", fn: handleSign, style: "bg-zinc-100 text-zinc-700" },
            { label: "%", fn: handlePct, style: "bg-zinc-100 text-zinc-700" },
            { label: "÷", fn: () => handleOp("÷"), style: "bg-white text-blue-600" },
            { label: "7", fn: () => handleNum("7"), style: "bg-white" },
            { label: "8", fn: () => handleNum("8"), style: "bg-white" },
            { label: "9", fn: () => handleNum("9"), style: "bg-white" },
            { label: "×", fn: () => handleOp("×"), style: "bg-white text-blue-600" },
            { label: "4", fn: () => handleNum("4"), style: "bg-white" },
            { label: "5", fn: () => handleNum("5"), style: "bg-white" },
            { label: "6", fn: () => handleNum("6"), style: "bg-white" },
            { label: "−", fn: () => handleOp("−"), style: "bg-white text-blue-600" },
            { label: "1", fn: () => handleNum("1"), style: "bg-white" },
            { label: "2", fn: () => handleNum("2"), style: "bg-white" },
            { label: "3", fn: () => handleNum("3"), style: "bg-white" },
            { label: "+", fn: () => handleOp("+"), style: "bg-white text-blue-600" },
            { label: "0", fn: () => handleNum("0"), style: "bg-white col-span-2 justify-start pl-6" },
            { label: ".", fn: handleDot, style: "bg-white" },
            { label: "=", fn: handleEq, style: "bg-zinc-900 text-white" },
          ].map(({ label, fn, style }) => (
            <button key={label} onClick={fn} className={`${btnBase} ${style}`}>
              {label}
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
