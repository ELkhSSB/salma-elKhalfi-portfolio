import React, { useState, useEffect } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ChevronDown,
  Database,
  Brain,
  Cloud,
  Award,
  GraduationCap,
  Briefcase,
  BarChart3,
  Cpu,
  Terminal,
  Languages,
  Server
} from 'lucide-react';

// ⚠️ Vérifiez que le lien LinkedIn est bien le vôtre
const GITHUB_URL = "https://github.com/ELkhSSB";
const LINKEDIN_URL = "https://linkedin.com/in/salma-el-khalfi";
const EMAIL = "elkhalfisalma83@gmail.com";
const PHONE_DISPLAY = "06 80 95 47 12";
const PHONE_LINK = "+212680954712";

const NAV_ITEMS = [
  { id: 'home', label: 'Accueil' },
  { id: 'about', label: 'À propos' },
  { id: 'skills', label: 'Compétences' },
  { id: 'experience', label: 'Expériences' },
  { id: 'projects', label: 'Projets' },
  { id: 'education', label: 'Formation' },
  { id: 'contact', label: 'Contact' }
];

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [photoError, setPhotoError] = useState(false);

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

  const skills = [
    {
      category: "Cloud & DevOps",
      icon: <Cloud className="w-5 h-5 mr-2" />,
      items: ["Microsoft Azure", "Kubernetes", "Docker", "GitLab CI/CD", "Azure DevOps", "Trivy (DevSecOps)", "Git"]
    },
    {
      category: "Infrastructure as Code",
      icon: <Server className="w-5 h-5 mr-2" />,
      items: ["Terraform", "Ansible", "KVM / Libvirt", "Linux (Ubuntu)", "Haute disponibilité"]
    },
    {
      category: "Analyse de données",
      icon: <BarChart3 className="w-5 h-5 mr-2" />,
      items: ["SQL Server", "PostgreSQL", "MySQL", "Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"]
    },
    {
      category: "BI & Dashboards",
      icon: <BarChart3 className="w-5 h-5 mr-2" />,
      items: ["Power BI", "Tableau"]
    },
    {
      category: "Big Data & flux de données",
      icon: <Database className="w-5 h-5 mr-2" />,
      items: ["Hadoop (HDFS, MapReduce, YARN)", "Spark", "Kafka", "Apache Airflow", "ODI (ETL)", "Data Warehouse"]
    },
    {
      category: "Machine Learning",
      icon: <Brain className="w-5 h-5 mr-2" />,
      items: ["Scikit-learn", "Régression logistique", "Arbres de décision", "Classification", "Détection de fraude", "Validation croisée", "Accuracy / Precision / Recall / F1"]
    },
    {
      category: "Deep Learning & IA",
      icon: <Cpu className="w-5 h-5 mr-2" />,
      items: ["TensorFlow", "Keras", "CNN", "U-Net 3D"]
    },
    {
      category: "Automatisation",
      icon: <Terminal className="w-5 h-5 mr-2" />,
      items: ["Python", "Git", "GitLab CI/CD", "Docker", "Azure DevOps"]
    }
  ];

  const softSkills = ["Sérieuse et ponctuelle", "Sens des responsabilités", "Esprit d'équipe", "Discrète et organisée"];

  const languages = [
    { name: "Arabe", level: "Langue maternelle" },
    { name: "Français", level: "Courant" },
    { name: "Anglais", level: "Courant" }
  ];

  const experiences = [
    {
      title: "Consultante Data – Stagiaire",
      company: "SOFALI IT Services",
      location: "Casablanca",
      period: "Avril 2026 – Aujourd'hui",
      current: true,
      bullets: [
        "Projet de migration de l'ERP Infor M3 (LISI Aerospace) : analyses d'impact sur les tables, champs et flux de données",
        "Analyse et adaptation des flux ETL (ODI) : Infor M3 → Data Hub → ODS → DWH → Tableau",
        "Requêtes SQL Server de contrôle, transformation et validation des données ; détection des écarts après modification des flux",
        "Tests unitaires et contrôles de cohérence ; analyse de l'impact sur les traitements DWH et les restitutions BI",
        "Documentation des impacts et des modifications pour la traçabilité des traitements et livrables"
      ],
      tech: ["SQL Server", "ODI", "Data Warehouse", "Tableau", "Infor M3"]
    },
    {
      title: "DevSecOps Intern",
      company: "Alexsys Solutions",
      location: "Casablanca",
      period: "Février 2026 – Avril 2026",
      current: false,
      bullets: [
        "Automatisation du déploiement et des contrôles de sécurité sur Azure : pipeline GitLab CI/CD, Terraform, Kubernetes, scan Trivy"
      ],
      tech: ["Azure", "GitLab CI/CD", "Terraform", "Kubernetes", "Trivy"]
    },
    {
      title: "Stage PFA — Segmentation 3D des tumeurs pulmonaires",
      company: "3D SMART FACTORY",
      location: "Mohammadia",
      period: "Août – Oct 2024",
      current: false,
      bullets: [
        "Développement d'un modèle U-Net 3D (TensorFlow / Keras) pour la segmentation d'images médicales",
        "Prétraitement des données et visualisation des résultats"
      ],
      tech: ["Deep Learning", "U-Net 3D", "TensorFlow", "Keras", "Imagerie médicale"]
    }
  ];

  // Pour ajouter un lien GitHub à un projet : remplissez le champ "github" avec l'URL du repository
  const cloudProjects = [
    {
      title: "Infrastructure Azure avec Terraform — Architecture modulaire",
      description: "Mise en place d'une infrastructure cloud automatisée avec Terraform sur Microsoft Azure, pour gérer l'état de l'infrastructure de manière centralisée et sécurisée. Architecture modulaire : groupe de ressources, réseau (VNet, subnets, NSG), machine virtuelle, stockage, base Azure SQL, Key Vault et monitoring (Log Analytics, App Insights).",
      tech: ["Terraform", "Microsoft Azure", "IaC", "Key Vault", "Azure SQL", "Log Analytics"],
      type: "Projet Cloud & DevOps",
      github: "https://github.com/ELkhSSB/terraform-azure"
    },
    {
      title: "Infrastructure Haute Disponibilité — Terraform, Ansible & KVM",
      description: "Infrastructure haute disponibilité basée sur KVM : provisionnement avec Terraform et configuration entièrement gérée par Ansible. Architecture avec 1 Load Balancer et 2 serveurs web sur un réseau privé KVM, avec accès SSH automatisé, pour assurer la tolérance aux pannes et la reproductibilité selon les bonnes pratiques DevOps et IaC.",
      tech: ["Terraform", "Ansible", "KVM / Libvirt", "Linux (Ubuntu)", "Haute disponibilité", "DevOps"],
      type: "Projet Cloud & DevOps",
      github: "https://github.com/ELkhSSB/High-Availability-Infrastructure-with-Terraform-Ansible-KVM"
    }
  ];

  const dataProjects = [
    {
      title: "Application bancaire — Analyse & détection de fraude (Loans)",
      description: "Analyse des données clients et historiques de prêts, feature engineering (revenu, ratio d'endettement, historique de paiement, score comportemental) et modèle de classification pour détecter les fraudes, évalué avec Accuracy, Precision, Recall et F1.",
      tech: ["Python", "Pandas", "Scikit-learn", "Feature Engineering", "Classification"],
      type: "Projet Académique",
      github: ""
    },
    {
      title: "Analyse prédictive du risque de défaut de paiement",
      description: "Analyse exploratoire des corrélations, comparaison de modèles (régression logistique, arbre de décision), optimisation des hyperparamètres et analyse de l'importance des variables pour l'aide à la décision.",
      tech: ["Python", "Scikit-learn", "Régression logistique", "Arbres de décision"],
      type: "Projet Académique",
      github: ""
    },
    {
      title: "Détection de cancer malin ou bénin",
      description: "Prédiction par régression logistique : prétraitement des données, entraînement et évaluation du modèle de Machine Learning.",
      tech: ["Python", "Machine Learning", "Régression logistique"],
      type: "Projet Académique",
      github: ""
    },
    {
      title: "Segmentation 3D des tumeurs pulmonaires",
      description: "Modèle U-Net 3D pour la segmentation d'images médicales CT, avec prétraitement des données et visualisation des résultats.",
      tech: ["TensorFlow", "Keras", "U-Net 3D", "Deep Learning"],
      type: "Stage PFA",
      period: "Août – Oct 2024",
      github: ""
    }
  ];

  const education = [
    {
      degree: "Master Big Data & Cloud Computing — Diplômée",
      school: "Université Hassan II Ain Chock — Casablanca",
      year: "2024 – 2026",
      icon: <Cloud className="w-6 h-6" />
    },
    {
      degree: "Licence en sciences mathématiques et informatique (Option : Développement & BD)",
      school: "Université Chouaib Doukkali — El Jadida",
      year: "2021 – 2024",
      icon: <Database className="w-6 h-6" />
    },
    {
      degree: "Baccalauréat en sciences physiques",
      school: "Lycée 11 Janvier",
      year: "2020 – 2021",
      icon: <GraduationCap className="w-6 h-6" />
    }
  ];

  const certificates = [
    "Data Manipulation in R - CodeSignal",
    "Big Data Hadoop Course - Udemy",
    "Intro to Machine Learning - Kaggle"
  ];

  const sectionTitle = "text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent";
  const card = "bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 shadow-xl border border-purple-500/20 hover:border-purple-500/50 transition-all";

  const renderProject = (project, index) => (
    <div key={index} className={`${card} hover:scale-105`}>
      <div className="flex items-start justify-between mb-3 gap-2">
        <h3 className="text-xl font-bold text-purple-300">{project.title}</h3>
        <div className="flex items-center space-x-2">
          {project.period && (
            <span className="text-xs bg-purple-900/40 px-2 py-1 rounded-full whitespace-nowrap">{project.period}</span>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-400 hover:text-purple-300 transition-colors flex-shrink-0"
              title="Voir sur GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
          )}
        </div>
      </div>
      <p className="text-sm text-purple-400 mb-3">{project.type}</p>
      <p className="text-gray-300 mb-4 text-sm leading-relaxed">{project.description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tech.map((tech) => (
          <span key={tech} className="bg-slate-700/50 px-3 py-1 rounded-full text-xs text-purple-300">
            {tech}
          </span>
        ))}
      </div>
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 text-sm text-purple-400 hover:text-pink-300 transition-colors"
        >
          <Github className="w-4 h-4" />
          <span>Voir le code sur GitHub</span>
        </a>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Salma EL KHALFI
            </h1>
            <div className="hidden md:flex space-x-6">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`hover:text-purple-400 transition-colors ${activeSection === item.id ? 'text-purple-400' : ''}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-8">
            {!photoError ? (
              <img
                src={`${process.env.PUBLIC_URL}/photo.jpg`}
                alt="Salma EL KHALFI"
                onError={() => setPhotoError(true)}
                className="w-40 h-40 mx-auto rounded-full object-cover shadow-2xl border-4 border-purple-500"
              />
            ) : (
              <div className="w-32 h-32 mx-auto bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-5xl font-bold shadow-2xl">
                SE
              </div>
            )}
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
            Salma EL KHALFI
          </h1>
          <p className="text-2xl md:text-3xl text-purple-300 mb-4">
            Diplômée Master Big Data & Cloud Computing
          </p>
          <p className="text-xl text-pink-300 mb-4">Cloud DevOps · Data / IA</p>
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Infrastructure as Code (Terraform, Ansible), Azure, CI/CD et Kubernetes, ainsi que l'analyse de données, le Machine Learning et le Deep Learning
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a href={`mailto:${EMAIL}`} className="bg-purple-600 hover:bg-purple-700 px-8 py-3 rounded-full font-semibold transition-all hover:scale-105 shadow-lg">
              Me Contacter
            </a>
            <button onClick={() => scrollToSection('projects')} className="border-2 border-purple-400 hover:bg-purple-400/20 px-8 py-3 rounded-full font-semibold transition-all hover:scale-105">
              Voir mes Projets
            </button>
          </div>
          <div className="flex justify-center space-x-6">
            <a href={`mailto:${EMAIL}`} className="hover:text-purple-400 transition-colors">
              <Mail className="w-6 h-6" />
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors">
              <Github className="w-6 h-6" />
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors">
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
          <h2 className={sectionTitle}>À Propos</h2>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-purple-500/20">
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              Jeune diplômée d'un <span className="text-purple-400 font-semibold">Master (Bac+5) en Big Data & Cloud Computing</span>, je développe un profil <span className="text-purple-400 font-semibold">Cloud DevOps</span> : Infrastructure as Code avec Terraform et Ansible, déploiement sur Microsoft Azure, pipelines CI/CD GitLab, Kubernetes et sécurité DevSecOps (Trivy).
            </p>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              Je suis également à l'aise avec la préparation, l'analyse et le contrôle de données (SQL, Python, Pandas), la restitution (Power BI, Tableau) et le Machine / Deep Learning, avec de l'expérience en analyse d'impact, validation de flux de données et détection d'anomalies sur des données financières. J'aime travailler avec rigueur et sens de la documentation.
            </p>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-purple-300 mb-3">Compétences comportementales</h3>
              <div className="flex flex-wrap gap-2">
                {softSkills.map((s) => (
                  <span key={s} className="bg-purple-900/30 px-3 py-1 rounded-full text-sm">{s}</span>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-purple-300 mb-3 flex items-center">
                <Languages className="w-5 h-5 mr-2" />
                Langues
              </h3>
              <div className="flex flex-wrap gap-3">
                {languages.map((l) => (
                  <span key={l.name} className="bg-slate-700/50 px-4 py-2 rounded-lg text-sm">
                    <span className="font-semibold text-purple-300">{l.name}</span> : {l.level}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <div className="flex items-center space-x-2 bg-purple-900/30 px-4 py-2 rounded-lg">
                <MapPin className="w-5 h-5 text-purple-400" />
                <span>Casablanca, Sidi Bernoussi</span>
              </div>
              <div className="flex items-center space-x-2 bg-purple-900/30 px-4 py-2 rounded-lg">
                <Phone className="w-5 h-5 text-purple-400" />
                <span>{PHONE_DISPLAY}</span>
              </div>
              <div className="flex items-center space-x-2 bg-purple-900/30 px-4 py-2 rounded-lg">
                <Mail className="w-5 h-5 text-purple-400" />
                <span>{EMAIL}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 bg-slate-900/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className={sectionTitle}>Compétences</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((group) => (
              <div key={group.category} className={`${card} hover:scale-105`}>
                <h3 className="text-xl font-bold mb-4 text-purple-400 flex items-center">
                  {group.icon}
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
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

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className={sectionTitle}>Expériences Professionnelles</h2>
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <div key={index} className={card}>
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <div className="flex items-start space-x-3">
                    <Briefcase className="w-6 h-6 text-purple-400 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="text-xl font-bold text-purple-300">{exp.title}</h3>
                      <p className="text-gray-400">{exp.company} — {exp.location}</p>
                    </div>
                  </div>
                  <span className={`text-sm px-3 py-1 rounded-full whitespace-nowrap ${exp.current ? 'bg-green-900/40 text-green-300' : 'bg-purple-900/40'}`}>
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-4 space-y-2">
                  {exp.bullets.map((b, i) => (
                    <li key={i} className="flex items-start space-x-3 text-gray-300 text-sm">
                      <div className="w-2 h-2 bg-purple-400 rounded-full mt-1.5 flex-shrink-0"></div>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mt-4">
                  {exp.tech.map((t) => (
                    <span key={t} className="bg-slate-700/50 px-3 py-1 rounded-full text-xs text-purple-300">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 bg-slate-900/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className={sectionTitle}>Projets</h2>

          <h3 className="text-2xl font-bold text-purple-300 mb-6 flex items-center">
            <Cloud className="w-6 h-6 mr-2" />
            Cloud & DevOps
          </h3>
          <div className="grid md:grid-cols-2 gap-6 mb-14">
            {cloudProjects.map(renderProject)}
          </div>

          <h3 className="text-2xl font-bold text-purple-300 mb-6 flex items-center">
            <Brain className="w-6 h-6 mr-2" />
            Data & Intelligence Artificielle
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {dataProjects.map(renderProject)}
          </div>

          <div className="text-center mt-12">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 border-2 border-purple-400 hover:bg-purple-400/20 px-8 py-3 rounded-full font-semibold transition-all hover:scale-105"
            >
              <Github className="w-5 h-5" />
              <span>Tous mes projets sur GitHub</span>
            </a>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className={sectionTitle}>Formation</h2>
          <div className="space-y-6 mb-12">
            {education.map((edu, index) => (
              <div key={index} className={`${card} flex items-center space-x-4 hover:scale-105`}>
                <div className="text-purple-400">{edu.icon}</div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-purple-300">{edu.degree}</h3>
                  <p className="text-gray-400">{edu.school}</p>
                </div>
                <span className="text-sm bg-purple-900/40 px-3 py-1 rounded-full whitespace-nowrap">{edu.year}</span>
              </div>
            ))}
          </div>

          <div className={card}>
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
      <section id="contact" className="py-20 px-6 bg-slate-900/50">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Contact
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Intéressé(e) par mon profil ? N'hésitez pas à me contacter !
          </p>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-purple-500/20">
            <div className="space-y-4">
              <a href={`mailto:${EMAIL}`} className="flex items-center justify-center space-x-3 text-lg hover:text-purple-400 transition-colors">
                <Mail className="w-6 h-6" />
                <span>{EMAIL}</span>
              </a>
              <a href={`tel:${PHONE_LINK}`} className="flex items-center justify-center space-x-3 text-lg hover:text-purple-400 transition-colors">
                <Phone className="w-6 h-6" />
                <span>{PHONE_DISPLAY}</span>
              </a>
              <div className="flex items-center justify-center space-x-3 text-lg text-gray-300">
                <MapPin className="w-6 h-6" />
                <span>Casablanca, Maroc</span>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-purple-500/20">
              <p className="text-gray-400 mb-4">Retrouvez-moi sur :</p>
              <div className="flex justify-center space-x-6">
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors transform hover:scale-110">
                  <Github className="w-8 h-8" />
                </a>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors transform hover:scale-110">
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
          <p>© 2026 Salma EL KHALFI - Tous droits réservés</p>
          <p className="text-sm mt-2">Fait avec ❤️ et React</p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;