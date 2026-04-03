import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Mail, Send, Instagram, Facebook, MessageSquare } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="pt-32 pb-24">
      <section className="container mx-auto px-6 mb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto"
        >
          <span className="font-script text-3xl text-cafe-gold block mb-4">Visit Us</span>
          <h1 className="text-5xl font-serif mb-8">Get in Touch</h1>
          <p className="text-cafe-brown/70 leading-relaxed">
            We'd love to hear from you. Whether you have a question about our menu, want to book a small gathering, or just want to say bonjour, feel free to reach out.
          </p>
        </motion.div>
      </section>

      <section className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Contact Info */}
          <div className="lg:w-1/3 space-y-12">
            <div>
              <h3 className="text-2xl font-serif mb-8">Contact Information</h3>
              <ul className="space-y-8">
                <li className="flex gap-6">
                  <div className="w-12 h-12 rounded-full bg-cafe-gold/20 text-cafe-gold flex items-center justify-center shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Address</h4>
                    <p className="text-cafe-brown/60 text-sm">WV4J+HWP Food Fest, Sylhet 3100, Bangladesh</p>
                  </div>
                </li>
                <li className="flex gap-6">
                  <div className="w-12 h-12 rounded-full bg-cafe-gold/20 text-cafe-gold flex items-center justify-center shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Phone</h4>
                    <p className="text-cafe-brown/60 text-sm">01342-558215</p>
                  </div>
                </li>
                <li className="flex gap-6">
                  <div className="w-12 h-12 rounded-full bg-cafe-gold/20 text-cafe-gold flex items-center justify-center shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Email</h4>
                    <p className="text-cafe-brown/60 text-sm">hello@brewsylhet.com</p>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-serif mb-8">Opening Hours</h3>
              <div className="glass-card p-6 rounded-2xl space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="font-bold">Monday - Sunday</span>
                  <span className="text-cafe-brown/60">2:00 PM - 11:00 PM</span>
                </div>
                <p className="text-xs text-cafe-gold italic mt-4">* Hours may vary on public holidays.</p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-serif mb-8">Follow Us</h3>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 rounded-full bg-cafe-brown text-cafe-cream flex items-center justify-center hover:bg-cafe-gold transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-12 h-12 rounded-full bg-cafe-brown text-cafe-cream flex items-center justify-center hover:bg-cafe-gold transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="w-12 h-12 rounded-full bg-cafe-brown text-cafe-cream flex items-center justify-center hover:bg-cafe-gold transition-colors">
                  <MessageSquare size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Form & Map */}
          <div className="lg:w-2/3 space-y-12">
            <div className="glass-card p-10 rounded-3xl shadow-xl">
              <h3 className="text-2xl font-serif mb-8">Send us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold">Your Name</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-cafe-beige/50 border border-cafe-brown/10 px-6 py-3 rounded-xl focus:outline-none focus:border-cafe-gold transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold">Email Address</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-cafe-beige/50 border border-cafe-brown/10 px-6 py-3 rounded-xl focus:outline-none focus:border-cafe-gold transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold">Message</label>
                  <textarea 
                    rows={6}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-cafe-beige/50 border border-cafe-brown/10 px-6 py-3 rounded-xl focus:outline-none focus:border-cafe-gold transition-colors resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="btn-primary w-full py-4 flex items-center justify-center gap-2 text-lg"
                >
                  <Send size={20} /> Send Message
                </button>
                {submitted && (
                  <motion.p 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    className="text-center text-green-600 font-bold"
                  >
                    Thank you! Your message has been sent.
                  </motion.p>
                )}
              </form>
            </div>

            {/* Map Placeholder */}
            <div className="h-96 rounded-3xl overflow-hidden shadow-xl relative">
              <div className="absolute inset-0 bg-cafe-beige flex flex-col items-center justify-center text-center p-12">
                <MapPin size={48} className="text-cafe-gold mb-4" />
                <h4 className="text-xl font-serif mb-2">Find Us on the Map</h4>
                <p className="text-cafe-brown/60 text-sm max-w-md">
                  We are located at Food Fest, Sylhet. Visit us for the best coffee experience in town.
                </p>
                <a 
                  href="https://www.google.com/maps/search/Food+Fest+Sylhet" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="mt-6 btn-secondary bg-white"
                >
                  Open in Google Maps
                </a>
              </div>
              {/* Actual iframe would go here if allowed, but we use a placeholder as per guidelines */}
              <div className="absolute inset-0 bg-cafe-brown/5 pointer-events-none"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
