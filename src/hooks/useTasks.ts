import { useReducer, useEffect } from "react";
import type { Task } from "../types/Task";
import { useLocalStorage } from "./useLocalStorage";
import { taskReducer } from "../reducers/taskReducer";

export function useTasks() {
  const [storedTasks, setStoredTasks] = useLocalStorage<Task[]>(
    "tasks",
    [
      { id: "1", title: "Learn React", completed: false },
      { id: "2", title: "Build Task Manager", completed: false },
    ]
  );

  const [state, dispatch] = useReducer(taskReducer, {
    tasks: storedTasks,
    editingId: null,
    editingText: "",
  });

  useEffect(() => {
    setStoredTasks(state.tasks);
  }, [state.tasks, setStoredTasks]);

  // 🔥 CLEAN ACTION WRAPPERS

  const deleteTask = (id: string) => {
    dispatch({ type: "DELETE_TASK", payload: id });
  };

  const toggleTask = (id: string) => {
    dispatch({ type: "TOGGLE_TASK", payload: id });
  };

  const startEdit = (task: Task) => {
    dispatch({
      type: "START_EDIT",
      payload: { id: task.id, text: task.title },
    });
  };

  const setEditText = (text: string) => {
    dispatch({
      type: "SET_EDIT_TEXT",
      payload: text,
    });
  };

  const saveEdit = () => {
    dispatch({ type: "SAVE_EDIT" });
  };

  const cancelEdit = () => {
    dispatch({ type: "CANCEL_EDIT" });
  };

  return {
    // state
    tasks: state.tasks,
    editingId: state.editingId,
    editingText: state.editingText,

    // actions (NO dispatch exposed)
    deleteTask,
    toggleTask,
    startEdit,
    setEditText,
    saveEdit,
    cancelEdit,
  };
}