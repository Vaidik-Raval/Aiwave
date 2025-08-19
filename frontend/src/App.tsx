import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/layout/Sidebar";
import Navbar from "./components/layout/Navbar";
import DashboardLayout from "./pages/dashboard/DashboardLayout";
import DashboardHome from "./pages/dashboard/DashboardHome";
import UploadNew from "./pages/dashboard/UploadNew";
import Analytics from "./pages/dashboard/Analytics";
import Home from "./pages/Home";
import PodcastPlayer from "./pages/PodcastPlayer";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Playlists from "./pages/Playlists";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import MyPodcast from "./pages/dashboard/MyPodcast";
import History from "./pages/History";
import LikedPodcast from "./pages/LikedPodcast";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
 const [loading, setLoading] = useState(true); // NEW

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) setIsAuthenticated(true);
    setLoading(false); // Auth check complete
  }, []);

  if (loading) return null; // Or show a loader;

  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-white">
        {isAuthenticated && (
          <>
            <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
            <Navbar />
          </>
        )}

        <main className={isAuthenticated ? "lg:pl-64 pt-16" : ""}>
          <Routes>
            {/* Public */}
            <Route
              path="/login"
              element={
                <PublicRoute isAuthenticated={isAuthenticated}>
                  <Login setIsAuthenticated={setIsAuthenticated} />
                </PublicRoute>
              }
            />
            <Route
              path="/signup"
              element={
                <PublicRoute isAuthenticated={isAuthenticated}>
                  <Signup setIsAuthenticated={setIsAuthenticated} />
                </PublicRoute>
              }
            />

            {/* Protected */}
            <Route
              path="/"
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated}>
                  <Home />
                </ProtectedRoute>
              }
            />
            <Route
              path="/podcast/:id"
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated}>
                  <PodcastPlayer />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated}>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated} >
                  <Settings setIsAuthenticated={setIsAuthenticated} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/playlists"
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated}>
                  <Playlists />
                </ProtectedRoute>
              }
            />
             <Route
              path="/history"
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated}>
                  <History />
                </ProtectedRoute>
              }
            />
              <Route
              path="/liked"
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated}>
                  <LikedPodcast />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated}>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
         
              <Route index element={<DashboardHome />} />
              <Route path="upload" element={<UploadNew />} />
              <Route path="mypodcasts" element={<MyPodcast />} />
              <Route path="analytics" element={<Analytics />} />
            </Route>
          </Routes>
        </main>

        <ToastContainer position="top-right" autoClose={5000} />
      </div>
    </Router>
  );
}

export default App;
