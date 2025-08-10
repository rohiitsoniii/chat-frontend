import { useState } from "react";
import { Route, Routes, Navigate, useLocation } from "react-router-dom";

import "./App.css";

import Auth from "./pages/Authtentication";
import DashBoard from "./pages/DashBoard";



export const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  const location = useLocation(); // Get current location

  if (!token) {
    return <Navigate to="/" replace state={{ from: location }} />;
  }

  return children;
};
// PublicRoute.js

export const PublicRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  return token ? <Navigate to="/chat" replace /> : children;
};

function App() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center">
      <Routes>
        <Route
         path="/"
          element={<PublicRoute><Auth /></PublicRoute>} />
        {/* <Route path="/login" element={<Auth />} /> */}
        <Route
          path="/chat"
          element={
            <ProtectedRoute>
              <DashBoard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
