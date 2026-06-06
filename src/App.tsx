import { useState, useEffect, useMemo, useCallback } from 'react'
import type { Task } from "./types/Task";
import TaskItem from "./components/TaskItem";
import './App.css'
import TaskFilter from './components/TaskFilter';
import { useLocalStorage } from "./hooks/useLocalStorage";



function App() {

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [tasks, setTasks] = useLocalStorage<Task[]>("tasks", [
    {
      id: "1",
      title: "Learn React",
      completed: false,
    },
    {
      id: "2",
      title: "Build Task Manager",
      completed: false,
    },
  ]);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (filter === "active") return !task.completed;
      if (filter === "completed") return task.completed;
      return true;
    });
  }, [tasks, filter]);

  const handleDelete = useCallback((id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  const handleToggle = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }, []);
  const handleEdit = useCallback((task: Task) => {
    setEditingId(task.id);
    setEditingText(task.title);
  }, []);
  const handleSave = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, title: editingText }
          : task
      )
    );

    setEditingId(null);
    setEditingText("");
  }, [editingText]);


  return (
    <div>
      <h1>Task Manager</h1>
      <TaskFilter
        currentFilter={filter}
        onFilterChange={setFilter}
      />
<ul>
  {filteredTasks.map(task =>
    editingId === task.id ? (
      <li key={task.id}>
        <input
          value={editingText}
          onChange={(e) => setEditingText(e.target.value)}
        />
        <button onClick={() => handleSave(task.id)}>Save</button>
      </li>
    ) : (
      <TaskItem
        key={task.id}
        task={task}
        onDelete={handleDelete}
        onToggle={handleToggle}
        onEdit={handleEdit}
      />
    )
  )}
</ul>
    </div>
  )
}

export default App
