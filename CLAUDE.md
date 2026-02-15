# DeenUp - Islamic Quiz Platform

## Project Overview

DeenUp is a competitive Islamic quiz mobile application that combines serious learning with gamified competition. Think Duolingo for Islamic education meets Chess.com for competitive gaming.

### Vision
- Create a global platform for theologically validated Islamic quiz competition
- Combine structured learning with competitive gameplay
- Build credibility through precise sourcing and imam validation

### Target Audience
- Practicing Muslims seeking to deepen knowledge
- Curious learners exploring Islam
- Initial markets: FR/NL, expanding to English and global Muslim community

## Tech Stack

| Component | Technology | Purpose |
|-----------|------------|---------|
| **Mobile** | React Native | Primary platform - iOS/Android |
| **Web** | Next.js | Simple MVP web version |
| **Backend** | Node.js | API and game logic |
| **Database** | PostgreSQL/Supabase | User data, questions, scores |
| **Real-time** | WebSockets | Live matches, chat |
| **Authentication** | Supabase Auth | Email, Google, Apple login |
| **Hosting** | Supabase (free tier) | Zero-cost deployment |

## Architecture

### Core Systems
```
Mobile App (React Native)
├── Authentication (Supabase Auth)
├── Game Engine (WebSocket client)
├── ELO System (local state + API sync)
├── Chat System (real-time messaging)
└── Learning Module (content browser)

Backend (Node.js)
├── Game Matchmaking (ELO-based)
├── Question Validation System
├── Real-time Game Engine (WebSockets)
├── Scoring & Rankings
└── Content Management
```

### Data Models

| Entity | Key Fields |
|--------|------------|
| **User** | id, email, elo_rating, deenup_points, avatar |
| **Question** | id, theme, difficulty, question_text, correct_answer, source |
| **Game** | id, players[], questions[], status, scores |
| **ChatRoom** | id, type (direct/community), participants[] |
| **Learning** | id, theme, content, difficulty, reading_progress |

## Game Mechanics

### Question Format
- **15 questions per game**
- **Question types**: Multiple choice (4 options), True/False
- **Time limits by difficulty**:
  - Easy: 15 seconds (100 base points)
  - Intermediate: 20 seconds (200 base points)
  - Advanced: 30 seconds (400 base points)

### Scoring System
```
Points = Base_Difficulty × (Time_Remaining / Total_Time)
Bonus: Advanced questions answered <7sec → DeenUp points
```

### ELO System
- Matchmaking by ELO rating
- 2 placement matches for new users
- Seasonal soft resets with rewards
- Global leaderboards

### DeenUp Points (Premium Currency)
- **Starting**: 50 points on account creation
- **Earning**: Daily play, rapid advanced answers
- **Usage** (10 points each):
  - +5 seconds time extension
  - Double points on question
  - Contextual hints
- **NOT purchasable** - earned only through gameplay

## Question Themes

| Theme | Description | Validation |
|-------|-------------|------------|
| **Coran** | Quranic verses, context, meanings | Scholarly sources |
| **Prophètes** | Stories of all prophets | Classical texts |
| **Muhammad ﷺ** | Sira, hadith, life events | Sahih collections |
| **Fiqh** | Maliki jurisprudence only | Imam council validation |
| **Histoire** | Canonical Islamic history | Classical sources |
| **Compagnons** | Lives of companions | Historical texts |
| **Culture** | General Islamic knowledge | Multiple sources |

## Core Features

### Game Modes
- **Ranked**: ELO impact, competitive
- **Unranked**: Practice mode, no ELO change
- **Online**: Matchmaking via ELO
- **Local**: Room codes for friends

### Post-Game Review (Critical Feature)
For each question:
- Original question display
- Player's answer (red if incorrect)
- Correct answer (green highlight)
- Educational explanation
- **Precise source citation** (Quran verse, Hadith reference, Fiqh text + page)

### Chat System
- **1v1 Chat**: Direct messaging between players
- **Community Salons**:
  - 📖 Coran - Quranic discussions
  - 🕌 Prophètes - Prophetic stories
  - ⭐ Général - Open discussions
  - 🏆 Compétition - Strategy and rankings

### Learning Module
- Theme-based content library
- Preparatory reading before quizzes
- Progress tracking
- Direct quiz launch from content

### User Profile
- Avatar/photo, ELO rating, win rate
- Game history and statistics
- Achievement badges:
  - 10-game win streak
  - 100 victories
  - Theme specialist badges

## Development Commands

```bash
# Mobile Development (React Native)
npm install
npm run android      # Android dev
npm run ios         # iOS dev
npm run build       # Production build

# Web Development (Next.js)
npm run dev         # Development server
npm run build       # Production build
npm run start       # Production server

# Backend Development
npm run server      # Start API server
npm run test        # Run tests
npm run db:migrate  # Database migrations
```

## Project Structure

```
deenup/
├── mobile/                 # React Native app
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── screens/       # App screens
│   │   ├── services/      # API clients, auth
│   │   ├── store/         # State management
│   │   └── utils/         # Helpers, constants
│   ├── assets/            # Images, fonts
│   └── android/ios/       # Native platform code
│
├── web/                   # Next.js web app (simple)
│   ├── pages/             # Next.js pages
│   ├── components/        # React components
│   └── styles/            # CSS/styling
│
├── backend/               # Node.js API
│   ├── src/
│   │   ├── routes/        # API endpoints
│   │   ├── models/        # Data models
│   │   ├── services/      # Business logic
│   │   ├── websocket/     # Real-time game engine
│   │   └── validation/    # Question validation system
│   └── migrations/        # Database schema
│
├── shared/                # Shared types, utils
│   ├── types/             # TypeScript definitions
│   └── constants/         # Game constants, themes
│
└── docs/                  # Documentation
    ├── api.md            # API documentation
    └── game-design.md    # Detailed game mechanics
```

## Key Patterns

### Authentication Flow
1. Supabase Auth handles login (email/Google/Apple)
2. User profile created on first login
3. ELO starts at default, placement matches determine initial rating

### Game Flow
1. Player selects theme → enters matchmaking queue
2. ELO-based matching finds opponent
3. 15-question game with real-time sync
4. Post-game review with sourced explanations
5. ELO adjustment, DeenUp points awarded

### Question Validation Workflow
1. Community submits questions via form
2. Source citation required at submission
3. For Fiqh: Imam council validation
4. For other themes: Scholarly source verification
5. Publication after validation approval

### Real-time Architecture
- WebSocket connections for live gameplay
- Game state synchronization between players
- Chat message broadcasting
- Reconnection handling for network issues

## Quality Standards

### Source Requirements
- **Quran**: Specific verse citations (e.g., Sourate 9:60)
- **Hadith**: Collection + reference (e.g., Sahih Bukhari 2:123)
- **Fiqh**: Maliki text + page number when possible
- **History**: Classical source attribution

### Validation Process
- All questions require precise sourcing
- Fiqh questions validated by imam council
- Error reporting system for community corrections
- Regular content audits for accuracy

### Performance Targets
- Game load time: <3 seconds
- Question display: <1 second
- Real-time sync latency: <200ms
- Mobile app size: <50MB

## MVP Scope (3-4 months)

### Included ✅
- French language only
- 3 core themes (Coran, Prophètes, Muhammad ﷺ)
- Multiple choice questions only
- Online 1v1 ranked mode
- Basic ELO system
- 100-200 validated questions
- Complete post-game review with sources
- Basic DeenUp points (1 power-up type)
- Simple learning module

### Excluded from MVP ❌
- Dutch/English languages
- Free-form answer questions
- Complex Maliki fiqh validation
- TV mode for groups
- Physical seasonal rewards
- Advanced achievement system
- Community content creation tools

## Roadmap

### V1 - MVP (Q1)
- Core competitive gameplay validated
- French market launch
- Basic feature set operational

### V2 - Expansion (Q2)
- Dutch language support
- Maliki fiqh with imam validation
- Achievement badges
- Seasonal competitions

### V3 - Global (Q3)
- English language support
- TV/group play mode
- Educational institution features
- Tournament system

### Future Vision
- Global Islamic knowledge platform
- Mosque and school integration
- Multi-language support (Arabic, Urdu, etc.)
- Advanced analytics and learning paths

## Development Notes

### Constraints
- Solo developer, zero budget
- Supabase free tier limitations
- Mobile-first design priority
- Source validation is non-negotiable

### Critical Success Factors
- Question accuracy and source credibility
- Smooth real-time gameplay experience
- Engaging but respectful competitive elements
- Strong post-game educational value

### Risk Mitigations
- Start with well-known, non-controversial Islamic topics
- Implement robust error reporting for community corrections
- Build moderation tools for chat and content
- Plan for gradual scaling as user base grows