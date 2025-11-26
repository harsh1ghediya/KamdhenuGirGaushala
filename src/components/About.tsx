import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'framer-motion';

export function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-[var(--color-light-saffron)] to-[var(--color-cream)] relative overflow-hidden">
      {/* Peacock Feather Decoration */}
      <motion.div 
        initial={{ opacity: 0, rotate: 0 }}
        animate={{ opacity: 0.15, rotate: 12 }}
        transition={{ duration: 1.5, delay: 0.3 }}
        className="peacock-feather bottom-10 right-10 w-72 h-72"
      >
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1720108432247-d1c2c36cb9e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFjb2NrJTIwZmVhdGhlciUyMEluZGlhfGVufDF8fHx8MTc2MzY1OTc5NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Peacock feather"
          className="w-full h-full object-contain"
        />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 md:order-1 relative"
          >
            <motion.div 
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-6 -left-6 w-24 h-24 bg-[var(--color-gold)] rounded-full opacity-30"
            ></motion.div>
            <div className="relative rounded-3xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1713977299465-612984a3d662?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWNyZWQlMjBjb3clMjBJbmRpYSUyMHNwaXJpdHVhbHxlbnwxfHx8fDE3NjM2NTk3OTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Sacred cow"
                className="w-full h-[500px] object-cover"
              />
            </div>
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-6 -right-6 w-32 h-32 bg-[var(--color-saffron)] rounded-full opacity-30"
            ></motion.div>
          </motion.div>

          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 md:order-2 space-y-6"
          >
            <motion.div 
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-block px-4 py-2 bg-white rounded-full text-sm text-[var(--color-saffron)] shadow-md"
            >
              About Us
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl md:text-5xl bg-gradient-to-r from-[var(--color-saffron)] to-[var(--color-gold)] bg-clip-text text-transparent"
            >
              Pure Dairy, Sacred Tradition
            </motion.h2>
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-4 text-gray-600 text-lg"
            >
              <p>
                At Kamdhenu Gir Gaushala, we honor the ancient tradition of cow protection while bringing you 
                the finest quality dairy products. Our cows are treated with love, respect, and care in 
                our spacious gaushalas, living a natural and stress-free life.
              </p>
              <p>
                Every product we create is made using traditional methods passed down through generations. 
                From hand-churned ghee to fresh milk collected daily, we ensure that purity and quality 
                are never compromised.
              </p>
              <p>
                We believe that when cows are happy and healthy, their milk carries the divine energy 
                and nutritional richness that nourishes both body and soul. This is our promise to you.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex gap-8 pt-4"
            >
              <motion.div whileHover={{ scale: 1.1 }}>
                <div className="text-3xl text-[var(--color-saffron)] mb-2">500+</div>
                <div className="text-gray-600">Happy Cows</div>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }}>
                <div className="text-3xl text-[var(--color-saffron)] mb-2">10K+</div>
                <div className="text-gray-600">Customers</div>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }}>
                <div className="text-3xl text-[var(--color-saffron)] mb-2">15+</div>
                <div className="text-gray-600">Years of Trust</div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}