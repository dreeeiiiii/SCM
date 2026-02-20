import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Layouts & Guards
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

// Public Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Verify from './pages/Verify'; // <--- Added for Email Verification

// Dashboard / Private Pages
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Warehouses from './pages/Warehouses';
import Orders from './pages/Orders';
import Settings from './pages/Settings';
import Suppliers from './pages/Suppliers';
import Transactions from './pages/Transactions';  
import Categories from './pages/Categories';
import APIDocumentation from './pages/APIdocumentation';
import Support from './pages/Support';
import Pricing from './pages/Pricing';
import Releases from './pages/Release';



// Helper to reset scroll position on navigation
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* --- Public Marketing & Auth Routes --- */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/api-documentation" element={<APIDocumentation />} />
        <Route path="/support" element={<Support />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/releases" element={<Releases />} />
    
        
        
        {/* --- Verification Landing Page --- */}
        {/* This matches the link in your Resend email */}
        <Route path="/verify" element={<Verify />} /> 
        
        {/* --- Protected SCM Engine Routes --- */}
        <Route element={<ProtectedRoute />}>
          <Route path="/app" element={<Layout />}>
            <Route index element={<Dashboard />} /> 
            <Route path="inventory" element={<Inventory />} />
            <Route path="categories" element={<Categories />} />
            <Route path="warehouses" element={<Warehouses />} />
            <Route path="orders" element={<Orders />} />
            <Route path="suppliers" element={<Suppliers />} />
            <Route path="transactions" element={<Transactions />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Route>

        {/* --- Catch-all Redirect --- */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;