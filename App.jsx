
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  // Load previously saved tasks from Local Storage
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("taskflow-tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // Store values entered in the task form
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Study");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");

  // Search, filter and edit states
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [editingId, setEditingId] = useState(null);

  // Save tasks whenever the task list changes
  useEffect(() => {
    localStorage.setItem("taskflow-tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add a new task or update an existing task
  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) {
      alert("Please enter a task title.");
      return;
    }

    if (editingId !== null) {
      setTasks(
        tasks.map((task) =>
          task.id === editingId
            ? {
                ...task,
                title,
                description,
                category,
                priority,
                dueDate,
              }
            : task
        )
      );

      setEditingId(null);
    } else {
      const newTask = {
        id: Date.now(),
        title,
        description,
        category,
        priority,
        dueDate,
        completed: false,
        createdAt: new Date().toLocaleDateString(),
      };

      setTasks([newTask, ...tasks]);
    }

    resetForm();
  }

  // Clear the form after saving
  function resetForm() {
    setTitle("");
    setDescription("");
    setCategory("Study");
    setPriority("Medium");
    setDueDate("");
    setEditingId(null);
  }

  // Delete a task
  function deleteTask(id) {
    if (window.confirm("Are you sure you want to delete this task?")) {
      setTasks(tasks.filter((task) => task.id !== id));
    }
  }

  // Mark a task as completed or pending
  function toggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  // Load task details into the form for editing
  function editTask(task) {
    setTitle(task.title);
    setDescription(task.description);
    setCategory(task.category);
    setPriority(task.priority);
    setDueDate(task.dueDate);
    setEditingId(task.id);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Calculate dashboard statistics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  const progress =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

  // Search and filter tasks
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.description.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (filter === "Pending" && !task.completed) ||
      (filter === "Completed" && task.completed);

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="app">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">✓</span>
          <h2>TaskFlow</h2>
        </div>

        <p className="sidebar-label">WORKSPACE</p>

        <div className="sidebar-item active">
          <span>▦</span> My Tasks
        </div>

        <div className="sidebar-item">
          <span>◷</span> Productivity
        </div>

        <div className="sidebar-bottom">
          <div className="profile-avatar">P</div>
          <div>
            <strong>My Workspace</strong>
            <p>Personal Task Manager</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="welcome">YOUR PERSONAL WORKSPACE</p>
            <h1>My Tasks</h1>
            <p className="subtitle">
              Organize your work. Achieve your goals.
            </p>
          </div>

          <div className="today-badge">
            <span>📅</span>
            {new Date().toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </div>
        </header>

        {/* Dashboard Cards */}
        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple">▦</div>
            <p>Total Tasks</p>
            <h2>{totalTasks}</h2>
            <span>All your tasks</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">◷</div>
            <p>Pending</p>
            <h2>{pendingTasks}</h2>
            <span>Tasks to complete</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">✓</div>
            <p>Completed</p>
            <h2>{completedTasks}</h2>
            <span>Tasks finished</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">↗</div>
            <p>Progress</p>
            <h2>{progress}%</h2>
            <span>Overall completion</span>
          </div>
        </section>

        {/* Progress Section */}
        <section className="progress-card">
          <div className="progress-heading">
            <div>
              <h3>Productivity Overview</h3>
              <p>Keep moving forward, one task at a time.</p>
            </div>

            <strong>{progress}%</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </section>

        {/* Task Form */}
        <section className="form-card">
          <div className="section-heading">
            <div>
              <h2>{editingId !== null ? "Edit Task" : "Create a New Task"}</h2>
              <p>Add details to organize your work efficiently.</p>
            </div>

            <span className="heading-icon">＋</span>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Task Title *</label>
              <input
                type="text"
                placeholder="What do you need to do?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                placeholder="Add more details about your task..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="3"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option>Study</option>
                  <option>Work</option>
                  <option>Personal</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>

              <div className="form-group">
                <label>Due Date</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                />
              </div>
            </div>

            <div className="form-actions">
              {editingId !== null && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}

              <button type="submit" className="submit-btn">
                {editingId !== null ? "Save Changes" : "+ Add Task"}
              </button>
            </div>
          </form>
        </section>

        {/* Task List */}
        <section className="tasks-section">
          <div className="section-heading">
            <div>
              <h2>Task List</h2>
              <p>Manage and track your daily activities.</p>
            </div>
            <span className="task-count">{filteredTasks.length} Tasks</span>
          </div>

          {/* Search and Filter */}
          <div className="task-toolbar">
            <input
              type="text"
              placeholder="🔍 Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <div className="filter-buttons">
              {["All", "Pending", "Completed"].map((option) => (
                <button
                  key={option}
                  className={filter === option ? "filter active-filter" : "filter"}
                  onClick={() => setFilter(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Display Tasks */}
          <div className="task-list">
            {filteredTasks.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">✓</div>
                <h3>No tasks found</h3>
                <p>Add a new task or try a different search.</p>
              </div>
            ) : (
              filteredTasks.map((task) => (
                <div
                  className={`task-item ${task.completed ? "completed-task" : ""}`}
                  key={task.id}
                >
                  <button
                    className={`check-button ${task.completed ? "checked" : ""}`}
                    onClick={() => toggleTask(task.id)}
                    aria-label="Toggle task completion"
                  >
                    {task.completed ? "✓" : ""}
                  </button>

                  <div className="task-details">
                    <h3>{task.title}</h3>

                    {task.description && <p>{task.description}</p>}

                    <div className="task-tags">
                      <span className="category-tag">{task.category}</span>

                      <span className={`priority-tag ${task.priority.toLowerCase()}`}>
                        {task.priority} Priority
                      </span>

                      {task.dueDate && (
                        <span className="date-tag">
                          📅 {task.dueDate}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="task-actions">
                    <button onClick={() => editTask(task)} title="Edit task">
                      ✎
                    </button>

                    <button
                      onClick={() => deleteTask(task.id)}
                      title="Delete task"
                    >
                      🗑
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        <footer>
          <p>TaskFlow © 2026 | Built with React</p>
          <p>Plan better. Work smarter. Achieve more.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
