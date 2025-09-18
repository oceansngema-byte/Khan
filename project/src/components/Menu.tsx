import React from 'react';
import { Coffee, Soup, Cookie } from 'lucide-react';

export default function Menu() {
  const menuCategories = [
    {
      title: 'Signature Coffees',
      icon: Coffee,
      items: [
        {
          name: 'Serenity Blend',
          price: '$4.50',
          description: 'Our house blend with notes of chocolate and caramel'
        },
        {
          name: 'Lavender Latte',
          price: '$5.25',
          description: 'Smooth espresso with lavender syrup and steamed milk'
        },
        {
          name: 'Cold Brew Float',
          price: '$5.75',
          description: 'Cold brew coffee with vanilla ice cream and whipped cream'
        }
      ]
    },
    {
      title: 'Fresh Meals',
      icon: Soup,
      items: [
        {
          name: 'Avocado Toast',
          price: '$8.95',
          description: 'Multigrain bread with smashed avocado, tomato, and herbs'
        },
        {
          name: 'Sage Garden Salad',
          price: '$9.50',
          description: 'Mixed greens with seasonal vegetables and house vinaigrette'
        },
        {
          name: 'Grilled Panini',
          price: '$10.25',
          description: 'Fresh mozzarella, basil, and tomato on artisan bread'
        }
      ]
    },
    {
      title: 'Sweet Treats',
      icon: Cookie,
      items: [
        {
          name: 'Lemon Scone',
          price: '$3.75',
          description: 'Buttery scone with lemon glaze and fresh herbs'
        },
        {
          name: 'Chocolate Croissant',
          price: '$4.25',
          description: 'Flaky pastry filled with Belgian dark chocolate'
        },
        {
          name: 'Seasonal Tart',
          price: '$4.95',
          description: 'Chef\'s selection featuring local seasonal fruits'
        }
      ]
    }
  ];

  return (
    <section id="menu" className="py-20 bg-[#FEFEFE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#998470] mb-4">
            Our Featured Menu
          </h2>
          <p className="text-lg text-[#998470]/70 max-w-2xl mx-auto">
            Carefully crafted with locally sourced ingredients and a passion for quality
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {menuCategories.map((category, index) => (
            <div key={index} className="bg-gradient-to-b from-[#A3BB9B]/5 to-[#B69884]/5 rounded-2xl p-6 transition-transform duration-300 hover:scale-105">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-[#A3BB9B] rounded-full flex items-center justify-center">
                  <category.icon className="w-6 h-6 text-[#FEFEFE]" />
                </div>
                <h3 className="text-xl font-semibold text-[#998470]">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="border-b border-[#B69884]/20 pb-4 last:border-b-0">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium text-[#998470]">{item.name}</h4>
                      <span className="text-[#A3BB9B] font-semibold">{item.price}</span>
                    </div>
                    <p className="text-sm text-[#998470]/70">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-[#A3BB9B] text-[#FEFEFE] px-8 py-3 rounded-lg font-medium transition-all duration-300 hover:bg-[#A3BB9B]/90 hover:shadow-lg">
            View Full Menu
          </button>
        </div>
      </div>
    </section>
  );
}