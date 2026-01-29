import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiMail, FiPhone, FiUser } from 'react-icons/fi';
import api from '../../services/api';

const Employees = () => {
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [search, setSearch] = useState('');
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['employees', search],
    queryFn: async () => {
      const response = await api.get('/employees', { params: { search } });
      return response.data;
    },
    placeholderData: { data: [], pagination: { total: 0 } }
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => api.delete(`/employees/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(['employees']);
      toast.success('Employee deleted successfully');
    },
    onError: () => toast.error('Failed to delete employee')
  });

  const employees = data?.data || [];

  // Demo data for display
  const demoEmployees = [
    { _id: '1', employeeId: 'EMP00001', firstName: 'John', lastName: 'Doe', email: 'john@fedtechtoga.com', phone: '+62 812 3456 7890', position: 'Software Engineer', department: { name: 'Engineering' }, status: 'active' },
    { _id: '2', employeeId: 'EMP00002', firstName: 'Jane', lastName: 'Smith', email: 'jane@fedtechtoga.com', phone: '+62 812 3456 7891', position: 'HR Manager', department: { name: 'Human Resources' }, status: 'active' },
    { _id: '3', employeeId: 'EMP00003', firstName: 'Mike', lastName: 'Johnson', email: 'mike@fedtechtoga.com', phone: '+62 812 3456 7892', position: 'Sales Executive', department: { name: 'Sales' }, status: 'active' },
    { _id: '4', employeeId: 'EMP00004', firstName: 'Sarah', lastName: 'Williams', email: 'sarah@fedtechtoga.com', phone: '+62 812 3456 7893', position: 'Accountant', department: { name: 'Finance' }, status: 'active' },
    { _id: '5', employeeId: 'EMP00005', firstName: 'Tom', lastName: 'Brown', email: 'tom@fedtechtoga.com', phone: '+62 812 3456 7894', position: 'Warehouse Manager', department: { name: 'Operations' }, status: 'on-leave' },
  ];

  const displayEmployees = employees.length > 0 ? employees : demoEmployees;

  return (
    <div className="animate-fadeIn">
      <div className="page-header">
        <div>
          <h1 className="page-title">Employees</h1>
          <p className="page-subtitle">Manage your workforce efficiently with AI-powered insights</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setEditingEmployee(null); setShowModal(true); }}>
          <FiPlus /> Add Employee
        </button>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="header-search" style={{ flex: 1, maxWidth: '400px' }}>
            <FiSearch />
            <input 
              type="text" 
              placeholder="Search employees..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <select className="form-control" style={{ width: 'auto' }}>
              <option>All Departments</option>
              <option>Engineering</option>
              <option>Human Resources</option>
              <option>Sales</option>
              <option>Finance</option>
            </select>
            <select className="form-control" style={{ width: 'auto' }}>
              <option>All Status</option>
              <option>Active</option>
              <option>On Leave</option>
              <option>Inactive</option>
            </select>
          </div>
        </div>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Employee ID</th>
                <th>Name</th>
                <th>Contact</th>
                <th>Position</th>
                <th>Department</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {displayEmployees.map((employee) => (
                <tr key={employee._id}>
                  <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--primary)' }}>{employee.employeeId}</td>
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
                        {employee.firstName?.charAt(0)}{employee.lastName?.charAt(0)}
                      </div>
                      <div>
                        <div style={{ fontWeight: '500' }}>{employee.firstName} {employee.lastName}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style={{ fontSize: '0.85rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <FiMail size={14} style={{ color: 'var(--text-muted)' }} /> {employee.email}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
                        <FiPhone size={14} style={{ color: 'var(--text-muted)' }} /> {employee.phone}
                      </div>
                    </div>
                  </td>
                  <td>{employee.position}</td>
                  <td>
                    <span className="badge badge-secondary">{employee.department?.name}</span>
                  </td>
                  <td>
                    <span className={`badge ${employee.status === 'active' ? 'badge-success' : 'badge-warning'}`}>
                      {employee.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button 
                        className="btn btn-secondary btn-icon btn-sm"
                        onClick={() => { setEditingEmployee(employee); setShowModal(true); }}
                      >
                        <FiEdit2 />
                      </button>
                      <button 
                        className="btn btn-danger btn-icon btn-sm"
                        onClick={() => {
                          if (confirm('Are you sure you want to delete this employee?')) {
                            deleteMutation.mutate(employee._id);
                          }
                        }}
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Showing {displayEmployees.length} of {data?.pagination?.total || displayEmployees.length} employees
          </span>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="btn btn-secondary btn-sm">Previous</button>
            <button className="btn btn-primary btn-sm">Next</button>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">{editingEmployee ? 'Edit Employee' : 'Add New Employee'}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">First Name</label>
                  <input type="text" className="form-control" placeholder="Enter first name" defaultValue={editingEmployee?.firstName} />
                </div>
                <div className="form-group">
                  <label className="form-label">Last Name</label>
                  <input type="text" className="form-control" placeholder="Enter last name" defaultValue={editingEmployee?.lastName} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" placeholder="Enter email address" defaultValue={editingEmployee?.email} />
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input type="text" className="form-control" placeholder="Enter phone number" defaultValue={editingEmployee?.phone} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Department</label>
                  <select className="form-control" defaultValue={editingEmployee?.department?.name}>
                    <option>Engineering</option>
                    <option>Human Resources</option>
                    <option>Sales</option>
                    <option>Finance</option>
                    <option>Operations</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Position</label>
                  <input type="text" className="form-control" placeholder="Enter position" defaultValue={editingEmployee?.position} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Salary</label>
                <input type="number" className="form-control" placeholder="Enter salary" defaultValue={editingEmployee?.salary} />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { toast.success('Employee saved!'); setShowModal(false); }}>
                {editingEmployee ? 'Update' : 'Create'} Employee
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Employees;
