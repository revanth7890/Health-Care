import { useParams, useNavigate } from 'react-router-dom';
import './VideoDetail.css';

const VideoDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const videos = {
    1: {
      title: '10-Minute Guided Meditation for Stress Relief',
      instructor: 'Dr. Sarah Johnson',
      duration: '10:32',
      views: '12.5K',
      description: 'A calming guided meditation designed specifically for students dealing with academic stress. This practice will help you relax your mind and body.',
      transcript: `
        <p><strong>[0:00 - Introduction]</strong></p>
        <p>Welcome to this 10-minute guided meditation for stress relief. Find a comfortable seated position, either on a chair or on the floor. You can close your eyes or maintain a soft gaze downward.</p>

        <p><strong>[0:30 - Settling In]</strong></p>
        <p>Begin by taking three deep breaths. Inhale through your nose, filling your lungs completely... and exhale slowly through your mouth. With each exhale, feel yourself settling more deeply into this moment.</p>

        <p><strong>[1:30 - Body Scan]</strong></p>
        <p>Now, bring your awareness to your body. Notice where you're making contact with the surface beneath you. Feel the weight of your body being supported. Starting at the top of your head, slowly scan down through your body...</p>

        <p>Notice your forehead... relax any tension. Your jaw... let it soften. Your shoulders... allow them to drop away from your ears. Your chest... breathing naturally. Your belly... soft and relaxed.</p>

        <p><strong>[3:00 - Breath Awareness]</strong></p>
        <p>Bring your attention to your breath. Don't try to change it, just observe. Notice the cool air entering your nostrils... the slight pause at the top of the inhale... the warm air leaving your body on the exhale.</p>

        <p>If your mind wanders to thoughts about exams, assignments, or worries, that's completely normal. Simply acknowledge the thought and gently return your focus to your breath.</p>

        <p><strong>[5:00 - Visualization]</strong></p>
        <p>Now, imagine yourself in a peaceful place. Perhaps it's a quiet beach, a serene forest, or a cozy room. Engage all your senses. What do you see? What sounds do you hear? What can you smell? Allow yourself to fully experience this peaceful sanctuary.</p>

        <p><strong>[7:00 - Affirmations]</strong></p>
        <p>Silently repeat these affirmations to yourself:</p>
        <p>"I am capable of handling challenges."</p>
        <p>"I deserve peace and rest."</p>
        <p>"I am doing my best, and that is enough."</p>
        <p>"I release what I cannot control."</p>

        <p><strong>[8:30 - Gratitude]</strong></p>
        <p>Bring to mind three things you're grateful for today. They can be simple: a warm meal, a kind word from a friend, or the opportunity to learn. Hold these in your awareness with appreciation.</p>

        <p><strong>[9:30 - Closing]</strong></p>
        <p>Begin to deepen your breath. Wiggle your fingers and toes. When you're ready, slowly open your eyes. Take a moment before standing up. Carry this sense of calm with you throughout your day.</p>

        <p>Thank you for practicing with me today. Remember, you can return to this meditation whenever you need a moment of peace.</p>
      `,
      benefits: [
        'Reduces cortisol (stress hormone) levels',
        'Improves focus and concentration',
        'Enhances emotional regulation',
        'Promotes better sleep quality',
        'Lowers blood pressure and heart rate'
      ],
      tips: [
        'Practice at the same time daily for best results',
        'Use headphones for an immersive experience',
        'Find a quiet space where you won\'t be disturbed',
        'Don\'t worry if your mind wanders—it\'s normal',
        'Start with 5 minutes if 10 feels too long'
      ]
    },
    2: {
      title: 'Breathing Exercises for Anxiety Relief',
      instructor: 'Dr. Michael Chen',
      duration: '8:15',
      views: '8.2K',
      description: 'Learn powerful breathing techniques to calm your nervous system and reduce anxiety in moments of stress.',
      transcript: `
        <p><strong>[0:00 - Introduction]</strong></p>
        <p>Hello, I'm Dr. Michael Chen. Today, I'll teach you three evidence-based breathing techniques that can quickly reduce anxiety. These exercises activate your parasympathetic nervous system, triggering your body's natural relaxation response.</p>

        <p><strong>[0:45 - Technique 1: Box Breathing]</strong></p>
        <p>Also known as square breathing, this technique is used by Navy SEALs to stay calm under pressure. Here's how it works:</p>
        <p>Inhale through your nose for 4 counts... Hold your breath for 4 counts... Exhale through your mouth for 4 counts... Hold empty for 4 counts... Repeat.</p>
        <p>Let's practice together for 2 minutes. [Guided practice follows]</p>

        <p><strong>[3:00 - Technique 2: 4-7-8 Breathing]</strong></p>
        <p>This technique, developed by Dr. Andrew Weil, is particularly effective for falling asleep and managing acute anxiety.</p>
        <p>Place the tip of your tongue against the ridge behind your upper front teeth. Exhale completely through your mouth, making a whoosh sound. Close your mouth and inhale quietly through your nose for 4 counts. Hold your breath for 7 counts. Exhale completely through your mouth for 8 counts, making a whoosh sound.</p>
        <p>Let's do four cycles together. [Guided practice follows]</p>

        <p><strong>[5:30 - Technique 3: Diaphragmatic Breathing]</strong></p>
        <p>Also called belly breathing, this engages your diaphragm for deeper, more efficient breaths.</p>
        <p>Place one hand on your chest and one on your belly. Breathe in slowly through your nose, allowing your belly to rise while your chest remains relatively still. Exhale slowly through pursed lips, feeling your belly fall.</p>
        <p>Practice for 2 minutes. [Guided practice follows]</p>

        <p><strong>[7:30 - When to Use Each Technique]</strong></p>
        <p>Box Breathing: Before exams, presentations, or stressful situations</p>
        <p>4-7-8 Breathing: When trying to fall asleep or during panic attacks</p>
        <p>Diaphragmatic Breathing: Throughout the day for general stress management</p>

        <p><strong>[8:00 - Closing]</strong></p>
        <p>Practice these techniques daily, even when you're not anxious, to build the skill. With regular practice, you'll be able to activate your relaxation response quickly whenever you need it. Thank you for watching!</p>
      `,
      benefits: [
        'Immediate anxiety reduction',
        'Lowers heart rate and blood pressure',
        'Improves oxygen delivery to the brain',
        'Can be done anywhere, anytime',
        'No equipment needed'
      ],
      tips: [
        'Practice when calm to build the skill',
        'Use during study breaks',
        'Combine with meditation for enhanced effects',
        'Set reminders to practice throughout the day',
        'Track your progress in a journal'
      ]
    },
    3: {
      title: 'Yoga for Mental Clarity and Focus',
      instructor: 'Dr. Emily Rodriguez',
      duration: '15:20',
      views: '15.8K',
      description: 'A gentle yoga sequence designed to clear mental fog, improve concentration, and boost energy levels for studying.',
      transcript: `
        <p><strong>[0:00 - Introduction]</strong></p>
        <p>Welcome! This 15-minute yoga practice is designed specifically for students who need to improve focus and mental clarity. You'll need a yoga mat or comfortable surface. Let's begin.</p>

        <p><strong>[1:00 - Warm-Up: Seated Breathing]</strong></p>
        <p>Sit comfortably in a cross-legged position. Lengthen your spine. Take 5 deep breaths, focusing on expanding your ribcage in all directions.</p>

        <p><strong>[2:00 - Neck Rolls]</strong></p>
        <p>Gently drop your right ear toward your right shoulder. Roll your head forward, chin to chest, then to the left shoulder. Reverse direction. This releases tension from hours of studying.</p>

        <p><strong>[3:00 - Cat-Cow Pose]</strong></p>
        <p>Come to hands and knees. Inhale, drop your belly, lift your gaze—Cow Pose. Exhale, round your spine, tuck your chin—Cat Pose. Flow between these for 1 minute. This warms up your spine and improves circulation.</p>

        <p><strong>[4:30 - Downward Facing Dog]</strong></p>
        <p>From hands and knees, tuck your toes and lift your hips up and back. Pedal your feet, bending one knee then the other. This inversion increases blood flow to the brain, enhancing mental clarity.</p>

        <p><strong>[6:00 - Warrior II]</strong></p>
        <p>Step your right foot forward between your hands. Rise up, extending arms parallel to the floor. Gaze over your front hand. Hold for 5 breaths. This builds strength and focus. Repeat on the left side.</p>

        <p><strong>[8:30 - Tree Pose]</strong></p>
        <p>Stand on your right leg, place your left foot on your inner right thigh or calf (never on the knee). Bring hands to prayer position at your heart. This balance pose improves concentration. Hold for 5 breaths each side.</p>

        <p><strong>[10:30 - Seated Forward Fold]</strong></p>
        <p>Sit with legs extended. Inhale, lengthen your spine. Exhale, fold forward from your hips. This calming pose reduces stress and anxiety.</p>

        <p><strong>[12:00 - Supine Twist]</strong></p>
        <p>Lie on your back. Hug your right knee to your chest, then guide it across your body to the left. Extend your right arm. This releases tension in your spine and promotes relaxation.</p>

        <p><strong>[13:30 - Savasana (Final Relaxation)]</strong></p>
        <p>Lie flat on your back, arms by your sides, palms up. Close your eyes. Allow your body to be completely supported by the ground. Rest here for 2 minutes, integrating the benefits of your practice.</p>

        <p><strong>[15:00 - Closing]</strong></p>
        <p>Slowly deepen your breath. Wiggle your fingers and toes. Roll to your right side, then press yourself up to seated. Bring your hands to prayer position at your heart. Thank yourself for taking this time for your well-being. Namaste.</p>
      `,
      benefits: [
        'Increases blood flow to the brain',
        'Reduces mental fatigue',
        'Improves posture from sitting',
        'Enhances concentration and memory',
        'Releases physical tension from stress'
      ],
      tips: [
        'Practice before study sessions for best results',
        'Wear comfortable, stretchy clothing',
        'Don\'t force any poses—work within your limits',
        'Focus on your breath throughout',
        'Practice on an empty stomach or 2 hours after eating'
      ]
    }
  };

  const video = videos[id] || videos[1];

  return (
    <div className="video-detail-page">
      <button className="btn-back" onClick={() => navigate('/resources')}>
        ← Back to Resources
      </button>

      <div className="video-container">
        <div className="video-player">
          <div className="video-placeholder">
            <div className="play-button">▶</div>
            <p>Video Player</p>
            <p className="video-duration">{video.duration}</p>
          </div>
        </div>

        <div className="video-info">
          <h1>{video.title}</h1>
          <div className="video-meta">
            <span>👤 {video.instructor}</span>
            <span>⏱ {video.duration}</span>
            <span>👁 {video.views} views</span>
          </div>
          <p className="video-description">{video.description}</p>
        </div>

        <div className="video-tabs">
          <button className="tab active">📝 Transcript</button>
          <button className="tab">✨ Benefits</button>
          <button className="tab">💡 Tips</button>
        </div>

        <div className="tab-content">
          <div className="transcript" dangerouslySetInnerHTML={{ __html: video.transcript }} />
        </div>

        <div className="benefits-section">
          <h3>Benefits of This Practice</h3>
          <ul>
            {video.benefits.map((benefit, index) => (
              <li key={index}>✓ {benefit}</li>
            ))}
          </ul>
        </div>

        <div className="tips-section">
          <h3>Tips for Success</h3>
          <ul>
            {video.tips.map((tip, index) => (
              <li key={index}>💡 {tip}</li>
            ))}
          </ul>
        </div>
      </div>

      <aside className="video-sidebar">
        <h3>More Videos</h3>
        <div className="video-card">
          <div className="video-thumb">🎥</div>
          <div>
            <p className="video-title">Morning Meditation</p>
            <p className="video-time">5:30</p>
          </div>
        </div>
        <div className="video-card">
          <div className="video-thumb">🎥</div>
          <div>
            <p className="video-title">Sleep Hypnosis</p>
            <p className="video-time">20:00</p>
          </div>
        </div>
        <div className="video-card">
          <div className="video-thumb">🎥</div>
          <div>
            <p className="video-title">Stress Relief Stretches</p>
            <p className="video-time">12:15</p>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default VideoDetail;
