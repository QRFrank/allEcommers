'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { TruckIcon, ShieldCheckIcon, ChatBubbleLeftRightIcon, ArrowPathIcon } from '@heroicons/react/24/outline';

const services = [
  {
    icon: TruckIcon,
    title: 'Envío Rápido',
    description: 'Entrega en tiempo récord a todo el país con seguimiento en tiempo real.'
  },
  {
    icon: ShieldCheckIcon,
    title: 'Compra Segura',
    description: 'Transacciones 100% seguras con los más altos estándares de protección.'
  },
  {
    icon: ChatBubbleLeftRightIcon,
    title: 'Atención Personalizada',
    description: 'Nuestro equipo está disponible 24/7 para resolver tus dudas.'
  },
  {
    icon: ArrowPathIcon,
    title: 'Devolución Fácil',
    description: 'Política de devolución sin complicaciones en los primeros 30 días.'
  }
];

export default function Servicios() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="servicios" className="py-24 md:py-32 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm text-gray-500 uppercase tracking-widest">Nuestros Servicios</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4">
            ¿Por qué elegirnos?
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * index, duration: 0.6 }}
              className="text-center p-8 rounded-2xl hover:bg-gray-50 transition-colors"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#C9A84C]/10 rounded-full mb-6">
                <service.icon className="w-8 h-8 text-[#C9A84C]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
