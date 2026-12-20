// Lama: the confirm step before every delete.
import { render, screen, fireEvent } from "@testing-library/react";
import ConfirmDialog from "../frontend/src/components/ui/ConfirmDialog";

function renderDialog(props = {}) {
  const handlers = { onConfirm: jest.fn(), onCancel: jest.fn() };
  render(<ConfirmDialog open title="Delete meal?" message="Lunch will be deleted for good." {...handlers} {...props} />);
  return handlers;
}

test("shows title and message, and is hidden when closed", () => {
  const { rerender } = render(<ConfirmDialog open={false} title="Delete meal?" message="x" onConfirm={() => {}} onCancel={() => {}} />);
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  rerender(<ConfirmDialog open title="Delete meal?" message="Lunch will be deleted for good." onConfirm={() => {}} onCancel={() => {}} />);
  expect(screen.getByRole("dialog", { name: "Delete meal?" })).toBeInTheDocument();
  expect(screen.getByText("Lunch will be deleted for good.")).toBeInTheDocument();
});

test("first focus is on Cancel, so Enter by accident deletes nothing", () => {
  renderDialog();
  expect(screen.getByRole("button", { name: "Cancel" })).toHaveFocus();
});

test("Delete calls onConfirm; Cancel, Esc and the close button call onCancel", () => {
  const { onConfirm, onCancel } = renderDialog();
  fireEvent.click(screen.getByRole("button", { name: "Delete" }));
  expect(onConfirm).toHaveBeenCalledTimes(1);
  fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
  fireEvent.keyDown(document, { key: "Escape" });
  fireEvent.click(screen.getByRole("button", { name: "Close dialog" }));
  expect(onCancel).toHaveBeenCalledTimes(3);
});

test("while busy, both buttons are disabled and Esc does not close it", () => {
  const { onCancel } = renderDialog({ busy: true });
  expect(screen.getByRole("button", { name: "Working…" })).toBeDisabled();
  expect(screen.getByRole("button", { name: "Cancel" })).toBeDisabled();
  fireEvent.keyDown(document, { key: "Escape" });
  expect(onCancel).not.toHaveBeenCalled();
});

test("custom confirm label", () => {
  renderDialog({ confirmLabel: "Delete meal" });
  expect(screen.getByRole("button", { name: "Delete meal" })).toBeInTheDocument();
});
