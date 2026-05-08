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
import { ArrowRight, Calendar } from 'lucide-react';

const stories = [
  { 
    id: 'finger- regeneration', 
    title: 'Fingertip Regeneration', 
    location: 'Rahul, Mumbai and Ballygunge, Kolkata',
    quote: "When my thumb was injured badly after a freak accident, I was told I'd never hold a pen properly again. My dream of playing cricket was over. But, Dr. Srinjoy Saha regenerated the entire fingertip - shape, sensation, grip, nail, all of it! I'm now back into the game, stronger than ever.",
    image: null,
    gradient: 'from-cyan-500 to-blue-500',
    pubmedLink: 'https://pmc. ncbi. nlm. nih. gov/ articles/ PMC10088e79/',
  },
  { 
    id: 'face- regeneration', 
    title: 'Regeneration Over Bare Bones', 
    location: 'Nita, Bolpur and Garia, Kolkata',
    quote: "After a car crash, my face had exposed bone, causing pain, distress, and social withdrawal. Dr. Saha regenerated new tissues with scaffolds and platelet-rich plasma under local anesthesia. No pain, no major scars. Weeks later, my face got covered fully with good sensation.",
    image: null,
    gradient: 'from-purple-500 to-pink-500',
    pubmedLink: 'https://pmc. ncbi. nlm. nih. gov/ articles/ PMC82476e95/',
  },
  { 
    id: 'scar- removal', 
    title: 'Scar Revision & Removal', 
    location: 'Various Locations',
    quote: "After years of hiding my scars, I finally found the confidence to show my face. Dr. Saha's advanced techniques made my scars barely visible. The transformation has been incredible.",
    image: null,
    gradient: 'from-amber-500 to-orange-500',
    pubmedLink: null,
  },
  { 
    id: 'breast- enlargement', 
    title: 'Breast Surgery Transformation', 
    location: 'Various Locations',
    quote: "Dr. Saha's approach to breast surgery was exactly what I needed. Natural results, minimal scarring, and a recovery that was faster than I expected. The care and attention to detail made all the difference.",
    image: null,
    gradient: 'from-teal-500 to-emerald-500',
    pubmedLink: null,
  },
];export default function StoriesPage() {
  return (
    <main className="min- h-screen pt-20">      <Navbar />
      <Hero />
      <StoriesGrid />
      <CallToAction />      <Footer />
      <Chatbot />
      <BookingModal />    </main>  );
}
function Hero() {
  return (
    <section className="py-20 bg- gradient- to- br from- cyan-600 to- blue-600 text- white">
      <div className="max- w-7xl mx- auto px-4 sm:px-6 lg:px-8 text- center">        <motion. h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl md:text-5xl font- display font- bold mb-4">
          Patient Stories        </motion. h1>        <motion. p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text- xl text- cyan-100 max- w-2xl mx- auto">          Real patients, real transformations. Discover the life-changing results of regenerative plastic surgery.
        </motion. p>      </div>    </section>
  );
}
function StoriesGrid() {  return (
    <section className="py-20">      <div className="max- w-7xl mx- auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid- cols-1 lg:grid- cols-2 gap-8">
          {stories. map((story, i) => (            <StoryCard key={story. id} story={story} index={i} />
          ))}        </div>      </div>
    </section>
  );
}
function StoryCard({ story, index }: { story: typeof stories[0]; index: number }) {  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (    <motion. div
      ref={ref}      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg- white rounded-2xl overflow- hidden shadow- xl"    >      <div className="grid grid- cols-1 md:grid- cols-2">
        <div className={`relative aspect-[394/324] md:aspect- auto bg- gradient- to- br ${story. gradient} flex items- center justify- center`}>
          <svg className="w-20 h-20 text- white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15.182 15.182l4.94-4.94a2 2 0 112.828 2.828l-4.94 4.94a4.008 4.008 0 01-1.414.678 4.008 4.008 0 01-.678-1.414zm-.182 1.414a6.006 6.006 0 013.718 0l8.485 8.485c.39.39.39 1.024 0 1.414l-5.657 5.657a1 1 0 01-1.414 0l-8.485-8.485a1 1 0 010-1.414l5.657-5.657z" />          </svg>
        </div>        <div className="p-8 flex flex- col">
          <span className="text- cyan-600 font- semibold text- sm">{story. location}</span>          <h3 className="text-2xl font- display font- bold text- gray-900 mt-2 mb-4">{story. title}</h3>
          <blockquote className="text- gray-600 italic leading- relaxed flex-1">&quot;{story. quote}&quot;</blockquote>          
          {story. pubmedLink && (
            <a href={story. pubmedLink} target="_blank" rel="noopener noreferrer" className="mt-4 text- sm text- cyan-600 hover:underline">
              View PubMed Publication →
            </a>          )}
          
          <Link href={`/${story. id}-story`} className="mt-6 inline- flex items- center gap-2 text- cyan-600 font- semibold hover:gap-3 transition- all">
            Read Full Story <ArrowRight className="w-4 h-4" />
          </Link>        </div>      </div>    </motion. div>
  );
}function CallToAction() {
  return (
    <section className="py-16 bg- gray-50">      <div className="max- w-7xl mx- auto px-4 sm:px-6 lg:px-8 text- center">
        <h2 className="text-3xl font- display font- bold text- gray-900 mb-4">Ready to Start Your Journey?</h2>        <p className="text- lg text- gray-600 mb-8">Schedule a consultation to discuss your treatment options.</p>
        <button onClick={() => document. dispatchEvent(new CustomEvent('open- booking'))} className="inline- flex items- center gap-2 px-8 py-4 bg- gradient- to- r from- cyan-500 to- blue-500 text- white rounded- 2xl font- semibold hover:shadow- 2xl hover:shadow- cyan-500/30 transition- shadow">          <Calendar className="w-5 h-5" /> Book Consultation
        </button>      </div>    </section>
  );
}