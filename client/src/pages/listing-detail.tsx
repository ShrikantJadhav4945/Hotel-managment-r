import { useQuery, useMutation } from '@tanstack/react-query';
import { useRoute, useLocation } from 'wouter';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/lib/auth-context';
import { MapPin, Star, Users, Calendar } from 'lucide-react';
import type { Listing, Review, ReviewWithUser } from '@shared/schema';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { format } from 'date-fns';
import { useState } from 'react';
import { apiRequest, queryClient } from '@/lib/queryClient';
import { insertBookingSchema, insertReviewSchema } from '@shared/schema';

export default function ListingDetail() {
  const [, params] = useRoute('/listing/:id');
  const [, setLocation] = useLocation();
  const listingId = params?.id;
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [guests, setGuests] = useState(1);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const { data: listing, isLoading } = useQuery<Listing>({
    queryKey: ['/api/listings', listingId],
    enabled: !!listingId,
  });

  const { data: reviews } = useQuery<ReviewWithUser[]>({
    queryKey: ['/api/reviews', listingId],
    enabled: !!listingId,
  });

  const bookingMutation = useMutation({
    mutationFn: async (data: any) => {
      return apiRequest('POST', '/api/bookings', data);
    },
    onSuccess: () => {
      toast({
        title: 'Booking confirmed!',
        description: 'Your reservation has been successfully created.',
      });
      setLocation('/user/dashboard');
    },
    onError: (error: any) => {
      toast({
        title: 'Booking failed',
        description: error.message || 'Unable to create booking',
        variant: 'destructive',
      });
    },
  });

  const reviewMutation = useMutation({
    mutationFn: async (data: any) => {
      return apiRequest('POST', '/api/reviews', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/reviews', listingId] });
      queryClient.invalidateQueries({ queryKey: ['/api/listings', listingId] });
      toast({
        title: 'Review submitted!',
        description: 'Thank you for your feedback.',
      });
      setRating(5);
      setComment('');
    },
    onError: (error: any) => {
      toast({
        title: 'Review failed',
        description: error.message || 'Unable to submit review',
        variant: 'destructive',
      });
    },
  });

  const handleBooking = () => {
    if (!isAuthenticated) {
      toast({
        title: 'Login required',
        description: 'Please log in to make a booking',
        variant: 'destructive',
      });
      setLocation('/login');
      return;
    }

    if (!startDate || !endDate) {
      toast({
        title: 'Missing dates',
        description: 'Please select check-in and check-out dates',
        variant: 'destructive',
      });
      return;
    }

    const days = Math.ceil(
      (new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24)
    );
    const totalPrice = (listing?.price || 0) * Math.max(days, 1);

    bookingMutation.mutate({
      listingId,
      startDate: new Date(startDate).toISOString(),
      endDate: new Date(endDate).toISOString(),
      guests,
      totalPrice,
    });
  };

  const handleReviewSubmit = () => {
    if (!isAuthenticated) {
      toast({
        title: 'Login required',
        description: 'Please log in to leave a review',
        variant: 'destructive',
      });
      setLocation('/login');
      return;
    }

    if (!comment.trim()) {
      toast({
        title: 'Missing comment',
        description: 'Please write a review comment',
        variant: 'destructive',
      });
      return;
    }

    reviewMutation.mutate({
      listingId,
      rating,
      comment,
    });
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <div className="animate-pulse space-y-8">
          <div className="h-96 bg-muted rounded-md" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              <div className="h-8 bg-muted rounded" />
              <div className="h-24 bg-muted rounded" />
            </div>
            <div className="h-64 bg-muted rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Listing not found</h2>
        <Button onClick={() => setLocation('/')}>Go Home</Button>
      </div>
    );
  }

  const avgRating = parseFloat(listing.averageRating || '0');

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
      {/* Image Gallery */}
      <div className="mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2 h-96 overflow-hidden rounded-md">
            <img
              src={listing.images[0] || '/placeholder.jpg'}
              alt={listing.name}
              className="w-full h-full object-cover"
              data-testid="img-listing-main"
            />
          </div>
          {listing.images.slice(1, 5).map((img, i) => (
            <div key={i} className="h-48 overflow-hidden rounded-md">
              <img src={img} alt={`${listing.name} ${i + 2}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Header */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Badge className="capitalize" data-testid="badge-category">
                {listing.category}
              </Badge>
              {listing.reviewCount > 0 && (
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{avgRating.toFixed(1)}</span>
                  <span className="text-sm text-muted-foreground">
                    ({listing.reviewCount} reviews)
                  </span>
                </div>
              )}
            </div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4" data-testid="text-listing-name">
              {listing.name}
            </h1>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-5 h-5" />
              <span data-testid="text-listing-location">{listing.location}</span>
            </div>
          </div>

          {/* Description */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">About this place</h2>
            <p className="text-muted-foreground leading-relaxed" data-testid="text-description">
              {listing.description}
            </p>
          </div>

          {/* Amenities */}
          {listing.amenities && listing.amenities.length > 0 && (
            <div>
              <h2 className="text-2xl font-semibold mb-4">Amenities</h2>
              <div className="flex flex-wrap gap-2">
                {listing.amenities.map((amenity, i) => (
                  <Badge key={i} variant="secondary">
                    {amenity}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Reviews */}
          <div>
            <h2 className="text-2xl font-semibold mb-6">Reviews</h2>
            
            {user && user.role === 'user' && (
              <Card className="p-6 mb-6">
                <h3 className="font-semibold mb-4">Leave a Review</h3>
                <div className="space-y-4">
                  <div>
                    <Label>Rating</Label>
                    <div className="flex gap-2 mt-2">
                      {[1, 2, 3, 4, 5].map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setRating(r)}
                          className="p-2 hover-elevate rounded-md"
                          data-testid={`button-rating-${r}`}
                        >
                          <Star
                            className={`w-6 h-6 ${
                              r <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="comment">Your Review</Label>
                    <Textarea
                      id="comment"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Share your experience..."
                      rows={4}
                      data-testid="textarea-review"
                    />
                  </div>
                  <Button
                    onClick={handleReviewSubmit}
                    disabled={reviewMutation.isPending}
                    data-testid="button-submit-review"
                  >
                    {reviewMutation.isPending ? 'Submitting...' : 'Submit Review'}
                  </Button>
                </div>
              </Card>
            )}

            <div className="space-y-4">
              {reviews && reviews.length > 0 ? (
                reviews.map((review) => (
                  <Card key={review.id} className="p-6">
                    <div className="flex items-start gap-4">
                      <Avatar>
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          {review.user.name.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <p className="font-semibold">{review.user.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {format(new Date(review.createdAt), 'MMM d, yyyy')}
                            </p>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-medium">{review.rating}</span>
                          </div>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">{review.comment}</p>
                      </div>
                    </div>
                  </Card>
                ))
              ) : (
                <p className="text-muted-foreground text-center py-8">
                  No reviews yet. Be the first to review!
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Booking Panel */}
        <div className="lg:sticky lg:top-24 h-fit">
          <Card className="p-6">
            <div className="mb-6">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold" data-testid="text-price">
                  ${parseFloat(listing.price).toFixed(0)}
                </span>
                <span className="text-muted-foreground">/ {listing.priceUnit}</span>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <Label htmlFor="startDate">Check-in</Label>
                <input
                  id="startDate"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  data-testid="input-start-date"
                />
              </div>
              <div>
                <Label htmlFor="endDate">Check-out</Label>
                <input
                  id="endDate"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  min={startDate}
                  className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  data-testid="input-end-date"
                />
              </div>
              <div>
                <Label htmlFor="guests">Guests</Label>
                <div className="flex items-center gap-3 mt-2">
                  <Users className="w-5 h-5 text-muted-foreground" />
                  <input
                    id="guests"
                    type="number"
                    value={guests}
                    onChange={(e) => setGuests(Math.max(1, parseInt(e.target.value) || 1))}
                    min={1}
                    max={listing.capacity}
                    className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    data-testid="input-guests"
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Max capacity: {listing.capacity}
                </p>
              </div>
            </div>

            <Button
              className="w-full h-12"
              onClick={handleBooking}
              disabled={bookingMutation.isPending}
              data-testid="button-reserve"
            >
              {bookingMutation.isPending ? 'Booking...' : 'Reserve Now'}
            </Button>

            {!isAuthenticated && (
              <p className="text-sm text-muted-foreground text-center mt-4">
                You need to log in to make a booking
              </p>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
