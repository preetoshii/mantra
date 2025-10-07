# Mantra App - Design Document

## Overview
Mantra is a minimalist Android app for playing affirmation audio clips with customizable repetition patterns and multiple viewing modes. The app allows users to cycle through affirmations either automatically (with shuffle) or manually (with swipe/tap).

## Core Features

### Audio Affirmations
- 11 WAV files containing affirmation audio clips
- Each affirmation has an associated "situation" description that helps users identify what emotional state or situation the affirmation addresses
- Audio files located in the project directory:
  - iallowmydesirestotakeupkarmicspace.wav
  - idonotmakemyselfsmalltosootheothers.wav
  - idontwantthebottle.wav
  - idressmoveandlivetoturnmyselfon.wav
  - iembodymyfire.wav
  - ihonorhermystery.wav
  - ihonormystruggle.wav
  - ireleasebeingheronly.wav
  - myfireisnotlesser.wav
  - neverdiminishing.wav
  - sheisfreeandiamwhole.wav

### Playback Features

#### Repeat Options
- **Repeat Once**: Play each affirmation once before shuffling to the next
- **Repeat N Times**: User can specify any number of repetitions (2, 3, 54, etc.)
- **Repeat Infinity**: Continuously repeat the current affirmation until manually changed
- Between repetitions: 1.75x pause (relative to the audio duration) for processing time

#### Shuffle Logic
- After completing all repetitions of an affirmation, automatically shuffle to a new one
- Shuffle algorithm avoids the last 7 played affirmations to ensure variety
- When shuffling occurs, the app automatically navigates to the new affirmation's screen

#### Background Playback
- Audio continues playing when:
  - Screen is turned off
  - App is in the background
  - User switches to other apps

### User Interface

#### View Modes

1. **Full-Screen View** (Default)
   - Each affirmation occupies the entire viewport
   - Shows only the situation description text
   - Swipeable horizontally to navigate between affirmations
   - No additional indicators needed (current affirmation is obvious)

2. **List View**
   - Shows multiple affirmations as a scrollable list
   - Currently playing affirmation is shown in bold text
   - Tapping an item starts playing it (stays in list view)

#### UI Controls
- **Top Left**: Repeat options button (dropdown or picker for repeat settings)
- **Top Right**: View toggle button (switch between full-screen and list views)
- **Pause/Play Button**: Controls audio playback

#### Styling
- Ultra-minimal design
- White background
- Black text
- Default system font
- No decorative elements

### User Interactions

#### Swiping (Full-Screen View)
- Swipe left/right to navigate between affirmations
- When swiping during playback:
  - Current affirmation finishes its current repetition (including pause)
  - Then switches to the newly selected affirmation
  - Repeat count resets for the new affirmation

#### List View Selection
- Tap any affirmation to start playing it
- View remains in list mode
- Currently playing item becomes bold

#### Text Editing
- Users can edit situation descriptions
- Long-press or edit button to modify text
- Changes are saved locally (persistent storage)
- Allows on-the-go customization using phone keyboard

### Technical Behavior

#### Audio Queue Management
- When repeat count changes, apply to current affirmation immediately
- When switching affirmations manually:
  - Finish current audio repetition + pause
  - Start new affirmation with fresh repeat count

#### State Management
- Track current affirmation index
- Track repeat count and current repetition
- Track last 7 played affirmations for shuffle
- Persist user's custom situation descriptions

#### Initial State
- App starts paused
- No default affirmation selected
- User must swipe or select to begin
- Remember last played affirmation between sessions

### Technical Stack
- React Native with Expo (for easy APK generation)
- Expo Audio API for sound playback
- React Native Gesture Handler for swipe functionality
- AsyncStorage for persisting user edits
- Expo Build Service for APK generation

### File Structure
```
mantra/
├── App.js                 # Main app component
├── components/
│   ├── FullScreenView.js  # Swipeable full-screen view
│   ├── ListView.js        # List view component
│   ├── RepeatControl.js   # Repeat options selector
│   └── PlayPauseButton.js # Audio control
├── utils/
│   ├── audioPlayer.js     # Audio playback logic
│   └── shuffleLogic.js    # Shuffle algorithm
├── data/
│   └── affirmations.js    # Affirmation data structure
├── assets/
│   └── audio/            # WAV files
└── DESIGN_DOCUMENT.md    # This file
```

### Future Considerations
- Export/import custom situation descriptions
- Additional audio formats support
- Timer feature for session length
- Statistics tracking (most played, etc.)
- Theme customization beyond minimal design