'use client';
import Image from 'next/image';
import {motion} from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-32 px-6 bg-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{opacity: 0, x: -50}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true}}
            transition={{duration: 0.8}}
            className="relative"
          >
            <div className="relative h-[700px] rounded-[3rem] overflow-hidden z-10">
              <Image
                src="https://picsum.photos/seed/store-luxury-interior/800/1200"
                alt="The Wardrobe Store Experience"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-12 left-12">
                <h3 className="text-4xl font-display font-black tracking-tighter">Visit Our <br /> Flagship Store</h3>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-amber-500/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-amber-500/10 rounded-full blur-3xl" />
          </motion.div>

          <motion.div
            initial={{opacity: 0, x: 50}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true}}
            transition={{duration: 0.8, delay: 0.2}}
            className="space-y-10"
          >
            <div className="space-y-4">
              <span className="text-amber-500 font-bold uppercase tracking-widest text-xs">The Experience</span>
              <h2 className="text-5xl md:text-7xl font-display font-black tracking-tighter leading-none">
                Beyond Just <br /> Shopping
              </h2>
            </div>
            
            <p className="text-xl text-gray-400 font-light leading-relaxed">
              Step into a world where fashion meets art. Our flagship store in Bandra offers a personalized journey through the finest Indian couture and modern silhouettes.
            </p>

            <div className="grid grid-cols-2 gap-8 py-6 border-y border-white/10">
              <div>
                <h4 className="text-3xl font-display font-black text-amber-500">10k+</h4>
                <p className="text-sm text-gray-500 uppercase tracking-widest font-bold">Happy Clients</p>
              </div>
              <div>
                <h4 className="text-3xl font-display font-black text-amber-500">15+</h4>
                <p className="text-sm text-gray-500 uppercase tracking-widest font-bold">Years Legacy</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-6">
              <button className="bg-white text-black px-10 py-4 rounded-full font-black text-sm uppercase tracking-widest hover:bg-amber-500 hover:text-white transition-all">
                Book a Personal Stylist
              </button>
              <button className="border border-white/20 text-white px-10 py-4 rounded-full font-black text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-all">
                Store Locator
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
