import { render, screen } from "@testing-library/react";
import Greeting from "@/app/components/Greeting";

describe("Greeting component", () => {
  it("renders the greeting with the provided name", () => {
    render(<Greeting name="Roman" />);
    expect(screen.getByText("Hello, Roman!")).toBeInTheDocument();
  });

  it("renders the greeting with a different name", () => {
    render(<Greeting name="Alex" />);
    expect(screen.getByText("Hello, Alex!")).toBeInTheDocument();
  });

  it("renders an h1 element", () => {
    render(<Greeting name="Roman" />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });
});
