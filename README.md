# TableBook AI - Restaurant Reservation App

TableBook AI is a premium restaurant table reservation mobile application built with React Native (Expo), Firebase, and OpenAI.

## Features

- **Restaurant Listing**: Explore top-rated restaurants with a premium card-based UI.
- **Table Reservation**: Real-time table selection (2, 4, 6+ seats) and instant booking confirmation.
- **AI Recommendation**: Natural language search powered by OpenAI (e.g., "Find a romantic dinner spot").
- **Interactive Maps**: Locate nearby restaurants using Google Maps integration.
- **Booking Management**: View upcoming reservations, history, and easy cancellation.
- **Dark Mode**: Sleek, modern dark-themed interface with smooth animations.

## Tech Stack

- **Frontend**: React Native (Expo)
- **Navigation**: Expo Router (File-based)
- **Backend / Auth**: Firebase (Firestore & Auth)
- **Animations**: Moti (Framer Motion for React Native)
- **Icons**: Lucide React Native
- **AI**: OpenAI API
- **Maps**: React Native Maps (Google Maps)

## Installation & Setup

1. **Clone the repository** (if applicable) or navigate to the project directory.
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Configure Firebase**:
   - Create a project at [Firebase Console](https://console.firebase.google.com/).
   - Update `services/firebase.ts` with your web configuration keys.
4. **Configure OpenAI**:
   - Get your API key from [OpenAI](https://platform.openai.com/).
   - Update `services/ai.ts` with your API key.
5. **Run the app**:
   ```bash
   npx expo start
   ```

## Key Files & Structure

- `app/(tabs)`: Main application screens (Home, Map, Bookings, Profile).
- `app/(auth)`: Authentication flow (Login, Register).
- `app/restaurant/[id]`: Restaurant details and booking logic.
- `services/`: API clients for Firebase and OpenAI.
- `constants/theme.ts`: Global design system and color tokens.

## UI/UX Design

The app follows a "Mobile-First" premium design philosophy:
- **Glassmorphism**: Using `expo-blur` for beautiful overlays.
- **Haptics**: Subtle tactile feedback for interactions.
- **Smooth Transitions**: Using `Moti` for state-driven animations.
- **Dark Slate Palette**: Professional and eye-catching dark mode.

---
Built by Antigravity AI
