import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FiGrid,
  FiUsers,
  FiCalendar,
  FiClock,
  FiDollarSign,
  FiPackage,
  FiTag,
  FiLayers,
  FiUserCheck,
  FiShoppingCart,
  FiTruck,
  FiFileText,
  FiCreditCard,
  FiPieChart,
  FiFolder,
  FiCheckSquare,
  FiSettings,
  FiLogOut,
  FiBox,
  FiBriefcase
} from 'react-icons/fi';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const navItems = [
    {
      section: 'Main',
      items: [
        { path: '/dashboard', icon: FiGrid, label: 'Dashboard' },
      ]
    },
    {
      section: 'Human Resources',
      items: [
        { path: '/hr/employees', icon: FiUsers, label: 'Employees' },
        { path: '/hr/departments', icon: FiBriefcase, label: 'Departments' },
        { path: '/hr/attendance', icon: FiClock, label: 'Attendance' },
        { path: '/hr/leaves', icon: FiCalendar, label: 'Leave Requests' },
        { path: '/hr/payroll', icon: FiDollarSign, label: 'Payroll' },
      ]
    },
    {
      section: 'Inventory',
      items: [
        { path: '/inventory/products', icon: FiPackage, label: 'Products' },
        { path: '/inventory/categories', icon: FiTag, label: 'Categories' },
        { path: '/inventory/stock', icon: FiLayers, label: 'Stock Management' },
      ]
    },
    {
      section: 'Sales',
      items: [
        { path: '/sales/customers', icon: FiUserCheck, label: 'Customers' },
        { path: '/sales/orders', icon: FiShoppingCart, label: 'Sales Orders' },
      ]
    },
    {
      section: 'Procurement',
      items: [
        { path: '/procurement/suppliers', icon: FiTruck, label: 'Suppliers' },
        { path: '/procurement/orders', icon: FiBox, label: 'Purchase Orders' },
      ]
    },
    {
      section: 'Finance',
      items: [
        { path: '/finance/invoices', icon: FiFileText, label: 'Invoices' },
        { path: '/finance/expenses', icon: FiCreditCard, label: 'Expenses' },
        { path: '/finance/reports', icon: FiPieChart, label: 'Reports' },
      ]
    },
    {
      section: 'Projects',
      items: [
        { path: '/projects', icon: FiFolder, label: 'Projects' },
        { path: '/projects/tasks', icon: FiCheckSquare, label: 'Tasks' },
      ]
    },
    {
      section: 'System',
      items: [
        { path: '/settings', icon: FiSettings, label: 'Settings' },
      ]
    }
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <span>🤖</span>
        </div>
        <div className="sidebar-title">
          <h1>FedTech Toga</h1>
          <span>AI-Powered ERP</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((section) => (
          <div key={section.section} className="nav-section">
            <div className="nav-section-title">{section.section}</div>
            {section.items.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              >
                <item.icon />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar-user" onClick={logout}>
        <div className="sidebar-user-avatar">
          {user?.name?.charAt(0).toUpperCase() || 'U'}
        </div>
        <div className="sidebar-user-info">
          <div className="sidebar-user-name">{user?.name || 'User'}</div>
          <div className="sidebar-user-role">{user?.role || 'Employee'}</div>
        </div>
        <FiLogOut style={{ marginLeft: 'auto', color: 'var(--text-muted)' }} />
      </div>
    </aside>
  );
};

export default Sidebar;
