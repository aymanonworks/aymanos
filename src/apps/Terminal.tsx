"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { PROMPT, runCommand } from "@/lib/terminal";
import { useShell } from "@/store/shell";
import { projectAppId } from "./projectApps";
import type { AppProps } from "./registry";
import styles from "./Terminal.module.css";

const WELCOME = "AymanOS terminal. Type 'help' to see commands.";

export function Terminal({ openApp, hasApp, apps }: AppProps) {
  const shutdown = useShell((s) => s.shutdown);
  const [lines, setLines] = useState<string[]>([WELCOME]);
  const [input, setInput] = useState("");
  const history = useRef<string[]>([]);
  const historyIndex = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [lines]);

  const submit = () => {
    const raw = input.trim();
    setInput("");
    if (raw) history.current.push(raw);
    historyIndex.current = history.current.length;

    const { output, effect } = runCommand(raw, { apps, hasApp, projectAppId });
    if (effect?.type === "clear") {
      setLines([]);
      return;
    }
    setLines((prev) => [...prev, `${PROMPT} ${raw}`, ...(output ? [output, ""] : [])]);
    if (effect?.type === "open") window.setTimeout(() => openApp(effect.id), 150);
    if (effect?.type === "shutdown") window.setTimeout(shutdown, 400);
  };

  const recall = (step: number) => {
    const h = history.current;
    if (!h.length) return;
    historyIndex.current = Math.max(0, Math.min(h.length, historyIndex.current + step));
    setInput(h[historyIndex.current] ?? "");
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") submit();
    else if (e.key === "ArrowUp") recall(-1);
    else if (e.key === "ArrowDown") recall(1);
    else return;
    e.preventDefault();
  };

  return (
    <div className={styles.term} onClick={() => inputRef.current?.focus()}>
      <pre className={styles.out} aria-live="polite">
        {lines.join("\n")}
      </pre>
      <div className={styles.inputRow}>
        <span className={styles.prompt} aria-hidden="true">
          {PROMPT}
        </span>
        <input
          ref={inputRef}
          className={styles.input}
          aria-label="Terminal command"
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
        />
      </div>
      <div ref={endRef} />
    </div>
  );
}
