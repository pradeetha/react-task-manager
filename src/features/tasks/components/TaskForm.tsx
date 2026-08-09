import { useState } from "react";
import Button from "../../../shared/components/Button";
type TaskFormProps = {
  onAddTask: (title: string) => Promise<void>;
  loading: boolean;
};

function TaskForm({
  onAddTask,
  loading,
}: TaskFormProps) {

  const [newTask, setNewTask] = useState("");

  const handleAddTask = async () => {
    if (!newTask.trim()) return;

    await onAddTask(newTask);
    setNewTask("");
  };

  return (
    <div style={{ margin: "1rem 0" }}>
      <input
        value={newTask}
        onChange={(e) =>
          setNewTask(e.target.value)
        }
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleAddTask();
          }
        }}
        placeholder="Enter new task"
      />

      <Button
        onClick={handleAddTask}
        disabled={loading || !newTask.trim()}
      >
        {loading ? "Adding..." : "Add Task"}
      </Button>
    </div>
  );
}

export default TaskForm;