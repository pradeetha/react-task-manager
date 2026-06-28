import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import { useTasks } from "../hooks/useTasks";

/* ONE CONTEXT ONLY (cleaner) */
const TasksContext = createContext<ReturnType<typeof useTasks> | null>(null);

export function TasksProvider({ children }: { children: ReactNode }) {
  const tasksLogic = useTasks();

  return (
    <TasksContext.Provider value={tasksLogic}>
      {children}
    </TasksContext.Provider>
  );
}

export function useTasksContext() {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error("useTasksContext must be used inside TasksProvider");
  return ctx;
}