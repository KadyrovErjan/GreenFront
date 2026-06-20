import { createContext, useContext, useState, useEffect } from 'react';
import { getMe, getSession, clearSession } from '../store/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => !!getSession());

  useEffect(() => {
    if (!getSession()) {
      setLoading(false);
      return;
    }
    getMe()
      .then(({ data }) => setUser(data))
      .catch(() => {
        clearSession();
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const signIn = (_tokens, userData) => setUser(userData);

  const signOut = () => {
    clearSession();
    setUser(null);
  };

  const refreshUser = () =>
    getMe()
      .then(({ data }) => { setUser(data); return data; })
      .catch(() => {});

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
