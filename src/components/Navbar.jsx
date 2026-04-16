import React, { useState } from 'react';
import { ShieldCheck, Menu, X, LayoutDashboard, User, LogOut } from 'lucide-react';

export default function Navbar({ navigate, currentPage }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => navigate('landing')}
            className="flex items-center gap-3 group"
          >
            <div className="w-9 h-9 bg-gradient-to-br from-gov-600 to-gov-800 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-glow-blue transition-shadow duration-300">
              <ShieldCheck size={18} className="text-white" />
            </div>
            <div className="hidden sm:block">
              <p className="font-display font-bold text-gov-900 text-sm leading-tight">DNCC Smart Cart</p>
              <p className="text-xs text-gray-400 font-body leading-tight">Management System</p>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={() => navigate('user')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold font-display transition-all duration-200 ${
                currentPage === 'user'
                  ? 'bg-gov-600 text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gov-50 hover:text-gov-700'
              }`}
            >
              <User size={15} />
              User Panel
            </button>
            <button
              onClick={() => navigate('admin')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold font-display transition-all duration-200 ${
                currentPage === 'admin'
                  ? 'bg-gov-600 text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gov-50 hover:text-gov-700'
              }`}
            >
              <LayoutDashboard size={15} />
              Admin Panel
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-xl text-gray-500 hover:bg-gray-100 transition-colors"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 flex flex-col gap-2 animate-fade-in">
          <button
            onClick={() => { navigate('user'); setMenuOpen(false); }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold font-display text-gray-700 hover:bg-gov-50 hover:text-gov-700 transition-all"
          >
            <User size={16} /> User Panel
          </button>
          <button
            onClick={() => { navigate('admin'); setMenuOpen(false); }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold font-display text-gray-700 hover:bg-gov-50 hover:text-gov-700 transition-all"
          >
            <LayoutDashboard size={16} /> Admin Panel
          </button>
        </div>
      )}
    </nav>
  );
}
