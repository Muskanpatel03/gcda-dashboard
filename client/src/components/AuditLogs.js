import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, Form } from 'react-bootstrap';
import { CSVLink } from 'react-csv';

const AuditLogs = () => {
  const [logs, setLogs] = useState([]);
  const [filteredLogs, setFilteredLogs] = useState([]);
  const [filters, setFilters] = useState({
    user: '',
    module: '',
    date: '',
  });

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    const res = await axios.get('/api/auditlog');
    setLogs(res.data);
    setFilteredLogs(res.data);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    const newFilters = { ...filters, [name]: value };
    setFilters(newFilters);

    let filtered = logs;

    if (newFilters.user) {
      filtered = filtered.filter((log) =>
        log.user.toLowerCase().includes(newFilters.user.toLowerCase())
      );
    }

    if (newFilters.module) {
      filtered = filtered.filter((log) =>
        log.module.toLowerCase().includes(newFilters.module.toLowerCase())
      );
    }

    if (newFilters.date) {
      filtered = filtered.filter((log) =>
        log.timestamp.includes(newFilters.date)
      );
    }

    setFilteredLogs(filtered);
  };

  return (
    <div>
      <div className="d-flex flex-wrap gap-2 mb-3">
        <Form.Control
          type="text"
          name="user"
          placeholder="Filter by user"
          value={filters.user}
          onChange={handleFilterChange}
        />
        <Form.Control
          type="text"
          name="module"
          placeholder="Filter by module"
          value={filters.module}
          onChange={handleFilterChange}
        />
        <Form.Control
          type="date"
          name="date"
          value={filters.date}
          onChange={handleFilterChange}
        />
        <CSVLink data={filteredLogs} filename="audit-logs.csv" className="btn btn-outline-primary">
          Export CSV
        </CSVLink>
      </div>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>User</th>
            <th>Role</th>
            <th>Module</th>
            <th>Action</th>
            <th>Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {filteredLogs.length === 0 ? (
            <tr><td colSpan="5" className="text-center">No logs found.</td></tr>
          ) : (
            filteredLogs.map((log, index) => (
              <tr key={index}>
                <td>{log.user}</td>
                <td>{log.role}</td>
                <td>{log.module}</td>
                <td>{log.action}</td>
                <td>{new Date(log.timestamp).toLocaleString()}</td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </div>
  );
};

export default AuditLogs;
