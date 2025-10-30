import mongoose from 'mongoose';

export async function connectDB() {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) {
      throw new Error('MONGO_URI environment variable is not defined');
    }

    await mongoose.connect(uri);
    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
}

export async function seedDatabase() {
  const { User } = await import('./models/User');
  const { Listing } = await import('./models/Listing');
  const bcrypt = await import('bcryptjs');

  try {
    // Check if data already exists
    const existingListings = await Listing.countDocuments();
    if (existingListings > 0) {
      console.log('📦 Database already seeded');
      return;
    }

    // Create sample owner users
    const hashedPassword = await bcrypt.hash('password123', 10);
    
    const owner1 = await User.create({
      email: 'hotel.owner@example.com',
      password: hashedPassword,
      name: 'Hotel Owner',
      role: 'owner',
    });

    const owner2 = await User.create({
      email: 'gym.owner@example.com',
      password: hashedPassword,
      name: 'Gym Owner',
      role: 'owner',
    });

    const owner3 = await User.create({
      email: 'cafe.owner@example.com',
      password: hashedPassword,
      name: 'Cafe Owner',
      role: 'owner',
    });

    // Create sample user
    await User.create({
      email: 'user@example.com',
      password: hashedPassword,
      name: 'John Doe',
      role: 'user',
    });

    // Hotel image
    const hotelImage = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800';
    const gymImage = 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800';
    const cafeImage = 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800';

    // Sample Hotels
    await Listing.create([
      {
        ownerId: owner1._id,
        category: 'hotel',
        name: 'Grand Plaza Hotel',
        description: 'Experience luxury in the heart of the city with our 5-star accommodations. Featuring spacious rooms, world-class amenities, and exceptional service.',
        address: '123 Main Street, Downtown',
        location: 'New York',
        price: 250,
        priceUnit: 'night',
        images: [hotelImage, hotelImage, hotelImage],
        amenities: ['WiFi', 'Pool', 'Gym', 'Restaurant', 'Spa', 'Parking'],
        capacity: 2,
        averageRating: 4.8,
        reviewCount: 127,
      },
      {
        ownerId: owner1._id,
        category: 'hotel',
        name: 'Seaside Resort',
        description: 'Beachfront paradise with stunning ocean views. Perfect for families and couples looking for a relaxing getaway.',
        address: '456 Beach Road',
        location: 'Miami',
        price: 180,
        priceUnit: 'night',
        images: [hotelImage, hotelImage],
        amenities: ['Beach Access', 'Pool', 'Restaurant', 'WiFi'],
        capacity: 4,
        averageRating: 4.6,
        reviewCount: 89,
      },
      {
        ownerId: owner1._id,
        category: 'hotel',
        name: 'Mountain Lodge',
        description: 'Cozy mountain retreat surrounded by nature. Ideal for hiking enthusiasts and those seeking tranquility.',
        address: '789 Mountain Path',
        location: 'Denver',
        price: 120,
        priceUnit: 'night',
        images: [hotelImage],
        amenities: ['Fireplace', 'Hiking Trails', 'WiFi', 'Restaurant'],
        capacity: 3,
        averageRating: 4.5,
        reviewCount: 56,
      },
    ]);

    // Sample Gyms
    await Listing.create([
      {
        ownerId: owner2._id,
        category: 'gym',
        name: 'FitZone Fitness Center',
        description: 'State-of-the-art fitness facility with modern equipment, personal trainers, and diverse class offerings.',
        address: '321 Fitness Ave',
        location: 'Los Angeles',
        price: 50,
        priceUnit: 'session',
        images: [gymImage, gymImage, gymImage],
        amenities: ['Personal Training', 'Group Classes', 'Sauna', 'Locker Rooms', 'Cardio Equipment'],
        capacity: 50,
        averageRating: 4.7,
        reviewCount: 203,
      },
      {
        ownerId: owner2._id,
        category: 'gym',
        name: 'PowerHouse Gym',
        description: 'Hardcore training facility for serious athletes. Olympic weightlifting platforms and professional coaching.',
        address: '654 Muscle Blvd',
        location: 'Chicago',
        price: 40,
        priceUnit: 'session',
        images: [gymImage, gymImage],
        amenities: ['Weight Training', 'CrossFit', 'Boxing Ring', 'Nutrition Advice'],
        capacity: 30,
        averageRating: 4.9,
        reviewCount: 167,
      },
      {
        ownerId: owner2._id,
        category: 'gym',
        name: 'Yoga & Wellness Studio',
        description: 'Peaceful space for yoga, meditation, and holistic wellness. All levels welcome.',
        address: '987 Zen Street',
        location: 'San Francisco',
        price: 35,
        priceUnit: 'session',
        images: [gymImage],
        amenities: ['Yoga Classes', 'Meditation', 'Massage Therapy', 'Wellness Programs'],
        capacity: 25,
        averageRating: 4.8,
        reviewCount: 94,
      },
    ]);

    // Sample Cafes
    await Listing.create([
      {
        ownerId: owner3._id,
        category: 'cafe',
        name: 'The Daily Grind',
        description: 'Artisan coffee shop with locally roasted beans and homemade pastries. Perfect workspace with fast WiFi.',
        address: '159 Coffee Lane',
        location: 'Seattle',
        price: 5,
        priceUnit: 'hour',
        images: [cafeImage, cafeImage, cafeImage],
        amenities: ['WiFi', 'Outdoor Seating', 'Pastries', 'Specialty Coffee', 'Workspace'],
        capacity: 40,
        averageRating: 4.6,
        reviewCount: 312,
      },
      {
        ownerId: owner3._id,
        category: 'cafe',
        name: 'Urban Espresso Bar',
        description: 'Trendy espresso bar in the heart of downtown. Quick service for busy professionals.',
        address: '753 Urban Street',
        location: 'New York',
        price: 8,
        priceUnit: 'hour',
        images: [cafeImage, cafeImage],
        amenities: ['WiFi', 'Express Service', 'Grab & Go', 'Mobile Ordering'],
        capacity: 25,
        averageRating: 4.4,
        reviewCount: 178,
      },
      {
        ownerId: owner3._id,
        category: 'cafe',
        name: 'Cozy Corner Cafe',
        description: 'Warm, inviting cafe with comfortable seating and a community atmosphere. Great for meetings or studying.',
        address: '246 Comfort Road',
        location: 'Boston',
        price: 6,
        priceUnit: 'hour',
        images: [cafeImage],
        amenities: ['WiFi', 'Board Games', 'Book Library', 'Live Music', 'Pet Friendly'],
        capacity: 35,
        averageRating: 4.7,
        reviewCount: 241,
      },
    ]);

    console.log('✅ Database seeded successfully with sample data');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  }
}
