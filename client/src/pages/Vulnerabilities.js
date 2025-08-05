import React, { useEffect, useState } from "react";
import axios from "axios";

const Vulnerabilities = () => {
  const [vulns, setVulns] = useState([]);
  const [form, setForm] = useState({
    cveId: "",
    description: "",
    severity: "High",
    publishedDate: "",
    asset: ""
  });

  const token = localStorage.getItem("token");

  const fetchVulns = async () => {
    const res = await axios.get("http://localhost:5000/api/vuln", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setVulns(res.data);
  };

  const submitVuln = async () => {
    await axios.post("http://localhost:5000/api/vuln", form, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setForm({ cveId: "", description: "", severity: "High", publishedDate: "", asset: "" });
    fetchVulns();
  };

  useEffect(() => {
    fetchVulns();
    // eslint-disable-next-line
  }, []);

  return (
    <div>
      <h2>Vulnerability Dashboard</h2>

      <input placeholder="CVE ID" value={form.cveId} onChange={e => setForm({ ...form, cveId: e.target.value })} />
      <input placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
      <input placeholder="Asset" value={form.asset} onChange={e => setForm({ ...form, asset: e.target.value })} />
      <input type="date" value={form.publishedDate} onChange={e => setForm({ ...form, publishedDate: e.target.value })} />
      <select value={form.severity} onChange={e => setForm({ ...form, severity: e.target.value })}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
        <option>Critical</option>
      </select>
      <button onClick={submitVuln}>Add Vulnerability</button>

      <ul>
        {vulns.map(v => (
          <li key={v._id}>
            <b>{v.cveId}</b> - {v.severity} - {v.asset} <br /> {v.description}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Vulnerabilities;
