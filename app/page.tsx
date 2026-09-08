"use client";

import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Github,
  Linkedin,
  Mail,
  Code,
  Briefcase,
  User,
  ChevronDown,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const skills = [
    { name: "HTML", level: 95 },
    { name: "CSS", level: 90 },
    { name: "JavaScript", level: 88 },
    { name: "PHP", level: 85 },
    { name: "Laravel", level: 82 },
    { name: "Vue.js", level: 80 },
    { name: "Livewire", level: 78 },
    { name: "Alpine.js", level: 75 },
    { name: "jQuery", level: 85 },
  ];
  
  const projects = [
  {id:1,
  title:'Blog website',
  tags:['laravel','alpinejs','tailwindcss','livewire','filament php'],
  url:'https://github.com/salimzy/laravel-blog',
  image:"https://i.ibb.co/LXqPCT4Z/deepseek-svg-20260801-835f4e.png",
  description:' A full-featured web application built with Laravel & livewire'
},
{
  id:2,
  title:'mini Ecommerce website',
  tags:['laravel','tailwindcss','vuejs','vite'],
  url:'https://github.com/salimzy/laravel-ecommerce',
  image:"https://i.ibb.co/LXqPCT4Z/deepseek-svg-20260801-835f4e.png",
  description:' A full-featured E-commerce web application built with Laravel & vuejs'},
{id:3,
  title:'AquacoinX ecommerce website',
  tags:['html','css','javascript'],
  url:'https://github.com/salimzy/aquacoins-gasfee',
  image:"https://i.ibb.co/LXqPCT4Z/deepseek-svg-20260801-835f4e.png",
  description:' A mini-featured Ecommerce web application built with Html & css on top blockchain technology  withspin to win reward game'
},
{id:4,
  title:'laravel forum website',
  tags:['laravel','tailwindcss','livewire'],
  url:'https://github.com/salimzy/laravel-forum',
  image:"https://i.ibb.co/LXqPCT4Z/deepseek-svg-20260801-835f4e.png",
  description:' A mini-featured forum web application built with laravel,livewire,tailwindcss, and filament'
},
{id:5,
  title:'laravel LMS  website',
  tags:['tailwindcss','livewire','laravel'],
  url:'https://github.com/salimzy/LMS',
  image:"https://i.ibb.co/LXqPCT4Z/deepseek-svg-20260801-835f4e.png",
  description:' A mini-featured learning management system web application built with laravel & livewire'
},
  ]
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-slate-900/95 backdrop-blur-sm shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="shrink-0">
              <h1 className="text-2xl font-bold bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Saliman Adekunle
              </h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="#home" className="text-gray-300 hover:text-purple-400">
                  Home
                </a>
                <a href="#about" className="text-gray-300 hover:text-purple-400">
                  About
                </a>
                <a href="#skills" className="text-gray-300 hover:text-purple-400">
                  Skills
                </a>
                <a
                  href="#projects"
                  className="text-gray-300 hover:text-purple-400"
                >
                  Projects
                </a>
                <a
                  href="#contact"
                  className="text-gray-300 hover:text-purple-400"
                >
                  Contact
                </a>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-300 hover:text-purple-400"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-sm">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a href="#home" className="block px-3 py-2 text-gray-300">
                Home
              </a>
              <a href="#about" className="block px-3 py-2 text-gray-300">
                About
              </a>
              <a href="#skills" className="block px-3 py-2 text-gray-300">
                Skills
              </a>
              <a href="#projects" className="block px-3 py-2 text-gray-300">
                Projects
              </a>
              <a href="#contact" className="block px-3 py-2 text-gray-300">
                Contact
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-linear-to-br from-purple-600/20 to-pink-600/20"></div>
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse mb-8">
            <div className="w-32 h-32 mx-auto rounded-full bg-linear-to-r from-purple-400 to-pink-400 flex items-center justify-center mb-8">
              <Code size={48} className="text-white" />
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Hi, I'm{" "}
            <span className="bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Saliman
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Full-Stack Developer with 4-5 years of experience crafting beautiful,
            functional web applications
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="#projects" className="bg-linear-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-full hover:scale-105 transition-all shadow-lg">
              View My Work
            </Link>
            <Link href="https://docs.google.com/document/d/1C3E_BGjFfxOdnSSR4JapO_4NYolF6qwQFxJwBAHQGb4/edit?usp=sharing" className="border-2 border-purple-400 text-purple-400 px-8 py-3 rounded-full hover:bg-purple-400 hover:text-white transition-all">
              Download CV
            </Link>
          </div>

          <div className="animate-bounce">
            <ChevronDown size={32} className="text-purple-400 mx-auto" />
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-purple-500/20 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-16 h-16 bg-pink-500/20 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-20 w-12 h-12 bg-blue-500/20 rounded-full animate-pulse delay-500"></div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              About{" "}
              <span className="bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Me
              </span>
            </h2>
            <p className="text-gray-400 text-lg">
              Passionate developer dedicated to creating exceptional digital
              experiences
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-center space-x-4 mb-6">
                <User className="text-purple-400" size={32} />
                <h3 className="text-2xl font-semibold text-white">
                  Professional Journey
                </h3>
              </div>

              <p className="text-gray-300 leading-relaxed">
                With 4-5 years of hands-on experience in web development, I
                specialize in creating robust, scalable applications using modern
                technologies.
              </p>

              <p className="text-gray-300 leading-relaxed">
                I'm passionate about clean code, user experience, and staying
                up-to-date with industry trends.
              </p>

              <div className="flex space-x-4 mt-8">
                <a href="https://github.com/salimzy" className="text-purple-400 hover:text-purple-300">
                  <Github size={24} />
                </a>
                <a href="https://www.linkedin.com/in/olokoba-saliman-967048189" className="text-purple-400 hover:text-purple-300">
                  <Linkedin size={24} />
                </a>
                <a href="mailto:salimanadekunle01@gmail.com" className="text-purple-400 hover:text-purple-300">
                  <Mail size={24} />
                </a>
              </div>
            </div>

            <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Experience</span>
                  <span className="text-purple-400 font-semibold">4-5 Years</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Projects Completed</span>
                  <span className="text-purple-400 font-semibold">50+</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Technologies Mastered</span>
                  <span className="text-purple-400 font-semibold">9+</span>
                </div>
                {/* <div className="flex items-center justify-between">
                  <span className="text-gray-300">Happy Clients</span>
                  <span className="text-purple-400 font-semibold">3+</span>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              My {" "}
              <span className="bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Skills
              </span>
            </h2>
            <p className="text-gray-400 text-lg">
              Technologies and frameworks I work with
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className="bg-slate-800/50 rounded-lg p-6 border border-slate-700 hover:border-purple-500/50 transition-all"
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="text-white">{skill.name}</span>
                  <span className="text-purple-400 font-semibold">
                    {skill.level}%
                  </span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div
                    className="bg-linear-to-r from-purple-500 to-pink-500 h-2 rounded-full"
                    style={{
                      width: `${skill.level}%`,
                      animationDelay: `${index * 0.1}s`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Featured{" "}
              <span className="bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
            <p className="text-gray-400 text-lg">A showcase of my work</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project,index) => (
              <div
                key={index}

                className="bg-slate-800/50 rounded-xl overflow-hidden border border-slate-700 hover:border-purple-500/50 transition-all group"
              >
                <div className="h-48 bg-linear-to-br from-purple-600/20 to-pink-600/20 flex items-center justify-center">
                  <img src={project.image}
                  
                  alt={project.title}
                    // style="w:'48px'"
                    className="text-purple-400 group-hover:scale-110 transition-transform"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-3">
                   {project.title}
                  </h3>
                  <p className="text-gray-400 mb-4">
                   {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                   {project.tags.map((tag,i)=> <span  key={i} className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-sm">
                      {tag}
                    </span>
                  )}
                   
                    {/* <span className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded text-sm">
                      Vue.js
                    </span>
                    <span className="px-2 py-1 bg-green-500/20 text-green-300 rounded text-sm">
                      PHP
                    </span> */}
                  </div>
                  <a href={project.url} className="text-purple-400 hover:text-purple-300 font-medium">
                    View Project →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/30"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Let's{" "}
            <span className="bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Connect
            </span>
          </h2>
          <p className="text-gray-400 text-lg mb-12">
            Ready to bring your next project to life?
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/contact" className="bg-linear-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full hover:scale-105 transition-all shadow-lg flex items-center justify-center gap-2">
              <Mail size={20} /> Get In Touch
            </Link>

            <Link href="https://github.com/salimzy"className="border-2 border-purple-400 text-purple-400 px-8 py-4 rounded-full hover:bg-purple-400 hover:text-white transition-all flex items-center justify-center gap-2">
              <Github size={20} /> View GitHub
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-slate-700">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear().toLocaleString()} Saliman Adekunle. Crafted with passion and precision.
          </p>
        </div>
      </footer>
    </div>
  );
}

