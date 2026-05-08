"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Chatbot from "@/components/chatbot/Chatbot";
import BookingModal from "@/components/booking/BookingModal";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Calendar,
  Award,
  BookOpen,
  GraduationCap,
  Users,
} from "lucide-react";
export default function AboutPage() {
  return (
    <main className="min-h-screen pt-20">
      {" "}
      <Navbar /> <Hero /> <Biography /> <Publications /> <Footer /> <Chatbot />{" "}
      <BookingModal />{" "}
    </main>
  );
}
function Hero() {
  return (
    <section className="py-20 bg-gradient-to-br from-cyan-600 to-blue-600 text-white">
      {" "}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {" "}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-display font-bold mb-4"
        >
          About Prof. Dr. Srinjoy Saha
        </motion.h1>{" "}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-cyan-100"
        >
          MBBS, MS (Cal), MRCS, MRCSEd, MCh (Plast, Mumbai), FACS, FRCS (Glasg)
        </motion.p>{" "}
      </div>{" "}
    </section>
  );
}
function Biography() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <section ref={ref} className="py-20">
      {" "}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {" "}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {" "}
          <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">
            Harvard-Trained Surgeon-Scientist. Pioneering Regenerative Plastic
            Surgery.
          </h2>{" "}
          <div className="prose prose-lg">
            {" "}
            <p className="text-gray-600 mb-6">
              My work begins where traditional plastic surgery reaches its
              limits. Restoring my patient&apos;s dignity and confidence is the
              most important part of my work.
            </p>{" "}
            <p className="text-gray-600 mb-6">
              Prof. Dr. Srinjoy Saha is recognised as a global pioneer in
              regenerative plastic surgery. His groundbreaking research in
              fingertip regeneration techniques and minimally invasive
              reconstructive surgery has been published in the Journal of
              American College of Surgeons.
            </p>{" "}
            <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">
              Key Contributions
            </h3>{" "}
            <ul className="space-y-3">
              {" "}
              {[
                "Pioneered India" +
                  "'s first fingertip regeneration and minimalistic reconstruction protocols.",
                "Awarded international honours for excellence and innovation in plastic surgery.",
                "Achieved 97% patient satisfaction (Apollo internal data). Complications under 2%.",
                "Published extensively in leading peer-reviewed international journals.",
                "Harvard- trained in Advanced Regenerative Surgery and Tissue Engineering.",
                "India" +
                  "'s First Clinical Professor of Plastic Surgery at Apollo Hospital Educational Research Foundation.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  {" "}
                  <Award className="w-6 h-6 text-cyan-600 flex- shrink-0 mt-0.5" />{" "}
                  <span className="text-gray-600">{item}</span>{" "}
                </li>
              ))}{" "}
            </ul>{" "}
          </div>{" "}
        </motion.div>{" "}
      </div>{" "}
    </section>
  );
}
function Publications() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const publications = [
    {
      title: "Fingertip Regeneration with Stacked Biomaterials",
      journal: "Journal of American College of Surgeons",
      year: "2022",
      link: "#",
    },
    {
      title: "Minimally Invasive Reconstructive Surgery",
      journal: "Journal of American College of Surgeons",
      year: "2022",
      link: "#",
    },
    {
      title: "Soft Tissue Regeneration Over Exposed Bone",
      journal: "PubMed",
      year: "2023",
      link: "#",
    },
    {
      title: "Minimalistic Hand Reconstruction",
      journal: "Surgery (NY)",
      year: "2023",
      link: "#",
    },
  ];
  return (
    <section ref={ref} className="py-20 bg-gray-50">
      {" "}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {" "}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          {" "}
          <h2 className="text-3xl font-display font-bold text-gray-900">
            Peer-Reviewed Publications
          </h2>{" "}
          <p className="text-lg text-gray-600 mt-2">
            Published in leading international journals
          </p>{" "}
        </motion.div>{" "}
        <div className="grid grid- cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {" "}
          {publications.map((pub, i) => (
            <motion.a
              key={i}
              href={pub.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-6 shadow-lg"
            >
              {" "}
              <BookOpen className="w-8 h-8 text-cyan-600 mb-4" />{" "}
              <h3 className="font-bold text-gray-900 mb-2">{pub.title}</h3>{" "}
              <p className="text-sm text-gray-600">
                {pub.journal}, {pub.year}
              </p>{" "}
            </motion.a>
          ))}{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
