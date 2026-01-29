import { useState } from 'react';
import { FiPlus, FiEye, FiCheck, FiPackage, FiSearch } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

const PurchaseOrders = () => {
  const [showModal, setShowModal] = useState(false);

  const orders = [
    { _id: '1', poNumber: 'PO202601001', supplier: { name: 'PT Distributor Utama' }, orderDate: '2026-01-25', totalAmount: 25000000, status: 'approved', receivedAt: null },
    { _id: '2', poNumber: 'PO202601002', supplier: { name: 'CV Furniture Jaya' }, orderDate: '2026-01-24', totalAmount: 45000000, status: 'partial', receivedAt: '2026-01-28' },
    { _id: '3', poNumber: 'PO202601003', supplier: { name: 'PT Office Supply Co' }, orderDate: '2026-01-20', totalAmount: 12500000, status: 'received', receivedAt: '2026-01-26' },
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
          <h1 className="page-title">Purchase Orders</h1>
          <p className="page-subtitle">Manage procurement and vendor orders</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <FiPlus /> New PO
        </button>
      </div>

      <div className="tabs">
        <button className="tab active">All Orders</button>
        <button className="tab">Draft</button>
        <button className="tab">Pending</button>
        <button className="tab">Approved</button>
        <button className="tab">Received</button>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="header-search" style={{ flex: 1, maxWidth: '400px' }}>
            <FiSearch />
            <input type="text" placeholder="Search POs..." />
          </div>
        </div>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>PO #</th>
                <th>Supplier</th>
                <th>Order Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Received</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--primary)', fontWeight: '600' }}>
                    {order.poNumber}
                  </td>
                  <td style={{ fontWeight: '500' }}>{order.supplier.name}</td>
                  <td>{order.orderDate}</td>
                  <td style={{ fontWeight: '600' }}>{formatCurrency(order.totalAmount)}</td>
                  <td>
                    <span className={`badge badge-${order.status === 'received' ? 'success' : order.status === 'partial' ? 'warning' : 'primary'}`}>
                      {order.status}
                    </span>
                  </td>
                  <td>{order.receivedAt || '-'}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn btn-secondary btn-icon btn-sm"><FiEye /></button>
                      {order.status === 'approved' && (
                        <button className="btn btn-success btn-sm" onClick={() => toast.success('Goods received!')}>
                          <FiPackage /> Receive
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
              <h3 className="modal-title">Create Purchase Order</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Supplier</label>
                  <select className="form-control">
                    <option>Select Supplier</option>
                    <option>PT Distributor Utama</option>
                    <option>CV Furniture Jaya</option>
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
                    <input type="number" className="form-control" placeholder="Qty" defaultValue="100" />
                    <input type="number" className="form-control" placeholder="Price" defaultValue="150000" />
                    <div style={{ fontWeight: '600' }}>Rp 15.000.000</div>
                    <button className="btn btn-danger btn-icon btn-sm">×</button>
                  </div>
                  <button className="btn btn-secondary btn-sm"><FiPlus /> Add Item</button>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { toast.success('PO created!'); setShowModal(false); }}>
                Create PO
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PurchaseOrders;
