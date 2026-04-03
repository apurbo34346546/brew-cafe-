import React from 'react';
import { motion } from 'motion/react';
import { Coffee, Cake, Users, Music, Utensils, Star } from 'lucide-react';

const Services = () => {
  const menuCategories = [
    {
      title: 'Coffee & Beverages',
      items: [
        { name: 'Classic Espresso', price: '৳180', desc: 'Rich and intense single shot.' },
        { name: 'Sylhet Special Latte', price: '৳320', desc: 'Creamy latte with a hint of local spices.' },
        { name: 'Iced Americano', price: '৳220', desc: 'Smooth and refreshing cold brew.' },
        { name: 'French Press Coffee', price: '৳280', desc: 'Traditional brew for two.' },
      ]
    },
    {
      title: 'Artisanal Pastries',
      items: [
        { name: 'Classic Croissant', price: '৳240', desc: 'Buttery, flaky, and golden brown.' },
        { name: 'Pain au Chocolat', price: '৳280', desc: 'Filled with premium dark chocolate.' },
        { name: 'Almond Croissant', price: '৳320', desc: 'Topped with toasted almond flakes.' },
        { name: 'Fruit Tart', price: '৳350', desc: 'Seasonal fruits on a pastry cream base.' },
      ]
    }
  ];

  return (
    <div className="pt-32 pb-24">
      {/* Hero */}
      <section className="container mx-auto px-6 mb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto"
        >
          <span className="font-script text-3xl text-cafe-gold block mb-4">Our Offerings</span>
          <h1 className="text-5xl font-serif mb-8">Elegance in Every Detail</h1>
          <p className="text-cafe-brown/70 leading-relaxed">
            From our carefully selected coffee beans to our freshly baked pastries, we offer a range of services designed to provide you with a premium café experience.
          </p>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="bg-cafe-beige py-24 mb-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <Utensils />, title: 'Dine-in Experience', desc: 'Enjoy our cozy Parisian ambiance with full table service and a relaxing atmosphere.' },
              { icon: <Coffee />, title: 'Coffee & Dessert', desc: 'The perfect pairing of premium coffee and artisanal desserts for your afternoon break.' },
              { icon: <Users />, title: 'Gatherings', desc: 'A sophisticated space for small gatherings, business meetings, or catching up with friends.' },
            ].map((service, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 rounded-full bg-cafe-brown text-cafe-cream flex items-center justify-center mx-auto mb-8 shadow-lg">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-serif mb-4">{service.title}</h3>
                <p className="text-cafe-brown/60 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Showcase */}
      <section className="container mx-auto px-6 mb-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif mb-4">Our Menu Highlights</h2>
          <p className="text-cafe-brown/60">A glimpse into our most popular offerings.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {menuCategories.map((category, i) => (
            <div key={i}>
              <h3 className="text-2xl font-serif mb-8 pb-4 border-b border-cafe-gold/30 flex items-center gap-3">
                {category.title === 'Coffee & Beverages' ? <Coffee className="text-cafe-gold" /> : <Cake className="text-cafe-gold" />}
                {category.title}
              </h3>
              <div className="space-y-8">
                {category.items.map((item, j) => (
                  <div key={j} className="flex justify-between items-start group">
                    <div className="flex-grow">
                      <div className="flex items-center gap-4 mb-1">
                        <h4 className="text-lg font-serif group-hover:text-cafe-gold transition-colors">{item.name}</h4>
                        <div className="flex-grow border-b border-dotted border-cafe-brown/20 mx-2"></div>
                      </div>
                      <p className="text-sm text-cafe-brown/60">{item.desc}</p>
                    </div>
                    <span className="font-bold text-cafe-brown ml-4">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-6">
        <div className="glass-card rounded-3xl p-12 text-center bg-cafe-pastel-pink/30">
          <h2 className="text-3xl font-serif mb-6">Want to see the full menu?</h2>
          <p className="text-cafe-brown/70 mb-8 max-w-xl mx-auto">
            Visit us in person to explore our complete range of seasonal offerings and daily specials.
          </p>
          <div className="flex justify-center gap-4">
            <button className="btn-primary">Visit Us</button>
            <button className="btn-secondary">Call Now</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
