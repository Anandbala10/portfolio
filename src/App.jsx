
import React, { useState } from "react";
import profilePic from "./assets/profile.jpg";
export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Placeholder image (Replace this string with your local import path if you fix the file location)

  const skills = [
    { name: "Python", category: "Lang" },
    { name: "TensorFlow", category: "ML" },
    { name: "Keras", category: "ML" },
    { name: "Scikit-Learn", category: "ML" },
    { name: "Django", category: "Web" },
    { name: "React", category: "Web" },
    { name: "Tailwind CSS", category: "Web" },
    { name: "PostgreSQL", category: "DB" },
  ];

  const projects = [
    {
      title: "Pneumonia Detection (CNN)",
      desc: "Chest X-ray classification using VGG16 & ResNet-50 with transfer learning techniques to achieve high accuracy.",
      tags: ["Python", "TensorFlow", "Medical AI"],
      link: "https://github.com/Anandbala10/pneumonia-classification",
    },
    {
      title: "BugNet — Bug Tracker",
      desc: "Full-stack issue tracking system featuring Authentication, CRUD operations, and role-based access control.",
      tags: ["Django", "Bootstrap", "SQL"],
      link: "https://github.com/Anandbala10/django-bug-tracker",
    },
    {
      title: "Parkinson’s Voice Detection",
      desc: "Analyzes acoustic features (jitter, shimmer, HNR) using SVM & Random Forest classifiers for early diagnosis.",
      tags: ["Scikit-Learn", "Pandas", "Audio Processing"],
      link: "https://github.com/Anandbala10/parkinsons-voice-detection",
    },
  ];

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <div className="bg-slate-50 min-h-screen font-sans text-slate-900 selection:bg-blue-200">

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex justify-between items-center">

          <a href="#home" className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Anand Balachandran
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 font-medium text-slate-600">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="hover:text-blue-600 transition-colors">
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button (Text Only) */}
          <button
            className="md:hidden text-sm font-bold text-slate-700 uppercase tracking-wide"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? "Close" : "Menu"}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 w-full bg-white border-b border-slate-200 shadow-xl p-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-lg font-medium text-slate-700 hover:text-blue-600"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12">
        <div className="flex-1 text-center md:text-left">

          {/* UPDATED: Professional Badge */}
          <div className="inline-block px-3 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded-full text-sm font-medium mb-4">
            Machine Learning & Web Developer
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
            Building Logic <br />
            <span className="text-blue-600">Developing Scalable Web Apps & AI Solutions</span>
          </h1>

          <p className="text-xl text-slate-600 mb-8 max-w-lg mx-auto md:mx-0">
            I'm an ML Engineer & Web Developer crafting scalable applications and predictive models that solve real-world problems.
          </p>

          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <a
              href="/Anand_Resume/Anand_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-600/20"
            >
              View Resume
            </a>
            <a
              href="https://github.com/Anandbala10"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-white text-slate-700 border border-slate-300 rounded-xl font-semibold hover:bg-slate-50 transition"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full opacity-20 blur-2xl animate-pulse"></div>
          <img
            src={profilePic}
            alt="Anand"
            className="relative w-72 h-72 md:w-96 md:h-96 object-cover rounded-2xl shadow-2xl border-4 border-white rotate-3 hover:rotate-0 transition duration-500"
          />
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Technical Skills</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="p-4 bg-slate-50 border border-slate-100 rounded-xl text-center font-semibold text-slate-700 hover:shadow-md hover:-translate-y-1 transition duration-300 cursor-default"
              >
                {skill.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Featured Projects</h2>
              <p className="text-slate-600 mt-2">A selection of my recent work</p>
            </div>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="flex flex-col h-full bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-slate-100 transition duration-300">

                <h3 className="text-xl font-bold text-slate-900 mb-3">{project.title}</h3>

                <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-center w-full py-2 border border-slate-200 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition"
                >
                  View Project
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Education</h2>

          <div className="relative border-l-4 border-blue-100 pl-8 py-2 ml-4 md:ml-0">
             <div className="absolute -left-2.5 top-0 w-5 h-5 bg-blue-600 rounded-full border-4 border-white shadow-sm"></div>
             <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-2">
                  <h3 className="text-xl font-bold text-slate-900">B.Tech in Computer Science</h3>
                  <span className="text-blue-600 font-semibold bg-blue-50 px-3 py-1 rounded-full text-sm">2022 – 2026</span>
                </div>
                <p className="text-lg text-slate-700 font-medium">Vellore Institute of Technology</p>

             </div>
          </div>
        </div>
      </section>

              {/* CONTACT */}
              <section id="contact" className="py-20 bg-slate-900 text-white">
                <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">Let's Connect</h2>
                  <p className="text-slate-400 mb-10 max-w-lg mx-auto">
                    I'm currently looking for internships and new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                  </p>

                  <div className="flex flex-wrap justify-center gap-6">
                   <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=anandbalachandran1103@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  className="px-8 py-4 bg-blue-600 rounded-xl font-bold hover:bg-blue-700 transition"
>
  Email Me
</a>

            <a
              href="https://www.linkedin.com/in/anandbalachandran/"
              target="_blank"
              rel="noreferrer"
              className="px-8 py-4 bg-slate-800 border border-slate-700 rounded-xl font-bold hover:bg-slate-700 transition"
            >
              LinkedIn
            </a>
          </div>

          <footer className="mt-20 pt-8 border-t border-slate-800 text-slate-500 text-sm">
            <p>© {new Date().getFullYear()} Anand Balachandran. Built with React & Tailwind.</p>
          </footer>
        </div>
      </section>
    </div>
  );
}