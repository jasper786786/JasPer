import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ShoppingCart, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

export default function EcommerceSite() {
  const adminPassword = 'jasper786@#';
  const [enteredPassword, setEnteredPassword] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);

  const deliveryCharge = 140;
  const paymentNumber = '01576-555585';

  const [products, setProducts] = useState([
    { id: 1, name: 'Product 1', price: '৳500', image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=500' }
  ]);

  const [newProduct, setNewProduct] = useState({ name: '', price: '', image: '' });

  const addProduct = () => {
    if (!newProduct.name || !newProduct.price || !newProduct.image) return;
    setProducts([
      ...products,
      {
        id: Date.now(),
        ...newProduct,
        price: `৳${newProduct.price}`
      }
    ]);
    setNewProduct({ name: '', price: '', image: '' });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center mb-6">
          <img src="/logo.png" alt="JASPER Logo" className="w-32 h-32 object-contain mb-3" />
          <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-bold text-center">
            JASPER Premium Store
          </motion.h1>
          <p className="text-center text-gray-600 mt-2">Trusted products across Bangladesh</p>
        </div>

        <Card className="rounded-2xl shadow-lg mb-8 p-4">
          <CardContent className="grid gap-3">
            {!isAdmin ? (
              <>
                <h2 className="text-xl font-semibold">Admin Login</h2>
                <Input
                  type="password"
                  placeholder="Enter admin password"
                  value={enteredPassword}
                  onChange={(e) => setEnteredPassword(e.target.value)}
                />
                <Button onClick={() => enteredPassword === adminPassword && setIsAdmin(true)}>Login</Button>
              </>
            ) : (
              <>
                <h2 className="text-xl font-semibold">নতুন পণ্য আপলোড করুন</h2>
                <Input placeholder="পণ্যের নাম" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} />
                <Input placeholder="দাম" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} />
                <Input placeholder="ইমেজ লিংক" value={newProduct.image} onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })} />
                <Button onClick={addProduct}>পণ্য যোগ করুন</Button>

                <div className="grid grid-cols-2 gap-3 mt-4">
                  <Card className="p-3 rounded-xl"><p>Total Products</p><p>{products.length}</p></Card>
                  <Card className="p-3 rounded-xl"><p>Orders Today</p><p>0</p></Card>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="rounded-2xl shadow-md overflow-hidden">
              <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
              <CardContent className="p-4">
                <h3 className="text-lg font-bold">{product.name}</h3>
                <p>{product.price}</p>
                <p>Delivery Charge: ৳{deliveryCharge}</p>
                <p>bKash/Nagad: {paymentNumber}</p>
                <div className="flex gap-2 mt-3">
                  <Button onClick={() => window.open('https://wa.me/8801576555585?text=আমি এই পণ্যটি অর্ডার করতে চাই: ' + product.name, '_blank')}>
                    <ShoppingCart className="w-4 h-4 mr-2" /> WhatsApp Order
                  </Button>
                  <Button variant="outline" onClick={() => window.open('tel:+8801576555585')}>
                    <Phone className="w-4 h-4 mr-2" /> Call
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
