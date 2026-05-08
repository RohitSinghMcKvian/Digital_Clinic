'use client';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Chatbot from '@/components/chatbot/Chatbot';
import BookingModal from '@/components/booking/BookingModal';
import Hero from '@/components/sections/Hero';
import { Certifications, Testimonials, TreatmentGrid, RegeneraPrecision, RegenerationStories, PatientJourney } from '@/components/sections/HomeSections';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail, Clock, ArrowRight, Shield, Award, Users, Heart, ThumbsUp } from 'lucide-react';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Certifications />
      <Testimonials />
      <TreatmentGrid />
      <RegeneraPrecision />
      <RegenerationStories />
      <PatientJourney />
      <TrustSection />
      <MediaSection />
      <ArticlesSection />
      <ContactCTA />
      <Footer />
      <Chatbot />
      <BookingModal />
    </main>
  );
}

function TrustSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const trustPoints = [
    { icon: Shield, title: 'Minimal Scarring', description: 'Using micro-incisions and regenerative treatments.' },
    { icon: Award, title: 'Natural Results', description: 'You look refreshed, not operated.' },
    { icon: Users, title: 'Personal Attention', description: 'Prof. Saha performs all key steps himself.' },
    { icon: Heart, title: 'World-Class Safety', description: 'International training & evidence-based planning.' },
    { icon: ThumbsUp, title: '97% Satisfaction', description: 'According to Apollo internal audit.' },
    { icon: Shield, title: 'Honest Guidance', description: 'Clear expectations. No false promises.' },
  ];

  return (
    <section ref={ref} className="py-20 bg-cyan-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900">
            Your Trust & Safety: <span className="text-cyan-600">Our First Priority</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600">Why Do Patients Trust Prof. Srinjoy Saha?</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trustPoints.map((point, i) => (
            <motion.div key={point.title} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: i * 0.1 }} whileHover={{ y: -5 }} className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="w-12 h-12 rounded-2xl bg-cyan-100 flex items-center justify-center mb-4">
                <point.icon className="w-6 h-6 text-cyan-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{point.title}</h3>
              <p className="text-gray-600 text-sm">{point.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MediaSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const media = [
    { name: 'Associated Press', image: 'https://image.pollinations.ai/prompt/Associated%20Press%20Logo?nologo=true' },
    { name: 'Times of India', image: 'https://image.pollinations.ai/prompt/Times%20of%20India%20Logo?nologo=true' },
    { name: 'Ananda Bazar', image: 'https://image.pollinations.ai/prompt/Ananda%20Bazar%20Logo?nologo=true' },
    { name: 'Digital Journal', image: 'https://image.pollinations.ai/prompt/Digital%20Journal%20Logo?nologo=true' },
    { name: 'The Telegraph', image: 'https://image.pollinations.ai/prompt/The%20Telegraph%20Logo?nologo=true' },
  ];

  return (
    <section ref={ref} className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-8">
          <h2 className="text-2xl font-display font-bold text-gray-900">Featured in News & Media</h2>
        </motion.div>

        <div className="flex flex-wrap justify-center items-center gap-8">
          {media.map((m, i) => (
            <motion.div key={m.name} initial={{ opacity: 0, scale: 0.8 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.5, delay: i * 0.1 }} className="relative h-12 w-32 grayscale hover:grayscale-0 transition-all">
              <Image src={m.image} alt={m.name} fill sizes="128px" className="object-contain" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ArticlesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const articles = [
    { title: 'Yes, Cut Fingers Can Grow Back', excerpt: 'Discover the incredible journey of fingertip regeneration.', image: 'https://image.pollinations.ai/prompt/Medical%20fingertip%20regeneration%20macro%20photography%20clinical?nologo=true', link: '/articles' },
    { title: 'Fingertip Regeneration: How Science Brought a Lost Finger Back', excerpt: 'Witness how advanced science can bring a lost finger back to life.', image: 'https://image.pollinations.ai/prompt/Scientific%20medical%20regeneration%20illustration?nologo=true', link: '/articles' },
    { title: 'Rhinoplasty: Transform a Young Girls Face', excerpt: 'Discover a young girls journey through cleft rhinoplasty.', image: 'https://image.pollinations.ai/prompt/Rhinoplasty%20medical%20illustration%20before%20and%20after%20concept?nologo=true', link: '/articles' },
  ];

  return (
    <section ref={ref} className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900">Plastic Surgery <span className="text-cyan-600">Articles</span></h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article, i) => (
            <motion.div key={article.title} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: i * 0.1 }} whileHover={{ y: -5 }} className="bg-white rounded-2xl overflow-hidden shadow-lg">
              <div className="relative aspect-[444/250] bg-gray-200">
                <Image src={article.image} alt={article.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold text-cyan-600 uppercase tracking-wider">Health</span>
                <h3 className="mt-2 text-lg font-bold text-gray-900">{article.title}</h3>
                <p className="mt-2 text-gray-600 text-sm">{article.excerpt}</p>
                <Link href={article.link} className="mt-4 inline-flex items-center gap-2 text-cyan-600 font-medium hover:gap-3 transition-all">Read More <ArrowRight className="w-4 h-4" /></Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.4 }} className="text-center mt-12">
          <Link href="/articles" className="inline-flex items-center gap-2 px-8 py-4 border-2 border-gray-900 text-gray-900 rounded-2xl font-semibold hover:bg-gray-900 hover:text-white transition-colors">View All Articles <ArrowRight className="w-5 h-5" /></Link>
        </motion.div>
      </div>
    </section>
  );
}

function ContactCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-20 bg-gradient-to-r from-cyan-600 to-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Start Your Plastic Surgery Consultation</h2>
          <p className="text-lg text-cyan-100 mb-8 max-w-2xl mx-auto">Plastic surgery patients from Kolkata, across India, and around the world choose Prof. Saha.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto mb-8">
            <a href="https://maps.app.goo.gl/GFc6fU5BdyJCuk5Q8" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 p-4 bg-white/10 rounded-xl hover:bg-white/20 transition-colors">
              <MapPin className="w-5 h-5" /> Get Directions
            </a>
            <a href="tel:+91-987-463-38-96" className="flex items-center justify-center gap-2 p-4 bg-white/10 rounded-xl hover:bg-white/20 transition-colors">
              <Phone className="w-5 h-5" /> Call Now
            </a>
            <a href="mailto:dr.srinjoy@gmail.com" className="flex items-center justify-center gap-2 p-4 bg-white/10 rounded-xl hover:bg-white/20 transition-colors">
              <Mail className="w-5 h-5" /> Email Now
            </a>
          </div>

          <div className="flex items-center justify-center gap-2 text-sm text-cyan-200">
            <Clock className="w-4 h-4" />
            <span>Mon - Sat: 10 AM - 6 PM | Apollo Hospital Kolkata</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}