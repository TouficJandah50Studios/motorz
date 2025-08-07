# Motorz Project

A comprehensive automotive marketplace platform consisting of:

## 📱 Mobile App (Flutter)
- **Location**: `motorz_app/`
- **Platform**: Cross-platform mobile application
- **Features**: User authentication, car listings, favorites, profile management

## 🌐 Web App (ReactJS/Next.js)
- **Location**: `motorz_web/`
- **Platform**: Web application
- **Features**: Admin panel, car management, user management

## Project Structure

```
motorz/
├── motorz_app/               # Flutter mobile app
├── motorz_web/               # ReactJS (Next.js) website
├── README.md
└── .gitignore
```

## Getting Started

### Mobile App (Flutter)
1. Navigate to `motorz_app/`
2. Run `flutter pub get`
3. Run `flutter run`

### Web App (ReactJS)
1. Navigate to `motorz_web/`
2. Run `npm install`
3. Run `npm run dev`

## Architecture

- **Mobile**: Clean Architecture with feature-first approach
- **Web**: Component-based architecture with Next.js
- **State Management**: Riverpod (Flutter), Context API (React)
- **Localization**: Arabic/English support