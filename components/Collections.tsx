'use client';
import Image from 'next/image';
import {motion} from 'framer-motion';

const categories = [
  {title: 'Men’s Ethnic', image: 'https://picsum.photos/seed/indian-men-fashion/600/800', count: '120+ Items'},
  {title: 'Women’s Couture', image: 'https://picsum.photos/seed/indian-women-fashion/600/800', count: '250+ Items'},
  {title: 'Casual Luxe', image: 'https://picsum.photos/seed/indian-casual-fashion/600/800', count: '80+ Items'},
  {title: 'Festive Gold', image: 'https://picsum.photos/seed/indian-festive-fashion/600/800', count: '150+ Items'},
];

export default function Collections() {
  return (
    <section id="collections" className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-amber-500 font-bold uppercase tracking-widest text-xs mb-4 block">Categories</span>
            <h2 className="text-5xl md:text-6xl font-display font-black tracking-tighter leading-tight">
              Curated Collections <br /> For Every Occasion
            </h2>
          </div>
          <button className="text-sm font-black uppercase tracking-widest border-b-2 border-black pb-1 hover:text-amber-500 hover:border-amber-500 transition-all">
            View All Categories
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.title}
              initial={{opacity: 0, y: 30}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true}}
              transition={{duration: 0.6, delay: index * 0.1}}
              className="group relative aspect-[3/4] md:h-[500px] lg:h-[600px] overflow-hidden rounded-2xl md:rounded-3xl cursor-pointer shadow-xl shadow-black/5"
            >
              <Image
                src={cat.image}
                alt={cat.title}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
              
              <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-10 translate-y-2 md:translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-amber-400 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-1 md:mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {cat.count}
                </span>
                <h3 className="text-lg md:text-3xl font-display font-black text-white mb-2 md:mb-6 leading-tight md:leading-none">
                  {cat.title}
                </h3>
                <div className="overflow-hidden h-0 group-hover:h-12 transition-all duration-500 hidden md:block">
                  <button className="bg-white text-black px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest hover:bg-amber-500 hover:text-white transition-colors">
                    Explore
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
