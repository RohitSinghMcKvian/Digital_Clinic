'use client';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Chatbot from '@/components/chatbot/Chatbot';
import BookingModal from '@/components/booking/BookingModal';
import { ArrowRight, Clock } from 'lucide-react';

const articles = [
  { 
    title: 'Yes, Cut Fingers Can Grow Back. A Case Study of Regenerative Plastic Surgery that Restores Hope to Millions Globally.', 
    excerpt: "Cut fingers can definitely grow back, thanks to the power of regenerative medicine. Combining regeneration with plastic surgery can restore even a lost thumb's form and function.",
    image: 'https://image.pollinations.ai/prompt/Medical%20fingertip%20regeneration%20macro%20photography%20clinical?nologo=true',
    link: '/articles',
    category: 'Health',
    date: 'December 2024',
    gradient: 'from-cyan-500 to-blue-500',
  },
  { 
    title: 'Fingertip Regeneration: How Cutting-Edge Science Brought a Lost Finger Back to Life.', 
    excerpt: "Discover the incredible journey of fingertip regeneration of a young man. Witness how advanced science can bring a lost finger back to life.",
    image: 'https://image.pollinations.ai/prompt/Scientific%20medical%20regeneration%20illustration?nologo=true',
    link: '/articles',
    category: 'Health',
    date: 'November 2024',
    gradient: 'from-blue-500 to-indigo-500',
  },
  { 
    title: 'Rhinoplasty: Advanced Nose Plastic Surgery Can Transform a Young Girl\'s Face With Cleft Nose Deformity.', 
    excerpt: "Rhinoplasty (nose job or nose plastic surgery), when performed with advanced techniques, can have a significant impact on people's lives.",
    image: 'https://image.pollinations.ai/prompt/Rhinoplasty%20medical%20illustration%20before%20and%20after%20concept?nologo=true',
    link: '/articles',
    category: 'Health',
    date: 'October 2024',
    gradient: 'from-purple-500 to-pink-500',
  },
  { 
    title: 'Buccal Fat Removal: Plastic Surgery that Increases Facial Attractiveness and Creates Sculpted Cheeks.', 
    excerpt: "Buccal fat pad removal is a plastic surgery technique that creates sculpted cheeks and chiselled faces. It increases facial attractiveness by modern standards.",
    image: 'https://image.pollinations.ai/prompt/Breast%20surgery%20medical%20illustration?nologo=true',
    link: '/articles',
    category: 'Health',
    date: 'September 2024',
    gradient: 'from-teal-500 to-green-500',
  },
  { 
    title: 'What Is Plastic Surgery? Should You Do It?', 
    excerpt: "Plastic surgery aims to correct the aesthetic defects in the human body and improve physical appearance through cosmetic interventions.",
    image: 'https://image.pollinations.ai/prompt/Scar%20revision%20treatment%20medical%20concept?nologo=true',
    link: '/articles',
    category: 'Health',
    date: 'August 2024',
    gradient: 'from-amber-500 to-orange-500',
  },
];

export default function BlogPage() {
  return (
    <main className="min-h-screen pt-20">
      <Navbar />
      <Hero />
      <ArticlesGrid />
      <Footer />
      <Chatbot />
      <BookingModal />
    </main>
  );
}

function Hero() {
  return (
    <section className="py-20 bg-gradient- to-br from-cyan-600 to-blue-600 text-white">
      <div className="max-w-7xl mx- auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl md:text-5xl font-display font-bold mb-4">
          Plastic Surgery Articles
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-xl text-cyan-100 max-w-2xl mx-auto">
          Educational insights on regenerative plastic surgery and patient care
        </motion.p>
      </div>
    </section>
  );
}

function ArticlesGrid() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx- auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid- cols-1 lg:grid-cols-3 gap-8">
          {articles.map((article, i) => (
            <ArticleCard key={article.title} article={article} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ArticleCard({ article, index }: { article: typeof articles[0]; index: number }) {
  const ref = useRef( null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl overflow- hidden shadow-xl"
    >
      <div className={`relative aspect-[444/250] bg-gradient-to-br ${article.gradient} flex items-center justify-center`}>
        <svg className="w-16 h-16 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.5 14.25v-2.625a3.625 3.625 0 00-3.625-3.625h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.625 3.625 0 00-3.625-3.625H3A3.375 3.375 0 00-.375 9.75v1.5c0 1.035.42 1.965 1.125 2.65M10.5 9.75a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm11.25 2.25a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
        </svg>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
          <span className="px-3 py-1 bg-cyan-50 text-cyan-600 rounded- full font- medium">{article.category}</span>
          <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{article.date}</span>
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-3 leading- snug">{article.title}</h3>
        <p className="text-gray-600 text-sm mb-4">{article.excerpt}</p>
        <Link href={article.link} className="inline-flex items-center gap-2 text-cyan-600 font-medium hover:gap-3 transition-all">
          Read More <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.div>
  );
}