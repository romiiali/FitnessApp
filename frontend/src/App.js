import { Route, Routes } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout";
import AuthLayout from "./components/layout/AuthLayout";
import ProtectedRoute from "./components/layout/ProtectedRoute";
import HomePage from "./pages/Home/HomePage";
import LoginPage from "./pages/Login/LoginPage";
import RegisterPage from "./pages/Register/RegisterPage";
import DashboardPage from "./pages/Dashboard/DashboardPage";
import ExercisesPage from "./pages/Exercises/ExercisesPage";
import ExerciseDetailPage from "./pages/ExerciseDetail/ExerciseDetailPage";
import ExerciseFormPage from "./pages/ExerciseForm/ExerciseFormPage";
import ProgramDetailPage from "./pages/ProgramDetail/ProgramDetailPage";
import RoutineBuilderPage from "./pages/RoutineBuilder/RoutineBuilderPage";
import RoutinesListPage from "./pages/RoutineBuilder/RoutinesListPage";
import NutritionPage from "./pages/Nutrition/NutritionPage";
import FoodLogPage from "./pages/FoodLog/FoodLogPage";
import ProfilePage from "./pages/Profile/ProfilePage";
import NotFoundPage from "./pages/NotFound/NotFoundPage";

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