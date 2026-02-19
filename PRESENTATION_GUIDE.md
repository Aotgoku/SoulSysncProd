# SoulSync - Complete Project Documentation

## 📋 Project Overview
**SoulSync** is a mental health support Progressive Web App (PWA) that connects people anonymously for peer support, provides AI-powered emotional assistance, and offers crisis resources.

**Tech Stack:**
- **Frontend:** React 18 + Vite + Tailwind CSS v4
- **Backend:** Firebase Realtime Database
- **AI:** Google Gemini API
- **Deployment:** Vercel (Git-based CI/CD)

---

## 🗂️ Complete File Structure Breakdown

### **ROOT LEVEL FILES**

#### `index.html` - Entry Point
- **Purpose:** Main HTML file that loads the React app
- **Logic:** Contains PWA manifest link, meta tags, root div where React mounts

#### `vite.config.js` - Build Configuration
- **Purpose:** Vite bundler configuration
- **Logic:** Defines build settings, PWA plugin config, dev server settings

#### `package.json` - Dependencies & Scripts
- **Purpose:** Lists all npm packages and run commands
- **Key Scripts:**
  - `npm run dev` - Start development server
  - `npm run build` - Build for production
  - `npm run preview` - Preview production build

#### `tailwind.config.cjs` - Styling System
- **Purpose:** Tailwind CSS configuration with custom design tokens
- **Logic:**
  - Custom colors (violet theme system)
  - Motion tokens (fast/standard/slow durations)
  - Elevation shadows (elevation-1 through elevation-4)
  - Animations (ambient drift, fade-in)

#### `postcss.config.cjs` - CSS Processing
- **Purpose:** PostCSS config for Tailwind processing

#### `eslint.config.js` - Code Quality
- **Purpose:** Linting rules for code consistency

---

### **PUBLIC FOLDER** - PWA Assets

#### `manifest.json` - PWA Configuration
- **Purpose:** Defines app metadata for installation
- **Logic:**
  - App name, icons, theme colors
  - Display mode: "standalone" (looks like native app)
  - Start URL, orientation settings

#### Icons (`icon-*.png`, `apple-touch-icon.png`)
- **Purpose:** App icons for different devices/sizes
- **Used in:** Home screen when app is installed

---

### **SRC FOLDER** - Application Code

---

## 🎨 FRONTEND FILES

### **Entry Files**

#### `src/main.jsx` - Application Bootstrap
```javascript
// What it does:
1. Imports React and root App component
2. Wraps App with context providers
3. Renders into DOM root element
4. Enables React strict mode
```

#### `src/App.jsx` - Main Application Controller
**Logic Flow:**
```javascript
1. Manages authentication state (AuthContext)
2. Handles routing between views (dashboard, ai-buddy, friends, etc.)
3. Renders layout:
   - Header (top bar)
   - Sidebar (desktop) OR MobileNav (mobile)
   - Main content area (current view)
4. Shows onboarding for new users
5. Manages friend requests/notifications
```

#### `src/index.css` - Global Styles
- **Purpose:** Tailwind imports, CSS custom properties, global styles
- **Logic:** Defines CSS variables for colors, glass effects, shadows

---

### **CONTEXTS** - State Management (React Context API)

#### `src/contexts/AuthContext.jsx` - User Authentication
**Logic:**
```javascript
- Manages user login/signup/logout
- Stores user data in Firebase Realtime Database
- Syncs user state across app
- Handles guest vs registered users
- Provides: user, signIn, signOut, updateProfile
```

#### `src/contexts/ThemeContext.jsx` - Dark/Light Mode
**Logic:**
```javascript
- Toggles between dark and light themes
- Persists choice to localStorage
- Applies dark class to document
- Provides: darkMode, toggleDarkMode
```

#### `src/contexts/ToastContext.jsx` - Notifications
**Logic:**
```javascript
- Shows toast messages (success/error)
- Auto-dismiss after 3 seconds
- Provides: showToast function
```

---

### **PAGES** - Main Views

#### `src/pages/LandingPage.jsx` - Welcome Screen
**Logic:**
```javascript
1. Hero section with app description
2. Feature highlights (anonymous, AI support, safety)
3. Sign Up / Sign In buttons
4. Not visible to logged-in users
```

#### `src/pages/OnboardingPage.jsx` - User Setup
**Logic:**
```javascript
1. Collects user info:
   - Name
   - Avatar selection
   - Gender identity
   - Interests (for matching)
   - Bio
2. Saves to Firebase on completion
3. Redirects to Dashboard
```

---

### **COMPONENTS** - UI Building Blocks

#### `src/components/Header.jsx` - Top Navigation Bar
**Logic:**
```javascript
- Shows current page title
- Displays online user count
- Emergency Help button (opens SafetyCenter)
- Elevation-2 shadow, glass morphism
```

#### `src/components/Sidebar.jsx` - Desktop Navigation
**Logic:**
```javascript
- Logo + app branding
- Navigation items:
  - Peer Discovery (Dashboard)
  - AI Support (AIBuddy)
  - Friends (FriendsPage)
  - Safety Center
  - Settings
- Dark mode toggle
- User profile card at bottom
- Only visible on desktop (md:flex)
```

#### `src/components/MobileNav.jsx` - Mobile Bottom Nav
**Logic:**
```javascript
- Fixed bottom navigation
- 5 main sections with icons
- Badge for friend requests
- Active state indicators
- Only visible on mobile (md:hidden)
```

#### `src/components/Dashboard.jsx` - Peer Discovery
**Logic:**
```javascript
1. Premium hero card with violet gradient
2. Interest room filters (Anxiety, Depression, etc.)
3. Two matching modes:
   - Match by Interest
   - Serendipity Mode (random)
4. Shows matched users with:
   - Avatar, name, age, location
   - Shared interests
   - Start Chat button
5. Uses Firebase to filter users by interests
```

#### `src/components/AIBuddy.jsx` - AI Chat Interface
**Logic:**
```javascript
1. Chat interface with bot
2. Text + Voice modes
3. Gemini API Integration:
   - Sends conversation history
   - Gets AI responses
   - Text-to-Speech (Gemini TTS)
   - Speech-to-Text (Web Speech API)
4. Empathetic healthcare specialist personality
5. Conversation memory (multi-turn)
```

#### `src/components/FriendsPage.jsx` - Friends Management
**Logic:**
```javascript
1. Friend requests handling:
   - Shows incoming requests
   - Accept/Reject buttons
2. Friends list:
   - Online/Offline status
   - Last seen timestamps
   - Search functionality
   - Filter (All/Online/Offline)
3. Firebase real-time sync for friend data
```

#### `src/components/ChatView.jsx` - 1-on-1 Messaging
**Logic:**
```javascript
1. Real-time chat with matched user
2. Firebase Realtime Database:
   - Messages stored at /chats/{chatId}
   - Listens for new messages
3. Features:
   - Send/receive messages
   - Timestamps
   - User avatars
   - Auto-scroll to latest
```

#### `src/components/SafetyCenter.jsx` - Crisis Resources
**Logic:**
```javascript
1. Emergency contact numbers (India/USA/International)
2. Location sharing:
   - Browser geolocation API
   - Copy location link
   - SMS with location
3. Crisis hotlines by country
4. Direct call/SMS links
```

#### `src/components/SettingsPage.jsx` - User Profile
**Logic:**
```javascript
1. Update profile:
   - Avatar, name, gender, bio
   - Interests (for matching)
2. Dark mode toggle
3. Sign out button
4. Saves to Firebase on update
```

#### `src/components/MatchesList.jsx` - Match Queue
**Logic:**
```javascript
- Shows users matched with
- Filters by interest/random
- Start conversation button
```

#### `src/components/AtmosphericBackground.jsx` - Animated BG
**Logic:**
```javascript
- 3 floating gradient orbs
- CSS animations (ambient drift)
- No interaction needed
- Pure visual enhancement
```

#### `src/components/ErrorBoundary.jsx` - Error Handling
**Logic:**
```javascript
- Catches React errors
- Shows fallback UI
- Prevents full app crash
```

#### `src/components/InstallPrompt.jsx` - PWA Install Banner
**Logic:**
```javascript
- Detects if app is installable
- Shows "Install App" prompt
- Uses beforeinstallprompt event
- Dismissible
```

#### `src/components/OfflineBanner.jsx` - Network Status
**Logic:**
```javascript
- Listens to online/offline events
- Shows banner when offline
- Auto-hides when back online
```

---

### **CONFIG** - Configuration Files

#### `src/config/constants.js`
**Contains:**
```javascript
- GEMINI_API_KEY (from .env)
- ICEBREAKERS (conversation starters)
- INTEREST_TAGS (matching categories)
- AVATARS (DiceBear avatar URLs)
- EMERGENCY_RESOURCES (crisis hotlines data)
```

---

### **UTILS** - Helper Functions

#### `src/utils/helpers.js`
**Key Functions:**
```javascript
- formatTimestamp() - Converts dates to readable format
- getTimeAgo() - "2 hours ago" format
- getUserLocation() - Gets GPS coordinates
- generateEmergencySMS() - Creates emergency message with location
- pcmToWav() - Converts audio for TTS
```

---

## 🔥 BACKEND - Firebase Realtime Database

### **Database Structure:**
```javascript
soulsync-892f8 (Firebase Project)
│
├── /users/{userId}
│   ├── name, avatar, gender, age, location
│   ├── interests: ["Anxiety", "Depression"]
│   ├── bio, background
│   └── online: true/false
│
├── /chats/{chatId}
│   └── /messages/{messageId}
│       ├── senderId, text, timestamp
│       └── read: true/false
│
└── /friendRequests/{userId}
    └── /{fromUserId}
        ├── fromName, fromAvatar
        └── timestamp
```

### **Firebase Configuration** (`src/firebase.js`)
```javascript
- Initializes Firebase SDK
- Connects to Realtime Database
- Exports database instance
- Uses env variables for API keys
```

### **Key Firebase Operations:**

1. **User Creation:**
   ```javascript
   set(ref(db, `users/${userId}`), userData)
   ```

2. **Real-time Listeners:**
   ```javascript
   onValue(ref(db, `users/${userId}`), (snapshot) => {})
   ```

3. **Send Message:**
   ```javascript
   push(ref(db, `chats/${chatId}/messages`), message)
   ```

4. **Friend Request:**
   ```javascript
   set(ref(db, `friendRequests/${toUserId}/${fromUserId}`), data)
   ```

---

## 📱 HOW PWA WAS IMPLEMENTED

### **Step 1: Vite PWA Plugin** (`vite.config.js`)
```javascript
import { VitePWA } from 'vite-plugin-pwa'

plugins: [
  VitePWA({
    registerType: 'autoUpdate',
    manifest: {
      name: 'SoulSync',
      short_name: 'SoulSync',
      theme_color: '#7c3aed',
      icons: [...icon sizes...]
    },
    workbox: {
      // Service worker config
    }
  })
]
```

### **Step 2: Manifest File** (`public/manifest.json`)
```json
{
  "name": "SoulSync",
  "display": "standalone",  // Hides browser UI
  "start_url": "/",
  "theme_color": "#7c3aed",
  "icons": [...]
}
```

### **Step 3: Service Worker** (Auto-generated by Vite PWA)
- Caches assets for offline use
- Handles update strategy
- Enables "Add to Home Screen"

### **Step 4: Install Prompt** (`InstallPrompt.jsx`)
- Listens to `beforeinstallprompt` event
- Shows custom install UI
- Triggers browser install dialog

### **Result:**
✅ Works offline
✅ Installable on mobile/desktop
✅ App-like experience (no browser chrome)
✅ Fast loading (cached assets)

---

## 🚀 CI/CD PIPELINE - Vercel Deployment

### **Step 1: Push Code to GitHub**
```bash
# Initialize Git (if not done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit"

# Create GitHub repo (via GitHub website)
# Then connect:
git remote add origin https://github.com/yourusername/soulsync.git

# Push
git push -u origin main
```

### **Step 2: Connect to Vercel**
1. Go to **https://vercel.com**
2. Sign in with GitHub
3. Click **"Add New Project"**
4. Select your **soulsync** repository
5. Configure:
   - **Framework:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`

### **Step 3: Add Environment Variables**
In Vercel dashboard → Settings → Environment Variables:
```
VITE_GEMINI_API_KEY = your_api_key
VITE_FIREBASE_API_KEY = your_firebase_key
VITE_FIREBASE_AUTH_DOMAIN = ...
VITE_FIREBASE_DATABASE_URL = ...
(Copy all from .env file)
```

### **Step 4: Deploy**
- Click **"Deploy"**
- Vercel builds and deploys automatically
- Gets live URL: `https://soulsync.vercel.app`

### **Step 5: Automatic Deployments (CI/CD)**
**Every time you push to GitHub:**
```bash
git add .
git commit -m "Add new feature"
git push
```
**Vercel automatically:**
1. Detects the push
2. Runs `npm install`
3. Runs `npm run build`
4. Deploys new version
5. Updates live site (zero downtime)

### **CI/CD Flow:**
```
Code Change → Git Push → GitHub → Vercel Webhook
                                      ↓
                                  Auto Build
                                      ↓
                                  Auto Deploy
                                      ↓
                                  Live Update
```

### **Key Commands Used:**
```bash
# Development
npm run dev              # Local server

# Production Build
npm run build            # Creates dist/ folder

# Deployment (handled by Vercel)
# No manual commands needed after initial setup
```

---

## 📊 APPLICATION FLOW

### **User Journey:**

```
1. Landing Page
   ↓ (Sign Up)
2. Onboarding (name, avatar, interests)
   ↓ (Complete Profile)
3. Dashboard (Peer Discovery)
   ↓ (Select Interest or Random Match)
4. Matches List
   ↓ (Click "Start Chat")
5. Chat View (1-on-1 messaging)
   
   OR
   
3. AI Buddy (Chat with AI)
   
   OR
   
3. Friends (Manage connections)
   
   OR
   
3. Safety Center (Emergency resources)
```

### **Data Flow:**

```
User Action → React Component → Context/State
                                      ↓
                              Firebase/Gemini API
                                      ↓
                              Response/Update
                                      ↓
                              Re-render UI
```

---

## 🎨 DESIGN SYSTEM

### **Phase 5B Enhancements:**
- **Motion Tokens:** Fast (150ms), Standard (200ms), Slow (300ms)
- **Easing Curves:** Snappy, Smooth, Gentle
- **Elevation System:** 4 levels of shadows
- **Focus-Visible:** Keyboard navigation accessibility
- **Hover/Active States:** Consistent button scales

### **Color Theme:**
- **Primary:** Violet (#7c3aed)
- **Glass Morphism:** Translucent surfaces with backdrop blur
- **Dark Mode:** Full support with preserved interactions

---

## 🔐 ENVIRONMENT VARIABLES (.env)

```bash
# Firebase
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_DATABASE_URL=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
VITE_FIREBASE_MEASUREMENT_ID=...

# Google Gemini AI
VITE_GEMINI_API_KEY=...
```

**Why VITE_ prefix?**
- Vite only exposes env vars starting with `VITE_`
- Prevents accidental exposure of secrets

---

## 📦 KEY NPM PACKAGES

```json
{
  "react": "^18.2.0",           // UI library
  "react-dom": "^18.2.0",       // DOM rendering
  "firebase": "^10.7.1",        // Backend database
  "lucide-react": "^0.263.1",   // Icon library
  "tailwindcss": "^4.0.0",      // Styling
  "vite": "^7.3.1",             // Build tool
  "vite-plugin-pwa": "^0.16.5"  // PWA support
}
```

---

## ✅ TESTING CHECKLIST

Before presentation, verify:
- [ ] All pages load correctly
- [ ] AI chatbot responds (check API key)
- [ ] Friend requests work
- [ ] Chat messaging real-time sync
- [ ] Dark mode toggle
- [ ] Mobile responsive
- [ ] PWA installable
- [ ] Safety Center links work
- [ ] Emergency SMS with location

---

## 🎯 KEY TALKING POINTS

1. **Why React?** Component reusability, virtual DOM performance
2. **Why Firebase?** Real-time sync, easy setup, scalable
3. **Why Vite?** Fast dev server, optimized builds, modern
4. **Why PWA?** Works offline, installable, app-like UX
5. **Why Vercel?** Automatic deployments, edge network, free tier
6. **Design Philosophy:** Violet Etheria Premium, glass morphism, mobile-first

---

## 📝 PRESENTATION SCRIPT

**Opening:**
"SoulSync is a mental health PWA connecting people anonymously for peer support. Built with React, Firebase, and AI."

**Demo Flow:**
1. Show landing → signup → onboarding
2. Dashboard → match → start chat
3. AI Buddy conversation
4. Safety Center location sharing
5. Install as PWA on mobile
6. Show dark mode

**Technical Highlights:**
- Real-time Firebase sync
- Gemini AI integration (text + voice)
- PWA offline capability
- Git-based CI/CD (push = deploy)
- Responsive design (desktop + mobile)

**Closing:**
"Every code push auto-deploys through Vercel. Firebase handles backend. PWA makes it installable. Focus was on UX and real-time interactions."

---

**File Created:** `PRESENTATION_GUIDE.md`
**Purpose:** Pre-read for audience + your presentation reference
**Time to explain:** ~15-20 minutes with demos
