import { useQuery, useMutation } from '@tanstack/react-query';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { useAuth } from '@/lib/auth-context';
import { useToast } from '@/hooks/use-toast';
import { Plus, Pencil, Trash2, Calendar, MapPin } from 'lucide-react';
import type { Listing, BookingWithDetails } from '@shared/schema';
import { useState } from 'react';
import { apiRequest, queryClient } from '@/lib/queryClient';
import { useLocation } from 'wouter';
import { format } from 'date-fns';
import { insertListingSchema } from '@shared/schema';

export default function OwnerDashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [editingListing, setEditingListing] = useState<Listing | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const [formData, setFormData] = useState({
    category: 'hotel',
    name: '',
    description: '',
    address: '',
    location: '',
    price: '',
    priceUnit: 'night',
    capacity: 1,
    images: [] as string[],
    amenities: [] as string[],
  });

  const { data: listings, isLoading: loadingListings } = useQuery<Listing[]>({
    queryKey: ['/api/listings/owner', user?.id],
    enabled: !!user,
  });

  const { data: bookings, isLoading: loadingBookings } = useQuery<BookingWithDetails[]>({
    queryKey: ['/api/bookings/owner', user?.id],
    enabled: !!user,
  });

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      return apiRequest('POST', '/api/listings', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/listings/owner', user?.id] });
      queryClient.invalidateQueries({ queryKey: ['/api/listings'] });
      toast({ title: 'Success!', description: 'Listing created successfully.' });
      setIsDialogOpen(false);
      resetForm();
    },
    onError: (error: any) => {
      toast({ title: 'Error', description: error.message || 'Failed to create listing', variant: 'destructive' });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      return apiRequest('PUT', `/api/listings/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/listings/owner', user?.id] });
      queryClient.invalidateQueries({ queryKey: ['/api/listings'] });
      toast({ title: 'Success!', description: 'Listing updated successfully.' });
      setIsDialogOpen(false);
      setEditingListing(null);
      resetForm();
    },
    onError: (error: any) => {
      toast({ title: 'Error', description: error.message || 'Failed to update listing', variant: 'destructive' });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest('DELETE', `/api/listings/${id}`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/listings/owner', user?.id] });
      queryClient.invalidateQueries({ queryKey: ['/api/listings'] });
      toast({ title: 'Success!', description: 'Listing deleted successfully.' });
    },
    onError: (error: any) => {
      toast({ title: 'Error', description: error.message || 'Failed to delete listing', variant: 'destructive' });
    },
  });

  const resetForm = () => {
    setFormData({
      category: 'hotel',
      name: '',
      description: '',
      address: '',
      location: '',
      price: '',
      priceUnit: 'night',
      capacity: 1,
      images: [],
      amenities: [],
    });
    setEditingListing(null);
  };

  const handleEdit = (listing: Listing) => {
    setEditingListing(listing);
    setFormData({
      category: listing.category,
      name: listing.name,
      description: listing.description,
      address: listing.address,
      location: listing.location,
      price: listing.price,
      priceUnit: listing.priceUnit,
      capacity: listing.capacity,
      images: listing.images || [],
      amenities: listing.amenities || [],
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete "${name}"?`)) {
      deleteMutation.mutate(id);
    }
  };

  const handleSubmit = () => {
    const submitData = {
      ...formData,
      price: parseFloat(formData.price) || 0,
    };
    
    if (editingListing) {
      updateMutation.mutate({ id: editingListing.id, data: submitData });
    } else {
      createMutation.mutate(submitData);
    }
  };

  if (!user || user.role !== 'owner') {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
        <p className="text-muted-foreground mb-6">This page is only accessible to business owners.</p>
        <Button onClick={() => setLocation('/')}>Go Home</Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2" data-testid="text-dashboard-title">
            Owner Dashboard
          </h1>
          <p className="text-muted-foreground">Manage your listings and bookings</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2" data-testid="button-add-listing" onClick={resetForm}>
              <Plus className="w-4 h-4" />
              Add Listing
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingListing ? 'Edit Listing' : 'Create New Listing'}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="category">Category</Label>
                <Select value={formData.category} onValueChange={(v) => setFormData({ ...formData, category: v })}>
                  <SelectTrigger data-testid="select-category">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hotel">Hotel</SelectItem>
                    <SelectItem value="gym">Gym</SelectItem>
                    <SelectItem value="cafe">Cafe</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  data-testid="input-name"
                  className="h-12"
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={4}
                  data-testid="textarea-description"
                />
              </div>
              <div>
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  data-testid="input-address"
                  className="h-12"
                />
              </div>
              <div>
                <Label htmlFor="location">City/Location</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  data-testid="input-location"
                  className="h-12"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="price">Price</Label>
                  <Input
                    id="price"
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    data-testid="input-price"
                    className="h-12"
                  />
                </div>
                <div>
                  <Label htmlFor="priceUnit">Per</Label>
                  <Select value={formData.priceUnit} onValueChange={(v) => setFormData({ ...formData, priceUnit: v })}>
                    <SelectTrigger data-testid="select-price-unit">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="night">Night</SelectItem>
                      <SelectItem value="session">Session</SelectItem>
                      <SelectItem value="hour">Hour</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="capacity">Capacity</Label>
                <Input
                  id="capacity"
                  type="number"
                  value={formData.capacity}
                  onChange={(e) => setFormData({ ...formData, capacity: parseInt(e.target.value) || 1 })}
                  data-testid="input-capacity"
                  className="h-12"
                />
              </div>
              <div>
                <Label htmlFor="imageUrl">Image URL</Label>
                <div className="flex gap-2">
                  <Input
                    id="imageUrl"
                    placeholder="https://example.com/image.jpg"
                    data-testid="input-image-url"
                    className="h-12"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        const input = e.currentTarget;
                        if (input.value.trim()) {
                          setFormData({ ...formData, images: [...formData.images, input.value.trim()] });
                          input.value = '';
                        }
                      }
                    }}
                  />
                  <Button
                    type="button"
                    onClick={() => {
                      const input = document.getElementById('imageUrl') as HTMLInputElement;
                      if (input.value.trim()) {
                        setFormData({ ...formData, images: [...formData.images, input.value.trim()] });
                        input.value = '';
                      }
                    }}
                  >
                    Add
                  </Button>
                </div>
                {formData.images.length > 0 && (
                  <div className="mt-2 space-y-1">
                    {formData.images.map((img, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <span className="flex-1 truncate">{img}</span>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setFormData({ ...formData, images: formData.images.filter((_, idx) => idx !== i) })}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div>
                <Label htmlFor="amenity">Amenities</Label>
                <div className="flex gap-2">
                  <Input
                    id="amenity"
                    placeholder="e.g., WiFi, Pool, Parking"
                    data-testid="input-amenity"
                    className="h-12"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        const input = e.currentTarget;
                        if (input.value.trim()) {
                          setFormData({ ...formData, amenities: [...formData.amenities, input.value.trim()] });
                          input.value = '';
                        }
                      }
                    }}
                  />
                  <Button
                    type="button"
                    onClick={() => {
                      const input = document.getElementById('amenity') as HTMLInputElement;
                      if (input.value.trim()) {
                        setFormData({ ...formData, amenities: [...formData.amenities, input.value.trim()] });
                        input.value = '';
                      }
                    }}
                  >
                    Add
                  </Button>
                </div>
                {formData.amenities.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {formData.amenities.map((amenity, i) => (
                      <Badge key={i} variant="secondary" className="gap-2">
                        {amenity}
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, amenities: formData.amenities.filter((_, idx) => idx !== i) })}
                          className="hover:text-destructive"
                        >
                          ×
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => { setIsDialogOpen(false); resetForm(); }}>
                Cancel
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={createMutation.isPending || updateMutation.isPending}
                data-testid="button-submit-listing"
              >
                {editingListing ? 'Update' : 'Create'} Listing
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="listings" className="space-y-6">
        <TabsList>
          <TabsTrigger value="listings" data-testid="tab-listings">My Listings</TabsTrigger>
          <TabsTrigger value="bookings" data-testid="tab-bookings">Bookings Received</TabsTrigger>
        </TabsList>

        <TabsContent value="listings">
          {loadingListings ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-64 bg-muted animate-pulse rounded-md" />
              ))}
            </div>
          ) : !listings || listings.length === 0 ? (
            <Card className="p-12 text-center">
              <Plus className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No listings yet</h3>
              <p className="text-muted-foreground mb-6">
                Create your first listing to start receiving bookings
              </p>
              <Button onClick={() => setIsDialogOpen(true)} data-testid="button-create-first">
                Create Listing
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {listings.map((listing) => (
                <Card key={listing.id} className="overflow-hidden">
                  <div className="aspect-[4/3] bg-muted">
                    <img
                      src={listing.images[0] || '/placeholder.jpg'}
                      alt={listing.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <Badge className="capitalize mb-2" variant="secondary">
                          {listing.category}
                        </Badge>
                        <h3 className="font-semibold text-lg line-clamp-1" data-testid={`text-listing-name-${listing.id}`}>
                          {listing.name}
                        </h3>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span className="line-clamp-1">{listing.location}</span>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl font-bold">${parseFloat(listing.price).toFixed(0)}</span>
                      <span className="text-sm text-muted-foreground">/ {listing.priceUnit}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 gap-2"
                        onClick={() => handleEdit(listing)}
                        data-testid={`button-edit-${listing.id}`}
                      >
                        <Pencil className="w-4 h-4" />
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        className="flex-1 gap-2"
                        onClick={() => handleDelete(listing.id, listing.name)}
                        data-testid={`button-delete-${listing.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="bookings">
          {loadingBookings ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-32 bg-muted animate-pulse rounded-md" />
              ))}
            </div>
          ) : !bookings || bookings.length === 0 ? (
            <Card className="p-12 text-center">
              <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No bookings yet</h3>
              <p className="text-muted-foreground">
                Bookings for your listings will appear here
              </p>
            </Card>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <Card key={booking.id} className="p-6">
                  <div className="flex gap-4">
                    <div className="w-32 h-32 rounded-md overflow-hidden bg-muted shrink-0">
                      <img
                        src={booking.listing.images[0] || '/placeholder.jpg'}
                        alt={booking.listing.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div>
                          <h3 className="font-semibold text-lg line-clamp-1">
                            {booking.listing.name}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            Booked by {booking.user.name}
                          </p>
                        </div>
                        <Badge variant={booking.status === 'confirmed' ? 'default' : 'secondary'}>
                          {booking.status}
                        </Badge>
                      </div>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>
                            {format(new Date(booking.startDate), 'MMM d')} - {format(new Date(booking.endDate), 'MMM d, yyyy')}
                          </span>
                        </div>
                        <p>Guests: {booking.guests}</p>
                        <p className="font-semibold text-foreground">
                          Total: ${parseFloat(booking.totalPrice).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
