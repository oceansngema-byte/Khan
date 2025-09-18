import React from 'react';
import { MapPin, Clock, Phone, Mail, Instagram, Twitter } from 'lucide-react';

export default function Contact() {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      details: ['123 Serenity Street', 'Downtown District', 'City, State 12345']
    },
    {
      icon: Clock,
      title: 'Hours',
      details: ['Mon-Fri: 6:30 AM - 8:00 PM', 'Saturday: 7:00 AM - 9:00 PM', 'Sunday: 7:00 AM - 6:00 PM']
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['(555) 123-4567', 'Orders & Reservations']
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['hello@serenitycafe.com', 'events@serenitycafe.com']
    }
  ];

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-[#A3BB9B]/5 to-[#FEFEFE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#998470] mb-4">
            Visit Us Today
          </h2>
          <p className="text-lg text-[#998470]/70 max-w-2xl mx-auto">
            We'd love to welcome you to our cozy corner of the neighborhood
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {contactInfo.map((info, index) => (
            <div key={index} className="text-center group">
              <div className="w-16 h-16 bg-[#A3BB9B]/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[#A3BB9B] transition-colors duration-300">
                <info.icon className="w-8 h-8 text-[#A3BB9B] group-hover:text-[#FEFEFE] transition-colors duration-300" />
              </div>
              <h3 className="font-semibold text-[#998470] mb-3">{info.title}</h3>
              <div className="space-y-1">
                {info.details.map((detail, detailIndex) => (
                  <p key={detailIndex} className="text-[#998470]/70 text-sm">
                    {detail}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Map Placeholder */}
        <div className="bg-gradient-to-r from-[#A3BB9B]/10 to-[#B69884]/10 rounded-2xl h-64 flex items-center justify-center mb-12">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-[#A3BB9B] mx-auto mb-3" />
            <p className="text-[#998470] font-medium">Interactive Map Coming Soon</p>
            <p className="text-[#998470]/70 text-sm">Find us in the heart of downtown</p>
          </div>
        </div>

        {/* Social Links */}
        <div className="text-center">
          <h3 className="text-xl font-semibold text-[#998470] mb-6">Follow Our Journey</h3>
          <div className="flex justify-center space-x-4">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                className="w-12 h-12 bg-[#A3BB9B]/10 rounded-full flex items-center justify-center hover:bg-[#A3BB9B] transition-colors duration-300 group"
                aria-label={social.label}
              >
                <social.icon className="w-6 h-6 text-[#A3BB9B] group-hover:text-[#FEFEFE] transition-colors duration-300" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}