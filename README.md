# Full-Stack Blog Application

A complete blog platform built with modern web technologies, featuring user authentication, article management, social features, and responsive design.

## 🚀 Live Demo

- **Frontend**: https://comp431hl93finalfront.surge.sh/
- **Backend API**: https://comp431hl93server-dcac52a5a693.herokuapp.com/

## 🔑 Test Credentials

Use these credentials to test the application:
- **Username**: `testuser`
- **Password**: `123456`

## 🏗️ Project Architecture

This is a full-stack application with separate frontend and backend repositories:

```
full_stack_of_blog/
├── front_end/          # React frontend application
├── back_end/           # Node.js/Express backend API
└── README.md           # This file
```

## 🎯 Features

### ✨ User Management
- User registration and authentication
- Google OAuth 2.0 integration
- Profile management with customizable avatars
- Secure password handling with salt hashing

### 📝 Content Management
- Create, edit, and delete blog articles
- Rich text editing capabilities
- Image upload support via Cloudinary
- Comment system on articles

### 👥 Social Features
- Follow/unfollow other users
- Personalized article feed based on following
- User profiles and activity tracking

### 🎨 User Experience
- Responsive design for all devices
- Modern, intuitive interface
- Real-time updates and interactions
- Smooth navigation between pages

## 🛠️ Technology Stack

### Frontend
- **Framework**: React.js with Hooks
- **State Management**: Redux
- **Styling**: CSS3 with responsive design
- **Routing**: React Router
- **Build Tool**: Create React App

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT, Passport.js, Google OAuth
- **File Storage**: Cloudinary
- **Deployment**: Heroku

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB instance
- Cloudinary account (for image uploads)
- Google OAuth credentials (optional)

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd back_end
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file with your configuration:
   ```env
   MONGO_CONNECT_STRING=your_mongodb_connection_string
   CLOUD_NAME=your_cloudinary_cloud_name
   API_KEY=your_cloudinary_api_key
   API_SECRET=your_cloudinary_api_secret
   ```

4. Start the backend server:
   ```bash
   npm start
   ```

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd front_end
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

## 📱 Application Pages

### Landing Page
- User registration and login forms
- Google OAuth integration
- Welcome message and app introduction

### Main Page
- Article feed with following-based filtering
- Create new articles with text and images
- Comment and interact with posts
- Navigation to user profiles

### Profile Page
- User profile information and settings
- Avatar upload and management
- Edit personal details (email, phone, etc.)
- View user's articles and activity

## 🔒 Security Features

- **Authentication**: JWT tokens and secure sessions
- **Password Security**: MD5 hashing with salt
- **CORS Protection**: Configured for specific origins
- **Input Validation**: Server-side validation and sanitization
- **Secure Cookies**: HTTPS-only with proper SameSite settings

## 🧪 Testing

### Backend Tests
```bash
cd back_end
npm test
```

### Frontend Tests
```bash
cd front_end
npm test
```

## 📊 API Documentation

The backend provides a comprehensive REST API with the following main endpoints:

- **Authentication**: `/auth/*` - Login, registration, OAuth
- **Articles**: `/articles/*` - CRUD operations for blog posts
- **Profiles**: `/profile/*` - User profile management
- **Following**: `/following/*` - Social following system

For detailed API documentation, see the [Backend README](back_end/README.md).

## 🌐 Deployment

- **Frontend**: Deployed on Surge.sh for fast global CDN delivery
- **Backend**: Deployed on Heroku with automatic scaling
- **Database**: MongoDB Atlas for cloud database management
- **File Storage**: Cloudinary for image hosting and optimization

## 🤝 Contributing

This is a full-stack blog application demonstrating modern web development practices. The codebase is organized into clear frontend and backend modules with comprehensive documentation.

## 📄 License

ISC License

## 👨‍💻 Developer

Built as a full-stack web development project showcasing:
- Modern JavaScript (ES6+) development
- RESTful API design principles
- Database design and management
- User authentication and security
- Responsive web design
- Cloud deployment and hosting 