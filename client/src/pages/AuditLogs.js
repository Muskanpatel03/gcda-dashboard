import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { Table, Form, Row, Col, Button, Alert, Spinner, Container } from 'react-bootstrap';
import moment from 'moment';

const AuditLogs = () => {
  const [logs, setLogs] = useState([]);
  const [filters, setFilters] = useState({ user: '', module: '', date: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchLogs = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const query = new URLSearchParams(filters).toString();
      const res = await axios.get(`http://localhost:5000/api/auditlog?${query}`);
      setLogs(res.data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch logs.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleClear = () => {
    setFilters({ user: '', module: '', date: '' });
  };

  return (
    <Container className="mt-4">
      <h5 className="mb-3 text-warning">🕵️ Audit Logs</h5>

      {/* Filter Form */}
      <Form className="border p-3 bg-light rounded mb-4">
        <Row className="g-2">
          <Col md={4}>
            <Form.Control
              placeholder="Filter by User"
              name="user"
              value={filters.user}
              onChange={handleFilterChange}
            />
          </Col>
          <Col md={4}>
            <Form.Control
              placeholder="Filter by Module"
              name="module"
              value={filters.module}
              onChange={handleFilterChange}
            />
          </Col>
          <Col md={3}>
            <Form.Control
              type="date"
              name="date"
              value={filters.date}
              onChange={handleFilterChange}
            />
          </Col>
          <Col md={1}>
            <Button variant="info" className="w-100" onClick={fetchLogs}>
              🔍
            </Button>
          </Col>
        </Row>
        <Button variant="secondary" className="mt-2" onClick={handleClear}>
          Clear Filters
        </Button>
      </Form>

      {/* Error Message */}
      {error && <Alert variant="danger">{error}</Alert>}

      {/* Loading Spinner */}
      {loading ? (
        <div className="text-center my-4">
          <Spinner animation="border" variant="primary" />
        </div>
      ) : (
        // Audit Logs Table
        <Table striped bordered hover responsive className="shadow-sm">
          <thead className="table-dark">
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Module</th>
              <th>Action</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {logs.length > 0 ? (
              logs.map((log, index) => (
                <tr key={index}>
                  <td>{log.user}</td>
                  <td>{log.role || '-'}</td>
                  <td>{log.module}</td>
                  <td>{log.action}</td>
                  <td>{moment(log.timestamp).format('DD/MM/YYYY hh:mm A')}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center text-muted">
                  No logs found.
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      )}
    </Container>
  );
};

export default AuditLogs;
