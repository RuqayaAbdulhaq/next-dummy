"use client";

import Link from "next/link";
import { ArrowUpRight, ChartNoAxesCombined, CheckCheck, Leaf, ListTodo } from "lucide-react";
import { format, parseISO } from "date-fns";
import clsx from "clsx";
import SiteHeader from "../components/site-header";
import { categories, useTasks } from "../lib/tasks";

export default function Insights() {
  const { tasks } = useTasks();
  const completed = tasks.filter((task) => task.done).length;
  const progress = tasks.length ? Math.round(completed / tasks.length * 100) : 0;
  const recent = [...tasks]
    .sort((a, b) => parseISO(b.created).getTime() - parseISO(a.created).getTime())
    .slice(0, 5);

  return (
    <div className="app-shell">
      <SiteHeader active="insights" />
      <main>
        <section className="intro">
          <div className="eyebrow"><span /> A LITTLE PERSPECTIVE</div>
          <h1>Look at your<br /><span>little progress.</span></h1>
          <p>A moment to see how far you’ve come.<br />Here’s how your current task list is shaping up.</p>
        </section>
        <section className="insight-stats" aria-label="Task totals">
          <article className="workspace stat-card"><ListTodo size={20} aria-hidden="true" /><h2>Total tasks</h2><strong data-testid="total-tasks">{tasks.length}</strong><p>All the things on your list</p></article>
          <article className="workspace stat-card"><CheckCheck size={20} aria-hidden="true" /><h2>Completed tasks</h2><strong data-testid="completed-tasks">{completed}</strong><p>{tasks.length - completed} still to go</p></article>
          <article className="workspace stat-card"><ChartNoAxesCombined size={20} aria-hidden="true" /><h2>Completion rate</h2><strong data-testid="completion-rate">{progress}%</strong><p>{tasks.length ? "One checkmark at a time" : "A fresh start awaits"}</p></article>
        </section>
        <section className="insight-grid">
          <div className="workspace">
            <div className="section-heading"><div><span className="eyebrow small">MAKE ROOM FOR EVERY PART OF LIFE</span><h2>Your categories</h2></div><Leaf size={22} aria-hidden="true" /></div>
            <div className="category-breakdown">
              {categories.map((category) => {
                const items = tasks.filter((task) => task.category === category);
                const done = items.filter((task) => task.done).length;
                const percent = items.length ? Math.round(done / items.length * 100) : 0;
                return (
                  <div className="category-summary" key={category}>
                    <div className="category-summary-label"><span className={clsx("category", category.toLowerCase())}>{category}</span><span>{done} of {items.length} complete</span></div>
                    <progress max={100} value={percent} aria-label={`${category}: ${percent}% complete`} />
                  </div>
                );
              })}
            </div>
            <p className="insight-note">Totals reflect your current list. Deleted and cleared tasks are not included.</p>
          </div>
          <div className="workspace">
            <div className="section-heading"><div><span className="eyebrow small">YOUR LATEST LITTLE PLANS</span><h2>Recently added</h2></div></div>
            {recent.length ? <ul className="recent-tasks">{recent.map((task) => (
              <li key={task.id}>
                <div><span className="task-title">{task.title}</span><span className="recent-meta">Added {format(parseISO(task.created), "MMM d, yyyy")} · {task.category}</span></div>
                <span className={clsx("recent-status", task.done && "complete")}>{task.done ? "Done" : "To do"}</span>
              </li>
            ))}</ul> : <div className="empty"><Leaf size={28} aria-hidden="true" /><h3>A fresh page.</h3><p>Add your first task to start building momentum.</p></div>}
            <Link className="back-to-tasks" href="/">Make your next little win <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </section>
        <footer><span><Leaf size={15} aria-hidden="true" /> A simpler space for a clearer mind.</span><span>Your progress, at your pace.</span></footer>
      </main>
    </div>
  );
}
