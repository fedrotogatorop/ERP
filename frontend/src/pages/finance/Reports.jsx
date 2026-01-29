import { FiDownload, FiPieChart, FiTrendingUp, FiDollarSign, FiUsers, FiPackage } from 'react-icons/fi';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const Reports = () => {
  const revenueData = [
    { month: 'Aug', revenue: 45000000, expense: 30000000, profit: 15000000 },
    { month: 'Sep', revenue: 52000000, expense: 32000000, profit: 20000000 },
    { month: 'Oct', revenue: 48000000, expense: 28000000, profit: 20000000 },
    { month: 'Nov', revenue: 61000000, expense: 35000000, profit: 26000000 },
    { month: 'Dec', revenue: 55000000, expense: 33000000, profit: 22000000 },
    { month: 'Jan', revenue: 68000000, expense: 40000000, profit: 28000000 },
  ];

  const expenseBreakdown = [
    { name: 'Salaries', value: 45, color: '#00d9ff' },
    { name: 'Operations', value: 25, color: '#7c3aed' },
    { name: 'Marketing', value: 15, color: '#00ff88' },
    { name: 'Utilities', value: 10, color: '#fbbf24' },
    { name: 'Other', value: 5, color: '#ef4444' },
  ];

  const productSales = [
    { name: 'Keyboards', sales: 120 },
    { name: 'Mice', sales: 95 },
    { name: 'Monitors', sales: 45 },
    { name: 'Chairs', sales: 30 },
    { name: 'Desks', sales: 20 },
  ];

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const reports = [
    { title: 'Sales Report', icon: FiTrendingUp, description: 'Revenue and sales analysis' },
    { title: 'Expense Report', icon: FiDollarSign, description: 'Cost breakdown and trends' },
    { title: 'Employee Report', icon: FiUsers, description: 'Workforce analytics' },
    { title: 'Inventory Report', icon: FiPackage, description: 'Stock and valuation' },
  ];

  return (
    <div className="animate-fadeIn">
      <div className="page-header">
        <div>
          <h1 className="page-title">Reports & Analytics</h1>
          <p className="page-subtitle">AI-powered business insights and analytics</p>
        </div>
        <button className="btn btn-secondary">
          <FiDownload /> Export All
        </button>
      </div>

      {/* Report Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
        {reports.map((report, index) => (
          <div key={report.title} className={`card animate-slideUp stagger-${index + 1}`} style={{ cursor: 'pointer' }}>
            <div className="card-body" style={{ textAlign: 'center', padding: '1.5rem' }}>
              <div style={{ 
                width: '48px', 
                height: '48px', 
                margin: '0 auto 1rem',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--primary-glow), var(--secondary-glow))',
                border: '1px solid var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <report.icon size={24} style={{ color: 'var(--primary)' }} />
              </div>
              <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.25rem' }}>{report.title}</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{report.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
        {/* Revenue Chart */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">
              <FiTrendingUp style={{ color: 'var(--success)' }} />
              Revenue vs Expenses
            </h3>
          </div>
          <div className="card-body">
            <div style={{ height: '300px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00ff88" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00ff88" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} tickFormatter={(v) => `${(v / 1000000).toFixed(0)}M`} />
                  <Tooltip 
                    contentStyle={{ background: '#1a1a3a', border: '1px solid rgba(0,217,255,0.2)', borderRadius: '8px' }}
                    formatter={(value) => formatCurrency(value)}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#00ff88" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={2} />
                  <Area type="monotone" dataKey="expense" stroke="#ef4444" fillOpacity={1} fill="url(#colorExpense)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Expense Breakdown */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">
              <FiPieChart style={{ color: 'var(--secondary)' }} />
              Expense Breakdown
            </h3>
          </div>
          <div className="card-body">
            <div style={{ height: '220px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={expenseBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {expenseBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center' }}>
              {expenseBreakdown.map((item) => (
                <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: item.color }}></div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Product Sales */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">
            <FiPackage style={{ color: 'var(--primary)' }} />
            Top Selling Products
          </h3>
        </div>
        <div className="card-body">
          <div style={{ height: '250px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={productSales} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis type="number" stroke="#64748b" fontSize={12} />
                <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={12} width={80} />
                <Tooltip contentStyle={{ background: '#1a1a3a', border: '1px solid rgba(0,217,255,0.2)', borderRadius: '8px' }} />
                <Bar dataKey="sales" fill="url(#barGradient)" radius={[0, 4, 4, 0]}>
                  <defs>
                    <linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#00d9ff" />
                      <stop offset="100%" stopColor="#7c3aed" />
                    </linearGradient>
                  </defs>
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
