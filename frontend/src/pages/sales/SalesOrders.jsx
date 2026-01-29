import { useState } from 'react';
import { FiPlus, FiEye, FiEdit2, FiCheck, FiTruck, FiSearch } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

const SalesOrders = () => {
  const [showModal, setShowModal] = useState(false);

  const orders = [
    { _id: '1', orderNumber: 'SO202601001', customer: { name: 'PT Teknologi Maju' }, orderDate: '2026-01-28', totalAmount: 15500000, status: 'confirmed', paymentStatus: 'paid' },
    { _id: '2', orderNumber: 'SO202601002', customer: { name: 'Ahmad Wijaya' }, orderDate: '2026-01-28', totalAmount: 3500000, status: 'processing', paymentStatus: 'partial' },
    { _id: '3', orderNumber: 'SO202601003', customer: { name: 'CV Sukses Bersama' }, orderDate: '2026-01-27', totalAmount: 28000000, status: 'shipped', paymentStatus: 'paid' },
    { _id: '4', orderNumber: 'SO202601004', customer: { name: 'Siti Nurhaliza' }, orderDate: '2026-01-27', totalAmount: 750000, status: 'delivered', paymentStatus: 'paid' },
    { _id: '5', orderNumber: 'SO202601005', customer: { name: 'PT Teknologi Maju' }, orderDate: '2026-01-26', totalAmount: 45000000, status: 'pending', paymentStatus: 'unpaid' },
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
      'draft': 'secondary',
      'pending': 'warning',
      'confirmed': 'primary',
      'processing': 'primary',
      'shipped': 'success',
      'delivered': 'success',
      'cancelled': 'danger'
    };
    return colors[status] || 'secondary';
  };

  return (
    <div className="animate-fadeIn">
      <div className="page-header">
        <div>
          <h1 className="page-title">Sales Orders</h1>
          <p className="page-subtitle">Manage customer orders and fulfillment</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <FiPlus /> New Order
        </button>
      </div>

      <div className="tabs">
        <button className="tab active">All Orders</button>
        <button className="tab">Pending <span className="nav-badge">2</span></button>
        <button className="tab">Processing</button>
        <button className="tab">Shipped</button>
        <button className="tab">Delivered</button>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="header-search" style={{ flex: 1, maxWidth: '400px' }}>
            <FiSearch />
            <input type="text" placeholder="Search orders..." />
          </div>
          <input type="date" className="form-control" style={{ width: 'auto' }} />
        </div>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Order #</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Payment</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--primary)', fontWeight: '600' }}>
                    {order.orderNumber}
                  </td>
                  <td style={{ fontWeight: '500' }}>{order.customer.name}</td>
                  <td>{order.orderDate}</td>
                  <td style={{ fontWeight: '600' }}>{formatCurrency(order.totalAmount)}</td>
                  <td>
                    <span className={`badge badge-${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td>
                    <span className={`badge badge-${order.paymentStatus === 'paid' ? 'success' : order.paymentStatus === 'partial' ? 'warning' : 'danger'}`}>
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn btn-secondary btn-icon btn-sm"><FiEye /></button>
                      {order.status === 'confirmed' && (
                        <button className="btn btn-success btn-sm" onClick={() => toast.success('Order shipped!')}>
                          <FiTruck /> Ship
                        </button>
                      )}
                      {order.status === 'shipped' && (
                        <button className="btn btn-success btn-sm" onClick={() => toast.success('Order delivered!')}>
                          <FiCheck /> Deliver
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
          <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '800px' }}>
            <div className="modal-header">
              <h3 className="modal-title">Create Sales Order</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Customer</label>
                  <select className="form-control">
                    <option>Select Customer</option>
                    <option>PT Teknologi Maju</option>
                    <option>Ahmad Wijaya</option>
                    <option>CV Sukses Bersama</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Order Date</label>
                  <input type="date" className="form-control" defaultValue="2026-01-29" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Order Items</label>
                <div style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1rem' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr auto', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <select className="form-control">
                      <option>Wireless Keyboard</option>
                      <option>Gaming Mouse</option>
                    </select>
                    <input type="number" className="form-control" placeholder="Qty" defaultValue="1" />
                    <input type="number" className="form-control" placeholder="Price" defaultValue="250000" />
                    <div style={{ fontWeight: '600' }}>Rp 250.000</div>
                    <button className="btn btn-danger btn-icon btn-sm">×</button>
                  </div>
                  <button className="btn btn-secondary btn-sm"><FiPlus /> Add Item</button>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Notes</label>
                <textarea className="form-control" placeholder="Order notes"></textarea>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { toast.success('Order created!'); setShowModal(false); }}>
                Create Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SalesOrders;
