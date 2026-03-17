import React from 'react';

const StatusBadge = ({ status }) => {
  const styles = {
    RAW: 'bg-gray-200 text-gray-700',
    RIPENING: 'bg-yellow-100 text-yellow-800 border border-yellow-200',
    RIPE: 'bg-green-100 text-green-800 border border-green-200',
    VERIFIED: 'bg-blue-100 text-blue-800',
    PENDING: 'bg-orange-100 text-orange-800',
    BLOCKED: 'bg-red-100 text-red-800',
    ACTIVE: 'bg-emerald-100 text-emerald-800',
  };

  const defaultStyle = 'bg-gray-100 text-gray-800';

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${styles[status] || defaultStyle}`}>
      {status}
    </span>
  );
};

export default StatusBadge;