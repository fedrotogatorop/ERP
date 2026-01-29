import { useState } from 'react';
import { FiPlus, FiMinus, FiPackage, FiArrowUp, FiArrowDown, FiRefreshCw } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

const Inventory = () => {
  const [showModal, setShowModal] = useState(false);
  const [transactionType, setTransactionType] = useState('in');

  const transactions = [
    { _id: '1', product: { name: 'Wireless Keyboard', sku: 'SKU000001' }, type: 'in', quantity: 50, previousQty: 0, newQty: 50, reference: 'purchase-order', date: '2026-01-28', processedBy: 'John Doe' },
    { _id: '2', product: { name: 'Gaming Mouse', sku: 'SKU000002' }, type: 'out', quantity: 5, previousQty: 40, newQty: 35, reference: 'sales-order', date: '2026-01-28', processedBy: 'Jane Smith' },
    { _id: '3', product: { name: 'USB-C Hub', sku: 'SKU000003' }, type: 'adjustment', quantity: -2, previousQty: 10, newQty: 8, reference: 'adjustment', date: '2026-01-27', processedBy: 'Admin' },
    { _id: '4', product: { name: 'Office Chair', sku: 'SKU000004' }, type: 'in', quantity: 20, previousQty: 0, newQty: 20, reference: 'purchase-order', date: '2026-01-26', processedBy: 'Mike Johnson' },
  ];

  const summary = {
    totalProducts: 155,
    lowStock: 7,
    outOfStock: 2,
    totalValue: 125000000
  };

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
          <h1 className="page-title">Stock Management</h1>
          <p className="page-subtitle">Track inventory movements and adjustments</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <FiRefreshCw /> Stock Adjustment
        </button>
      </div>

      {/* Summary Cards */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className="stat-card">
          <div className="stat-icon primary"><FiPackage /></div>
          <div className="stat-info">
            <div className="stat-label">Total Products</div>
            <div className="stat-value">{summary.totalProducts}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon warning"><FiArrowDown /></div>
          <div className="stat-info">
            <div className="stat-label">Low Stock</div>
            <div className="stat-value" style={{ color: 'var(--warning)' }}>{summary.lowStock}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(239, 68, 68, 0.2)', color: 'var(--danger)', border: '1px solid var(--danger)' }}><FiMinus /></div>
          <div className="stat-info">
            <div className="stat-label">Out of Stock</div>
            <div className="stat-value" style={{ color: 'var(--danger)' }}>{summary.outOfStock}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon success"><FiArrowUp /></div>
          <div className="stat-info">
            <div className="stat-label">Total Value</div>
            <div className="stat-value">{formatCurrency(summary.totalValue)}</div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Recent Transactions</h3>
        </div>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Product</th>
                <th>Type</th>
                <th>Quantity</th>
                <th>Before</th>
                <th>After</th>
                <th>Reference</th>
                <th>Processed By</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr key={tx._id}>
                  <td>{tx.date}</td>
                  <td>
                    <div>
                      <div style={{ fontWeight: '500' }}>{tx.product.name}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                        {tx.product.sku}
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`badge badge-${tx.type === 'in' ? 'success' : tx.type === 'out' ? 'danger' : 'warning'}`}>
                      {tx.type === 'in' && <FiPlus />}
                      {tx.type === 'out' && <FiMinus />}
                      {tx.type === 'adjustment' && <FiRefreshCw />}
                      {' '}{tx.type}
                    </span>
                  </td>
                  <td style={{ fontWeight: '600', color: tx.type === 'in' ? 'var(--success)' : tx.type === 'out' ? 'var(--danger)' : 'var(--warning)' }}>
                    {tx.type === 'in' ? '+' : tx.type === 'out' ? '-' : ''}{Math.abs(tx.quantity)}
                  </td>
                  <td style={{ color: 'var(--text-muted)' }}>{tx.previousQty}</td>
                  <td style={{ fontWeight: '600' }}>{tx.newQty}</td>
                  <td>
                    <span className="badge badge-secondary">{tx.reference}</span>
                  </td>
                  <td>{tx.processedBy}</td>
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
              <h3 className="modal-title">Stock Adjustment</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Product</label>
                <select className="form-control">
                  <option>Select Product</option>
                  <option>Wireless Keyboard (SKU000001)</option>
                  <option>Gaming Mouse (SKU000002)</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Transaction Type</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button 
                    className={`btn ${transactionType === 'in' ? 'btn-success' : 'btn-secondary'}`}
                    onClick={() => setTransactionType('in')}
                  >
                    <FiPlus /> Stock In
                  </button>
                  <button 
                    className={`btn ${transactionType === 'out' ? 'btn-danger' : 'btn-secondary'}`}
                    onClick={() => setTransactionType('out')}
                  >
                    <FiMinus /> Stock Out
                  </button>
                  <button 
                    className={`btn ${transactionType === 'adjustment' ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setTransactionType('adjustment')}
                  >
                    <FiRefreshCw /> Adjustment
                  </button>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Quantity</label>
                <input type="number" className="form-control" placeholder="Enter quantity" />
              </div>
              <div className="form-group">
                <label className="form-label">Notes</label>
                <textarea className="form-control" placeholder="Enter reason/notes"></textarea>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { toast.success('Stock updated!'); setShowModal(false); }}>
                Apply Adjustment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
