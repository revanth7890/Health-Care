import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ToolsPage.css';

const ToolsPage = () => {
  const navigate = useNavigate();
  const [activeTool, setActiveTool] = useState('mood-tracker');

  // Mood Tracker State
  const [mood, setMood] = useState('');
  const [moodNote, setMoodNote] = useState('');
  const [moodHistory, setMoodHistory] = useState([]);

  // Anxiety Assessment State
  const [anxietyScore, setAnxietyScore] = useState(0);
  const [anxietyAnswers, setAnxietyAnswers] = useState({});

  // Gratitude Journal State
  const [gratitudeEntries, setGratitudeEntries] = useState([]);
  const [gratitudeText, setGratitudeText] = useState('');

  // Breathing Timer State
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathPhase, setBreathPhase] = useState('Inhale');

  const anxietyQuestions = [
    'Feeling nervous, anxious, or on edge',
    'Not being able to stop or control worrying',
    'Worrying too much about different things',
    'Trouble relaxing',
    'Being so restless that it\'s hard to sit still',
    'Becoming easily annoyed or irritable',
    'Feeling afraid as if something awful might happen'
  ];

  const handleMoodSubmit = () => {
    if (mood) {
      const entry = {
        mood,
        note: moodNote,
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString()
      };
      setMoodHistory([entry, ...moodHistory]);
      setMood('');
      setMoodNote('');
    }
  };

  const handleAnxietyAnswer = (questionIndex, value) => {
    const newAnswers = { ...anxietyAnswers, [questionIndex]: value };
    setAnxietyAnswers(newAnswers);
    const total = Object.values(newAnswers).reduce((sum, val) => sum + val, 0);
    setAnxietyScore(total);
  };

  const getAnxietyLevel = () => {
    if (anxietyScore <= 4) return { level: 'Minimal', color: '#28a745', advice: 'Your anxiety levels are minimal. Continue your healthy habits!' };
    if (anxietyScore <= 9) return { level: 'Mild', color: '#ffc107', advice: 'Mild anxiety detected. Try relaxation techniques and regular exercise.' };
    if (anxietyScore <= 14) return { level: 'Moderate', color: '#fd7e14', advice: 'Moderate anxiety. Consider speaking with a counselor.' };
    return { level: 'Severe', color: '#dc3545', advice: 'Severe anxiety detected. Please reach out to a mental health professional.' };
  };

  const handleGratitudeSubmit = () => {
    if (gratitudeText.trim()) {
      const entry = {
        text: gratitudeText,
        date: new Date().toLocaleDateString()
      };
      setGratitudeEntries([entry, ...gratitudeEntries]);
      setGratitudeText('');
    }
  };

  const startBreathingExercise = () => {
    setBreathingActive(true);
    let phase = 0;
    const phases = ['Inhale (4s)', 'Hold (4s)', 'Exhale (4s)', 'Hold (4s)'];
    
    const interval = setInterval(() => {
      phase = (phase + 1) % 4;
      setBreathPhase(phases[phase]);
    }, 4000);

    setTimeout(() => {
      clearInterval(interval);
      setBreathingActive(false);
      setBreathPhase('Complete!');
    }, 60000); // 1 minute
  };

  return (
    <div className="tools-page">
      <button className="btn-back" onClick={() => navigate('/resources')}>
        ← Back to Resources
      </button>

      <h1>Interactive Mental Health Tools</h1>
      <p className="subtitle">Evidence-based tools to support your mental well-being</p>

      <div className="tools-container">
        <div className="tools-sidebar">
          <button 
            className={activeTool === 'mood-tracker' ? 'tool-btn active' : 'tool-btn'}
            onClick={() => setActiveTool('mood-tracker')}
          >
            😊 Mood Tracker
          </button>
          <button 
            className={activeTool === 'anxiety-test' ? 'tool-btn active' : 'tool-btn'}
            onClick={() => setActiveTool('anxiety-test')}
          >
            📊 Anxiety Assessment
          </button>
          <button 
            className={activeTool === 'gratitude' ? 'tool-btn active' : 'tool-btn'}
            onClick={() => setActiveTool('gratitude')}
          >
            📝 Gratitude Journal
          </button>
          <button 
            className={activeTool === 'breathing' ? 'tool-btn active' : 'tool-btn'}
            onClick={() => setActiveTool('breathing')}
          >
            🫁 Breathing Timer
          </button>
        </div>

        <div className="tool-content">
          {activeTool === 'mood-tracker' && (
            <div className="mood-tracker">
              <h2>Daily Mood Tracker</h2>
              <p>Track your emotional state to identify patterns and triggers</p>

              <div className="mood-selector">
                <h3>How are you feeling today?</h3>
                <div className="mood-options">
                  {[
                    { emoji: '😄', label: 'Great', value: 'great' },
                    { emoji: '🙂', label: 'Good', value: 'good' },
                    { emoji: '😐', label: 'Okay', value: 'okay' },
                    { emoji: '😔', label: 'Low', value: 'low' },
                    { emoji: '😢', label: 'Sad', value: 'sad' }
                  ].map(m => (
                    <button
                      key={m.value}
                      className={mood === m.value ? 'mood-btn active' : 'mood-btn'}
                      onClick={() => setMood(m.value)}
                    >
                      <span className="mood-emoji">{m.emoji}</span>
                      <span>{m.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mood-note">
                <label>Add a note (optional)</label>
                <textarea
                  value={moodNote}
                  onChange={(e) => setMoodNote(e.target.value)}
                  placeholder="What's influencing your mood today?"
                  rows="3"
                />
              </div>

              <button className="btn-submit" onClick={handleMoodSubmit}>
                Save Mood Entry
              </button>

              {moodHistory.length > 0 && (
                <div className="mood-history">
                  <h3>Recent Entries</h3>
                  {moodHistory.slice(0, 5).map((entry, index) => (
                    <div key={index} className="mood-entry">
                      <div className="entry-header">
                        <span className="entry-date">{entry.date} at {entry.time}</span>
                        <span className="entry-mood">{entry.mood}</span>
                      </div>
                      {entry.note && <p className="entry-note">{entry.note}</p>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTool === 'anxiety-test' && (
            <div className="anxiety-test">
              <h2>GAD-7 Anxiety Assessment</h2>
              <p>Over the last 2 weeks, how often have you been bothered by the following?</p>
              <p className="scale-info">0 = Not at all | 1 = Several days | 2 = More than half the days | 3 = Nearly every day</p>

              <div className="questions">
                {anxietyQuestions.map((question, index) => (
                  <div key={index} className="question">
                    <p>{index + 1}. {question}</p>
                    <div className="answer-options">
                      {[0, 1, 2, 3].map(value => (
                        <button
                          key={value}
                          className={anxietyAnswers[index] === value ? 'answer-btn active' : 'answer-btn'}
                          onClick={() => handleAnxietyAnswer(index, value)}
                        >
                          {value}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {Object.keys(anxietyAnswers).length === anxietyQuestions.length && (
                <div className="anxiety-result" style={{ borderColor: getAnxietyLevel().color }}>
                  <h3>Your Score: {anxietyScore}/21</h3>
                  <p className="anxiety-level" style={{ color: getAnxietyLevel().color }}>
                    {getAnxietyLevel().level} Anxiety
                  </p>
                  <p>{getAnxietyLevel().advice}</p>
                  <button className="btn-action" onClick={() => navigate('/therapy')}>
                    Schedule a Session
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTool === 'gratitude' && (
            <div className="gratitude-journal">
              <h2>Gratitude Journal</h2>
              <p>Research shows that practicing gratitude improves mental health and well-being</p>

              <div className="gratitude-input">
                <label>What are you grateful for today?</label>
                <textarea
                  value={gratitudeText}
                  onChange={(e) => setGratitudeText(e.target.value)}
                  placeholder="I'm grateful for..."
                  rows="4"
                />
                <button className="btn-submit" onClick={handleGratitudeSubmit}>
                  Add Entry
                </button>
              </div>

              {gratitudeEntries.length > 0 && (
                <div className="gratitude-entries">
                  <h3>Your Gratitude Log</h3>
                  {gratitudeEntries.map((entry, index) => (
                    <div key={index} className="gratitude-card">
                      <p className="gratitude-date">{entry.date}</p>
                      <p className="gratitude-text">{entry.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTool === 'breathing' && (
            <div className="breathing-timer">
              <h2>Box Breathing Exercise</h2>
              <p>A powerful technique to calm your nervous system</p>

              <div className="breathing-visual">
                <div className={breathingActive ? 'breathing-circle active' : 'breathing-circle'}>
                  <span className="breath-phase">{breathPhase}</span>
                </div>
              </div>

              <div className="breathing-instructions">
                <h3>How it works:</h3>
                <ol>
                  <li>Inhale through your nose for 4 seconds</li>
                  <li>Hold your breath for 4 seconds</li>
                  <li>Exhale through your mouth for 4 seconds</li>
                  <li>Hold empty for 4 seconds</li>
                  <li>Repeat for 1 minute</li>
                </ol>
              </div>

              <button 
                className="btn-start" 
                onClick={startBreathingExercise}
                disabled={breathingActive}
              >
                {breathingActive ? 'In Progress...' : 'Start Exercise'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ToolsPage;
