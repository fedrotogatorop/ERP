import { useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiTag } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

const Categories = () => {
  const [showModal, setShowModal] = useState(false);

  const categories = [
    { _id: '1', name: 'Electronics', slug: 'electronics', productCount: 45, isActive: true },
    { _id: '2', name: 'Furniture', slug: 'furniture', productCount: 23, isActive: true },
    { _id: '3', name: 'Office Supplies', slug: 'office-supplies', productCount: 67, isActive: true },
    { _id: '4', name: 'Software', slug: 'software', productCount: 12, isActive: true },
    { _id: '5', name: 'Services', slug: 'services', productCount: 8, isActive: false },
  ];

  return (
    <div className="animate-fadeIn">
      <div className="page-header">
        <div>
          <h1 className="page-title">Categories</h1>
          <p className="page-subtitle">Organize products into categories</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <FiPlus /> Add Category
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {categories.map((category, index) => (
          <div key={category._id} className={`card animate-slideUp stagger-${(index % 5) + 1}`}>
            <div className="card-body">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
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
                    <FiTag size={24} style={{ color: 'var(--primary)' }} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '600' }}>{category.name}</h3>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                      /{category.slug}
                    </span>
                  </div>
                </div>
                <span className={`badge ${category.isActive ? 'badge-success' : 'badge-danger'}`}>
                  {category.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>
              <div style={{ 
                padding: '1rem', 
                background: 'var(--bg-glass)', 
                borderRadius: 'var(--radius-sm)',
                textAlign: 'center' 
              }}>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--primary)' }}>
                  {category.productCount}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Products</div>
              </div>
            </div>
            <div className="card-footer" style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
              <button className="btn btn-secondary btn-sm"><FiEdit2 /> Edit</button>
              <button className="btn btn-danger btn-sm"><FiTrash2 /> Delete</button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Add New Category</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Category Name</label>
                <input type="text" className="form-control" placeholder="Enter category name" />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-control" placeholder="Enter description"></textarea>
              </div>
              <div className="form-group">
                <label className="form-label">Parent Category</label>
                <select className="form-control">
                  <option>None (Top Level)</option>
                  <option>Electronics</option>
                  <option>Furniture</option>
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { toast.success('Category created!'); setShowModal(false); }}>
                Create Category
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Categories;
