import { Link } from 'wouter';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Star } from 'lucide-react';
import type { Listing } from '@shared/schema';

interface ListingCardProps {
  listing: Listing;
}

export function ListingCard({ listing }: ListingCardProps) {
  const imageUrl = listing.images[0] || '/placeholder.jpg';
  const rating = parseFloat(listing.averageRating || '0');

  return (
    <Link href={`/listing/${listing.id}`}>
      <Card className="overflow-hidden hover-elevate active-elevate-2 transition-all cursor-pointer group">
        {/* Image */}
        <div className="aspect-[4/3] overflow-hidden bg-muted relative">
          <img
            src={imageUrl}
            alt={listing.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            data-testid={`img-listing-${listing.id}`}
          />
          <Badge
            className="absolute top-4 left-4 capitalize"
            variant="secondary"
            data-testid={`badge-category-${listing.id}`}
          >
            {listing.category}
          </Badge>
        </div>

        {/* Content */}
        <div className="p-4 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3
              className="font-semibold text-xl line-clamp-1"
              data-testid={`text-listing-name-${listing.id}`}
            >
              {listing.name}
            </h3>
            {listing.reviewCount > 0 && (
              <div className="flex items-center gap-1 shrink-0">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-medium" data-testid={`text-rating-${listing.id}`}>
                  {rating.toFixed(1)}
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span className="line-clamp-1" data-testid={`text-location-${listing.id}`}>
              {listing.location}
            </span>
          </div>

          <p className="text-sm text-muted-foreground line-clamp-2">
            {listing.description}
          </p>

          <div className="flex items-baseline gap-1 pt-2">
            <span className="text-2xl font-bold" data-testid={`text-price-${listing.id}`}>
              ${parseFloat(listing.price).toFixed(0)}
            </span>
            <span className="text-sm text-muted-foreground">/ {listing.priceUnit}</span>
          </div>

          {listing.reviewCount > 0 && (
            <p className="text-xs text-muted-foreground">
              {listing.reviewCount} review{listing.reviewCount !== 1 ? 's' : ''}
            </p>
          )}
        </div>
      </Card>
    </Link>
  );
}
