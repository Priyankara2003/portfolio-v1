"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, Briefcase } from "lucide-react";
import { useState } from "react";

interface Experience {
  position: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  technologies: string[];
}

export default function ExperienceContent() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const experiences: Experience[] = [
    {
      position: "Trainee Software Engineer",
      company: "Syigen (Pvt) Ltd",
      location: "Colombo, Sri Lanka",
      period: "December 2024 - July 2025",
      description: [
        "Contributed to the development of web applications using Laravel (PHP)",
        "Integrated serverless functions in Next.js to schedule and automate daily scraping and analysis tasks",
        "Built RESTful APIs and implemented role-based access control for secure document management systems",
        "Worked with version control tools (Git/GitHub) to manage and track code changes within the development team"
      ],
      technologies: ["PHP", "Laravel", "Next.js", "Python", "PostgreSQL", "Prisma", "FastAPI", "Git", "GitHub Actions"]
    },
    {
      position: "Intern - Associate Software Engineer",
      company: "MI Synergy (Pvt) Ltd",
      location: "Colombo, Sri Lanka",
      period: "July 2025 - October 2025",
      description: [
        "Contributed to full-stack development in multiple projects",
        "Developed and enhanced back-end components using Java Spring Boot microservices architecture",
        "Participated in Java EE projects using JSP, contributing to front-end and back-end modules",
        "Worked with MariaDB, PostgreSQL, and MySQL for database design, optimization, and integration"
      ],
      technologies: ["Java", "Spring Boot", "Java EE", "JSP", "Microservices", "MariaDB", "PostgreSQL", "MySQL", "RESTful APIs"]
    }
  ];

  const currentExp = experiences[currentIndex];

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
          Work Experience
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
          <div className="relative flex justify-between items-center max-w-md mx-auto lg:mx-0">
            {experiences.map((_, index) => (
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
                  <Briefcase className={`w-5 h-5 ${currentIndex === index ? "text-white" : "text-white/50"}`} />
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-between gap-4">
          {/* Experience Card */}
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
                <h3 className="text-xl lg:text-2xl font-bold text-white mb-2">
                  {currentExp.position}
                </h3>
                
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-gray-300 text-sm lg:text-base">
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-white/70" />
                    <span className="font-medium">{currentExp.company}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-white/70" />
                    <span>{currentExp.location}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-2 text-gray-400 text-sm lg:text-base">
                  <Calendar className="w-4 h-4 text-white/70" />
                  <span>{currentExp.period}</span>
                </div>
              </div>

              {/* Description */}
              <ul className="space-y-2 mb-4 text-gray-300 text-sm lg:text-base">
                {currentExp.description.map((desc, idx) => (
                  <li key={idx} className="flex gap-2 leading-relaxed">
                    <span className="text-white/70 mt-1.5 flex-shrink-0">•</span>
                    <span className="font-light">{desc}</span>
                  </li>
                ))}
              </ul>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2">
                {currentExp.technologies.map((tech, techIdx) => (
                  <span
                    key={techIdx}
                    className="px-3 py-1 bg-white/10 text-gray-300 rounded-full text-xs lg:text-sm border border-white/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Pagination Dots */}
          <div className="flex items-center justify-center gap-2 pb-2">
            {experiences.map((_, i) => (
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
