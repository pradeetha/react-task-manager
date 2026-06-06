import type { Task } from "../types/Task";

type TaskItemProps = {
  task: Task;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
};

function TaskItem({
  task,
  onDelete,
  onToggle,
}: TaskItemProps) {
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

      <button onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </li>
  );
}

export default TaskItem;