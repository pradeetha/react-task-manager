import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { TasksProvider } from "./context/TasksContext";
import ErrorBoundary from "./components/ErrorBoundary";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary>

      <TasksProvider>
        <App />
      </TasksProvider>
    </ErrorBoundary>
  </StrictMode>
);