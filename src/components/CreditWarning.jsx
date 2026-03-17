import React from 'react';
import { AlertTriangle, Ban, CheckCircle } from 'lucide-react';

const CreditWarning = ({ currentDebt, limit, projectedTotal }) => {
  const finalDebt = currentDebt + projectedTotal;
  const isExceeded = finalDebt > limit;
  const percentageUsed = (currentDebt / limit) * 100;

  if (isExceeded) {
    return (
      <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-md animate-pulse">
        <div className="flex items-start">
          <Ban className="w-5 h-5 text-red-600 mt-0.5 mr-3" />
          <div>
            <h3 className="text-sm font-bold text-red-800">Credit Limit Exceeded</h3>
            <p className="text-xs text-red-700 mt-1">
              Invoice blocked. Final debt (₹{finalDebt.toLocaleString()}) exceeds limit of ₹{limit.toLocaleString()}.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (percentageUsed > 80) {
    return (
      <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded-r-md">
        <div className="flex items-start">
          <AlertTriangle className="w-5 h-5 text-orange-600 mt-0.5 mr-3" />
          <div>
            <h3 className="text-sm font-bold text-orange-800">Approaching Credit Limit</h3>
            <p className="text-xs text-orange-700 mt-1">
              User has used {percentageUsed.toFixed(1)}% of their credit limit.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r-md">
      <div className="flex items-start">
        <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 mr-3" />
        <div>
          <h3 className="text-sm font-bold text-green-800">Credit Check Passed</h3>
          <p className="text-xs text-green-700 mt-1">
            Sufficient credit available for this invoice.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CreditWarning;