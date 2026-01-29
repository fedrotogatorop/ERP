import { useState } from 'react';
import { FiPlus, FiCheck, FiClock, FiAlertTriangle, FiUser, FiCalendar } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

const Tasks = () => {
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('all');

  const tasks = [
    { _id: '1', title: 'Design homepage mockup', project: 'Website Redesign', assignee: 'John Doe', dueDate: '2026-01-30', priority: 'high', status: 'in-progress' },
    { _id: '2', title: 'Implement user authentication', project: 'Mobile App Development', assignee: 'Jane Smith', dueDate: '2026-02-05', priority: 'high', status: 'todo' },
    { _id: '3', title: 'Write API documentation', project: 'ERP Implementation', assignee: 'Mike Johnson', dueDate: '2026-01-28', priority: 'medium', status: 'completed' },
    { _id: '4', title: 'Setup CI/CD pipeline', project: 'Mobile App Development', assignee: 'Tom Brown', dueDate: '2026-02-10', priority: 'medium', status: 'todo' },
    { _id: '5', title: 'Create social media content', project: 'Marketing Campaign', assignee: 'Sarah Williams', dueDate: '2026-02-01', priority: 'low', status: 'in-progress' },
    { _id: '6', title: 'Database optimization', project: 'ERP Implementation', assignee: 'John Doe', dueDate: '2026-01-27', priority: 'high', status: 'overdue' },
  ];

  const filteredTasks = filter === 'all' ? tasks : tasks.filter(t => t.status === filter);

  const getPriorityColor = (priority) => {
    const colors = { high: 'danger', medium: 'warning', low: 'success' };
    return colors[priority] || 'secondary';
  };

  const getStatusColor = (status) => {
    const colors = { 'todo': 'secondary', 'in-progress': 'primary', 'completed': 'success', 'overdue': 'danger' };
    return colors[status] || 'secondary';
  };

  const stats = [
    { label: 'Total Tasks', value: tasks.length, icon: FiCheck, color: 'var(--primary)' },
    { label: 'In Progress', value: tasks.filter(t => t.status === 'in-progress').length, icon: FiClock, color: 'var(--primary)' },
    { label: 'Completed', value: tasks.filter(t => t.status === 'completed').length, icon: FiCheck, color: 'var(--success)' },
    { label: 'Overdue', value: tasks.filter(t => t.status === 'overdue').length, icon: FiAlertTriangle, color: 'var(--danger)' },
  ];

  return (
    <div className="animate-fadeIn">
      <div className="page-header">
        <div>
          <h1 className="page-title">Tasks</h1>
          <p className="page-subtitle">Track and manage project tasks</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <FiPlus /> New Task
        </button>
      </div>

      {/* Stats */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: '1.5rem' }}>
        {stats.map((stat, index) => (
          <div key={stat.label} className={`stat-card animate-slideUp stagger-${index + 1}`}>
            <div className="stat-icon" style={{ background: `${stat.color}20`, color: stat.color, border: `1px solid ${stat.color}` }}>
              <stat.icon />
            </div>
            <div className="stat-info">
              <div className="stat-label">{stat.label}</div>
              <div className="stat-value" style={{ color: stat.color }}>{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="tabs">
        {['all', 'todo', 'in-progress', 'completed', 'overdue'].map((status) => (
          <button 
            key={status}
            className={`tab ${filter === status ? 'active' : ''}`}
            onClick={() => setFilter(status)}
          >
            {status === 'in-progress' ? 'In Progress' : status.charAt(0).toUpperCase() + status.slice(1)}
            {status === 'overdue' && <span className="nav-badge" style={{ marginLeft: '0.5rem' }}>1</span>}
          </button>
        ))}
      </div>

      <div className="card">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Task</th>
                <th>Project</th>
                <th>Assignee</th>
                <th>Due Date</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTasks.map((task) => (
                <tr key={task._id}>
                  <td style={{ fontWeight: '500' }}>{task.title}</td>
                  <td>
                    <span className="badge badge-secondary">{task.project}</span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{ 
                        width: '28px', 
                        height: '28px', 
                        borderRadius: '50%', 
                        background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.7rem',
                        fontWeight: '600'
                      }}>
                        {task.assignee.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span style={{ fontSize: '0.9rem' }}>{task.assignee}</span>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <FiCalendar style={{ color: 'var(--text-muted)' }} />
                      <span>{task.dueDate}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`badge badge-${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                  </td>
                  <td>
                    <span className={`badge badge-${getStatusColor(task.status)}`}>
                      {task.status.replace('-', ' ')}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      {task.status !== 'completed' && (
                        <button 
                          className="btn btn-success btn-sm"
                          onClick={() => toast.success('Task marked as complete!')}
                        >
                          <FiCheck /> Done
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
              <h3 className="modal-title">Create New Task</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Task Title</label>
                <input type="text" className="form-control" placeholder="Enter task title" />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-control" placeholder="Enter description"></textarea>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Project</label>
                  <select className="form-control">
                    <option>Website Redesign</option>
                    <option>Mobile App Development</option>
                    <option>Marketing Campaign</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Assignee</label>
                  <select className="form-control">
                    <option>John Doe</option>
                    <option>Jane Smith</option>
                    <option>Mike Johnson</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Due Date</label>
                  <input type="date" className="form-control" />
                </div>
                <div className="form-group">
                  <label className="form-label">Priority</label>
                  <select className="form-control">
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { toast.success('Task created!'); setShowModal(false); }}>
                Create Task
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;
