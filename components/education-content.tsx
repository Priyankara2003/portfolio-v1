"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";
import { useState } from "react";

interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
  highlights: string[];
  gpa?: string;
}

export default function EducationContent() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const education: Education[] = [
    {
      degree: "Diploma in Information Technology",
      institution: "Institute of Technology, University of Moratuwa",
      location: "Moratuwa, Sri Lanka",
      period: "2025 - Present",
      highlights: [
        "Currently pursuing undergraduate studies in Information Technology",
        "Focusing on advanced software engineering concepts and modern development practices",
        "Engaging in research and practical projects in emerging technologies"
      ]
    },
    {
      degree: "Diploma in Software Engineering",
      institution: "Institute of Computer Engineering Technology",
      location: "Sri Lanka",
      period: "2024 - 2025",
      highlights: [
        "Completed comprehensive curriculum in software engineering fundamentals",
        "Specialized in full-stack development, database management, and software architecture",
        "Gained hands-on experience with modern frameworks and development methodologies"
      ],
      gpa: "3.75"
    },
    {
      degree: "G.C.E Advanced Level - Physical Science Stream",
      institution: "Mahinda College",
      location: "Galle, Sri Lanka",
      period: "2020 - 2023",
      highlights: [
        "Achieved 2Bs and 1C in Physics, Chemistry, and Combined Mathematics",
        "Z-score: 1.1694",
        "Built strong analytical and problem-solving foundation"
      ]
    }
  ];

  const currentEdu = education[currentIndex];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative z-10 w-full h-full"
    >
      <div className="px-4 sm:px-2 md:px-0 flex-1 flex flex-col gap-4">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 lg:mb-6 text-center md:text-left"
        >
          Education
        </motion.h1>

        {/* Horizontal Timeline */}
        <div className="relative mb-6">
          {/* Connecting Line */}
          <div className="absolute top-6 left-0 right-0 h-[2px] bg-gradient-to-r from-white/30 via-white/15 to-white/30">
            {/* Animated Glow Effect - Only on Load */}
            <motion.div
              className="absolute inset-0 h-full bg-gradient-to-r from-transparent via-white to-transparent"
              initial={{ x: "-100%" }}
              animate={{ x: "200%" }}
              transition={{
                duration: 2,
                ease: "linear",
              }}
            />
          </div>

          {/* Timeline Dots */}
          <div className="relative flex justify-between items-center max-w-xl mx-auto lg:mx-0">
            {education.map((_, index) => (
              <div
                key={index}
                className="flex flex-col items-center cursor-pointer"
                onClick={() => setCurrentIndex(index)}
              >
                <motion.div
                  className={`w-12 h-12 rounded-full border-2 flex items-center justify-center backdrop-blur-sm transition-all duration-300 ${
                    currentIndex === index
                      ? "bg-gradient-to-br from-white/20 to-white/5 border-white/40"
                      : "bg-white/5 border-white/20"
                  }`}
                >
                  <GraduationCap className={`w-5 h-5 ${currentIndex === index ? "text-white" : "text-white/50"}`} />
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-between gap-4">
          {/* Education Card */}
          <div className="relative overflow-y-auto" style={{ minHeight: '43vh' }}>
          <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.4 }}
          className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-5 lg:p-6 overflow-y-auto"
          style={{ maxHeight: '42vh' }}
        >
          {/* Header */}
          <div className="mb-4">
            <h3 className="text-xl lg:text-2xl font-bold text-white mb-3 leading-snug">
              {currentEdu.degree}
            </h3>
            
            <div className="flex flex-col gap-2 text-gray-300 text-sm lg:text-base">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-white/70 flex-shrink-0" />
                <span className="font-medium">{currentEdu.institution}</span>
              </div>
              
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-white/70 flex-shrink-0" />
                  <span>{currentEdu.location}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-white/70 flex-shrink-0" />
                  <span>{currentEdu.period}</span>
                </div>
              </div>

              {currentEdu.gpa && (
                <div className="flex items-center gap-2">
                  <div className="px-3 py-1 bg-white/15 text-white rounded-full text-xs lg:text-sm border border-white/30 inline-flex items-center gap-2">
                    <GraduationCap className="w-3 h-3" />
                    <span className="font-semibold">GPA: {currentEdu.gpa}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Highlights */}
          <ul className="space-y-2 text-gray-300 text-sm lg:text-base">
            {currentEdu.highlights.map((highlight, idx) => (
              <li key={idx} className="flex gap-2 leading-relaxed">
                <span className="text-white/70 mt-1.5 flex-shrink-0">•</span>
                <span className="font-light">{highlight}</span>
              </li>
            ))}
          </ul>
        </motion.div>
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2 pb-2">
          {education.map((_, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setCurrentIndex(i)}
              className={`transition-all duration-300 rounded-full ${
                currentIndex === i
                  ? "w-8 h-2 bg-white"
                  : "w-2 h-2 bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
        </div>
      </div>
    </motion.div>
  );
}
