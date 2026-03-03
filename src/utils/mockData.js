// Mock data for the application
// In production, this would be replaced with API calls

export const mockTherapists = [
  { id: 1, name: 'Dr. Sarah Johnson', specialty: 'Anxiety & Depression', available: 'Mon, Wed, Fri', rating: 4.8 },
  { id: 2, name: 'Dr. Michael Chen', specialty: 'Stress Management', available: 'Tue, Thu, Sat', rating: 4.9 },
  { id: 3, name: 'Dr. Emily Rodriguez', specialty: 'Relationship Issues', available: 'Mon, Tue, Thu', rating: 4.7 },
  { id: 4, name: 'Dr. James Wilson', specialty: 'Academic Pressure', available: 'Wed, Fri, Sat', rating: 4.6 },
];

export const mockResources = [
  { id: 1, title: 'Managing Anxiety', category: 'articles', type: '📄 Article', description: 'Learn effective techniques to manage anxiety', url: '#' },
  { id: 2, title: 'Meditation Guide', category: 'videos', type: '🎥 Video', description: '10-minute guided meditation for stress relief', url: '#' },
  { id: 3, title: 'Sleep Better', category: 'articles', type: '📄 Article', description: 'Tips for improving sleep quality', url: '#' },
  { id: 4, title: 'Breathing Exercises', category: 'videos', type: '🎥 Video', description: 'Simple breathing techniques for relaxation', url: '#' },
  { id: 5, title: 'Depression Support', category: 'articles', type: '📄 Article', description: 'Understanding and coping with depression', url: '#' },
  { id: 6, title: 'Mindfulness Practice', category: 'tools', type: '🛠️ Tool', description: 'Interactive mindfulness exercises', url: '#' },
];

export const mockSupportGroups = [
  { id: 1, name: 'Anxiety Support', members: 45, nextMeeting: '2024-01-16 6:00 PM', description: 'Share experiences and coping strategies for anxiety' },
  { id: 2, name: 'Depression Warriors', members: 38, nextMeeting: '2024-01-17 7:00 PM', description: 'Support group for those dealing with depression' },
  { id: 3, name: 'Stress Management', members: 52, nextMeeting: '2024-01-18 5:00 PM', description: 'Learn and practice stress reduction techniques' },
  { id: 4, name: 'LGBTQ+ Support', members: 29, nextMeeting: '2024-01-19 6:30 PM', description: 'Safe space for LGBTQ+ students' },
  { id: 5, name: 'Academic Pressure', members: 41, nextMeeting: '2024-01-20 5:30 PM', description: 'Dealing with academic stress and expectations' },
];

export const mockForumPosts = [
  { id: 1, author: 'Anonymous', title: 'Dealing with exam stress', content: 'Anyone have tips for managing stress during finals?', replies: 5, time: '2 hours ago' },
  { id: 2, author: 'Student123', title: 'Feeling overwhelmed', content: 'Just need to share that I\'m feeling overwhelmed lately...', replies: 8, time: '5 hours ago' },
  { id: 3, author: 'Anonymous', title: 'Sleep problems', content: 'Can\'t seem to get good sleep. Any advice?', replies: 3, time: '1 day ago' },
];

export const crisisResources = {
  hotline: '1-800-273-8255',
  textLine: 'Text HOME to 741741',
  emergencyServices: '911',
};
