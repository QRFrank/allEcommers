'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Nosotros() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="nosotros" className="py-24 md:py-32 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-12 md:gap-20 items-center"
        >
          <div>
            <span className="text-sm text-gray-500 uppercase tracking-widest">Sobre Nosotros</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 mb-6">
              Comprometidos con la{' '}
              <span className="text-[#C9A84C]">excelencia</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Somos una empresa dedicada a ofrecer los mejores productos de calidad premium. 
              Nuestra misión es proporcionar una experiencia de compra excepcional con productos 
              que superan las expectativas de nuestros clientes.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Con años de experiencia en el mercado, nos hemos convertido en la opción preferida 
              de miles de clientes que buscan calidad, confianza y precio justo.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=600&fit=crop"
                alt="Nuestra tienda"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
