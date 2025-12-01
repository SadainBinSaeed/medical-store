import React from 'react';
import { Star } from 'lucide-react';

const Products = () => {
  const products = [
    { name: "Pain Relief", price: "$12.99", rating: 4.8, image: "💊" },
    { name: "Vitamins & Supplements", price: "$24.99", rating: 4.9, image: "🌿" },
    { name: "First Aid Kit", price: "$34.99", rating: 4.7, image: "🏥" },
    { name: "Health Monitors", price: "$89.99", rating: 4.9, image: "📊" },
    { name: "Personal Care", price: "$15.99", rating: 4.6, image: "🧴" },
    { name: "Medical Devices", price: "$129.99", rating: 4.8, image: "🔬" }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-5xl font-bold text-white mb-4">Featured Products</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Explore our range of healthcare products and medical supplies
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div 
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-slate-700 hover:border-blue-500 transition-all duration-300 group"
              data-aos="zoom-in"
              data-aos-delay={index * 100}
            >
              <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-12 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300">
                {product.image}
              </div>
              <div className="p-6">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`} />
                  ))}
                  <span className="text-gray-400 text-sm ml-2">{product.rating}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-blue-400">{product.price}</span>
                  <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-all">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;