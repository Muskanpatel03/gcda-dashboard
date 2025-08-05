import React, { useEffect, useState } from "react";
import PolicyForm from "../../components/PolicyForm";
import PolicyTable from "../../components/PolicyTable";
import { fetchPolicies, addPolicy, deletePolicy } from "../../services/policyService";

function RiskPolicyManager() {
  const [policies, setPolicies] = useState([]);

  const loadPolicies = async () => {
    const res = await fetchPolicies();
    setPolicies(res.data);
  };

  const handleAddPolicy = async (formData) => {
    await addPolicy(formData);
    loadPolicies();
  };

  const handleDelete = async (id) => {
    await deletePolicy(id);
    loadPolicies();
  };

  useEffect(() => {
    loadPolicies();
  }, []);

  return (
    <div className="container mt-4">
      <h2>Risk & Policy Management</h2>
      <PolicyForm onSubmit={handleAddPolicy} />
      <PolicyTable policies={policies} onDelete={handleDelete} />
    </div>
  );
}

export default RiskPolicyManager;
