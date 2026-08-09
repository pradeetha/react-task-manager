import type { ReactNode } from "react";
import { BrowserRouter } from "react-router-dom";

import ErrorBoundary from "./ErrorBoundary";
import { TasksProvider } from "../../features/tasks";


type AppProvidersProps = {
  children: ReactNode;
};


function AppProviders({
  children,
}: AppProvidersProps) {

  return (
    <BrowserRouter>

      <ErrorBoundary>

        <TasksProvider>
          {children}
        </TasksProvider>

      </ErrorBoundary>

    </BrowserRouter>
  );
}


export default AppProviders;