import { useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiCreditCard, FiSearch } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

const Expenses = () => {
  const [showModal, setShowModal] = useState(false);

  const expenses = [
    { _id: '1', expenseNumber: 'EXP202601001', category: 'travel', description: 'Client visit - Jakarta', amount: 2500000, date: '2026-01-28', submittedBy: 'John Doe', status: 'approved' },
    { _id: '2', expenseNumber: 'EXP202601002', category: 'office', description: 'Office supplies', amount: 750000, date: '2026-01-27', submittedBy: 'Jane Smith', status: 'approved' },
    { _id: '3', expenseNumber: 'EXP202601003', category: 'utilities', description: 'Electricity bill - January', amount: 5500000, date: '2026-01-26', submittedBy: 'Admin', status: 'pending' },
    { _id: '4', expenseNumber: 'EXP202601004', category: 'marketing', description: 'Social media ads', amount: 3000000, date: '2026-01-25', submittedBy: 'Marketing', status: 'pending' },
  ];

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(value);
  };

  const getCategoryColor = (category) => {
    const colors = {
      travel: 'primary',
      office: 'secondary',
      utilities: 'warning',
      marketing: 'success',
      supplies: 'primary'
    };
    return colors[category] || 'secondary';
  };

  return (
    <div className="animate-fadeIn">
      <div className="page-header">
        <div>
          <h1 className="page-title">Expenses</h1>
          <p className="page-subtitle">Track and manage business expenses</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <FiPlus /> New Expense
        </button>
      </div>

      <div className="tabs">
        <button className="tab active">All Expenses</button>
        <button className="tab">Pending <span className="nav-badge">2</span></button>
        <button className="tab">Approved</button>
        <button className="tab">Rejected</button>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="header-search" style={{ flex: 1, maxWidth: '400px' }}>
            <FiSearch />
            <input type="text" placeholder="Search expenses..." />
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <select className="form-control" style={{ width: 'auto' }}>
              <option>All Categories</option>
              <option>Travel</option>
              <option>Office</option>
              <option>Utilities</option>
              <option>Marketing</option>
            </select>
            <input type="month" className="form-control" style={{ width: 'auto' }} defaultValue="2026-01" />
          </div>
        </div>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Expense #</th>
                <th>Category</th>
                <th>Description</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Submitted By</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((expense) => (
                <tr key={expense._id}>
                  <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--primary)' }}>{expense.expenseNumber}</td>
                  <td>
                    <span className={`badge badge-${getCategoryColor(expense.category)}`} style={{ textTransform: 'capitalize' }}>
                      {expense.category}
                    </span>
                  </td>
                  <td style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {expense.description}
                  </td>
                  <td style={{ fontWeight: '600' }}>{formatCurrency(expense.amount)}</td>
                  <td>{expense.date}</td>
                  <td>{expense.submittedBy}</td>
                  <td>
                    <span className={`badge badge-${expense.status === 'approved' ? 'success' : expense.status === 'pending' ? 'warning' : 'danger'}`}>
                      {expense.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn btn-secondary btn-icon btn-sm"><FiEdit2 /></button>
                      <button className="btn btn-danger btn-icon btn-sm"><FiTrash2 /></button>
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
              <h3 className="modal-title">New Expense</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Category</label>
                <select className="form-control">
                  <option>Travel</option>
                  <option>Office</option>
                  <option>Utilities</option>
                  <option>Marketing</option>
                  <option>Supplies</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <input type="text" className="form-control" placeholder="Enter description" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Amount</label>
                  <input type="number" className="form-control" placeholder="0" />
                </div>
                <div className="form-group">
                  <label className="form-label">Date</label>
                  <input type="date" className="form-control" defaultValue="2026-01-29" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Notes</label>
                <textarea className="form-control" placeholder="Additional notes"></textarea>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { toast.success('Expense submitted!'); setShowModal(false); }}>
                Submit Expense
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Expenses;
