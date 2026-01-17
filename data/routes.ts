import React from 'react';
import Home from '../pages/Home';
import Services from '../pages/Services';
import About from '../pages/About';
import Contact from '../pages/Contact';

export const routes: Record<string, React.FC<any>> = {
  home: Home,
  services: Services,
  philosophy: About, // Keeping 'philosophy' key for compatibility with existing internal logic if any, or mapped to About
  about: About,      // Alias for clarity
  contact: Contact
};
