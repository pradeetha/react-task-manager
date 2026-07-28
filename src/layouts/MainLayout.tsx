import type { ReactNode } from "react";

type MainLayoutProps = {
  children: ReactNode;
};

function MainLayout({ children }: MainLayoutProps) {
  return (
    <div>
      <header>
        <h1>Task Manager</h1>
      </header>

      <main>
        {children}
      </main>
    </div>
  );
}

export default MainLayout;