import type { Task } from "../types/Task";
import TaskItem from "./TaskItem";
import Button from "../../../shared/components/Button";

type TaskListProps = {
  tasks: Task[];
  editingId: string | null;
  editingText: string;

  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;

  onEditText: (text: string) => void;
  onSaveEdit: () => void;
};

function TaskList({
  tasks,
  editingId,
  editingText,
  onDelete,
  onToggle,
  onEdit,
  onEditText,
  onSaveEdit,
}: TaskListProps) {

  return (
    <ul>
      {tasks.map((task) =>
        editingId === task.id ? (
          <li key={task.id}>
            <input
              value={editingText}
              onChange={(e) =>
                onEditText(e.target.value)
              }
            />

            <Button onClick={onSaveEdit}>
              Save
            </Button>
          </li>
        ) : (
          <TaskItem
            key={task.id}
            task={task}
            onDelete={onDelete}
            onToggle={onToggle}
            onEdit={onEdit}
          />
        )
      )}
    </ul>
  );
}

export default TaskList;