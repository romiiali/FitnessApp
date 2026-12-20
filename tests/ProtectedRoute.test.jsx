// Mido: ProtectedRoute sends signed-out visitors to /login and remembers where they wanted to go.
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import ProtectedRoute from "../frontend/src/components/layout/ProtectedRoute";
import { useAuth } from "../frontend/src/context/AuthContext";

jest.mock("../frontend/src/context/AuthContext", () => ({ useAuth: jest.fn() }));

function LoginSpy() {
  const location = useLocation();
  return <p>Login page, from {location.state?.from?.pathname}</p>;
}

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/login" element={<LoginSpy />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/food-log" element={<p>Food Log page</p>} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
}

const auth = (over) => ({ user: null, loading: false, error: null, retry: jest.fn(), ...over });

test("signed out: redirects to /login and keeps the wanted page in state.from", () => {
  useAuth.mockReturnValue(auth());
  renderAt("/food-log");
  expect(screen.getByText("Login page, from /food-log")).toBeInTheDocument();
  expect(screen.queryByText("Food Log page")).not.toBeInTheDocument();
});

test("signed in: shows the member page", () => {
  useAuth.mockReturnValue(auth({ user: { id: 1, name: "Omar" } }));
  renderAt("/food-log");
  expect(screen.getByText("Food Log page")).toBeInTheDocument();
});

test("while the session is being restored: shows a spinner, not the login page", () => {
  useAuth.mockReturnValue(auth({ loading: true }));
  renderAt("/food-log");
  expect(screen.getByRole("status")).toHaveTextContent("Checking your session");
  expect(screen.queryByText(/Login page/)).not.toBeInTheDocument();
});

test("server down while restoring: shows the error with a working Retry", () => {
  const retry = jest.fn();
  useAuth.mockReturnValue(auth({ error: new Error("Cannot reach the Fit 99 server."), retry }));
  renderAt("/food-log");
  expect(screen.getByText("Cannot reach the Fit 99 server.")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /retry/i }));
  expect(retry).toHaveBeenCalledTimes(1);
});
