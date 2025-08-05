// src/components/DSARTable.js
import React, { useEffect, useState } from "react";
import axios from "axios";

function DSARTable() {
  const [dsarRequests, setDsarRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDSARRequests = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/dsar");
      setDsarRequests(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Failed to fetch DSAR data", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDSARRequests();
  }, []);

  const handleStatusChange = (index, newStatus) => {
    const updated = [...dsarRequests];
    updated[index].status = newStatus;
    setDsarRequests(updated);
  };

  const handleAssignedChange = (index, newAssigned) => {
    const updated = [...dsarRequests];
    updated[index].assignedTo = newAssigned;
    setDsarRequests(updated);
  };

  const handleUpdate = async (id, index) => {
    try {
      await axios.put(`http://localhost:5000/api/dsar/${id}`, {
        status: dsarRequests[index].status,
        assignedTo: dsarRequests[index].assignedTo,
      });
      alert("DSAR updated successfully");
    } catch (err) {
      console.error("Update failed", err);
      alert("Failed to update DSAR");
    }
  };

  return (
    <div className="container mt-4">
      <h5>📂 DSAR Management</h5>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="table table-bordered mt-3">
          <thead>
            <tr>
              <th>#</th>
              <th>Requester</th>
              <th>Description</th>
              <th>Status</th>
              <th>Assigned To</th>
              <th>Update</th>
            </tr>
          </thead>
          <tbody>
            {dsarRequests.map((req, idx) => (
              <tr key={req._id}>
                <td>{idx + 1}</td>
                <td>{req.user}</td>
                <td>{req.description}</td>
                <td>
                  <select
                    value={req.status}
                    onChange={(e) => handleStatusChange(idx, e.target.value)}
                  >
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </td>
                <td>
                  <input
                    type="text"
                    value={req.assignedTo}
                    onChange={(e) => handleAssignedChange(idx, e.target.value)}
                  />
                </td>
                <td>
                  <button
                    className="btn btn-success"
                    onClick={() => handleUpdate(req._id, idx)}
                  >
                    Save
                  </button>
                </td>
              </tr>
            ))}
            {dsarRequests.length === 0 && (
              <tr>
                <td colSpan="6">No DSAR requests found.</td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default DSARTable;
