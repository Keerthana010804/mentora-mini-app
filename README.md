# Mentora Mini App

A mobile-first platform that connects students, parents, and mentors through structured lessons and learning sessions. This is a technical assignment built with React Native and Expo.

## Demo Video

[Watch the Demo Video](https://drive.google.com/file/d/1iHIOb875xOioqMdkF4SAZAI4R1qdhTgY/view)

## Technical Stack

- React Native
- Expo
- TypeScript
- Expo Router (Navigation)
- React Context (State Management)
- Mock API (Local Data)

## Features

### Authentication

- Login screen with Email/Phone and Password
- Role-based login for:
  - Parent
  - Student
  - Mentor
- Users are automatically redirected to their respective dashboards after login.

### Parent Dashboard

- View list of assigned students
- Create new students with detailed information
- Access lessons and sessions for each student

### Student Dashboard

- View available lessons
- Access session inside each lesson
- View session details and summaries

### Mentor Dashboard

- View assigned students
- Access all lessons and sessions

### Lessons & Sessions

- Browse lessons by subject (Mathematics, Physics, English)
- View session details with topics and dates
- Lessons → Sessions → Session Detail

## Project Structure

```
mentora-mini-app/
├── app/                    # Expo Router pages
│   ├── login.tsx          # Login screen
│   ├── parent.tsx         # Parent dashboard
│   ├── student.tsx        # Student dashboard
│   ├── mentor.tsx         # Mentor dashboard
│   ├── create-student.tsx # Create student form
│   ├── lessons/[id].tsx   # Lessons list
│   ├── sessions/[lessonId].tsx # Sessions list
│   ├── sessions/detail/[id].tsx # Session detail
│   └── _layout.tsx        # Root layout with auth logic
├── components/
│   └── ui/                # Reusable UI components
│       ├── Button.tsx     # Custom button component
│       ├── Input.tsx      # Custom input component
│       ├── Card.tsx       # Card component
│       └── ListItem.tsx   # List item component
├── context/
│   └── AuthContext.tsx    # Authentication context
├── services/
│   └── api.ts             # Mock API service
└── types/
    └── index.ts           # TypeScript type definitions
```

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn
- Expo CLI (optional)

### Installation

1. Clone the repository

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

4. Run on your preferred platform:

```bash
# Android emulator
npm run android

# iOS simulator
npm run ios

# web browser
npm run web
```

## Running on a Physical Device (Expo Go)

1. Start the development server:

```bash
npm start
```

2. Install Expo Go from the Google Play Store or App Store.
3. Scan the QR code shown in the terminal or Expo DevTools.
4. The Mentora Mini App will open on your mobile device.

## Mock Users

For testing purposes, use these credentials:

### Parent Account

- **Email**: parent@gmail.com
- **Password**: Any password

### Student Account

- **Email**: student@gmail.com
- **Password**: Any password

### Mentor Account

- **Email**: mentor@gmail.com
- **Password**: Any password

## Assumptions Made

1. **Authentication**: Mock authentication is used instead of real API calls
2. **Data Storage**: All data is mocked in memory for demonstration
3. **Date Format**: Dates are stored in YYYY-MM-DD format
4. **Email Validation**: Basic email validation is implemented
5. **Navigation**: File-based routing with Expo Router

## Future Enhancements

- Real API integration
- Secure authentication with JWT
- Data persistence with local storage
- Offline support
- Push notifications
- Advanced filtering and search
- Real-time chat between mentors and students

## Demo Video

The demo video includes:

1. Login process with different user roles
2. Role-based navigation to appropriate dashboards
3. Creating a new student (Parent role)
4. Lessons → Sessions flow navigation
5. Session detail viewing
