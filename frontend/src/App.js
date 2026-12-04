import { Route, Routes } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout";
import AuthLayout from "./components/layout/AuthLayout";
import HomePage from "./pages/Home/HomePage";
import LoginPage from "./pages/Login/LoginPage";
import RegisterPage from "./pages/Register/RegisterPage";
import DashboardPage from "./pages/Dashboard/DashboardPage";
import ExercisesPage from "./pages/Exercises/ExercisesPage";
import ExerciseDetailPage from "./pages/ExerciseDetail/ExerciseDetailPage";
import RoutineBuilderPage from "./pages/RoutineBuilder/RoutineBuilderPage";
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
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/exercises" element={<ExercisesPage />} />
        <Route path="/exercises/:id" element={<ExerciseDetailPage />} />
        <Route path="/routine-builder" element={<RoutineBuilderPage />} />
        <Route path="/nutrition" element={<NutritionPage />} />
        <Route path="/food-log" element={<FoodLogPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
