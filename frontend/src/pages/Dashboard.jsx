import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { 
  FiUsers, FiDollarSign, FiPackage, FiFolder, 
  FiTrendingUp, FiTrendingDown, FiAlertTriangle,
  FiShoppingCart, FiCreditCard, FiClock, FiCalendar,
  FiPlus, FiArrowRight, FiCheckCircle
} from 'react-icons/fi';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import api from '../services/api';
import { format } from 'date-fns';

const Dashboard = () => {
  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ['dashboard'],
    queryFn: async () => {
      const response = await api.get('/dashboard');
      return response.data.data;
    },
    placeholderData: {
      counts: { employees: 0, customers: 0, products: 0, activeProjects: 0, lowStock: 0 },
      sales: { thisMonth: 0, orderCount: 0 },
      expenses: { thisMonth: 0 },
      pendingInvoices: { amount: 0, count: 0 },
      revenueTrend: [],
      recentOrders: [],
      overdueTasks: []
    }
  });

  // Demo data for charts
  const revenueData = dashboardData?.revenueTrend?.length > 0 
    ? dashboardData.revenueTrend.map(item => ({
        name: item._id,
        revenue: item.revenue,
        orders: item.orders
      }))
    : [
        { name: 'Aug', revenue: 45000000, orders: 32 },
        { name: 'Sep', revenue: 52000000, orders: 45 },
        { name: 'Oct', revenue: 48000000, orders: 38 },
        { name: 'Nov', revenue: 61000000, orders: 52 },
        { name: 'Dec', revenue: 55000000, orders: 48 },
        { name: 'Jan', revenue: 68000000, orders: 55 },
      ];

  const expenseData = [
    { name: 'Salary', value: 45, color: '#00d9ff' },
    { name: 'Rent', value: 20, color: '#7c3aed' },
    { name: 'Utilities', value: 10, color: '#00ff88' },
    { name: 'Marketing', value: 15, color: '#fbbf24' },
    { name: 'Other', value: 10, color: '#ef4444' },
  ];

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const stats = [
    {
      label: 'Total Employees',
      value: dashboardData?.counts?.employees || 48,
      icon: FiUsers,
      iconClass: 'primary',
      change: '+5%',
      positive: true
    },
    {
      label: 'Monthly Revenue',
      value: formatCurrency(dashboardData?.sales?.thisMonth || 68500000),
      icon: FiDollarSign,
      iconClass: 'success',
      change: '+12.5%',
      positive: true
    },
    {
      label: 'Active Projects',
      value: dashboardData?.counts?.activeProjects || 12,
      icon: FiFolder,
      iconClass: 'secondary',
      change: '+2',
      positive: true
    },
    {
      label: 'Low Stock Items',
      value: dashboardData?.counts?.lowStock || 7,
      icon: FiAlertTriangle,
      iconClass: 'warning',
      change: '-3',
      positive: true
    }
  ];

  const quickActions = [
    { label: 'New Employee', icon: FiUsers, path: '/hr/employees' },
    { label: 'Sales Order', icon: FiShoppingCart, path: '/sales/orders' },
    { label: 'Add Product', icon: FiPackage, path: '/inventory/products' },
    { label: 'Create Invoice', icon: FiCreditCard, path: '/finance/invoices' },
    { label: 'New Project', icon: FiFolder, path: '/projects' },
    { label: 'Log Expense', icon: FiDollarSign, path: '/finance/expenses' },
  ];

  const recentActivities = [
    { type: 'order', text: 'New sales order #SO202601055 created', time: '5 min ago', icon: FiShoppingCart },
    { type: 'payment', text: 'Invoice #INV202601023 marked as paid', time: '15 min ago', icon: FiCheckCircle },
    { type: 'leave', text: 'Leave request approved for John Doe', time: '1 hour ago', icon: FiCalendar },
    { type: 'product', text: 'Low stock alert: Product SKU001234', time: '2 hours ago', icon: FiAlertTriangle },
    { type: 'project', text: 'Project "Website Redesign" completed', time: '3 hours ago', icon: FiFolder },
  ];

  return (
    <div className="animate-fadeIn">
      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={stat.label} className={`stat-card animate-slideUp stagger-${index + 1}`}>
            <div className={`stat-icon ${stat.iconClass}`}>
              <stat.icon />
            </div>
            <div className="stat-info">
              <div className="stat-label">{stat.label}</div>
              <div className="stat-value">{stat.value}</div>
              <div className={`stat-change ${stat.positive ? 'positive' : 'negative'}`}>
                {stat.positive ? <FiTrendingUp /> : <FiTrendingDown />}
                <span>{stat.change} from last month</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="dashboard-grid">
        {/* Revenue Chart */}
        <div className="card animate-slideUp">
          <div className="card-header">
            <h3 className="card-title">
              <FiTrendingUp style={{ color: 'var(--primary)' }} />
              Revenue Overview
            </h3>
            <select className="form-control" style={{ width: 'auto' }}>
              <option>Last 6 Months</option>
              <option>Last Year</option>
            </select>
          </div>
          <div className="card-body">
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00d9ff" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00d9ff" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`} />
                  <Tooltip 
                    contentStyle={{ 
                      background: '#1a1a3a', 
                      border: '1px solid rgba(0,217,255,0.2)',
                      borderRadius: '8px'
                    }}
                    formatter={(value) => formatCurrency(value)}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#00d9ff" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorRevenue)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Expense Breakdown */}
        <div className="card animate-slideUp stagger-2">
          <div className="card-header">
            <h3 className="card-title">
              <FiCreditCard style={{ color: 'var(--secondary)' }} />
              Expense Breakdown
            </h3>
          </div>
          <div className="card-body">
            <div style={{ height: '200px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={expenseData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {expenseData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      background: '#1a1a3a', 
                      border: '1px solid rgba(0,217,255,0.2)',
                      borderRadius: '8px'
                    }}
                    formatter={(value) => `${value}%`}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1rem' }}>
              {expenseData.map((item) => (
                <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: item.color }}></div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions and Recent Activity */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '1.5rem' }}>
        {/* Quick Actions */}
        <div className="card animate-slideUp stagger-3">
          <div className="card-header">
            <h3 className="card-title">
              <FiPlus style={{ color: 'var(--accent)' }} />
              Quick Actions
            </h3>
          </div>
          <div className="card-body">
            <div className="quick-actions">
              {quickActions.map((action) => (
                <Link key={action.label} to={action.path} className="quick-action-btn">
                  <action.icon />
                  <span>{action.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card animate-slideUp stagger-4">
          <div className="card-header">
            <h3 className="card-title">
              <FiClock style={{ color: 'var(--warning)' }} />
              Recent Activity
            </h3>
            <Link to="#" style={{ color: 'var(--primary)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              View All <FiArrowRight />
            </Link>
          </div>
          <div className="card-body" style={{ padding: 0 }}>
            {recentActivities.map((activity, index) => (
              <div 
                key={index} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.75rem',
                  padding: '1rem 1.5rem',
                  borderBottom: index < recentActivities.length - 1 ? '1px solid var(--border-color)' : 'none'
                }}
              >
                <div style={{ 
                  width: '36px', 
                  height: '36px', 
                  borderRadius: '50%', 
                  background: 'var(--bg-tertiary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--primary)'
                }}>
                  <activity.icon />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.9rem' }}>{activity.text}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{activity.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pending Items Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginTop: '1.5rem' }}>
        <div className="card animate-slideUp stagger-3">
          <div className="card-body" style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--warning)' }}>
              {dashboardData?.pendingInvoices?.count || 8}
            </div>
            <div style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Pending Invoices</div>
            <div style={{ fontSize: '0.9rem', color: 'var(--primary)' }}>
              {formatCurrency(dashboardData?.pendingInvoices?.amount || 25000000)}
            </div>
          </div>
        </div>
        
        <div className="card animate-slideUp stagger-4">
          <div className="card-body" style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--danger)' }}>
              {dashboardData?.overdueTasks?.length || 5}
            </div>
            <div style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Overdue Tasks</div>
            <Link to="/projects/tasks" style={{ fontSize: '0.9rem', color: 'var(--primary)' }}>
              View Tasks →
            </Link>
          </div>
        </div>
        
        <div className="card animate-slideUp stagger-5">
          <div className="card-body" style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--accent)' }}>
              {dashboardData?.sales?.orderCount || 55}
            </div>
            <div style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Orders This Month</div>
            <Link to="/sales/orders" style={{ fontSize: '0.9rem', color: 'var(--primary)' }}>
              View Orders →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
