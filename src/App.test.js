import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders every product field and the personalised greeting", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", { name: "Aurora One" })
  ).toBeInTheDocument();
  expect(screen.getByLabelText("Price: $129.99")).toBeInTheDocument();
  expect(
    screen.getByText(/over-ear headphones with noise cancelling/i)
  ).toBeInTheDocument();
  expect(screen.getByAltText("Aurora One")).toBeInTheDocument();

  expect(
    screen.getByRole("heading", { name: "Hello, Sarah!" })
  ).toBeInTheDocument();
  expect(
    screen.getByAltText("Portrait of Sarah")
  ).toBeInTheDocument();
});
