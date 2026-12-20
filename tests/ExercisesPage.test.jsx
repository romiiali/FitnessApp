// Rahma: exercise list with a mocked API, plus the bonus URL state (useSearchParams).
import { render, screen, fireEvent, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import ExercisesPage from "../frontend/src/pages/Exercises/ExercisesPage";
import { listExercises } from "../frontend/src/services/exerciseService";
import { listPrograms } from "../frontend/src/services/programService";
import { ApiError } from "../frontend/src/services/apiClient";

// Only the API calls are fake; the isOwnExercise rule stays real.
jest.mock("../frontend/src/services/exerciseService", () => ({
  ...jest.requireActual("../frontend/src/services/exerciseService"),
  listExercises: jest.fn(),
}));
jest.mock("../frontend/src/services/programService");
jest.mock("../frontend/src/context/AuthContext", () => ({ useAuth: () => ({ user: { id: 1 } }) }));

const exercise = (id, name, muscleGroup, difficulty = "Beginner", extra = {}) => ({
  id, name, muscleGroup, difficulty, target: `${muscleGroup} target`, equipment: "Barbell", image: "", createdBy: "club", ...extra,
});
const LIBRARY = [
  exercise("bench", "Barbell Bench Press", "Chest", "Intermediate"),
  exercise("squat", "Back Squat", "Legs", "Advanced"),
  exercise("row", "Seated Cable Row", "Back"),
  exercise("curl", "Barbell Curl", "Arms"),
  exercise("plank", "Plank", "Core"),
  exercise("dips", "Weighted Dips", "Chest", "Advanced"),
  exercise("lunge", "Walking Lunge", "Legs", "Beginner", { createdBy: 1 }),
];

function UrlSpy() {
  const { search } = useLocation();
  return <output data-testid="url">{search}</output>;
}

function renderPage(path = "/exercises") {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/exercises" element={<><ExercisesPage /><UrlSpy /></>} />
      </Routes>
    </MemoryRouter>
  );
}

const cardNames = () => within(screen.getByRole("list", { name: "Exercises" })).getAllByRole("heading").map((h) => h.textContent);

beforeEach(() => {
  listExercises.mockResolvedValue(LIBRARY);
  listPrograms.mockResolvedValue([]);
});

test("shows a loading state, then the first page of 6 cards sorted by name", async () => {
  renderPage();
  expect(screen.getByRole("region", { name: "Exercise Bank" })).toHaveAttribute("aria-busy", "true");
  expect(await screen.findByText("7 exercises found")).toBeInTheDocument();
  expect(cardNames()).toEqual(["Back Squat", "Barbell Bench Press", "Barbell Curl", "Plank", "Seated Cable Row", "Walking Lunge"]);
  expect(screen.getByText("Mine")).toBeInTheDocument(); // the member's own exercise is marked
});

test("search waits for the user to stop typing, then filters and writes ?q= to the URL", async () => {
  renderPage();
  await screen.findByText("7 exercises found");
  fireEvent.change(screen.getByLabelText("Search exercises"), { target: { value: "barbell" } });
  expect(screen.getByText("7 exercises found")).toBeInTheDocument(); // not yet: debounced
  expect(await screen.findByText("2 exercises found")).toBeInTheDocument();
  expect(screen.getByTestId("url")).toHaveTextContent("?q=barbell");
});

test("filters and page come from the URL, so a shared link opens the same list", async () => {
  renderPage("/exercises?muscle=Legs&sort=difficulty");
  expect(await screen.findByText("2 exercises found")).toBeInTheDocument();
  expect(cardNames()).toEqual(["Walking Lunge", "Back Squat"]); // Beginner before Advanced
  expect(screen.getByLabelText("Sort by")).toHaveValue("difficulty");
});

test("page 2 is kept in the URL and a filter change goes back to page 1", async () => {
  renderPage("/exercises?page=2");
  await screen.findByText("7 exercises found");
  expect(cardNames()).toEqual(["Weighted Dips"]);
  fireEvent.change(screen.getByLabelText("Difficulty"), { target: { value: "Advanced" } });
  expect(await screen.findByText("2 exercises found")).toBeInTheDocument();
  expect(screen.getByTestId("url").textContent).toBe("?level=Advanced");
});

test("no match shows the empty state", async () => {
  renderPage("/exercises?q=zzzz");
  expect(await screen.findByText("No exercises match your search. Try clearing a filter.")).toBeInTheDocument();
});

test("API error shows the message and Retry loads again", async () => {
  listExercises.mockRejectedValueOnce(new ApiError("Cannot reach the Fit 99 server.", 0));
  renderPage();
  expect(await screen.findByText("Cannot reach the Fit 99 server.")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /retry/i }));
  expect(await screen.findByText("7 exercises found")).toBeInTheDocument();
  expect(listExercises).toHaveBeenCalledTimes(2);
});
