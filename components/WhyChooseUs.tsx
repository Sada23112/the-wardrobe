'use client';
import {motion} from 'framer-motion';
import {ShieldCheck, Sparkles, Zap, HeartHandshake} from 'lucide-react';

const features = [
  {icon: Sparkles, title: 'Artisanal Craft', description: 'Handcrafted by master artisans across India.'},
  {icon: ShieldCheck, title: 'Premium Quality', description: 'Only the finest silks and cottons selected.'},
  {icon: Zap, title: 'Modern Fit', description: 'Traditional styles reimagined for today.'},
  {icon: HeartHandshake, title: 'Ethical Fashion', description: 'Supporting local weaving communities.'},
];

export default function WhyChooseUs() {
  return (
    <section className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-amber-500 font-bold uppercase tracking-widest text-xs mb-4 block">Our Values</span>
          <h2 className="text-5xl md:text-6xl font-display font-black tracking-tighter leading-tight">
            The Wardrobe Promise
          </h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{opacity: 0, y: 30}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true}}
              transition={{duration: 0.6, delay: index * 0.1}}
              className="group text-center"
            >
              <div className="relative w-24 h-24 mx-auto mb-8">
                <div className="absolute inset-0 bg-amber-500/10 rounded-3xl rotate-6 group-hover:rotate-12 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black rounded-3xl flex items-center justify-center transition-transform duration-500 group-hover:-translate-y-2">
                  <feature.icon className="w-10 h-10 text-amber-500" />
                </div>
              </div>
              <h3 className="text-2xl font-display font-black mb-4">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
