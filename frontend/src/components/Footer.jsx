import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Footer({ footerLinks }) {
  const socialIcons = [
    { name: 'Instagram', icon: 'Instagram' },
    { name: 'Twitter', icon: 'Twitter' },
    { name: 'Facebook', icon: 'Facebook' },
    { name: 'YouTube', icon: 'Youtube' }
  ];

  return (
    <footer className="bg-[#2C143B] text-white font-['Inter']">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link to="/" className="text-2xl font-['Playfair_Display'] font-bold tracking-tight mb-4 inline-block">
              life-documentary-prime
            </Link>
            <p className="text-gray-300 max-w-md leading-relaxed">
              A cinematic platform to effortlessly document your life in photos, audio, locations, and events, and automatically generate a personal documentary film.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 font-['Playfair_Display']">Navigate</h3>
            <nav className="space-y-2">
              {footerLinks?.map((link) => (
                <Link
                  key={link.route}
                  to={link.route}
                  className="block text-gray-300 hover:text-[#FFB454] transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 font-['Playfair_Display']">Follow Us</h3>
            <div className="flex space-x-4">
              {socialIcons.map((social) => (
                <a
                  key={social.name}
                  href="#"
                  className="w-10 h-10 bg-[#5C295A] hover:bg-[#FFB454] rounded-2xl flex items-center justify-center transition-all duration-300 hover:scale-110"
                  aria-label={social.name}
                >
                  <Icon name={social.icon} className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
        
        <div className="border-t border-[#5C295A] mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 life-documentary-prime. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="text-gray-400 hover:text-[#FFB454] text-sm transition-colors duration-300">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-gray-400 hover:text-[#FFB454] text-sm transition-colors duration-300">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}