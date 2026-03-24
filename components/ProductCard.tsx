'use client';

import { motion } from 'framer-motion';
import { ShoppingCartIcon } from '@heroicons/react/24/outline';
import { Product, useCartStore } from '@/lib/store';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="glass-card rounded-2xl overflow-hidden group cursor-pointer"
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.imagen}
          alt={product.nombre}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        <button
          onClick={handleAddToCart}
          className="absolute bottom-4 right-4 p-3 bg-[#C9A84C] rounded-full text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#B8983F]"
        >
          <ShoppingCartIcon className="w-5 h-5" />
        </button>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold text-white mt-1 group-hover:text-[#C9A84C] transition-colors">
          {product.nombre}
        </h3>
        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-bold text-[#C9A84C]">
            ${product.precio.toFixed(2)}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
