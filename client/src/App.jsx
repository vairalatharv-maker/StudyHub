import { Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Branch from "./pages/Branch";
import Semester from "./pages/Semester";
import Subject from "./pages/Subject";
import Notes from "./pages/Notes";
import PDFViewer from "./pages/PDFViewer";
import Premium from "./pages/Premium";
import Payment from "./pages/Payment";
import Profile from "./pages/Profile";
import Contact from "./pages/Contact";
import About from "./pages/About";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Routes>
      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/forgot-password"
        element={<ForgotPassword />}
      />
      <Route
        path="/reset-password/:token"
        element={<ResetPassword />}
      />

      {/* Dashboard */}
      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      {/* Branch */}
      <Route
        path="/branch"
        element={<Branch />}
      />
      <Route
        path="/branch/:id"
        element={<Branch />}
      />

      {/* Semester */}
      <Route
        path="/semester"
        element={<Semester />}
      />
      <Route
        path="/semester/:id"
        element={<Semester />}
      />

      {/* Subject */}
      <Route
        path="/subject"
        element={<Subject />}
      />
      <Route
        path="/subject/:id"
        element={<Subject />}
      />

      {/* Notes */}
      <Route
        path="/notes"
        element={<Notes />}
      />
      <Route
        path="/notes/:id"
        element={<Notes />}
      />

      {/* PDF Viewer */}
      <Route
        path="/viewer/:id"
        element={<PDFViewer />}
      />

      {/* Premium */}
      <Route
        path="/premium"
        element={<Premium />}
      />
      <Route
        path="/payment"
        element={<Payment />}
      />

      {/* Profile */}
      <Route
        path="/profile"
        element={<Profile />}
      />

      {/* About */}
      <Route
        path="/about"
        element={<About />}
      />

      {/* Contact */}
      <Route
        path="/contact"
        element={<Contact />}
      />

      {/* 404 */}
      <Route
        path="*"
        element={<NotFound />}
      />
    </Routes>
  );
}

export default App;