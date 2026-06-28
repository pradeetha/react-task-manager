import { createContext, useContext , useMemo} from "react";
import type { ReactNode } from "react";

import type { Task } from "../types/Task";
import { useTasks } from "../hooks/useTasks";

/* ---------------- TYPES ---------------- */

type TasksState = {
  tasks: Task[];
  editingId: string | null;
  editingText: string;
};

type TasksActions = {
  deleteTask: (id: string) => void;
  toggleTask: (id: string) => void;
  startEdit: (task: Task) => void;
  setEditText: (text: string) => void;
  saveEdit: () => void;
};

/* ---------------- CONTEXTS ---------------- */

const TasksStateContext = createContext<TasksState | null>(null);

const TasksActionsContext = createContext<TasksActions | null>(null);

/* ---------------- PROVIDER ---------------- */

export function TasksProvider({ children }: { children: ReactNode }) {
  const {
    tasks,
    editingId,
    editingText,
    deleteTask,
    toggleTask,
    startEdit,
    setEditText,
    saveEdit,
  } = useTasks();

  const stateValue = useMemo(
  () => ({
    tasks,
    editingId,
    editingText,
  }),
  [tasks, editingId, editingText]
);

const actionsValue = useMemo(
  () => ({
    deleteTask,
    toggleTask,
    startEdit,
    setEditText,
    saveEdit,
  }),
  [
    deleteTask,
    toggleTask,
    startEdit,
    setEditText,
    saveEdit,
  ]
);

  return (
  <TasksStateContext.Provider value={stateValue}>
    <TasksActionsContext.Provider value={actionsValue}>
      {children}
    </TasksActionsContext.Provider>
  </TasksStateContext.Provider>
);
}

/* ---------------- HOOKS ---------------- */

export function useTasksState() {
  const ctx = useContext(TasksStateContext);
  if (!ctx) throw new Error("useTasksState must be used inside TasksProvider");
  return ctx;
}

export function useTasksActions() {
  const ctx = useContext(TasksActionsContext);
  if (!ctx) throw new Error("useTasksActions must be used inside TasksProvider");
  return ctx;
}