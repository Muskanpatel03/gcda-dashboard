import React from 'react';
import axios from 'axios';

const PolicyTable = ({ policies, onDelete }) => {
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return;
    await axios.delete(`http://localhost:5000/api/policies/${id}`);
    onDelete();
  };

  return (
    <table className="table table-bordered">
      <thead>
        <tr>
          <th>Title</th>
          <th>Status</th>
          <th>PDF</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {policies.map((p) => (
          <tr key={p._id}>
            <td>{p.title}</td>
            <td>{p.status}</td>
            <td>
              {p.pdfUrl ? (
                <a
                  href={`http://localhost:5000/uploads/${p.pdfUrl}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  View PDF
                </a>
              ) : (
                'No PDF'
              )}
            </td>
            <td>
              <button
                className="btn btn-danger"
                onClick={() => handleDelete(p._id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default PolicyTable;
