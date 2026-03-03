import { useState } from 'react';
import './Therapy.css';

const Therapy = () => {
  const [showBooking, setShowBooking] = useState(false);
  const [selectedTherapist, setSelectedTherapist] = useState(null);

  const therapists = [
    { id: 1, name: 'Dr. Sarah Johnson', specialty: 'Anxiety & Depression', available: 'Mon, Wed, Fri' },
    { id: 2, name: 'Dr. Michael Chen', specialty: 'Stress Management', available: 'Tue, Thu, Sat' },
    { id: 3, name: 'Dr. Emily Rodriguez', specialty: 'Relationship Issues', available: 'Mon, Tue, Thu' },
  ];

  const upcomingSessions = [
    { id: 1, therapist: 'Dr. Sarah Johnson', date: '2024-01-15', time: '10:00 AM', type: 'Video Call' },
  ];

  const handleBookSession = (therapist) => {
    setSelectedTherapist(therapist);
    setShowBooking(true);
  };

  return (
    <div className="therapy-page">
      <h1>Virtual Therapy Sessions</h1>

      <section className="upcoming-sessions">
        <h2>Upcoming Sessions</h2>
        {upcomingSessions.length > 0 ? (
          <div className="sessions-list">
            {upcomingSessions.map(session => (
              <div key={session.id} className="session-card">
                <h3>{session.therapist}</h3>
                <p>📅 {session.date} at {session.time}</p>
                <p>💻 {session.type}</p>
                <button className="btn-join">Join Session</button>
              </div>
            ))}
          </div>
        ) : (
          <p>No upcoming sessions</p>
        )}
      </section>

      <section className="therapists-section">
        <h2>Available Therapists</h2>
        <div className="therapists-grid">
          {therapists.map(therapist => (
            <div key={therapist.id} className="therapist-card">
              <div className="therapist-avatar">👨‍⚕️</div>
              <h3>{therapist.name}</h3>
              <p className="specialty">{therapist.specialty}</p>
              <p className="available">Available: {therapist.available}</p>
              <button 
                className="btn-book" 
                onClick={() => handleBookSession(therapist)}
              >
                Book Session
              </button>
            </div>
          ))}
        </div>
      </section>

      {showBooking && (
        <div className="modal-overlay" onClick={() => setShowBooking(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Book Session with {selectedTherapist?.name}</h2>
            <form onSubmit={(e) => { e.preventDefault(); setShowBooking(false); }}>
              <div className="form-group">
                <label>Select Date</label>
                <input type="date" required />
              </div>
              <div className="form-group">
                <label>Select Time</label>
                <select required>
                  <option>10:00 AM</option>
                  <option>2:00 PM</option>
                  <option>4:00 PM</option>
                </select>
              </div>
              <div className="form-group">
                <label>Session Type</label>
                <select required>
                  <option>Video Call</option>
                  <option>Phone Call</option>
                </select>
              </div>
              <button type="submit" className="btn-confirm">Confirm Booking</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Therapy;
