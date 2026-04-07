'use client';
import {useState, useEffect} from 'react';
import {motion, AnimatePresence} from 'framer-motion';
import {Menu, X, ShoppingBag} from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    {name: 'Home', href: '#'},
    {name: 'Shop', href: '#products'},
    {name: 'New Arrivals', href: '#new-arrivals'},
    {name: 'Categories', href: '#collections'},
    {name: 'Contact', href: '#contact'},
  ];

  return (
    <motion.nav
      initial={{y: -100}}
      animate={{y: 0}}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/70 backdrop-blur-xl border-b border-gray-200/50 py-3' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <h1 className={`text-2xl font-display font-black tracking-tighter transition-colors duration-300 ${
          isScrolled ? 'text-black' : 'text-white'
        }`}>
          THE WARDROBE
        </h1>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`relative group text-sm font-bold uppercase tracking-widest transition-colors duration-300 ${
                isScrolled ? 'text-black/70 hover:text-black' : 'text-white/80 hover:text-white'
              }`}
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-500 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <button className={`hidden md:flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-sm uppercase tracking-wider transition-all duration-300 hover:scale-105 active:scale-95 ${
            isScrolled 
              ? 'bg-black text-white hover:bg-gray-800 shadow-lg shadow-black/10' 
              : 'bg-white text-black hover:bg-amber-500 hover:text-white'
          }`}>
            Visit Store
          </button>
          
          <button 
            className={`md:hidden p-2 rounded-full transition-colors ${
              isScrolled ? 'text-black hover:bg-gray-100' : 'text-white hover:bg-white/10'
            }`} 
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{opacity: 0, height: 0}}
            animate={{opacity: 1, height: 'auto'}}
            exit={{opacity: 0, height: 0}}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-bold text-gray-800 hover:text-amber-500 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <button className="w-full bg-black text-white py-4 rounded-xl font-bold uppercase tracking-widest mt-4">
                Visit Store
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
