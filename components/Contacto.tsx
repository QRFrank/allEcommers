'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { EnvelopeIcon, PhoneIcon, MapPinIcon } from '@heroicons/react/24/outline';

export default function Contacto() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contacto" className="py-24 md:py-32 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm text-gray-500 uppercase tracking-widest">Contacto</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4">
            ¿Necesitas ayuda?
          </h2>
          <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">
            Estamos aquí para responder cualquier pregunta que puedas tener
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-center p-8 rounded-2xl bg-gray-50"
          >
            <EnvelopeIcon className="w-8 h-8 text-[#C9A84C] mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Email</h3>
            <p className="text-gray-600">contacto@allecoomers.com</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-center p-8 rounded-2xl bg-gray-50"
          >
            <PhoneIcon className="w-8 h-8 text-[#C9A84C] mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Teléfono</h3>
            <p className="text-gray-600">+1 234 567 890</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-center p-8 rounded-2xl bg-gray-50"
          >
            <MapPinIcon className="w-8 h-8 text-[#C9A84C] mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Dirección</h3>
            <p className="text-gray-600">La Paz, Bolivia</p>
          </motion.div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="max-w-xl mx-auto space-y-6"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Nombre"
              className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 outline-none transition-all"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 outline-none transition-all"
            />
          </div>
          <textarea
            placeholder="Mensaje"
            rows={5}
            className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 outline-none transition-all resize-none"
          />
          <button
            type="submit"
            className="w-full py-4 bg-[#C9A84C] text-white font-semibold rounded-xl hover:bg-[#B8983F] transition-colors"
          >
            Enviar Mensaje
          </button>
        </motion.form>
      </div>
    </section>
  );
}
