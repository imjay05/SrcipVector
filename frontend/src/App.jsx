import { Routes, Route, Navigate } from "react-router-dom";
import Landing from "./landing/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./components/Home";
import ScrollToTop from "./components/ScrollToTop";
import { ProtectedRoute, PublicOnly } from "./components/ProtectedRoute";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<PublicOnly><Login /></PublicOnly>} />
        <Route path="/signup" element={<PublicOnly><Signup /></PublicOnly>} />
        <Route path="/app/*" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}