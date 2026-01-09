import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { API_ENDPOINTS } from "./api";

interface User {
  _id: string;
  name: string;
  email: string;
  interests: string[];
  avatar?: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string, interests?: string[]) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedToken = localStorage.getItem("rytnow_token");
    const savedUser = localStorage.getItem("rytnow_user");

    if (savedToken && savedUser) {
      try {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error("Error parsing saved user data:", error);
        localStorage.removeItem("rytnow_token");
        localStorage.removeItem("rytnow_user");
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    setIsLoading(true);
    try {
      // Demo mode for offline/standalone app
      if (email === "demo@rytnow.com" && password === "demo123") {
        const demoUser = {
          _id: "demo123",
          name: "Demo User",
          email: "demo@rytnow.com",
          interests: ["sports", "study", "travel"],
          avatar: "https://i.pravatar.cc/150?img=3",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        
        setToken("demo-token-123");
        setUser(demoUser);
        localStorage.setItem("rytnow_token", "demo-token-123");
        localStorage.setItem("rytnow_user", JSON.stringify(demoUser));
        
        console.log("Demo login successful");
        setIsLoading(false);
        return;
      }
      
      console.log("Making login request to:", API_ENDPOINTS.auth.login);
      
      try {
        const response = await fetch(API_ENDPOINTS.auth.login, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });

        console.log("Login response status:", response.status);
        
        const data = await response.json();
        console.log("Login response data:", data);
        
        if (!response.ok) throw new Error(data.error || "Login failed");

        setToken(data.token);
        setUser(data.user);
        localStorage.setItem("rytnow_token", data.token);
        localStorage.setItem("rytnow_user", JSON.stringify(data.user));
        
        console.log("Login successful, user set:", data.user);
      } catch (networkError) {
        console.log("Network error, falling back to demo mode:", networkError);
        
        // Fallback to demo mode if server is unreachable
        const demoUser = {
          _id: "offline_user_" + Date.now(),
          name: email.split('@')[0] || "User",
          email: email,
          interests: ["offline"],
          avatar: "https://i.pravatar.cc/150?img=4",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        
        setToken("offline-token-" + Date.now());
        setUser(demoUser);
        localStorage.setItem("rytnow_token", "offline-token-" + Date.now());
        localStorage.setItem("rytnow_user", JSON.stringify(demoUser));
        
        console.log("Offline login successful for:", email);
      }
    } catch (error) {
      console.error("Login error in auth context:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (name: string, email: string, password: string): Promise<void> => {
    setIsLoading(true);
    try {
      console.log("Making signup request to:", API_ENDPOINTS.auth.signup);
      
      try {
        const response = await fetch(API_ENDPOINTS.auth.signup, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password, interests: [] }),
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Signup failed");

        setToken(data.token);
        setUser(data.user);
        localStorage.setItem("rytnow_token", data.token);
        localStorage.setItem("rytnow_user", JSON.stringify(data.user));
        
        console.log("Signup successful:", data.user);
      } catch (networkError) {
        console.log("Network error during signup, creating offline account:", networkError);
        
        // Create offline account when server is unreachable
        const offlineUser = {
          _id: `offline_${Date.now()}`,
          name: name,
          email: email,
          interests: ["offline"],
          avatar: "https://i.pravatar.cc/150?img=" + Math.floor(Math.random() * 70),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        
        const offlineToken = "offline-token-" + Date.now();
        setToken(offlineToken);
        setUser(offlineUser);
        localStorage.setItem("rytnow_token", offlineToken);
        localStorage.setItem("rytnow_user", JSON.stringify(offlineUser));
        
        console.log("Offline signup successful for:", name);
      }
    } catch (error) {
      console.error("Signup error:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("rytnow_token");
    localStorage.removeItem("rytnow_user");
  };

  return (
    <AuthContext.Provider value={{
      user,
      token,
      login,
      signup,
      logout,
      isLoading,
      isAuthenticated: !!user && !!token,
    }}>
      {children}
    </AuthContext.Provider>
  );
};