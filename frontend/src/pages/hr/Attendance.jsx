import { useState } from 'react';
import { FiClock, FiMapPin, FiCheck, FiX, FiCalendar } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import { format } from 'date-fns';

const Attendance = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const attendanceRecords = [
    { _id: '1', employee: { firstName: 'John', lastName: 'Doe', employeeId: 'EMP00001' }, checkIn: '08:00', checkOut: '17:00', status: 'present', workHours: 8 },
    { _id: '2', employee: { firstName: 'Jane', lastName: 'Smith', employeeId: 'EMP00002' }, checkIn: '08:15', checkOut: '17:30', status: 'present', workHours: 8.5 },
    { _id: '3', employee: { firstName: 'Mike', lastName: 'Johnson', employeeId: 'EMP00003' }, checkIn: '09:15', checkOut: '17:00', status: 'late', workHours: 7.75 },
    { _id: '4', employee: { firstName: 'Sarah', lastName: 'Williams', employeeId: 'EMP00004' }, checkIn: null, checkOut: null, status: 'absent', workHours: 0 },
    { _id: '5', employee: { firstName: 'Tom', lastName: 'Brown', employeeId: 'EMP00005' }, checkIn: '08:00', checkOut: '12:00', status: 'half-day', workHours: 4 },
  ];

  const stats = [
    { label: 'Present', value: 42, color: 'var(--success)', percentage: 87 },
    { label: 'Late', value: 3, color: 'var(--warning)', percentage: 6 },
    { label: 'Absent', value: 2, color: 'var(--danger)', percentage: 4 },
    { label: 'On Leave', value: 1, color: 'var(--secondary)', percentage: 3 },
  ];

  return (
    <div className="animate-fadeIn">
      <div className="page-header">
        <div>
          <h1 className="page-title">Attendance</h1>
          <p className="page-subtitle">Track employee attendance and working hours</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <input 
            type="date" 
            className="form-control" 
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
          <button className="btn btn-primary">
            <FiClock /> Clock In/Out
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {stats.map((stat, index) => (
          <div key={stat.label} className={`stat-card animate-slideUp stagger-${index + 1}`}>
            <div style={{ flex: 1 }}>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-value" style={{ color: stat.color }}>{stat.value}</div>
            </div>
            <div style={{ 
              width: '60px', 
              height: '60px', 
              borderRadius: '50%', 
              background: `conic-gradient(${stat.color} ${stat.percentage * 3.6}deg, var(--bg-tertiary) 0deg)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <div style={{ 
                width: '45px', 
                height: '45px', 
                borderRadius: '50%', 
                background: 'var(--bg-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.8rem',
                fontWeight: '600'
              }}>
                {stat.percentage}%
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">
            <FiCalendar style={{ color: 'var(--primary)' }} />
            Attendance for {format(new Date(selectedDate), 'MMMM d, yyyy')}
          </h3>
        </div>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Work Hours</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {attendanceRecords.map((record) => (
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
                  <td>
                    {record.checkIn ? (
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <FiClock style={{ color: 'var(--success)' }} /> {record.checkIn}
                      </span>
                    ) : (
                      <span style={{ color: 'var(--text-muted)' }}>--:--</span>
                    )}
                  </td>
                  <td>
                    {record.checkOut ? (
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <FiClock style={{ color: 'var(--warning)' }} /> {record.checkOut}
                      </span>
                    ) : (
                      <span style={{ color: 'var(--text-muted)' }}>--:--</span>
                    )}
                  </td>
                  <td>
                    <span style={{ fontWeight: '600', color: record.workHours >= 8 ? 'var(--success)' : 'var(--warning)' }}>
                      {record.workHours}h
                    </span>
                  </td>
                  <td>
                    <span className={`badge badge-${
                      record.status === 'present' ? 'success' : 
                      record.status === 'late' ? 'warning' : 
                      record.status === 'absent' ? 'danger' : 'secondary'
                    }`}>
                      {record.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn btn-secondary btn-sm">Edit</button>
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

export default Attendance;
