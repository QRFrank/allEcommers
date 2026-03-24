'use client';

import { motion } from 'framer-motion';

const brands = [
  { name: 'Apple', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg' },
  { name: 'Samsung', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg' },
  { name: 'Nike', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg' },
  { name: 'Adidas', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg' },
  { name: 'Sony', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/0e/Sony_logo.svg' },
  { name: 'LG', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2e/LG_logo_%282015%29.svg' },
  { name: 'Huawei', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Huawei_Logo.svg' },
  { name: 'Xiaomi', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/23/Xiaomi_logo_%28stacked%29.svg' },
  { name: 'Dell', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/48/Dell_logo_2016.svg' },
  { name: 'HP', logo: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/HP_Logo_2012.svg' },
];

const duplicatedBrands = [...brands, ...brands, ...brands];

export default function BrandMarquee() {
  return (
    <section className="py-12 bg-white border-y border-gray-100 overflow-hidden">
      <div className="text-center mb-8">
        <p className="text-sm text-gray-500 uppercase tracking-widest">Marcas Aliadas</p>
      </div>
      
      <div className="relative w-full overflow-hidden">
        <motion.div
          className="flex gap-20 items-center whitespace-nowrap"
          animate={{
            x: [0, -2400],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 25,
              ease: "linear",
            },
          }}
        >
          {duplicatedBrands.map((brand, index) => (
            <div
              key={`brand-${index}`}
              className="flex items-center gap-4 grayscale hover:grayscale-0 transition-all duration-300 flex-shrink-0"
            >
              <img 
                src={brand.logo} 
                alt={brand.name}
                className="h-8 w-auto object-contain"
              />
              <span className="text-lg font-semibold text-gray-500">{brand.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
