# Study Platform - Web MVP

A Next.js + TypeScript web application for managing study plans, tracking progress, and getting AI-powered learning assistance.

## Features

- **Authentication**: Login and signup with email/password
- **Onboarding**: Set up study goals, subjects, and daily study hours
- **Dashboard**: View daily tasks with color-coded status
- **Timers**: Track study time per task with built-in timers
- **Study Plan**: Create and manage study subjects with deadlines and progress tracking
- **AI Chat**: Get instant help with studies using AI assistant
- **Settings**: Manage account, language preferences, theme, and share progress

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **State Management**: React Context + React Query
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Testing**: Jest + React Testing Library

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Building

```bash
npm run build
npm start
```

### Testing

```bash
npm test
```

### Linting & Type Checking

```bash
npm run lint
npm run type-check
```

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## Project Structure

```
pages/
  index.tsx              - Home page
  login.tsx              - Login page
  signup.tsx             - Signup page
  onboarding.tsx         - Onboarding form
  dashboard/
    index.tsx            - Dashboard with daily tasks
    plan.tsx             - Study plan management
    chat.tsx             - AI chat interface
  settings.tsx           - Settings page

components/
  Layout.tsx             - Main layout wrapper
  Timer.tsx              - Timer component for tracking study time

context/
  SessionContext.tsx     - Session/auth context

lib/
  api.ts                 - API client and endpoints

styles/
  globals.css            - Global styles
```

## API Endpoints

The web app expects the following backend endpoints:

- `POST /auth/login` - User login
- `POST /auth/signup` - User registration
- `POST /auth/logout` - User logout
- `GET /auth/me` - Get current user
- `POST /onboarding` - Submit onboarding data
- `GET /tasks` - Get today's tasks
- `PATCH /tasks/:id` - Update task status
- `PATCH /tasks/:id/timer` - Update task timer
- `GET /study-plan` - Get study plan
- `PUT /study-plan` - Update study plan
- `POST /chat` - Send chat message
- `GET /chat/history` - Get chat history
- `PATCH /settings` - Update user settings
- `GET /settings/share-link` - Get shareable link

## Responsive Design

The application is fully responsive and optimized for:
- Desktop (1920px+)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## Features Implementation

### Timers
- Tracks elapsed time per task
- Persists timer data via API
- Color-coded status indicators (To Do, In Progress, Completed)

### Study Plan
- Create and manage study subjects
- Set deadlines and lesson counts
- Visual progress indicators
- Edit and save changes via API

### AI Chat
- Real-time message updates
- Chat history persistence
- Message timestamps
- Loading indicators

### Settings
- Logout functionality
- Language selection (stub for future implementation)
- Theme toggle (Light/Dark)
- Shareable link generation

## License

MIT
