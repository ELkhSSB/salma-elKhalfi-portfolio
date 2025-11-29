import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, ChevronDown, Code, Database, Brain, Cloud, Award, Briefcase, GraduationCap } from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  const skills = {
    "Langages": ["Java", "Python", "PHP", "SQL", "JavaScript", "HTML/CSS", "Prolog"],
    "Frameworks": ["Java EE", "Hibernate", "Hadoop", "Spark", "Java Swing"],
    "Outils": ["Eclipse", "NetBeans", "VS Code", "MySQL", "Jupyter", "Android Studio", "IntelliJ"],
    "Data Science": ["Pandas", "NumPy", "Matplotlib", "Seaborn", "OpenCV"],
    "Big Data": ["Hadoop", "Spark", "MapReduce"],
    "Autres": ["UML", "Git", "Arduino", "ACP"]
  };

  const projects = [
    {
      title: "Prétraitement Dataset 3D Médical",
      description: "Pipeline Python pour le nettoyage et l'amélioration d'images médicales 3D (CT) pour la segmentation du cancer pulmonaire",
      tech: ["Python", "OpenCV", "Image Processing", "Medical Imaging"],
      type: "Stage PFA",
      period: "Août - Oct 2024"
    },
    {
      title: "Application d'Assistance Médicale d'Urgence",
      description: "Plateforme web complète pour la gestion des urgences médicales avec système de géolocalisation et coordination",
      tech: ["Java EE", "JPA", "Hibernate", "MySQL"],
      type: "Projet de Fin d'Études"
    },
    {
      title: "Système de Reconnaissance Faciale",
      description: "Système intelligent de reconnaissance et identification faciale en temps réel",
      tech: ["Python", "OpenCV", "Machine Learning"],
      type: "Projet Académique"
    },
    {
      title: "Gestion des Matériels Informatiques",
      description: "Application desktop pour l'inventaire, la réservation et le suivi des équipements informatiques",
      tech: ["Java Swing", "NetBeans", "MySQL"],
      type: "Projet en Équipe"
    },
    {
      title: "Loadlefter Robotique",
      description: "Conception d'un bras robotique avec chariot autonome utilisant des capteurs ultrasoniques",
      tech: ["Arduino", "C++", "Capteurs Ultrason", "Robotique"],
      type: "Projet Hardware"
    },
    {
      title: "Système Expert d'Orientation",
      description: "Intelligence artificielle en Prolog pour conseiller les étudiants dans leur choix de filière post-bac",
      tech: ["Prolog", "Systèmes Experts", "IA"],
      type: "Projet IA"
    }
  ];

  const education = [
    {
      degree: "Master Big Data & Cloud Computing",
      school: "UH2C",
      year: "2024 - Présent",
      icon: <Cloud className="w-6 h-6" />
    },
    {
      degree: "Licence Développement et Bases de Données",
      school: "UCD",
      year: "2021 - 2024",
      icon: <Database className="w-6 h-6" />
    },
    {
      degree: "DEUG Sciences Mathématiques et Informatiques",
      school: "UCD",
      year: "2021 - 2023",
      icon: <GraduationCap className="w-6 h-6" />
    }
  ];

  const certificates = [
    "Data Manipulation in R - CodeSignal",
    "Big Data Hadoop Course - Udemy",
    "Intro to Machine Learning - Kaggle",
    "Machine Learning with Python - IBM",
    "understanding Cloud Computing - DataCamp",
    "Introduction NLP - DataCamp"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Salma EL KHALFI
            </h1>
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'skills', 'projects', 'education', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize hover:text-purple-400 transition-colors ${activeSection === section ? 'text-purple-400' : ''}`}
                >
                  {section === 'home' ? 'Accueil' : section === 'about' ? 'À propos' : section === 'skills' ? 'Compétences' : section === 'projects' ? 'Projets' : section === 'education' ? 'Formation' : 'Contact'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-8 animate-bounce">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-5xl font-bold shadow-2xl">
              SE
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
            Salma EL KHALFI
          </h1>
          <p className="text-2xl md:text-3xl text-purple-300 mb-4">
            Big Data & Cloud Computing
          </p>
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Étudiante passionnée par le traitement des données, le développement logiciel et l'intelligence artificielle
          </p>
          <div className="flex justify-center space-x-4 mb-12">
            <a href="mailto:elkhalfisalma83@gmail.com" className="bg-purple-600 hover:bg-purple-700 px-8 py-3 rounded-full font-semibold transition-all hover:scale-105 shadow-lg">
              Me Contacter
            </a>
            <button onClick={() => scrollToSection('projects')} className="border-2 border-purple-400 hover:bg-purple-400/20 px-8 py-3 rounded-full font-semibold transition-all hover:scale-105">
              Voir mes Projets
            </button>
          </div>
          <div className="flex justify-center space-x-6">
            <a href="mailto:elkhalfisalma83@gmail.com" className="hover:text-purple-400 transition-colors">
              <Mail className="w-6 h-6" />
            </a>
            <a href="https://github.com/ELkhSSB" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors">
              <Github className="w-6 h-6" />
            </a>
            <a href="https://www.linkedin.com/in/salma-el-khalfi-11b66627b/?skipRedirect=true" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors">
              <Linkedin className="w-6 h-6" />
            </a>
          </div>
          <div className="mt-16 animate-bounce">
            <ChevronDown className="w-8 h-8 mx-auto text-purple-400" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            À Propos
          </h2>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-purple-500/20">
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              Actuellement à la recherche d'un <span className="text-purple-400 font-semibold">stage PFE</span>, je suis étudiante en Master Big Data & Cloud Computing. Passionnée par le traitement des données et le développement logiciel, je suis curieuse, motivée et rigoureuse.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Je souhaite intégrer une structure dynamique afin de mettre en pratique mes compétences techniques, tout en poursuivant mon apprentissage dans un environnement stimulant et collaboratif.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <div className="flex items-center space-x-2 bg-purple-900/30 px-4 py-2 rounded-lg">
                <Phone className="w-5 h-5 text-purple-400" />
                <span>+212 680 954 712</span>
              </div>
              <div className="flex items-center space-x-2 bg-purple-900/30 px-4 py-2 rounded-lg">
                <Mail className="w-5 h-5 text-purple-400" />
                <span>elkhalfisalma83@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 bg-slate-900/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Compétences
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 shadow-xl border border-purple-500/20 hover:border-purple-500/50 transition-all hover:scale-105">
                <h3 className="text-xl font-bold mb-4 text-purple-400 flex items-center">
                  {category === "Data Science" && <Brain className="w-5 h-5 mr-2" />}
                  {category === "Big Data" && <Database className="w-5 h-5 mr-2" />}
                  {category === "Langages" && <Code className="w-5 h-5 mr-2" />}
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span key={skill} className="bg-purple-900/30 px-3 py-1 rounded-full text-sm hover:bg-purple-900/50 transition-colors">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Projets
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 shadow-xl border border-purple-500/20 hover:border-purple-500/50 transition-all hover:scale-105">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-purple-300">{project.title}</h3>
                  {project.period && (
                    <span className="text-xs bg-purple-900/40 px-2 py-1 rounded-full">{project.period}</span>
                  )}
                </div>
                <p className="text-sm text-purple-400 mb-3">{project.type}</p>
                <p className="text-gray-300 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="bg-slate-700/50 px-3 py-1 rounded-full text-xs text-purple-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-6 bg-slate-900/50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Formation
          </h2>
          <div className="space-y-6 mb-12">
            {education.map((edu, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 shadow-xl border border-purple-500/20 flex items-center space-x-4 hover:scale-105 transition-all">
                <div className="text-purple-400">{edu.icon}</div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-purple-300">{edu.degree}</h3>
                  <p className="text-gray-400">{edu.school}</p>
                </div>
                <span className="text-sm bg-purple-900/40 px-3 py-1 rounded-full">{edu.year}</span>
              </div>
            ))}
          </div>
          
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 shadow-xl border border-purple-500/20">
            <h3 className="text-2xl font-bold mb-6 text-purple-300 flex items-center">
              <Award className="w-6 h-6 mr-2" />
              Certifications
            </h3>
            <ul className="space-y-3">
              {certificates.map((cert, index) => (
                <li key={index} className="flex items-center space-x-3 text-gray-300">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Contact
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Intéressé(e) par mon profil ? N'hésitez pas à me contacter !
          </p>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-purple-500/20">
            <div className="space-y-4">
              <a href="mailto:elkhalfisalma83@gmail.com" className="flex items-center justify-center space-x-3 text-lg hover:text-purple-400 transition-colors">
                <Mail className="w-6 h-6" />
                <span>elkhalfisalma83@gmail.com</span>
              </a>
              <a href="tel:+212680954712" className="flex items-center justify-center space-x-3 text-lg hover:text-purple-400 transition-colors">
                <Phone className="w-6 h-6" />
                <span>+212 680 954 712</span>
              </a>
            </div>
            <div className="mt-8 pt-8 border-t border-purple-500/20">
              <p className="text-gray-400 mb-4">Retrouvez-moi sur :</p>
              <div className="flex justify-center space-x-6">
                <a href="https://github.com/ELkhSSB" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors transform hover:scale-110">
                  <Github className="w-8 h-8" />
                </a>
                <a href="https://www.linkedin.com/in/salma-el-khalfi-11b66627b/?skipRedirect=true" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors transform hover:scale-110">
                  <Linkedin className="w-8 h-8" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900/80 py-8 px-6 border-t border-purple-500/20">
        <div className="container mx-auto text-center text-gray-400">
          <p>© 2025 Salma EL KHALFI - Tous droits réservés</p>
          <p className="text-sm mt-2">Fait avec ❤️ et React</p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;