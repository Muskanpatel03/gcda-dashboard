import AlertCard from './AlertCard';
import VulnerabilityTable from './VulnerabilityTable';
import DSARTable from '../components/DSARTable';
import AuditChart from './AuditChart';

const AnalystDashboard = () => {
  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-4">Analyst Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <AlertCard />
        <AuditChart />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <VulnerabilityTable />
        <DSARTable />
      </div>
    </div>
  );
};

export default AnalystDashboard;
