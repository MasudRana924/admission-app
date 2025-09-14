# Admission App

A React Native application for university admissions with authentication and navigation features.

## Features

- **Authentication Flow**
  - Login screen with email/password validation
  - Registration screen with form validation
  - OTP verification screen with timer and resend functionality
  
- **Main App**
  - Bottom tab navigation (Home, Institutions, Profile)
  - Home screen with quick actions and features overview
  - Institutions screen with university listings and search
  - Profile screen with user settings and logout

## Getting Started

### Prerequisites

Make sure you have completed the [React Native - Environment Setup](https://reactnative.dev/docs/environment-setup) instructions.

### Installation

1. Navigate to the project directory:
   ```bash
   cd AdmissionApp
   ```

2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```

3. For iOS, install CocoaPods dependencies:
   ```bash
   cd ios && pod install && cd ..
   ```

### Running the App

1. Start the Metro bundler:
   ```bash
   npm start
   ```

2. Run the app:

   **For Android:**
   ```bash
   npm run android
   ```

   **For iOS:**
   ```bash
   npm run ios
   ```

## Project Structure

```
src/
├── screens/
│   ├── LoginScreen.js      # Login with email/password
│   ├── RegisterScreen.js   # User registration
│   ├── OTPScreen.js        # OTP verification
│   ├── HomeScreen.js       # Main dashboard
│   ├── InstitutionsScreen.js # University listings
│   └── ProfileScreen.js    # User profile and settings
App.js                      # Main app with navigation setup
```

## Navigation Flow

1. **Authentication Stack**: Login → Register → OTP Verification
2. **Main App**: Home ↔ Institutions ↔ Profile (Bottom Tabs)
3. **Authentication**: After successful OTP verification, user is logged into the main app

## Technologies Used

- React Native 0.81.4
- React Navigation 7.x
- JavaScript (no TypeScript)
- React Native Safe Area Context
- React Native Gesture Handler
- React Native Screens

## Features Overview

### Authentication
- Email validation
- Password confirmation
- OTP verification with countdown timer
- Form validation and error handling

### Main App
- Modern UI with card-based design
- Search and filter functionality
- User profile management
- Notification settings
- Logout functionality

## Development Notes

- All files are JavaScript (.js) - no TypeScript
- Uses React Navigation for screen navigation
- Implements authentication context for state management
- Responsive design with proper keyboard handling
- Modern UI with shadows and rounded corners

## Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

## Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.