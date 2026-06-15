import React, { useState } from 'react';
import { useStore } from '../../store/StoreContext';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Eye, X, Minus, ShoppingBag, Check } from 'lucide-react';

const Products = () => {
  const { products, addToCart, promoCodes, isLoading } = useStore();
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const [addedSuccessfully, setAddedSuccessfully] = useState(false);

  if (isLoading) {
    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[...Array(3)].map((_, idx) => (
          <div key={idx} className="bg-white border border-gray-100/90 rounded-[2.5rem] overflow-hidden p-6 space-y-6 shadow-sm">
            <div className="aspect-square bg-gray-100/80 rounded-[2rem] animate-pulse relative overflow-hidden" />
            <div className="space-y-3 flex-grow">
              <div className="h-6 w-2/3 bg-gray-150 rounded-lg animate-pulse" />
              <div className="h-4 w-full bg-gray-100 rounded-md animate-pulse" />
              <div className="h-4 w-4/5 bg-gray-100 rounded-md animate-pulse" />
            </div>
            <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
              <div className="space-y-1.5 flex-1">
                <div className="h-3 w-1/2 bg-gray-100 rounded animate-pulse" />
                <div className="h-6 w-2/3 bg-gray-150 rounded-lg animate-pulse" />
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gray-100 rounded-full animate-pulse" />
                <div className="w-16 h-10 bg-gray-100 rounded-full animate-pulse" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return <div className="text-center py-24 text-gray-500">No products available at the moment.</div>;
  }

  const handleAddToCart = (product: any) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: quantity,
      type: 'product'
    });
    setAddedSuccessfully(true);
    setTimeout(() => {
      setAddedSuccessfully(false);
    }, 2500);
  };

  return (
    <div className="relative">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product, idx) => {
          const productPromo = promoCodes.find(p => 
            p.applicability === 'all' || 
            (p.applicability === 'specific' && p.targetIds?.includes(product.id))
          );

          return (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white border text-left border-gray-100 rounded-[2rem] overflow-hidden hover:shadow-xl hover:shadow-red-500/5 transition-all group flex flex-col relative"
            >
              <div className="aspect-square bg-gray-100 overflow-hidden relative">
                <img 
                  src={product.imageUrl} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {product.discountText && (
                  <div className="absolute top-4 right-4 z-10">
                    <span className="bg-gradient-to-r from-red-600 to-orange-500 text-white font-black text-xs px-3.5 py-1.5 rounded-full shadow-lg block tracking-wide uppercase">
                      {product.discountText}
                    </span>
                  </div>
                )}
                {productPromo && (
                  <div className="absolute top-4 left-4 z-10">
                    <span className="bg-red-600 text-white font-bold text-[10px] sm:text-xs px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                      Use code <span className="font-mono bg-white/20 px-1 py-0.5 rounded text-white">{productPromo.code}</span> for {productPromo.type === 'percent' ? `${productPromo.value}%` : `৳${productPromo.value}`} OFF!
                    </span>
                  </div>
                )}
                {/* Premium Hover Overlay Quick View Trigger */}
                <div className="absolute inset-0 bg-gray-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 z-10">
                  <button
                    onClick={() => {
                      setSelectedProduct(product);
                      setQuantity(1);
                      setAddedSuccessfully(false);
                    }}
                    className="bg-white text-gray-950 hover:bg-red-600 hover:text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-black text-xs sm:text-sm tracking-tight transition-transform duration-300 transform translate-y-3 group-hover:translate-y-0 shadow-xl flex items-center gap-2 cursor-pointer"
                  >
                    <Eye className="w-4 h-4 shrink-0" />
                    Quick View
                  </button>
                </div>
              </div>
            
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-gray-550 text-sm mb-6 flex-grow line-clamp-3 leading-relaxed font-semibold">{product.description}</p>
                
                <div className="flex items-center gap-3 mt-auto pt-4 border-t border-gray-105">
                  <div className="flex flex-col">
                    {product.originalPrice && (
                      <span className="text-xs text-gray-400 line-through font-medium">৳{Number(product.originalPrice).toFixed(2)}</span>
                    )}
                    <div className="text-2xl font-black text-gray-950 tracking-tight">৳{Number(product.price || 0).toFixed(2)}</div>
                  </div>
                  
                  {/* Actions: Quick View & Instant Add to Cart */}
                  <div className="flex items-center gap-2 ml-auto">
                    <button 
                      onClick={() => {
                        setSelectedProduct(product);
                        setQuantity(1);
                        setAddedSuccessfully(false);
                      }}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-2.5 rounded-full font-bold transition-all cursor-pointer shadow-sm active:scale-90"
                      title="Quick View Details"
                    >
                      <Eye className="w-4.5 h-4.5" />
                    </button>
                    
                    <button 
                      onClick={() => addToCart({ id: product.id, name: product.name, price: product.price, quantity: 1, type: 'product' })}
                      className="bg-red-50 text-red-600 hover:bg-red-650 hover:text-white px-4 py-2.5 rounded-full font-bold transition-all flex items-center gap-1.5 text-xs cursor-pointer active:scale-95 border border-red-100 hover:border-transparent"
                    >
                      Add <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Modern High-End Quick View Dialog Modal Overlay */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Dark glass backdrop with high contrast */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-gray-950/60 backdrop-blur-md cursor-pointer"
            />

            {/* Modal Body container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 15 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="bg-white rounded-[2.5rem] w-full max-w-4xl shadow-2xl relative overflow-hidden flex flex-col md:flex-row pointer-events-auto border border-gray-150 z-10"
              id="product-quickview-modal"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-5 right-5 z-25 bg-gray-50 hover:bg-gray-100 text-gray-650 hover:text-gray-950 p-2.5 rounded-full transition-all cursor-pointer border border-gray-100 active:scale-90 shadow-sm"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Column: Image Container */}
              <div className="w-full md:w-1/2 bg-gray-50 flex items-center justify-center relative border-b md:border-b-0 md:border-r border-gray-100/85">
                <div className="p-8 aspect-square w-full relative flex items-center justify-center">
                  <img
                    src={selectedProduct.imageUrl}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover rounded-3xl shadow-md border border-gray-150/40"
                  />
                  {selectedProduct.discountText && (
                    <span className="absolute top-8 left-8 bg-gradient-to-r from-red-600 to-orange-500 text-white font-black text-xs px-4 py-2 rounded-full shadow-lg block tracking-wide uppercase">
                      {selectedProduct.discountText}
                    </span>
                  )}
                </div>
              </div>

              {/* Right Column: Complete details */}
              <div className="w-full md:w-1/2 p-8 sm:p-10 flex flex-col justify-between">
                <div className="space-y-6">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="bg-red-50 text-red-650 text-[10px] font-black tracking-widest uppercase px-3 py-1.5 rounded-full border border-red-105 font-mono">
                      Shop Product
                    </span>
                    <span className="bg-emerald-50 text-emerald-650 text-[10px] font-black tracking-widest uppercase px-3 py-1.5 rounded-full border border-emerald-105 font-mono flex items-center gap-1">
                      In Stock
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black text-gray-950 tracking-tight leading-tight mb-2">
                      {selectedProduct.name}
                    </h3>
                    <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-semibold">
                      {selectedProduct.description}
                    </p>
                  </div>

                  {/* Pricing segment */}
                  <div className="bg-gray-50 rounded-2xl p-4 sm:p-5 flex items-center justify-between border border-gray-100">
                    <div>
                      <p className="text-[10px] text-gray-400 font-extrabold tracking-wider uppercase mb-1">Price Unit</p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-black text-gray-950">৳{Number(selectedProduct.price || 0).toFixed(2)}</span>
                        {selectedProduct.originalPrice && (
                          <span className="text-sm text-gray-450 line-through font-medium">৳{Number(selectedProduct.originalPrice).toFixed(2)}</span>
                        )}
                      </div>
                    </div>
                    {/* Discount indication */}
                    {selectedProduct.originalPrice && (
                      <div className="bg-red-100 text-red-700 font-black text-xs px-3 py-2 rounded-xl border border-red-200 animate-pulse">
                        ৳{(Number(selectedProduct.originalPrice) - Number(selectedProduct.price)).toFixed(0)} ছাড়!
                      </div>
                    )}
                  </div>

                  {/* Quantity Selection Module */}
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-gray-400 uppercase tracking-widest">পরিমাণ নির্বাচন করুন (Quantity):</span>
                      <span className="text-xs font-black text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">
                        সর্বমোট: {quantity}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-4 bg-gray-50 border border-gray-150/70 p-1.5 rounded-2xl w-fit">
                      <button
                        onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                        className="w-10 h-10 bg-white hover:bg-gray-150 text-gray-700 font-extrabold rounded-xl transition-all cursor-pointer flex items-center justify-center shadow-sm disabled:opacity-50"
                        disabled={quantity <= 1}
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-base font-black text-gray-950 font-mono w-8 text-center select-none">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(prev => prev + 1)}
                        className="w-10 h-10 bg-white hover:bg-gray-150 text-gray-700 font-extrabold rounded-xl transition-all cursor-pointer flex items-center justify-center shadow-sm"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Subtotal Display */}
                <div className="pt-8 border-t border-gray-100 mt-8 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-gray-400 uppercase tracking-wider">Subtotal:</span>
                    <span className="text-2xl font-black text-gray-950 font-mono">
                      ৳{(quantity * (selectedProduct.price || 0)).toFixed(2)}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => handleAddToCart(selectedProduct)}
                      disabled={addedSuccessfully}
                      className={`flex-1 font-black py-4 px-6 rounded-2xl flex items-center justify-center gap-2.5 transition-all text-sm tracking-tight active:scale-[0.98] shadow-lg cursor-pointer ${
                        addedSuccessfully
                          ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-500/10"
                          : "bg-red-650 hover:bg-red-700 text-white shadow-red-500/15"
                      }`}
                    >
                      {addedSuccessfully ? (
                        <>
                          <Check className="w-5 h-5 shrink-0" />
                          কার্টে যোগ হয়েছে!
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-5 h-5 shrink-0" />
                          কার্টে যোগ করুন (Add to Cart)
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-[10px] text-gray-450 text-center font-semibold">
                    * আপনার কার্ট স্ক্রিনের উপরে ডান কোণে থাকবে, jekhan theke checkout complete krben.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Products;
