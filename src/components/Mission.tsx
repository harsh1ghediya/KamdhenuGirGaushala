import { Heart, Shield, Leaf, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

const missions = [
  {
    icon: Heart,
    title: 'Love & Care',
    description: 'Every cow in our gaushala receives individual attention, proper nutrition, and medical care.',
  },
  {
    icon: Shield,
    title: 'Quality Assurance',
    description: 'Rigorous quality checks ensure only the purest products reach your family.',
  },
  {
    icon: Leaf,
    title: 'Sustainable Practice',
    description: 'Eco-friendly farming methods that respect nature and our sacred traditions.',
  },
  {
    icon: Sparkles,
    title: 'Traditional Methods',
    description: 'Time-honored techniques passed down through generations for authentic taste.',
  },
];

export function Mission() {
  return (
    <section id="mission" className="py-20 bg-white relative overflow-hidden">
      {/* Background decorations */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.5, 0.4] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-light-saffron)] rounded-full blur-3xl -z-10"
      ></motion.div>
      <motion.div 
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.4, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, delay: 2 }}
        className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--color-pink)] rounded-full blur-3xl -z-10"
      ></motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-[var(--color-light-saffron)] rounded-full text-sm text-[var(--color-saffron)] mb-4">
            Our Values
          </div>
          <h2 className="text-4xl md:text-5xl bg-gradient-to-r from-[var(--color-saffron)] to-[var(--color-gold)] bg-clip-text text-transparent mb-4">
            Why Choose Kamdhenu Gir Gaushala
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Committed to delivering purity, quality, and the blessings of traditional dairy making
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {missions.map((mission, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-saffron)] to-[var(--color-gold)] rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity"></div>
              <div className="relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 h-full">
                <motion.div 
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--color-saffron)] to-[var(--color-gold)] flex items-center justify-center mb-6"
                >
                  <mission.icon className="w-7 h-7 text-white" />
                </motion.div>
                <h3 className="text-xl text-gray-800 mb-3">{mission.title}</h3>
                <p className="text-gray-600">{mission.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quote Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 text-center max-w-4xl mx-auto"
        >
          <div className="bg-gradient-to-br from-white to-[var(--color-light-saffron)] rounded-3xl p-12 shadow-lg relative overflow-hidden">
            {/* Peacock Feather Decoration */}
            <motion.div 
              animate={{ rotate: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute top-0 right-0 w-48 h-48 opacity-10"
            >
              <img
                src="pngwing.png"
                alt="Peacock feather"
                className="w-full h-full object-contain"
              />
            </motion.div>
            <svg className="w-12 h-12 text-[var(--color-saffron)] mx-auto mb-6 opacity-50" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
            </svg>
            <p className="text-2xl text-gray-700 italic mb-4 relative z-10">
              "The cow is a poem of compassion. When we protect and honor her, she blesses us with health, prosperity, and divine grace."
            </p>
            <p className="text-[var(--color-saffron)] relative z-10">— Ancient Vedic Wisdom</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
