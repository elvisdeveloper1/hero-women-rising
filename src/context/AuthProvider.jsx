import { useEffect, useState } from "react";
import { authApi } from "../lib/api";
import { AuthContext } from "./AuthContext";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    authApi
      .me()
      .then((data) => {
        if (active) setUser(data.user);
      })
      .catch(() => {
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function login(credentials) {
    const data = await authApi.login(credentials);
    setUser(data.user);
    return data;
  }

  async function register(details) {
    const data = await authApi.register(details);
    setUser(data.user);
    return data;
  }

  async function loginWithGoogle(credential) {
    const data = await authApi.google(credential);
    setUser(data.user);
    return data;
  }

  async function logout() {
    try {
      await authApi.logout();
    } finally {
      setUser(null);
    }
  }

  async function updateProfile(details) {
    const data = await authApi.updateProfile(details);
    setUser(data.user);
    return data;
  }

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, loginWithGoogle, logout, updateProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
}
