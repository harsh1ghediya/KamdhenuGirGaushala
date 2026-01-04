import { ImageWithFallback } from './figma/ImageWithFallback';
import { ShoppingCart, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const products = [
  {
    name: 'Pure A2 Ghee',
    image: 'https://images.unsplash.com/photo-1603596310730-360fede58035?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnaGVlJTIwYnV0dGVyJTIwZ29sZGVufGVufDF8fHx8MTc2MzY2MDExOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Traditional hand-churned ghee made from pure desi cow milk',
    price: '₹850',
    size: '500ml',
    rating: 4.9,
    badge: 'Best Seller',
  },
  {
    name: 'Fresh Cow Milk',
    image: 'https://images.unsplash.com/photo-1569696074196-402ff5882e23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMG1pbGslMjBib3R0bGV8ZW58MXx8fHwxNzYzNTc1NDA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Farm-fresh A2 milk delivered daily from our gaushalas',
    price: '₹90',
    size: '1 Liter',
    rating: 4.8,
    badge: 'Daily Fresh',
  },
  {
    name: 'Dahi (Yogurt)',
    image: 'https://images.unsplash.com/photo-1581868164904-77b124b80242?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2d1cnQlMjBjdXJkJTIwZGFpcnl8ZW58MXx8fHwxNzYzNjYwMTE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Thick and creamy homemade yogurt with natural probiotics',
    price: '₹70',
    size: '500g',
    rating: 4.9,
    badge: 'Probiotic Rich',
  },
  {
    name: 'Paneer (Cottage Cheese)',
    image: 'https://images.unsplash.com/photo-1635714293982-65445548ac42?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVlc2UlMjBkYWlyeSUyMHByb2R1Y3R8ZW58MXx8fHwxNzYzNjEyMzc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Soft and fresh paneer made daily from pure cow milk',
    price: '₹120',
    size: '250g',
    rating: 4.7,
    badge: 'Fresh Daily',
  },
];

export function Products() {
  return (
    <section id="products" className="py-20 bg-white relative overflow-hidden">
      {/* Peacock Feather Decoration */}
      <motion.div 
        initial={{ opacity: 0, rotate: 0 }}
        animate={{ opacity: 0.15, rotate: 45 }}
        transition={{ duration: 1.5 }}
        className="peacock-feather top-20 right-0 w-56 h-56"
      >
        <ImageWithFallback
          src="pngwing.png"
          alt="Peacock feather"
          className="w-full h-full object-contain"
        />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl bg-gradient-to-r from-[var(--color-saffron)] to-[var(--color-gold)] bg-clip-text text-transparent mb-4">
            Our Premium Products
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-black max-w-2xl mx-auto">
            Discover our range of pure, authentic dairy products made from the milk of our beloved sacred cows
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              {/* Badge */}
              {product.badge && (
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="absolute top-4 right-4 z-10 bg-gradient-to-r from-[#ff6600] to-[#ff9933] text-white px-3 py-1 rounded-full text-xs sm:text-sm shadow-lg"
                >
                  {product.badge}
                </motion.div>
              )}

              {/* Image */}
              <div className="relative h-56 overflow-hidden bg-gradient-to-br from-[var(--color-light-saffron)] to-[var(--color-cream)]">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={i < Math.floor(product.rating) ? 'fill-[var(--color-gold)] text-[var(--color-gold)]' : 'text-gray-300'}
                    />
                  ))}
                  <span className="text-xs sm:text-sm text-gray-600 ml-1">({product.rating})</span>
                </div>

                <h3 className="text-lg sm:text-xl text-gray-800 mb-2">{product.name}</h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-4 line-clamp-2">
                  {product.description}
                </p>

                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-xl sm:text-2xl text-[var(--color-saffron)]">{product.price}</span>
                    <span className="text-xs sm:text-sm text-gray-500 ml-2">/ {product.size}</span>
                  </div>
                </div>

                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-3 bg-gradient-to-r from-[#ff6600] to-[#ff9933] text-white rounded-full hover:shadow-xl transition-all flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <ShoppingCart size={18} />
                  Add to Cart
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button Section */}
        <div style={{ margin: "10px" }} className="flex justify-center w-full">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 mt-12 px-12 py-4 bg-gradient-to-r from-[#ff6600] to-[#ff9933] text-white rounded-full shadow-lg hover:shadow-xl transition-all font-medium text-sm sm:text-base"
          >
            View All Products
          </motion.button>
        </div>
      </div>
    </section>
  );
}
