import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Resources from './pages/Resources';
import ArticleDetail from './pages/ArticleDetail';
import VideoDetail from './pages/VideoDetail';
import ToolsPage from './pages/ToolsPage';
import Therapy from './pages/Therapy';
import SupportGroups from './pages/SupportGroups';
import Forum from './pages/Forum';
import AdminResources from './pages/AdminResources';
import AdminSessions from './pages/AdminSessions';
import './App.css';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, isAdmin } = useAuth();
  
  if (!user) return <Navigate to="/login" />;
  if (adminOnly && !isAdmin) return <Navigate to="/" />;
  
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/article/:id" element={<ArticleDetail />} />
            <Route path="/video/:id" element={<VideoDetail />} />
            <Route path="/tools" element={<ToolsPage />} />
            <Route path="/therapy" element={<ProtectedRoute><Therapy /></ProtectedRoute>} />
            <Route path="/support-groups" element={<ProtectedRoute><SupportGroups /></ProtectedRoute>} />
            <Route path="/forum" element={<ProtectedRoute><Forum /></ProtectedRoute>} />
            <Route path="/admin/resources" element={<ProtectedRoute adminOnly><AdminResources /></ProtectedRoute>} />
            <Route path="/admin/sessions" element={<ProtectedRoute adminOnly><AdminSessions /></ProtectedRoute>} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
