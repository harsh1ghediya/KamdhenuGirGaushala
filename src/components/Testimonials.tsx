import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Priya Sharma',
    location: 'Mumbai',
    rating: 5,
    text: 'The ghee quality is exceptional! You can really taste the difference. My family only uses Kamdhenu Gir Gaushala products now.',
    image: '👩',
  },
  {
    name: 'Rajesh Kumar',
    location: 'Delhi',
    rating: 5,
    text: 'Fresh milk delivered every morning. My children love the taste and I love knowing it comes from well-cared cows.',
    image: '👨',
  },
  {
    name: 'Anjali Patel',
    location: 'Ahmedabad',
    rating: 5,
    text: 'Best paneer I have ever tasted! So fresh and soft. Perfect for all my recipes. Highly recommended!',
    image: '👩',
  },
  {
    name: 'Vikram Singh',
    location: 'Jaipur',
    rating: 5,
    text: 'The bilona ghee is pure gold! Traditional method makes all the difference. Worth every rupee.',
    image: '👨',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-white to-[var(--color-cream)] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <motion.div 
          animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-0 left-1/3 w-96 h-96 bg-[var(--color-pink)] rounded-full blur-3xl"
        ></motion.div>
        <motion.div 
          animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute bottom-0 right-1/3 w-96 h-96 bg-[var(--color-gold)] rounded-full blur-3xl"
        ></motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-[var(--color-light-saffron)] rounded-full text-sm text-[var(--color-saffron)] mb-4">
            Testimonials
          </div>
          <h2 className="text-4xl md:text-5xl bg-gradient-to-r from-[var(--color-saffron)] to-[var(--color-gold)] bg-clip-text text-transparent mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Thousands of happy families trust us for their daily dairy needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6">
                <Quote className="text-[var(--color-saffron)] opacity-20" size={32} />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + index * 0.1 + i * 0.05 }}
                  >
                    <Star
                      size={16}
                      className="fill-[var(--color-gold)] text-[var(--color-gold)]"
                    />
                  </motion.div>
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-600 mb-6 italic">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--color-saffron)] to-[var(--color-gold)] flex items-center justify-center text-2xl">
                  {testimonial.image}
                </div>
                <div>
                  <div className="text-gray-800">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 grid md:grid-cols-4 gap-8"
        >
          <motion.div whileHover={{ scale: 1.1 }} className="text-center">
            <div className="text-4xl mb-2">🏆</div>
            <div className="text-3xl text-[var(--color-saffron)] mb-2">Award Winning</div>
            <div className="text-gray-600">Quality Products</div>
          </motion.div>
          <motion.div whileHover={{ scale: 1.1 }} className="text-center">
            <div className="text-4xl mb-2">✓</div>
            <div className="text-3xl text-[var(--color-saffron)] mb-2">100%</div>
            <div className="text-gray-600">Pure & Natural</div>
          </motion.div>
          <motion.div whileHover={{ scale: 1.1 }} className="text-center">
            <div className="text-4xl mb-2">🚚</div>
            <div className="text-3xl text-[var(--color-saffron)] mb-2">Daily</div>
            <div className="text-gray-600">Home Delivery</div>
          </motion.div>
          <motion.div whileHover={{ scale: 1.1 }} className="text-center">
            <div className="text-4xl mb-2">⭐</div>
            <div className="text-3xl text-[var(--color-saffron)] mb-2">4.9/5</div>
            <div className="text-gray-600">Customer Rating</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}