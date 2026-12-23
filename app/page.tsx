"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, CheckCheck, Circle, Coffee, Leaf, Plus, Search, Sparkles, Trash2 } from "lucide-react";
import { format, parseISO } from "date-fns";
import clsx from "clsx";
import { categories, useTasks, type Task } from "./lib/tasks";
import SiteHeader from "./components/site-header";


export default function Home() {
  const { tasks, save, error } = useTasks();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<Task["category"]>("Work");
  const [filter, setFilter] = useState("All tasks");
  const [search, setSearch] = useState("");
  const completed = tasks.filter((task) => task.done).length;
  const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
  const visible = tasks.filter((task) => (filter === "All tasks" || (filter === "Completed" ? task.done : !task.done)) && task.title.toLowerCase().includes(search.toLowerCase()));

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) return;
    if (save([{ id: crypto.randomUUID(), title: title.trim(), category, done: false, created: new Date().toISOString() }, ...tasks])) setTitle("");
  }

  return (
    <div className="app-shell">
      <SiteHeader active="tasks" />
      <main>
        <section className="intro">
          <div className="eyebrow"><span /> LESS OVERWHELM. MORE MOMENTUM.</div>
          <h1>Big things start<br />with <span>little wins.</span><Sparkles className="heading-spark" aria-hidden="true" /></h1>
          <p>A little focus goes a long way. Make a plan, check things off,<br className="desktop-break" /> and give yourself credit for showing up.</p>
        </section>
        <section className="dashboard" aria-label="Task dashboard">
          <div className="workspace">
            <div className="section-heading"><div><span className="eyebrow small">ONE THING AT A TIME</span><h2>Your everyday, organized.</h2></div><span className="desk-icon"><Coffee size={22} /></span></div>
            <form onSubmit={addTask} className="add-form">
              <label className="sr-only" htmlFor="task-title">New task</label>
              <input id="task-title" placeholder="What’s your next little win?" value={title} onChange={(event) => setTitle(event.target.value)} maxLength={160} required />
              <label className="sr-only" htmlFor="category">Category</label>
              <select id="category" value={category} onChange={(event) => setCategory(event.target.value as Task["category"])}>{categories.map((item) => <option key={item}>{item}</option>)}</select>
              <button className="add-button" type="submit"><Plus size={18} /><span>Add task</span></button>
            </form>
            {error && <p role="alert" className="error">{error}</p>}
            <div className="list-tools">
              <div className="tabs" aria-label="Filter tasks">{["All tasks", "To do", "Completed"].map((item) => <button key={item} className={clsx("tab", filter === item && "active")} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}{item === "All tasks" && <span>{tasks.length}</span>}</button>)}</div>
              <label className="search"><Search size={16} aria-hidden="true" /><input aria-label="Search tasks" placeholder="Search tasks" value={search} onChange={(event) => setSearch(event.target.value)} /></label>
            </div>
            <div className="task-list">
              {visible.map((task) => <div className={clsx("task", task.done && "is-done")} key={task.id}>
                <button className="task-check" aria-label={`${task.done ? "Mark incomplete" : "Complete"}: ${task.title}`} aria-pressed={task.done} onClick={() => save(tasks.map((item) => item.id === task.id ? { ...item, done: !item.done } : item))}>{task.done ? <Check size={15} /> : <Circle size={21} />}</button>
                <div className="task-content"><span className="task-title">{task.title}</span><div className="task-meta"><span className={clsx("category", task.category.toLowerCase())}>{task.category}</span><span>{format(parseISO(task.created), "MMM d")}</span></div></div>
                <button className="delete-button" aria-label={`Delete: ${task.title}`} onClick={() => save(tasks.filter((item) => item.id !== task.id))}><Trash2 size={16} /></button>
              </div>)}
              {visible.length === 0 && <div className="empty"><Leaf size={28} /><h3>A little breathing room.</h3><p>{search ? "No tasks match your search." : "No tasks here. Add a win or try another filter."}</p></div>}
            </div>
            <div className="list-footer"><span><span className="green-dot" />{tasks.length - completed} tasks left. You’ve got this.</span><button disabled={!completed} onClick={() => save(tasks.filter((task) => !task.done))}>Clear completed</button></div>
          </div>
          <aside>
            <section className="progress-card"><div className="card-label"><CheckCheck size={17} /> YOUR MOMENTUM</div><h2>A little better,<br />every day.</h2><p>Every checkmark is a step forward.</p><div className="progress-ring" style={{ background: `conic-gradient(#375c42 ${progress}%, #e1e8d9 0)` }} role="img" aria-label={`${progress}% of tasks completed`}><div><strong>{progress}<span>%</span></strong><span>looking good</span></div></div><div className="progress-stats"><div><strong>{completed}</strong><span>Completed</span></div><div><strong>{tasks.length - completed}</strong><span>To go</span></div></div></section>
            <section className="note-card"><Sparkles size={20} /><p>“You don’t have to do it all.<br />Just do the next small thing.”</p><span>A FRIENDLY REMINDER</span></section>
          </aside>
        </section>
        <footer><span><Leaf size={15} /> A simpler space for a clearer mind.</span><span>Made for the little things <ArrowUpRight size={14} /></span></footer>
      </main>
    </div>
  );
}
