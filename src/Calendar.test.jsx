import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Calendar from "./Calendar";

describe("Calendar Component", () => {
  test("renders the correct month and year for October 2022", () => {
    render(<Calendar date="2022-10-03" />);
    expect(screen.getByTestId("calendar-header")).toHaveTextContent("October 2022");
  });

  test("highlights the selected date correctly", () => {
    render(<Calendar date="2022-10-03" />);
    const selectedCell = screen.getByText("3");
    expect(selectedCell).toHaveClass("selected");
  });

  test("renders March 2020 correctly and highlights the 23rd", () => {
    render(<Calendar date="2020-03-23" />);
    expect(screen.getByTestId("calendar-header")).toHaveTextContent("March 2020");
    expect(screen.getByText("23")).toHaveClass("selected");
  });

  test("handles invalid date input gracefully", () => {
    render(<Calendar date="invalid-date" />);
    expect(screen.getByText("Invalid date")).toBeInTheDocument();
  });
});
