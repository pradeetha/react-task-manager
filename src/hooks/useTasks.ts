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

      // 🔥 NEW
  loading: false,
  error: null,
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

const addTask = async (title: string) => {
  const tempTask: Task = {
    id: crypto.randomUUID(),
    title,
    completed: false,
  };

  // 🔥 INSTANT UI UPDATE (optimistic)
  dispatch({
    type: "ADD_TASK_OPTIMISTIC",
    payload: tempTask,
  });

  try {
    // simulate API delay
    await new Promise((res) => setTimeout(res, 700));

    // (later we could replace temp ID with real server ID)
  } catch {
    dispatch({
      type: "ADD_TASK_ERROR",
      payload: "Failed to add task",
    });
  }
};

  return {
    // state
    tasks: state.tasks,
    editingId: state.editingId,
    editingText: state.editingText,

    loading: state.loading,
    error: state.error,

    // actions (NO dispatch exposed)
    deleteTask,
    toggleTask,
    startEdit,
    setEditText,
    saveEdit,
    cancelEdit,
    addTask,
  };
}