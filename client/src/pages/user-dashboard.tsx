import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/lib/auth-context';
import { Calendar, MapPin, DollarSign } from 'lucide-react';
import type { BookingWithDetails } from '@shared/schema';
import { format } from 'date-fns';
import { Link, useLocation } from 'wouter';

export default function UserDashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  const { data: bookings, isLoading } = useQuery<BookingWithDetails[]>({
    queryKey: ['/api/bookings/user', user?.id],
    enabled: !!user,
  });

  if (!user || user.role !== 'user') {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
        <p className="text-muted-foreground mb-6">This page is only accessible to customer accounts.</p>
        <Button onClick={() => setLocation('/')}>Go Home</Button>
      </div>
    );
  }

  const activeBookings = bookings?.filter((b) => b.status === 'confirmed' && new Date(b.endDate) >= new Date()) || [];
  const pastBookings = bookings?.filter((b) => b.status === 'cancelled' || new Date(b.endDate) < new Date()) || [];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2" data-testid="text-dashboard-title">
          My Dashboard
        </h1>
        <p className="text-muted-foreground">Welcome back, {user.name}!</p>
      </div>

      <Tabs defaultValue="bookings" className="space-y-6">
        <TabsList>
          <TabsTrigger value="bookings" data-testid="tab-bookings">My Bookings</TabsTrigger>
          <TabsTrigger value="profile" data-testid="tab-profile">Profile</TabsTrigger>
        </TabsList>

        <TabsContent value="bookings" className="space-y-6">
          {/* Active Bookings */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">Active Bookings</h2>
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[...Array(2)].map((_, i) => (
                  <div key={i} className="h-48 bg-muted animate-pulse rounded-md" />
                ))}
              </div>
            ) : activeBookings.length === 0 ? (
              <Card className="p-12 text-center">
                <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No active bookings</h3>
                <p className="text-muted-foreground mb-6">
                  Start exploring and book your next adventure
                </p>
                <Link href="/">
                  <Button data-testid="button-browse-listings">Browse Listings</Button>
                </Link>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeBookings.map((booking) => (
                  <Card key={booking.id} className="p-6 hover-elevate transition-all">
                    <div className="flex gap-4">
                      <div className="w-24 h-24 rounded-md overflow-hidden bg-muted shrink-0">
                        <img
                          src={booking.listing.images[0] || '/placeholder.jpg'}
                          alt={booking.listing.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <Badge className="capitalize mb-2" variant="secondary">
                          {booking.listing.category}
                        </Badge>
                        <h3 className="font-semibold text-lg line-clamp-1 mb-2">
                          {booking.listing.name}
                        </h3>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            <span className="line-clamp-1">{booking.listing.location}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>
                              {format(new Date(booking.startDate), 'MMM d')} - {format(new Date(booking.endDate), 'MMM d, yyyy')}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <DollarSign className="w-4 h-4" />
                            <span className="font-medium">${parseFloat(booking.totalPrice).toFixed(2)}</span>
                          </div>
                        </div>
                        <Link href={`/listing/${booking.listing.id}`}>
                          <Button size="sm" variant="outline" className="mt-4 w-full">
                            View Details
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Past Bookings */}
          {pastBookings.length > 0 && (
            <div>
              <h2 className="text-2xl font-semibold mb-4">Past Bookings</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pastBookings.map((booking) => (
                  <Card key={booking.id} className="p-6 opacity-75">
                    <div className="flex gap-4">
                      <div className="w-24 h-24 rounded-md overflow-hidden bg-muted shrink-0">
                        <img
                          src={booking.listing.images[0] || '/placeholder.jpg'}
                          alt={booking.listing.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="capitalize" variant="secondary">
                            {booking.listing.category}
                          </Badge>
                          <Badge variant={booking.status === 'cancelled' ? 'destructive' : 'secondary'}>
                            {booking.status}
                          </Badge>
                        </div>
                        <h3 className="font-semibold line-clamp-1 mb-2">
                          {booking.listing.name}
                        </h3>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>
                              {format(new Date(booking.startDate), 'MMM d')} - {format(new Date(booking.endDate), 'MMM d, yyyy')}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="profile">
          <Card className="p-8">
            <h2 className="text-2xl font-semibold mb-6">Profile Information</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Name</p>
                <p className="text-lg">{user.name}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Email</p>
                <p className="text-lg">{user.email}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Account Type</p>
                <Badge className="capitalize">{user.role}</Badge>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Member Since</p>
                <p className="text-lg">{format(new Date(user.createdAt), 'MMMM yyyy')}</p>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
