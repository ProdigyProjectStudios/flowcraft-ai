import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { queryClient } from "@/lib/queryClient";

export default function TestLogin() {
  const [isLoading, setIsLoading] = useState(false);
  const { user, isAuthenticated } = useAuth();

  const handleTestLogin = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/auth/test-login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Test login successful:', data);
        
        // Invalidate and refetch auth data
        queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
        
        // Redirect to dashboard after a brief delay
        setTimeout(() => {
          window.location.href = '/';
        }, 1000);
      } else {
        console.error('Test login failed:', response.statusText);
      }
    } catch (error) {
      console.error('Test login error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-green-600">✓ Authentication Success</CardTitle>
            <CardDescription>You are now logged in!</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p><strong>User ID:</strong> {user?.id}</p>
              <p><strong>Email:</strong> {user?.email}</p>
              <Button 
                onClick={() => window.location.href = '/'}
                className="w-full mt-4"
              >
                Go to Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Test Authentication</CardTitle>
          <CardDescription>
            Bypass OAuth and log in directly for testing
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button 
            onClick={handleTestLogin}
            disabled={isLoading}
            className="w-full"
          >
            {isLoading ? 'Logging in...' : 'Test Login'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}