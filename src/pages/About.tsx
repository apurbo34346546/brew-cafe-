import React from 'react';
import { motion } from 'motion/react';
import { Coffee, Heart, Users, Sparkles } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-32 pb-24">
      {/* Hero Section */}
      <section className="container mx-auto px-6 mb-24">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/2"
          >
            <span className="font-script text-3xl text-cafe-gold block mb-4">Our Story</span>
            <h1 className="text-5xl font-serif mb-8 leading-tight">A French-Inspired Haven in Sylhet</h1>
            <p className="text-cafe-brown/70 leading-relaxed mb-6">
              Brew Sylhet was born from a simple dream: to bring the elegant, slow-paced charm of a Parisian café to the vibrant streets of Sylhet. We believe that coffee is more than just a drink—it's an experience, a moment of peace, and a reason to connect.
            </p>
            <p className="text-cafe-brown/70 leading-relaxed mb-8">
              Our journey began with a passion for high-quality beans and artisanal baking. We've meticulously designed every corner of our space to transport you to a cozy corner in Montmartre, where the aroma of freshly baked croissants fills the air and time seems to stand still.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-3xl font-serif text-cafe-gold mb-2">2023</h4>
                <p className="text-xs uppercase tracking-widest font-bold">Founded</p>
              </div>
              <div>
                <h4 className="text-3xl font-serif text-cafe-gold mb-2">30+</h4>
                <p className="text-xs uppercase tracking-widest font-bold">Daily Pastries</p>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/2 relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1501339819358-ee5f8b17f390?auto=format&fit=crop&q=80&w=800" 
                alt="Café Interior" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-cafe-gold/10 rounded-full blur-3xl -z-10"></div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-cafe-beige py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4">Our Mission & Values</h2>
            <p className="text-cafe-brown/60 max-w-2xl mx-auto">
              We are committed to excellence in every cup and every bite, fostering a community of coffee lovers in Sylhet.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: <Coffee />, title: 'Quality First', desc: 'We source only the finest Arabica beans and premium ingredients.' },
              { icon: <Heart />, title: 'Warm Hospitality', desc: 'Every guest is treated with the warmth and respect they deserve.' },
              { icon: <Users />, title: 'Community', desc: 'A space for friends to gather, creators to dream, and families to bond.' },
              { icon: <Sparkles />, title: 'Authenticity', desc: 'Staying true to our French-inspired roots in every detail.' },
            ].map((item, i) => (
              <div key={i} className="glass-card p-8 rounded-2xl text-center">
                <div className="w-12 h-12 rounded-full bg-cafe-gold/20 text-cafe-gold flex items-center justify-center mx-auto mb-6">
                  {item.icon}
                </div>
                <h4 className="text-xl font-serif mb-4">{item.title}</h4>
                <p className="text-sm text-cafe-brown/60 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ambiance Description */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row-reverse items-center gap-16">
            <div className="md:w-1/2">
              <h2 className="text-4xl font-serif mb-8 leading-tight">The Parisian Ambiance</h2>
              <p className="text-cafe-brown/70 leading-relaxed mb-6">
                From the soft jazz playing in the background to the warm glow of our vintage-style lamps, every element of Brew Sylhet is designed to create a serene and elegant atmosphere.
              </p>
              <p className="text-cafe-brown/70 leading-relaxed mb-8">
                Whether you're looking for a quiet corner to read your favorite book, a sophisticated spot for a business meeting, or a charming place for a date, our café provides the perfect backdrop.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-sm font-medium">
                  <div className="w-2 h-2 rounded-full bg-cafe-gold"></div>
                  Soft Neutral Tones & Elegant Decor
                </li>
                <li className="flex items-center gap-3 text-sm font-medium">
                  <div className="w-2 h-2 rounded-full bg-cafe-gold"></div>
                  Comfortable Seating & Cozy Nooks
                </li>
                <li className="flex items-center gap-3 text-sm font-medium">
                  <div className="w-2 h-2 rounded-full bg-cafe-gold"></div>
                  Ambient Lighting for a Relaxing Experience
                </li>
              </ul>
            </div>
            <div className="md:w-1/2 grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&q=80&w=400" alt="Ambiance 1" className="rounded-xl shadow-lg" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400" alt="Ambiance 2" className="rounded-xl shadow-lg mt-8" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
