import type { Task } from "../types/Task";
import { memo } from "react";

type TaskItemProps = {
  task: Task;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
};


function TaskItem({
  task,
  onDelete,
  onToggle,
  onEdit,
}: TaskItemProps) {
  console.log("render:", task.id);
  return (
    <li>
      <span
        onClick={() => onToggle(task.id)}
        style={{
          textDecoration: task.completed
            ? "line-through"
            : "none",
          cursor: "pointer",
        }}
      >
        {task.title}
      </span>

      <button onClick={() => onEdit(task)}>
        Edit
      </button>
      <button onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </li>
  );
}

export default memo(TaskItem);