import type { Express } from "express";
import { createServer, type Server } from "http";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from './models/User';
import { Listing } from './models/Listing';
import { Booking } from './models/Booking';
import { Review } from './models/Review';
import { authenticateToken, requireOwner, type AuthRequest } from './middleware/auth';
import { connectDB, seedDatabase } from './db';
import { upload, uploadToCloudinary } from './config/cloudinary';

export async function registerRoutes(app: Express): Promise<Server> {
  // Connect to MongoDB
  await connectDB();
  await seedDatabase();

  // Image Upload Route
  app.post('/api/upload', authenticateToken, upload.single('image'), async (req: AuthRequest, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: 'No image file provided' });
      }

      const imageUrl = await uploadToCloudinary(req.file.buffer);
      res.json({ url: imageUrl });
    } catch (error: any) {
      res.status(500).json({ message: error.message || 'Image upload failed' });
    }
  });

  // Auth Routes
  app.post('/api/auth/register', async (req, res) => {
    try {
      const { email, password, name, role } = req.body;

      // Check if user exists
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: 'Email already in use' });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Create user
      const user = await User.create({
        email,
        password: hashedPassword,
        name,
        role,
      });

      // Generate token
      const token = jwt.sign(
        { userId: user._id.toString(), role: user.role },
        process.env.JWT_SECRET!,
        { expiresIn: '30d' }
      );

      res.json({
        user: {
          id: user._id,
          email: user.email,
          name: user.name,
          role: user.role,
          createdAt: user.createdAt,
        },
        token,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message || 'Registration failed' });
    }
  });

  app.post('/api/auth/login', async (req, res) => {
    try {
      const { email, password } = req.body;

      // Find user
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      // Check password
      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      // Generate token
      const token = jwt.sign(
        { userId: user._id.toString(), role: user.role },
        process.env.JWT_SECRET!,
        { expiresIn: '30d' }
      );

      res.json({
        user: {
          id: user._id,
          email: user.email,
          name: user.name,
          role: user.role,
          createdAt: user.createdAt,
        },
        token,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message || 'Login failed' });
    }
  });

  // Listings Routes
  app.get('/api/listings', async (req, res) => {
    try {
      const listings = await Listing.find().sort({ createdAt: -1 });
      res.json(listings.map(l => ({
        id: l._id,
        ownerId: l.ownerId,
        category: l.category,
        name: l.name,
        description: l.description,
        address: l.address,
        location: l.location,
        price: l.price,
        priceUnit: l.priceUnit,
        images: l.images,
        amenities: l.amenities,
        capacity: l.capacity,
        averageRating: l.averageRating,
        reviewCount: l.reviewCount,
        createdAt: l.createdAt,
      })));
    } catch (error: any) {
      res.status(500).json({ message: error.message || 'Failed to fetch listings' });
    }
  });

  app.get('/api/listings/:id', async (req, res) => {
    try {
      const listing = await Listing.findById(req.params.id);
      if (!listing) {
        return res.status(404).json({ message: 'Listing not found' });
      }
      res.json({
        id: listing._id,
        ownerId: listing.ownerId,
        category: listing.category,
        name: listing.name,
        description: listing.description,
        address: listing.address,
        location: listing.location,
        price: listing.price,
        priceUnit: listing.priceUnit,
        images: listing.images,
        amenities: listing.amenities,
        capacity: listing.capacity,
        averageRating: listing.averageRating,
        reviewCount: listing.reviewCount,
        createdAt: listing.createdAt,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message || 'Failed to fetch listing' });
    }
  });

  app.get('/api/listings/owner/:ownerId', authenticateToken, async (req: AuthRequest, res) => {
    try {
      const listings = await Listing.find({ ownerId: req.params.ownerId }).sort({ createdAt: -1 });
      res.json(listings.map(l => ({
        id: l._id,
        ownerId: l.ownerId,
        category: l.category,
        name: l.name,
        description: l.description,
        address: l.address,
        location: l.location,
        price: l.price,
        priceUnit: l.priceUnit,
        images: l.images,
        amenities: l.amenities,
        capacity: l.capacity,
        averageRating: l.averageRating,
        reviewCount: l.reviewCount,
        createdAt: l.createdAt,
      })));
    } catch (error: any) {
      res.status(500).json({ message: error.message || 'Failed to fetch listings' });
    }
  });

  app.post('/api/listings', authenticateToken, requireOwner, async (req: AuthRequest, res) => {
    try {
      const listing = await Listing.create({
        ...req.body,
        ownerId: req.userId,
      });

      res.status(201).json({
        id: listing._id,
        ownerId: listing.ownerId,
        category: listing.category,
        name: listing.name,
        description: listing.description,
        address: listing.address,
        location: listing.location,
        price: listing.price,
        priceUnit: listing.priceUnit,
        images: listing.images,
        amenities: listing.amenities,
        capacity: listing.capacity,
        averageRating: listing.averageRating,
        reviewCount: listing.reviewCount,
        createdAt: listing.createdAt,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message || 'Failed to create listing' });
    }
  });

  app.put('/api/listings/:id', authenticateToken, requireOwner, async (req: AuthRequest, res) => {
    try {
      const listing = await Listing.findById(req.params.id);
      if (!listing) {
        return res.status(404).json({ message: 'Listing not found' });
      }

      // Check ownership
      if (listing.ownerId.toString() !== req.userId) {
        return res.status(403).json({ message: 'Not authorized to update this listing' });
      }

      const updated = await Listing.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

      res.json({
        id: updated!._id,
        ownerId: updated!.ownerId,
        category: updated!.category,
        name: updated!.name,
        description: updated!.description,
        address: updated!.address,
        location: updated!.location,
        price: updated!.price,
        priceUnit: updated!.priceUnit,
        images: updated!.images,
        amenities: updated!.amenities,
        capacity: updated!.capacity,
        averageRating: updated!.averageRating,
        reviewCount: updated!.reviewCount,
        createdAt: updated!.createdAt,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message || 'Failed to update listing' });
    }
  });

  app.delete('/api/listings/:id', authenticateToken, requireOwner, async (req: AuthRequest, res) => {
    try {
      const listing = await Listing.findById(req.params.id);
      if (!listing) {
        return res.status(404).json({ message: 'Listing not found' });
      }

      // Check ownership
      if (listing.ownerId.toString() !== req.userId) {
        return res.status(403).json({ message: 'Not authorized to delete this listing' });
      }

      await Listing.findByIdAndDelete(req.params.id);
      res.json({ message: 'Listing deleted successfully' });
    } catch (error: any) {
      res.status(500).json({ message: error.message || 'Failed to delete listing' });
    }
  });

  // Bookings Routes
  app.get('/api/bookings/user/:userId', authenticateToken, async (req: AuthRequest, res) => {
    try {
      const bookings = await Booking.find({ userId: req.params.userId })
        .populate('listingId')
        .sort({ createdAt: -1 });

      res.json(bookings.map(b => ({
        id: b._id,
        userId: b.userId,
        listingId: b.listingId,
        startDate: b.startDate,
        endDate: b.endDate,
        totalPrice: b.totalPrice,
        status: b.status,
        guests: b.guests,
        createdAt: b.createdAt,
        listing: {
          id: (b.listingId as any)._id,
          category: (b.listingId as any).category,
          name: (b.listingId as any).name,
          location: (b.listingId as any).location,
          images: (b.listingId as any).images,
        },
        user: { id: b.userId, name: '', email: '' },
      })));
    } catch (error: any) {
      res.status(500).json({ message: error.message || 'Failed to fetch bookings' });
    }
  });

  app.get('/api/bookings/owner/:ownerId', authenticateToken, async (req: AuthRequest, res) => {
    try {
      const listings = await Listing.find({ ownerId: req.params.ownerId });
      const listingIds = listings.map(l => l._id);

      const bookings = await Booking.find({ listingId: { $in: listingIds } })
        .populate('listingId')
        .populate('userId')
        .sort({ createdAt: -1 });

      res.json(bookings.map(b => ({
        id: b._id,
        userId: b.userId,
        listingId: b.listingId,
        startDate: b.startDate,
        endDate: b.endDate,
        totalPrice: b.totalPrice,
        status: b.status,
        guests: b.guests,
        createdAt: b.createdAt,
        listing: {
          id: (b.listingId as any)._id,
          category: (b.listingId as any).category,
          name: (b.listingId as any).name,
          location: (b.listingId as any).location,
          images: (b.listingId as any).images,
        },
        user: {
          id: (b.userId as any)._id,
          name: (b.userId as any).name,
          email: (b.userId as any).email,
        },
      })));
    } catch (error: any) {
      res.status(500).json({ message: error.message || 'Failed to fetch bookings' });
    }
  });

  app.post('/api/bookings', authenticateToken, async (req: AuthRequest, res) => {
    try {
      // Check for overlapping bookings
      const { listingId, startDate, endDate } = req.body;
      const overlapping = await Booking.findOne({
        listingId,
        status: 'confirmed',
        $or: [
          { startDate: { $lte: new Date(endDate) }, endDate: { $gte: new Date(startDate) } },
        ],
      });

      if (overlapping) {
        return res.status(400).json({ message: 'This listing is already booked for the selected dates' });
      }

      const booking = await Booking.create({
        ...req.body,
        userId: req.userId,
      });

      res.status(201).json({
        id: booking._id,
        userId: booking.userId,
        listingId: booking.listingId,
        startDate: booking.startDate,
        endDate: booking.endDate,
        totalPrice: booking.totalPrice,
        status: booking.status,
        guests: booking.guests,
        createdAt: booking.createdAt,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message || 'Failed to create booking' });
    }
  });

  // Reviews Routes
  app.get('/api/reviews/:listingId', async (req, res) => {
    try {
      const reviews = await Review.find({ listingId: req.params.listingId })
        .populate('userId')
        .sort({ createdAt: -1 });

      res.json(reviews.map(r => ({
        id: r._id,
        userId: r.userId,
        listingId: r.listingId,
        bookingId: r.bookingId,
        rating: r.rating,
        comment: r.comment,
        createdAt: r.createdAt,
        user: {
          id: (r.userId as any)._id,
          name: (r.userId as any).name,
          email: (r.userId as any).email,
        },
      })));
    } catch (error: any) {
      res.status(500).json({ message: error.message || 'Failed to fetch reviews' });
    }
  });

  app.post('/api/reviews', authenticateToken, async (req: AuthRequest, res) => {
    try {
      const review = await Review.create({
        ...req.body,
        userId: req.userId,
      });

      // Update listing average rating
      const reviews = await Review.find({ listingId: req.body.listingId });
      const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
      await Listing.findByIdAndUpdate(req.body.listingId, {
        averageRating: avgRating.toFixed(2),
        reviewCount: reviews.length,
      });

      res.status(201).json({
        id: review._id,
        userId: review.userId,
        listingId: review.listingId,
        bookingId: review.bookingId,
        rating: review.rating,
        comment: review.comment,
        createdAt: review.createdAt,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message || 'Failed to create review' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
