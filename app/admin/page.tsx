'use client';

import { useEffect, useState } from 'react';
import { collection, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { db, CLOUDINARY_CLOUD } from '@/lib/firebase';
import { Product, useAuthStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { TrashIcon, PlusIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline';

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [uploading, setUploading] = useState(false);
  const { user, isAdmin, setUser, setIsAdmin } = useAuthStore();
  const router = useRouter();

  const [formData, setFormData] = useState({
    nombre: '',
    precio: '',
    imagen: ''
  });

  useEffect(() => {
    const checkAuth = async () => {
      if (!user) {
        router.push('/login');
        return;
      }
      if (!isAdmin) {
        router.push('/');
        return;
      }
      fetchProducts();
    };
    checkAuth();
  }, [user, isAdmin]);

  const fetchProducts = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'productos'));
      const productsData: Product[] = [];
      querySnapshot.forEach((doc) => {
        productsData.push({ id: doc.id, ...doc.data() } as Product);
      });
      setProducts(productsData);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const uploadData = new FormData();
    uploadData.append('file', file);
    uploadData.append('upload_preset', 'allecoomers');
    uploadData.append('cloud_name', CLOUDINARY_CLOUD);

    try {
      const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD}/image/upload`, {
        method: 'POST',
        body: uploadData
      });
      const data = await res.json();
      setFormData(prev => ({ ...prev, imagen: data.secure_url }));
    } catch (error) {
      console.error('Error uploading image:', error);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);

    try {
      await addDoc(collection(db, 'productos'), {
        nombre: formData.nombre,
        precio: parseFloat(formData.precio),
        imagen: formData.imagen,
        createdAt: Date.now()
      });

      setFormData({
        nombre: '',
        precio: '',
        imagen: ''
      });
      setShowForm(false);
      fetchProducts();
    } catch (error) {
      console.error('Error adding product:', error);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar este producto?')) return;

    try {
      await deleteDoc(doc(db, 'productos', id));
      fetchProducts();
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setIsAdmin(false);
    router.push('/');
  };

  if (!isAdmin) return null;

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Panel de Admin</h1>
              <p className="text-gray-600">Gestiona tus productos</p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setShowForm(!showForm)}
                className="px-6 py-2 bg-[#C9A84C] text-white rounded-lg hover:bg-[#B8983F] transition-colors flex items-center gap-2"
              >
                <PlusIcon className="w-5 h-5" />
                Agregar Producto
              </button>
              <button
                onClick={handleLogout}
                className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors flex items-center gap-2"
              >
                <ArrowRightOnRectangleIcon className="w-5 h-5" />
                Salir
              </button>
            </div>
          </div>

          {showForm && (
            <div className="bg-white p-8 rounded-2xl mb-8 shadow-lg border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Nuevo Producto</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <input
                    type="text"
                    placeholder="Nombre del producto"
                    value={formData.nombre}
                    onChange={e => setFormData(prev => ({ ...prev, nombre: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 outline-none"
                    required
                  />
                  <input
                    type="number"
                    placeholder="Precio"
                    value={formData.precio}
                    onChange={e => setFormData(prev => ({ ...prev, precio: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">Imagen del producto</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-900 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-[#C9A84C] file:text-white"
                  />
                  {formData.imagen && (
                    <img src={formData.imagen} alt="Preview" className="mt-4 w-32 h-32 object-cover rounded-lg border" />
                  )}
                </div>
                <button
                  type="submit"
                  disabled={uploading}
                  className="w-full py-4 bg-[#C9A84C] text-white font-semibold rounded-xl hover:bg-[#B8983F] transition-colors disabled:opacity-50"
                >
                  {uploading ? 'Guardando...' : 'Guardar Producto'}
                </button>
              </form>
            </div>
          )}

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#C9A84C]" />
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left p-4 text-gray-600 font-medium">Imagen</th>
                    <th className="text-left p-4 text-gray-600 font-medium">Nombre</th>
                    <th className="text-left p-4 text-gray-600 font-medium">Precio</th>
                    <th className="text-right p-4 text-gray-600 font-medium">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id} className="border-t border-gray-100">
                      <td className="p-4">
                        <img src={product.imagen} alt={product.nombre} className="w-16 h-16 object-cover rounded-lg" />
                      </td>
                      <td className="p-4 font-medium text-gray-900">{product.nombre}</td>
                      <td className="p-4 text-gray-900 font-semibold">${product.precio}</td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <TrashIcon className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
