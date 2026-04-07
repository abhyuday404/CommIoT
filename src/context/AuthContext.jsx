import React, { startTransition, useEffect, useState } from 'react';
import { authApi } from '../lib/api';
import { AuthContext } from './auth-context';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function restoreSession() {
      try {
        const session = await authApi.getSession();
        if (!cancelled) {
          startTransition(() => {
            setUser(session.user);
            setBooting(false);
          });
        }
      } catch {
        if (!cancelled) {
          setBooting(false);
        }
      }
    }

    restoreSession();
    return () => {
      cancelled = true;
    };
  }, []);

  async function login(payload) {
    const session = await authApi.login(payload);
    startTransition(() => setUser(session.user));
    return session.user;
  }

  async function loginWithGoogle(credential) {
    const session = await authApi.loginWithGoogle(credential);
    startTransition(() => setUser(session.user));
    return session.user;
  }

  async function register(payload) {
    const session = await authApi.register(payload);
    startTransition(() => setUser(session.user));
    return session.user;
  }

  async function logout() {
    await authApi.logout();
    startTransition(() => setUser(null));
  }

  async function refreshSession() {
    const session = await authApi.getSession();
    startTransition(() => setUser(session.user));
    return session.user;
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        booting,
        login,
        loginWithGoogle,
        logout,
        refreshSession,
        register,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
