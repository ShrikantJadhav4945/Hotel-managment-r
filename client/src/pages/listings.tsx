import { useQuery } from '@tanstack/react-query';
import { useRoute } from 'wouter';
import { ListingCard } from '@/components/listing-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Hotel, Dumbbell, Coffee, SlidersHorizontal } from 'lucide-react';
import type { Listing } from '@shared/schema';
import { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

export default function Listings() {
  const [, params] = useRoute('/listings/:category');
  const category = params?.category || 'hotel';
  
  const [locationFilter, setLocationFilter] = useState('');
  const [priceRange, setPriceRange] = useState([0, 1000]);

  const { data: listings, isLoading } = useQuery<Listing[]>({
    queryKey: ['/api/listings'],
  });

  const filteredListings = listings
    ?.filter((l) => l.category === category)
    ?.filter((l) => {
      const matchesLocation = !locationFilter || 
        l.location.toLowerCase().includes(locationFilter.toLowerCase()) ||
        l.name.toLowerCase().includes(locationFilter.toLowerCase());
      const price = parseFloat(l.price);
      const matchesPrice = price >= priceRange[0] && price <= priceRange[1];
      return matchesLocation && matchesPrice;
    }) || [];

  const categoryInfo = {
    hotel: { name: 'Hotels', icon: Hotel, description: 'Find your perfect accommodation' },
    gym: { name: 'Gyms', icon: Dumbbell, description: 'Discover fitness centers near you' },
    cafe: { name: 'Cafes', icon: Coffee, description: 'Explore cozy cafes and workspaces' },
  };

  const info = categoryInfo[category as keyof typeof categoryInfo] || categoryInfo.hotel;
  const Icon = info.icon;

  const FilterContent = () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="location">Location</Label>
        <Input
          id="location"
          placeholder="Search by city or name..."
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
          data-testid="input-location-filter"
          className="h-12"
        />
      </div>

      <div className="space-y-4">
        <Label>Price Range (per {category === 'hotel' ? 'night' : category === 'gym' ? 'session' : 'hour'})</Label>
        <div className="px-2">
          <Slider
            value={priceRange}
            onValueChange={setPriceRange}
            max={1000}
            step={10}
            className="w-full"
            data-testid="slider-price-range"
          />
        </div>
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>${priceRange[0]}</span>
          <span>${priceRange[1]}</span>
        </div>
      </div>

      <Button
        variant="outline"
        className="w-full"
        onClick={() => {
          setLocationFilter('');
          setPriceRange([0, 1000]);
        }}
        data-testid="button-clear-filters"
      >
        Clear Filters
      </Button>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-primary/10 rounded-md flex items-center justify-center">
            <Icon className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold" data-testid="text-page-title">
              {info.name}
            </h1>
            <p className="text-muted-foreground">{info.description}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Desktop Filters */}
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <h2 className="font-semibold text-lg mb-4">Filters</h2>
            <FilterContent />
          </div>
        </aside>

        {/* Results */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-6">
            <p className="text-muted-foreground" data-testid="text-results-count">
              {filteredListings.length} {filteredListings.length === 1 ? 'result' : 'results'}
            </p>
            
            {/* Mobile Filter Button */}
            <Sheet>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="outline" size="sm" data-testid="button-mobile-filters" className="gap-2">
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <FilterContent />
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-80 bg-muted animate-pulse rounded-md" />
              ))}
            </div>
          ) : filteredListings.length === 0 ? (
            <div className="text-center py-16">
              <Icon className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No results found</h3>
              <p className="text-muted-foreground">
                Try adjusting your filters or search criteria
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredListings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
