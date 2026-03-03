import { useParams, useNavigate } from 'react-router-dom';
import './ArticleDetail.css';

const ArticleDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const articles = {
    1: {
      title: 'Managing Anxiety: A Comprehensive Guide',
      author: 'Dr. Sarah Johnson',
      date: 'January 10, 2024',
      readTime: '8 min read',
      content: `
        <h2>Understanding Anxiety</h2>
        <p>Anxiety is a natural response to stress, but when it becomes overwhelming, it can interfere with daily life. As a student, you may experience anxiety related to exams, social situations, or future uncertainties.</p>
        
        <h2>Common Symptoms</h2>
        <ul>
          <li>Excessive worry or fear</li>
          <li>Restlessness or feeling on edge</li>
          <li>Difficulty concentrating</li>
          <li>Sleep disturbances</li>
          <li>Physical symptoms (rapid heartbeat, sweating)</li>
        </ul>

        <h2>Effective Coping Strategies</h2>
        
        <h3>1. Deep Breathing Exercises</h3>
        <p>Practice the 4-7-8 technique: Inhale for 4 counts, hold for 7, exhale for 8. This activates your parasympathetic nervous system, promoting relaxation.</p>

        <h3>2. Progressive Muscle Relaxation</h3>
        <p>Systematically tense and relax different muscle groups. Start with your toes and work up to your head, holding tension for 5 seconds before releasing.</p>

        <h3>3. Cognitive Restructuring</h3>
        <p>Challenge negative thoughts by asking: Is this thought realistic? What evidence supports or contradicts it? What would I tell a friend in this situation?</p>

        <h3>4. Establish a Routine</h3>
        <p>Maintain regular sleep schedules, exercise routines, and meal times. Consistency provides a sense of control and predictability.</p>

        <h3>5. Limit Caffeine and Alcohol</h3>
        <p>Both substances can exacerbate anxiety symptoms. Consider reducing intake, especially during stressful periods.</p>

        <h2>When to Seek Professional Help</h2>
        <p>If anxiety persists for more than two weeks, interferes with daily activities, or causes significant distress, consider reaching out to a mental health professional. Our platform offers virtual therapy sessions with licensed counselors.</p>

        <h2>Campus Resources</h2>
        <p>Most universities offer free counseling services. Don't hesitate to use these resources—they're included in your tuition and completely confidential.</p>

        <div class="callout">
          <strong>Remember:</strong> Seeking help is a sign of strength, not weakness. You deserve support.
        </div>
      `
    },
    2: {
      title: 'Sleep Better: The Student\'s Guide to Quality Rest',
      author: 'Dr. Michael Chen',
      date: 'January 8, 2024',
      readTime: '6 min read',
      content: `
        <h2>Why Sleep Matters for Students</h2>
        <p>Sleep is crucial for memory consolidation, learning, and emotional regulation. Students who get adequate sleep perform better academically and have improved mental health.</p>

        <h2>The Science of Sleep</h2>
        <p>During sleep, your brain processes information from the day, consolidates memories, and clears out toxins. REM sleep is particularly important for learning and creativity.</p>

        <h2>Common Sleep Disruptors</h2>
        <ul>
          <li>Late-night studying and irregular schedules</li>
          <li>Screen time before bed (blue light exposure)</li>
          <li>Caffeine consumption after 2 PM</li>
          <li>Stress and anxiety about academics</li>
          <li>Noisy dorm environments</li>
        </ul>

        <h2>Sleep Hygiene Tips</h2>

        <h3>1. Maintain a Consistent Schedule</h3>
        <p>Go to bed and wake up at the same time every day, even on weekends. This regulates your circadian rhythm.</p>

        <h3>2. Create a Bedtime Routine</h3>
        <p>Develop a 30-minute wind-down routine: dim lights, read a book, practice gentle stretching, or listen to calming music.</p>

        <h3>3. Optimize Your Sleep Environment</h3>
        <ul>
          <li>Keep room temperature between 60-67°F (15-19°C)</li>
          <li>Use blackout curtains or an eye mask</li>
          <li>Consider white noise or earplugs for noisy dorms</li>
          <li>Invest in comfortable bedding</li>
        </ul>

        <h3>4. Limit Screen Time</h3>
        <p>Avoid screens 1 hour before bed. If necessary, use blue light filters or night mode on devices.</p>

        <h3>5. Watch Your Diet</h3>
        <p>Avoid heavy meals 3 hours before bed. If hungry, opt for light snacks like bananas, almonds, or chamomile tea.</p>

        <h2>Power Napping Strategy</h2>
        <p>If you need a nap, keep it to 20-30 minutes before 3 PM. Longer naps can interfere with nighttime sleep.</p>

        <h2>When Sleep Problems Persist</h2>
        <p>If you've tried these strategies for 2-3 weeks without improvement, consult a healthcare provider. You may have an underlying sleep disorder.</p>

        <div class="callout">
          <strong>Quick Tip:</strong> The 10-3-2-1-0 rule: No caffeine 10 hours before bed, no food/alcohol 3 hours before, no work 2 hours before, no screens 1 hour before, zero times hitting snooze.
        </div>
      `
    },
    3: {
      title: 'Understanding and Coping with Depression',
      author: 'Dr. Emily Rodriguez',
      date: 'January 5, 2024',
      readTime: '10 min read',
      content: `
        <h2>What is Depression?</h2>
        <p>Depression is more than feeling sad—it's a serious mental health condition that affects how you think, feel, and function. It's common among college students, affecting approximately 1 in 3 students.</p>

        <h2>Recognizing the Signs</h2>
        <ul>
          <li>Persistent sadness or empty mood</li>
          <li>Loss of interest in activities you once enjoyed</li>
          <li>Changes in appetite or weight</li>
          <li>Sleep disturbances (insomnia or oversleeping)</li>
          <li>Fatigue and lack of energy</li>
          <li>Difficulty concentrating or making decisions</li>
          <li>Feelings of worthlessness or guilt</li>
          <li>Thoughts of death or suicide</li>
        </ul>

        <h2>Types of Depression</h2>

        <h3>Major Depressive Disorder</h3>
        <p>Characterized by severe symptoms that interfere with daily life for at least two weeks.</p>

        <h3>Persistent Depressive Disorder</h3>
        <p>A chronic form lasting two years or more with less severe but long-lasting symptoms.</p>

        <h3>Seasonal Affective Disorder (SAD)</h3>
        <p>Depression that occurs during specific seasons, typically winter months with less sunlight.</p>

        <h2>Evidence-Based Coping Strategies</h2>

        <h3>1. Behavioral Activation</h3>
        <p>Schedule pleasant activities daily, even when you don't feel like it. Start small: a 5-minute walk, calling a friend, or listening to favorite music.</p>

        <h3>2. Social Connection</h3>
        <p>Isolation worsens depression. Reach out to friends, join study groups, or participate in campus activities. Even brief interactions help.</p>

        <h3>3. Physical Exercise</h3>
        <p>Exercise releases endorphins and has antidepressant effects. Aim for 30 minutes of moderate activity most days. Even a short walk counts.</p>

        <h3>4. Mindfulness and Meditation</h3>
        <p>Practice present-moment awareness. Apps like Headspace or Calm offer guided meditations specifically for depression.</p>

        <h3>5. Healthy Lifestyle Habits</h3>
        <ul>
          <li>Maintain regular sleep schedule</li>
          <li>Eat nutritious meals</li>
          <li>Limit alcohol (it's a depressant)</li>
          <li>Get sunlight exposure daily</li>
        </ul>

        <h2>Professional Treatment Options</h2>

        <h3>Therapy</h3>
        <p>Cognitive Behavioral Therapy (CBT) and Interpersonal Therapy (IPT) are highly effective for depression. Our platform offers virtual sessions with licensed therapists.</p>

        <h3>Medication</h3>
        <p>Antidepressants can be helpful, especially for moderate to severe depression. Consult with a psychiatrist or your campus health center.</p>

        <h2>Crisis Resources</h2>
        <p>If you're having thoughts of suicide, reach out immediately:</p>
        <ul>
          <li>National Suicide Prevention Lifeline: 1-800-273-8255</li>
          <li>Crisis Text Line: Text HOME to 741741</li>
          <li>Campus Security/Emergency: 911</li>
        </ul>

        <div class="callout emergency">
          <strong>Important:</strong> Depression is treatable. With proper support and treatment, most people recover. You are not alone, and help is available.
        </div>
      `
    }
  };

  const article = articles[id] || articles[1];

  return (
    <div className="article-detail-page">
      <button className="btn-back" onClick={() => navigate('/resources')}>
        ← Back to Resources
      </button>
      
      <article className="article-content">
        <header className="article-header">
          <h1>{article.title}</h1>
          <div className="article-meta">
            <span className="author">By {article.author}</span>
            <span className="date">{article.date}</span>
            <span className="read-time">⏱ {article.readTime}</span>
          </div>
        </header>

        <div className="article-body" dangerouslySetInnerHTML={{ __html: article.content }} />

        <footer className="article-footer">
          <div className="helpful-section">
            <p>Was this article helpful?</p>
            <button className="btn-feedback">👍 Yes</button>
            <button className="btn-feedback">👎 No</button>
          </div>
          <div className="share-section">
            <p>Share this article:</p>
            <button className="btn-share">📧 Email</button>
            <button className="btn-share">🔗 Copy Link</button>
          </div>
        </footer>
      </article>

      <aside className="related-resources">
        <h3>Related Resources</h3>
        <div className="related-card">
          <span>🎥</span>
          <p>Guided Meditation for Anxiety</p>
        </div>
        <div className="related-card">
          <span>🛠️</span>
          <p>Mood Tracker Tool</p>
        </div>
        <div className="related-card">
          <span>📄</span>
          <p>Stress Management Techniques</p>
        </div>
      </aside>
    </div>
  );
};

export default ArticleDetail;
