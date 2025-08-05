import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user) return null;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>Welcome, {user.role}!</h2>
          <p className="text-muted">Logged in as: {user.email}</p>
        </div>
        <button className="btn btn-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="row g-4">
        {/* GRC Workflow */}
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">📁 GRC Workflow</h5>
              <p className="card-text">Manage risk, policy, and audit activities.</p>
              <button className="btn btn-primary" onClick={() => navigate("/grc")}>
                Go to GRC
              </button>
            </div>
          </div>
        </div>

        {/* SIEM Alerts */}
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">🚨 SIEM Alerts</h5>
              <p className="card-text">Monitor real-time alerts from Splunk, QRadar.</p>
              <button className="btn btn-primary" onClick={() => navigate("/siem")}>
                View Alerts
              </button>
            </div>
          </div>
        </div>

        {/* Endpoint Monitoring */}
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">💻 Endpoint Monitoring</h5>
              <p className="card-text">Track devices with SentinelOne, CrowdStrike.</p>
              <button className="btn btn-primary" onClick={() => navigate("/endpoints")}>
                Monitor Endpoints
              </button>
            </div>
          </div>
        </div>

        {/* Vulnerability Management */}
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">🧪 Vulnerability Management</h5>
              <p className="card-text">Check known issues via Tenable or Qualys.</p>
              <button className="btn btn-primary" onClick={() => navigate("/vulnerabilities")}>
                View Vulnerabilities
              </button>
            </div>
          </div>
        </div>

        {/* DSAR Requests */}
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">📬 DSAR Requests</h5>
              <p className="card-text">Handle GDPR/CCPA Data Subject Access Requests.</p>
              <button className="btn btn-primary" onClick={() => navigate("/dsar")}>
                Manage DSARs
              </button>
            </div>
          </div>
        </div>

        {/* Audit Logs */}
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">📊 Audit Logs</h5>
              <p className="card-text">View system activity and user action logs.</p>
              <button className="btn btn-primary" onClick={() => navigate("/audit")}>
                View Logs
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
