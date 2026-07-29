import { useState, useEffect } from "react";

export function useAuth() {
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  const checkAuth = async () => {
    try {
      // Check localStorage first for immediate auth state
      const storedUser = localStorage.getItem('flowcraft_user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
        setIsLoading(false);
        return;
      }

      const response = await fetch('/api/auth/user', { credentials: 'include' });
      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
        localStorage.setItem('flowcraft_user', JSON.stringify(userData));
        setError(null);
      } else {
        setUser(null);
        localStorage.removeItem('flowcraft_user');
        setError(null);
      }
    } catch (err) {
      setUser(null);
      localStorage.removeItem('flowcraft_user');
      setError(err);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async () => {
    try {
      const response = await fetch('/api/auth/demo-login', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
        localStorage.setItem('flowcraft_user', JSON.stringify(userData));
        return userData;
      }
    } catch (err) {
      setError(err);
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include'
      });
      setUser(null);
      localStorage.removeItem('flowcraft_user');
      setError(null);
    } catch (err) {
      console.error('Logout error:', err);
      setError(err);
      // Even if logout fails, clear local state
      setUser(null);
      localStorage.removeItem('flowcraft_user');
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return {
    user,
    isLoading,
    error,
    isAuthenticated: !!user,
    login,
    logout,
    refreshAuth: checkAuth
  };
}