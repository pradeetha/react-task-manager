import { Routes, Route } from "react-router-dom";

import TasksPage from "../../pages/TasksPage";
import { ROUTES } from "./routePaths";


function AppRoutes() {
  return (
    <Routes>

      <Route
        path={ROUTES.HOME}
        element={<TasksPage />}
      />

      <Route
        path={ROUTES.TASKS}
        element={<TasksPage />}
      />

    </Routes>
  );
}

export default AppRoutes;