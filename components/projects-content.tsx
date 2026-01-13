import { motion } from "framer-motion";
import { link } from "fs";
import { ExternalLink } from "lucide-react";
import { useState } from "react";


export default function ProjectsContent() {
    const [currentPage, setCurrentPage] = useState(1);
    const projectsPerPage = 1;
  
    const allProjects = [
      {
        title: "IT Help Community LMS | Freelance Project (Live)",
        description:
          "Engineered and deployed a production-grade Learning Management System (LMS) currently serving 500+ active students, delivering seamless video streaming with zero downtime during high-traffic sessions. Architected a Hybrid Video Engine that intelligently routes between DRM-protected Bunny.net streams (for premium content) and obfuscated YouTube/Google Drive embeds. Implemented a proprietary Smart Login Detection algorithm to prevent account sharing by analyzing session fingerprints, alongside frontend anti-theft mechanisms. Utilized Laravel Queues for background processing and Filament Widgets to build a reactive admin dashboard for real-time revenue tracking and drag-and-drop curriculum management.",
        tech: ["Laravel", "FilamentPHP", "Livewire", "Alpine.js", "Tailwind CSS", "MySQL", "Bunny.net Stream", "DRM"],
        link: "https://ithelpcom.edu.lk/"
      },
      {
        title: "Business Chat Assistant (WhatsApp Chatbot Platform)",
        description:
          "Developed a conversational chatbot to enable businesses to manage product browsing, customer inquiries, and orders directly via WhatsApp.Implemented user authentication for the frontend, and in the frontend implemented product management and an order management dashboard for sellers to manage their business easier. Connected the chatbot with DeepSeek LLM to provide intelligent assistant features such as natural language responses and smart query handling.",
        tech: ["Python", "PostgreSQL", "FastAPI", "LangChain", "Express.js", "Next.js", "Prisma", "WhatsApp business API"],
        link: "https://github.com/bitazoft/business-chat-assistent"
      },
      {
        title: "Document Management System For Law Firm",
        description:
          "Contributed to a Laravel-based platform tailored for legal firms to manage sensitive documents and streamline internal workflows securely.Built RESTful APIs, role-based access controll, and performed unit testing and test case implementation to ensure functional stability.\" This project is Team Project associated with SyiGen \"",
        tech: ["Laravel", "MySQL", "Blade", "Breeze", "Github Actions"],
        link: "https://www.linkedin.com/posts/syigen-ltd_projectshowcase-lawfirm-lawyer-activity-7298895489251348480-SW3w?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFA6g94BqkGkNhB5bV82PdvHVWg3GdHbS40"
      },
      {
        title: "BizNow (Business News Analytics Platform)",
        description:
          "Led the development of core features for BizNow,a real-time business news analytics platform, delivering end-to end solutions across frontend, backend, caching, data-processing and testing.Developed an AI-powered web scraper integrated with a Large Language Model (LLM - Groq) to extract and analyze business-related news in real time.\" This project is Team Project associated with SyiGen \"",
        tech: [" Next.js", "Redis", "PostgreSQL", "node-schedule", "Prisma", "Groq API"],
        link: ""
      },
      {
        title: "Local Farming Support System",
        description:
          "Connects farmers with wholesale buyers to streamline order management, track inventory, and enhance local produce distribution efficiency. The application features a built-in wholesale marketplace, enabling buyers to order fresh produce from local farms. This project addresses real-world challenges in the agricultural supply chain.",
        tech: ["Angular", "SpringBoot", "MySQL"],
        link: "https://github.com/Priyankara2003/Local-Farmer-Support-System-FrontEnd"
      },
      {
        title: "TeaTrack",
        description:
          "A mobile app for Sri Lankan tea smallholders and transporters to digitally track monthly tea harvest volumes, factory bills, and income. It imports monthly supplier bills issued by tea factories, automates report generation, and helps farmers analyze income trends, fertilizer usage, and loan deductions over time. Future updates will provide deeper analytics and farm insights based on historical data",
        tech: ["Flutter", "Dart", "Firebase", "Firbase_Auth", "Feature-Based Architecture"],
        link: "https://github.com/Priyankara2003/TeaTrack"
      },
    ];
  
    const totalPages = Math.ceil(allProjects.length / projectsPerPage);
    const startIndex = (currentPage - 1) * projectsPerPage;
    const currentProjects = allProjects.slice(
      startIndex,
      startIndex + projectsPerPage
    );
  
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full h-full flex flex-col"
      >
        <div className="px-4 sm:px-2 md:px-0 flex-1 flex flex-col">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 lg:mb-8 text-center md:text-left">
            Projects
          </h1>
    
          <div className="relative overflow-y-auto" style={{ minHeight: '50vh' }}>
            <div className="space-y-4 lg:space-y-5 w-full">
            {currentProjects.map((project, index) => (
              <motion.div
                key={startIndex + index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-5 lg:p-6 hover:border-white/30 transition-all duration-300 overflow-y-auto"
                style={{ maxHeight: '50vh' }}
              >
                <div className="flex flex-row items-start gap-2 mb-3">
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white flex-1 leading-snug">
                    {project.title}
                  </h3>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 p-2 text-white hover:bg-white/10 rounded-lg transition-all duration-300"
                    >
                      <ExternalLink className="w-5 h-5 lg:w-6 lg:h-6" />
                    </a>
                  )}
                </div>
                <p className="text-gray-300 mb-4 text-sm lg:text-base font-light leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1.5 bg-white/10 text-gray-300 rounded-full text-xs lg:text-sm border border-white/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="flex items-center justify-center gap-2 mt-6 p-2 md:p-0">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <motion.button
                key={page}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setCurrentPage(page)}
                className={`transition-all duration-300 rounded-full ${
                  currentPage === page
                    ? "w-8 h-2 bg-white"
                    : "w-2 h-2 bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </motion.div>
    );
  }