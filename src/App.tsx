import { useState, useMemo } from "react";
import {
  useTasksState,
  useTasksActions,
} from "./context/TasksContext";

import TaskItem from "./components/TaskItem";
import TaskFilter from "./components/TaskFilter";
import type { Task } from "./types/Task";

function App() {
  const [filter, setFilter] = useState<
    "all" | "active" | "completed"
  >("all");

  const { tasks, editingId, editingText } = useTasksState();

  const {
    deleteTask,
    toggleTask,
    startEdit,
    setEditText,
    saveEdit,
  } = useTasksActions();

  const filteredTasks = useMemo(() => {
    return tasks.filter((task: Task) => {
      if (filter === "active") return !task.completed;
      if (filter === "completed") return task.completed;
      return true;
    });
  }, [tasks, filter]);

  return (
    <div>
      <h1>Task Manager</h1>

      <TaskFilter
        currentFilter={filter}
        onFilterChange={setFilter}
      />

      <ul>
        {filteredTasks.map((task: Task) =>
          editingId === task.id ? (
            <li key={task.id}>
              <input
                value={editingText}
                onChange={(e) =>
                  setEditText(e.target.value)
                }
              />
              <button onClick={saveEdit}>Save</button>
            </li>
          ) : (
            <TaskItem
              key={task.id}
              task={task}
              onDelete={deleteTask}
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