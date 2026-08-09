
import {
  describe,
  test,
  expect,
} from "vitest";

import {
  taskReducer,
  type TaskState,
  type TaskAction,
} from "./taskReducer";

import type { Task } from "../types/Task";


const task1: Task = {
  id: "1",
  title: "Learn React",
  completed: false,
};

const task2: Task = {
  id: "2",
  title: "Learn TypeScript",
  completed: false,
};


const initialState: TaskState = {
  tasks: [task1, task2],
  editingId: null,
  editingText: "",
  loading: false,
  error: null,
};


describe("taskReducer", () => {

  test("adds a task successfully", () => {
    const newTask: Task = {
      id: "3",
      title: "Learn Testing",
      completed: false,
    };

    const action: TaskAction = {
      type: "ADD_TASK_SUCCESS",
      payload: newTask,
    };

    const newState = taskReducer(
      initialState,
      action
    );

    expect(newState.tasks).toHaveLength(3);

    expect(newState.tasks[0])
      .toEqual(newTask);

    expect(newState.loading)
      .toBe(false);
  });


  test("sets loading when adding a task starts", () => {
    const action: TaskAction = {
      type: "ADD_TASK_REQUEST",
    };

    const newState = taskReducer(
      initialState,
      action
    );

    expect(newState.loading)
      .toBe(true);

    expect(newState.error)
      .toBeNull();
  });


  test("sets error when adding a task fails", () => {
    const action: TaskAction = {
      type: "ADD_TASK_ERROR",
      payload: "Failed to add task",
    };

    const newState = taskReducer(
      initialState,
      action
    );

    expect(newState.loading)
      .toBe(false);

    expect(newState.error)
      .toBe("Failed to add task");
  });


  test("deletes a task", () => {
    const action: TaskAction = {
      type: "DELETE_TASK",
      payload: "1",
    };

    const newState = taskReducer(
      initialState,
      action
    );

    expect(newState.tasks)
      .toHaveLength(1);

    expect(newState.tasks[0].id)
      .toBe("2");
  });


  test("toggles a task", () => {
    const action: TaskAction = {
      type: "TOGGLE_TASK",
      payload: "1",
    };

    const newState = taskReducer(
      initialState,
      action
    );

    expect(newState.tasks[0].completed)
      .toBe(true);

    expect(newState.tasks[1].completed)
      .toBe(false);
  });


  test("starts editing a task", () => {
    const action: TaskAction = {
      type: "START_EDIT",
      payload: {
        id: "1",
        text: "Learn React",
      },
    };

    const newState = taskReducer(
      initialState,
      action
    );

    expect(newState.editingId)
      .toBe("1");

    expect(newState.editingText)
      .toBe("Learn React");
  });


  test("updates edit text", () => {
    const state: TaskState = {
      ...initialState,
      editingId: "1",
      editingText: "Old text",
    };

    const action: TaskAction = {
      type: "SET_EDIT_TEXT",
      payload: "New text",
    };

    const newState = taskReducer(
      state,
      action
    );

    expect(newState.editingText)
      .toBe("New text");
  });


  test("saves an edited task", () => {
    const updatedTask: Task = {
      id: "1",
      title: "Learn Advanced React",
      completed: false,
    };

    const state: TaskState = {
      ...initialState,
      editingId: "1",
      editingText: "Learn React",
    };

    const action: TaskAction = {
      type: "SAVE_EDIT",
      payload: updatedTask,
    };

    const newState = taskReducer(
      state,
      action
    );

    expect(newState.tasks[0])
      .toEqual(updatedTask);

    expect(newState.editingId)
      .toBeNull();

    expect(newState.editingText)
      .toBe("");
  });


  test("cancels editing", () => {
    const state: TaskState = {
      ...initialState,
      editingId: "1",
      editingText: "Learn React",
    };

    const action: TaskAction = {
      type: "CANCEL_EDIT",
    };

    const newState = taskReducer(
      state,
      action
    );

    expect(newState.editingId)
      .toBeNull();

    expect(newState.editingText)
      .toBe("");
  });


  test("deletes a task successfully", () => {
    const action: TaskAction = {
      type: "DELETE_TASK_SUCCESS",
      payload: "1",
    };

    const state: TaskState = {
      ...initialState,
      loading: true,
    };

    const newState = taskReducer(
      state,
      action
    );

    expect(newState.loading)
      .toBe(false);

    expect(newState.tasks)
      .toHaveLength(1);

    expect(newState.tasks[0].id)
      .toBe("2");
  });


  test("toggles a task successfully", () => {
    const updatedTask: Task = {
      ...task1,
      completed: true,
    };

    const action: TaskAction = {
      type: "TOGGLE_TASK_SUCCESS",
      payload: updatedTask,
    };

    const state: TaskState = {
      ...initialState,
      loading: true,
    };

    const newState = taskReducer(
      state,
      action
    );

    expect(newState.loading)
      .toBe(false);

    expect(newState.tasks[0])
      .toEqual(updatedTask);
  });


  test("saves an edited task successfully", () => {
    const updatedTask: Task = {
      id: "1",
      title: "Updated React",
      completed: false,
    };

    const state: TaskState = {
      ...initialState,
      editingId: "1",
      editingText: "Learn React",
      loading: true,
    };

    const action: TaskAction = {
      type: "SAVE_EDIT_SUCCESS",
      payload: updatedTask,
    };

    const newState = taskReducer(
      state,
      action
    );

    expect(newState.loading)
      .toBe(false);

    expect(newState.tasks[0])
      .toEqual(updatedTask);

    expect(newState.editingId)
      .toBeNull();

    expect(newState.editingText)
      .toBe("");
  });

});

