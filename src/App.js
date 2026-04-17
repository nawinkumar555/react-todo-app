import { useState, useEffect } from "react";
import './App.css';

function App() {
  const [task, setTask] = useState("");
  const [filter, setFilter] = useState("all"); // NEW: Memory for which tab is active
  
  const [tasksList, setTasksList] = useState(() => {
    const savedTasks = localStorage.getItem("my-secret-todos");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem("my-secret-todos", JSON.stringify(tasksList));
  }, [tasksList]);

  const handleAddTask = () => {
    if (task.trim() === "") return; 
    const newTask = { id: Date.now(), text: task, isDone: false };
    setTasksList([...tasksList, newTask]);
    setTask(""); 
  };

  const handleDeleteTask = (idToRemove) => {
    setTasksList(tasksList.filter(t => t.id !== idToRemove));
  };

  const handleToggleDone = (idToToggle) => {
    setTasksList(tasksList.map(t => 
      t.id === idToToggle ? { ...t, isDone: !t.isDone } : t
    ));
  };

  // NEW: Logic to filter the tasks before showing them
  const filteredTasks = tasksList.filter(t => {
    if (filter === "active") return !t.isDone;
    if (filter === "completed") return t.isDone;
    return true; // "all"
  });

  // NEW: Quick math to count unfinished tasks
  const pendingCount = tasksList.filter(t => !t.isDone).length;

  return (
    <div className="page-wrapper">
      <div className="app-container">
        <h1>Task Master</h1>
        
        <div className="input-group">
          <input 
            type="text" 
            placeholder="What needs to be done?" 
            value={task}
            onChange={(event) => setTask(event.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddTask()} // NEW: Press Enter to add
          />
          <button className="add-btn" onClick={handleAddTask}>Add</button>
        </div>

        {/* NEW: Filter Tabs */}
        <div className="filter-group">
          <button className={filter === "all" ? "active-filter" : ""} onClick={() => setFilter("all")}>All</button>
          <button className={filter === "active" ? "active-filter" : ""} onClick={() => setFilter("active")}>Active</button>
          <button className={filter === "completed" ? "active-filter" : ""} onClick={() => setFilter("completed")}>Done</button>
        </div>

        <ul className="task-list">
          {filteredTasks.length === 0 ? (
            <p className="empty-state">No tasks here! Take a break. ☕</p>
          ) : (
            filteredTasks.map((t) => (
              <li key={t.id} className={t.isDone ? "task-done" : ""}>
                <label className="task-label">
                  <input 
                    type="checkbox" 
                    checked={t.isDone}
                    onChange={() => handleToggleDone(t.id)}
                  />
                  <span className="task-text">{t.text}</span>
                </label>
                <button className="delete-btn" onClick={() => handleDeleteTask(t.id)}>✕</button>
              </li>
            ))
          )}
        </ul>

        <div className="footer">
          <p>{pendingCount} tasks remaining</p>
          {tasksList.length > 0 && (
            <button className="clear-btn" onClick={() => setTasksList(tasksList.filter(t => !t.isDone))}>
              Clear Done
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;