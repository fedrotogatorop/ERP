import { useState } from 'react';
import { FiDollarSign, FiDownload, FiSend, FiCheck } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

const Payroll = () => {
  const [selectedMonth, setSelectedMonth] = useState('2026-01');

  const payrollRecords = [
    { _id: '1', employee: { firstName: 'John', lastName: 'Doe', employeeId: 'EMP00001' }, baseSalary: 15000000, earnings: { overtime: 500000, bonus: 1000000, allowances: 500000 }, deductions: { tax: 850000, insurance: 200000 }, netSalary: 15950000, paymentStatus: 'paid' },
    { _id: '2', employee: { firstName: 'Jane', lastName: 'Smith', employeeId: 'EMP00002' }, baseSalary: 18000000, earnings: { overtime: 0, bonus: 500000, allowances: 600000 }, deductions: { tax: 950000, insurance: 200000 }, netSalary: 17950000, paymentStatus: 'paid' },
    { _id: '3', employee: { firstName: 'Mike', lastName: 'Johnson', employeeId: 'EMP00003' }, baseSalary: 12000000, earnings: { overtime: 750000, bonus: 0, allowances: 400000 }, deductions: { tax: 650000, insurance: 200000 }, netSalary: 12300000, paymentStatus: 'pending' },
    { _id: '4', employee: { firstName: 'Sarah', lastName: 'Williams', employeeId: 'EMP00004' }, baseSalary: 14000000, earnings: { overtime: 0, bonus: 2000000, allowances: 500000 }, deductions: { tax: 825000, insurance: 200000 }, netSalary: 15475000, paymentStatus: 'pending' },
  ];

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(value);
  };

  const totalPayroll = payrollRecords.reduce((sum, r) => sum + r.netSalary, 0);
  const pendingPayments = payrollRecords.filter(r => r.paymentStatus === 'pending').length;

  return (
    <div className="animate-fadeIn">
      <div className="page-header">
        <div>
          <h1 className="page-title">Payroll</h1>
          <p className="page-subtitle">Process employee salaries and compensation</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <input 
            type="month" 
            className="form-control" 
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          />
          <button className="btn btn-secondary">
            <FiDownload /> Export
          </button>
          <button className="btn btn-primary">
            <FiSend /> Process All
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: '1.5rem' }}>
        <div className="stat-card">
          <div className="stat-icon success">
            <FiDollarSign />
          </div>
          <div className="stat-info">
            <div className="stat-label">Total Payroll</div>
            <div className="stat-value">{formatCurrency(totalPayroll)}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon primary">
            <FiCheck />
          </div>
          <div className="stat-info">
            <div className="stat-label">Paid</div>
            <div className="stat-value">{payrollRecords.filter(r => r.paymentStatus === 'paid').length}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon warning">
            <FiSend />
          </div>
          <div className="stat-info">
            <div className="stat-label">Pending</div>
            <div className="stat-value">{pendingPayments}</div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Base Salary</th>
                <th>Earnings</th>
                <th>Deductions</th>
                <th>Net Salary</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {payrollRecords.map((record) => (
                <tr key={record._id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ 
                        width: '40px', 
                        height: '40px', 
                        borderRadius: '50%', 
                        background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: '600'
                      }}>
                        {record.employee.firstName.charAt(0)}{record.employee.lastName.charAt(0)}
                      </div>
                      <div>
                        <div style={{ fontWeight: '500' }}>{record.employee.firstName} {record.employee.lastName}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                          {record.employee.employeeId}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>{formatCurrency(record.baseSalary)}</td>
                  <td style={{ color: 'var(--success)' }}>
                    +{formatCurrency(Object.values(record.earnings).reduce((a, b) => a + b, 0))}
                  </td>
                  <td style={{ color: 'var(--danger)' }}>
                    -{formatCurrency(Object.values(record.deductions).reduce((a, b) => a + b, 0))}
                  </td>
                  <td style={{ fontWeight: '700', color: 'var(--primary)' }}>{formatCurrency(record.netSalary)}</td>
                  <td>
                    <span className={`badge badge-${record.paymentStatus === 'paid' ? 'success' : 'warning'}`}>
                      {record.paymentStatus}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      {record.paymentStatus === 'pending' && (
                        <button 
                          className="btn btn-success btn-sm"
                          onClick={() => toast.success('Payment processed!')}
                        >
                          <FiCheck /> Pay
                        </button>
                      )}
                      <button className="btn btn-secondary btn-sm">View</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Payroll;
