import {
    BrowserRouter,
    Routes,
    Route,
} from "react-router-dom";

// import Dashboard from "../pages/Dashboard";
import TasksPage from "../pages/TasksPage";
// import Settings from "../pages/Settings";
import MainLayout from "../layouts/MainLayout";


function AppRoutes() {
    return (
        <BrowserRouter>

            <Routes>

                {/* <Route
                    path="/dashboard"
                    element={<Dashboard />}
                /> */}

                <Route
                    path="/"
                    element={
                        <MainLayout>
                            <TasksPage />
                        </MainLayout>
                    }
                />

                {/* <Route
                    path="/settings"
                    element={<Settings />}
                /> */}

            </Routes>

        </BrowserRouter>
    );
}

export default AppRoutes;