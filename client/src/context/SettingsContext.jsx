// src/context/SettingsContext.jsx
import React, { createContext, useState, useEffect } from 'react';

const SettingsContext = createContext();

export const SettingsProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(() => JSON.parse(localStorage.getItem('darkMode')) || false);
  const [animations, setAnimations] = useState(() => JSON.parse(localStorage.getItem('animations')) ?? true);
  const [currency, setCurrency] = useState(() => localStorage.getItem('currency') || 'USD');

  // Apply theme to body
  useEffect(() => {
    document.body.className = darkMode ? 'dark-theme' : 'light-theme';
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('animations', JSON.stringify(animations));
  }, [animations]);

  useEffect(() => {
    localStorage.setItem('currency', currency);
  }, [currency]);

  return (
    <SettingsContext.Provider value={{
      darkMode,
      setDarkMode,
      animations,
      setAnimations,
      currency,
      setCurrency
    }}>
      {children}
    </SettingsContext.Provider>
  );
};

export default SettingsContext;
