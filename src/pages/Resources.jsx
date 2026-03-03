import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Resources.css';

const Resources = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const navigate = useNavigate();

  const resources = [
    { id: 1, title: 'Managing Anxiety', category: 'articles', type: '📄 Article', description: 'Learn effective techniques to manage anxiety', link: '/article/1' },
    { id: 2, title: 'Meditation Guide', category: 'videos', type: '🎥 Video', description: '10-minute guided meditation for stress relief', link: '/video/1' },
    { id: 3, title: 'Sleep Better', category: 'articles', type: '📄 Article', description: 'Tips for improving sleep quality', link: '/article/2' },
    { id: 4, title: 'Breathing Exercises', category: 'videos', type: '🎥 Video', description: 'Simple breathing techniques for relaxation', link: '/video/2' },
    { id: 5, title: 'Depression Support', category: 'articles', type: '📄 Article', description: 'Understanding and coping with depression', link: '/article/3' },
    { id: 6, title: 'Mindfulness Practice', category: 'tools', type: '🛠️ Tool', description: 'Interactive mindfulness exercises', link: '/tools' },
    { id: 7, title: 'Yoga for Focus', category: 'videos', type: '🎥 Video', description: 'Gentle yoga sequence for mental clarity', link: '/video/3' },
    { id: 8, title: 'Mental Health Tools', category: 'tools', type: '🛠️ Tool', description: 'Mood tracker, anxiety test, and more', link: '/tools' },
  ];

  const filteredResources = activeCategory === 'all' 
    ? resources 
    : resources.filter(r => r.category === activeCategory);

  return (
    <div className="resources-page">
      <div className="resources-header">
        <h1>Mental Health Resources</h1>
        <p>Explore our collection of self-help materials</p>
      </div>

      <div className="category-filter">
        <button 
          className={activeCategory === 'all' ? 'active' : ''} 
          onClick={() => setActiveCategory('all')}
        >
          All
        </button>
        <button 
          className={activeCategory === 'articles' ? 'active' : ''} 
          onClick={() => setActiveCategory('articles')}
        >
          Articles
        </button>
        <button 
          className={activeCategory === 'videos' ? 'active' : ''} 
          onClick={() => setActiveCategory('videos')}
        >
          Videos
        </button>
        <button 
          className={activeCategory === 'tools' ? 'active' : ''} 
          onClick={() => setActiveCategory('tools')}
        >
          Tools
        </button>
      </div>

      <div className="resources-grid">
        {filteredResources.map(resource => (
          <div key={resource.id} className="resource-card">
            <span className="resource-type">{resource.type}</span>
            <h3>{resource.title}</h3>
            <p>{resource.description}</p>
            <button className="btn-view" onClick={() => navigate(resource.link)}>View Resource</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Resources;
