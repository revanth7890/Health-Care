import { useState } from 'react';
import './AdminResources.css';

const AdminResources = () => {
  const [resources, setResources] = useState([
    { id: 1, title: 'Managing Anxiety', category: 'articles', status: 'Published' },
    { id: 2, title: 'Meditation Guide', category: 'videos', status: 'Published' },
    { id: 3, title: 'Sleep Better', category: 'articles', status: 'Draft' },
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newResource, setNewResource] = useState({ title: '', category: 'articles', content: '' });

  const handleAddResource = (e) => {
    e.preventDefault();
    const resource = {
      id: resources.length + 1,
      ...newResource,
      status: 'Published'
    };
    setResources([...resources, resource]);
    setNewResource({ title: '', category: 'articles', content: '' });
    setShowAddForm(false);
  };

  const handleDeleteResource = (id) => {
    setResources(resources.filter(r => r.id !== id));
  };

  return (
    <div className="admin-resources-page">
      <div className="admin-header">
        <h1>Manage Resources</h1>
        <button className="btn-add" onClick={() => setShowAddForm(true)}>
          + Add Resource
        </button>
      </div>

      <div className="resources-table">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {resources.map(resource => (
              <tr key={resource.id}>
                <td>{resource.title}</td>
                <td>{resource.category}</td>
                <td>
                  <span className={`status-badge ${resource.status.toLowerCase()}`}>
                    {resource.status}
                  </span>
                </td>
                <td>
                  <button className="btn-edit">Edit</button>
                  <button 
                    className="btn-delete" 
                    onClick={() => handleDeleteResource(resource.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAddForm && (
        <div className="modal-overlay" onClick={() => setShowAddForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Add New Resource</h2>
            <form onSubmit={handleAddResource}>
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  value={newResource.title}
                  onChange={(e) => setNewResource({...newResource, title: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select
                  value={newResource.category}
                  onChange={(e) => setNewResource({...newResource, category: e.target.value})}
                >
                  <option value="articles">Article</option>
                  <option value="videos">Video</option>
                  <option value="tools">Tool</option>
                </select>
              </div>
              <div className="form-group">
                <label>Content/Description</label>
                <textarea
                  value={newResource.content}
                  onChange={(e) => setNewResource({...newResource, content: e.target.value})}
                  rows="5"
                  required
                />
              </div>
              <button type="submit" className="btn-submit">Add Resource</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminResources;
