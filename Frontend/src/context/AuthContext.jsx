import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authService } from '../services/auth.service';
import { getErrorMessageFromApi } from '../services/api';
import { router } from '../app/router';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initialize = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await authService.me();
        const profile = response?.data?.data || response?.data;
        setUser(profile);
        localStorage.setItem('user', JSON.stringify(profile));
      } catch (error) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        setToken(null);
        toast.error(getErrorMessageFromApi(error));
        router.navigate('/login', { replace: true });
      } finally {
        setLoading(false);
      }
    };

    initialize();
  }, [token]);

  const login = async (payload) => {
    const response = await authService.login(payload);
    const authData = response?.data?.data || response?.data;
    const nextToken = authData?.token;
    const profile = authData?.user;
    if (nextToken) {
      localStorage.setItem('token', nextToken);
      setToken(nextToken);
    }
    if (profile) {
      localStorage.setItem('user', JSON.stringify(profile));
      setUser(profile);
    }
    return response;
  };

  const register = async (payload) => {
    const response = await authService.register(payload);
    const authData = response?.data?.data || response?.data;
    const nextToken = authData?.token;
    const profile = authData?.user;
    if (nextToken) {
      localStorage.setItem('token', nextToken);
      setToken(nextToken);
    }
    if (profile) {
      localStorage.setItem('user', JSON.stringify(profile));
      setUser(profile);
    }
    return response;
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    router.navigate('/', { replace: true });
  };

  const value = useMemo(() => ({ user, token, loading, login, register, logout }), [user, token, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
