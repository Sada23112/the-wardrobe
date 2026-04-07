'use client';
import Image from 'next/image';
import {motion} from 'framer-motion';
import {ArrowRight} from 'lucide-react';

const products = [
  {name: 'Silk Embroidered Kurta', price: '₹4,999', image: 'https://picsum.photos/seed/kurta-premium/600/800', tag: 'New'},
  {name: 'Handloom Banarasi Saree', price: '₹12,500', image: 'https://picsum.photos/seed/saree-premium/600/800', tag: 'Trending'},
  {name: 'Velvet Bandhgala', price: '₹15,000', image: 'https://picsum.photos/seed/sherwani-premium/600/800', tag: 'New'},
  {name: 'Linen Summer Set', price: '₹3,500', image: 'https://picsum.photos/seed/linen-premium/600/800', tag: 'Trending'},
  {name: 'Cotton Chikankari Top', price: '₹2,200', image: 'https://picsum.photos/seed/chikankari/600/800', tag: 'New'},
  {name: 'Raw Silk Trousers', price: '₹4,500', image: 'https://picsum.photos/seed/trousers/600/800', tag: 'Trending'},
  {name: 'Embellished Dupatta', price: '₹1,800', image: 'https://picsum.photos/seed/dupatta/600/800', tag: 'New'},
  {name: 'Modern Jodhpuri', price: '₹18,000', image: 'https://picsum.photos/seed/jodhpuri/600/800', tag: 'Trending'},
];

export default function Products() {
  return (
    <section id="new-arrivals" className="py-32 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-amber-500 font-bold uppercase tracking-widest text-xs mb-4 block">New Arrivals</span>
            <h2 className="text-5xl md:text-6xl font-display font-black tracking-tighter leading-tight">
              The Latest From <br /> Our Showroom
            </h2>
          </div>
          <button className="group flex items-center gap-2 text-sm font-black uppercase tracking-widest bg-black text-white px-8 py-4 rounded-full hover:bg-amber-500 transition-all">
            Shop All Arrivals
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{opacity: 0, y: 30}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true}}
              transition={{duration: 0.6, delay: index * 0.05}}
              className="group"
            >
              <div className="relative aspect-[3/4] mb-6 overflow-hidden rounded-2xl bg-gray-200">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                    product.tag === 'New' ? 'bg-black text-white' : 'bg-amber-500 text-black'
                  }`}>
                    {product.tag}
                  </span>
                </div>
                
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button className="bg-white text-black px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest translate-y-4 group-hover:translate-y-0 transition-transform duration-300 hover:bg-amber-500 hover:text-white">
                    Quick View
                  </button>
                </div>
              </div>
              
              <div className="space-y-1">
                <h3 className="text-sm md:text-lg font-bold text-gray-900 group-hover:text-amber-600 transition-colors line-clamp-1">
                  {product.name}
                </h3>
                <p className="text-lg md:text-xl font-display font-black text-black">
                  {product.price}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
