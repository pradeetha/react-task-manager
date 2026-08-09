import type { Task } from "../types/Task";
import { memo } from "react";
import Button from "../../../shared/components/Button";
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

      <Button onClick={() => onEdit(task)}>
        Edit
      </Button>
      <Button onClick={() => onDelete(task.id)}>
        Delete
      </Button>
    </li>
  );
}

export default memo(TaskItem);