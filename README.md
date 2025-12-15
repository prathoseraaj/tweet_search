# Tweet Searcher - Cross-Platform Mobile Application

A React Native mobile application for searching tweets by hashtag, featuring user authentication, dark/light mode theming, and a modern UI.

## 📱 Features

### 1. User Authentication
- **Register**: Create a new account with username, email, and password
- **Login**: Sign in with email/username and password
- **Logout**: Securely end your session
- **Session Management**: Uses AsyncStorage for local data persistence
- **Input Validation**: Password strength and email format validation

### 2. Tweet Search
- **Hashtag Search**: Search for tweets using hashtags (e.g., #Flutter, #ReactNative)
- **Real-time Results**: Instant tweet display after search
- **Mock Data**: Uses static JSON data for tweet results
- **Smart Filtering**: Case-insensitive hashtag matching

### 3. User Interface
- **Dark Mode**: Twitter-inspired dark theme (default)
- **Light Mode**: Clean light theme option
- **Theme Toggle**: Switch between themes with persistent storage
- **Responsive Design**: Works on both iOS and Android
- **Modern UI**: Matches the provided design mock-up

### 4. Tweet Display
- **Tweet Cards**: Display tweets with user info, content, and hashtags
- **Interaction Buttons**: Like, retweet, and share buttons
- **User Avatars**: Profile picture placeholders
- **Hashtag Highlighting**: Clickable hashtags in blue

## 🛠️ Tech Stack

- **Framework**: React Native with Expo
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **Navigation**: Expo Router
- **Storage**: AsyncStorage for local data persistence
- **Language**: TypeScript
- **Icons**: Expo Vector Icons (Ionicons)

## 📦 Installation

1. **Clone the repository**
   ```bash
   cd /path/to/intern
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on your device**
   - **Android**: Press `a` or run `npm run android`
   - **iOS**: Press `i` or run `npm run ios` (macOS only)
   - **Web**: Press `w` or run `npm run web`

## 📱 How to Use

### First Time Setup
1. Launch the app
2. You'll be redirected to the Login screen
3. Tap "Sign Up" to create a new account
4. Fill in your username, email, and password
5. Tap "Sign Up" to create your account

### Using the App
1. **Login**: Enter your credentials and tap "Sign In"
2. **Search for Tweets**: 
   - Enter a hashtag in the search bar (e.g., #Flutter, #CrossPlatform)
   - Tap "Search Tweets" or press Enter
   - View the results below
3. **Toggle Theme**: Tap the moon/sun icon in the header
4. **Logout**: Tap the profile icon in the header

## 📂 Project Structure

```
intern/
├── app/                      # App screens (Expo Router)
│   ├── _layout.tsx          # Root layout with theme provider
│   ├── index.tsx            # Initial route with auth check
│   ├── login.tsx            # Login screen
│   ├── register.tsx         # Registration screen
│   └── home.tsx             # Main tweet search screen
├── services/                # Business logic
│   ├── auth.ts              # Authentication & theme services
│   └── tweets.ts            # Tweet data & search service
├── context/                 # React Context
│   └── ThemeContext.tsx     # Theme management
├── assets/                  # Images and static files
├── tailwind.config.js       # Tailwind CSS configuration
├── babel.config.js          # Babel configuration for NativeWind
├── global.css               # Global styles
└── package.json             # Dependencies
```

## 🎨 Design Features

### Color Scheme
- **Primary**: `#1D9BF0` (Twitter Blue)
- **Dark Theme**:
  - Background: `#15202B`
  - Cards: `#1E2732`
  - Text: `#E7E9EA`
- **Light Theme**:
  - Background: `#FFFFFF`
  - Cards: `#F7F9F9`
  - Text: `#0F1419`

### UI Components
- Rounded corners (12-16px)
- Card-based layout
- Smooth transitions
- Responsive text sizing
- Icon-based navigation

## 🔒 Security Note

This app uses local storage (AsyncStorage) for demonstration purposes. In a production environment, you should:
- Use proper backend authentication
- Encrypt sensitive data
- Implement secure token management
- Add biometric authentication
- Use HTTPS for API calls

## 📊 Mock Data

The app includes 10 pre-populated tweets covering various hashtags:
- #Flutter
- #ReactNative
- #CrossPlatform
- #MobileDev
- #LearningToCode
- #UIDesign
- And more...

## 🐛 Troubleshooting

### Metro Bundler Issues
```bash
npm start -- --reset-cache
```

### Clear Metro Cache
```bash
npx expo start -c
```

### Rebuild Dependencies
```bash
rm -rf node_modules
npm install
```

## 📝 Notes

- Authentication is handled locally using AsyncStorage
- All tweet data is static/mock data
- The app works offline once loaded
- Session persists between app launches
- Theme preference is saved locally

## 🚀 Future Enhancements

- [ ] Integration with Twitter API
- [ ] Real-time tweet updates
- [ ] User profile customization
- [ ] Tweet bookmarking
- [ ] Advanced search filters
- [ ] Push notifications
- [ ] Tweet composition

## 📄 License

This project was created for internship evaluation purposes.

---

**Developed with ❤️ using React Native and Expo**