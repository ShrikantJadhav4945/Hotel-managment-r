import { Link } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Hotel, Dumbbell, Coffee, Users, Star, Building } from 'lucide-react';
import { ListingCard } from '@/components/listing-card';
import type { Listing } from '@shared/schema';
import heroImage from '@assets/generated_images/Happy_customers_enjoying_venues_d10702f1.png';

export default function Home() {
  const { data: listings } = useQuery<Listing[]>({
    queryKey: ['/api/listings'],
  });

  const hotels = listings?.filter((l) => l.category === 'hotel').slice(0, 8) || [];
  const gyms = listings?.filter((l) => l.category === 'gym').slice(0, 8) || [];
  const cafes = listings?.filter((l) => l.category === 'cafe').slice(0, 8) || [];

  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative h-[500px] md:h-[600px] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${heroImage})`,
        }}
      >
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center space-y-6">
          <h1
            className="text-5xl md:text-6xl font-serif font-bold text-white"
            data-testid="text-hero-title"
          >
            Discover Your Perfect Stay
          </h1>
          <p className="text-xl text-white/90 leading-relaxed max-w-2xl mx-auto">
            Book amazing hotels, find your ideal gym, or discover cozy cafes. All in one place.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link href="/listings/hotel">
              <Button size="lg" data-testid="button-browse-hotels" className="gap-2">
                <Hotel className="w-5 h-5" />
                Browse Hotels
              </Button>
            </Link>
            <Link href="/listings/gym">
              <Button size="lg" variant="outline" data-testid="button-browse-gyms" className="gap-2 backdrop-blur-md bg-white/90">
                <Dumbbell className="w-5 h-5" />
                Find Gyms
              </Button>
            </Link>
            <Link href="/listings/cafe">
              <Button size="lg" variant="outline" data-testid="button-browse-cafes" className="gap-2 backdrop-blur-md bg-white/90">
                <Coffee className="w-5 h-5" />
                Discover Cafes
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Category Quick Access */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="p-8 text-center space-y-4 hover-elevate active-elevate-2 transition-all">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <Hotel className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-semibold font-serif">Hotels</h3>
            <p className="text-muted-foreground">
              Comfortable accommodations for your perfect getaway
            </p>
            <Link href="/listings/hotel">
              <Button variant="outline" data-testid="button-view-hotels">
                View Hotels
              </Button>
            </Link>
          </Card>

          <Card className="p-8 text-center space-y-4 hover-elevate active-elevate-2 transition-all">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <Dumbbell className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-semibold font-serif">Gyms</h3>
            <p className="text-muted-foreground">
              State-of-the-art fitness centers for your wellness journey
            </p>
            <Link href="/listings/gym">
              <Button variant="outline" data-testid="button-view-gyms">
                View Gyms
              </Button>
            </Link>
          </Card>

          <Card className="p-8 text-center space-y-4 hover-elevate active-elevate-2 transition-all">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <Coffee className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-semibold font-serif">Cafes</h3>
            <p className="text-muted-foreground">
              Cozy spots to relax, work, or meet with friends
            </p>
            <Link href="/listings/cafe">
              <Button variant="outline" data-testid="button-view-cafes">
                View Cafes
              </Button>
            </Link>
          </Card>
        </div>
      </section>

      {/* Featured Hotels */}
      {hotels.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-serif font-semibold">Featured Hotels</h2>
            <Link href="/listings/hotel">
              <Button variant="ghost" data-testid="link-view-all-hotels">
                View All
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {hotels.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </section>
      )}

      {/* Top-Rated Gyms */}
      {gyms.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-serif font-semibold">Top-Rated Gyms</h2>
            <Link href="/listings/gym">
              <Button variant="ghost" data-testid="link-view-all-gyms">
                View All
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {gyms.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </section>
      )}

      {/* Popular Cafes */}
      {cafes.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-serif font-semibold">Popular Cafes</h2>
            <Link href="/listings/cafe">
              <Button variant="ghost" data-testid="link-view-all-cafes">
                View All
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {cafes.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </section>
      )}

      {/* Trust Section */}
      <section className="bg-card py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="w-6 h-6 text-primary" />
              </div>
              <p className="text-3xl font-bold font-serif" data-testid="text-stats-listings">
                {listings?.length || 0}+
              </p>
              <p className="text-muted-foreground">Verified Listings</p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <p className="text-3xl font-bold font-serif">10K+</p>
              <p className="text-muted-foreground">Happy Customers</p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-6 h-6 text-primary" />
              </div>
              <p className="text-3xl font-bold font-serif">4.8</p>
              <p className="text-muted-foreground">Average Rating</p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Hotel className="w-6 h-6 text-primary" />
              </div>
              <p className="text-3xl font-bold font-serif">50+</p>
              <p className="text-muted-foreground">Cities</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20">
        <Card className="overflow-hidden">
          <div
            className="relative p-12 md:p-16 text-center bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${heroImage})`,
            }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
              List Your Property
            </h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Join thousands of property owners earning with StayEase Plus. Start listing your hotel, gym, or cafe today.
            </p>
            <Link href="/register">
              <Button size="lg" data-testid="button-list-property" className="gap-2">
                Get Started
              </Button>
            </Link>
          </div>
        </Card>
      </section>
    </div>
  );
}
