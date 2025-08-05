import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Button, Form, Badge, Spinner, Alert } from 'react-bootstrap';

const PolicyManagement = () => {
  const [policies, setPolicies] = useState([]);
  const [form, setForm] = useState({
    title: '',
    description: '',
    file: null,
    status: 'Active',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchPolicies = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/policies');
      setPolicies(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load policies.");
    }
  };

  useEffect(() => {
    fetchPolicies();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'file') {
      setForm({ ...form, file: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.file) return setError("Please select a PDF file.");
    setLoading(true);
    setError('');

    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('description', form.description);
    formData.append('status', form.status);
    formData.append('pdf', form.file); // Must match backend field

    try {
      await axios.post('http://localhost:5000/api/policies', formData);
      setForm({ title: '', description: '', file: null, status: 'Active' });
      fetchPolicies();
    } catch (err) {
      console.error(err);
      setError("Upload failed. Check backend.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/policies/${id}`);
      fetchPolicies();
    } catch (err) {
      console.error(err);
      setError("Delete failed.");
    }
  };

  return (
    <div>
      {error && <Alert variant="danger">{error}</Alert>}

      <Form onSubmit={handleSubmit} className="mb-4 border p-3 bg-light rounded">
        <h5 className="mb-3 text-primary">📤 Upload New Policy</h5>

        <Form.Group className="mb-2">
          <Form.Control
            type="text"
            placeholder="Title"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Control
            as="textarea"
            rows={2}
            placeholder="Description"
            name="description"
            value={form.description}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Select name="status" value={form.status} onChange={handleChange}>
            <option value="Active">Active</option>
            <option value="Deprecated">Deprecated</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Control
            type="file"
            name="file"
            onChange={handleChange}
            accept=".pdf"
            required
          />
        </Form.Group>

        <Button type="submit" variant="success" disabled={loading}>
          {loading ? <Spinner size="sm" animation="border" /> : "Upload Policy"}
        </Button>
      </Form>

      <h5 className="mb-3 text-secondary">📚 Existing Policies</h5>
      <Table striped bordered hover responsive className="bg-white shadow-sm rounded">
        <thead>
          <tr className="table-primary">
            <th>Title</th>
            <th>Status</th>
            <th>PDF</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {policies.length > 0 ? (
            policies.map((policy) => (
              <tr key={policy._id}>
                <td>{policy.title}</td>
                <td>
                  <Badge bg={policy.status === 'Active' ? 'success' : 'secondary'}>
                    {policy.status}
                  </Badge>
                </td>
                <td>
                  <a
                    href={`http://localhost:5000/${policy.pdfPath}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View PDF
                  </a>
                </td>
                <td>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(policy._id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center text-muted">
                No policies found.
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </div>
  );
};

export default PolicyManagement;
