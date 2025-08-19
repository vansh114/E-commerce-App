# E-commerce App

A full-stack e-commerce application with a React Native mobile frontend and Node.js/Express.js backend. The app provides a complete shopping experience with product browsing, cart management, user authentication, and order processing.

## Project Overview

This e-commerce application consists of two main components:

1. **Mobile App**: A React Native application built with Expo that provides a user-friendly interface for customers to browse products, manage their cart, place orders, and update their profile.

2. **Backend Server**: An Express.js server that handles API requests, user authentication, database operations, and business logic.

## Main Features

- **User Authentication**: Register, login, and profile management
- **Product Management**: Product browsing and searching, Category-based product filtering, view product details
- **Shopping Cart**: Add/remove items, update quantities, view cart total
- **Order Processing**: Checkout, order history, order details
- **User Profile**: View and update user information
- **Responsive Mobile UI**: Native mobile experience for Android (and iOS)

## Project Folder Structure

```
├── mobile/                  # React Native mobile app
│   ├── assets/              # App icons and images
│   ├── src/                 # Source code
│   │   ├── components/      # Reusable UI components
│   │   ├── config/          # Configuration files
│   │   ├── context/         # React Context providers
│   │   ├── navigation/      # Navigation configuration
│   │   └── screens/         # App screens
│   ├── App.js               # Main app component
│   └── package.json         # Frontend dependencies and scripts
│
├── server/                  # Node.js/Express.js backend
│   ├── src/                 # Source code
│   │   ├── controllers/     # Request handlers
│   │   ├── middleware/      # Express middleware
│   │   ├── models/          # Mongoose models
│   │   ├── routes/          # API route definitions
│   │   ├── scripts/         # Database seeding scripts
│   │   ├── utils/           # Utility functions
│   │   └── index.js         # Server entry point
│   └── package.json         # Backend dependencies and scripts
│
├── package.json             # Root package.json for dev scripts
└── .gitignore               # Git ignore configuration
```

## Technology Stack

### Mobile App

- **React Native**: Core framework for building the mobile app
- **Expo**: Development platform for React Native
- **React Navigation**: Navigation library for screen management
- **AsyncStorage**: Local storage solution
- **React Context API**: State management
- **react-native-dotenv**: Environment variable management

### Backend

- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **MongoDB**: Database (with Mongoose ODM)
- **JWT**: Authentication mechanism
- **bcryptjs**: Password hashing
- **dotenv**: Environment variable management
- **cors**: Cross-origin resource sharing
- **helmet**: Security middleware

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB instance (local or cloud)
- Expo CLI (for mobile development)
- Android Studio (for Android development)
- Xcode (for iOS development, Mac only)

### Setup

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd ecommerce-app
   ```

2. **Install dependencies for both projects:**

   ```bash
   # Install root dependencies
   npm install

   # Install server dependencies
   cd server
   npm install

   # Install mobile dependencies
   cd ../mobile
   npm install
   ```

3. **Set up environment variables:**

   For server (`.env` file in `server/` directory):

   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/ecommerce-app
   JWT_SECRET=your_jwt_secret_key
   ```

   For mobile (`.env` file in `mobile/` directory):

   ```
   API_URL=http://your-server-ip:5000/api
   ```

4. **Seed the database with sample products:**
   ```bash
   cd server
   npm run seed:products
   ```

## Usage

### Development Mode

1. **Start the server:**

   ```bash
   cd server
   npm run dev
   ```

2. **Start the mobile app:**

   ```bash
   cd mobile
   npm run android  # For Android
   # OR
   npm run ios      # For iOS
   ```

3. **Alternatively, run both simultaneously from the root directory:**
   ```bash
   npm run dev
   ```

### Production Build

```bash
# Build Android APK
cd mobile
npx expo build:android

# Build iOS IPA (Mac only)
cd mobile
npx expo build:ios
```

## Demo Accounts

You can register a new account through the app or use the database seeding script to create test accounts.

## Requirements

### Mobile App

- Android 5.0+ or iOS 11.0+
- Expo Go app (for development testing)

### Server

- Node.js v14+
- MongoDB 4.0+
- Internet connection for external API calls

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

ISC License - See the LICENSE file for details.

## Environment Variables

### Server Environment Variables (`.env`)

- `PORT`: The port on which the server will run
- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT token generation and verification

### Mobile Environment Variables (`.env`)

- `API_URL`: The base URL for API requests to the backend server
