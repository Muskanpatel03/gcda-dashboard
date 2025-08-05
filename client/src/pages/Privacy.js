import React, { useEffect, useState } from "react";
import axios from "axios";

const Privacy = () => {
  const [requests, setRequests] = useState([]);
  const [form, setForm] = useState({
    name: "", email: "", type: "Access", notes: ""
  });

  const token = localStorage.getItem("token");

  const fetchRequests = async () => {
    const res = await axios.get("http://localhost:5000/api/privacy", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setRequests(res.data);
  };

  const submitForm = async () => {
    await axios.post("http://localhost:5000/api/privacy", form);
    setForm({ name: "", email: "", type: "Access", notes: "" });
    fetchRequests();
  };

  const updateStatus = async (id, status) => {
    await axios.put(`http://localhost:5000/api/privacy/${id}`, { status }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchRequests();
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { fetchRequests(); }, []);

  return (
    <div>
      <h2>Privacy & DSAR Requests</h2>

      <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
      <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
        <option>Access</option>
        <option>Delete</option>
        <option>Consent Withdraw</option>
        <option>Other</option>
      </select>
      <textarea placeholder="Notes" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
      <button onClick={submitForm}>Submit Request</button>

      <h3>All Requests</h3>
      <table border="1">
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Type</th><th>Status</th><th>Submitted</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {requests.map(r => (
            <tr key={r._id}>
              <td>{r.name}</td>
              <td>{r.email}</td>
              <td>{r.type}</td>
              <td>{r.status}</td>
              <td>{new Date(r.submittedAt).toLocaleString()}</td>
              <td>
                {["Pending", "In Progress"].includes(r.status) && (
                  <>
                    <button onClick={() => updateStatus(r._id, "Completed")}>✔️</button>
                    <button onClick={() => updateStatus(r._id, "Rejected")}>❌</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Privacy;
