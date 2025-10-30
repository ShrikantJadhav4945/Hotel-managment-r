import { Link } from 'wouter';
import { Hotel, Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-card border-t mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <Hotel className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-serif font-bold text-xl">StayEase Plus</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your trusted platform for booking hotels, gyms, and cafes. Discover amazing places and create unforgettable experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/listings/hotel" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Browse Hotels
                </Link>
              </li>
              <li>
                <Link href="/listings/gym" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Find Gyms
                </Link>
              </li>
              <li>
                <Link href="/listings/cafe" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Discover Cafes
                </Link>
              </li>
            </ul>
          </div>

          {/* For Business */}
          <div>
            <h3 className="font-semibold mb-4">For Business</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/register" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  List Your Property
                </Link>
              </li>
              <li>
                <Link href="/owner/dashboard" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Owner Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4" />
                support@stayeaseplus.com
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4" />
                +1 (555) 123-4567
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                San Francisco, CA
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} StayEase Plus. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
