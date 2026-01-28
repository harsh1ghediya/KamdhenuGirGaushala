// src/routes/AuthRoute.tsx
import { Navigate } from "react-router";

export default function AuthRoute({ children }: { children: JSX.Element }) {
  const token = localStorage.getItem("token");

  if (token) {
    return <Navigate to="/" replace />;
  }

  return children;
}
