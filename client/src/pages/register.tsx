import { useState } from 'react';
import { useLocation } from 'wouter';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/lib/auth-context';
import { insertUserSchema, type InsertUser } from '@shared/schema';
import { Hotel, User, Building } from 'lucide-react';
import { Link } from 'wouter';
import { apiRequest } from '@/lib/queryClient';

export default function Register() {
  const [, setLocation] = useLocation();
  const { login } = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<InsertUser>({
    resolver: zodResolver(insertUserSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      role: 'user',
    },
  });

  const onSubmit = async (data: InsertUser) => {
    setIsLoading(true);
    try {
      const response = await apiRequest<{ user: any; token: string }>(
        'POST',
        '/api/auth/register',
        data
      );
      
      login(response.user, response.token);
      toast({
        title: 'Account created!',
        description: 'Welcome to StayEase Plus.',
      });
      
      if (response.user.role === 'owner') {
        setLocation('/owner/dashboard');
      } else {
        setLocation('/user/dashboard');
      }
    } catch (error: any) {
      toast({
        title: 'Registration failed',
        description: error.message || 'Unable to create account',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md p-8">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-primary rounded-md flex items-center justify-center mb-4">
            <Hotel className="w-6 h-6 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-serif font-bold text-center">Create Account</h1>
          <p className="text-muted-foreground text-center mt-2">
            Join StayEase Plus today
          </p>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              type="text"
              placeholder="John Doe"
              {...form.register('name')}
              data-testid="input-name"
              className="h-12"
            />
            {form.formState.errors.name && (
              <p className="text-sm text-destructive">
                {form.formState.errors.name.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              {...form.register('email')}
              data-testid="input-email"
              className="h-12"
            />
            {form.formState.errors.email && (
              <p className="text-sm text-destructive">
                {form.formState.errors.email.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="At least 6 characters"
              {...form.register('password')}
              data-testid="input-password"
              className="h-12"
            />
            {form.formState.errors.password && (
              <p className="text-sm text-destructive">
                {form.formState.errors.password.message}
              </p>
            )}
          </div>

          <div className="space-y-3">
            <Label>Account Type</Label>
            <RadioGroup
              value={form.watch('role')}
              onValueChange={(value) => form.setValue('role', value as 'user' | 'owner')}
              data-testid="radio-role"
            >
              <div className="flex items-center space-x-3 p-4 border rounded-md hover-elevate cursor-pointer">
                <RadioGroupItem value="user" id="user" data-testid="radio-user" />
                <Label htmlFor="user" className="flex-1 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <User className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium">Customer</p>
                      <p className="text-sm text-muted-foreground">
                        Book hotels, gyms, and cafes
                      </p>
                    </div>
                  </div>
                </Label>
              </div>
              <div className="flex items-center space-x-3 p-4 border rounded-md hover-elevate cursor-pointer">
                <RadioGroupItem value="owner" id="owner" data-testid="radio-owner" />
                <Label htmlFor="owner" className="flex-1 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <Building className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium">Business Owner</p>
                      <p className="text-sm text-muted-foreground">
                        List and manage your properties
                      </p>
                    </div>
                  </div>
                </Label>
              </div>
            </RadioGroup>
          </div>

          <Button
            type="submit"
            className="w-full h-12"
            disabled={isLoading}
            data-testid="button-submit-register"
          >
            {isLoading ? 'Creating account...' : 'Create Account'}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm">
          <span className="text-muted-foreground">Already have an account? </span>
          <Link href="/login">
            <a className="text-primary hover:underline font-medium" data-testid="link-login">
              Sign in
            </a>
          </Link>
        </div>
      </Card>
    </div>
  );
}
