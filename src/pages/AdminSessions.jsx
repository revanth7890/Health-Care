import { useState } from 'react';
import './AdminSessions.css';

const AdminSessions = () => {
  const [sessions, setSessions] = useState([
    { id: 1, student: 'John Doe', therapist: 'Dr. Sarah Johnson', date: '2024-01-15', time: '10:00 AM', status: 'Scheduled' },
    { id: 2, student: 'Jane Smith', therapist: 'Dr. Michael Chen', date: '2024-01-16', time: '2:00 PM', status: 'Completed' },
    { id: 3, student: 'Anonymous', therapist: 'Dr. Emily Rodriguez', date: '2024-01-17', time: '4:00 PM', status: 'Scheduled' },
  ]);

  const handleCancelSession = (id) => {
    setSessions(sessions.map(s => 
      s.id === id ? {...s, status: 'Cancelled'} : s
    ));
  };

  const handleCompleteSession = (id) => {
    setSessions(sessions.map(s => 
      s.id === id ? {...s, status: 'Completed'} : s
    ));
  };

  return (
    <div className="admin-sessions-page">
      <h1>Manage Counseling Sessions</h1>

      <div className="sessions-stats">
        <div className="stat-card">
          <h3>{sessions.filter(s => s.status === 'Scheduled').length}</h3>
          <p>Scheduled</p>
        </div>
        <div className="stat-card">
          <h3>{sessions.filter(s => s.status === 'Completed').length}</h3>
          <p>Completed</p>
        </div>
        <div className="stat-card">
          <h3>{sessions.filter(s => s.status === 'Cancelled').length}</h3>
          <p>Cancelled</p>
        </div>
      </div>

      <div className="sessions-table">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Therapist</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {sessions.map(session => (
              <tr key={session.id}>
                <td>{session.student}</td>
                <td>{session.therapist}</td>
                <td>{session.date}</td>
                <td>{session.time}</td>
                <td>
                  <span className={`status-badge ${session.status.toLowerCase()}`}>
                    {session.status}
                  </span>
                </td>
                <td>
                  {session.status === 'Scheduled' && (
                    <>
                      <button 
                        className="btn-complete"
                        onClick={() => handleCompleteSession(session.id)}
                      >
                        Complete
                      </button>
                      <button 
                        className="btn-cancel"
                        onClick={() => handleCancelSession(session.id)}
                      >
                        Cancel
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminSessions;
