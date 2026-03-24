'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCartStore } from '@/lib/store';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { TrashIcon, MinusIcon, PlusIcon, ArrowLeftIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export default function CarritoPage() {
  const { items, removeItem, updateQuantity, getTotal, clear } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: ''
  });

  const generatePDF = () => {
    const doc = new jsPDF();
    
    doc.setFontSize(20);
    doc.setTextColor(201, 168, 76);
    doc.text('AllEcomers', 14, 22);
    
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text('Cotización', 14, 32);
    doc.text('Fecha: ' + new Date().toLocaleDateString(), 14, 38);
    
    doc.setFontSize(10);
    doc.text('Datos del Cliente:', 14, 50);
    doc.text(`Nombre: ${formData.nombre}`, 14, 56);
    doc.text(`Email: ${formData.email}`, 14, 62);
    doc.text(`Teléfono: ${formData.telefono}`, 14, 68);
    
    const tableData = items.map(item => [
      item.nombre,
      item.quantity.toString(),
      '$' + item.precio.toFixed(2),
      '$' + (item.precio * item.quantity).toFixed(2)
    ]);
    
    autoTable(doc, {
      startY: 80,
      head: [['Producto', 'Cantidad', 'Precio Unit.', 'Subtotal']],
      body: tableData,
      theme: 'striped',
      headStyles: { fillColor: [201, 168, 76] },
    });
    
    const finalY = (doc as any).lastAutoTable.finalY || 150;
    
    doc.setFontSize(12);
    doc.text('Total: $' + getTotal().toFixed(2), 14, finalY + 20);
    
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text('Cotización válida por 7 días.', 14, finalY + 35);
    doc.text('AllEcomers - Tu tienda online de confianza', 14, finalY + 40);
    
    const pdfBlob = doc.output('blob');
    const pdfUrl = URL.createObjectURL(pdfBlob);
    window.open(pdfUrl, '_blank');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    
    setLoading(true);
    
    setTimeout(() => {
      generatePDF();
      clear();
      setSubmitted(true);
      setLoading(false);
    }, 500);
  };

  if (submitted) {
    return (
      <main className="min-h-screen bg-[#0A0A0A]">
        <Navbar />
        <div className="pt-24 pb-16 flex items-center justify-center min-h-[80vh]">
          <div className="text-center">
            <CheckCircleIcon className="w-20 h-20 text-[#C9A84C] mx-auto mb-6" />
            <h1 className="text-3xl font-bold text-white mb-4">¡Cotización Generada!</h1>
            <p className="text-white/60 mb-8">
              Tu PDF ha sido abierto en una nueva pestaña.
              <br />
              Gracias por tu preferencia.
            </p>
            <Link
              href="/productos"
              className="inline-block px-8 py-4 bg-[#C9A84C] text-white font-semibold rounded-xl hover:bg-[#B8983F] transition-colors"
            >
              Seguir Comprando
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-8">
            <Link href="/" className="p-2 text-white/60 hover:text-white transition-colors">
              <ArrowLeftIcon className="w-5 h-5" />
            </Link>
            <h1 className="text-3xl font-bold text-white">Carrito de Compras</h1>
          </div>

          {items.length > 0 ? (
            <>
              <div className="space-y-4 mb-8">
                {items.map((item) => (
                  <div key={item.id} className="glass-card p-4 rounded-xl flex gap-4">
                    <img
                      src={item.imagen}
                      alt={item.nombre}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="text-white font-semibold">{item.nombre}</h3>
                      <p className="text-[#C9A84C] font-bold mt-2">${item.precio.toFixed(2)}</p>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-white/40 hover:text-red-400 transition-colors"
                      >
                        <TrashIcon className="w-5 h-5" />
                      </button>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 bg-white/10 rounded text-white/70 hover:text-white"
                        >
                          <MinusIcon className="w-4 h-4" />
                        </button>
                        <span className="text-white w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 bg-white/10 rounded text-white/70 hover:text-white"
                        >
                          <PlusIcon className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/productos"
                className="inline-block mb-8 text-[#C9A84C] hover:text-[#B8983F] transition-colors"
              >
                ← Seguir comprando
              </Link>

              <div className="glass-card p-6 rounded-xl mb-8">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-white/70">Subtotal</span>
                  <span className="text-white font-semibold">${getTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xl text-white font-bold">Total</span>
                  <span className="text-xl text-[#C9A84C] font-bold">${getTotal().toFixed(2)}</span>
                </div>
              </div>

              <div className="glass-card p-6 rounded-xl">
                <h2 className="text-xl font-semibold text-white mb-6">Datos del Cliente</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    placeholder="Nombre completo"
                    value={formData.nombre}
                    onChange={e => setFormData(prev => ({ ...prev, nombre: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-white/20 bg-white/10 text-white placeholder-white/40 focus:border-[#C9A84C] outline-none"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-white/20 bg-white/10 text-white placeholder-white/40 focus:border-[#C9A84C] outline-none"
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Teléfono"
                    value={formData.telefono}
                    onChange={e => setFormData(prev => ({ ...prev, telefono: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-white/20 bg-white/10 text-white placeholder-white/40 focus:border-[#C9A84C] outline-none"
                    required
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-[#C9A84C] text-white font-semibold rounded-xl hover:bg-[#B8983F] transition-colors disabled:opacity-50"
                  >
                    {loading ? 'Generando PDF...' : 'Generar PDF'}
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="text-center py-20">
              <p className="text-white/60 text-lg mb-6">Tu carrito está vacío</p>
              <Link
                href="/productos"
                className="inline-block px-8 py-4 bg-[#C9A84C] text-white font-semibold rounded-xl hover:bg-[#B8983F] transition-colors"
              >
                Ver Productos
              </Link>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}
