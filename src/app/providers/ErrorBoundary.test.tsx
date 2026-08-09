import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";

import ErrorBoundary from "./ErrorBoundary";


function BrokenComponent() {
  throw new Error("Test crash");

  return <div>Broken</div>;
}


describe("ErrorBoundary", () => {
  test("shows fallback UI when a child component crashes", () => {
    render(
      <ErrorBoundary>
        <BrokenComponent />
      </ErrorBoundary>
    );

    expect(
      screen.getByText("Something went wrong.")
    ).toBeInTheDocument();
  });
});