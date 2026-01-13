"use client";

import { motion } from "framer-motion";
import HomeContent from '@/components/home-content';
import AboutContent from '@/components/about-content';
import ProjectsContent from '@/components/projects-content';
import ContactContent from '@/components/contact-content';
import ExperienceContent from '@/components/experience-content';
import EducationContent from '@/components/education-content';
import {
  User,
  Briefcase,
  MessageCircle,
  Home,
  Code,
  GraduationCap
} from "lucide-react";
import { useState } from "react";

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");

  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "about", label: "About", icon: User },
    { id: "experience", label: "Experience", icon: Briefcase },
    { id: "education", label: "Education", icon: GraduationCap },
    { id: "projects", label: "Projects", icon: Code },
    { id: "contact", label: "Contact", icon: MessageCircle },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case "about":
        return <AboutContent />;
      case "experience":
        return <ExperienceContent />;
      case "education":
        return <EducationContent />;
      case "projects":
        return <ProjectsContent />;
      case "contact":
        return <ContactContent />;
      default:
        return <HomeContent setActiveSection={setActiveSection} />
    }
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden flex items-center justify-center p-4">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating Circles */}
        <motion.div
          className="absolute w-64 h-64 bg-white/5 rounded-full blur-xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
          style={{ top: "10%", left: "10%" }}
        />

        <motion.div
          className="absolute w-96 h-96 bg-white/3 rounded-full blur-2xl"
          animate={{
            x: [0, -150, 0],
            y: [0, 100, 0],
            scale: [1, 0.8, 1],
          }}
          transition={{
            duration: 25,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
          style={{ top: "60%", right: "10%" }}
        />

        <motion.div
          className="absolute w-48 h-48 bg-white/8 rounded-full blur-xl"
          animate={{
            x: [0, 80, 0],
            y: [0, -80, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
          style={{ bottom: "20%", left: "20%" }}
        />

        {/* Geometric Shapes */}
        <motion.div
          className="absolute w-32 h-32 bg-white/10 blur-sm"
          style={{
            clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
            top: "30%",
            right: "30%",
          }}
          animate={{
            rotate: [0, 360],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 18,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />

        <motion.div
          className="absolute w-24 h-24 bg-white/6 blur-sm"
          style={{
            clipPath:
              "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
            bottom: "40%",
            right: "15%",
          }}
          animate={{
            rotate: [360, 0],
            x: [0, 50, 0],
          }}
          transition={{
            duration: 22,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />

        {/* Floating Dots */}
        {Array.from({ length: 150 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Navigation Bar - Bottom for Mobile, Right for Desktop */}
      <motion.nav
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed bottom-5 left-1/2 -translate-x-1/2 md:bottom-auto md:left-auto md:right-22 md:top-1/2 md:-translate-y-1/2 md:translate-x-0 z-50"
      >
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-2 md:p-3 flex flex-row md:flex-col gap-2 md:gap-3 w-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                className="relative group"
              >
                <motion.button
                  onClick={() => setActiveSection(item.id)}
                  className={`flex items-center justify-center p-2.5 md:p-2 rounded-xl transition-all duration-300 ${
                    activeSection === item.id
                      ? "bg-white/20 text-white"
                      : "text-gray-400 hover:text-white hover:bg-white/10"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    boxShadow: activeSection === item.id ? "0 0 20px rgba(255,255,255,0.2)" : "none"
                  }}
                >
                  <Icon className="w-5 h-5 md:w-5 md:h-5" />
                </motion.button>
                
                {/* Hover Label */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  whileHover={{ opacity: 1, x: 0 }}
                  className="hidden md:block absolute right-full mr-3 top-1/2 -translate-y-1/2 pointer-events-none"
                >
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      boxShadow: "0 0 20px rgba(255,255,255,0.1)"
                    }}
                  >
                    <span className="text-white text-sm font-medium">{item.label}</span>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </motion.nav>

      {/* Glass Container - Same design, different content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative max-w-5xl w-full mx-auto lg:overflow-hidden"
      >
        <div className="relative bg-gradient-to-t from-white/5 to-white/10 backdrop-blur-sm border border-white/30 rounded-2xl p-4 md:p-16 lg:p-14 shadow-2xl min-h-[600px]">
          {/* Glowing border effect */}
          <div className="absolute inset-0 rounded-2xl border border-white/20 shadow-[0_0_50px_rgba(255,255,255,0.02)]" />

          {/* Dynamic Content */}
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="flex items-center justify-content-center h-[60vh]"
          >
            {renderContent()}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
