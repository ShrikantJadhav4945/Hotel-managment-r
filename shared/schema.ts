import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, decimal, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table with role-based authentication
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  role: text("role").notNull(), // 'user' or 'owner'
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Listings table (Hotels, Gyms, Cafes)
export const listings = pgTable("listings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  ownerId: varchar("owner_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  category: text("category").notNull(), // 'hotel', 'gym', 'cafe'
  name: text("name").notNull(),
  description: text("description").notNull(),
  address: text("address").notNull(),
  location: text("location").notNull(), // City/area for filtering
  price: integer("price").notNull(),
  priceUnit: text("price_unit").notNull(), // 'night', 'session', 'hour'
  images: text("images").array().notNull().default(sql`ARRAY[]::text[]`),
  amenities: text("amenities").array().notNull().default(sql`ARRAY[]::text[]`),
  capacity: integer("capacity").notNull().default(1),
  averageRating: decimal("average_rating", { precision: 3, scale: 2 }).default('0'),
  reviewCount: integer("review_count").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Bookings table
export const bookings = pgTable("bookings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  listingId: varchar("listing_id").notNull().references(() => listings.id, { onDelete: 'cascade' }),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  totalPrice: integer("total_price").notNull(),
  status: text("status").notNull().default('confirmed'), // 'confirmed', 'cancelled'
  guests: integer("guests").notNull().default(1),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Reviews table
export const reviews = pgTable("reviews", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  listingId: varchar("listing_id").notNull().references(() => listings.id, { onDelete: 'cascade' }),
  bookingId: varchar("booking_id").references(() => bookings.id, { onDelete: 'set null' }),
  rating: integer("rating").notNull(), // 1-5 stars
  comment: text("comment").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Insert schemas for validation
export const insertUserSchema = createInsertSchema(users, {
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  role: z.enum(['user', 'owner']),
}).omit({ id: true, createdAt: true });

export const insertListingSchema = createInsertSchema(listings, {
  category: z.enum(['hotel', 'gym', 'cafe']),
  name: z.string().min(3, "Name must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  address: z.string().min(5, "Address is required"),
  location: z.string().min(2, "Location is required"),
  price: z.number().positive("Price must be a positive number"),
  priceUnit: z.enum(['night', 'session', 'hour']),
  capacity: z.number().int().positive().default(1),
}).omit({ id: true, createdAt: true, averageRating: true, reviewCount: true });

export const insertBookingSchema = createInsertSchema(bookings, {
  startDate: z.string().or(z.date()),
  endDate: z.string().or(z.date()),
  totalPrice: z.number().positive("Total price must be positive"),
  guests: z.number().int().positive().default(1),
  status: z.enum(['confirmed', 'cancelled']).default('confirmed'),
}).omit({ id: true, createdAt: true });

export const insertReviewSchema = createInsertSchema(reviews, {
  rating: z.number().int().min(1).max(5),
  comment: z.string().min(10, "Review must be at least 10 characters"),
}).omit({ id: true, createdAt: true });

// Login schema
export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

// TypeScript types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertListing = z.infer<typeof insertListingSchema>;
export type Listing = typeof listings.$inferSelect;

export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type Booking = typeof bookings.$inferSelect;

export type InsertReview = z.infer<typeof insertReviewSchema>;
export type Review = typeof reviews.$inferSelect;

export type LoginCredentials = z.infer<typeof loginSchema>;

// Additional types for API responses
export type ListingWithOwner = Listing & {
  owner: Pick<User, 'id' | 'name' | 'email'>;
};

export type BookingWithDetails = Booking & {
  listing: Listing;
  user: Pick<User, 'id' | 'name' | 'email'>;
};

export type ReviewWithUser = Review & {
  user: Pick<User, 'id' | 'name' | 'email'>;
};
