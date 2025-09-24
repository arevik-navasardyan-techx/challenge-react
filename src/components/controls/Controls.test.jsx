import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Controls from "./Controls";
import { UNDO, REDO } from "../../hooks/Reducer";

describe("Controls component", () => {
  const mockDispatch = jest.fn();
  const state = { history: [[], []], future: [] };

  it("renders Undo and Redo buttons", () => {
    render(<Controls state={state} dispatch={mockDispatch} />);

    expect(screen.getByText(/Undo/i)).toBeInTheDocument();
    expect(screen.getByText(/Redo/i)).toBeInTheDocument();
  });

  it("checks if clicking Undo dispatches UNDO action", () => {
    render(<Controls state={state} dispatch={mockDispatch} />);
    fireEvent.click(screen.getByText(/Undo/i));

    expect(mockDispatch).toHaveBeenCalledWith({ type: UNDO });
  });
  it("Clicking Redo dispatches REDO action", () => {
    const mockDispatch = jest.fn();
    const state = { history: [[], []], future: [[]] };

    render(<Controls state={state} dispatch={mockDispatch} />);
    fireEvent.click(screen.getByText(/Redo/i));

    expect(mockDispatch).toHaveBeenCalledWith({ type: REDO });
  });
});
