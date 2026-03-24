'use client';

import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useCartStore } from '@/lib/store';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { DocumentArrowDownIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export default function CotizacionPage() {
  const { items, getTotal, clear } = useCartStore();
  const [submitted, setSubmitted] = useState(false);
  const [quoteId, setQuoteId] = useState('');
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: ''
  });

  const generatePDF = (id: string) => {
    const doc = new jsPDF();
    
    doc.setFontSize(20);
    doc.setTextColor(201, 168, 76);
    doc.text('AllEcomers', 14, 22);
    
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text('Cotización #' + id.substring(0, 8).toUpperCase(), 14, 32);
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
    doc.text('Esta cotización es válida por 7 días.', 14, finalY + 35);
    doc.text('AllEcomers - Tu tienda online de confianza', 14, finalY + 40);
    
    // Abrir PDF en nueva pestaña
    const pdfBlob = doc.output('blob');
    const pdfUrl = URL.createObjectURL(pdfBlob);
    window.open(pdfUrl, '_blank');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const newQuoteId = uuidv4();
      
      await addDoc(collection(db, 'quotes'), {
        id: newQuoteId,
        cliente: formData,
        productos: items.map(item => ({
          id: item.id,
          nombre: item.nombre,
          precio: item.precio,
          cantidad: item.quantity
        })),
        total: getTotal(),
        createdAt: Date.now(),
        status: 'pendiente'
      });

      setQuoteId(newQuoteId);
      generatePDF(newQuoteId);
      clear(); // Limpiar el carrito después de generar el PDF
      setSubmitted(true);
      clear();
    } catch (error) {
      console.error('Error creating quote:', error);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <main className="min-h-screen bg-[#0A0A0A]">
        <Navbar />
        <div className="pt-24 pb-16 flex items-center justify-center min-h-[80vh]">
          <div className="text-center">
            <CheckCircleIcon className="w-20 h-20 text-[#C9A84C] mx-auto mb-6" />
            <h1 className="text-3xl font-bold text-white mb-4">¡Cotización Enviada!</h1>
            <p className="text-white/60 mb-2">ID de cotización:</p>
            <p className="text-[#C9A84C] text-xl font-mono mb-6">{quoteId.substring(0, 8).toUpperCase()}</p>
            <p className="text-white/60 mb-8">
              Tu PDF ha sido descargado automáticamente.
              <br />
              Nos contactaremos contigo pronto.
            </p>
            <a
              href="/"
              className="inline-block px-8 py-4 bg-[#C9A84C] text-white font-semibold rounded-xl hover:bg-[#B8983F] transition-colors"
            >
              Volver al Inicio
            </a>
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
          <h1 className="text-3xl font-bold text-white mb-8 text-center">
            Solicitar <span className="text-[#C9A84C]">Cotización</span>
          </h1>

          {items.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-8">
              <div className="glass-card p-6 rounded-xl">
                <h2 className="text-xl font-semibold text-white mb-4">Resumen del Pedido</h2>
                <div className="space-y-3 mb-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between text-white/70">
                      <span>{item.nombre} x{item.quantity}</span>
                      <span>${(item.precio * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-white/20 pt-4">
                  <div className="flex justify-between text-white font-bold text-xl">
                    <span>Total</span>
                    <span className="text-[#C9A84C]">${getTotal().toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="glass-card p-6 rounded-xl">
                <h2 className="text-xl font-semibold text-white mb-4">Datos de Contacto</h2>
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
                  <textarea
                    placeholder="Mensaje adicional (opcional)"
                    value={formData.mensaje}
                    onChange={e => setFormData(prev => ({ ...prev, mensaje: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-white/20 bg-white/10 text-white placeholder-white/40 focus:border-[#C9A84C] outline-none h-24 resize-none"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-[#C9A84C] text-white font-semibold rounded-xl hover:bg-[#B8983F] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    <DocumentArrowDownIcon className="w-5 h-5" />
                    {loading ? 'Enviando...' : 'Generar PDF y Enviar'}
                  </button>
                </form>
              </div>
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-white/60 text-lg mb-6">Tu carrito está vacío</p>
              <a
                href="/productos"
                className="inline-block px-8 py-4 bg-[#C9A84C] text-white font-semibold rounded-xl hover:bg-[#B8983F] transition-colors"
              >
                Ver Productos
              </a>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}
