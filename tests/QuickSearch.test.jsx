// Bonus track 3: Ctrl+K quick search.
import { act, render, screen, fireEvent, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import QuickSearch, { buildResults } from "../frontend/src/components/layout/QuickSearch";
import { ThemeProvider } from "../frontend/src/context/ThemeContext";
import { listExercises } from "../frontend/src/services/exerciseService";
import { listRoutines } from "../frontend/src/services/routineService";

jest.mock("../frontend/src/services/exerciseService");
jest.mock("../frontend/src/services/routineService");
jest.mock("../frontend/src/context/AuthContext", () => ({ useAuth: () => ({ user: { id: 1 } }) }));

beforeEach(() => {
  localStorage.clear();
  document.documentElement.classList.remove("dark");
  listExercises.mockResolvedValue([{ id: "bench", name: "Barbell Bench Press", muscleGroup: "Chest", target: "Pectoralis Major" }]);
  listRoutines.mockResolvedValue([{ id: 4, title: "Push Day", rows: [{}, {}] }]);
});

// Wait until the mocked API answers, so React has finished updating before we look.
const settle = () => act(() => Promise.resolve());

function renderPalette(onClose = jest.fn()) {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <ThemeProvider>
        <Routes>
          <Route path="*" element={<QuickSearch open onClose={onClose} onLogout={jest.fn()} />} />
        </Routes>
        <Routes>
          <Route path="/exercises/:id" element={<p>Detail page</p>} />
          <Route path="/routine-builder/:id" element={<p>Routine page</p>} />
        </Routes>
      </ThemeProvider>
    </MemoryRouter>
  );
  return onClose;
}

test("buildResults groups matches and hides exercises until the user types", () => {
  const data = {
    commands: [{ id: "t", label: "Switch to dark mode" }],
    pages: [{ id: "p", label: "Food Log", hint: "/food-log" }],
    exercises: [{ id: "e", label: "Barbell Bench Press", hint: "Chest" }],
  };
  expect(buildResults("", data).map((g) => g.name)).toEqual(["Commands", "Pages"]);
  expect(buildResults("bench", data)).toEqual([{ name: "Exercises", items: [data.exercises[0]] }]);
  expect(buildResults("CHEST", data)[0].items[0].label).toBe("Barbell Bench Press");
  expect(buildResults("nothing", data)).toEqual([]);
});

test("search box has focus; typing finds an exercise and Enter opens it", async () => {
  const onClose = renderPalette();
  await settle();
  const box = screen.getByRole("combobox");
  expect(box).toHaveFocus();
  fireEvent.change(box, { target: { value: "bench" } });
  const option = await screen.findByRole("option", { name: /Barbell Bench Press/ });
  expect(option).toHaveAttribute("aria-selected", "true");
  fireEvent.keyDown(box, { key: "Enter" });
  expect(onClose).toHaveBeenCalled();
  expect(screen.getByText("Detail page")).toBeInTheDocument();
});

test("arrow keys move through the results", async () => {
  renderPalette();
  await settle();
  const box = screen.getByRole("combobox");
  const selected = () => screen.getAllByRole("option").find((o) => o.getAttribute("aria-selected") === "true").textContent;
  expect(selected()).toMatch("Switch to dark mode");
  fireEvent.keyDown(box, { key: "ArrowDown" });
  expect(selected()).toMatch("Log out");
  fireEvent.keyDown(box, { key: "ArrowUp" });
  fireEvent.keyDown(box, { key: "ArrowUp" }); // wraps round to the last result
  expect(selected()).toMatch("Push Day");
  fireEvent.change(box, { target: { value: "push" } });
  await screen.findByRole("option", { name: /Push Day/ });
  const group = screen.getByRole("group", { name: "My routines" });
  expect(within(group).getByRole("option")).toHaveAttribute("aria-selected", "true");
  fireEvent.keyDown(box, { key: "Enter" });
  expect(screen.getByText("Routine page")).toBeInTheDocument();
});

test("the theme command uses ThemeContext", async () => {
  renderPalette();
  await settle();
  const box = screen.getByRole("combobox");
  fireEvent.change(box, { target: { value: "dark" } });
  fireEvent.keyDown(box, { key: "Enter" });
  expect(document.documentElement).toHaveClass("dark");
});

test("Esc closes it, and an unknown word shows a message", async () => {
  const onClose = renderPalette();
  await settle();
  const box = screen.getByRole("combobox");
  fireEvent.change(box, { target: { value: "qwerty" } });
  expect(screen.getByText("No results for “qwerty”.")).toBeInTheDocument();
  fireEvent.keyDown(box, { key: "Escape" });
  expect(onClose).toHaveBeenCalled();
});
