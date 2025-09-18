import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  scrollToSection: (section: string) => void;
}

export default function Hero({ scrollToSection }: HeroProps) {
  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-[#FEFEFE] via-[#FEFEFE] to-[#A3BB9B]/10 flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#998470] leading-tight">
              Where Every Cup
              <span className="block text-[#A3BB9B]">Tells a Story</span>
            </h1>
            
            <p className="text-lg text-[#998470]/80 max-w-xl">
              Experience the perfect blend of artisanal coffee, warm atmosphere, and community spirit. 
              Every morning begins with possibilities at Serenity Cafe.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollToSection('menu')}
                className="group bg-[#A3BB9B] text-[#FEFEFE] px-8 py-4 rounded-lg font-medium transition-all duration-300 hover:bg-[#A3BB9B]/90 hover:shadow-lg flex items-center justify-center space-x-2"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              
              <button
                onClick={() => scrollToSection('about')}
                className="bg-transparent border-2 border-[#B69884] text-[#998470] px-8 py-4 rounded-lg font-medium transition-all duration-300 hover:bg-[#B69884] hover:text-[#FEFEFE]"
              >
                Our Story
              </button>
            </div>
          </div>

          {/* Hero Image Placeholder */}
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-[#A3BB9B]/20 to-[#B69884]/20 rounded-3xl overflow-hidden">
              <img 
                src="https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Cozy cafe interior" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#A3BB9B]/10 rounded-full"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#B69884]/10 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
}