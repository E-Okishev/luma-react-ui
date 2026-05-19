import { describe, expect, test, vi } from "vitest";

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { Button } from "./Button";
import { Icon } from "../Icon";

describe("Button", () => {
  test("renders text", () => {
    render(<Button>Save</Button>);

    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument();
  });

  test("calls onClick when clicked", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(<Button onClick={handleClick}>Save</Button>);

    await user.click(screen.getByRole("button", { name: "Save" }));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test("does not call onClick when disabled", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(
      <Button disabled onClick={handleClick}>
        Save
      </Button>,
    );

    await user.click(screen.getByRole("button", { name: "Save" }));

    expect(handleClick).not.toHaveBeenCalled();
  });

  test("sets aria-busy when loading", () => {
    render(<Button loading>Save</Button>);

    expect(screen.getByRole("button", { name: "Save" })).toHaveAttribute(
      "aria-busy",
      "true",
    );
  });

  test("disables button when loading", () => {
    render(<Button loading>Save</Button>);

    expect(screen.getByRole("button", { name: "Save" })).toBeDisabled();
  });

  test("renders before icon", () => {
    render(<Button beforeIcon={<Icon />}>Map</Button>);

    expect(screen.getByRole("button", { name: "Map" })).toBeInTheDocument();
  });

  test("renders icon only button", () => {
    render(<Button beforeIcon={<Icon />} aria-label="Add" />);

    expect(screen.getByRole("button", { name: "Add" })).toBeInTheDocument();
  });

  test("applies custom className", () => {
    render(<Button className="custom-button">Save</Button>);

    expect(screen.getByRole("button", { name: "Save" })).toHaveClass(
      "custom-button",
    );
  });

  test("supports fullWidth prop", () => {
    render(<Button fullWidth>Save</Button>);

    expect(screen.getByRole("button", { name: "Save" }).className).toContain(
      "button--full-width",
    );
  });

  test("renders loading spinner", () => {
    render(<Button loading>Save</Button>);

    expect(screen.getByRole("button")).toHaveAttribute("aria-busy", "true");
  });

  test("applies disabled attribute", () => {
    render(<Button disabled>Save</Button>);

    expect(screen.getByRole("button")).toBeDisabled();
  });

  test("renders outlined variant", () => {
    render(<Button variant="outlined">Save</Button>);

    expect(screen.getByRole("button").className).toContain("button--outlined");
  });

  test("renders text variant", () => {
    render(<Button variant="text">Save</Button>);

    expect(screen.getByRole("button").className).toContain("button--text");
  });

  test("renders custom radius", () => {
    render(<Button radius={24}>Save</Button>);

    expect(screen.getByRole("button")).toHaveStyle("border-radius: 24px");
  });

  test("renders rounded radius", () => {
    render(<Button radius="rounded">Save</Button>);

    expect(screen.getByRole("button").className).toContain(
      "button--radius-rounded",
    );
  });
});
