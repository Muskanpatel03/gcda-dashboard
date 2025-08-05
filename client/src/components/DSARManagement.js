import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Form, Button, Badge } from 'react-bootstrap';

const DSARManagement = () => {
  const [dsars, setDsars] = useState([]);
  const [assignment, setAssignment] = useState({});
  const [statusUpdate, setStatusUpdate] = useState({});
  const [newDsar, setNewDsar] = useState({
    requester: '',
    requestType: '',
  });

  useEffect(() => {
    fetchDSARs();
  }, []);

  const fetchDSARs = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/dsar');
      setDsars(res.data);
    } catch (error) {
      console.error('Failed to fetch DSARs:', error);
    }
  };

  const handleCreateDsar = async (e) => {
    e.preventDefault();
    if (!newDsar.requester || !newDsar.requestType) return;
    try {
      await axios.post('http://localhost:5000/api/dsar/create', {
        ...newDsar,
        status: 'Open',
        assignedTo: '',
      });
      setNewDsar({ requester: '', requestType: '' });
      fetchDSARs();
    } catch (err) {
      console.error('DSAR creation failed:', err);
    }
  };

  const handleAssign = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/dsar/${id}`, {
        assignedTo: assignment[id],
      });
      fetchDSARs();
    } catch (err) {
      console.error('Assignment failed:', err);
    }
  };

  const handleStatusChange = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/dsar/${id}`, {
        status: statusUpdate[id],
      });
      fetchDSARs();
    } catch (err) {
      console.error('Status update failed:', err);
    }
  };

  return (
    <div>
      <Form onSubmit={handleCreateDsar} className="border p-3 rounded mb-4 bg-light">
        <h6 className="mb-3 text-primary">➕ Add New DSAR Request</h6>
        <div className="row g-2">
          <Form.Group className="col-md-4">
            <Form.Control
              type="email"
              placeholder="Requester Email"
              value={newDsar.requester}
              onChange={(e) => setNewDsar({ ...newDsar, requester: e.target.value })}
              required
            />
          </Form.Group>
          <Form.Group className="col-md-4">
            <Form.Select
              value={newDsar.requestType}
              onChange={(e) => setNewDsar({ ...newDsar, requestType: e.target.value })}
              required
            >
              <option value="">Select Request Type</option>
              <option>Data Access</option>
              <option>Data Deletion</option>
              <option>Data Correction</option>
            </Form.Select>
          </Form.Group>
          <div className="col-md-4 d-grid">
            <Button type="submit" variant="success">Add DSAR</Button>
          </div>
        </div>
      </Form>

      <Table bordered hover responsive className="bg-white shadow-sm rounded">
        <thead>
          <tr className="table-info">
            <th>#</th>
            <th>Requester</th>
            <th>Request Type</th>
            <th>Status</th>
            <th>Assigned To</th>
            <th>Assign</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {dsars.length > 0 ? (
            dsars.map((dsar, idx) => (
              <tr key={dsar._id}>
                <td>{idx + 1}</td>
                <td>{dsar.requester}</td>
                <td>{dsar.requestType}</td>
                <td>
                  <Badge bg={dsar.status === 'Resolved' ? 'success' : dsar.status === 'In Progress' ? 'warning' : 'secondary'}>
                    {dsar.status}
                  </Badge>
                </td>
                <td>{dsar.assignedTo || 'Unassigned'}</td>
                <td>
                  <Form.Control
                    type="text"
                    size="sm"
                    placeholder="Assign to"
                    value={assignment[dsar._id] || ''}
                    onChange={(e) =>
                      setAssignment({ ...assignment, [dsar._id]: e.target.value })
                    }
                  />
                  <Button
                    variant="outline-info"
                    size="sm"
                    className="mt-1"
                    onClick={() => handleAssign(dsar._id)}
                  >
                    Assign
                  </Button>
                </td>
                <td>
                  <Form.Select
                    size="sm"
                    value={statusUpdate[dsar._id] || dsar.status}
                    onChange={(e) =>
                      setStatusUpdate({ ...statusUpdate, [dsar._id]: e.target.value })
                    }
                  >
                    <option>Open</option>
                    <option>In Progress</option>
                    <option>Resolved</option>
                  </Form.Select>
                  <Button
                    variant="outline-success"
                    size="sm"
                    className="mt-1"
                    onClick={() => handleStatusChange(dsar._id)}
                  >
                    Update
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center text-muted">No DSAR requests found.</td>
            </tr>
          )}
        </tbody>
      </Table>
    </div>
  );
};

export default DSARManagement;
