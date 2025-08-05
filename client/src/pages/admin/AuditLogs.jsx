import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, Button, Form } from 'react-bootstrap';
import { saveAs } from 'file-saver';

const AuditLogs = () => {
  const [logs, setLogs] = useState([]);
  const [filters, setFilters] = useState({ user: '', module: '', startDate: '', endDate: '' });

  const fetchLogs = async () => {
    const { user, module, startDate, endDate } = filters;
    const params = new URLSearchParams();
    if (user) params.append('user', user);
    if (module) params.append('module', module);
    if (startDate && endDate) {
      params.append('startDate', startDate);
      params.append('endDate', endDate);
    }

    const res = await axios.get(`/api/audit?${params.toString()}`);
    setLogs(res.data);
  };

  useEffect(() => {
    fetchLogs();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const exportCSV = () => {
    const csv = [
      ['User', 'Action', 'Module', 'Timestamp'],
      ...logs.map(log => [log.username, log.action, log.module, new Date(log.timestamp).toLocaleString()])
    ].map(e => e.join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, 'audit_logs.csv');
  };

  return (
    <div className="container mt-4">
      <h3>Audit Logs</h3>
      <Form className="row mb-3">
        <Form.Group className="col" controlId="user">
          <Form.Label>User</Form.Label>
          <Form.Control type="text" value={filters.user} onChange={e => setFilters({ ...filters, user: e.target.value })} />
        </Form.Group>
        <Form.Group className="col" controlId="module">
          <Form.Label>Module</Form.Label>
          <Form.Control type="text" value={filters.module} onChange={e => setFilters({ ...filters, module: e.target.value })} />
        </Form.Group>
        <Form.Group className="col" controlId="startDate">
          <Form.Label>From</Form.Label>
          <Form.Control type="date" value={filters.startDate} onChange={e => setFilters({ ...filters, startDate: e.target.value })} />
        </Form.Group>
        <Form.Group className="col" controlId="endDate">
          <Form.Label>To</Form.Label>
          <Form.Control type="date" value={filters.endDate} onChange={e => setFilters({ ...filters, endDate: e.target.value })} />
        </Form.Group>
        <div className="col d-flex align-items-end">
          <Button onClick={fetchLogs} className="me-2">Filter</Button>
          <Button variant="success" onClick={exportCSV}>Export CSV</Button>
        </div>
      </Form>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>User</th>
            <th>Action</th>
            <th>Module</th>
            <th>Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {logs.length > 0 ? logs.map(log => (
            <tr key={log._id}>
              <td>{log.username}</td>
              <td>{log.action}</td>
              <td>{log.module}</td>
              <td>{new Date(log.timestamp).toLocaleString()}</td>
            </tr>
          )) : (
            <tr><td colSpan="4">No logs found</td></tr>
          )}
        </tbody>
      </Table>
    </div>
  );
};

export default AuditLogs;
