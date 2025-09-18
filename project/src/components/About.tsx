import React from 'react';
import { Heart, Users, Coffee } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Heart,
      title: 'Passion for Quality',
      description: 'Every cup is crafted with care using premium, ethically sourced beans'
    },
    {
      icon: Users,
      title: 'Community Heart',
      description: 'We\'re more than a cafe - we\'re a gathering place for neighbors and friends'
    },
    {
      icon: Coffee,
      title: 'Artisan Craft',
      description: 'Our skilled baristas bring years of expertise to every brew'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-[#FEFEFE] to-[#A3BB9B]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#998470] mb-6">
                Brewing Stories Since 2018
              </h2>
              <p className="text-lg text-[#998470]/80 leading-relaxed mb-6">
                What started as a dream to create a warm, welcoming space has blossomed into a beloved 
                community hub. At Serenity Cafe, we believe that great coffee brings people together, 
                creating moments of connection and joy.
              </p>
              <p className="text-lg text-[#998470]/80 leading-relaxed">
                From our carefully selected single-origin beans to our homemade pastries, every detail 
                is thoughtfully considered to provide you with an exceptional experience that feels like 
                a warm embrace.
              </p>
            </div>

            {/* Values */}
            <div className="space-y-6">
              {values.map((value, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#A3BB9B]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <value.icon className="w-6 h-6 text-[#A3BB9B]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#998470] mb-2">{value.title}</h3>
                    <p className="text-[#998470]/70">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] bg-gradient-to-br from-[#A3BB9B]/20 to-[#B69884]/20 rounded-2xl overflow-hidden">
              <img 
                src="https://images.pexels.com/photos/2067628/pexels-photo-2067628.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Barista crafting coffee" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-[#B69884]/20 rounded-full"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[#A3BB9B]/10 rounded-2xl rotate-12"></div>
          </div>
        </div>
      </div>
    </section>
  );
}