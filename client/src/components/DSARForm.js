import React, { useState } from "react";
import axios from "axios";
import { Form, Button, Container, Card } from "react-bootstrap";

const DSARForm = ({ onSuccess }) => {
  const [form, setForm] = useState({
    user: "",
    description: "",
    status: "Open",
    assignedTo: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/dsar", form);
      onSuccess(); // Reload table data
      setForm({ user: "", description: "", status: "Open", assignedTo: "" });
    } catch (err) {
      console.error("Error submitting DSAR:", err);
    }
  };

  return (
    <Container className="my-4">
      <Card>
        <Card.Body>
          <h4>Add New DSAR Request</h4>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Requester Email</Form.Label>
              <Form.Control
                type="email"
                name="user"
                value={form.user}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Request Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                name="description"
                value={form.description}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Status</Form.Label>
              <Form.Select
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                <option>Open</option>
                <option>In Progress</option>
                <option>Resolved</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Assign To Analyst</Form.Label>
              <Form.Control
                type="text"
                name="assignedTo"
                value={form.assignedTo}
                onChange={handleChange}
              />
            </Form.Group>

            <Button variant="primary" type="submit">
              Submit Request
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default DSARForm;
