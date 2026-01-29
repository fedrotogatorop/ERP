import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Employees from './pages/hr/Employees';
import Departments from './pages/hr/Departments';
import Attendance from './pages/hr/Attendance';
import Leaves from './pages/hr/Leaves';
import Payroll from './pages/hr/Payroll';
import Products from './pages/inventory/Products';
import Categories from './pages/inventory/Categories';
import Inventory from './pages/inventory/Inventory';
import Customers from './pages/sales/Customers';
import SalesOrders from './pages/sales/SalesOrders';
import Suppliers from './pages/procurement/Suppliers';
import PurchaseOrders from './pages/procurement/PurchaseOrders';
import Invoices from './pages/finance/Invoices';
import Expenses from './pages/finance/Expenses';
import Reports from './pages/finance/Reports';
import Projects from './pages/projects/Projects';
import Tasks from './pages/projects/Tasks';
import Settings from './pages/Settings';
import ProtectedRoute from './components/ProtectedRoute';
import './index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              
              {/* HR Module */}
              <Route path="hr/employees" element={<Employees />} />
              <Route path="hr/departments" element={<Departments />} />
              <Route path="hr/attendance" element={<Attendance />} />
              <Route path="hr/leaves" element={<Leaves />} />
              <Route path="hr/payroll" element={<Payroll />} />
              
              {/* Inventory Module */}
              <Route path="inventory/products" element={<Products />} />
              <Route path="inventory/categories" element={<Categories />} />
              <Route path="inventory/stock" element={<Inventory />} />
              
              {/* Sales Module */}
              <Route path="sales/customers" element={<Customers />} />
              <Route path="sales/orders" element={<SalesOrders />} />
              
              {/* Procurement Module */}
              <Route path="procurement/suppliers" element={<Suppliers />} />
              <Route path="procurement/orders" element={<PurchaseOrders />} />
              
              {/* Finance Module */}
              <Route path="finance/invoices" element={<Invoices />} />
              <Route path="finance/expenses" element={<Expenses />} />
              <Route path="finance/reports" element={<Reports />} />
              
              {/* Project Module */}
              <Route path="projects" element={<Projects />} />
              <Route path="projects/tasks" element={<Tasks />} />
              
              {/* Settings */}
              <Route path="settings" element={<Settings />} />
            </Route>
          </Routes>
        </Router>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1a1a3a',
              color: '#ffffff',
              border: '1px solid rgba(0, 217, 255, 0.2)',
            },
            success: {
              iconTheme: {
                primary: '#10b981',
                secondary: '#ffffff',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#ffffff',
              },
            },
          }}
        />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
