import { useState } from 'react';
import { FiSettings, FiUser, FiLock, FiBell, FiGlobe, FiDatabase, FiMail, FiSave, FiCpu } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const Settings = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: FiUser },
    { id: 'security', label: 'Security', icon: FiLock },
    { id: 'notifications', label: 'Notifications', icon: FiBell },
    { id: 'company', label: 'Company', icon: FiGlobe },
    { id: 'system', label: 'System', icon: FiDatabase },
  ];

  return (
    <div className="animate-fadeIn">
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Manage your account and system preferences</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '1.5rem' }}>
        {/* Sidebar */}
        <div className="card">
          <div className="card-body" style={{ padding: 0 }}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  width: '100%',
                  padding: '1rem 1.5rem',
                  background: activeTab === tab.id ? 'var(--bg-glass)' : 'transparent',
                  border: 'none',
                  borderLeft: activeTab === tab.id ? '3px solid var(--primary)' : '3px solid transparent',
                  color: activeTab === tab.id ? 'var(--primary)' : 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  textAlign: 'left'
                }}
              >
                <tab.icon size={18} />
                <span style={{ fontWeight: '500' }}>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">
              {tabs.find(t => t.id === activeTab)?.icon && (
                <span style={{ color: 'var(--primary)' }}>
                  {(() => { const Icon = tabs.find(t => t.id === activeTab)?.icon; return Icon ? <Icon /> : null; })()}
                </span>
              )}
              {tabs.find(t => t.id === activeTab)?.label} Settings
            </h3>
          </div>
          <div className="card-body">
            {activeTab === 'profile' && (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
                  <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2rem',
                    fontWeight: '700'
                  }}>
                    {user?.name?.charAt(0) || 'U'}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>{user?.name || 'User'}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{user?.email || 'user@fedtechtoga.com'}</p>
                    <span className="badge badge-primary" style={{ marginTop: '0.5rem', textTransform: 'capitalize' }}>
                      {user?.role || 'admin'}
                    </span>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input type="text" className="form-control" defaultValue={user?.name || 'Admin User'} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" defaultValue={user?.email || 'admin@fedtechtoga.com'} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input type="text" className="form-control" defaultValue="+62 812 3456 7890" />
                </div>
                <button className="btn btn-primary" onClick={() => toast.success('Profile updated!')}>
                  <FiSave /> Save Changes
                </button>
              </div>
            )}

            {activeTab === 'security' && (
              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem' }}>Change Password</h4>
                <div className="form-group">
                  <label className="form-label">Current Password</label>
                  <input type="password" className="form-control" placeholder="Enter current password" />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">New Password</label>
                    <input type="password" className="form-control" placeholder="Enter new password" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Confirm Password</label>
                    <input type="password" className="form-control" placeholder="Confirm new password" />
                  </div>
                </div>
                <button className="btn btn-primary" onClick={() => toast.success('Password updated!')}>
                  <FiLock /> Update Password
                </button>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div>
                <div style={{ marginBottom: '1.5rem' }}>
                  {[
                    { label: 'Email Notifications', desc: 'Receive email updates for important events' },
                    { label: 'Push Notifications', desc: 'Get push notifications on your browser' },
                    { label: 'Sales Alerts', desc: 'Notify when new sales order is created' },
                    { label: 'Low Stock Alerts', desc: 'Notify when products reach low stock level' },
                    { label: 'Task Reminders', desc: 'Remind you of upcoming task deadlines' },
                  ].map((item, index) => (
                    <div key={index} style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center',
                      padding: '1rem 0',
                      borderBottom: '1px solid var(--border-color)'
                    }}>
                      <div>
                        <div style={{ fontWeight: '500' }}>{item.label}</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{item.desc}</div>
                      </div>
                      <label style={{ 
                        position: 'relative', 
                        width: '48px', 
                        height: '24px', 
                        cursor: 'pointer' 
                      }}>
                        <input type="checkbox" defaultChecked={index < 3} style={{ opacity: 0, width: 0, height: 0 }} />
                        <span style={{
                          position: 'absolute',
                          cursor: 'pointer',
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          background: index < 3 ? 'var(--primary)' : 'var(--bg-tertiary)',
                          borderRadius: '24px',
                          transition: '0.3s'
                        }}>
                          <span style={{
                            position: 'absolute',
                            height: '18px',
                            width: '18px',
                            left: index < 3 ? '27px' : '3px',
                            bottom: '3px',
                            background: 'white',
                            borderRadius: '50%',
                            transition: '0.3s'
                          }}></span>
                        </span>
                      </label>
                    </div>
                  ))}
                </div>
                <button className="btn btn-primary" onClick={() => toast.success('Preferences saved!')}>
                  <FiSave /> Save Preferences
                </button>
              </div>
            )}

            {activeTab === 'company' && (
              <div>
                <div className="form-group">
                  <label className="form-label">Company Name</label>
                  <input type="text" className="form-control" defaultValue="FedTech Toga" />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" defaultValue="info@fedtechtoga.com" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input type="text" className="form-control" defaultValue="+62 21 5555 1234" />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Address</label>
                  <textarea className="form-control" defaultValue="Jl. Teknologi No. 123, Jakarta 12345, Indonesia"></textarea>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">Currency</label>
                    <select className="form-control">
                      <option>IDR - Indonesian Rupiah</option>
                      <option>USD - US Dollar</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Timezone</label>
                    <select className="form-control">
                      <option>Asia/Jakarta (GMT+7)</option>
                      <option>Asia/Singapore (GMT+8)</option>
                    </select>
                  </div>
                </div>
                <button className="btn btn-primary" onClick={() => toast.success('Company settings updated!')}>
                  <FiSave /> Save Settings
                </button>
              </div>
            )}

            {activeTab === 'system' && (
              <div>
                <div style={{ 
                  padding: '1.5rem', 
                  background: 'var(--bg-glass)', 
                  borderRadius: 'var(--radius-md)',
                  marginBottom: '1.5rem',
                  border: '1px solid var(--primary)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    <FiCpu style={{ color: 'var(--primary)' }} size={24} />
                    <h4 style={{ fontWeight: '600' }}>FedTech Toga ERP</h4>
                    <span className="badge badge-primary">v1.0.0</span>
                  </div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    AI-Powered Enterprise Resource Planning System
                  </p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                    Created by <a href="https://fedrotogatorop.fun/" target="_blank" rel="noopener noreferrer" className="footer-link">FEDRO SAUT WIBISONO TOGATOROP</a>
                  </p>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">Database Status</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--success)' }}></span>
                      <span style={{ color: 'var(--success)' }}>Connected</span>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">API Status</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--success)' }}></span>
                      <span style={{ color: 'var(--success)' }}>Operational</span>
                    </div>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">AI Features</label>
                  <select className="form-control">
                    <option>Enabled - Full AI capabilities</option>
                    <option>Basic - Limited AI features</option>
                    <option>Disabled - No AI features</option>
                  </select>
                </div>
                <button className="btn btn-secondary" onClick={() => toast.success('Cache cleared!')}>
                  <FiDatabase /> Clear Cache
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
