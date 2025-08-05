import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Pages
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import AnalystDashboard from "./pages/AnalystDashboard";
import Alerts from "./pages/Alerts";
import EDR from "./pages/EDR";
import Vulnerabilities from "./pages/Vulnerabilities";
import Privacy from "./pages/Privacy";
import AuditLogViewer from "./pages/AuditLogViewer";
import ViewerDashboard from "./pages/ViewerDashboard";

// Admin Pages
import RiskPolicyManager from "./pages/admin/RiskPolicyManager";

// DSAR Management Components
import DSARForm from "./components/DSARForm";
import DSARTable from "./components/DSARTable";

// Other Components
import ProtectedRoute from "./components/ProtectedRoute";
import ReportDownload from "./components/ReportDownload";

function App() {
  const role = localStorage.getItem("role");

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/policies"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <RiskPolicyManager />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/dsar"
          element={
            <ProtectedRoute allowedRoles={["Admin", "Analyst"]}>
              <DSARTable />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/report"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <ReportDownload />
            </ProtectedRoute>
          }
        />
        <Route
          path="/auditlogs"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <AuditLogViewer />
            </ProtectedRoute>
          }
        />

        {/* DSAR Form (optional - open route or protected) */}
        <Route
          path="/dsar"
          element={
            <ProtectedRoute allowedRoles={["Admin", "Analyst"]}>
              <DSARForm />
            </ProtectedRoute>
          }
        />

        {/* Analyst Dashboard */}
        <Route
          path="/analyst"
          element={
            <ProtectedRoute allowedRoles={["Analyst", "Admin"]}>
              <AnalystDashboard />
            </ProtectedRoute>
          }
        />

        {/* Viewer Dashboard */}
        <Route
          path="/viewer"
          element={
            role === "viewer" ? <ViewerDashboard /> : <Navigate to="/" />
          }
        />

        {/* Optional Shared Pages */}
        <Route path="/alerts" element={<Alerts />} />
        <Route path="/edr" element={<EDR />} />
        <Route path="/vulnerabilities" element={<Vulnerabilities />} />
        <Route path="/privacy" element={<Privacy />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
