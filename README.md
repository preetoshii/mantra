# Mantra App

A minimal affirmation app for Android built with React Native and Expo.

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Install Expo CLI globally (if not already installed)**
   ```bash
   npm install -g expo-cli
   ```

3. **Start the development server**
   ```bash
   npx expo start
   ```

4. **Run on Android**
   - Install the Expo Go app on your Android device
   - Scan the QR code displayed in the terminal
   
   OR
   
   - Press `a` in the terminal to open in Android emulator

## Building APK

To create an APK file for installation:

1. **Install EAS CLI**
   ```bash
   npm install -g eas-cli
   ```

2. **Configure EAS** (first time only)
   ```bash
   eas build:configure
   ```

3. **Build APK**
   ```bash
   eas build -p android --profile preview
   ```

   This will create an APK file that you can download and install on any Android device.

## Features

- 11 affirmation audio clips
- Swipeable full-screen view
- List view with all affirmations
- Customizable repeat options (once, multiple times, infinity)
- Editable situation descriptions
- Background audio playback
- Shuffle with history tracking (avoids last 7 played)

## Usage

- **Swipe** left/right to navigate affirmations (full-screen view)
- **Long press** on text to edit situation descriptions
- **Tap** "Repeat" button to change repetition settings
- **Tap** "List" to switch to list view
- **Tap** any item in list view to play it
- **Tap** "Play/Pause" to control playback

## Notes

- The app uses system volume controls
- Audio continues playing when screen is off or app is backgrounded
- Custom descriptions are saved locally on the device