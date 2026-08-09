import {
  renderHook,
} from "@testing-library/react";

import {
  describe,
  test,
  expect,
} from "vitest";

import {
  TasksProvider,
  useTasksContext,
} from "./TasksContext";


describe("TasksContext", () => {

  test("provides tasks to components", () => {

    const { result } = renderHook(
      () => useTasksContext(),
      {
        wrapper: TasksProvider,
      }
    );


    expect(result.current.tasks.length)
      .toBeGreaterThan(0);


    expect(result.current.tasks[0].title)
      .toBe("Learn React");

  });


  test("provides task actions", () => {

    const { result } = renderHook(
      () => useTasksContext(),
      {
        wrapper: TasksProvider,
      }
    );


    expect(
      typeof result.current.addTask
    )
      .toBe("function");


    expect(
      typeof result.current.deleteTask
    )
      .toBe("function");


    expect(
      typeof result.current.toggleTask
    )
      .toBe("function");

  });

});