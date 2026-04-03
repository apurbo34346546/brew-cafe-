import React from 'react';
import { motion } from 'motion/react';

const Destinations = () => {
  const galleryImages = [
    { url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800', title: 'Main Seating Area', category: 'Indoor' },
    { url: 'https://images.unsplash.com/photo-1559925393-8be0ec41b5ec?auto=format&fit=crop&q=80&w=800', title: 'Cozy Corner', category: 'Indoor' },
    { url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800', title: 'Outdoor Vibe', category: 'Outdoor' },
    { url: 'https://images.unsplash.com/photo-1501339819358-ee5f8b17f390?auto=format&fit=crop&q=80&w=800', title: 'Coffee Bar', category: 'Indoor' },
    { url: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&q=80&w=800', title: 'Evening Glow', category: 'Ambiance' },
    { url: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=80&w=800', title: 'Window View', category: 'Indoor' },
  ];

  return (
    <div className="pt-32 pb-24">
      <section className="container mx-auto px-6 mb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto"
        >
          <span className="font-script text-3xl text-cafe-gold block mb-4">The Vibe</span>
          <h1 className="text-5xl font-serif mb-8">Our Café Environment</h1>
          <p className="text-cafe-brown/70 leading-relaxed">
            Take a visual tour of Brew Sylhet. Every corner is designed with elegance and comfort in mind, providing the perfect backdrop for your moments.
          </p>
        </motion.div>
      </section>

      {/* Gallery Grid */}
      <section className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryImages.map((image, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative h-80 rounded-2xl overflow-hidden shadow-lg"
            >
              <img 
                src={image.url} 
                alt={image.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cafe-brown/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <span className="text-cafe-gold text-xs font-bold tracking-widest uppercase mb-2">{image.category}</span>
                <h3 className="text-cafe-cream text-2xl font-serif">{image.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Interior Details */}
      <section className="py-24 bg-cafe-beige mt-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="md:w-1/2">
              <h2 className="text-4xl font-serif mb-8">Designed for Comfort</h2>
              <div className="space-y-8">
                <div>
                  <h4 className="text-xl font-serif mb-2">Indoor Seating</h4>
                  <p className="text-cafe-brown/60 text-sm leading-relaxed">
                    Our indoor area features plush velvet seating, marble-top tables, and a warm, sophisticated color palette that invites you to stay a while.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-serif mb-2">The Outdoor Vibe</h4>
                  <p className="text-cafe-brown/60 text-sm leading-relaxed">
                    Enjoy the fresh air in our outdoor section, perfect for those breezy Sylhet evenings with friends.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-serif mb-2">Acoustics & Music</h4>
                  <p className="text-cafe-brown/60 text-sm leading-relaxed">
                    We play a curated selection of soft jazz and French instrumentals to complement the elegant ambiance without overpowering your conversation.
                  </p>
                </div>
              </div>
            </div>
            <div className="md:w-1/2">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800" 
                  alt="Interior Detail" 
                  className="rounded-3xl shadow-2xl relative z-10"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-cafe-gold rounded-full -z-0 opacity-20"></div>
                <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-cafe-brown rounded-full -z-0 opacity-10"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Destinations;
