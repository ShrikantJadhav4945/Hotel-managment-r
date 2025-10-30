import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { 
  Hotel, 
  Dumbbell, 
  Coffee, 
  Menu, 
  X, 
  User, 
  LogOut,
  LayoutDashboard
} from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export function Header() {
  const [location, setLocation] = useLocation();
  const { user, logout, isAuthenticated, isOwner } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const categories = [
    { name: 'Hotels', icon: Hotel, path: '/listings/hotel' },
    { name: 'Gyms', icon: Dumbbell, path: '/listings/gym' },
    { name: 'Cafes', icon: Coffee, path: '/listings/cafe' },
  ];

  const handleLogout = () => {
    logout();
    setLocation('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-background border-b">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="hover-elevate active-elevate-2 rounded-md px-3 py-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <Hotel className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-serif font-bold text-xl hidden sm:inline">
                StayEase Plus
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-2">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Link key={category.path} href={category.path}>
                  <Button
                    variant="ghost"
                    size="sm"
                    data-testid={`link-${category.name.toLowerCase()}`}
                    className="gap-2"
                  >
                    <Icon className="w-4 h-4" />
                    {category.name}
                  </Button>
                </Link>
              );
            })}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2">
            {!isAuthenticated ? (
              <>
                <Link href="/login">
                  <Button variant="ghost" size="sm" data-testid="button-login">
                    Login
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm" data-testid="button-register">
                    Sign Up
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <Link href={isOwner ? '/owner/dashboard' : '/user/dashboard'}>
                  <Button variant="ghost" size="sm" data-testid="button-dashboard" className="gap-2 hidden sm:flex">
                    <LayoutDashboard className="w-4 h-4" />
                    Dashboard
                  </Button>
                </Link>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      data-testid="button-user-menu"
                      className="rounded-full"
                    >
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                          {user?.name.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <div className="px-2 py-1.5">
                      <p className="text-sm font-medium">{user?.name}</p>
                      <p className="text-xs text-muted-foreground">{user?.email}</p>
                      <p className="text-xs text-muted-foreground capitalize mt-1">
                        {user?.role} Account
                      </p>
                    </div>
                    <DropdownMenuSeparator />
                    <Link href={isOwner ? '/owner/dashboard' : '/user/dashboard'}>
                      <DropdownMenuItem data-testid="menu-dashboard" className="cursor-pointer">
                        <LayoutDashboard className="w-4 h-4 mr-2" />
                        Dashboard
                      </DropdownMenuItem>
                    </Link>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={handleLogout}
                      data-testid="button-logout"
                      className="cursor-pointer text-destructive"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            )}

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col gap-2">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <Link
                    key={category.path}
                    href={category.path}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Button
                      variant="ghost"
                      className="w-full justify-start gap-2"
                      data-testid={`mobile-link-${category.name.toLowerCase()}`}
                    >
                      <Icon className="w-4 h-4" />
                      {category.name}
                    </Button>
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
