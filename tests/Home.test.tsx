import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

jest.mock("@/app/contexts/ThemeContext", () => ({
  useTheme: () => ({ theme: "light", toggleTheme: jest.fn() }),
}));

jest.mock("@/app/components/ContactForm", () => () => <div>ContactForm</div>);
jest.mock("@/app/components/ProfileCard", () => () => <div>ProfileCard</div>);

describe("Home page", () => {
  it("renders the main heading", () => {
    render(<Home />);
    expect(screen.getByText(/welcome to my next\.js app/i)).toBeInTheDocument();
  });

  it("renders the theme label", () => {
    render(<Home />);
    expect(screen.getByText(/current theme/i)).toBeInTheDocument();
  });
});
