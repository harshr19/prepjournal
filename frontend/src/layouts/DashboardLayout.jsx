import React from 'react';
import Navbar from '../components/Navbar';

const DashboardLayout = ({ children }) => (
  <div className="min-h-screen bg-white">
    <Navbar />
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">{children}</main>
  </div>
);

export default DashboardLayout;
