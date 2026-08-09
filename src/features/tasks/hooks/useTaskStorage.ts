import { useLocalStorage } from "../../../shared/hooks/useLocalStorage";
import type { Task } from "../../tasks/types/Task";

function useTaskStorage() {
  const [tasks, setTasks] = useLocalStorage<Task[]>(
    "tasks",
    []
  );

  return {
    tasks,
    saveTasks: setTasks,
  };
}

export default useTaskStorage;