import React, { useEffect, useState } from "react";
import axios from "axios";

const EDR = () => {
  const [devices, setDevices] = useState([]);
  const [threats, setThreats] = useState([]);

  const token = localStorage.getItem("token");

  const fetchDevices = async () => {
    const res = await axios.get("http://localhost:5000/api/edr/devices", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setDevices(res.data);
  };

  const fetchThreats = async () => {
    const res = await axios.get("http://localhost:5000/api/edr/threats", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setThreats(res.data);
  };

  useEffect(() => {
    fetchDevices();
    fetchThreats();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <h2>Endpoint Monitoring (EDR/XDR)</h2>

      <h3>Devices</h3>
      <table border="1">
        <thead>
          <tr>
            <th>Hostname</th>
            <th>IP</th>
            <th>Status</th>
            <th>Last Seen</th>
          </tr>
        </thead>
        <tbody>
          {devices.map((d) => (
            <tr key={d._id}>
              <td>{d.hostname}</td>
              <td>{d.ip}</td>
              <td>{d.status}</td>
              <td>{new Date(d.lastSeen).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Threats</h3>
      <ul>
        {threats.map((t) => (
          <li key={t._id}>
            [{t.severity}] {t.type} on {t.deviceId?.hostname}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EDR;
