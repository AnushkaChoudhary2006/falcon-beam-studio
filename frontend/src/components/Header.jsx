import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Header({ user, navLinks, onLogout }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#2C143B]/90 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-3 group">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold text-white font-['Playfair_Display'] tracking-tight"
            >
              Life Documentary
            </motion.div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-6 h-6 text-[#FFB454]"
            >
              <Icon name="Film" className="w-full h-full" />
            </motion.div>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link, idx) => (
              <motion.div
                key={link.route}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <NavLink
                  to={link.route}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-all duration-300 relative group ${
                      isActive
                        ? 'text-[#FFB454]'
                        : 'text-white/80 hover:text-white'
                    }`
                  }
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FFB454] group-hover:w-full transition-all duration-300" />
                </NavLink>
              </motion.div>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            {user && (
              <div className="hidden md:flex items-center space-x-3">
                <motion.img
                  src={user.avatar}
                  alt={user.name}
                  className="w-10 h-10 rounded-2xl object-cover border-2 border-[#FFB454]/50"
                  whileHover={{ scale: 1.05 }}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/150x150/e2e8f0/64748b?text=User';
                  }}
                />
                <span className="text-white/90 text-sm font-medium">{user.name}</span>
              </div>
            )}

            <motion.button
              onClick={onLogout}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden md:flex items-center space-x-2 px-4 py-2 rounded-2xl bg-[#5C295A]/50 text-white/90 border border-white/10 hover:bg-[#5C295A]/70 hover:border-[#FFB454]/50 transition-all duration-300"
            >
              <Icon name="LogOut" className="w-4 h-4" />
              <span className="text-sm font-medium">Logout</span>
            </motion.button>

            <motion.button
              onClick={() => setMobileOpen(!mobileOpen)}
              whileTap={{ scale: 0.95 }}
              className="md:hidden p-2 rounded-2xl bg-[#5C295A]/30 text-white/90 border border-white/10"
            >
              <Icon name={mobileOpen ? "X" : "Menu"} className="w-6 h-6" />
            </motion.button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#2C143B]/95 backdrop-blur-lg border-t border-white/10"
          >
            <div className="max-w-[1280px] mx-auto px-6 sm:px-8 py-6 space-y-4">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.route}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <NavLink
                    to={link.route}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block py-3 text-lg font-medium transition-colors duration-300 ${
                        isActive
                          ? 'text-[#FFB454]'
                          : 'text-white/80 hover:text-white'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}

              {user && (
                <div className="pt-4 border-t border-white/10 space-y-4">
                  <div className="flex items-center space-x-3">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-12 h-12 rounded-2xl object-cover border-2 border-[#FFB454]/50"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/150x150/e2e8f0/64748b?text=User';
                      }}
                    />
                    <div>
                      <div className="text-white font-medium">{user.name}</div>
                      <div className="text-white/60 text-sm">{user.email}</div>
                    </div>
                  </div>

                  <motion.button
                    onClick={() => {
                      onLogout();
                      setMobileOpen(false);
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-2xl bg-[#5C295A]/50 text-white/90 border border-white/10 hover:bg-[#5C295A]/70 transition-all duration-300"
                  >
                    <Icon name="LogOut" className="w-4 h-4" />
                    <span className="font-medium">Logout</span>
                  </motion.button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}