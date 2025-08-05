import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Button, Form, Spinner, Alert } from 'react-bootstrap';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Viewer',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // 🔁 Fetch users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/users');
      if (Array.isArray(res.data)) {
        setUsers(res.data);
      } else if (Array.isArray(res.data.users)) {
        setUsers(res.data.users);
      } else {
        throw new Error("Unexpected response format");
      }
    } catch (err) {
      console.error('Error fetching users:', err);
      setError('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addUser = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/users', form);
      if (res.data && res.data._id) {
        setUsers((prev) => [...prev, res.data]);
        setForm({ name: '', email: '', password: '', role: 'Viewer' });
      } else {
        throw new Error("User not created");
      }
    } catch (err) {
      console.error('Error adding user:', err);
      setError('Failed to add user. Check if user already exists or server is down.');
    }
  };

  const deleteUser = async (id) => {
    setError('');
    try {
      await axios.delete(`http://localhost:5000/api/users/${id}`);
      setUsers((prev) => prev.filter((user) => user._id !== id));
    } catch (err) {
      console.error('Error deleting user:', err);
      setError('Failed to delete user.');
    }
  };

  const getBadgeColor = (role) => {
    switch (role) {
      case 'Admin': return 'bg-danger';
      case 'Analyst': return 'bg-warning text-dark';
      default: return 'bg-secondary';
    }
  };

  return (
    <div className="container mt-4">
      <h3>User Management</h3>

      {error && <Alert variant="danger">{error}</Alert>}

      <Form onSubmit={addUser} className="mb-4">
        <div className="d-flex gap-2 flex-wrap">
          <Form.Control
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Name"
            required
          />
          <Form.Control
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            required
          />
          <Form.Control
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            required
          />
          <Form.Select name="role" value={form.role} onChange={handleChange}>
            <option value="Viewer">Viewer</option>
            <option value="Analyst">Analyst</option>
            <option value="Admin">Admin</option>
          </Form.Select>
          <Button type="submit" variant="success">Add User</Button>
        </div>
      </Form>

      {loading ? (
        <div className="text-center">
          <Spinner animation="border" variant="primary" />
        </div>
      ) : (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Name</th><th>Email</th><th>Role</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr><td colSpan="4" className="text-center">No users found.</td></tr>
            ) : (
              users.map(user => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td><span className={`badge ${getBadgeColor(user.role)}`}>{user.role}</span></td>
                  <td>
                    <Button variant="danger" size="sm" onClick={() => deleteUser(user._id)}>Delete</Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      )}
    </div>
  );
};

export default UserManagement;
