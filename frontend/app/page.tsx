import Image from "next/image";
import { api } from "@/lib/api";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
}

interface PageResponse<T> {
  content: T[];
  totalPages: number;
  totalElements: number;
}

export default async function Home() {
  let products: Product[] = [];
  try {
    const data = await api.get<PageResponse<Product>>('/products');
    products = data.content;
  } catch (error) {
    console.error("Failed to fetch products:", error);
    // Fallback products for demo if backend isn't live yet
    products = [
      { id: 1, name: "Premium Wireless Headphones", price: 299, description: "Noise-cancelling with 40h battery life.", imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e", category: "Electronics" },
      { id: 2, name: "Smart Watch Series X", price: 399, description: "Always-on Retina display and health tracking.", imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30", category: "Wearables" },
      { id: 3, name: "Minimalist Leather Backpack", price: 120, description: "Handcrafted Italian leather.", imageUrl: "https://images.unsplash.com/photo-1547949003-9792a18a2601", category: "Accessories" },
    ];
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md dark:bg-zinc-900/80 dark:border-zinc-800">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="text-xl font-bold tracking-tighter text-indigo-600 dark:text-indigo-400">
            LUXE STORE
          </div>
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            <a href="#" className="hover:text-indigo-600 transition-colors">Shop All</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">New Arrivals</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Collections</a>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full relative">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span className="absolute top-0 right-0 h-4 w-4 bg-indigo-600 text-white text-[10px] flex items-center justify-center rounded-full">2</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight">Elevate Your Style.</h1>
          <p className="text-lg md:text-xl max-w-lg mb-8 opacity-90">Experience the intersection of luxury and technology with our curated collection of premium essentials.</p>
          <button className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-indigo-600 hover:text-white transition-all transform hover:scale-105">
            Shop the Collection
          </button>
        </div>
      </section>

      {/* Product Grid */}
      <section className="container mx-auto px-4 py-20">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-2">Featured Products</h2>
            <p className="text-gray-600 dark:text-zinc-400">Our hand-picked selection of the best we have to offer.</p>
          </div>
          <a href="#" className="text-indigo-600 font-semibold hover:underline">View All</a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-gray-200 mb-4">
                <img 
                  src={product.imageUrl} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <button className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur py-3 rounded-xl font-bold text-black opacity-0 translate-y-4 transition-all group-hover:opacity-100 group-hover:translate-y-0 shadow-lg hover:bg-indigo-600 hover:text-white">
                  Add to Cart
                </button>
              </div>
              <h3 className="text-lg font-bold mb-1">{product.name}</h3>
              <p className="text-sm text-gray-500 mb-2">{product.category}</p>
              <p className="text-xl font-bold text-indigo-600">${product.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-zinc-900 border-t dark:border-zinc-800 py-20 mt-20">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="text-2xl font-bold mb-6 text-indigo-600">LUXE STORE</div>
            <p className="text-gray-500 max-w-sm">Premium e-commerce experience powered by Next.js and Spring Boot. Providing quality products and seamless shopping since 2024.</p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Customer Support</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><a href="#" className="hover:text-indigo-600">Contact Us</a></li>
              <li><a href="#" className="hover:text-indigo-600">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-indigo-600">Returns & Exchanges</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Stay Connected</h4>
            <div className="flex space-x-4">
              <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-zinc-800 flex items-center justify-center hover:bg-indigo-100 transition-colors cursor-pointer">
                <span className="text-xl">𝕏</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-zinc-800 flex items-center justify-center hover:bg-indigo-100 transition-colors cursor-pointer">
                <span className="text-xl">📸</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
