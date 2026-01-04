import { Mail, Phone, MapPin, Send } from 'lucide-react'; 
import { motion } from 'framer-motion';

export function Contact() {
  return (
    <section
      id="contact"
      className="py-16 sm:py-20 overflow-x-hidden bg-gradient-to-br from-[var(--color-light-saffron)] to-[var(--color-cream)]"
    >
      <div className="p-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-white rounded-full text-sm text-[var(--color-saffron)] mb-4 shadow-sm">
            Contact Us
          </div>
          <h2 className="text-4xl md:text-5xl bg-gradient-to-r from-[var(--color-saffron)] to-[var(--color-gold)] bg-clip-text text-transparent mb-4">
            Connect With Us
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We'd love to hear from you. Reach out for any questions, visits, or to learn more about our mission
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-3xl p-8 shadow-xl overflow-hidden"
          >
            <h3 className="text-2xl text-gray-800 mb-6">Send us a Message</h3>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-saffron)] focus:border-transparent transition-all"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-saffron)] focus:border-transparent transition-all"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-gray-700 mb-2">Subject</label>
                <input
                  type="text"
                  id="subject"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-saffron)] focus:border-transparent transition-all"
                  placeholder="How can we help?"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-700 mb-2">Message</label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-saffron)] focus:border-transparent resize-none transition-all"
                  placeholder="Your message..."
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-[#ff6600] to-[#ff9933] text-white rounded-full hover:shadow-2xl transition-all flex items-center justify-center gap-2"
              >
                Send Message
                <Send size={18} />
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-3xl p-8 shadow-xl overflow-hidden"
            >
              <h3 className="text-2xl text-gray-800 mb-6">Get in Touch</h3>
              <div className="space-y-6">
                <motion.div 
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-4 overflow-hidden"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-[var(--color-saffron)]" />
                  </div>
                  <div>
                    <h4 className="text-gray-800 mb-1">Visit Us</h4>
                    <p className="text-gray-600">
                      123 Divine Path, Vrindavan<br />
                      Mathura, UP 281121<br />
                      India
                    </p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-4 overflow-hidden"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-100 to-yellow-200 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-yellow-700" />
                  </div>
                  <div>
                    <h4 className="text-gray-800 mb-1">Call Us</h4>
                    <p className="text-gray-600">
                      +91 123 456 7890<br />
                      Mon-Sat: 8am - 6pm IST
                    </p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-4 overflow-hidden"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-100 to-pink-200 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-pink-700" />
                  </div>
                  <div>
                    <h4 className="text-gray-800 mb-1">Email Us</h4>
                    <p className="text-gray-600 break-all">
                      info@kamdhenugirgaushala.com<br />
                      support@kamdhenugirgaushala.com
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Hours */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-br from-white to-[var(--color-light-saffron)] rounded-3xl p-8 shadow-xl overflow-hidden"
            >
              <h3 className="text-2xl text-gray-800 mb-6">Delivery Hours</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-gray-700">
                  <span>Morning Delivery</span>
                  <span>5:00 AM - 8:00 AM</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Evening Delivery</span>
                  <span>5:00 PM - 8:00 PM</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Customer Support</span>
                  <span>8:00 AM - 8:00 PM</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
