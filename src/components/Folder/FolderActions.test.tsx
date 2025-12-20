import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MantineProvider } from "@mantine/core";
import { FolderActions } from "./FolderActions";
import type { FolderItem, FolderOption } from "./Folder.type";

const mockItem: FolderItem = {
  id: 1,
  name: "Test Folder",
  type: "folder",
  createdAt: "2024-01-01",
  updatedAt: "2024-01-02",
};

describe("FolderActions", () => {
  it("calls option onClick with item when user selects an action", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    const options: FolderOption[] = [
      { label: "Test action", onClick },
    ];

    render(
      <MantineProvider>
        <FolderActions item={mockItem} options={options} />
      </MantineProvider>
    );

    // Open menu (Icon button)
    await user.click(screen.getByRole("button"));

    // Wait for menu item to appear and click it
    const menuItem = await screen.findByText("Test action");
    await user.click(menuItem);

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onClick).toHaveBeenCalledWith(mockItem);
  });
});
