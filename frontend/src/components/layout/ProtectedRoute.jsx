import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import ErrorState from "../ui/ErrorState";
import Spinner from "../ui/Spinner";

// Wraps the member pages in App.js. Signed-out visitors go to /login,
// and the page they wanted travels along in state.from.
export default function ProtectedRoute() {
  const { user, loading, error, retry } = useAuth();
  const location = useLocation();

  if (loading) return <Spinner label="Checking your session" />;

  if (!user && error) {
    return (
      <div className="mx-auto max-w-xl px-4">
        <ErrorState message={error.message} onRetry={retry} />
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;

  return <Outlet />;
}
