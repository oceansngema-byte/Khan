import React from 'react';
import { Coffee, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#998470] text-[#FEFEFE] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo and Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Coffee className="w-8 h-8 text-[#A3BB9B]" />
              <span className="text-xl font-bold">Serenity Cafe</span>
            </div>
            <p className="text-[#FEFEFE]/80 leading-relaxed">
              Where every cup tells a story and every visit creates a memory. 
              Thank you for being part of our community.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              {['Menu', 'About Us', 'Contact', 'Events', 'Catering'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-[#FEFEFE]/80 hover:text-[#A3BB9B] transition-colors duration-200">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Get in Touch</h3>
            <div className="space-y-2 text-[#FEFEFE]/80">
              <p>123 Serenity Street</p>
              <p>Downtown District</p>
              <p>City, State 12345</p>
              <p className="mt-3">(555) 123-4567</p>
              <p>hello@serenitycafe.com</p>
            </div>
          </div>
        </div>

        {/* Bottom Border */}
        <div className="border-t border-[#FEFEFE]/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-[#FEFEFE]/60 text-sm">
              © 2024 Serenity Cafe. All rights reserved.
            </p>
            <div className="flex items-center space-x-1 text-[#FEFEFE]/60 text-sm">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-[#A3BB9B]" />
              <span>for our community</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}