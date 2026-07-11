import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BookOpen, LayoutDashboard, Plus, User, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const navLinkClass = ({ isActive }) =>
  `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
    isActive ? 'bg-surface-secondary text-ink' : 'text-ink-secondary hover:text-ink hover:bg-surface-secondary'
  }`;

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/dashboard" className="flex items-center gap-2 font-semibold text-ink">
            <BookOpen size={20} className="text-accent" />
            <span>PrepJournal</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            <NavLink to="/dashboard" className={navLinkClass}>
              <LayoutDashboard size={16} />
              Dashboard
            </NavLink>
            <NavLink to="/interviews" className={navLinkClass}>
              <BookOpen size={16} />
              Interviews
            </NavLink>
            <NavLink to="/interviews/new" className={navLinkClass}>
              <Plus size={16} />
              Add Interview
            </NavLink>
            <NavLink to="/profile" className={navLinkClass}>
              <User size={16} />
              Profile
            </NavLink>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <span className="text-sm text-ink-secondary">{user?.name}</span>
            <button onClick={handleLogout} className="btn-secondary">
              <LogOut size={16} />
              Logout
            </button>
          </div>

          <button
            className="md:hidden p-2 text-ink"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <div className="md:hidden pb-4 flex flex-col gap-1">
            <NavLink to="/dashboard" className={navLinkClass} onClick={() => setOpen(false)}>
              <LayoutDashboard size={16} />
              Dashboard
            </NavLink>
            <NavLink to="/interviews" className={navLinkClass} onClick={() => setOpen(false)}>
              <BookOpen size={16} />
              Interviews
            </NavLink>
            <NavLink to="/interviews/new" className={navLinkClass} onClick={() => setOpen(false)}>
              <Plus size={16} />
              Add Interview
            </NavLink>
            <NavLink to="/profile" className={navLinkClass} onClick={() => setOpen(false)}>
              <User size={16} />
              Profile
            </NavLink>
            <button onClick={handleLogout} className="btn-secondary justify-start mt-2">
              <LogOut size={16} />
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
