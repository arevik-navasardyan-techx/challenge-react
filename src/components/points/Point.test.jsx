import { render } from "@testing-library/react";
import Point from "./Point";

test("renders Point correctly", () => {
  const { container } = render(<Point x={50} y={100} color="red" />);
  const point = container.firstChild;

  expect(point).toBeInTheDocument();
  expect(point).toHaveClass("point");
  expect(point).toHaveStyle("left: 44px");
  expect(point).toHaveStyle("top: 94px");
  expect(point).toHaveStyle("background-color: red");
});
