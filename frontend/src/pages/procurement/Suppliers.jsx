import { useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiMail, FiPhone, FiTruck } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

const Suppliers = () => {
  const [showModal, setShowModal] = useState(false);

  const suppliers = [
    { _id: '1', supplierId: 'SUPP00001', name: 'PT Distributor Utama', email: 'order@distributorutama.com', phone: '+62 21 6666 1234', address: 'Jakarta', category: 'Electronics', isActive: true },
    { _id: '2', supplierId: 'SUPP00002', name: 'CV Furniture Jaya', email: 'sales@furniturejaya.com', phone: '+62 21 6666 5678', address: 'Surabaya', category: 'Furniture', isActive: true },
    { _id: '3', supplierId: 'SUPP00003', name: 'PT Office Supply Co', email: 'info@officesupply.com', phone: '+62 21 7777 1234', address: 'Bandung', category: 'Office Supplies', isActive: true },
  ];

  return (
    <div className="animate-fadeIn">
      <div className="page-header">
        <div>
          <h1 className="page-title">Suppliers</h1>
          <p className="page-subtitle">Manage your supplier relationships</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <FiPlus /> Add Supplier
        </button>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="header-search" style={{ flex: 1, maxWidth: '400px' }}>
            <FiSearch />
            <input type="text" placeholder="Search suppliers..." />
          </div>
        </div>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Supplier ID</th>
                <th>Name</th>
                <th>Contact</th>
                <th>Category</th>
                <th>Location</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {suppliers.map((supplier) => (
                <tr key={supplier._id}>
                  <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--primary)' }}>{supplier.supplierId}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ 
                        width: '40px', 
                        height: '40px', 
                        borderRadius: '50%', 
                        background: 'linear-gradient(135deg, var(--secondary), var(--primary))',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <FiTruck style={{ color: 'white' }} />
                      </div>
                      <span style={{ fontWeight: '500' }}>{supplier.name}</span>
                    </div>
                  </td>
                  <td>
                    <div style={{ fontSize: '0.85rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <FiMail size={14} style={{ color: 'var(--text-muted)' }} /> {supplier.email}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
                        <FiPhone size={14} style={{ color: 'var(--text-muted)' }} /> {supplier.phone}
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-secondary">{supplier.category}</span>
                  </td>
                  <td>{supplier.address}</td>
                  <td>
                    <span className={`badge badge-${supplier.isActive ? 'success' : 'danger'}`}>
                      {supplier.isActive ? 'Active' : 'Inactive'}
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
              <h3 className="modal-title">Add New Supplier</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Supplier Name</label>
                <input type="text" className="form-control" placeholder="Enter supplier name" />
              </div>
              <div className="form-group">
                <label className="form-label">Company Name</label>
                <input type="text" className="form-control" placeholder="Enter company name" />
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
                <label className="form-label">Category</label>
                <select className="form-control">
                  <option>Electronics</option>
                  <option>Furniture</option>
                  <option>Office Supplies</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Address</label>
                <textarea className="form-control" placeholder="Enter address"></textarea>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { toast.success('Supplier created!'); setShowModal(false); }}>
                Create Supplier
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Suppliers;
