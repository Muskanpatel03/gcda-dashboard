import React, { useEffect, useState } from "react";
import axios from "axios";

const Alerts = () => {
  const [alerts, setAlerts] = useState([]);

  const fetchAlerts = async () => {
    const token = localStorage.getItem("token");
    const res = await axios.get("http://localhost:5000/api/alerts", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setAlerts(res.data);
  };

  useEffect(() => {
    fetchAlerts();
  }, []);

  return (
    <div>
      <h2>SIEM Alert Viewer</h2>
      <table border="1">
        <thead>
          <tr>
            <th>Source</th>
            <th>Severity</th>
            <th>Message</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {alerts.map((alert) => (
            <tr key={alert._id}>
              <td>{alert.source}</td>
              <td>{alert.severity}</td>
              <td>{alert.message}</td>
              <td>{new Date(alert.timestamp).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Alerts;
