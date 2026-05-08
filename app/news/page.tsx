'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Chatbot from '@/components/chatbot/Chatbot';
import BookingModal from '@/components/booking/BookingModal';

const mediaOutlets = [
  { name: 'Associated Press', description: 'International news coverage of Dr. Saha' + "'s pioneering fingertip regeneration techniques.", link: '#', logo: 'AP' },
  { name: 'Times of India', description: 'Leading Indian daily featuring regenerative plastic surgery advancements.', link: '#', logo: 'TOI' },
  { name: 'Ananda Bazar Patrika', description: 'Bengali language newspaper coverage of local patient success stories.', link: '#', logo: 'ABP' },
  { name: 'Digital Journal', description: 'Online publication highlighting innovative surgical techniques.', link: '#', logo: 'DJ' },
  { name: 'The Telegraph', description: 'Respected English daily featuring Apollo Hospital achievements.', link: '#', logo: 'TT' },
  { name: 'EIN Daily Herald', description: 'International business daily coverage.', link: '#', logo: 'EIN' },
];

export default function NewsPage() {
  return (
    <main className="min-h-screen pt-20">
      <Navbar />
      <Hero />
      <MediaGrid />
      <Footer />
      <Chatbot />
      <BookingModal />
    </main>
  );
}

function Hero() {
  return (
    <section className="py-20 bg-gradient-to-br from-cyan-600 to-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl md:text-5xl font-display font-bold mb-4">
          News & Media
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-xl text-cyan-100 max-w-2xl mx-auto">
          Featured in leading news publications worldwide
        </motion.p>
      </div>
    </section>
  );
}

function MediaGrid() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mediaOutlets.map((outlet, i) => (
            <motion.div
              key={outlet.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-8 shadow-xl text-center"
            >
              <div className="w-20 h-20 rounded-2xl bg-cyan-100 flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-cyan-600">{outlet.logo}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{outlet.name}</h3>
              <p className="text-gray-600 text-sm mb-4">{outlet.description}</p>
              <Link href={outlet.link} className="text-cyan-600 font-medium hover:underline">
                Read Coverage →
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}