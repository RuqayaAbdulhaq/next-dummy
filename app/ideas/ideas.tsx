"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Leaf, Lightbulb, Plus } from "lucide-react";
import clsx from "clsx";
import SiteHeader from "../components/site-header";
import { useTasks, type Task } from "../lib/tasks";

const ideas: { title: string; description: string; category: Task["category"] }[] = [
  { title: "Write down your top three priorities", description: "Give your day a little direction before the busy part begins.", category: "Work" },
  { title: "Take a ten-minute walk", description: "Step away from your screen and make room for a fresh perspective.", category: "Personal" },
  { title: "Read one chapter of a book", description: "A few pages today can become a new habit tomorrow.", category: "Learning" },
  { title: "Tidy one corner of your workspace", description: "You don’t need to organize everything. Start with one small spot.", category: "Work" },
  { title: "Send a kind message to a friend", description: "A little connection can make someone’s day, including yours.", category: "Personal" },
  { title: "Try one new keyboard shortcut", description: "Learn something tiny that makes an everyday task a little easier.", category: "Learning" },
];

export default function Ideas() {
  const { tasks, save, error } = useTasks();
  const [message, setMessage] = useState("");

  function addIdea(idea: typeof ideas[number]) {
    if (tasks.some((task) => task.title === idea.title)) return;
    const task: Task = { id: crypto.randomUUID(), title: idea.title, category: idea.category, done: false, created: new Date().toISOString() };
    if (save([task, ...tasks])) setMessage(`Added “${idea.title}” to your tasks.`);
  }

  return (
    <div className="app-shell">
      <SiteHeader active="ideas" />
      <main>
        <section className="intro">
          <div className="eyebrow"><span /> A SMALL SPARK GOES A LONG WAY</div>
          <h1>Make room for<br /><span>a little inspiration.</span></h1>
          <p>Not sure where to start? Pick something small.<br />Add an idea to your list and make it your own little win.</p>
        </section>
        {error && <p className="error" role="alert">{error}</p>}
        <p className="idea-message" role="status">{message}</p>
        <section className="ideas-grid" aria-label="Task ideas">
          {ideas.map((idea) => {
            const added = tasks.some((task) => task.title === idea.title);
            return (
              <article className="workspace idea-card" key={idea.title}>
                <div className="idea-card-top"><Lightbulb size={22} aria-hidden="true" /><span className={clsx("category", idea.category.toLowerCase())}>{idea.category}</span></div>
                <h2>{idea.title}</h2>
                <p>{idea.description}</p>
                <button className="idea-add" disabled={added} onClick={() => addIdea(idea)} aria-label={`${added ? "Already added" : "Add task"}: ${idea.title}`}>
                  {added ? <Check size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
                  {added ? "On your list" : "Add to my tasks"}
                </button>
              </article>
            );
          })}
        </section>
        <Link href="/" className="back-to-tasks">Go to your task list <ArrowUpRight size={16} aria-hidden="true" /></Link>
        <footer><span><Leaf size={15} aria-hidden="true" /> A simpler space for a clearer mind.</span><span>Start small. See where it takes you.</span></footer>
      </main>
    </div>
  );
}
