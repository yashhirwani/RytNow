# 📱 RytNow - Real-Time Intent Broadcasting App

> A MERN stack mobile-first web app for spontaneous activity coordination

## 🚀 Quick Demo

**RytNow** connects people who want to do the same thing, right now. Whether it's badminton, coffee, study sessions, or splitting an Uber - find your activity partner instantly!

## ✨ Features Implemented

### 📱 **Mobile-First UI**
- **Bottom Navigation**: Home, Create, Profile tabs
- **Intent Feed**: Real-time cards showing active activities
- **Search & Filter**: Find intents by keywords and categories
- **User Profiles**: Avatar, name, and interest matching

### 🎯 **Core Functionality**
- **Create Intents**: "Anyone up for badminton in 30 min?"
- **Join Activities**: Tap "I'm in" to participate
- **Auto-Expiry**: Intents disappear after time window
- **Real-time Updates**: Live feed of new activities

### 🎨 **Modern Design**
- **Mobile-optimized**: Looks and feels like a native app
- **Gradient UI**: Beautiful color schemes
- **Card-based**: Clean intent cards with user info
- **Responsive**: Works on all screen sizes

## 🛠️ Tech Stack

- **Frontend**: React.js + TypeScript + TailwindCSS
- **Backend**: Node.js + Express.js + MongoDB (in progress)
- **Real-time**: Socket.IO for live updates
- **Authentication**: JWT-based login/signup
- **UI Components**: Shadcn/ui + Radix UI

## 📋 Current Status

### ✅ **Completed**
- [x] Mobile-first React components
- [x] Authentication pages (login/signup)
- [x] Intent feed with dummy data
- [x] Bottom navigation
- [x] Search and filtering
- [x] Responsive design
- [x] Modern UI/UX

### 🔄 **In Progress**
- [ ] MongoDB backend connection
- [ ] Socket.IO real-time updates
- [ ] Intent creation form
- [ ] Profile management
- [ ] Backend API integration

### 📱 **Demo Data**

The app currently shows these sample intents:

1. **"Anyone up for badminton in 30 min at XYZ court?"**
   - Category: Sports | Location: Powai, Mumbai | 2 people interested

2. **"Stuck in rain near Ghatkopar — anyone sharing Uber?"**
   - Category: Travel | Location: Ghatkopar, Mumbai | 1 person interested

3. **"Want to brainstorm AI ideas over coffee?"**
   - Category: Work | Location: Bandra, Mumbai | 3 people interested

4. **"Pizza party at my place! Who's in?"**
   - Category: Hangout | Location: Andheri, Mumbai | 5 people interested

5. **"Study group for Data Structures exam tomorrow"**
   - Category: Study | Location: IIT Bombay Library | 0 people interested

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Clone & Install**
```bash
cd RytifyPro
npm install
```

2. **Start Development Server**
```bash
npm run dev
```

3. **View in Browser**
- Open http://localhost:3000
- **Mobile View**: Press F12 → Click mobile icon for best experience

### 🔐 Demo Login
- **Email**: demo@rytnow.com
- **Password**: demo123

Or create a new account with the signup form.

## 📁 Project Structure

```
RytifyPro/
├── client/src/
│   ├── components/          # UI components
│   │   ├── BottomNav.tsx   # Mobile navigation
│   │   ├── IntentCard.tsx  # Activity cards
│   │   └── ui/             # Shadcn UI components
│   ├── pages/
│   │   ├── AuthPage.tsx    # Login/Signup
│   │   ├── HomePage.tsx    # Intent feed
│   │   └── ProfilePage.tsx # User profile
│   └── lib/
│       ├── auth.tsx        # Authentication
│       └── utils.ts        # Utilities
├── server/                 # Backend (in progress)
│   ├── routes.ts          # API routes
│   ├── auth.ts            # JWT auth
│   └── db.ts              # MongoDB connection
└── shared/
    └── schema.ts          # Shared types
```

## 🎯 Mobile Experience

The app is designed to feel like a native mobile app:

- **Swipe-friendly**: Touch-optimized interactions
- **Bottom Navigation**: Thumb-friendly navigation
- **Card UI**: Easy-to-scan intent cards
- **Floating Action Button**: Quick intent creation
- **Real-time Updates**: Live activity feed

## 🔮 Next Steps

1. **Complete MongoDB Integration**
2. **Add Socket.IO Real-time Features**
3. **Implement Intent Creation**
4. **Add Profile Management**
5. **Deploy to Production**

## 📱 Best Viewing Experience

**To see the mobile app experience:**
1. Open in Chrome/Edge
2. Press F12 (Developer Tools)
3. Click the mobile/tablet icon
4. Select iPhone/Android view
5. Refresh the page

## 🤝 Contributing

Feel free to contribute to make RytNow even better!

---

**Built with ❤️ for spontaneous connections and real-time community building**