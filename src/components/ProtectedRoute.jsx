import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const loggedUser = JSON.parse(
    localStorage.getItem("loggedUser")
  );

  if (!loggedUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
}