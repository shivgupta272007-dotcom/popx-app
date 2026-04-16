# PopX React App

A pixel-perfect React implementation of the PopX mobile app design from Adobe XD.

## 🚀 Live Demo

[View Live App →](#) *(Link will be updated after deployment)*

## 📱 Screens

1. **Landing Screen** – Welcome page with Create Account and Login options
2. **Login Screen** – Sign in with email and password
3. **Signup Screen** – Create account form with all required fields
4. **Profile Screen** – Account settings with user avatar and bio

## 🛠 Tech Stack

- **React 19** with Vite
- **React Router v7** for seamless navigation
- **Vanilla CSS** with CSS custom properties
- **Google Fonts** – Rubik font family

## 📐 Design

- Mobile-first layout (375 × 812 viewport)
- Centered device frame on desktop screens
- Responsive – adapts to mobile screens without device frame
- Pixel-perfect match to Adobe XD design specs

## 🏃 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
src/
├── main.jsx              # Entry point with BrowserRouter
├── App.jsx               # Routes configuration
├── index.css             # Global design system & tokens
└── pages/
    ├── Landing/
    │   ├── Landing.jsx   # Welcome screen
    │   └── Landing.css
    ├── Login/
    │   ├── Login.jsx     # Sign in screen
    │   └── Login.css
    ├── Signup/
    │   ├── Signup.jsx    # Registration screen
    │   └── Signup.css
    └── Profile/
        ├── Profile.jsx   # Account settings screen
        └── Profile.css
```

## 📄 Design Reference

[Adobe XD Design](https://xd.adobe.com/view/b68eea25-003d-4a5d-8fdd-d463eeb20b32-e3dd)
