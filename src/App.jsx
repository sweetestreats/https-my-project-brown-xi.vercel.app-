
import React, { useState } from 'react';

const products = [
  { id: 1, name: 'Oreo Mini Loaf', price: 600, image: '/images/oreo.png' },
  { id: 2, name: 'Banana Nut Loaf', price: 500, image: '/images/banana.png' },
  { id: 3, name: 'Lemon Glaze Loaf', price: 500, image: '/images/lemon.png' },
  { id: 4, name: 'Chocolate Chip Loaf', price: 600, image: '/images/chocolate.png' }
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [orderType, setOrderType] = useState('pickup');

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const deliveryFee = orderType === 'delivery' ? 500 : 0;
  const total = subtotal + deliveryFee;

  return (
    <div className="min-h-screen bg-blue-50 flex flex-col items-center p-6">
      <img src="/images/logo.png" alt="Sweet E's Treats" className="w-40 mb-4"/>
      <h1 className="text-3xl font-bold mb-6">Sweet E's Treats</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-3xl">
        {products.map((p) => (
          <div key={p.id} className="bg-white p-4 rounded-2xl shadow">
            <img src={p.image} alt={p.name} className="rounded-lg mb-2"/>
            <h2 className="text-xl font-bold">{p.name}</h2>
            <p className="text-lg">${(p.price / 100).toFixed(2)}</p>
            <button
              className="mt-2 bg-yellow-400 hover:bg-yellow-500 px-4 py-2 rounded-xl font-semibold"
              onClick={() => addToCart(p)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-white p-4 rounded-2xl shadow w-full max-w-md">
        <h2 className="text-xl font-bold mb-2">Cart</h2>
        {cart.length === 0 ? (
          <p>No items in cart.</p>
        ) : (
          <>
            <ul>
              {cart.map((item, index) => (
                <li key={index}>{item.name} - ${(item.price / 100).toFixed(2)}</li>
              ))}
            </ul>
            <div className="mt-2">
              <label className="mr-2">
                <input type="radio" name="orderType" value="pickup"
                       checked={orderType === 'pickup'}
                       onChange={() => setOrderType('pickup')} />
                Pickup
              </label>
              <label className="ml-4">
                <input type="radio" name="orderType" value="delivery"
                       checked={orderType === 'delivery'}
                       onChange={() => setOrderType('delivery')} />
                Delivery (+$5)
              </label>
            </div>
            <p className="mt-2 font-semibold">Subtotal: ${(subtotal / 100).toFixed(2)}</p>
            {orderType === 'delivery' && <p>Delivery Fee: $5.00</p>}
            <p className="font-bold text-lg">Total: ${(total / 100).toFixed(2)}</p>
            <button
              className="mt-2 bg-green-500 hover:bg-green-600 px-4 py-2 rounded-xl font-semibold"
              disabled={subtotal < 1000}
            >
              Checkout
            </button>
            {subtotal < 1000 && <p className="text-red-600 text-sm">Minimum order is $10</p>}
          </>
        )}
      </div>
    </div>
  );
}
