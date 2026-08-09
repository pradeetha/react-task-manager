import { vi } from "vitest";
import { renderHook, act } from "@testing-library/react";

import { describe, test, expect } from "vitest";

import { useTasks } from "./useTasks";
import { taskService } from "../services/taskService";

vi.mock("../services/taskService", () => ({
  taskService: {
    createTask: vi.fn(),
    deleteTask: vi.fn(),
    toggleTask: vi.fn(),
    updateTask: vi.fn(),
  },
}));

describe("useTasks", () => {

  test("loads initial tasks", () => {
    const { result } = renderHook(() =>
      useTasks()
    );

    expect(result.current.tasks.length)
      .toBeGreaterThan(0);

    expect(result.current.tasks[0].title)
      .toBe("Learn React");
  });


  test("adds a new task", async () => {

    const { result } = renderHook(() =>
      useTasks()
    );


(taskService.createTask as any)
  .mockResolvedValue({
    id: "3",
    title: "Learn Testing",
    completed: false,
  });


await act(async () => {
  await result.current.addTask(
    "Learn Testing"
  );
});


    expect(
      result.current.tasks[0].title
    ).toBe("Learn Testing");

  });


  test("deletes a task", async () => {

    const { result } = renderHook(() =>
      useTasks()
    );


    const taskId =
      result.current.tasks[0].id;


(taskService.deleteTask as any)
  .mockResolvedValue(taskId);

    await act(async () => {
      await result.current.deleteTask(taskId);
    });


    expect(
      result.current.tasks.find(
        task => task.id === taskId
      )
    ).toBeUndefined();

  });


  test("toggles task completion", async () => {

    const { result } = renderHook(() =>
      useTasks()
    );


    const taskId =
      result.current.tasks[0].id;


    const initialStatus =
      result.current.tasks[0].completed;


      (taskService.toggleTask as any)
.mockResolvedValue({
  id: taskId,
});
    await act(async () => {
      await result.current.toggleTask(taskId);
    });


    const updatedTask =
      result.current.tasks.find(
        task => task.id === taskId
      );


    expect(updatedTask?.completed)
      .toBe(!initialStatus);

  });

});