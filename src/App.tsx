import { useState, useMemo } from "react";
import { useTasksContext } from "./context/TasksContext";

import TaskItem from "./components/TaskItem";
import TaskFilter from "./components/TaskFilter";
import type { Task } from "./types/Task";

function App() {
  const [filter, setFilter] = useState<
    "all" | "active" | "completed"
  >("all");

  const [newTask, setNewTask] = useState("");

  const {
    tasks,
    editingId,
    editingText,
    deleteTask,
    toggleTask,
    startEdit,
    setEditText,
    saveEdit,
    addTask,
    loading,
    error,
  } = useTasksContext();

  const filteredTasks = useMemo(() => {
    return tasks.filter((task: Task) => {
      if (filter === "active") return !task.completed;
      if (filter === "completed") return task.completed;
      return true;
    });
  }, [tasks, filter]);

  const handleAddTask = async () => {
    if (!newTask.trim()) return;

    await addTask(newTask);
    setNewTask("");
  };

  const handleDelete = (id: string) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this task?"
  );

  if (!confirmed) return;

  deleteTask(id);
};

  return (
    
    <div>
      <h1>Task Manager</h1>

      <TaskFilter
        currentFilter={filter}
        onFilterChange={setFilter}
      />

      {/* ADD TASK UI */}
      <div style={{ margin: "1rem 0" }}>
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleAddTask();
          }}
          placeholder="Enter new task"
        />

        <button
          onClick={handleAddTask}
          disabled={loading || !newTask.trim()}
        >
          {loading ? "Adding..." : "Add Task"}
        </button>
      </div>

      {/* Async UI */}
      {loading && <p>Processing...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {filteredTasks.map((task: Task) =>
          editingId === task.id ? (
            <li key={task.id}>
              <input
                value={editingText}
                onChange={(e) => setEditText(e.target.value)}
              />
              <button onClick={saveEdit}>Save</button>
            </li>
          ) : (
            <TaskItem
              key={task.id}
              task={task}
              onDelete={handleDelete}
              onToggle={toggleTask}
              onEdit={startEdit}
            />
          )
        )}
      </ul>
    </div>
  );
}

export default App;