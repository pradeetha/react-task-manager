import { useReducer, useEffect } from "react";
import type { Task } from "../types/Task";
import { useLocalStorage } from "../../../shared/hooks/useLocalStorage";
import { taskReducer } from "../reducers/taskReducer";
import { taskService } from "../services/taskService";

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
    loading: false,
    error: null,
  });

  useEffect(() => {
    setStoredTasks(state.tasks);
  }, [state.tasks, setStoredTasks]);

  // ---------------- ACTION WRAPPERS ----------------

const deleteTask = async (id: string) => {
  // 1. instant UI update
  dispatch({
    type: "DELETE_TASK",
    payload: id,
  });

  try {
    // 2. sync with backend
    await taskService.deleteTask(id);
  } catch {
    // 3. rollback if failed
    dispatch({
      type: "ADD_TASK_ERROR",
      payload: "Failed to delete task",
    });

    // optional: refetch or restore (simple version skips restore)
  }
};

const toggleTask = async (id: string) => {
  // 1. instant UI update
  dispatch({
    type: "TOGGLE_TASK",
    payload: id,
  });

  try {
    await taskService.toggleTask(id);
  } catch {
    dispatch({
      type: "TOGGLE_TASK_ERROR",
      payload: "Failed to toggle task",
    });
  }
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


 const saveEdit = async () => {
  if (!state.editingId) return;

  const updatedTask = {
    id: state.editingId,
    title: state.editingText,
    completed: false, // safe fallback
  };

  // 1. instant UI update
  dispatch({
    type: "SAVE_EDIT_SUCCESS",
    payload: updatedTask,
  });

  try {
    // 2. sync with backend
    await taskService.updateTask(
      state.editingId,
      state.editingText
    );
  } catch {
    dispatch({
      type: "SAVE_EDIT_ERROR",
      payload: "Failed to save edit",
    });
  }
};

  const cancelEdit = () => {
    dispatch({ type: "CANCEL_EDIT" });
  };

  // ---------------- FIXED ADD TASK (IMPORTANT) ----------------

  const addTask = async (title: string) => {
    dispatch({ type: "ADD_TASK_REQUEST" });

    try {
      const newTask = await taskService.createTask(title);

      dispatch({
        type: "ADD_TASK_SUCCESS",
        payload: newTask,
      });
    } catch (err) {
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

    // actions
    deleteTask,
    toggleTask,
    startEdit,
    setEditText,
    saveEdit,
    cancelEdit,
    addTask,
  };
}