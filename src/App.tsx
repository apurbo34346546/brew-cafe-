import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Coffee, Instagram, Facebook, Phone, MapPin, Clock, ArrowRight, Play, Volume2 } from 'lucide-react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Destinations from './pages/Destinations';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Contact from './pages/Contact';
import Admin from './pages/Admin';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-cafe-cream/90 backdrop-blur-md py-3 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <span className="font-script text-4xl text-cafe-brown">Brew Sylhet</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium tracking-wide hover:text-cafe-gold transition-colors ${location.pathname === link.path ? 'text-cafe-gold' : 'text-cafe-brown'}`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/contact" className="btn-primary text-sm">Visit Us</Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-cafe-brown" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-cafe-cream border-t border-cafe-beige overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-lg font-medium text-cafe-brown hover:text-cafe-gold"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link to="/contact" className="btn-primary text-center" onClick={() => setIsOpen(false)}>Visit Us</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Footer = () => {
  return (
    <footer className="bg-cafe-beige pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <span className="font-script text-4xl text-cafe-brown mb-6 block">Brew Sylhet</span>
            <p className="text-cafe-brown/70 text-sm leading-relaxed mb-6">
              Experience the elegance of a Parisian café in the heart of Sylhet. Premium coffee, artisanal pastries, and a cozy ambiance.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-cafe-brown text-cafe-cream flex items-center justify-center hover:bg-cafe-gold transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-cafe-brown text-cafe-cream flex items-center justify-center hover:bg-cafe-gold transition-colors">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-cafe-brown/70">
              <li><Link to="/about" className="hover:text-cafe-gold transition-colors">Our Story</Link></li>
              <li><Link to="/services" className="hover:text-cafe-gold transition-colors">Menu & Services</Link></li>
              <li><Link to="/destinations" className="hover:text-cafe-gold transition-colors">Gallery</Link></li>
              <li><Link to="/blog" className="hover:text-cafe-gold transition-colors">Journal</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6">Visit Us</h4>
            <ul className="space-y-4 text-sm text-cafe-brown/70">
              <li className="flex gap-3">
                <MapPin size={18} className="text-cafe-gold shrink-0" />
                <span>WV4J+HWP Food Fest, Sylhet 3100</span>
              </li>
              <li className="flex gap-3">
                <Phone size={18} className="text-cafe-gold shrink-0" />
                <span>01342-558215</span>
              </li>
              <li className="flex gap-3">
                <Clock size={18} className="text-cafe-gold shrink-0" />
                <span>Opens 2 PM - 11 PM</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6">Newsletter</h4>
            <p className="text-sm text-cafe-brown/70 mb-4">Subscribe for special offers and events.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email address" className="bg-white border border-cafe-brown/10 px-4 py-2 rounded-full text-sm w-full focus:outline-none focus:border-cafe-gold" />
              <button className="bg-cafe-brown text-cafe-cream p-2 rounded-full hover:bg-cafe-gold transition-colors">
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-cafe-brown/10 pt-8 text-center text-xs text-cafe-brown/50">
          <p>&copy; {new Date().getFullYear()} Brew Sylhet. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
    });
    return () => unsubscribe();
  }, []);

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin/*" element={<Admin user={user} />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
