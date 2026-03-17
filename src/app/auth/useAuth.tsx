import { createContext, PropsWithChildren, useContext, useMemo, useState } from 'react';
import { Role, User } from './roles';

type AuthContextValue = {
  user: User | null;
  setRole: (role: Role) => void;
  login: (email: string, role: Role) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [user, setUser] = useState<User | null>(() => {
    const storedUser = localStorage.getItem('pm-user');
    if (storedUser) {
      return JSON.parse(storedUser);
    }
    return null;
  });

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      setRole: (role: Role) => {
        if (user) {
          const updatedUser = { ...user, role };
          localStorage.setItem('pm-user', JSON.stringify(updatedUser));
          setUser(updatedUser);
        }
      },
      login: (email: string, role: Role) => {
        const newUser = { id: '1', name: email.split('@')[0], role };
        localStorage.setItem('pm-user', JSON.stringify(newUser));
        setUser(newUser);
      },
      logout: () => {
        localStorage.removeItem('pm-user');
        setUser(null);
      }
    }),
    [user]
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};









