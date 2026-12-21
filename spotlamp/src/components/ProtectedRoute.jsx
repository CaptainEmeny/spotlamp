import { useState, useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
console.log("ProtectedRoute executed!"); 

export default function ProtectedRoute() {
    console.log("ProtectedRoute is running!");
  const [authenticated, setAuthenticated] = useState(null);

  useEffect(() => {
    async function checkAuth() {
      try {
        const response = await fetch("/api/auth/me", {
          credentials: "include"
        });

        const data = await response.json();

        console.log("Authentication response:", data);
        console.log("HTTP status:", response.status);

        setAuthenticated(response.ok && data.authenticated === true);
      } catch (error) {
        console.error("Authentication check failed:", error);
        setAuthenticated(false);
      }
    }

    checkAuth();
  }, []);

  if (authenticated === null) {
    return <p>Checking authentication...</p>;
  }

  if (!authenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}