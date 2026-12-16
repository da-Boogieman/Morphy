import { createContext, useContext, useState, type ReactNode } from 'react';

interface User {
  id: string;
  soulSignature: string;
  accessLevel: string;
}

interface AuthContextValue {
  user: User | null;
  signIn: (soulSignature: string) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const signIn = (soulSignature: string) => {
    setUser({
      id: crypto.randomUUID(),
      soulSignature,
      accessLevel: 'quantum'
    });
  };

  const signOut = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
