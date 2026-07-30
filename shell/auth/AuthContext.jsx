import { createContext, useContext, useState } from 'react';

// Placeholder auth system. No backend is wired up yet — this only tracks
// signed-in state in memory so the shell UI (Header, account menu) has
// something real to react to. Replace signIn()/signOut() with real calls
// once the account backend exists.
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  function signIn() {
    // TODO: wire up to real auth (email link, OAuth, etc.) when the backend exists.
    console.warn('Auth backend not implemented yet.');
  }

  function signOut() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
