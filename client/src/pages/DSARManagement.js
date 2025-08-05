import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DSARManagement = () => {
  const [dsars, setDsars] = useState([]);
  const [form, setForm] = useState({
    requesterEmail: '',
    requestType: '',
    status: 'Open',
    assignedTo: ''
  });

  const fetchDSARs = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/dsar');
      setDsars(res.data);
    } catch (err) {
      console.error('Fetch error:', err);
    }
  };

  useEffect(() => {
    fetchDSARs();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/dsar/create', form);
      setForm({ requesterEmail: '', requestType: '', status: 'Open', assignedTo: '' });
      fetchDSARs();
    } catch (err) {
      console.error('Submit error:', err);
    }
  };

  const handleUpdate = async (id, update) => {
    try {
      await axios.put(`http://localhost:5000/api/dsar/${id}`, update);
      fetchDSARs();
    } catch (err) {
      console.error('Update error:', err);
    }
  };

  return (
    <div className="container mt-4">
      <h3>📂 DSAR Management</h3>
      <form onSubmit={handleSubmit} className="row g-3 mb-4">
        <div className="col-md-3">
          <input
            type="email"
            className="form-control"
            placeholder="Requester Email"
            value={form.requesterEmail}
            onChange={(e) => setForm({ ...form, requesterEmail: e.target.value })}
            required
          />
        </div>
        <div className="col-md-3">
          <select
            className="form-select"
            value={form.requestType}
            onChange={(e) => setForm({ ...form, requestType: e.target.value })}
            required
          >
            <option value="">Select Request Type</option>
            <option>Right to Access</option>
            <option>Right to Erasure</option>
            <option>Data Portability</option>
            <option>Other</option>
          </select>
        </div>
        <div className="col-md-3">
          <input
            type="text"
            className="form-control"
            placeholder="Assign to (Analyst)"
            value={form.assignedTo}
            onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
          />
        </div>
        <div className="col-md-3">
          <button type="submit" className="btn btn-primary w-100">
            ➕ Add DSAR Request
          </button>
        </div>
      </form>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>#</th>
            <th>Requester</th>
            <th>Request Type</th>
            <th>Status</th>
            <th>Assigned To</th>
            <th>Assign</th>
            <th>Status Update</th>
          </tr>
        </thead>
        <tbody>
          {dsars.map((d, i) => (
            <tr key={d._id}>
              <td>{i + 1}</td>
              <td>{d.requesterEmail}</td>
              <td>{d.requestType}</td>
              <td>{d.status}</td>
              <td>{d.assignedTo || '—'}</td>
              <td>
                <input
                  className="form-control"
                  type="text"
                  placeholder="Assign Analyst"
                  onBlur={(e) => handleUpdate(d._id, { assignedTo: e.target.value })}
                />
              </td>
              <td>
                <select
                  className="form-select"
                  defaultValue={d.status}
                  onChange={(e) => handleUpdate(d._id, { status: e.target.value })}
                >
                  <option>Open</option>
                  <option>In Progress</option>
                  <option>Resolved</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DSARManagement;
