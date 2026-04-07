'use client';
import Image from 'next/image';
import {motion} from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80 z-10" />
      <motion.div 
        initial={{scale: 1.1}}
        animate={{scale: 1}}
        transition={{duration: 10, ease: "linear"}}
        className="absolute inset-0"
      >
        <Image
          src="https://picsum.photos/seed/indian-fashion-luxury/1920/1080"
          alt="Premium Indian Fashion"
          fill
          priority
          className="object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>
      
      <div className="relative z-20 text-center text-white px-6 max-w-5xl">
        <motion.div
          initial={{opacity: 0, y: 30}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 1, ease: 'easeOut'}}
        >
          <span className="inline-block text-amber-500 font-bold uppercase tracking-[0.3em] mb-6 text-sm">
            Exclusive Collection 2026
          </span>
          <h1 className="font-display text-7xl md:text-9xl font-black mb-8 tracking-tighter leading-none">
            Redefine <br /> Your Style
          </h1>
          <p className="text-xl md:text-2xl mb-12 text-gray-300 font-light max-w-2xl mx-auto leading-relaxed">
            Experience the fusion of traditional elegance and modern luxury with our curated Indian collections.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="group relative bg-white text-black px-12 py-5 rounded-full font-black text-sm uppercase tracking-widest overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-white/10">
              <span className="relative z-10">Shop Now</span>
              <div className="absolute inset-0 bg-amber-500 translate-y-full transition-transform duration-300 group-hover:translate-y-0" />
            </button>
            <button className="bg-transparent border-2 border-white/30 backdrop-blur-sm text-white px-12 py-5 rounded-full font-black text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-all hover:scale-105 active:scale-95">
              Visit Store
            </button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        transition={{delay: 1.5, duration: 1}}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.5em] text-white/50">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-amber-500 to-transparent" />
      </motion.div>
    </section>
  );
}
