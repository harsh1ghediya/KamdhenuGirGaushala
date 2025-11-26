import { ImageWithFallback } from './figma/ImageWithFallback';
import { ShoppingBag, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Peacock Feather Decorations */}
      <motion.div 
        initial={{ opacity: 0, rotate: 0 }}
        animate={{ opacity: 0.4, rotate: 12 }}
        transition={{ duration: 1.5, delay: 0.5 }}
        className="peacock-feather top-10 right-10 w-64 h-64"
      >
        <ImageWithFallback
          src="pngwing.png"
          alt="Peacock feather"
          className="w-full h-full object-contain"
        />
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, rotate: 0 }}
        animate={{ opacity: 0.4, rotate: -45 }}
        transition={{ duration: 1.5, delay: 0.8 }}
        className="peacock-feather bottom-20 left-10 w-48 h-48"
      >
        <ImageWithFallback
          src="pngwing.png"
          alt="Peacock feather"
          className="w-full h-full object-contain"
        />
      </motion.div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-20 left-10 w-64 h-64 bg-[var(--color-saffron)] rounded-full blur-3xl"
        ></motion.div>
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.3, 0.2]
          }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-[var(--color-gold)] rounded-full blur-3xl"
        ></motion.div>
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.3, 0.2]
          }}
          transition={{ duration: 7, repeat: Infinity, delay: 2 }}
          className="absolute top-1/2 left-1/2 w-72 h-72 bg-[var(--color-pink)] rounded-full blur-3xl"
        ></motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center md:text-left space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[var(--color-saffron)]/20 to-[var(--color-gold)]/20 rounded-full text-sm text-[var(--color-saffron)] mb-4 border border-[var(--color-saffron)]/30"
            >
              <Sparkles size={16} />
              Pure & Sacred Cow Products
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-7xl bg-gradient-to-r from-[var(--color-saffron)] to-[var(--color-gold)] bg-clip-text text-transparent mb-6"
            >
              Kamdhenu Gir Gaushala
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl text-gray-700 mb-8 max-w-xl"
            >
              Experience the divine purity of our cow products. Fresh milk, golden ghee, and traditional dairy 
              made with love and care from our protected sacred cows.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            >
              <button 
                onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-gradient-to-r from-[#ff6600] to-[#ff9933] text-white rounded-full hover:shadow-2xl transition-all flex items-center justify-center gap-2 hover:scale-105 transform"
              >
                <ShoppingBag size={20} />
                Shop Now
              </button>
              <button 
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 border-2 border-[var(--color-saffron)] text-[var(--color-saffron)] rounded-full hover:bg-[var(--color-saffron)] hover:text-white transition-all hover:scale-105 transform"
              >
                Our Story
              </button>
            </motion.div>

            {/* Trust Badges */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-wrap gap-6 pt-8 justify-center md:justify-start"
            >
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 text-gray-600"
              >
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">✓</div>
                <span className="text-sm">100% Pure</span>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 text-gray-600"
              >
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">✓</div>
                <span className="text-sm">No Additives</span>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 text-gray-600"
              >
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">✓</div>
                <span className="text-sm">Sacred Tradition</span>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-saffron)] to-[var(--color-pink)] rounded-[3rem] rotate-3 opacity-20"></div>
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1703431247097-edbd8bc00ea1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxLcmlzaG5hJTIwY293JTIwcGFzdG9yYWwlMjBzcGlyaXR1YWx8ZW58MXx8fHwxNzYzNjU5Nzk1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Kamdhenu Gir Gaushala with cows in pastoral setting"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>
            {/* Floating badge */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              whileHover={{ scale: 1.1 }}
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--color-gold)] to-[var(--color-saffron)] flex items-center justify-center">
                  🐄
                </div>
                <div>
                  <div className="text-sm text-gray-500">Fresh From</div>
                  <div className="text-[var(--color-saffron)]">500+ Cows</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-[var(--color-saffron)]">
          <path d="M12 5v14M19 12l-7 7-7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </motion.div>
    </section>
  );
}