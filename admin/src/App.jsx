import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import UploadNotes from "./pages/UploadNotes";
import ManageUsers from "./pages/ManageUsers";
import ManageSubjects from "./pages/ManageSubjects";
import ManageBranches from "./pages/ManageBranches";
import Payments from "./pages/Payments";
import Analytics from "./pages/Analytics";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />

      <Route path="/login" element={<Login />} />

      <Route path="/dashboard" element={<Dashboard />} />

      <Route path="/upload-notes" element={<UploadNotes />} />

      <Route path="/users" element={<ManageUsers />} />

      <Route path="/subjects" element={<ManageSubjects />} />

      <Route path="/branches" element={<ManageBranches />} />

      <Route path="/payments" element={<Payments />} />

      <Route path="/analytics" element={<Analytics />} />
    </Routes>
  );
}

export default App;