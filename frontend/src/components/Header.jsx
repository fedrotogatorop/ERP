import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiSearch, FiBell, FiMoon, FiSun, FiMenu } from 'react-icons/fi';

const Header = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);

  const getPageTitle = () => {
    const path = location.pathname;
    const titles = {
      '/dashboard': 'Dashboard',
      '/hr/employees': 'Employees',
      '/hr/departments': 'Departments',
      '/hr/attendance': 'Attendance',
      '/hr/leaves': 'Leave Requests',
      '/hr/payroll': 'Payroll',
      '/inventory/products': 'Products',
      '/inventory/categories': 'Categories',
      '/inventory/stock': 'Stock Management',
      '/sales/customers': 'Customers',
      '/sales/orders': 'Sales Orders',
      '/procurement/suppliers': 'Suppliers',
      '/procurement/orders': 'Purchase Orders',
      '/finance/invoices': 'Invoices',
      '/finance/expenses': 'Expenses',
      '/finance/reports': 'Reports',
      '/projects': 'Projects',
      '/projects/tasks': 'Tasks',
      '/settings': 'Settings',
    };
    return titles[path] || 'FedTech Toga ERP';
  };

  const notifications = [
    { id: 1, title: 'New Sales Order', text: 'Order #SO202601001 has been created', time: '5 min ago', unread: true },
    { id: 2, title: 'Low Stock Alert', text: '3 products are below minimum stock level', time: '1 hour ago', unread: true },
    { id: 3, title: 'Leave Approved', text: 'Your leave request has been approved', time: '2 hours ago', unread: false },
  ];

  return (
    <header className="header">
      <div className="header-left">
        <button className="header-btn" style={{ display: 'none' }}>
          <FiMenu />
        </button>
        <h2 className="header-title">{getPageTitle()}</h2>
      </div>

      <div className="header-right">
        <div className="header-search">
          <FiSearch />
          <input type="text" placeholder="Search anything..." />
        </div>

        <div className="header-actions">
          <button className="header-btn">
            <FiMoon />
          </button>
          
          <div className="dropdown">
            <button 
              className="header-btn"
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <FiBell />
              <span className="badge">3</span>
            </button>
            
            {showNotifications && (
              <div className="dropdown-menu" style={{ width: '320px', right: 0 }}>
                <div style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                  <strong>Notifications</strong>
                </div>
                <div className="notification-list">
                  {notifications.map((notif) => (
                    <div key={notif.id} className={`notification-item ${notif.unread ? 'unread' : ''}`}>
                      <div className="notification-icon">
                        <FiBell />
                      </div>
                      <div className="notification-content">
                        <div className="notification-title">{notif.title}</div>
                        <div className="notification-text">{notif.text}</div>
                        <div className="notification-time">{notif.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ padding: '0.75rem', borderTop: '1px solid var(--border-color)', textAlign: 'center' }}>
                  <a href="#" style={{ color: 'var(--primary)', fontSize: '0.85rem' }}>View all notifications</a>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="user-menu">
          <div className="user-avatar">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div className="user-info">
            <div className="user-name">{user?.name || 'User'}</div>
            <div className="user-role">{user?.role || 'Employee'}</div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
