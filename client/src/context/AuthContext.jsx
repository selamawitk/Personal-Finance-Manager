import React, { createContext, useState, useEffect } from "react";
import { loginApi, signupApi, getUserProfile } from "../api/useApi";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user")) || null);
  const [token, setToken] = useState(() => localStorage.getItem("token") || null);

  useEffect(() => {
    const fetchProfile = async () => {
      if (token && !user) {
        try {
          const data = await getUserProfile(token);
          setUser(data);
          localStorage.setItem("user", JSON.stringify(data));
        } catch (err) {
          console.error("Failed to fetch profile:", err);
          setUser(null);
          setToken(null);
          localStorage.removeItem("user");
          localStorage.removeItem("token");
        }
      }
    };
    fetchProfile();
  }, [token, user]);

  const login = async (email, password) => {
    try {
      const { user: userData, token: jwtToken } = await loginApi(email, password);
      setUser(userData);
      setToken(jwtToken);
      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("token", jwtToken);
      return true;
    } catch (err) {
      console.error("Login failed:", err);
      return false;
    }
  };

  const signup = async (userData) => {
    try {
      const { user: newUser, token: jwtToken } = await signupApi(userData);
      setUser(newUser);
      setToken(jwtToken);
      localStorage.setItem("user", JSON.stringify(newUser));
      localStorage.setItem("token", jwtToken);
      return true;
    } catch (err) {
      console.error("Signup failed:", err);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  // New function to update user in context and localStorage
  const updateUser = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ user, token, login, signup, logout, setUser, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
