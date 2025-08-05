import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Login', count: 10 },
  { name: 'DSAR Update', count: 6 },
  { name: 'Policy Edit', count: 4 },
  { name: 'Download', count: 8 },
];

const AuditChart = () => {
  return (
    <div className="bg-white p-4 shadow rounded-xl">
      <h3 className="text-xl font-semibold mb-3">Audit Log Summary</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" fill="#3b82f6" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AuditChart;
