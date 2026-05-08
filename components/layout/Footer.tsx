'use client';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Youtube, Linkedin, Facebook, Twitter, Instagram } from 'lucide-react';
import { doctorData, navLinks, certifications, mediaLinks } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                <span className="text-white font-bold text-lg">SS</span>
              </div>
              <div>
                <div className="font-semibold">Dr. Srinjoy Saha</div>
                <div className="text-sm text-gray-400">Best Plastic Surgeon in Kolkata</div>
              </div>
            </motion.div>
            <p className="text-gray-400 text-sm mb-6">
              Harvard-Trained Plastic Surgeon specializing in Regenerative Surgery. Pioneering RegeneraPrecision System for safer, smarter, and natural-appearing results.
            </p>
            <div className="flex justify-center md:justify-start gap-4">
              {[
                { icon: Youtube, href: doctorData.socialLinks.youtube, label: 'YouTube' },
                { icon: Linkedin, href: doctorData.socialLinks.linkedin, label: 'LinkedIn' },
                { icon: Facebook, href: doctorData.socialLinks.facebook, label: 'Facebook' },
                { icon: Twitter, href: doctorData.socialLinks.twitter, label: 'Twitter' },
                { icon: Instagram, href: doctorData.socialLinks.instagram, label: 'Instagram' },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -3 }}
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-primary-500 hover:text-white transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="text-center md:text-center">
            <h3 className="font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {navLinks.slice(0, 6).map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors inline-flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center md:text-center">
            <h3 className="font-semibold text-lg mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
                <div className="text-gray-400 text-left">
                  <div>{doctorData.locations.hospital}</div>
                  <div>{doctorData.locations.address}</div>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <a href={`tel:${doctorData.locations.phone}`} className="text-gray-400 hover:text-white transition-colors">
                  {doctorData.locations.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <a href={`mailto:${doctorData.locations.email}`} className="text-gray-400 hover:text-white transition-colors">
                  {doctorData.locations.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <div className="text-gray-400">
                  <div>{doctorData.locations.timings}</div>
                  <div className="text-xs">{doctorData.locations.closed}</div>
                </div>
              </li>
            </ul>
          </div>

          <div className="text-center md:text-right">
            <h3 className="font-semibold text-lg mb-6">Certifications</h3>
            <div className="grid grid-cols-3 gap-3">
              {certifications.slice(0, 5).map((cert) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1 }}
                  className="bg-gray-800 rounded-lg p-2 aspect-square flex items-center justify-center"
                >
                  <div className="relative w-full h-full">
                    <Image src={cert.image} alt={cert.name} fill sizes="(max-width: 768px) 30vw, 10vw" className="object-contain" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="py-8 border-t border-gray-800">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center md:text-left">
              <h4 className="font-semibold mb-3">Media Features</h4>
              <div className="flex justify-center md:justify-start gap-3">
                {mediaLinks.map((media) => (
                  <a key={media.name} href={media.link} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded bg-gray-800 overflow-hidden">
                    <div className="relative w-full h-full">
                      <Image src={media.image} alt={media.name} fill sizes="32px" className="object-contain" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
            <div className="text-center">
              <h4 className="font-semibold mb-3">Emergency Contact</h4>
              <p className="text-gray-400">For urgent medical queries:</p>
              <a href={`tel:${doctorData.locations.phone}`} className="text-primary-400 hover:text-primary-300">
                {doctorData.locations.phone}
              </a>
            </div>
            <div className="text-center md:text-right">
              <h4 className="font-semibold mb-3">Practice Location</h4>
              <a href={doctorData.locations.maps} target="_blank" rel="noopener noreferrer" className="text-primary-400 hover:text-primary-300">
                Get Directions on Google Maps →
              </a>
            </div>
          </div>
        </div>

        <div className="py-6 border-t border-gray-800 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Dr. Srinjoy Saha. All rights reserved.</p>
          <p className="mt-2">&quot;To The Patient, Any Surgery is Momentous.&quot;</p>
          <p className="mt-2 text-xs">All surgical procedures carry risks. Individual results may vary. This website provides educational information and does not constitute medical advice. Consult Prof. Srinjoy Saha for personalized treatment recommendations.</p>
        </div>
      </div>
    </footer>
  );
}