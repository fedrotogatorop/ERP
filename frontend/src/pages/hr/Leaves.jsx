import { useState } from 'react';
import { FiPlus, FiCheck, FiX, FiCalendar } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

const Leaves = () => {
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('all');

  const leaveRequests = [
    { _id: '1', employee: { firstName: 'John', lastName: 'Doe' }, leaveType: 'annual', startDate: '2026-02-01', endDate: '2026-02-05', totalDays: 5, reason: 'Family vacation', status: 'pending' },
    { _id: '2', employee: { firstName: 'Jane', lastName: 'Smith' }, leaveType: 'sick', startDate: '2026-01-28', endDate: '2026-01-29', totalDays: 2, reason: 'Medical checkup', status: 'approved' },
    { _id: '3', employee: { firstName: 'Mike', lastName: 'Johnson' }, leaveType: 'personal', startDate: '2026-02-10', endDate: '2026-02-10', totalDays: 1, reason: 'Personal matters', status: 'pending' },
    { _id: '4', employee: { firstName: 'Sarah', lastName: 'Williams' }, leaveType: 'annual', startDate: '2026-01-20', endDate: '2026-01-22', totalDays: 3, reason: 'Short trip', status: 'rejected' },
  ];

  const filteredRequests = filter === 'all' ? leaveRequests : leaveRequests.filter(r => r.status === filter);

  return (
    <div className="animate-fadeIn">
      <div className="page-header">
        <div>
          <h1 className="page-title">Leave Requests</h1>
          <p className="page-subtitle">Manage employee leave applications</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <FiPlus /> Request Leave
        </button>
      </div>

      <div className="tabs">
        {['all', 'pending', 'approved', 'rejected'].map((status) => (
          <button 
            key={status}
            className={`tab ${filter === status ? 'active' : ''}`}
            onClick={() => setFilter(status)}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
            {status === 'pending' && <span className="nav-badge" style={{ marginLeft: '0.5rem' }}>3</span>}
          </button>
        ))}
      </div>

      <div className="card">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Type</th>
                <th>Duration</th>
                <th>Days</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.map((leave) => (
                <tr key={leave._id}>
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
                        {leave.employee.firstName.charAt(0)}{leave.employee.lastName.charAt(0)}
                      </div>
                      <span style={{ fontWeight: '500' }}>{leave.employee.firstName} {leave.employee.lastName}</span>
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-primary" style={{ textTransform: 'capitalize' }}>{leave.leaveType}</span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <FiCalendar style={{ color: 'var(--text-muted)' }} />
                      <span>{leave.startDate} - {leave.endDate}</span>
                    </div>
                  </td>
                  <td><strong>{leave.totalDays}</strong></td>
                  <td style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {leave.reason}
                  </td>
                  <td>
                    <span className={`badge badge-${
                      leave.status === 'approved' ? 'success' : 
                      leave.status === 'rejected' ? 'danger' : 'warning'
                    }`}>
                      {leave.status}
                    </span>
                  </td>
                  <td>
                    {leave.status === 'pending' && (
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button 
                          className="btn btn-success btn-icon btn-sm"
                          onClick={() => toast.success('Leave approved!')}
                        >
                          <FiCheck />
                        </button>
                        <button 
                          className="btn btn-danger btn-icon btn-sm"
                          onClick={() => toast.error('Leave rejected')}
                        >
                          <FiX />
                        </button>
                      </div>
                    )}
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
              <h3 className="modal-title">Request Leave</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Leave Type</label>
                <select className="form-control">
                  <option>Annual Leave</option>
                  <option>Sick Leave</option>
                  <option>Personal Leave</option>
                  <option>Unpaid Leave</option>
                </select>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Start Date</label>
                  <input type="date" className="form-control" />
                </div>
                <div className="form-group">
                  <label className="form-label">End Date</label>
                  <input type="date" className="form-control" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Reason</label>
                <textarea className="form-control" placeholder="Enter reason for leave"></textarea>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { toast.success('Leave request submitted!'); setShowModal(false); }}>
                Submit Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Leaves;
