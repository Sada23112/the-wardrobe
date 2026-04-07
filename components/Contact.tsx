'use client';
import {motion} from 'framer-motion';
import {MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter} from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 bg-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <motion.div
            initial={{opacity: 0, y: 30}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            transition={{duration: 0.8}}
          >
            <span className="text-amber-500 font-bold uppercase tracking-widest text-xs mb-4 block">Connect</span>
            <h2 className="text-5xl md:text-7xl font-display font-black tracking-tighter leading-none mb-12">
              Visit Our <br /> Sanctuary
            </h2>
            
            <div className="space-y-12">
              <div className="flex gap-8">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-amber-500" size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2 uppercase tracking-widest">Flagship Store</h4>
                  <p className="text-gray-400 leading-relaxed max-w-xs">
                    123 Fashion Street, Bandra West, Mumbai, Maharashtra 400050
                  </p>
                </div>
              </div>

              <div className="flex gap-8">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center flex-shrink-0">
                  <Clock className="text-amber-500" size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2 uppercase tracking-widest">Opening Hours</h4>
                  <p className="text-gray-400">Mon - Sat: 10:00 AM - 9:00 PM</p>
                  <p className="text-gray-400">Sun: 11:00 AM - 7:00 PM</p>
                </div>
              </div>

              <div className="flex gap-8">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center flex-shrink-0">
                  <Phone className="text-amber-500" size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2 uppercase tracking-widest">Contact</h4>
                  <p className="text-gray-400">+91 98765 43210</p>
                  <p className="text-gray-400">concierge@thewardrobe.in</p>
                </div>
              </div>
            </div>

            <div className="flex gap-6 mt-16">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{opacity: 0, scale: 0.9}}
            whileInView={{opacity: 1, scale: 1}}
            viewport={{once: true}}
            transition={{duration: 0.8}}
            className="relative h-[600px] lg:h-auto rounded-[3rem] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm p-4"
          >
            <div className="w-full h-full rounded-[2.5rem] overflow-hidden bg-gray-900 flex items-center justify-center group">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500">
                  <MapPin className="text-amber-500" size={32} />
                </div>
                <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">Interactive Map Loading...</p>
                <button className="bg-white text-black px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest hover:bg-amber-500 hover:text-white transition-all">
                  Open in Google Maps
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-32 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] uppercase tracking-[0.3em] text-gray-600">
        <p>© 2026 The Wardrobe. All Rights Reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </section>
  );
}
