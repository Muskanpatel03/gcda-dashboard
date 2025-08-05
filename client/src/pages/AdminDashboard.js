// src/pages/AdminDashboard.js
import React from 'react';
import UserManagement from '../components/UserManagement';
import PolicyManagement from '../components/PolicyManagement';
import DSARManagement from '../components/DSARManagement';
import AuditLogs from '../components/AuditLogs';
import AppNavbar from '../components/Navbar';

const AdminDashboard = () => {
  return (
    <>
      <AppNavbar />

      <div className="container py-4">
        {/* Page Title */}
        <div className="text-center mb-5">
          <h2 className="fw-bold text-primary">🛡️ Admin Control Center</h2>
          <p className="text-muted">Manage users, policies, data requests, and audits securely</p>
        </div>

        {/* USER MANAGEMENT */}
        <section className="mb-5 p-4 rounded shadow-sm bg-white border border-light">
          <h4 className="mb-3 text-success fw-semibold">
            👤 User Management
          </h4>
          <UserManagement />
        </section>

        {/* RISK & POLICY MANAGEMENT */}
        <section className="mb-5 p-4 rounded shadow-sm bg-light border border-secondary-subtle">
          <h4 className="mb-3 text-primary fw-semibold">
            📜 Risk & Policy Management
          </h4>
          <PolicyManagement />
        </section>

        {/* DSAR MANAGEMENT */}
        <section className="mb-5 p-4 rounded shadow-sm bg-body-secondary border border-info">
          <h4 className="mb-3 text-info fw-semibold">
            📂 DSAR Management
          </h4>
          <DSARManagement />
        </section>

        {/* AUDIT LOGS */}
        <section className="mb-5 p-4 rounded shadow-sm bg-white border border-warning-subtle">
          <h4 className="mb-3 text-warning fw-semibold">
            🕵️‍♀️ Audit Logs
          </h4>
          <AuditLogs />
        </section>
      </div>
    </>
  );
};

export default AdminDashboard;
