import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders every product field and the personalised greeting", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", { name: "Aurora One" })
  ).toBeInTheDocument();
  expect(screen.getByLabelText("Price: $299")).toBeInTheDocument();
  expect(
    screen.getByText(/feather-light over-ear headphones/i)
  ).toBeInTheDocument();
  expect(screen.getByAltText("Aurora One headphones")).toBeInTheDocument();

  expect(
    screen.getByRole("heading", { name: "Hello, Sarah!" })
  ).toBeInTheDocument();
  expect(
    screen.getByAltText("Illustrated portrait of Sarah")
  ).toBeInTheDocument();
});
