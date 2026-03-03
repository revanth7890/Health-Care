# Signup Form - Visual Guide

## Form Layout

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│              Create Your Account                        │
│      Join MindCare to access mental health support     │
│                                                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Full Name *                                            │
│  ┌───────────────────────────────────────────────────┐ │
│  │ Enter your full name                              │ │
│  └───────────────────────────────────────────────────┘ │
│                                                         │
│  Email Address *                                        │
│  ┌───────────────────────────────────────────────────┐ │
│  │ your.email@university.edu                         │ │
│  └───────────────────────────────────────────────────┘ │
│                                                         │
│  Password *              Confirm Password *             │
│  ┌─────────────────────┐ ┌─────────────────────────┐  │
│  │ Min. 6 characters   │ │ Re-enter password       │  │
│  └─────────────────────┘ └─────────────────────────┘  │
│                                                         │
│  ┌─ FOR STUDENTS ONLY ─────────────────────────────┐  │
│  │                                                  │  │
│  │  Student ID *            University              │  │
│  │  ┌──────────────────┐   ┌──────────────────┐   │  │
│  │  │ e.g., STU123456  │   │ Your university  │   │  │
│  │  └──────────────────┘   └──────────────────┘   │  │
│  │                                                  │  │
│  │  Phone Number (Optional)                         │  │
│  │  ┌────────────────────────────────────────────┐ │  │
│  │  │ +1 (555) 123-4567                          │ │  │
│  │  └────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────┘  │
│                                                         │
│  ☐ Register as Administrator                            │
│                                                         │
│  ☐ I agree to the Terms of Service and Privacy Policy *│
│                                                         │
│  ┌───────────────────────────────────────────────────┐ │
│  │           CREATE ACCOUNT                          │ │
│  └───────────────────────────────────────────────────┘ │
│                                                         │
│  ─────────────────────────────────────────────────────  │
│                                                         │
│       Already have an account? Login here              │
│                                                         │
│         🔒 Your information is secure and confidential  │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## Field Descriptions

### Required Fields (*)

| Field | Description | Validation |
|-------|-------------|------------|
| **Full Name** | User's complete name | Cannot be empty |
| **Email Address** | Valid email for login | Must match email format |
| **Password** | Account password | Minimum 6 characters |
| **Confirm Password** | Password verification | Must match password |
| **Student ID** | Unique student identifier | Required for students only |
| **Terms Agreement** | Accept terms checkbox | Must be checked |

### Optional Fields

| Field | Description | Notes |
|-------|-------------|-------|
| **University** | Educational institution | Text input |
| **Phone Number** | Contact number | Format: +1 (555) 123-4567 |

### Special Options

| Option | Description | Effect |
|--------|-------------|--------|
| **Register as Administrator** | Toggle admin role | Hides student-specific fields |

## Form States

### 1. Initial State (Student)
```
✓ All fields visible
✓ Student ID required
✓ University and Phone optional
✓ Admin checkbox unchecked
```

### 2. Admin Mode
```
✓ Student ID hidden
✓ University hidden
✓ Phone hidden
✓ Admin checkbox checked
```

### 3. Error State
```
❌ Invalid email → "Email is invalid"
❌ Short password → "Password must be at least 6 characters"
❌ Mismatch → "Passwords do not match"
❌ Empty field → "[Field name] is required"
❌ No terms → "You must agree to the terms and conditions"
```

### 4. Success State
```
✓ All validations pass
✓ Account created
✓ User logged in
✓ Redirected to dashboard
```

## User Flow Diagram

```
        START
          │
          ▼
    ┌──────────┐
    │  /signup │
    └──────────┘
          │
          ▼
    ┌──────────────┐
    │  Fill Form   │
    └──────────────┘
          │
          ▼
    ┌──────────────┐      NO      ┌──────────────┐
    │  Valid?      │─────────────▶│ Show Errors  │
    └──────────────┘               └──────────────┘
          │ YES                           │
          ▼                               │
    ┌──────────────┐                     │
    │ Create User  │                     │
    └──────────────┘                     │
          │                               │
          ▼                               │
    ┌──────────────┐                     │
    │  Auto Login  │                     │
    └──────────────┘                     │
          │                               │
          ▼                               │
    ┌──────────────┐                     │
    │  Redirect    │                     │
    │  Student →   │                     │
    │  /resources  │                     │
    │  Admin →     │                     │
    │  /admin/...  │                     │
    └──────────────┘                     │
          │                               │
          ▼                               │
        END    ◀──────────────────────────┘
```

## Validation Rules

### Email Validation
```javascript
Pattern: /\S+@\S+\.\S+/

Valid Examples:
✓ student@university.edu
✓ john.doe@school.com
✓ admin@mindcare.org

Invalid Examples:
✗ notanemail
✗ missing@domain
✗ @nodomain.com
```

### Password Validation
```javascript
Minimum Length: 6 characters

Valid Examples:
✓ pass123
✓ myPassword
✓ secure@123

Invalid Examples:
✗ pass (too short)
✗ 12345 (too short)
```

### Student ID Format
```javascript
Suggested Format: STU123456

Examples:
✓ STU123456
✓ S2024001
✓ 20240001
```

## Responsive Behavior

### Desktop (> 768px)
```
┌─────────────────────────────────┐
│  Password    │  Confirm Password│
│  Student ID  │  University      │
└─────────────────────────────────┘
Two-column layout for paired fields
```

### Mobile (≤ 768px)
```
┌──────────────┐
│  Password    │
│──────────────│
│  Confirm     │
│  Password    │
│──────────────│
│  Student ID  │
│──────────────│
│  University  │
└──────────────┘
Single-column layout
```

## Color Coding

### Visual Indicators
```
🟣 Purple (#667eea)  - Primary actions, links
🔴 Red (#dc3545)     - Errors, validation issues
🟢 Green (#28a745)   - Success, security notice
⚫ Gray (#666)        - Secondary text
⚪ White             - Form background
```

## Accessibility Features

### Keyboard Navigation
```
Tab Order:
1. Full Name
2. Email
3. Password
4. Confirm Password
5. Student ID (if visible)
6. University (if visible)
7. Phone (if visible)
8. Admin Checkbox
9. Terms Checkbox
10. Submit Button
```

### Screen Reader Support
```
- All inputs have labels
- Error messages announced
- Required fields marked
- Checkbox states announced
```

## Testing Checklist

### Functional Tests
- [ ] Form submits with valid data
- [ ] Validation errors display correctly
- [ ] Admin toggle hides/shows student fields
- [ ] Password confirmation works
- [ ] Terms checkbox required
- [ ] Redirect works after signup
- [ ] Login link navigates correctly

### Visual Tests
- [ ] Form centered on page
- [ ] Responsive on mobile
- [ ] Animations smooth
- [ ] Focus states visible
- [ ] Error messages readable
- [ ] Buttons have hover effects

### Accessibility Tests
- [ ] Keyboard navigation works
- [ ] Screen reader compatible
- [ ] Color contrast sufficient
- [ ] Focus indicators clear
- [ ] Labels associated correctly

---

**Form Version**: 1.0.0  
**Last Updated**: January 2024  
**Component**: `src/pages/Signup.jsx`
