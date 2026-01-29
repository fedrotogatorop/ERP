import { useState } from 'react';
import { FiPlus, FiEdit2, FiEye, FiFolder, FiUsers, FiCalendar } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

const Projects = () => {
  const [showModal, setShowModal] = useState(false);

  const projects = [
    { _id: '1', projectId: 'PROJ00001', name: 'Website Redesign', description: 'Complete overhaul of company website', client: 'PT Teknologi Maju', manager: 'John Doe', startDate: '2026-01-01', endDate: '2026-03-31', status: 'in-progress', progress: 65, budget: 150000000 },
    { _id: '2', projectId: 'PROJ00002', name: 'Mobile App Development', description: 'iOS and Android app for customers', client: 'Internal', manager: 'Jane Smith', startDate: '2026-01-15', endDate: '2026-06-30', status: 'in-progress', progress: 30, budget: 350000000 },
    { _id: '3', projectId: 'PROJ00003', name: 'ERP Implementation', description: 'Deploy new ERP system', client: 'Internal', manager: 'Mike Johnson', startDate: '2025-10-01', endDate: '2026-01-31', status: 'completed', progress: 100, budget: 500000000 },
    { _id: '4', projectId: 'PROJ00004', name: 'Marketing Campaign', description: 'Q1 2026 digital marketing', client: 'Internal', manager: 'Sarah Williams', startDate: '2026-02-01', endDate: '2026-04-30', status: 'planning', progress: 10, budget: 100000000 },
  ];

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(value);
  };

  const getStatusColor = (status) => {
    const colors = {
      'planning': 'secondary',
      'in-progress': 'primary',
      'on-hold': 'warning',
      'completed': 'success',
      'cancelled': 'danger'
    };
    return colors[status] || 'secondary';
  };

  return (
    <div className="animate-fadeIn">
      <div className="page-header">
        <div>
          <h1 className="page-title">Projects</h1>
          <p className="page-subtitle">Manage projects and track progress</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <FiPlus /> New Project
        </button>
      </div>

      <div className="tabs">
        <button className="tab active">All Projects</button>
        <button className="tab">In Progress <span className="nav-badge">2</span></button>
        <button className="tab">Planning</button>
        <button className="tab">Completed</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '1.5rem' }}>
        {projects.map((project, index) => (
          <div key={project._id} className={`card animate-slideUp stagger-${(index % 4) + 1}`}>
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
                  <FiFolder size={24} style={{ color: 'var(--primary)' }} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: '600' }}>{project.name}</h3>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{project.projectId}</span>
                </div>
              </div>
              <span className={`badge badge-${getStatusColor(project.status)}`}>
                {project.status.replace('-', ' ')}
              </span>
            </div>
            <div className="card-body">
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>{project.description}</p>
              
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Progress</span>
                  <span style={{ fontSize: '0.85rem', fontWeight: '600' }}>{project.progress}%</span>
                </div>
                <div className="progress">
                  <div className="progress-bar" style={{ width: `${project.progress}%` }}></div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FiUsers style={{ color: 'var(--text-muted)' }} />
                  <span style={{ fontSize: '0.85rem' }}>{project.manager}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FiCalendar style={{ color: 'var(--text-muted)' }} />
                  <span style={{ fontSize: '0.85rem' }}>{project.endDate}</span>
                </div>
              </div>

              <div style={{ padding: '0.75rem', background: 'var(--bg-glass)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Budget</div>
                <div style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary)' }}>{formatCurrency(project.budget)}</div>
              </div>
            </div>
            <div className="card-footer" style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
              <button className="btn btn-secondary btn-sm"><FiEye /> View</button>
              <button className="btn btn-primary btn-sm"><FiEdit2 /> Edit</button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Create New Project</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Project Name</label>
                <input type="text" className="form-control" placeholder="Enter project name" />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-control" placeholder="Enter description"></textarea>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Client</label>
                  <input type="text" className="form-control" placeholder="Client name" />
                </div>
                <div className="form-group">
                  <label className="form-label">Project Manager</label>
                  <select className="form-control">
                    <option>John Doe</option>
                    <option>Jane Smith</option>
                    <option>Mike Johnson</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Start Date</label>
                  <input type="date" className="form-control" />
                </div>
                <div className="form-group">
                  <label className="form-label">End Date</label>
                  <input type="date" className="form-control" />
                </div>
                <div className="form-group">
                  <label className="form-label">Budget</label>
                  <input type="number" className="form-control" placeholder="0" />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { toast.success('Project created!'); setShowModal(false); }}>
                Create Project
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
