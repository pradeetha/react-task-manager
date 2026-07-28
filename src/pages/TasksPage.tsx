import { useState, useMemo } from "react";
import { useTasksContext } from "../context/TasksContext";

import TaskFilter from "../components/TaskFilter";
import TaskForm from "../components/tasks/TaskForm";
import TaskList from "../components/tasks/TaskList";

import type { Task } from "../types/Task";


function TasksPage() {

  const [filter, setFilter] = useState<
    "all" | "active" | "completed"
  >("all");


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

      if (filter === "active") {
        return !task.completed;
      }

      if (filter === "completed") {
        return task.completed;
      }

      return true;

    });

  }, [tasks, filter]);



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


      <TaskForm
        onAddTask={addTask}
        loading={loading}
      />


      <TaskFilter
        currentFilter={filter}
        onFilterChange={setFilter}
      />



      {loading && (
        <p>Processing...</p>
      )}


      {error && (
        <p style={{ color: "red" }}>
          {error}
        </p>
      )}



      <TaskList

        tasks={filteredTasks}

        editingId={editingId}

        editingText={editingText}

        onDelete={handleDelete}

        onToggle={toggleTask}

        onEdit={startEdit}

        onEditText={setEditText}

        onSaveEdit={saveEdit}

      />

    </div>

  );
}


export default TasksPage;