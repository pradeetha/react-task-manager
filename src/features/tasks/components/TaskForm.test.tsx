import {
  render,
  screen,
} from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import {
  describe,
  test,
  expect,
  vi,
} from "vitest";

import TaskForm from "./TaskForm";

describe("TaskForm", () => {

  test("calls onAddTask when a task is submitted", async () => {
    const user = userEvent.setup();

    const onAddTask = vi.fn();

    render(
      <TaskForm
        onAddTask={onAddTask}
        loading={false}
      />
    );

    const input = screen.getByPlaceholderText(
      "Enter new task"
    );

    await user.type(
      input,
      "Learn React"
    );

    await user.click(
      screen.getByRole("button", {
        name: /add task/i,
      })
    );

    expect(onAddTask)
      .toHaveBeenCalledWith("Learn React");
  });


  test("disables Add Task while loading", () => {
    const onAddTask = vi.fn();

    render(
      <TaskForm
        onAddTask={onAddTask}
        loading={true}
      />
    );

    expect(
      screen.getByRole("button", {
        name: /adding/i,
      })
    ).toBeDisabled();
  });

});

