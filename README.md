# Study Platform - Web MVP

A full-stack study platform with AI-powered learning assistance. This monorepo contains the web application and shared packages.

## Project Structure

```
.
├── apps/
│   └── web/              # Next.js web application
├── packages/             # Shared packages (future)
└── package.json          # Root monorepo configuration
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

Install all dependencies in the root directory:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The web app will be available at `http://localhost:3000`

### Building

Build all apps:

```bash
npm run build
```

### Linting & Type Checking

Run linting across all apps:

```bash
npm run lint
```

Run type checking across all apps:

```bash
npm run type-check
```

### Testing

Run tests across all apps:

```bash
npm run test
```

## Web App

See [apps/web/README.md](./apps/web/README.md) for detailed information about the web application.

## Features

### Authentication
- Email/password login and signup
- Session management with Context API
- Protected routes and middleware

### Onboarding
- User profile setup
- Study subject configuration
- Daily study hour preferences
- Learning goal definition

### Dashboard
- Daily task management
- Task progress tracking with color-coded status
- Built-in timers for study sessions
- Real-time task status updates

### Study Plan
- Create and manage study subjects
- Set lessons and deadlines
- Visual progress indicators
- Edit and save plan changes

### AI Chat
- Real-time chat interface
- Chat history persistence
- Contextual learning assistance

### Settings
- User account management
- Language selection (stub)
- Theme preferences (light/dark)
- Progress sharing links

## Technology Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **State Management**: React Context, React Query
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Testing**: Jest, React Testing Library
- **Package Manager**: npm (workspaces)
- **Build Tool**: Turbo

## Environment Variables

### Web App

Create `.env.local` in `apps/web`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## API Integration

The web app connects to a backend API with the following endpoints:

- `POST /auth/login` - User login
- `POST /auth/signup` - User registration
- `POST /auth/logout` - User logout
- `GET /auth/me` - Get current user info
- `POST /onboarding` - Submit onboarding data
- `GET /tasks` - Get daily tasks
- `PATCH /tasks/:id` - Update task status
- `PATCH /tasks/:id/timer` - Update task timer
- `GET /study-plan` - Get study plan
- `PUT /study-plan` - Update study plan
- `POST /chat` - Send chat message
- `GET /chat/history` - Get chat history
- `PATCH /settings` - Update user settings
- `GET /settings/share-link` - Get shareable link

## Responsive Design

All apps are responsive and optimized for:
- Desktop (1920px+)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## Contributing

Please follow the existing code style and conventions. Make sure all tests pass and code is properly typed before submitting.

## License

MIT
