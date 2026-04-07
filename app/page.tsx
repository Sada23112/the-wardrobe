import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Collections from '@/components/Collections';
import Products from '@/components/Products';
import About from '@/components/About';
import WhyChooseUs from '@/components/WhyChooseUs';
import Gallery from '@/components/Gallery';
import Contact from '@/components/Contact';

export default function Page() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Collections />
      <Products />
      <About />
      <WhyChooseUs />
      <Gallery />
      <Contact />
    </main>
  );
}
