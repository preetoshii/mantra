# Mantra App

## Personalized Affirmation App for Women

### Overview
A web application that plays personalized affirmations for women in various life situations. The app features two voice options (Fiery and Sharp) delivering affirmations that can be customized and repeated.

### Features
- Two voice options: Fiery and Sharp
- Voice toggle to switch between voices
- Customizable affirmation descriptions  
- Repeat functionality (1x, 3x, 5x, 10x, 50x, or ∞)
- Full-screen mode with swipe navigation
- List view with all affirmations
- Personalization of affirmation contexts
- Continuous playback with smart shuffle
- Saves preferences to browser storage

### Technical Stack
- React (Create React App)
- HTML5 Audio for playback
- React Swipeable for gesture support
- LocalStorage for data persistence

### Setup
1. Clone the repository
2. Install dependencies: `npm install`
3. Run the app: `npm start`
4. Open http://localhost:3000 in your browser

### Deployment
This app is configured for easy deployment with Vercel, Netlify, or any static hosting service.

### Usage
- **Swipe** left/right to navigate affirmations (full-screen view)
- **Long press** on text to edit situation descriptions
- **Click** the voice button (Fiery/Sharp) to switch voices
- **Click** the repeat button to cycle through options (1x → 3x → 5x → 10x → 50x → ∞)
- **Click** "List" to switch to list view
- **Click** any item in list view to play it
- **Click** "Play/Pause" to control playback

### Notes
- The app uses system volume controls
- Custom descriptions and voice preference are saved in browser storage
- Audio files are organized by voice type in public/audio/fiery and public/audio/sharp