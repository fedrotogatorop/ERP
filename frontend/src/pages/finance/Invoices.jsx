import { useState } from 'react';
import { FiPlus, FiEye, FiDollarSign, FiSend, FiCheck, FiSearch } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

const Invoices = () => {
  const [showModal, setShowModal] = useState(false);

  const invoices = [
    { _id: '1', invoiceNumber: 'INV202601001', type: 'sales', customer: 'PT Teknologi Maju', amount: 15500000, dueDate: '2026-02-15', status: 'paid', paidAt: '2026-01-28' },
    { _id: '2', invoiceNumber: 'INV202601002', type: 'sales', customer: 'Ahmad Wijaya', amount: 3500000, dueDate: '2026-02-10', status: 'partial', paidAmount: 2000000 },
    { _id: '3', invoiceNumber: 'INV202601003', type: 'sales', customer: 'CV Sukses Bersama', amount: 28000000, dueDate: '2026-02-20', status: 'sent', paidAt: null },
    { _id: '4', invoiceNumber: 'INV202601004', type: 'purchase', customer: 'PT Distributor Utama', amount: 25000000, dueDate: '2026-02-05', status: 'overdue', paidAt: null },
    { _id: '5', invoiceNumber: 'INV202601005', type: 'sales', customer: 'Siti Nurhaliza', amount: 750000, dueDate: '2026-01-30', status: 'draft', paidAt: null },
  ];

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(value);
  };

  const stats = [
    { label: 'Total Outstanding', value: formatCurrency(56250000), color: 'var(--warning)' },
    { label: 'Paid This Month', value: formatCurrency(47250000), color: 'var(--success)' },
    { label: 'Overdue', value: formatCurrency(25000000), color: 'var(--danger)' },
  ];

  return (
    <div className="animate-fadeIn">
      <div className="page-header">
        <div>
          <h1 className="page-title">Invoices</h1>
          <p className="page-subtitle">Manage billing and payments</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <FiPlus /> New Invoice
        </button>
      </div>

      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: '1.5rem' }}>
        {stats.map((stat, index) => (
          <div key={stat.label} className={`stat-card animate-slideUp stagger-${index + 1}`}>
            <div className="stat-icon" style={{ background: `${stat.color}20`, color: stat.color, border: `1px solid ${stat.color}` }}>
              <FiDollarSign />
            </div>
            <div className="stat-info">
              <div className="stat-label">{stat.label}</div>
              <div className="stat-value" style={{ color: stat.color }}>{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="tabs">
        <button className="tab active">All Invoices</button>
        <button className="tab">Sales</button>
        <button className="tab">Purchase</button>
        <button className="tab">Overdue <span className="nav-badge">1</span></button>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="header-search" style={{ flex: 1, maxWidth: '400px' }}>
            <FiSearch />
            <input type="text" placeholder="Search invoices..." />
          </div>
        </div>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Invoice #</th>
                <th>Type</th>
                <th>Customer/Supplier</th>
                <th>Amount</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr key={invoice._id}>
                  <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--primary)', fontWeight: '600' }}>
                    {invoice.invoiceNumber}
                  </td>
                  <td>
                    <span className={`badge badge-${invoice.type === 'sales' ? 'success' : 'primary'}`}>
                      {invoice.type}
                    </span>
                  </td>
                  <td style={{ fontWeight: '500' }}>{invoice.customer}</td>
                  <td style={{ fontWeight: '600' }}>{formatCurrency(invoice.amount)}</td>
                  <td>{invoice.dueDate}</td>
                  <td>
                    <span className={`badge badge-${
                      invoice.status === 'paid' ? 'success' :
                      invoice.status === 'partial' ? 'warning' :
                      invoice.status === 'overdue' ? 'danger' :
                      invoice.status === 'sent' ? 'primary' : 'secondary'
                    }`}>
                      {invoice.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn btn-secondary btn-icon btn-sm"><FiEye /></button>
                      {invoice.status === 'draft' && (
                        <button className="btn btn-primary btn-sm" onClick={() => toast.success('Invoice sent!')}>
                          <FiSend /> Send
                        </button>
                      )}
                      {(invoice.status === 'sent' || invoice.status === 'partial' || invoice.status === 'overdue') && (
                        <button className="btn btn-success btn-sm" onClick={() => toast.success('Payment recorded!')}>
                          <FiCheck /> Pay
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Create Invoice</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Type</label>
                <select className="form-control">
                  <option>Sales Invoice</option>
                  <option>Purchase Invoice</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Customer/Supplier</label>
                <select className="form-control">
                  <option>PT Teknologi Maju</option>
                  <option>Ahmad Wijaya</option>
                </select>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Invoice Date</label>
                  <input type="date" className="form-control" defaultValue="2026-01-29" />
                </div>
                <div className="form-group">
                  <label className="form-label">Due Date</label>
                  <input type="date" className="form-control" defaultValue="2026-02-28" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Amount</label>
                <input type="number" className="form-control" placeholder="0" />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { toast.success('Invoice created!'); setShowModal(false); }}>
                Create Invoice
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Invoices;
