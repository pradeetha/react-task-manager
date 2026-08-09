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

import TasksPage from "./TasksPage";

import { TasksProvider } from "../features/tasks";

import { taskService } from "../features/tasks/services/taskService";


// Mock the service layer.
// We do NOT mock useTasks or TasksContext.
vi.mock(
  "../features/tasks/services/taskService",
  () => ({
    taskService: {
      createTask: vi.fn(),
      deleteTask: vi.fn(),
      toggleTask: vi.fn(),
      updateTask: vi.fn(),
    },
  })
);


describe("TasksPage integration", () => {

  test(
    "user can add a task",
    async () => {

      const user = userEvent.setup();

      const newTask = {
        id: "3",
        title: "Learn Testing",
        completed: false,
      };


      vi.mocked(
        taskService.createTask
      ).mockResolvedValue(newTask);


      render(
        <TasksProvider>
          <TasksPage />
        </TasksProvider>
      );


      const input =
        screen.getByPlaceholderText(
          "Enter new task"
        );


      await user.type(
        input,
        "Learn Testing"
      );


      await user.click(
        screen.getByRole(
          "button",
          {
            name: /add task/i,
          }
        )
      );


      expect(
        taskService.createTask
      ).toHaveBeenCalledWith(
        "Learn Testing"
      );


      expect(
        screen.getByText("Learn Testing")
      ).toBeInTheDocument();

    }
  );

});


test(
  "shows an error when adding a task fails",
  async () => {

    const user = userEvent.setup();


    vi.mocked(
      taskService.createTask
    ).mockRejectedValue(
      new Error("API error")
    );


    render(
      <TasksProvider>
        <TasksPage />
      </TasksProvider>
    );


    const input =
      screen.getByPlaceholderText(
        "Enter new task"
      );


    await user.type(
      input,
      "Learn Testing"
    );


    await user.click(
      screen.getByRole(
        "button",
        {
          name: /add task/i,
        }
      )
    );


    expect(
      await screen.findByText(
        "Failed to add task"
      )
    ).toBeInTheDocument();

  }
);


test(
  "shows processing state while adding a task",
  async () => {

    const user = userEvent.setup();


    let resolveRequest:
      (task: {
        id: string;
        title: string;
        completed: boolean;
      }) => void;


    const pendingRequest =
      new Promise<{
        id: string;
        title: string;
        completed: boolean;
      }>((resolve) => {
        resolveRequest = resolve;
      });


    vi.mocked(
      taskService.createTask
    ).mockReturnValue(
      pendingRequest
    );


    render(
      <TasksProvider>
        <TasksPage />
      </TasksProvider>
    );


    const input =
      screen.getByPlaceholderText(
        "Enter new task"
      );


    await user.type(
      input,
      "Learn Testing"
    );


    await user.click(
      screen.getByRole(
        "button",
        {
          name: /add task/i,
        }
      )
    );


    expect(
      screen.getByText("Processing...")
    ).toBeInTheDocument();


    resolveRequest!({
      id: "3",
      title: "Learn Testing",
      completed: false,
    });


    expect(
      await screen.findByText(
        "Learn Testing"
      )
    ).toBeInTheDocument();

  }
);


