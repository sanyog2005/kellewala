import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Billing from './pages/Billing';
import Distributors from './pages/Distributors';
import ReturnsPage from './pages/ReturnPage';
import ReportsPage from './pages/ReportsPage';
import PaymentsPage from './pages/PayementsPage'; // Check if file name matches this import
import AuthPage from './pages/AuthPage';
import DistributorDashboard from './pages/DistributorDashboard';
import DistributorOrders from './pages/DistributorOrders';
import BrowseOrder from './pages/BrowseOrder';
import DistributorReturns from './pages/DistributorReturns';
import DistributorInventory from './pages/DistributorInventory';
import DistributorInvoices from './pages/DistributorInvoices';
import DistributorBillPay from './pages/DistributorBillPay';

function App() {
  return (
    <Router>
      <Routes>
        {/* 1. Public Route: OUTSIDE the Layout (No Sidebar) */}
        <Route path="/login" element={<AuthPage />} />

        {/* 2. Protected Routes: WRAPPED in Layout */}
        {/* The "/*" path catches everything else and applies the Layout */}
        <Route path="/*" element={
          <Layout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/inventory" element={<Inventory />} />
              <Route path="/billing" element={<Billing />} />
              <Route path="/distributors" element={<Distributors />} />
              <Route path="/reports" element={<ReportsPage />} />
              <Route path="/returnPage" element={<ReturnsPage />} />
              <Route path="/distributorDashboard" element={<DistributorDashboard />} />
              <Route path="/distributorOrders" element={<DistributorOrders />} />
              <Route path="/distributorReturns" element={<DistributorReturns/>} />
              <Route path="/browseOrder" element={<BrowseOrder />} />
              <Route path="/distributorInvoices" element={<DistributorInvoices />} />

              <Route path="/distributorInventory" element={<DistributorInventory />} />
              <Route path="/distributorBillPay" element={<DistributorBillPay />} />






              
              {/* I fixed the route path spelling here to match the sidebar */}
              <Route path="/payments" element={<PaymentsPage />} /> 

              {/* Redirect unknown paths to Dashboard */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        } />
      </Routes>
    </Router>
  );
}

export default App;