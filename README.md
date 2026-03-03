# MindCare - Mental Health Support Platform for Students

A comprehensive web application providing mental health resources, counseling services, and support groups for students.

## Features

### For Students (Users)
- 📚 **Mental Health Resources**: Access articles, videos, and self-help tools
- 💬 **Virtual Therapy Sessions**: Schedule and attend online therapy sessions with licensed therapists
- 👥 **Support Groups**: Join peer support communities and participate in group meetings
- 🗨️ **Community Forum**: Engage in anonymous discussions and share experiences
- 🔒 **Privacy-Focused**: Anonymous posting options and secure sessions

### For Administrators
- 📝 **Resource Management**: Add, edit, and delete mental health resources
- 📅 **Session Management**: Oversee counseling sessions, track status, and manage appointments
- 📊 **Dashboard**: View statistics and monitor platform activity

## Tech Stack

- **Frontend**: React 19.2
- **Routing**: React Router DOM 6.22
- **Build Tool**: Vite 8.0
- **Styling**: CSS3 with modern layouts (Grid, Flexbox)

## Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd Mental-Health
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open browser**
   Navigate to `http://localhost:5173`

## Project Structure

```
Mental-Health/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── Navbar.css
│   ├── pages/
│   │   ├── Home.jsx & Home.css
│   │   ├── Login.jsx & Login.css
│   │   ├── Signup.jsx & Signup.css
│   │   ├── Resources.jsx & Resources.css
│   │   ├── Therapy.jsx & Therapy.css
│   │   ├── SupportGroups.jsx & SupportGroups.css
│   │   ├── Forum.jsx & Forum.css
│   │   ├── AdminResources.jsx & AdminResources.css
│   │   └── AdminSessions.jsx & AdminSessions.css
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── package.json
└── README.md
```

## Usage Guide

### New User Registration
1. Go to Signup page (`/signup`)
2. Fill in required information:
   - Full Name
   - Email Address
   - Password (min. 6 characters)
   - Confirm Password
   - Student ID (for students)
   - Accept Terms & Conditions
3. Optional: Check "Register as Administrator" for admin access
4. Click "Create Account"
5. Automatically logged in and redirected

### Student Login
1. Go to Login page
2. Enter email and password
3. Leave "Login as Admin" unchecked
4. Access student features: Resources, Therapy, Support Groups, Forum

### Admin Login
1. Go to Login page
2. Enter email and password
3. Check "Login as Admin"
4. Access admin features: Manage Resources, Manage Sessions

### Key Features Walkthrough

**Resources Page**
- Filter by category (Articles, Videos, Tools)
- View and access mental health materials

**Therapy Sessions**
- View upcoming sessions
- Browse available therapists
- Book new therapy sessions
- Join virtual sessions

**Support Groups**
- Browse available support groups
- Join groups of interest
- Participate in scheduled meetings

**Forum**
- Create new posts (anonymous or identified)
- Reply to existing discussions
- Engage with peer community

**Admin Dashboard**
- Add/Edit/Delete resources
- Monitor counseling sessions
- Track session statistics
- Manage platform content

## Color Scheme

- Primary: `#667eea` (Purple)
- Secondary: `#764ba2` (Dark Purple)
- Success: `#28a745` (Green)
- Danger: `#dc3545` (Red)
- Background: `#f8f9fa` (Light Gray)

## Crisis Support

The platform includes a prominent crisis hotline display:
**Crisis Hotline: 1-800-273-8255 (Available 24/7)**

## Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` folder.

## Future Enhancements

- Real-time video calling integration
- AI-powered chatbot for immediate support
- Mobile app version
- Integration with university health services
- Analytics dashboard for administrators
- Email notifications for appointments
- Resource recommendation system

## License

This project is created for educational purposes.

## Support

For issues or questions, please contact the development team.
