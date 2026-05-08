'use client';
import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { certifications, regenerationStories } from '@/lib/data';

export function Certifications() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion. div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900">
            World-Class <span className="text-cyan-600">Credentials</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Board-certified and fellowship-trained by the world&apos;s leading medical institutions
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-8">
          {certifications.map((cert, i) => (
            <motion. div
              key={cert.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.1, y: -5 }}
              className="bg-white rounded-2xl p-6 shadow-lg shadow-gray-100 flex items-center justify-center aspect-square"
            >
              <div className="relative w-full h-full">
                <Image src={cert.image} alt={cert.name} fill sizes="(max-width: 768px) 50vw, 20vw" className="object-contain" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const testimonials = [
    { type: 'Revision Rhinoplasty', quote: 'My previous nose surgery failed. Dr. Saha fixed everything — naturally.' },
    { type: 'Diabetic Foot Wound', quote: 'Other doctors told me nothing more could be done. Dr. Saha proved all of them wrong.' },
    { type: 'Fingertip Amputation', quote: 'He rebuilt my finger without major surgery. I returned to work in weeks.' },
  ];

  return (
    <section ref={ref} className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion. div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white">
            Patient <span className="text-cyan-400">Success Stories</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((test, i) => (
            <motion. div
              key={test.type}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6"
            >
              <div className="text-cyan-400 text-sm font-semibold mb-4">{test.type}</div>
              <blockquote className="text-white text-lg leading-relaxed">&quot;{test.quote}&quot;</blockquote>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TreatmentGrid() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const treatments = [
    { title: 'Revision Rhinoplasty', conditions: ['Saddle Nose', 'Cleft Nose', 'Dorsal Hump'], link: '/rhinoplasty', bgClass: 'from-rose-400 to-pink-500' },
    { title: 'Facial Contouring', conditions: ['Buccal Fat', 'Eyelid', 'Contouring'], link: '/cosmetic', bgClass: 'from-violet-400 to-purple-500' },
    { title: 'Breast Surgery', conditions: ['Augmentation', 'Reduction', 'Reconstruction'], link: '/cosmetic', bgClass: 'from-teal-400 to-cyan-500' },
    { title: 'Body Surgery', conditions: ['Gynecomastia', 'Liposuction', 'Tummy Tuck'], link: '/cosmetic', bgClass: 'from-amber-400 to-orange-500' },
    { title: 'Reconstructive Surgery', conditions: ['Scars', 'Burns', 'Wounds'], link: '/reconstructive', bgClass: 'from-blue-400 to-indigo-500' },
    { title: 'Hand Surgery', conditions: ['Injury', 'Microsurgery', 'Nerve'], link: '/reconstructive', bgClass: 'from-green-400 to-emerald-500' },
  ];

  return (
    <section ref={ref} className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion. div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900">
            Plastic Surgery: <span className="text-cyan-600">Before & After</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600">Advanced techniques for natural-appearing results</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {treatments.map((treatment, i) => (
            <motion. div
              key={treatment.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg shadow-gray-100"
            >
              <div className={`relative aspect-[450/310] bg-gradient-to-br ${treatment.bgClass} flex items-center justify-center p-8`}>
                <svg className="w-20 h-20 text-white/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.25 2.25 0 005.25 7.25v9.5A2.25 2.25 0 007.5 19h9.5A2.25 2.25 0 0019 16.75v-9.5A2.25 2.25 0 0016.75 5.25h-9.5a.75.75 0 00-.53 1.28l1.22 1.22c.09.09.2.16.34.2h.06zm-.06-1.28a.75.75 0 01.75-.75h9.5a.75.75 0 01.75.75v9.5a.75.75 0 01-.75.75h-9.5a.75.75 0 01-.75-.75v-9.5z" />
                </svg>
                <div className="absolute bottom-4 right-4 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full">
                  <span className="text-white text-sm font-medium">View Cases</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{treatment.title}</h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {treatment.conditions.map((c) => (
                    <span key={c} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">{c}</span>
                  ))}
                </div>
                <Link href={treatment.link} className="inline-flex items-center gap-2 text-cyan-600 font-medium hover:gap-3 transition-all">
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion. div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Link href="/treatments" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-2xl font-semibold hover:shadow-2xl hover:shadow-cyan-500/30 transition-shadow">
            View All Treatments <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export function RegeneraPrecision() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const pillars = [
    { title: 'Regenerative Medicine', description: 'Use of PRP, PRF, SVF, and tissue scaffolds to boost natural healing.' },
    { title: 'Tiny Incisions', description: 'Smaller cuts mean fewer scars and quicker recovery.' },
    { title: 'Precision Tools', description: 'Millimetre-level precision ensure accuracy in every step.' },
    { title: 'Natural Symmetry', description: 'Creates aesthetic balance and natural harmony.' },
    { title: 'Tissue-Friendly', description: 'Designed for better tissue quality and lasting results.' },
  ];

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-cyan-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion. div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
            RegeneraPrecision<span className="text-cyan-600">™</span> System
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Plastic surgery repairs. <span className="font-semibold">Regenerative surgery restores.</span> Traditional plastic surgery reshapes or moves tissues. Regenerative plastic surgery helps your body grow new tissues where it was missing.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {pillars.map((pillar, i) => (
            <motion. div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-6 shadow-lg"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center mb-4">
                <span className="text-white font-bold">{i + 1}</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{pillar.title}</h3>
              <p className="text-sm text-gray-600">{pillar.description}</p>
            </motion.div>
          ))}
        </div>

        <motion. div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
        >
          {['Shorter surgeries', 'Faster recovery', 'Minimal scarring', 'Natural results'].map((benefit) => (
            <div key={benefit} className="text-center p-4 bg-white rounded-xl shadow-md">
              <span className="text-cyan-600 font-semibold">{benefit}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function RegenerationStories() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion. div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white">
            Regenerating Tissues, <span className="text-cyan-400">Transforming Lives</span>
          </h2>
          <p className="mt-4 text-lg text-gray-400">Pioneering regenerative techniques published in leading international journals</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {regenerationStories.map((story, i) => (
            <motion. div
              key={story.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden"
            >
              <div className="relative aspect-[394/324] bg-gray-800">
                <Image src={story.image} alt={story.title} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-white mb-1">{story.title}</h3>
                <p className="text-cyan-400 text-sm mb-4">{story.locations}</p>
                <blockquote className="text-gray-300 text-sm leading-relaxed">&quot;{story.quote}&quot;</blockquote>
              </div>
            </motion.div>
          ))}
        </div>

        <motion. div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.5 }} className="text-center mt-12">
          <Link href="/stories" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-gray-900 rounded-2xl font-semibold hover:bg-gray-100 transition-colors">
            View All Stories <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export function PatientJourney() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const steps = [
    { step: '1', title: 'Consultation', description: 'A clear, structured talk about your unique needs and goals.' },
    { step: '2', title: 'Treatment Plan', description: 'Transparent advice with recommendations and cost estimates.' },
    { step: '3', title: 'Surgery', description: 'Safe, world-class care at JCI-accredited Apollo Hospital.' },
    { step: '4', title: 'Recovery', description: 'Guided healing with expert monitoring.' },
  ];

  return (
    <section ref={ref} className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion. div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900">
            Your Journey: <span className="text-cyan-600">Simple & Supported</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion. div key={step.title} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: i * 0.1 }} className="relative text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-cyan-500/30">
                <span className="text-white text-2xl font-bold">{step.step}</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-gray-600 text-sm">{step.description}</p>
              {i < steps.length - 1 && <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-cyan-200" />}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
