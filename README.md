# 🌍 TravelHub - Modern Travel Booking Platform

A full-stack travel booking web application with authentication, user and admin dashboards, built with React, Node.js, Express, and MongoDB.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Scaling & Production](#scaling--production)
- [Postman Collection](#postman-collection)

## ✨ Features

### User Features
- ✅ User authentication (Register/Login/Logout)
- ✅ Browse and search tourist destinations
- ✅ Advanced filtering (location, category, price range)
- ✅ Detailed place information with image gallery
- ✅ Book tours with date selection
- ✅ View and manage bookings
- ✅ User profile management
- ✅ Responsive design with smooth animations

### Admin Features
- ✅ Separate admin dashboard
- ✅ Manage tourist places (Create, Read, Update, Delete)
- ✅ View all user bookings
- ✅ Update booking status (pending/confirmed/cancelled)
- ✅ Analytics dashboard with statistics
- ✅ Real-time data management

### Technical Features
- ✅ JWT-based authentication
- ✅ Role-based access control (USER/ADMIN)
- ✅ Form validation with Zod
- ✅ Error handling and loading states
- ✅ Toast notifications
- ✅ Protected routes
- ✅ RESTful API design
- ✅ MongoDB indexing for performance
- ✅ Responsive UI with Tailwind CSS
- ✅ Smooth animations with Framer Motion

## 🛠 Tech Stack

### Frontend
- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Forms:** React Hook Form + Zod validation
- **HTTP Client:** Axios
- **Routing:** React Router v6
- **Icons:** Lucide React
- **State Management:** Context API

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT (jsonwebtoken)
- **Password Hashing:** bcryptjs
- **Validation:** Zod
- **CORS:** cors middleware

## 📁 Project Structure

```
travel-booking-platform/
├── backend/
│   ├── src/
│   │   ├── controllers/       # Request handlers
│   │   │   ├── auth.controller.js
│   │   │   ├── user.controller.js
│   │   │   ├── place.controller.js
│   │   │   └── booking.controller.js
│   │   ├── models/            # MongoDB schemas
│   │   │   ├── User.model.js
│   │   │   ├── Place.model.js
│   │   │   └── Booking.model.js
│   │   ├── routes/            # API routes
│   │   │   ├── auth.routes.js
│   │   │   ├── user.routes.js
│   │   │   ├── place.routes.js
│   │   │   └── booking.routes.js
│   │   ├── middleware/        # Custom middleware
│   │   │   ├── auth.middleware.js
│   │   │   ├── error.middleware.js
│   │   │   └── validation.middleware.js
│   │   ├── utils/             # Utility functions
│   │   │   ├── jwt.utils.js
│   │   │   └── validation.schemas.js
│   │   ├── scripts/           # Database scripts
│   │   │   └── seed.js
│   │   └── server.js          # Entry point
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/        # Reusable components
    │   │   ├── Layout.tsx
    │   │   ├── Navbar.tsx
    │   │   ├── Footer.tsx
    │   │   ├── ProtectedRoute.tsx
    │   │   ├── AdminRoute.tsx
    │   │   └── Toast.tsx
    │   ├── pages/
    │   │   ├── auth/          # Authentication pages
    │   │   │   ├── Login.tsx
    │   │   │   └── Register.tsx
    │   │   ├── user/          # User pages
    │   │   │   ├── Home.tsx
    │   │   │   ├── PlaceDetail.tsx
    │   │   │   ├── MyBookings.tsx
    │   │   │   └── Profile.tsx
    │   │   └── admin/         # Admin pages
    │   │       ├── AdminDashboard.tsx
    │   │       ├── ManagePlaces.tsx
    │   │       └── ManageBookings.tsx
    │   ├── context/           # Context providers
    │   │   ├── AuthContext.tsx
    │   │   └── ToastContext.tsx
    │   ├── services/          # API services
    │   │   └── api.ts
    │   ├── App.tsx
    │   ├── main.tsx
    │   └── index.css
    ├── .env.example
    ├── vite.config.ts
    ├── tailwind.config.js
    └── package.json
```

## 🚀 Installation

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (v6 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/travel_booking
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRES_IN=30d
FRONTEND_URL=http://localhost:5173
```

5. Seed the database (optional but recommended):
```bash
npm run seed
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

3. Create environment file:
```bash
cp .env.example .env
```

4. Update `.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

## ⚙️ Configuration

### MongoDB Setup

**Local MongoDB:**
```bash
# Start MongoDB service
sudo systemctl start mongod

# Or using MongoDB Compass, connect to:
mongodb://localhost:27017
```

**MongoDB Atlas (Cloud):**
1. Create a cluster at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Get connection string
3. Update `MONGODB_URI` in backend `.env`

### JWT Secret

Generate a secure JWT secret:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

## 🏃 Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Server runs on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Frontend runs on `http://localhost:5173`

### Production Mode

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+1234567890"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Registration successful",
  "data": {
    "user": {
      "_id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "USER"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Logout
```http
POST /auth/logout
Authorization: Bearer {token}
```

### User Endpoints

#### Get Profile
```http
GET /user/profile
Authorization: Bearer {token}
```

#### Update Profile
```http
PUT /user/profile
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "John Updated",
  "phone": "+1234567890",
  "avatar": "https://example.com/avatar.jpg"
}
```

### Places Endpoints

#### Get All Places
```http
GET /places?location=Maldives&category=beach&minPrice=1000&maxPrice=5000&featured=true
```

#### Get Place by ID
```http
GET /places/:id
```

#### Create Place (Admin Only)
```http
POST /places
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "title": "Paradise Island",
  "description": "Beautiful tropical destination...",
  "location": "Maldives",
  "price": 2500,
  "duration": 7,
  "maxGroupSize": 10,
  "images": ["url1", "url2"],
  "category": "beach",
  "featured": true,
  "amenities": ["Pool", "Spa", "Restaurant"]
}
```

#### Update Place (Admin Only)
```http
PUT /places/:id
Authorization: Bearer {admin_token}
Content-Type: application/json
```

#### Delete Place (Admin Only)
```http
DELETE /places/:id
Authorization: Bearer {admin_token}
```

### Booking Endpoints

#### Create Booking
```http
POST /bookings
Authorization: Bearer {token}
Content-Type: application/json

{
  "placeId": "place_id_here",
  "bookingDate": "2024-12-25",
  "travelers": 2,
  "notes": "Anniversary trip"
}
```

#### Get User Bookings
```http
GET /bookings/me
Authorization: Bearer {token}
```

#### Get All Bookings (Admin Only)
```http
GET /bookings
Authorization: Bearer {admin_token}
```

#### Update Booking Status (Admin Only)
```http
PUT /bookings/:id/status
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "status": "confirmed"
}
```

### Response Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

## 🔒 Security Features

1. **Password Security:**
   - Passwords hashed with bcrypt (12 rounds)
   - Never returned in API responses

2. **JWT Authentication:**
   - Secure token generation
   - Token expiration (30 days default)
   - Bearer token authentication

3. **Role-Based Access:**
   - USER and ADMIN roles
   - Protected routes on frontend and backend
   - Middleware authorization checks

4. **Input Validation:**
   - Zod schema validation
   - Mongoose schema validation
   - XSS protection via sanitization

5. **CORS:**
   - Configured for specific origins
   - Credentials support

## 📈 Scaling & Production

### Frontend Scaling

**1. Build Optimization:**
```bash
npm run build
```
- Code splitting with Vite
- Tree shaking
- Minification
- Asset optimization

**2. CDN Deployment:**
- Deploy to Vercel, Netlify, or AWS S3 + CloudFront
- Enable gzip/brotli compression
- Set proper cache headers

**3. Performance:**
- Lazy loading routes with React.lazy()
- Image optimization (WebP format, lazy loading)
- Code splitting per route
- Memoization for expensive computations

### Backend Scaling

**1. Horizontal Scaling:**
```
Load Balancer (NGINX)
    ↓
[Node Server 1] [Node Server 2] [Node Server 3]
    ↓
MongoDB Replica Set
```

**2. Caching Strategy:**
```javascript
// Redis caching for frequently accessed data
import Redis from 'ioredis';
const redis = new Redis();

// Cache tourist places
const getCachedPlaces = async () => {
  const cached = await redis.get('places');
  if (cached) return JSON.parse(cached);
  
  const places = await Place.find();
  await redis.setex('places', 3600, JSON.stringify(places));
  return places;
};
```

**3. Database Optimization:**
- Indexing strategy already implemented
- Connection pooling
- Read replicas for scaling reads
- Sharding for large datasets

**4. Load Balancing:**
```nginx
# nginx.conf
upstream backend {
    least_conn;
    server backend1.example.com:5000;
    server backend2.example.com:5000;
    server backend3.example.com:5000;
}

server {
    listen 80;
    location /api {
        proxy_pass http://backend;
    }
}
```

**5. Environment Configuration:**
```env
# Production .env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/production
JWT_SECRET=super_secure_production_secret
REDIS_URL=redis://production-redis:6379
```

### Database Indexing

Already implemented in models:
```javascript
// User model
userSchema.index({ email: 1 });

// Place model
placeSchema.index({ location: 1, price: 1 });
placeSchema.index({ featured: -1, rating: -1 });
placeSchema.index({ category: 1 });

// Booking model
bookingSchema.index({ user: 1, createdAt: -1 });
bookingSchema.index({ place: 1, bookingDate: 1 });
bookingSchema.index({ status: 1 });
```

### Monitoring & Logging

**Recommended tools:**
- **Application Monitoring:** New Relic, DataDog, or PM2
- **Error Tracking:** Sentry
- **Logging:** Winston + Elasticsearch + Kibana (ELK stack)
- **Uptime Monitoring:** UptimeRobot, Pingdom

**Example logging setup:**
```javascript
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple()
  }));
}
```

## 📮 Postman Collection

Create a new Postman collection with these requests:

### 1. Auth Folder

**Register**
- Method: POST
- URL: `{{base_url}}/auth/register`
- Body (JSON):
```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "test123",
  "phone": "+1234567890"
}
```

**Login**
- Method: POST
- URL: `{{base_url}}/auth/login`
- Body (JSON):
```json
{
  "email": "test@example.com",
  "password": "test123"
}
```
- Tests: Save token to environment

**Logout**
- Method: POST
- URL: `{{base_url}}/auth/logout`
- Auth: Bearer Token

### 2. Places Folder

**Get All Places**
- Method: GET
- URL: `{{base_url}}/places?location=Maldives`

**Get Place Details**
- Method: GET
- URL: `{{base_url}}/places/:id`

**Create Place (Admin)**
- Method: POST
- URL: `{{base_url}}/places`
- Auth: Bearer Token (Admin)
- Body: See API docs

**Update Place (Admin)**
- Method: PUT
- URL: `{{base_url}}/places/:id`
- Auth: Bearer Token (Admin)

**Delete Place (Admin)**
- Method: DELETE
- URL: `{{base_url}}/places/:id`
- Auth: Bearer Token (Admin)

### 3. Bookings Folder

**Create Booking**
- Method: POST
- URL: `{{base_url}}/bookings`
- Auth: Bearer Token
- Body: See API docs

**Get My Bookings**
- Method: GET
- URL: `{{base_url}}/bookings/me`
- Auth: Bearer Token

**Get All Bookings (Admin)**
- Method: GET
- URL: `{{base_url}}/bookings`
- Auth: Bearer Token (Admin)

**Update Booking Status (Admin)**
- Method: PUT
- URL: `{{base_url}}/bookings/:id/status`
- Auth: Bearer Token (Admin)

### Environment Variables
```
base_url: http://localhost:5000/api
token: (auto-saved from login)
admin_token: (from admin login)
```

## 🎯 Default Credentials

After running the seed script:

**Admin:**
- Email: `admin@travelhub.com`
- Password: `admin123`

**User:**
- Email: `user@example.com`
- Password: `password123`

## 🐛 Troubleshooting

### Common Issues

**MongoDB Connection Failed:**
```bash
# Check if MongoDB is running
sudo systemctl status mongod

# Start MongoDB
sudo systemctl start mongod
```

**Port Already in Use:**
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or use different port in .env
PORT=5001
```

**CORS Errors:**
- Ensure `FRONTEND_URL` in backend `.env` matches your frontend URL
- Check CORS configuration in `server.js`

**JWT Verification Failed:**
- Clear localStorage in browser
- Check JWT_SECRET matches between requests
- Verify token hasn't expired

## 📝 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📧 Support

For issues or questions, please open an issue on GitHub or contact the development team.

---

**Built with ❤️ by the TravelHub Team**