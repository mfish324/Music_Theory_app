# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Sheet Music Analyzer is a full-stack music theory analysis application. The React Native frontend (Expo) captures sheet music images and sends them to an Express/TypeScript backend that uses Claude's vision capabilities for analysis.

## Commands

### Frontend (root directory)
```bash
npm start          # Start Expo dev server
npm run web        # Run on web
npm run android    # Run on Android
npm run ios        # Run on iOS
npm run lint       # ESLint on .ts/.tsx files
npm run test       # Run Jest tests
```

### Backend (backend/ directory)
```bash
npm run dev        # Development server with hot reload (ts-node-dev)
npm run build      # Compile TypeScript to dist/
npm run start      # Run compiled server
npm run lint       # ESLint on backend src
```

## Architecture

### Frontend (Expo Router)
- **app/** - File-based routing screens (camera capture, analysis display, theory reference, history)
- **src/stores/** - Zustand state management with AsyncStorage persistence
  - `useAnalysisStore` - current analysis, image, overlay settings
  - `useHistoryStore` - past analyses
  - `useTheoryStore` - theory data
- **src/services/api/** - API clients for backend communication
- **src/components/** - React Native Paper (Material Design 3) components

### Backend (Express)
- **backend/src/routes/** - API endpoints (`/api/analysis/analyze`, `/api/analysis/explain-key`, `/api/health`)
- **backend/src/services/claudeService.ts** - Claude Vision API integration (claude-sonnet-4-20250514)
- **backend/src/utils/prompts.ts** - Claude prompt templates for music analysis
- **backend/src/middleware/** - Auth, error handling, rate limiting

### Data Flow
1. Frontend captures image → converts to base64
2. POST to `/api/analysis/analyze` with image + options
3. Backend sends to Claude Vision with music theory prompt
4. Claude returns structured JSON: key signature, time signature, scale, notes, chords, cadences, analysis
5. Results stored in Zustand + AsyncStorage

## Environment Variables

### Backend (backend/.env)
- `ANTHROPIC_API_KEY` - Required for Claude API
- `PORT` - Server port (default: 3000)
- `ALLOWED_ORIGINS` - CORS origins
- `RATE_LIMIT_WINDOW_MS`, `RATE_LIMIT_MAX_REQUESTS` - Rate limiting

### Frontend (.env)
- `EXPO_PUBLIC_API_URL` - Backend URL (default: http://localhost:3000)

## TypeScript Path Aliases

Frontend uses path aliases configured in `tsconfig.json` and `babel.config.js`:
- `@/` → `./`
- `@components/` → `./src/components/`
- `@stores/` → `./src/stores/`
- `@services/` → `./src/services/`
- `@hooks/` → `./src/hooks/`
- `@types/` → `./src/types/`
- `@utils/` → `./src/utils/`
- `@constants/` → `./src/constants/`
