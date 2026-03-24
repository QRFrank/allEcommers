'use client';

import Link from 'next/link';

const footerLinks = {
  shop: [
    { name: 'Productos', href: '/productos' },
    { name: 'Categorías', href: '#' },
    { name: 'Ofertas', href: '#' },
    { name: 'Nuevos', href: '#' },
  ],
  company: [
    { name: 'Nosotros', href: '#nosotros' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Contacto', href: '#contacto' },
  ],
  legal: [
    { name: 'Términos', href: '#' },
    { name: 'Privacidad', href: '#' },
    { name: 'Devoluciones', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12">
          <div>
            <Link href="/" className="text-2xl font-bold text-white">
              AllEcomers
            </Link>
            <p className="text-white/60 mt-4">
              Tu tienda online de confianza con los mejores productos premium.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Shop</h4>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-white/60 hover:text-[#C9A84C] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Empresa</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-white/60 hover:text-[#C9A84C] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-white/60 hover:text-[#C9A84C] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-white/40">
          <p>&copy; {new Date().getFullYear()} AllEcomers. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
