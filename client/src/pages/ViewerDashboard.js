// src/pages/ViewerDashboard.js

import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card} from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const ViewerDashboard = () => {
  const [policies, setPolicies] = useState([]);
  const [dsars, setDsars] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem('role');
    if (role !== 'viewer') {
      navigate('/login');
    }

    // Fetch all allowed data
    fetchPolicies();
    fetchDsars();
    fetchAlerts();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchPolicies = async () => {
    try {
      const res = await axios.get('/api/policies'); // Update with your endpoint
      setPolicies(res.data);
    } catch (error) {
      console.error('Error fetching policies', error);
    }
  };

  const fetchDsars = async () => {
    try {
      const res = await axios.get('/api/dsars'); // Update with your endpoint
      setDsars(res.data);
    } catch (error) {
      console.error('Error fetching DSARs', error);
    }
  };

  const fetchAlerts = async () => {
    try {
      const res = await axios.get('/api/alerts'); // Update with SIEM/endpoint/vuln API
      setAlerts(res.data);
    } catch (error) {
      console.error('Error fetching alerts', error);
    }
  };

  return (
    <Container fluid className="mt-4">
      <h2 className="text-center mb-4">Viewer Dashboard</h2>

      <Row>
        <Col md={4}>
          <Card>
            <Card.Header>📜 Security Policies</Card.Header>
            <Card.Body style={{ maxHeight: '300px', overflowY: 'auto' }}>
              {policies.map((p, i) => (
                <div key={i}>
                  <strong>{p.title}</strong><br />
                  <small>Status: {p.status}</small><hr />
                </div>
              ))}
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card>
            <Card.Header>📨 DSAR Requests</Card.Header>
            <Card.Body style={{ maxHeight: '300px', overflowY: 'auto' }}>
              {dsars.map((d, i) => (
                <div key={i}>
                  <strong>{d.subject}</strong><br />
                  <small>Status: {d.status}</small><hr />
                </div>
              ))}
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card>
            <Card.Header>🧠 SIEM/Alerts</Card.Header>
            <Card.Body style={{ maxHeight: '300px', overflowY: 'auto' }}>
              {alerts.map((a, i) => (
                <div key={i}>
                  <strong>{a.source}</strong><br />
                  <small>{a.message}</small><hr />
                </div>
              ))}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ViewerDashboard;
