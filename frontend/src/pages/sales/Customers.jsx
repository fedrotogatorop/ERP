import { useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

const Customers = () => {
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');

  const customers = [
    { _id: '1', customerId: 'CUST00001', name: 'PT Teknologi Maju', type: 'company', email: 'info@teknologimaju.com', phone: '+62 21 5555 1234', address: 'Jakarta', balance: 25000000, isActive: true },
    { _id: '2', customerId: 'CUST00002', name: 'Ahmad Wijaya', type: 'individual', email: 'ahmad@email.com', phone: '+62 812 3456 7890', address: 'Bandung', balance: 5000000, isActive: true },
    { _id: '3', customerId: 'CUST00003', name: 'CV Sukses Bersama', type: 'company', email: 'order@suksesbersama.com', phone: '+62 21 5555 5678', address: 'Surabaya', balance: 0, isActive: true },
    { _id: '4', customerId: 'CUST00004', name: 'Siti Nurhaliza', type: 'individual', email: 'siti@email.com', phone: '+62 813 4567 8901', address: 'Medan', balance: 2500000, isActive: true },
  ];

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(value);
  };

  return (
    <div className="animate-fadeIn">
      <div className="page-header">
        <div>
          <h1 className="page-title">Customers</h1>
          <p className="page-subtitle">Manage your customer relationships</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <FiPlus /> Add Customer
        </button>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="header-search" style={{ flex: 1, maxWidth: '400px' }}>
            <FiSearch />
            <input 
              type="text" 
              placeholder="Search customers..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select className="form-control" style={{ width: 'auto' }}>
            <option>All Types</option>
            <option>Company</option>
            <option>Individual</option>
          </select>
        </div>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Customer ID</th>
                <th>Name</th>
                <th>Contact</th>
                <th>Type</th>
                <th>Location</th>
                <th>Balance</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr key={customer._id}>
                  <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--primary)' }}>{customer.customerId}</td>
                  <td style={{ fontWeight: '500' }}>{customer.name}</td>
                  <td>
                    <div style={{ fontSize: '0.85rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <FiMail size={14} style={{ color: 'var(--text-muted)' }} /> {customer.email}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
                        <FiPhone size={14} style={{ color: 'var(--text-muted)' }} /> {customer.phone}
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`badge badge-${customer.type === 'company' ? 'primary' : 'secondary'}`}>
                      {customer.type}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <FiMapPin size={14} style={{ color: 'var(--text-muted)' }} /> {customer.address}
                    </div>
                  </td>
                  <td style={{ fontWeight: '600', color: customer.balance > 0 ? 'var(--warning)' : 'var(--success)' }}>
                    {formatCurrency(customer.balance)}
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
              <h3 className="modal-title">Add New Customer</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Customer Type</label>
                <select className="form-control">
                  <option>Company</option>
                  <option>Individual</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Name</label>
                <input type="text" className="form-control" placeholder="Enter name" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-control" placeholder="Enter email" />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input type="text" className="form-control" placeholder="Enter phone" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Address</label>
                <textarea className="form-control" placeholder="Enter address"></textarea>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { toast.success('Customer created!'); setShowModal(false); }}>
                Create Customer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Customers;
