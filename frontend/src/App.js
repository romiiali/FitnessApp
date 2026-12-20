import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout";
import AuthLayout from "./components/layout/AuthLayout";
import ProtectedRoute from "./components/layout/ProtectedRoute";
import HomePage from "./pages/Home/HomePage";

// Code splitting: every page except Home is its own JS file, downloaded the first time it is opened.
// The layouts wrap <Outlet /> in <Suspense>, so the navbar stays while a page loads.
const LoginPage = lazy(() => import("./pages/Login/LoginPage"));
const RegisterPage = lazy(() => import("./pages/Register/RegisterPage"));
const DashboardPage = lazy(() => import("./pages/Dashboard/DashboardPage"));
const ExercisesPage = lazy(() => import("./pages/Exercises/ExercisesPage"));
const ExerciseDetailPage = lazy(() => import("./pages/ExerciseDetail/ExerciseDetailPage"));
const ExerciseFormPage = lazy(() => import("./pages/ExerciseForm/ExerciseFormPage"));
const ProgramDetailPage = lazy(() => import("./pages/ProgramDetail/ProgramDetailPage"));
const RoutineBuilderPage = lazy(() => import("./pages/RoutineBuilder/RoutineBuilderPage"));
const RoutinesListPage = lazy(() => import("./pages/RoutineBuilder/RoutinesListPage"));
const NutritionPage = lazy(() => import("./pages/Nutrition/NutritionPage"));
const FoodLogPage = lazy(() => import("./pages/FoodLog/FoodLogPage"));
const ProfilePage = lazy(() => import("./pages/Profile/ProfilePage"));
const NotFoundPage = lazy(() => import("./pages/NotFound/NotFoundPage"));

function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />

        {/* Member pages: signed-out visitors are sent to /login */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/exercises" element={<ExercisesPage />} />
          <Route path="/exercises/new" element={<ExerciseFormPage />} />
          <Route path="/exercises/:id" element={<ExerciseDetailPage />} />
          <Route path="/exercises/:id/edit" element={<ExerciseFormPage />} />
          <Route path="/programs/:id" element={<ProgramDetailPage />} />
          <Route path="/routine-builder" element={<RoutinesListPage />} />
          <Route path="/routine-builder/new" element={<RoutineBuilderPage />} />
          <Route path="/routine-builder/:id" element={<RoutineBuilderPage />} />
          <Route path="/nutrition" element={<NutritionPage />} />
          <Route path="/food-log" element={<FoodLogPage />} />
          <Route path="/food-log/:id/edit" element={<FoodLogPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;