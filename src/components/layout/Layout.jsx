import React from 'react';
import Navbar from '../navigation/Navbar';
import Footer from './Footer';

export default function Layout({ children }) {
  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#172033]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
