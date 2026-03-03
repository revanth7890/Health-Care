import { useState } from 'react';
import './SupportGroups.css';

const SupportGroups = () => {
  const [joinedGroups, setJoinedGroups] = useState([1]);

  const groups = [
    { id: 1, name: 'Anxiety Support', members: 45, nextMeeting: '2024-01-16 6:00 PM', description: 'Share experiences and coping strategies for anxiety' },
    { id: 2, name: 'Depression Warriors', members: 38, nextMeeting: '2024-01-17 7:00 PM', description: 'Support group for those dealing with depression' },
    { id: 3, name: 'Stress Management', members: 52, nextMeeting: '2024-01-18 5:00 PM', description: 'Learn and practice stress reduction techniques' },
    { id: 4, name: 'LGBTQ+ Support', members: 29, nextMeeting: '2024-01-19 6:30 PM', description: 'Safe space for LGBTQ+ students' },
  ];

  const handleJoinGroup = (groupId) => {
    if (!joinedGroups.includes(groupId)) {
      setJoinedGroups([...joinedGroups, groupId]);
    }
  };

  const handleLeaveGroup = (groupId) => {
    setJoinedGroups(joinedGroups.filter(id => id !== groupId));
  };

  return (
    <div className="support-groups-page">
      <h1>Support Groups</h1>
      <p className="subtitle">Connect with peers who understand what you're going through</p>

      <div className="groups-grid">
        {groups.map(group => (
          <div key={group.id} className="group-card">
            <div className="group-header">
              <h3>{group.name}</h3>
              <span className="members-badge">👥 {group.members} members</span>
            </div>
            <p className="group-description">{group.description}</p>
            <p className="next-meeting">📅 Next Meeting: {group.nextMeeting}</p>
            {joinedGroups.includes(group.id) ? (
              <div className="joined-actions">
                <button className="btn-meeting">Join Meeting</button>
                <button 
                  className="btn-leave" 
                  onClick={() => handleLeaveGroup(group.id)}
                >
                  Leave Group
                </button>
              </div>
            ) : (
              <button 
                className="btn-join-group" 
                onClick={() => handleJoinGroup(group.id)}
              >
                Join Group
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SupportGroups;
