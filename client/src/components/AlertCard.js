import React from 'react';

const AlertCard = () => {
  const alerts = [
    { source: 'QRadar', type: 'Brute Force', severity: 'High' },
    { source: 'Splunk', type: 'Phishing', severity: 'Medium' },
  ];

  return (
    <div className="bg-white p-4 shadow rounded-xl">
      <h3 className="text-xl font-semibold mb-3">Recent Security Alerts</h3>
      <ul>
        {alerts.map((alert, idx) => (
          <li key={idx} className="mb-2 border-b pb-2">
            <strong>{alert.source}</strong>: {alert.type} - <span className={`text-${alert.severity === 'High' ? 'red' : 'yellow'}-600`}>{alert.severity}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AlertCard;
