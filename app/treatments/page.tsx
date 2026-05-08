'use client';import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Chatbot from '@/components/chatbot/Chatbot';
import BookingModal from '@/components/booking/BookingModal';
import { ArrowRight, CheckCircle, Calendar } from 'lucide-react';

const treatments = [
  { 
    id: 'rhinoplasty', 
    title: 'Rhinoplasty', 
    subtitle: 'Nose Plastic Surgery',
    description: 'Advanced nose surgery including revision rhinoplasty, cleft nose deformity correction, and saddle nose repair.',
    image: null,
    gradient: 'from-rose-400 to-pink-500',
    conditions: ['Saddle Nose', 'Cleft Nose Deformity', 'Dorsal Hump', 'Deviated Septum', 'Nasal Asymmetry'],
    features: ['Regenerative techniques for faster healing', 'Millimetre-level precision', 'Natural-appearing results', 'Minimally invasive approach']
  },
  { 
    id: 'cleftlip-rhinoplasty', 
    title: 'Secondary Cleft Rhinoplasty', 
    subtitle: 'Cleft Lip & Nose Deformity',
    description: 'Specialized reconstruction for patients with cleft lip and palate-related nasal deformities.',
    image: null,
    gradient: 'from-violet-400 to-purple-500',
    conditions: ['Cleft Lip Deformity', 'Nasal Asymmetry', 'Breathing Difficulties', 'Alar Collapse'],
    features: ['Custom treatment planning', 'Combined functional and aesthetic correction', 'Advanced regenerative support', 'Comprehensive rehabilitation']
  },
  { 
    id: 'cosmetic', 
    title: 'Cosmetic Surgery', 
    subtitle: 'Aesthetic Enhancements',
    description: 'Comprehensive aesthetic procedures including facial contouring, breast surgery, and body sculpting.',
    image: null,
    gradient: 'from-teal-400 to-cyan-500',
    conditions: ['Buccal Fat Removal', 'Eyelid Surgery', 'Breast Augmentation', 'Gynecomastia', 'Liposuction', 'Facial Contouring', 'Botox & Fillers'],
    features: ['Natural-appearing enhancements', 'Personalized treatment plans', 'Minimally invasive techniques', 'Quick recovery protocols']
  },
  { 
    id: 'reconstructive', 
    title: 'Reconstructive Surgery', 
    subtitle: 'Restorative Procedures',
    description: 'Advanced reconstructive techniques for scars, burns, wounds, and tissue defects.',
    image: null,
    gradient: 'from-amber-400 to-orange-500',
    conditions: ['Scar Revision', 'Burns Treatment', 'Chronic Wounds', 'Keloids', 'Hand Injuries', 'Microsurgery'],
    features: ['Regenerative medicine integration', 'Minimally invasive reconstruction', 'Functional restoration', 'Aesthetic recovery']
  },
];

export default function TreatmentsPage() {
  return (
    <main className="min-h-screen pt-20">
      <Navbar />
      <Hero />
      <TreatmentList />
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
          Treatments & Procedures
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-xl text-cyan-100 max-w-2xl mx-auto">
          Advanced regenerative plastic surgery techniques for natural-appearing, lasting results
        </motion.p>
      </div>
    </section>
  );
}

function TreatmentList() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {treatments.map((treatment, i) => (
            <TreatmentCard key={treatment.id} treatment={treatment} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TreatmentCard({ treatment, index }: { treatment: typeof treatments[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-white rounded-2xl overflow-hidden shadow-xl"
    >
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className={`relative aspect-[450/310] md:aspect-auto bg-gradient-to-br ${treatment.gradient} flex items-center justify-center p-8`}>
          <svg className="w-20 h-20 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.906 59.906 0 0112 3.493a59.903 59.903 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.698 10.664c0-.864.933-1.406 1.781-1.136 2.55.815 4.38 1.852 5.49 4.166.953 1.986-.084 4.156-2.385 4.156-2.554 0-.764-1.618-2.084-2.438-3.629-.665-1.297-2.137-1.096-2.802-.245zm10.348 0c0 1.297-.668 2.538-1.901 3.153-2.554 1.272-6.038.217-6.038-3.153 0-1.297.668-2.538 1.901-3.153 2.554-1.272 6.038-.217 6.038 3.153z" />
          </svg>
        </div>
        <div className="p-8">
          <span className="text-sm font-semibold text-cyan-600 uppercase tracking-wider">{treatment.subtitle}</span>
          <h3 className="text-2xl font-display font-bold text-gray-900 mt-2 mb-4">{treatment.title}</h3>
          <p className="text-gray-600 mb-6">{treatment.description}</p>
          
          <h4 className="font-semibold text-gray-900 mb-3">Conditions Treated</h4>
          <div className="flex flex-wrap gap-2 mb-6">
            {treatment.conditions.map((c) => (
              <span key={c} className="px-3 py-1 bg-cyan-50 text-cyan-700 text-sm rounded-full">{c}</span>
            ))}
          </div>

          <h4 className="font-semibold text-gray-900 mb-3">Key Features</h4>
          <ul className="space-y-2 mb-6">
            {treatment.features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle className="w-4 h-4 text-cyan-600" /> {f}
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link href={`/${treatment.id}`} className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-cyan-500/30 transition-shadow">
              Learn More <ArrowRight className="w-4 h-4" />
            </Link>
            <button onClick={() => document.dispatchEvent(new CustomEvent('open-booking'))} className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-cyan-500 text-cyan-600 rounded-xl font-semibold hover:bg-cyan-50 transition-colors">
              <Calendar className="w-4 h-4" /> Book Now
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}