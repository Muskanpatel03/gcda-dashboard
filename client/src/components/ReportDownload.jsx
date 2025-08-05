import React from "react";

const ReportDownload = () => {
  const handleDownload = () => {
    window.open("http://localhost:5000/api/report/download", "_blank");
  };

  return (
    <div>
      <h2>📄 Download GCDA Final Report</h2>
      <button onClick={handleDownload}>Download PDF</button>
    </div>
  );
};

export default ReportDownload;
