import { useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiPackage, FiAlertTriangle } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

const Products = () => {
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');

  const products = [
    { _id: '1', sku: 'SKU000001', name: 'Wireless Keyboard', category: { name: 'Electronics' }, costPrice: 150000, sellingPrice: 250000, quantity: 50, minStock: 10, isActive: true },
    { _id: '2', sku: 'SKU000002', name: 'Gaming Mouse', category: { name: 'Electronics' }, costPrice: 200000, sellingPrice: 350000, quantity: 35, minStock: 15, isActive: true },
    { _id: '3', sku: 'SKU000003', name: 'USB-C Hub', category: { name: 'Electronics' }, costPrice: 100000, sellingPrice: 180000, quantity: 8, minStock: 20, isActive: true },
    { _id: '4', sku: 'SKU000004', name: 'Office Chair', category: { name: 'Furniture' }, costPrice: 800000, sellingPrice: 1500000, quantity: 12, minStock: 5, isActive: true },
    { _id: '5', sku: 'SKU000005', name: 'Standing Desk', category: { name: 'Furniture' }, costPrice: 2500000, sellingPrice: 4500000, quantity: 3, minStock: 5, isActive: true },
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
          <h1 className="page-title">Products</h1>
          <p className="page-subtitle">Manage your product catalog</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <FiPlus /> Add Product
        </button>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="header-search" style={{ flex: 1, maxWidth: '400px' }}>
            <FiSearch />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <select className="form-control" style={{ width: 'auto' }}>
              <option>All Categories</option>
              <option>Electronics</option>
              <option>Furniture</option>
            </select>
          </div>
        </div>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>SKU</th>
                <th>Product</th>
                <th>Category</th>
                <th>Cost Price</th>
                <th>Selling Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--primary)' }}>{product.sku}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ 
                        width: '48px', 
                        height: '48px', 
                        borderRadius: 'var(--radius-sm)',
                        background: 'var(--bg-tertiary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <FiPackage style={{ color: 'var(--primary)' }} />
                      </div>
                      <span style={{ fontWeight: '500' }}>{product.name}</span>
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-secondary">{product.category.name}</span>
                  </td>
                  <td>{formatCurrency(product.costPrice)}</td>
                  <td style={{ fontWeight: '600', color: 'var(--success)' }}>{formatCurrency(product.sellingPrice)}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      {product.quantity <= product.minStock && (
                        <FiAlertTriangle style={{ color: 'var(--warning)' }} />
                      )}
                      <span style={{ 
                        fontWeight: '600', 
                        color: product.quantity <= product.minStock ? 'var(--warning)' : 'var(--text-primary)' 
                      }}>
                        {product.quantity}
                      </span>
                    </div>
                  </td>
                  <td>
                    <span className={`badge badge-${product.isActive ? 'success' : 'danger'}`}>
                      {product.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn btn-secondary btn-icon btn-sm"><FiEdit2 /></button>
                      <button className="btn btn-danger btn-icon btn-sm"><FiTrash2 /></button>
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
              <h3 className="modal-title">Add New Product</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Product Name</label>
                <input type="text" className="form-control" placeholder="Enter product name" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select className="form-control">
                    <option>Electronics</option>
                    <option>Furniture</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">SKU</label>
                  <input type="text" className="form-control" placeholder="Auto-generated" disabled />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Cost Price</label>
                  <input type="number" className="form-control" placeholder="0" />
                </div>
                <div className="form-group">
                  <label className="form-label">Selling Price</label>
                  <input type="number" className="form-control" placeholder="0" />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Initial Stock</label>
                  <input type="number" className="form-control" placeholder="0" />
                </div>
                <div className="form-group">
                  <label className="form-label">Min Stock</label>
                  <input type="number" className="form-control" placeholder="10" />
                </div>
                <div className="form-group">
                  <label className="form-label">Reorder Point</label>
                  <input type="number" className="form-control" placeholder="20" />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { toast.success('Product created!'); setShowModal(false); }}>
                Create Product
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
