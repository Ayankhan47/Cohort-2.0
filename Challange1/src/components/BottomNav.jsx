import React from 'react';
import './BottomNav.css';
import { Facebook, Twitter, Instagram, Mail, MapPin } from 'lucide-react';

const BottomNav = () => {
  return (
    <nav className="bottom-nav text-black py-4 px-10">
      <div className="social-media flex items-center justify-center gap-10">
        <a href="#"><Facebook /></a>
        <a href="#"><Twitter /></a>
        <a href="#"><Instagram /></a>
      </div>
      <div className="contact-info">
        <p><Mail size={16} /> <span>gmail: example@gmail.com</span></p>
        <p><MapPin size={16} /> <span>Headquarters: 123 Main St, Anytown, USA</span></p>
      </div>
    </nav>
  );
};

export default BottomNav;
