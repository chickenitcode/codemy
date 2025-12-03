# CoTech Academy (Codemy) - Online Learning Platform

A modern, full-featured online learning platform built with React, TypeScript, and Tailwind CSS.

## Features Implemented

### 1. Authentication & User Management
- Email/password login and registration
- Forgot password flow
- Protected routes for authenticated users
- User session management with local storage
- Support for Student, Instructor, and Admin roles

### 2. Course Discovery & Enrollment
- **Landing Page**: Hero section, category highlights, featured courses
- **Course Catalog**: Search and filter by keyword, category, difficulty, and rating
- **Course Detail Page**:
  - Comprehensive course information
  - Curriculum outline with expandable sections
  - Instructor details
  - Student reviews
  - Learning outcomes and skills
  - Requirements
  - Enrollment button with pricing

### 3. Student Dashboard & Learning
- **My Courses Dashboard**:
  - Statistics cards (total courses, in progress, completed, certificates)
  - Course cards with progress tracking
  - Status badges and continue learning buttons
- **Learning Player**:
  - Video player area
  - Collapsible curriculum sidebar with lesson completion tracking
  - Content tabs: Notes, Q&A, Resources
  - Navigation between lessons
  - Mark as completed functionality

### 4. Assignments & Grading
- **Assignment List**: View all assignments with due dates and status
- **Assignment Detail**: Requirements, attachments, submission form
- **Grading Display**:
  - Score presentation
  - Detailed rubric with criterion-level feedback
  - Instructor feedback
  - Resubmission option when allowed

### 5. Course Reviews & Ratings
- Star rating system with detailed criteria
- Individual review display with user avatars
- Review listing on course detail pages
- Aggregated course ratings

### 6. Payment & Transactions
- **Checkout Page**:
  - Multiple payment methods (Credit Card, Momo, VNPay)
  - Order summary
  - Payment confirmation
- **Payment History**:
  - Transaction table with filters
  - Status indicators (Success, Pending, Failed)
  - Download invoice buttons
  - Retry payment for failed transactions
  - Summary statistics

### 7. User Profile & Portfolio
- **Profile Settings**:
  - Edit personal information
  - Avatar upload
  - Social links (GitHub, LinkedIn)
  - Change password
  - Two-factor authentication toggle
- **Portfolio Section**:
  - Certificates display
  - Social media links
  - Completed courses showcase

### 8. Live Classroom
- Video stream area with controls
- Participant management
- Live chat functionality
- Collaborative whiteboard/diagram workspace
- Hand raise feature
- Screen sharing controls

## Technical Stack

- **Framework**: React 18 with TypeScript
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **State Management**: React Context API

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Badge.tsx
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── CourseCard.tsx
│   ├── Input.tsx
│   ├── Navbar.tsx
│   ├── Progress.tsx
│   ├── StarRating.tsx
│   └── Textarea.tsx
├── contexts/           # React contexts
│   └── AuthContext.tsx
├── mock-data/         # Mock data for development
│   └── index.ts
├── pages/             # Page components
│   ├── Assignments.tsx
│   ├── Checkout.tsx
│   ├── CourseDetail.tsx
│   ├── Courses.tsx
│   ├── Dashboard.tsx
│   ├── ForgotPassword.tsx
│   ├── Landing.tsx
│   ├── LearnCourse.tsx
│   ├── LiveClass.tsx
│   ├── Login.tsx
│   ├── Payments.tsx
│   ├── Profile.tsx
│   └── Register.tsx
├── types/             # TypeScript type definitions
│   └── index.ts
├── App.tsx            # Main app component with routing
├── main.tsx           # App entry point
└── index.css          # Global styles
```

## Design System

### Colors
- **Primary**: Blue (600-700)
- **Secondary**: Gray (100-900)
- **Success**: Green
- **Warning**: Orange
- **Danger**: Red

### Typography
- Headlines: Bold, 2xl-5xl
- Body: Regular, sm-base
- Captions: xs-sm

### Components
All components follow consistent spacing (8px system), border-radius, and shadow patterns.

## Key Features for Production

1. **Responsive Design**: Works on desktop, tablet, and mobile
2. **Type Safety**: Full TypeScript coverage
3. **Modular Architecture**: Clean separation of concerns
4. **Protected Routes**: Authentication-based access control
5. **Mock Data**: Comprehensive mock data for all features
6. **Accessibility**: Semantic HTML and keyboard navigation support

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Mock Authentication

Default credentials for testing:
- Email: student@codemy.vn
- Password: Any password (mock authentication)

## Future Enhancements

The codebase is structured to easily add:
- Real backend API integration
- Real-time video streaming
- Payment gateway integration
- Email notifications
- Advanced analytics
- Mobile app using React Native
- Instructor dashboard and course creation tools

## Notes

- All backend functionality is mocked for frontend development
- Payment processing is simulated
- Video streaming uses placeholders
- Live sessions use mock real-time features
