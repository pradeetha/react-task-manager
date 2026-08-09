import type { Task } from "../types/Task";

const delay = (ms: number) =>
  new Promise(resolve => setTimeout(resolve, ms));

let fakeDB: Task[] = [
  { id: "1", title: "Learn React", completed: false },
  { id: "2", title: "Build Task Manager", completed: false },
];

export const taskService = {
  // ---------------- GET TASKS ----------------
  async getTasks(): Promise<Task[]> {
    await delay(400);
    return fakeDB;
  },

  // ---------------- CREATE ----------------
  async createTask(title: string): Promise<Task> {
    await delay(400);

    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      completed: false,
    };

    fakeDB = [newTask, ...fakeDB];
    return newTask;
  },

  // ---------------- DELETE ----------------
  async deleteTask(id: string): Promise<string> {
    await delay(300);

    fakeDB = fakeDB.filter(t => t.id !== id);
    return id;
  },

  // ---------------- TOGGLE ----------------
  async toggleTask(id: string): Promise<Task> {
    await delay(300);

    let updated!: Task;

    fakeDB = fakeDB.map(t => {
      if (t.id === id) {
        updated = { ...t, completed: !t.completed };
        return updated;
      }
      return t;
    });

    return updated;
  },

  // ---------------- UPDATE TITLE ----------------
  async updateTask(id: string, title: string): Promise<Task> {
    await delay(300);

    let updated!: Task;

    fakeDB = fakeDB.map(t => {
      if (t.id === id) {
        updated = { ...t, title };
        return updated;
      }
      return t;
    });

    return updated;
  },
};