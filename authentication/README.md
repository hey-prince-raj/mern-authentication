# MERN Stack Authentication Boilerplate

A complete MERN (MongoDB, Express, React, Node.js) stack boilerplate with authentication structure ready for implementation.

## Project Structure

```
scaleUp/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   └── authController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── authRoutes.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   └── PrivateRoute.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── Dashboard.js
│   │   ├── services/
│   │   │   └── authService.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── .env.example
├── .gitignore
└── README.md
```

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory (copy from `.env.example`):
```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mern-auth
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=30d
NODE_ENV=development
```

4. Start the development server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory:
```bash
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm start
```

## Features

### Backend
- Express.js server setup
- MongoDB connection with Mongoose
- Authentication routes structure
- JWT middleware structure
- User model schema
- Error handling middleware
- CORS configuration

### Frontend
- React Router setup
- Authentication context (React Context API)
- Protected routes component
- Login, Register, and Dashboard pages
- API service layer with Axios
- Token management structure

## Implementation Notes

All authentication logic is marked with `TODO` comments. You need to implement:

1. **Backend:**
   - Password hashing (bcryptjs)
   - JWT token generation and verification
   - User registration and login logic
   - Protected route middleware
   - Token validation

2. **Frontend:**
   - API calls in authService
   - Token storage and retrieval
   - User state management
   - Authentication flow in AuthContext

## Available Scripts

### Backend
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

### Frontend
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests

## Technologies Used

- **Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs
- **Frontend:** React, React Router, Axios, Context API
- **Development:** Nodemon, React Scripts

## License

ISC

