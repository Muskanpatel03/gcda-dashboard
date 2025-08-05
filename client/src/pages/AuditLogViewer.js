import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, Form, Button } from 'react-bootstrap';
import { saveAs } from 'file-saver';
import moment from 'moment'; // ✅ Better date formatting

const AuditLogViewer = () => {
  const [logs, setLogs] = useState([]);
  const [filteredLogs, setFilteredLogs] = useState([]);
  const [filters, setFilters] = useState({
    user: '',
    module: '',
    date: '',
  });

  // ✅ Fetch logs from the correct endpoint
  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/auditlog');
        setLogs(response.data);
        setFilteredLogs(response.data);
      } catch (err) {
        console.error('Failed to fetch audit logs:', err);
      }
    };

    fetchLogs();
  }, []);

  // ✅ Filter logs
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    const newFilters = { ...filters, [name]: value };
    setFilters(newFilters);

    let filtered = [...logs];
    if (newFilters.user) {
      filtered = filtered.filter((log) =>
        log.user?.toLowerCase().includes(newFilters.user.toLowerCase())
      );
    }
    if (newFilters.module) {
      filtered = filtered.filter((log) =>
        log.module?.toLowerCase().includes(newFilters.module.toLowerCase())
      );
    }
    if (newFilters.date) {
      filtered = filtered.filter((log) =>
        log.timestamp?.startsWith(newFilters.date)
      );
    }
    setFilteredLogs(filtered);
  };

  // ✅ Export filtered logs to CSV
  const exportToCSV = () => {
    const headers = 'User,Module,Action,Timestamp\n';
    const rows = filteredLogs
      .map(
        (log) =>
          `${log.user},${log.module},${log.action},${moment(log.timestamp).format(
            'DD-MM-YYYY HH:mm:ss'
          )}`
      )
      .join('\n');
    const csv = headers + rows;

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, 'audit_logs.csv');
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Audit Log Viewer</h2>

      {/* Filters */}
      <Form className="mb-3 row g-3">
        <Form.Group className="col-md-4">
          <Form.Label>User</Form.Label>
          <Form.Control
            type="text"
            name="user"
            value={filters.user}
            onChange={handleFilterChange}
            placeholder="Search by user"
          />
        </Form.Group>
        <Form.Group className="col-md-4">
          <Form.Label>Module</Form.Label>
          <Form.Control
            type="text"
            name="module"
            value={filters.module}
            onChange={handleFilterChange}
            placeholder="Search by module"
          />
        </Form.Group>
        <Form.Group className="col-md-4">
          <Form.Label>Date</Form.Label>
          <Form.Control
            type="date"
            name="date"
            value={filters.date}
            onChange={handleFilterChange}
          />
        </Form.Group>
      </Form>

      <Button className="mb-3" onClick={exportToCSV}>
        Export to CSV
      </Button>

      {/* Audit Log Table */}
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>User</th>
            <th>Module</th>
            <th>Action</th>
            <th>Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {filteredLogs.length > 0 ? (
            filteredLogs.map((log) => (
              <tr key={log._id}>
                <td>{log.user || 'N/A'}</td>
                <td>{log.module || 'N/A'}</td>
                <td>{log.action || 'N/A'}</td>
                <td>{moment(log.timestamp).format('DD-MM-YYYY HH:mm:ss')}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center">
                No logs found
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </div>
  );
};

export default AuditLogViewer;
