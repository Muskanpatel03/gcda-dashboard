// src/pages/ViewerPage.js
import React, { useEffect, useState } from 'react';
import AppNavbar from '../components/Navbar';
import axios from 'axios';

const ViewerPage = () => {
  const [policies, setPolicies] = useState([]);

  useEffect(() => {
    const fetchPolicies = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/policies');
        setPolicies(response.data);
      } catch (error) {
        console.error('Failed to load policies:', error);
      }
    };

    fetchPolicies();
  }, []);

  return (
    <>
      <AppNavbar />
      <div className="container mt-4">
        <h2>Viewer Dashboard - Policies</h2>
        {policies.length === 0 ? (
          <p>No policies found.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-bordered">
              <thead className="thead-dark">
                <tr>
                  <th>Title</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>PDF Link</th>
                </tr>
              </thead>
              <tbody>
                {policies.map((policy) => (
                  <tr key={policy._id}>
                    <td>{policy.title}</td>
                    <td>{policy.description}</td>
                    <td>{policy.status}</td>
                    <td>
                      <a href={policy.pdfUrl} target="_blank" rel="noopener noreferrer">
                        View PDF
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
};

export default ViewerPage;
