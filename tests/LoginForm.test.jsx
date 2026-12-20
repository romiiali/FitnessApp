// Mido: login validation (field errors, focus, wrong passcode, redirect back).
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import LoginForm from "../frontend/src/pages/Login/LoginForm";
import { AuthProvider } from "../frontend/src/context/AuthContext";
import { ToastProvider } from "../frontend/src/context/ToastContext";
import { ApiError } from "../frontend/src/services/apiClient";
import * as authService from "../frontend/src/services/authService";

jest.mock("../frontend/src/services/authService");

function renderLogin(entry = "/login") {
  return render(
    <MemoryRouter initialEntries={[entry]}>
      <ToastProvider>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<LoginForm />} />
            <Route path="/dashboard" element={<p>Dashboard page</p>} />
            <Route path="/food-log" element={<p>Food Log page</p>} />
          </Routes>
        </AuthProvider>
      </ToastProvider>
    </MemoryRouter>
  );
}

const submit = () => fireEvent.click(screen.getByRole("button", { name: /authenticate/i }));

beforeEach(() => {
  localStorage.clear();
  jest.resetAllMocks();
});

test("empty form shows both errors and focuses the phone field", () => {
  renderLogin();
  submit();
  expect(screen.getByText("Enter your mobile number.")).toBeInTheDocument();
  expect(screen.getByText("Enter your 6-digit passcode.")).toBeInTheDocument();
  expect(screen.getByLabelText(/Egypt Registered Mobile Number/i)).toHaveFocus();
  expect(authService.login).not.toHaveBeenCalled();
});

test("a phone that is not Egyptian is rejected before calling the API", () => {
  renderLogin();
  fireEvent.change(screen.getByLabelText(/Egypt Registered Mobile Number/i), { target: { value: "2001234567" } });
  fireEvent.change(screen.getByLabelText(/6-Digit Athlete Passcode/i), { target: { value: "123456" } });
  submit();
  expect(screen.getByText(/Use an Egyptian mobile number/)).toBeInTheDocument();
  expect(authService.login).not.toHaveBeenCalled();
});

test("passcode field keeps digits only", () => {
  renderLogin();
  const passcode = screen.getByLabelText(/6-Digit Athlete Passcode/i);
  fireEvent.change(passcode, { target: { value: "12ab34" } });
  expect(passcode).toHaveValue("1234");
});

test("wrong passcode (401) shows the error under the passcode and focuses it", async () => {
  authService.login.mockRejectedValue(new ApiError("Wrong phone number or passcode.", 401));
  renderLogin();
  fireEvent.change(screen.getByLabelText(/Egypt Registered Mobile Number/i), { target: { value: "1004821937" } });
  fireEvent.change(screen.getByLabelText(/6-Digit Athlete Passcode/i), { target: { value: "000000" } });
  submit();
  expect(await screen.findByText("Wrong phone number or passcode.")).toBeInTheDocument();
  expect(screen.getByLabelText(/6-Digit Athlete Passcode/i)).toHaveFocus();
  expect(authService.login).toHaveBeenCalledWith("1004821937", "000000");
});

test("correct login goes back to the protected page that sent the user here", async () => {
  authService.login.mockResolvedValue({ id: 1, name: "Omar Hassan" });
  render(
    <MemoryRouter initialEntries={[{ pathname: "/login", state: { from: { pathname: "/food-log" } } }]}>
      <ToastProvider>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<LoginForm />} />
            <Route path="/food-log" element={<p>Food Log page</p>} />
          </Routes>
        </AuthProvider>
      </ToastProvider>
    </MemoryRouter>
  );
  fireEvent.change(screen.getByLabelText(/Egypt Registered Mobile Number/i), { target: { value: "100 482 1937" } });
  fireEvent.change(screen.getByLabelText(/6-Digit Athlete Passcode/i), { target: { value: "992482" } });
  submit();
  expect(await screen.findByText("Food Log page")).toBeInTheDocument();
  expect(screen.getByText("Welcome back, Omar.")).toBeInTheDocument();
  expect(localStorage.getItem("fit99-user-id")).toBe("1"); // only the id is saved, never the passcode
});

test("server down shows a message at the top of the form", async () => {
  authService.login.mockRejectedValue(new ApiError("Cannot reach the Fit 99 server.", 0));
  renderLogin();
  fireEvent.change(screen.getByLabelText(/Egypt Registered Mobile Number/i), { target: { value: "1004821937" } });
  fireEvent.change(screen.getByLabelText(/6-Digit Athlete Passcode/i), { target: { value: "992482" } });
  submit();
  await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent("Cannot reach the Fit 99 server."));
});
