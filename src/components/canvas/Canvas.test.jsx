import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Canvas from "./Canvas";

describe("Canvas component", () => {
  it("renders without crashing", () => {
    render(<Canvas points={[]} onClick={() => {}} />);
    expect(screen.getByRole("presentation")).toBeInTheDocument();
  });

  it("renders points correctly", () => {
    const testPoints = [
      { x: 10, y: 20, color: "red" },
      { x: 30, y: 40, color: "blue" },
    ];

    render(<Canvas points={testPoints} onClick={() => {}} />);

    const points = container.getElementsByClassName("point");
    expect(points.length).toBe(2);
  });

  it("calls onClick when canvas is clicked", () => {
    const handleClick = jest.fn();
    render(<Canvas points={[]} onClick={handleClick} />);

    const canvas = screen.getByRole("presentation");
    fireEvent.click(canvas);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
