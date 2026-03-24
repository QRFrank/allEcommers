'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingCartIcon, UserIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { useCartStore } from '@/lib/store';

const navLinks = [
  { name: 'Inicio', href: '/', isScroll: true },
  { name: 'Nosotros', href: '#nosotros', isScroll: true },
  { name: 'Servicios', href: '#servicios', isScroll: true },
  { name: 'Productos', href: '/productos', isScroll: false },
  { name: 'Contacto', href: '#contacto', isScroll: true },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const itemCount = useCartStore((state) => state.getItemCount());

  useEffect(() => {
    setMounted(true);
  }, []);
  
  const isHome = pathname === '/';
  const isOtherPage = pathname !== '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const bgClass = isOtherPage 
    ? 'bg-white shadow-md' 
    : scrolled 
      ? 'bg-white shadow-md' 
      : 'bg-transparent';

  const textClass = isOtherPage || scrolled 
    ? 'text-gray-900' 
    : 'text-white';

  const borderClass = isOtherPage || scrolled 
    ? 'border-gray-200' 
    : 'border-white/20';

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${bgClass} border-b ${borderClass}`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <div className={`font-serif text-xl md:text-2xl font-bold ${textClass} group-hover:text-[#C9A84C] transition-colors`}>
              AllEcomers
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              link.isScroll && isHome ? (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium hover:text-[#C9A84C] transition-colors ${textClass}`}
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium hover:text-[#C9A84C] transition-colors ${textClass}`}
                >
                  {link.name}
                </Link>
              )
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Link href="/login" className={`p-2 hover:text-[#C9A84C] transition-colors ${textClass}`}>
              <UserIcon className="w-5 h-5" />
            </Link>
            
            <Link href="/carrito" className={`p-2 hover:text-[#C9A84C] transition-colors relative ${textClass}`}>
              <ShoppingCartIcon className="w-5 h-5" />
              {mounted && itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#C9A84C] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-medium">
                  {itemCount}
                </span>
              )}
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`md:hidden p-2 hover:text-[#C9A84C] transition-colors ${textClass}`}
            >
              {mobileOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                link.isScroll && isHome ? (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block text-gray-900 hover:text-[#C9A84C] py-2"
                  >
                    {link.name}
                  </a>
                ) : (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block text-gray-900 hover:text-[#C9A84C] py-2"
                  >
                    {link.name}
                  </Link>
                )
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
