import { useState } from 'react'
import type { Task } from "./types/Task";
import TaskItem from "./components/TaskItem";
import './App.css'
import TaskFilter from './components/TaskFilter';

// type Task = {
//   id: string;
//   title: string;
//   completed: boolean;
// };

function App() {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [tasks, setTasks] = useState<Task[]>([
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
  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  function handleDelete(id: string) {
    setTasks(tasks.filter((task) => task.id !== id));
  }
  function handleToggle(id: string) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }
  function handleEdit(task: Task) {
    setEditingId(task.id);
    setEditingText(task.title);
  }
  function handleSave(id: string) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, title: editingText }
          : task
      )
    );

    setEditingId(null);
    setEditingText("");
  }


  return (
    <div>
      <h1>Task Manager</h1>
      <TaskFilter
        currentFilter={filter}
        onFilterChange={setFilter}
      />
      <ul>
        {filteredTasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onDelete={handleDelete}
            onToggle={handleToggle}
          />
        ))}
      </ul>
    </div>
  )
}

export default App
