import type { Task } from "../types/Task";

export type TaskState = {
  tasks: Task[];
  editingId: string | null;
  editingText: string;

    // 🔥 NEW (Phase 5)
  loading: boolean;
  error: string | null;
};

export type TaskAction =
  | { type: "ADD_TASK"; payload: Task }
  | { type: "DELETE_TASK"; payload: string }
  | { type: "TOGGLE_TASK"; payload: string }
  | { type: "START_EDIT"; payload: { id: string; text: string } }
  | { type: "SET_EDIT_TEXT"; payload: string }
  | { type: "SAVE_EDIT" }
  | { type: "ADD_TASK_REQUEST" }
| { type: "ADD_TASK_SUCCESS"; payload: Task }
| { type: "ADD_TASK_ERROR"; payload: string }
| { type: "ADD_TASK_OPTIMISTIC"; payload: Task }
  | { type: "CANCEL_EDIT" };

  export function taskReducer(
  state: TaskState,
  action: TaskAction
): TaskState {
  switch (action.type) {
    case "ADD_TASK":
      return {
        ...state,
        tasks: [action.payload, ...state.tasks],
      };

    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter(t => t.id !== action.payload),
      };

    case "TOGGLE_TASK":
      return {
        ...state,
        tasks: state.tasks.map(t =>
          t.id === action.payload
            ? { ...t, completed: !t.completed }
            : t
        ),
      };

    case "START_EDIT":
      return {
        ...state,
        editingId: action.payload.id,
        editingText: action.payload.text,
      };

    case "SET_EDIT_TEXT":
      return {
        ...state,
        editingText: action.payload,
      };

    case "SAVE_EDIT":
      return {
        ...state,
        tasks: state.tasks.map(t =>
          t.id === state.editingId
            ? { ...t, title: state.editingText }
            : t
        ),
        editingId: null,
        editingText: "",
      };

    case "CANCEL_EDIT":
      return {
        ...state,
        editingId: null,
        editingText: "",
      };

      case "ADD_TASK_REQUEST":
  return {
    ...state,
    loading: true,
    error: null,
  };

case "ADD_TASK_SUCCESS":
  return {
    ...state,
    loading: false,
    tasks: [action.payload, ...state.tasks],
  };

case "ADD_TASK_ERROR":
  return {
    ...state,
    loading: false,
    error: action.payload,
  };

  case "ADD_TASK_OPTIMISTIC":
  return {
    ...state,
    tasks: [action.payload, ...state.tasks],
  };

    default:
      return state;
  }
}