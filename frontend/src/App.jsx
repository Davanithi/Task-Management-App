import React, { useState } from "react";
import {
  LayoutDashboard,
  CheckCircle,
  Clock,
  ListTodo,
  Plus,
  Search,
  Trash2,
  Edit,
  LogOut,
  CalendarDays
} from "lucide-react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Complete React Project", priority: "High", status: "In Progress" },
    { id: 2, title: "Study Java Programming", priority: "Medium", status: "Pending" },
    { id: 3, title: "Prepare Project Report", priority: "Low", status: "Completed" },
  ]);

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [filter, setFilter] = useState("All");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const addTask = () => {
    if (!title.trim()) return;

    if (editingId) {
      setTasks(tasks.map(task =>
        task.id === editingId
          ? { ...task, title, priority }
          : task
      ));
      setEditingId(null);
    } else {
      setTasks([...tasks, {
        id: Date.now(),
        title,
        priority,
        status: "Pending"
      }]);
    }

    setTitle("");
    setPriority("Medium");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const editTask = (task) => {
    setTitle(task.title);
    setPriority(task.priority);
    setEditingId(task.id);
  };

  const updateStatus = (id, status) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, status } : task
    ));
  };

  const filteredTasks = tasks.filter(task =>
    (filter === "All" || task.status === filter) &&
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">

      <aside className="sidebar">
        <h2>TaskFlow.</h2>

        <div className="menu">
          <p className="active"><LayoutDashboard size={19}/> Dashboard</p>
          <p><ListTodo size={19}/> My Tasks</p>
          <p><CalendarDays size={19}/> Calendar</p>
          <p><CheckCircle size={19}/> Completed</p>
        </div>

        <div className="logout">
          <LogOut size={19}/> Logout
        </div>
      </aside>

      <main className="main">

        <header>
          <div>
            <h1>My Dashboard</h1>
            <p>Manage your tasks and stay productive.</p>
          </div>

          <div className="profile">U</div>
        </header>

        <section className="stats">

          <div className="stat-card">
            <ListTodo />
            <h3>Total Tasks</h3>
            <h2>{tasks.length}</h2>
          </div>

          <div className="stat-card">
            <Clock />
            <h3>Pending</h3>
            <h2>{tasks.filter(t => t.status === "Pending").length}</h2>
          </div>

          <div className="stat-card">
            <LayoutDashboard />
            <h3>In Progress</h3>
            <h2>{tasks.filter(t => t.status === "In Progress").length}</h2>
          </div>

          <div className="stat-card">
            <CheckCircle />
            <h3>Completed</h3>
            <h2>{tasks.filter(t => t.status === "Completed").length}</h2>
          </div>

        </section>

        <section className="task-section">

          <div className="task-heading">
            <div>
              <h2>My Tasks</h2>
              <p>Organize and track your daily activities.</p>
            </div>
          </div>

          <div className="task-form">

            <input
              type="text"
              placeholder="Enter a new task..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <button onClick={addTask}>
              <Plus size={18}/> {editingId ? "Update Task" : "Add Task"}
            </button>

          </div>

          <div className="task-controls">

            <div className="search-box">
              <Search size={18}/>
              <input
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option>All</option>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

          </div>

          <div className="task-list">

            {filteredTasks.map(task => (

              <div className="task-item" key={task.id}>

                <div className="task-info">
                  <h3>{task.title}</h3>

                  <div className="badges">
                    <span className={`priority ${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>

                    <span className={`status ${task.status.toLowerCase().replace(" ", "-")}`}>
                      {task.status}
                    </span>
                  </div>
                </div>

                <div className="task-actions">

                  <select
                    value={task.status}
                    onChange={(e) => updateStatus(task.id, e.target.value)}
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>

                  <button onClick={() => editTask(task)}>
                    <Edit size={18}/>
                  </button>

                  <button onClick={() => deleteTask(task.id)}>
                    <Trash2 size={18}/>
                  </button>

                </div>

              </div>

            ))}

            {filteredTasks.length === 0 && (
              <p className="empty">No tasks found!</p>
            )}

          </div>

        </section>

      </main>
    </div>
  );
}

export default App;