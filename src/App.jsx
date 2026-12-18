
import { useState } from "react";
import "./App.css";

const initialTasks = [
  { id: 1, title: "Design homepage UI", project: "Website Redesign", time: "10:00 AM", done: false, priority: "High" },
  { id: 2, title: "Complete React components", project: "Development", time: "12:30 PM", done: false, priority: "Medium" },
  { id: 3, title: "Review project requirements", project: "Planning", time: "02:00 PM", done: true, priority: "Low" },
  { id: 4, title: "Update documentation", project: "Development", time: "04:00 PM", done: false, priority: "Medium" },
];

function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [filter, setFilter] = useState("All");

  const completed = tasks.filter((task) => task.done).length;
  const visibleTasks = tasks.filter((task) => {
    if (filter === "All") return true;
    if (filter === "Completed") return task.done;
    return !task.done;
  });

  function toggleTask(id) {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2 className="logo">✦ TaskFlow</h2>
        <p className="section-label">MENU</p>
        <a className="nav active" href="#overview">▦ Overview</a>
        <a className="nav" href="#tasks">✓ My Tasks</a>
        <a className="nav" href="#projects">▣ Projects</a>
        <a className="nav" href="#calendar">▦ Calendar</a>
        <div className="profile">
          <div className="avatar">AB</div>
          <div><strong>My Workspace</strong><small>Free Plan</small></div>
        </div>
      </aside>

      <main className="main-content" id="overview">
        <header className="topbar">
          <div>
            <p className="muted">Workspace / Overview</p>
            <h1>My Dashboard</h1>
          </div>
          <div className="top-right">
            <span className="date">◷ December 19, 2026</span>
            <div className="avatar">AB</div>
          </div>
        </header>

        <section className="welcome">
          <div>
            <p>YOUR WORKSPACE</p>
            <h2>Good morning! 👋</h2>
            <span>Let's make today productive.</span>
          </div>
          <div className="welcome-icon">✦</div>
        </section>

        <section className="stats">
          <div className="stat-card">
            <span>Total Tasks</span><h2>{tasks.length}</h2><small>All your tasks</small>
          </div>
          <div className="stat-card">
            <span>Completed</span><h2>{completed}</h2><small>Tasks finished</small>
          </div>
          <div className="stat-card">
            <span>In Progress</span><h2>{tasks.length - completed}</h2><small>Tasks remaining</small>
          </div>
          <div className="stat-card">
            <span>Completion</span><h2>{tasks.length ? Math.round(completed / tasks.length * 100) : 0}%</h2><small>Overall progress</small>
          </div>
        </section>

        <section className="tasks-section" id="tasks">
          <div className="task-heading">
            <div><h2>Today's Tasks</h2><p className="muted">Manage your daily activities</p></div>
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option>All</option>
              <option>Pending</option>
              <option>Completed</option>
            </select>
          </div>

          <div className="task-list">
            {visibleTasks.map((task) => (
              <div className="task-row" key={task.id}>
                <button
                  className={`check ${task.done ? "checked" : ""}`}
                  onClick={() => toggleTask(task.id)}
                  aria-label="Toggle task completion"
                >
                  {task.done ? "✓" : ""}
                </button>
                <div className="task-info">
                  <strong className={task.done ? "finished" : ""}>{task.title}</strong>
                  <small>{task.project}</small>
                </div>
                <span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span>
                <span className="task-time">{task.time}</span>
              </div>
            ))}
            {visibleTasks.length === 0 && <p className="empty">No tasks in this category.</p>}
          </div>
        </section>

        <footer>TaskFlow <span>·</span> Stay focused. Get things done.</footer>
      </main>
    </div>
  );
}

export default App;
