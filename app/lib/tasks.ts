"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { parseISO } from "date-fns";

export type Task = { id: string; title: string; category: "Work" | "Personal" | "Learning"; done: boolean; created: string };
const storageKey = "little-wins-tasks-v1";
export const categories = ["Work", "Personal", "Learning"] as const;
const initialTasks: Task[] = [
  { id: "1", title: "Launch something small", category: "Work", done: false, created: "2026-12-23" },
  { id: "2", title: "Take a screen-free coffee break", category: "Personal", done: false, created: "2026-12-23" },
  { id: "3", title: "Learn one new TypeScript trick", category: "Learning", done: false, created: "2026-12-23" },
  { id: "4", title: "Make a little space for a big idea", category: "Personal", done: true, created: "2026-12-23" },
];
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("tasks-changed", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("tasks-changed", callback);
  };
}
function getSnapshot() {
  try { return localStorage.getItem(storageKey); } catch { return null; }
}
function readTasks(value: string | null): Task[] {
  if (!value) return initialTasks;
  try {
    const parsed: unknown = JSON.parse(value);
    if (Array.isArray(parsed) && parsed.every((task) => task && typeof task.id === "string" && typeof task.title === "string" && categories.includes(task.category) && typeof task.done === "boolean" && typeof task.created === "string" && !Number.isNaN(parseISO(task.created).getTime()))) return parsed;
  } catch { /* An invalid saved value falls back to the demo tasks. */ }
  return initialTasks;
}

export function useTasks() {
  const saved = useSyncExternalStore(subscribe, getSnapshot, () => null);
  const tasks = useMemo(() => readTasks(saved), [saved]);
  const [error, setError] = useState("");
  function save(next: Task[]) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      window.dispatchEvent(new Event("tasks-changed"));
      setError("");
      return true;
    } catch {
      setError("Your browser could not save changes. Allow local storage and try again.");
      return false;
    }
  }
  return { tasks, save, error };
}
