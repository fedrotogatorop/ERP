import { useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiBriefcase, FiUsers } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

const Departments = () => {
  const [showModal, setShowModal] = useState(false);

  const departments = [
    { _id: '1', name: 'Engineering', code: 'ENG', manager: 'John Doe', employeeCount: 15, budget: 500000000, isActive: true },
    { _id: '2', name: 'Human Resources', code: 'HR', manager: 'Jane Smith', employeeCount: 5, budget: 150000000, isActive: true },
    { _id: '3', name: 'Sales', code: 'SALES', manager: 'Mike Johnson', employeeCount: 12, budget: 300000000, isActive: true },
    { _id: '4', name: 'Finance', code: 'FIN', manager: 'Sarah Williams', employeeCount: 8, budget: 200000000, isActive: true },
    { _id: '5', name: 'Operations', code: 'OPS', manager: 'Tom Brown', employeeCount: 20, budget: 400000000, isActive: true },
    { _id: '6', name: 'Marketing', code: 'MKT', manager: 'Lisa Davis', employeeCount: 7, budget: 250000000, isActive: true },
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
          <h1 className="page-title">Departments</h1>
          <p className="page-subtitle">Organize your company structure with departments</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <FiPlus /> Add Department
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem' }}>
        {departments.map((dept, index) => (
          <div key={dept._id} className={`card animate-slideUp stagger-${(index % 5) + 1}`}>
            <div className="card-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ 
                  width: '48px', 
                  height: '48px', 
                  borderRadius: 'var(--radius-md)',
                  background: 'linear-gradient(135deg, var(--primary-glow), var(--secondary-glow))',
                  border: '1px solid var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <FiBriefcase size={24} style={{ color: 'var(--primary)' }} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: '600' }}>{dept.name}</h3>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{dept.code}</span>
                </div>
              </div>
              <span className={`badge ${dept.isActive ? 'badge-success' : 'badge-danger'}`}>
                {dept.isActive ? 'Active' : 'Inactive'}
              </span>
            </div>
            <div className="card-body">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Employees</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary)' }}>{dept.employeeCount}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Budget</div>
                  <div style={{ fontSize: '1rem', fontWeight: '600' }}>{formatCurrency(dept.budget)}</div>
                </div>
              </div>
              <div style={{ 
                padding: '0.75rem', 
                background: 'var(--bg-glass)', 
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <FiUsers size={16} style={{ color: 'var(--text-muted)' }} />
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Manager:</span>
                <span style={{ fontSize: '0.85rem', fontWeight: '500' }}>{dept.manager}</span>
              </div>
            </div>
            <div className="card-footer" style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
              <button className="btn btn-secondary btn-sm">
                <FiEdit2 /> Edit
              </button>
              <button className="btn btn-danger btn-sm">
                <FiTrash2 /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Add New Department</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Department Name</label>
                <input type="text" className="form-control" placeholder="Enter department name" />
              </div>
              <div className="form-group">
                <label className="form-label">Department Code</label>
                <input type="text" className="form-control" placeholder="Enter code (e.g., ENG)" />
              </div>
              <div className="form-group">
                <label className="form-label">Manager</label>
                <select className="form-control">
                  <option>Select Manager</option>
                  <option>John Doe</option>
                  <option>Jane Smith</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Budget</label>
                <input type="number" className="form-control" placeholder="Enter budget amount" />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { toast.success('Department created!'); setShowModal(false); }}>
                Create Department
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Departments;
