import { useState } from 'react';
import './Forum.css';

const Forum = () => {
  const [posts, setPosts] = useState([
    { id: 1, author: 'Anonymous', title: 'Dealing with exam stress', content: 'Anyone have tips for managing stress during finals?', replies: 5, time: '2 hours ago' },
    { id: 2, author: 'Student123', title: 'Feeling overwhelmed', content: 'Just need to share that I\'m feeling overwhelmed lately...', replies: 8, time: '5 hours ago' },
    { id: 3, author: 'Anonymous', title: 'Sleep problems', content: 'Can\'t seem to get good sleep. Any advice?', replies: 3, time: '1 day ago' },
  ]);

  const [showNewPost, setShowNewPost] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', content: '', anonymous: true });

  const handleSubmitPost = (e) => {
    e.preventDefault();
    const post = {
      id: posts.length + 1,
      author: newPost.anonymous ? 'Anonymous' : 'You',
      title: newPost.title,
      content: newPost.content,
      replies: 0,
      time: 'Just now'
    };
    setPosts([post, ...posts]);
    setNewPost({ title: '', content: '', anonymous: true });
    setShowNewPost(false);
  };

  return (
    <div className="forum-page">
      <div className="forum-header">
        <h1>Community Forum</h1>
        <button className="btn-new-post" onClick={() => setShowNewPost(true)}>
          + New Post
        </button>
      </div>

      <div className="forum-posts">
        {posts.map(post => (
          <div key={post.id} className="post-card">
            <div className="post-header">
              <span className="post-author">👤 {post.author}</span>
              <span className="post-time">{post.time}</span>
            </div>
            <h3>{post.title}</h3>
            <p>{post.content}</p>
            <div className="post-footer">
              <span>💬 {post.replies} replies</span>
              <button className="btn-reply">Reply</button>
            </div>
          </div>
        ))}
      </div>

      {showNewPost && (
        <div className="modal-overlay" onClick={() => setShowNewPost(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Create New Post</h2>
            <form onSubmit={handleSubmitPost}>
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  value={newPost.title}
                  onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Content</label>
                <textarea
                  value={newPost.content}
                  onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                  rows="5"
                  required
                />
              </div>
              <div className="form-group checkbox">
                <label>
                  <input
                    type="checkbox"
                    checked={newPost.anonymous}
                    onChange={(e) => setNewPost({...newPost, anonymous: e.target.checked})}
                  />
                  Post anonymously
                </label>
              </div>
              <button type="submit" className="btn-submit-post">Post</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Forum;
