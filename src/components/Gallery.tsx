import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'framer-motion';

const galleryImages = [
  {
    url: 'https://images.unsplash.com/photo-1755082546098-2b070ed51924?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb3R1cyUyMGZsb3dlciUyMHNwaXJpdHVhbHxlbnwxfHx8fDE3NjM2MDkzNzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Sacred Lotus',
    span: 'md:col-span-2',
  },
  {
    url: 'https://images.unsplash.com/photo-1679841665700-2c962e7e652a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjB0ZW1wbGUlMjBzcGlyaXR1YWx8ZW58MXx8fHwxNzYzNjU5Nzk1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Temple Devotion',
    span: 'md:col-span-1',
  },
  {
    url: 'https://images.unsplash.com/photo-1720108432247-d1c2c36cb9e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFjb2NrJTIwZmVhdGhlciUyMEluZGlhfGVufDF8fHx8MTc2MzY1OTc5NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Peacock Feather',
    span: 'md:col-span-1',
  },
  {
    url: 'https://images.unsplash.com/photo-1686570556730-bcd74c5d8c00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGF0aW9uJTIweW9nYSUyMHNwaXJpdHVhbHxlbnwxfHx8fDE3NjM2NTk4MDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Meditation & Peace',
    span: 'md:col-span-1',
  },
  {
    url: 'https://images.unsplash.com/photo-1713977299465-612984a3d662?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWNyZWQlMjBjb3clMjBJbmRpYSUyMHNwaXJpdHVhbHxlbnwxfHx8fDE3NjM2NTk3OTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Sacred Cows',
    span: 'md:col-span-2',
  },
  {
    url: 'https://images.unsplash.com/photo-1703431247097-edbd8bc00ea1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxLcmlzaG5hJTIwY293JTIwcGFzdG9yYWwlMjBzcGlyaXR1YWx8ZW58MXx8fHwxNzYzNjU5Nzk1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Divine Blessing',
    span: 'md:col-span-1',
  },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-20 bg-gradient-to-br from-[var(--color-cream)] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-white rounded-full text-sm text-[var(--color-saffron)] mb-4 shadow-sm">
            Gallery
          </div>
          <h2 className="text-4xl md:text-5xl bg-gradient-to-r from-[var(--color-saffron)] to-[var(--color-gold)] bg-clip-text text-transparent mb-4">
            Moments of Grace
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Glimpses of devotion, peace, and the divine beauty in our daily service
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className={`${image.span} group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300`}
            >
              <div className="relative h-80 overflow-hidden">
                <ImageWithFallback
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <motion.div 
                  initial={{ y: 100 }}
                  whileHover={{ y: 0 }}
                  className="absolute bottom-0 left-0 right-0 p-6 text-white"
                >
                  <h3 className="text-xl">{image.title}</h3>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}