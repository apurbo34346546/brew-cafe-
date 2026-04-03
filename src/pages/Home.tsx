import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Coffee, Star, Clock, MapPin, Play, Volume2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GoogleGenAI, Modality } from "@google/genai";

const Home = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const playWelcomeMessage = async () => {
    if (isPlaying) return;
    setIsPlaying(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: 'Welcome to Brew Sylhet! Experience the elegance of a Parisian café in the heart of Sylhet. We invite you to enjoy our premium coffee and artisanal pastries.' }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        const audio = new Audio(`data:audio/wav;base64,${base64Audio}`);
        audio.onended = () => setIsPlaying(false);
        await audio.play();
      }
    } catch (error) {
      console.error('TTS Error:', error);
      setIsPlaying(false);
    }
  };

  const featuredItems = [
    { name: 'Pain au Chocolat', price: '৳280', image: 'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&q=80&w=400' },
    { name: 'Sylhet Special Latte', price: '৳320', image: 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?auto=format&fit=crop&q=80&w=400' },
    { name: 'Classic Croissant', price: '৳240', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=400' },
  ];

  const reviews = [
    { name: 'Anika Rahman', rating: 5, comment: 'The best croissant I have had outside of France! The ambiance is simply magical.' },
    { name: 'Samiul Islam', rating: 4, comment: 'Great coffee and very peaceful environment. Perfect for working or reading.' },
    { name: 'Zarin Tasnim', rating: 5, comment: 'Brew Sylhet is my new favorite spot. The staff is so polite and the decor is stunning.' },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1920" 
            alt="Café Interior" 
            className="w-full h-full object-cover brightness-75"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-cafe-brown/60 to-transparent"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-cafe-cream"
          >
            <span className="font-script text-3xl text-cafe-gold mb-4 block">Bonjour, Sylhet</span>
            <h1 className="text-5xl md:text-7xl font-serif mb-6 leading-tight">
              Experience the Taste of Paris in Sylhet
            </h1>
            <p className="text-lg md:text-xl mb-8 text-cafe-cream/90 max-w-lg leading-relaxed">
              Step into a world of elegance and aroma. From artisanal pastries to premium blends, every cup tells a story.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/services" className="btn-primary bg-cafe-gold hover:bg-cafe-cream hover:text-cafe-brown">View Menu</Link>
              <button 
                onClick={playWelcomeMessage}
                disabled={isPlaying}
                className="flex items-center gap-2 px-6 py-2 border border-cafe-cream rounded-full hover:bg-cafe-cream/10 transition-all font-medium"
              >
                {isPlaying ? <Volume2 size={20} className="animate-pulse" /> : <Play size={20} />}
                Listen to Welcome
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats & Features */}
      <section className="py-20 bg-cafe-beige">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-cafe-gold/20 flex items-center justify-center text-cafe-gold mb-6">
                <Star size={32} />
              </div>
              <h3 className="text-2xl font-serif mb-2">4.7 Rating</h3>
              <p className="text-cafe-brown/60">Based on 30+ verified reviews from our lovely guests.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-cafe-gold/20 flex items-center justify-center text-cafe-gold mb-6">
                <Clock size={32} />
              </div>
              <h3 className="text-2xl font-serif mb-2">20-60 Min Visit</h3>
              <p className="text-cafe-brown/60">The perfect duration for a quick break or a cozy hangout.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-cafe-gold/20 flex items-center justify-center text-cafe-gold mb-6">
                <MapPin size={32} />
              </div>
              <h3 className="text-2xl font-serif mb-2">Central Location</h3>
              <p className="text-cafe-brown/60">Located at the vibrant Food Fest area in Sylhet.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Menu */}
      <section className="py-24 bg-cafe-cream">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-script text-3xl text-cafe-gold block mb-2">Chef's Choice</span>
            <h2 className="text-4xl font-serif">Featured Menu Items</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredItems.map((item, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -10 }}
                className="glass-card rounded-2xl overflow-hidden group"
              >
                <div className="h-64 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="text-xl font-serif">{item.name}</h4>
                    <span className="text-cafe-gold font-bold">{item.price}</span>
                  </div>
                  <p className="text-sm text-cafe-brown/60 mb-4">Freshly baked every morning using premium French butter.</p>
                  <Link to="/services" className="text-xs font-bold tracking-widest uppercase flex items-center gap-2 hover:text-cafe-gold transition-colors">
                    Order Now <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Times Placeholder */}
      <section className="py-24 bg-cafe-beige">
        <div className="container mx-auto px-6">
          <div className="glass-card rounded-3xl p-12 flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <h2 className="text-4xl font-serif mb-6">Plan Your Visit</h2>
              <p className="text-cafe-brown/70 mb-8 leading-relaxed">
                We love seeing our café full of life! Check our popular times to find the perfect moment for your visit. Whether you want a quiet morning or a vibrant evening, we've got a spot for you.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-cafe-brown text-cafe-cream flex items-center justify-center">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="font-bold">Opening Hours</p>
                    <p className="text-sm text-cafe-brown/60">Daily: 2:00 PM - 11:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="md:w-1/2 w-full">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <p className="text-sm font-bold mb-4 text-center">Popular Times (Average)</p>
                <div className="flex items-end justify-between h-40 gap-2">
                  {[20, 35, 50, 80, 95, 70, 40, 30].map((height, i) => (
                    <div key={i} className="flex-grow flex flex-col items-center gap-2">
                      <div 
                        className={`w-full rounded-t-sm transition-all duration-500 ${i === 4 ? 'bg-cafe-gold' : 'bg-cafe-beige'}`} 
                        style={{ height: `${height}%` }}
                      ></div>
                      <span className="text-[10px] text-cafe-brown/40">{2 + i}PM</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 bg-cafe-cream">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-script text-3xl text-cafe-gold block mb-2">Testimonials</span>
            <h2 className="text-4xl font-serif">What Our Guests Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <div key={index} className="glass-card p-8 rounded-2xl relative">
                <div className="flex gap-1 text-cafe-gold mb-4">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-cafe-brown/80 italic mb-6 leading-relaxed">"{review.comment}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-cafe-beige flex items-center justify-center font-bold text-cafe-brown">
                    {review.name[0]}
                  </div>
                  <span className="font-bold text-sm">{review.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 relative">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1920" 
            alt="Coffee" 
            className="w-full h-full object-cover brightness-50"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center text-cafe-cream">
          <h2 className="text-5xl font-serif mb-8">Ready for a Coffee Break?</h2>
          <p className="text-xl mb-10 max-w-2xl mx-auto text-cafe-cream/80">
            Visit us today and immerse yourself in the cozy Parisian atmosphere of Brew Sylhet.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/contact" className="btn-primary bg-cafe-gold hover:bg-cafe-cream hover:text-cafe-brown">Visit Us Now</Link>
            <Link to="/services" className="btn-secondary border-cafe-cream text-cafe-cream hover:bg-cafe-cream hover:text-cafe-brown">View Menu</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
