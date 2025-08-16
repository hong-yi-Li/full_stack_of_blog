# Blog Backend API

A full-stack blog application backend built with Node.js, Express, and MongoDB. This backend provides authentication, user management, article management, and social features like following users.

## 🚀 Live Demo

- **Frontend URL**: https://comp431hl93finalfront.surge.sh/
- **Backend URL**: https://comp431hl93server-dcac52a5a693.herokuapp.com/

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT, Passport.js, Google OAuth 2.0
- **File Upload**: Multer + Cloudinary
- **Session Management**: Express-session
- **Security**: CORS, Cookie-parser, MD5 hashing

## 📁 Project Structure

```
back_end/
├── index.js                 # Main server entry point
├── package.json            # Dependencies and scripts
├── src/
│   ├── auth.js            # Authentication routes and logic
│   ├── articles.js        # Article management routes
│   ├── following.js       # User following functionality
│   ├── profile.js         # User profile management
│   ├── uploadCloudinary.js # Cloudinary image upload utility
│   └── schemas/           # MongoDB schemas
│       ├── userSchema.js  # User data model
│       ├── profileSchema.js # Profile data model
│       └── articleSchema.js # Article data model
```

## 🗄️ Database Schemas

### User Schema
- `username`: Unique username (required)
- `created`: Account creation date
- `salt`: Password salt for security
- `hash`: Hashed password
- `userid`: Unique numeric identifier
- `following`: Array of usernames being followed
- `google`: Google OAuth integration fields

### Profile Schema
- `username`: Links to user account
- `accountname`: Display name
- `email`: User email address
- `dob`: Date of birth
- `phone`: Phone number
- `zipcode`: ZIP code
- `headline`: User bio/headline
- `avatar`: Profile picture URL

### Article Schema
- `author`: Article author username
- `userid`: Author's user ID
- `id`: Unique article identifier
- `title`: Article title
- `text`: Article content
- `comments`: Array of comment objects
- `date`: Publication date
- `image`: Associated image URL

## 🔐 Authentication System

The backend implements a comprehensive authentication system:

- **Local Authentication**: Username/password with MD5 hashing and salt
- **Google OAuth 2.0**: Social login integration
- **Session Management**: Cookie-based sessions with secure settings
- **JWT Support**: JSON Web Token implementation
- **Middleware Protection**: Route protection with `isLoggedIn` middleware

## 📡 API Endpoints

### Authentication Routes (`/auth`)
- `POST /login` - User login
- `POST /register` - User registration
- `GET /logout` - User logout
- `GET /google` - Google OAuth initiation
- `GET /google/callback` - Google OAuth callback

### Article Routes (`/articles`)
- `GET /articles` - Retrieve articles (filtered by user/following)
- `GET /articles/:id` - Get specific article or articles by author
- `POST /articles` - Create new article with optional image upload
- `PUT /articles/:id` - Update article content or add comments

### Profile Routes (`/profile`)
- `GET /profile/:username` - Get user profile
- `PUT /profile/:username` - Update user profile
- `PUT /profile/:username/headline` - Update user headline
- `PUT /profile/:username/email` - Update user email
- `PUT /profile/:username/zipcode` - Update user ZIP code
- `PUT /profile/:username/phone` - Update user phone
- `PUT /profile/:username/dob` - Update user date of birth
- `PUT /profile/:username/avatar` - Update profile picture

### Following Routes (`/following`)
- `GET /following/:username` - Get list of users being followed
- `PUT /following/:username` - Follow/unfollow a user

## 🖼️ Image Upload

The backend integrates with Cloudinary for image management:
- Supports multiple image formats
- Automatic cloud storage and CDN delivery
- Secure upload with environment variable configuration
- Image URLs stored in article and profile schemas

## 🔧 Environment Variables

Create a `.env` file with the following variables:

```env
MONGO_CONNECT_STRING=your_mongodb_connection_string
CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
GOOGLE_CLIENT_ID=your_google_oauth_client_id
GOOGLE_CLIENT_SECRET=your_google_oauth_client_secret
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB instance
- Cloudinary account
- Google OAuth credentials (optional)

### Installation

1. Clone the repository
2. Navigate to the backend directory:
   ```bash
   cd back_end
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Set up environment variables in `.env` file

5. Start the server:
   ```bash
   npm start
   ```

The server will run on port 3000 by default, or the port specified in the `PORT` environment variable.

## 🧪 Testing

Run tests using Jasmine:
```bash
npm test
```

## 🔒 Security Features

- CORS configuration for frontend origin
- Secure cookie settings (HTTPS only, SameSite=None)
- Password hashing with salt
- Input validation and sanitization
- Protected routes with authentication middleware

## 📝 API Response Format

All API responses follow a consistent format:
- **Success**: `{ result: 'success', data: ... }`
- **Error**: `{ error: 'error message' }`
- **Articles**: `{ articles: [...] }`
- **Profiles**: `{ profile: {...} }`

## 🤝 Contributing

This is a full-stack blog application backend. The frontend is built with React and Redux, communicating with this backend via RESTful API calls.

## 📄 License

ISC License