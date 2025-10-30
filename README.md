# StayEase Plus

A complete full-stack MERN (MongoDB, Express, React, Node.js) booking platform for Hotels, Gyms, and Cafes with dual-role authentication and comprehensive booking management.

## 🌟 Features

### For Customers (Users)
- **Browse & Discover**: Explore hotels, gyms, and cafes with beautiful card layouts
- **Advanced Filtering**: Filter by location, price range, and category
- **Detailed Listings**: View comprehensive information, images, amenities, and reviews
- **Easy Booking**: Book venues with date selection and guest management
- **Reviews & Ratings**: Leave ratings and reviews for visited venues
- **Personal Dashboard**: View booking history and manage reservations

### For Business Owners
- **Full CRUD Control**: Create, read, update, and delete property listings
- **Multi-Category Support**: List hotels, gyms, or cafes with category-specific pricing
- **Image Management**: Upload multiple images per listing
- **Booking Management**: View and track all bookings received
- **Review Monitoring**: See all customer reviews and ratings
- **Owner Dashboard**: Comprehensive management interface

### Technical Features
- **JWT Authentication**: Secure role-based authentication (User/Owner)
- **MongoDB Database**: Persistent data storage with Mongoose ODM
- **Cloudinary Integration**: Professional image hosting and management
- **Responsive Design**: Beautiful UI that works on all devices
- **Real-time Updates**: React Query for efficient data synchronization
- **Form Validation**: Comprehensive client and server-side validation
- **Availability Checking**: Prevents double bookings with overlap detection

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- MongoDB Atlas account (free tier works)
- Cloudinary account (free tier works)

### Installation

1. **Clone and Install Dependencies**
   ```bash
   npm install
   ```

2. **Set Up Environment Variables**
   
   The required environment variables are already configured in Replit Secrets:
   - `MONGO_URI` - MongoDB Atlas connection string
   - `JWT_SECRET` - Secret key for JWT tokens
   - `CLOUDINARY_CLOUD_NAME` - Cloudinary cloud name
   - `CLOUDINARY_API_KEY` - Cloudinary API key
   - `CLOUDINARY_API_SECRET` - Cloudinary API secret
   - `SESSION_SECRET` - Session secret key

   For local development, copy `.env.example` to `.env` and fill in your values.

3. **Run the Application**
   ```bash
   npm run dev
   ```

   This starts both the Express backend (port 5000) and Vite frontend concurrently.

4. **Access the Application**
   - Frontend: `http://localhost:5000`
   - Backend API: `http://localhost:5000/api`

## 📁 Project Structure

```
stayease-plus/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components (routes)
│   │   ├── lib/           # Utilities and context
│   │   └── hooks/         # Custom React hooks
│   └── index.html
├── server/                # Express backend
│   ├── models/           # Mongoose models
│   ├── middleware/       # Auth middleware
│   ├── routes.ts         # API routes
│   └── db.ts            # Database connection & seeding
├── shared/               # Shared types and schemas
│   └── schema.ts        # TypeScript interfaces & Zod schemas
└── README.md
```

## 🔐 Authentication

The application supports two user roles:

1. **Customer (user)**: Can browse listings, make bookings, and leave reviews
2. **Business Owner (owner)**: Can create and manage listings, view bookings

### Test Accounts

After seeding, you can use these test accounts:

**Customer Account:**
- Email: `user@example.com`
- Password: `password123`

**Owner Accounts:**
- Hotel Owner: `hotel.owner@example.com` / `password123`
- Gym Owner: `gym.owner@example.com` / `password123`
- Cafe Owner: `cafe.owner@example.com` / `password123`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Listings
- `GET /api/listings` - Get all listings
- `GET /api/listings/:id` - Get single listing
- `GET /api/listings/owner/:ownerId` - Get owner's listings (auth required)
- `POST /api/listings` - Create listing (owner only)
- `PUT /api/listings/:id` - Update listing (owner only)
- `DELETE /api/listings/:id` - Delete listing (owner only)

### Bookings
- `GET /api/bookings/user/:userId` - Get user's bookings (auth required)
- `GET /api/bookings/owner/:ownerId` - Get bookings for owner's listings (auth required)
- `POST /api/bookings` - Create booking (auth required)

### Reviews
- `GET /api/reviews/:listingId` - Get reviews for a listing
- `POST /api/reviews` - Create review (auth required)

## 🎨 Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Wouter** - Lightweight routing
- **TanStack Query** - Data fetching and caching
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Lucide React** - Icons
- **date-fns** - Date formatting

### Backend
- **Node.js & Express** - Server framework
- **MongoDB & Mongoose** - Database and ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **Cloudinary** - Image storage
- **TypeScript** - Type safety

## 🗄️ Database Schema

### User
- email, password, name, role (user/owner), createdAt

### Listing
- ownerId, category, name, description, address, location
- price, priceUnit, images[], amenities[], capacity
- averageRating, reviewCount, createdAt

### Booking
- userId, listingId, startDate, endDate, totalPrice
- status, guests, createdAt

### Review
- userId, listingId, bookingId, rating (1-5), comment, createdAt

## 🌐 Deployment

The application is configured to run on Replit with automatic deployments. The Vite dev server and Express backend run on the same port (5000) for simplified deployment.

## 🛠️ Development

### Adding New Features
1. Define data models in `shared/schema.ts`
2. Create Mongoose models in `server/models/`
3. Add API routes in `server/routes.ts`
4. Build React components in `client/src/components/`
5. Create pages in `client/src/pages/`
6. Update routing in `client/src/App.tsx`

### Database Seeding
The database is automatically seeded with sample data on first run:
- 3 hotels, 3 gyms, 3 cafes
- 4 test user accounts (1 customer, 3 owners)

To re-seed, delete all documents and restart the server.

## 📝 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 💡 Features to Add

- Payment integration (Stripe)
- Real-time chat between users and owners
- Email notifications for bookings
- Advanced search with maps
- Booking cancellation
- Admin panel
- Analytics dashboard for owners

## 🐛 Known Issues

None at this time. Please report any bugs you find!

---

Built with ❤️ using the MERN stack
