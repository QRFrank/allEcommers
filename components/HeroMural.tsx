'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const images = [
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1491553895911-0055uj?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=600&fit=crop',
];

const duplicatedImages = [...images, ...images, ...images, ...images];

function ImageRow({ images, direction, delay, offset }: { images: string[]; direction: 'left' | 'right'; delay: number; offset: number }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const x = useTransform(scrollYProgress, [0, 1], [0, direction === 'left' ? -200 : 200]);

  return (
    <motion.div
      ref={ref}
      className="relative flex gap-4 mb-4"
      style={{ 
        transform: `translateX(${direction === 'left' ? 0 : 0}px)`,
      }}
    >
      <motion.div
        className="flex gap-4"
        animate={{
          x: direction === 'left' ? [0, -2000] : [0, 2000]
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
          delay: delay
        }}
      >
        {images.map((src, i) => (
          <div
            key={`${i}-${offset}`}
            className="relative w-64 h-80 flex-shrink-0 overflow-hidden"
            style={{ transform: 'skewX(-12deg)' }}
          >
            <img
              src={src}
              alt={`Product ${i}`}
              className="w-full h-full object-cover"
              style={{ transform: 'skewX(12deg)' }}
            />
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}

export default function HeroMural() {
  return (
    <section className="relative min-h-screen bg-[#0A0A0A] overflow-hidden py-20">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A]/90 to-[#0A0A0A]" />
      
      <div className="relative z-10 max-w-full mx-auto">
        <div className="text-center mb-12 px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
          >
            Productos de{' '}
            <span className="text-[#C9A84C]">Calidad</span>
            <br />
            para Ti
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto"
          >
            Descubre nuestra colección exclusiva de productos premium
          </motion.p>
        </div>

        <div className="flex flex-col gap-2">
          <ImageRow images={duplicatedImages} direction="left" delay={0} offset={1} />
          <ImageRow images={duplicatedImages} direction="right" delay={0} offset={2} />
          <ImageRow images={duplicatedImages} direction="left" delay={0} offset={3} />
          <ImageRow images={duplicatedImages} direction="right" delay={0} offset={4} />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-12"
        >
          <a
            href="#productos"
            className="inline-block px-8 py-4 bg-[#C9A84C] text-black font-semibold rounded-full hover:bg-[#B8983F] transition-colors"
          >
            Ver Catálogo
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0A0A0A] to-transparent" />
    </section>
  );
}
