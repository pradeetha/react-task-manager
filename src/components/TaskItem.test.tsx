import {
  render,
  screen,
  fireEvent,
} from "@testing-library/react";

import {
  describe,
  test,
  expect,
  vi,
} from "vitest";

import TaskItem from "./TaskItem";

const task = {
  id: "1",
  title: "Learn React",
  completed: false,
};


describe("TaskItem", () => {

  test("renders task title", () => {
    render(
      <TaskItem
        task={task}
        onDelete={vi.fn()}
        onToggle={vi.fn()}
        onEdit={vi.fn()}
      />
    );

    expect(
      screen.getByText("Learn React")
    ).toBeInTheDocument();
  });


  test("calls onDelete when delete button is clicked", () => {
    const onDelete = vi.fn();

    render(
      <TaskItem
        task={task}
        onDelete={onDelete}
        onToggle={vi.fn()}
        onEdit={vi.fn()}
      />
    );


    fireEvent.click(
      screen.getByText("Delete")
    );


    expect(onDelete)
      .toHaveBeenCalledWith("1");
  });


  test("calls onToggle when task title is clicked", () => {
    const onToggle = vi.fn();

    render(
      <TaskItem
        task={task}
        onDelete={vi.fn()}
        onToggle={onToggle}
        onEdit={vi.fn()}
      />
    );


    fireEvent.click(
      screen.getByText("Learn React")
    );


    expect(onToggle)
      .toHaveBeenCalledWith("1");
  });


  test("calls onEdit when edit button is clicked", () => {
    const onEdit = vi.fn();

    render(
      <TaskItem
        task={task}
        onDelete={vi.fn()}
        onToggle={vi.fn()}
        onEdit={onEdit}
      />
    );


    fireEvent.click(
      screen.getByText("Edit")
    );


    expect(onEdit)
      .toHaveBeenCalledWith(task);
  });

});