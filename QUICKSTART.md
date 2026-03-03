# Quick Start Guide - MindCare Platform

## 🚀 Getting Started

### Run the Application
```bash
npm run dev
```
Then open: http://localhost:5173

## 🔑 Login Credentials (Demo)

### New User
1. Go to `/signup`
2. Fill in the registration form
3. Choose Student or Admin role
4. Create account and get auto-logged in

### Student Account
- Email: student@example.com
- Password: any password
- ☐ Login as Admin (unchecked)

### Admin Account
- Email: admin@example.com
- Password: any password
- ☑ Login as Admin (checked)

## 📱 Features Overview

### Student Features
1. **Home** - Landing page with platform overview
2. **Resources** - Browse mental health articles, videos, and tools
3. **Therapy** - Schedule and manage virtual therapy sessions
4. **Support Groups** - Join peer support communities
5. **Forum** - Anonymous community discussions

### Admin Features
1. **Manage Resources** - Add/Edit/Delete mental health resources
2. **Manage Sessions** - Oversee counseling appointments and track status

## 🎨 Key Pages

| Page | Route | Access |
|------|-------|--------|
| Home | `/` | Public |
| Signup | `/signup` | Public |
| Login | `/login` | Public |
| Resources | `/resources` | Public |
| Therapy | `/therapy` | Students Only |
| Support Groups | `/support-groups` | Students Only |
| Forum | `/forum` | Students Only |
| Admin Resources | `/admin/resources` | Admin Only |
| Admin Sessions | `/admin/sessions` | Admin Only |

## 💡 Tips

- Use the **checkbox** on login page to switch between student and admin roles
- Forum posts can be made **anonymously** for privacy
- Support groups show member count and next meeting times
- Admin can track session statistics in real-time

## 🛠️ Development Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 📞 Emergency Support

Crisis Hotline: **1-800-273-8255** (24/7)

---

**Note**: This is a frontend demo. In production, integrate with a backend API for real data persistence and authentication.
