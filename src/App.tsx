import { motion } from 'motion/react';
import { Menu, ShoppingBag, Star, Facebook, Instagram, Twitter } from 'lucide-react';
import { BESTSELLERS, HAIR_COLLECTION, TESTIMONIALS } from './constants';

const Navbar = () => (
  <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-nura-pink-dark">
    <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
      <a href="#" className="font-script text-3xl font-bold text-nura-charcoal">Nura Beauty</a>
      
      <div className="hidden md:flex space-x-8 text-xs uppercase tracking-widest text-nura-charcoal font-medium">
        {['Shop', 'About', 'Contact', 'Favorite Product'].map((item) => (
          <a key={item} href="#" className="hover:text-nura-accent transition-colors">
            {item}
          </a>
        ))}
      </div>

      <div className="flex items-center space-x-4">
        <button className="p-2 text-nura-charcoal hover:text-nura-accent transition-colors">
          <Menu className="h-6 w-6" />
        </button>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section className="bg-nura-pink-vibrant py-16 md:py-24">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="order-2 md:order-1 flex justify-center"
      >
        <div className="relative w-full max-w-md aspect-[3/4] overflow-hidden rounded-sm shadow-xl border-4 border-white/50">
          <img 
            alt="Nura Beauty Skincare Products" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida/ADBb0ujLdOsT-aaTTQ2LDmdq54GS434si7Y9GrVINXfg153OVMaSZROkRJz2IbE66mvuyJJYUXaLYHF_SQrfU21bCwA9XmNxgQtS2PC7B_nawcLKRXji2RPP3Mp26ugjaP2P0rNOgTXSao9r9LtfJGpg_kgVpP777TgK7TfbS9iPBu3a-kCLNTyUhUjwFpd-xZ8bP_P9pmSRffchkG-hFsbc-ZgdQiUuh8Zo1nC14G-JxeWELcL2b-Ez8W-v6dkA81VRLQG98HF1aNpQGg"
          />
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="order-1 md:order-2 text-center md:text-left space-y-6"
      >
        <h1 className="font-serif text-5xl md:text-7xl text-nura-charcoal leading-tight">
          Beauty that Begins with You
        </h1>
        <p className="text-lg text-gray-600 max-w-md mx-auto md:mx-0 font-light leading-relaxed">
          Premium skincare designed to bring out your most luminous self. Simple routines, powerful results.
        </p>
        <div className="pt-4">
          <button className="inline-block bg-white text-nura-charcoal px-10 py-4 border border-nura-pink-dark text-xs uppercase tracking-widest hover:bg-nura-pink-light transition-all shadow-sm">
            Shop the Collection
          </button>
        </div>
      </motion.div>
    </div>
  </section>
);

const Bestsellers = () => (
  <section className="py-24 bg-nura-pink-light">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="font-serif text-3xl md:text-4xl relative inline-block">
          Our Bestsellers
          <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-[1px] bg-nura-accent"></span>
        </h2>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
        {BESTSELLERS.map((product, index) => (
          <motion.div 
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex flex-col space-y-4 group cursor-pointer"
          >
            <div className="aspect-[4/5] bg-white flex items-center justify-center p-6 border border-nura-pink-medium overflow-hidden">
              <img 
                alt={product.name} 
                className="max-h-full transition-transform duration-700 group-hover:scale-110" 
                src={product.image}
              />
            </div>
            <div className="space-y-1 text-center">
              <h3 className="font-serif text-lg">{product.name}</h3>
              <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400">{product.tagline}</p>
            </div>
            <button className="bg-nura-pink-medium py-3 text-[10px] uppercase tracking-widest text-nura-charcoal hover:bg-nura-pink-dark transition-colors">
              Add to Cart
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const HairCare = () => (
  <section className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6 text-center">
      <h2 className="font-serif text-3xl md:text-4xl mb-4">Hair Care Collection</h2>
      <p className="text-nura-accent italic mb-16 font-serif text-lg">Enriched with silk proteins and botanical elixirs.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {HAIR_COLLECTION.map((product, index) => (
          <motion.div 
            key={product.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="flex flex-col space-y-4 group"
          >
            <div className="aspect-square bg-nura-pink-light flex items-center justify-center overflow-hidden">
              <img 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                src={product.image}
              />
            </div>
            <div className="pt-2">
              <h3 className="font-serif text-xl">{product.name}</h3>
              <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mt-2">{product.tagline}</p>
              <p className="mt-4 text-sm text-gray-600 font-light leading-relaxed px-4">
                {product.description}
              </p>
            </div>
            <button className="mt-2 self-center border-b border-nura-accent text-nura-charcoal py-2 text-[10px] uppercase tracking-[0.2em] font-bold hover:text-nura-accent transition-colors">
              Discover More
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const SpringSale = () => (
  <section className="py-24 bg-nura-pink-medium">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
      <div className="w-full md:w-1/2 text-center md:text-left space-y-6">
        <h2 className="font-serif text-5xl text-nura-charcoal leading-tight">Spring Beauty Sale</h2>
        <h3 className="font-serif text-3xl font-light text-nura-accent italic">Up to 40% OFF</h3>
        <p className="text-gray-600 max-w-sm mx-auto md:mx-0 font-light">
          Fresh formulas. Soft hues. Skin that glows like spring mornings.
        </p>
        <div className="pt-2">
          <button className="inline-block bg-nura-charcoal text-white px-12 py-4 text-[10px] uppercase tracking-widest hover:bg-gray-800 transition-colors">
            Shop Now
          </button>
        </div>
        <p className="text-[10px] text-gray-400 italic">Limited edition packs inspired by the scent of renewal.</p>
      </div>
      <motion.div 
        initial={{ opacity: 0, rotate: 1 }}
        whileInView={{ opacity: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="w-full md:w-1/2"
      >
        <img 
          alt="Spring Sale Lifestyle" 
          className="w-full shadow-2xl rounded-sm border-2 border-white" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzeMWyEvYyqJoTGVJ9y_3cmEEmayVcA_cWuxJk7pM3t96OgGmdUbz-zb9pvMmJPC7RAnJ6cvFktKHlhPY2aE3Jh2VjjDGlZ6fTRGevfdbV4gSERmnUteZ7RfX4fh1BvEMC9K-fy01SjMJ-TxvsVCE2-Fm-Oq_qTUBU6wp5CHcm2_rFN2gq39OcgVK7gSBlkrQxx28BtnLJnCGhpw2IjyPScsF0FnJbbdUqzz-4lMkAopMQfpcnHSXGPO9x4ahF-weNopWANNd349M"
        />
      </motion.div>
    </div>
  </section>
);

const Testimonials = () => (
  <section className="py-24 bg-nura-pink-light">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
      <div className="space-y-8">
        <h3 className="font-serif text-3xl italic text-nura-charcoal">Loved by Thousands</h3>
        <p className="text-[10px] text-gray-500 uppercase tracking-[0.3em] font-medium">Real Results, Real Glow</p>
        <div className="flex space-x-1 text-nura-accent">
          {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
        </div>
        <blockquote className="text-xl md:text-2xl font-serif italic text-gray-700 border-l-[1px] border-nura-accent pl-8 leading-relaxed">
          "{TESTIMONIALS[0].quote}"
          <cite className="block mt-6 text-xs font-sans not-italic font-bold uppercase tracking-widest text-nura-charcoal">— {TESTIMONIALS[0].author}</cite>
        </blockquote>
        <div className="flex space-x-4 pt-4">
          {[Facebook, Instagram, Twitter].map((Icon, i) => (
            <div key={i} className="w-10 h-10 rounded-full bg-nura-charcoal flex items-center justify-center text-white cursor-pointer hover:bg-nura-accent transition-colors">
              <Icon className="h-4 w-4" />
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-10">
        <div className="space-y-6">
          <h3 className="font-serif text-3xl text-nura-charcoal leading-tight">Ready to glow like never before?</h3>
          <p className="text-sm text-gray-600 leading-relaxed font-light">
            Join thousands who've transformed their skincare game with clean, effective, and feel-good formulas made for real skin.
          </p>
          <a href="#" className="inline-block text-[10px] border-b border-nura-charcoal pb-1 uppercase tracking-widest font-bold hover:text-nura-accent hover:border-nura-accent transition-all">
            Explore the collection
          </a>
        </div>
        <div className="hidden lg:block w-56 h-56 flex-shrink-0">
          <img 
            alt="Graphic" 
            className="w-full h-full object-cover rounded-full shadow-lg border-2 border-nura-pink-medium" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDes6EKTB5L7A8F_YS0YnXYSDDdc_y0zdylgre9R1dk-rJgquCa_w2k_y7B_gZxA6mMH0Zld2iDX8Ztj4ffbb6QIdFDg_atHKGnLT9e1jYjP2sgYyupWAwxAuTUiuLoNITdjZ5NC2KEYGVotvUI3RbXMQk0_aausdL2fKUYgWdYlnNiek57j0Mlc8-PnOKrtNB_vNb8R0LysInl_rokSJu4ThEdG_Moey8fAM5Co--kjIzFsBA303Nae46SdP-zyLZIFxioVzpdx0A"
          />
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-white pt-24 pb-12 border-t border-nura-pink-dark">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-16 pb-20">
        <div className="space-y-8 md:col-span-1">
          <a href="#" className="font-script text-4xl font-bold text-nura-charcoal">Nura Beauty</a>
          <div className="text-[10px] text-gray-500 leading-loose uppercase tracking-widest">
            <p>123 Bloom Avenue</p>
            <p>Rosewood, CA 90210</p>
            <p className="mt-4">Mon-Fri: 9am-5pm PST</p>
            <div className="mt-8 space-y-2">
              <p className="font-bold text-nura-charcoal">Contact:</p>
              <p className="lowercase tracking-normal">hello@nurabeauty.com</p>
              <p>+1 (555) 012-3456</p>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-nura-charcoal">Quick Links:</h4>
          <ul className="text-[10px] space-y-4 text-gray-500 uppercase tracking-widest">
            {['Home', 'Shop', 'About Us', 'FAQ', 'Returns & Shipping', 'Privacy Policy', 'Terms of Service'].map(link => (
              <li key={link}><a href="#" className="hover:text-nura-accent transition-colors">{link}</a></li>
            ))}
          </ul>
        </div>

        <div className="hidden md:block"></div>

        <div className="space-y-8">
          <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-nura-charcoal">Follow Us:</h4>
          <div className="flex space-x-6">
            {['FB', 'IG', 'TW', 'TK'].map(social => (
              <a key={social} href="#" className="text-[10px] tracking-widest font-bold hover:text-nura-accent transition-colors">
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-12 border-t border-nura-pink-light text-center">
        <p className="text-[9px] text-gray-400 uppercase tracking-[0.4em]">
          © 2026 Nura Beauty. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Bestsellers />
      <HairCare />
      <SpringSale />
      <Testimonials />
      <Footer />
    </div>
  );
}
