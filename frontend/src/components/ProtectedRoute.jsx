
import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

function ProtectedRoute({ children }) {
  const { user, authLoading } = useSelector((state) => state.auth);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#141414] text-white">
        Checking authentication...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
