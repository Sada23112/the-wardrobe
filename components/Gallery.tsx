'use client';
import Image from 'next/image';
import {motion} from 'framer-motion';

const images = [
  {src: 'https://picsum.photos/seed/store-interior-1/800/1000', size: 'tall'},
  {src: 'https://picsum.photos/seed/store-interior-2/800/600', size: 'wide'},
  {src: 'https://picsum.photos/seed/store-interior-3/800/600', size: 'square'},
  {src: 'https://picsum.photos/seed/store-interior-4/800/1000', size: 'tall'},
  {src: 'https://picsum.photos/seed/store-interior-5/800/600', size: 'wide'},
  {src: 'https://picsum.photos/seed/store-interior-6/800/600', size: 'square'},
];

export default function Gallery() {
  return (
    <section className="py-32 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div className="max-w-2xl">
            <span className="text-amber-500 font-bold uppercase tracking-widest text-xs mb-4 block">Our Space</span>
            <h2 className="text-5xl md:text-6xl font-display font-black tracking-tighter leading-tight">
              The Flagship <br /> Showroom
            </h2>
          </div>
          <p className="text-gray-500 max-w-xs text-sm leading-relaxed">
            A sanctuary of style where every corner tells a story of craftsmanship and heritage.
          </p>
        </div>
        
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{opacity: 0, y: 30}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true}}
              transition={{duration: 0.6, delay: index * 0.1}}
              className="relative overflow-hidden rounded-3xl group cursor-none"
            >
              <Image
                src={img.src}
                alt="Store Interior"
                width={800}
                height={img.size === 'tall' ? 1000 : 600}
                className="w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="text-white text-xs font-black uppercase tracking-[0.3em] border border-white/30 px-6 py-3 rounded-full backdrop-blur-sm">
                  View Detail
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
