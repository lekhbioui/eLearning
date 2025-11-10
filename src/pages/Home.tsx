import { useState, useEffect } from "react";
import { Search, Star, Shield, Clock, Award, BookOpen, Code, Languages, Beaker, CheckCircle, ArrowRight, Users, TrendingUp, Sparkles, Quote, Zap, Target, BarChart3, Globe2, Video, Calendar, CreditCard, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const navigate = useNavigate();

  const categories = [
    { 
      icon: BookOpen, 
      name: "Mathématiques", 
      gradient: "from-blue-500 via-blue-600 to-cyan-600",
      glowColor: "rgba(59, 130, 246, 0.5)",
      subjects: ["Algèbre", "Géométrie", "Analyse"],
      tutors: 250,
      rating: 4.9
    },
    { 
      icon: Languages, 
      name: "Langues", 
      gradient: "from-emerald-500 via-emerald-600 to-teal-600",
      glowColor: "rgba(16, 185, 129, 0.5)",
      subjects: ["Anglais", "Français", "Arabe"],
      tutors: 180,
      rating: 4.8
    },
    { 
      icon: Code, 
      name: "Informatique", 
      gradient: "from-violet-500 via-violet-600 to-purple-600",
      glowColor: "rgba(139, 92, 246, 0.5)",
      subjects: ["Python", "Web", "Data Science"],
      tutors: 120,
      rating: 4.9
    },
    { 
      icon: Beaker, 
      name: "Sciences", 
      gradient: "from-orange-500 via-red-500 to-pink-600",
      glowColor: "rgba(249, 115, 22, 0.5)",
      subjects: ["Physique", "Chimie", "SVT"],
      tutors: 95,
      rating: 4.7
    },
  ];

  const features = [
    {
      icon: Shield,
      title: "Certification garantie",
      description: "Tous nos tuteurs sont diplômés et rigoureusement sélectionnés",
      benefits: ["Diplômes vérifiés", "Expérience validée", "Évaluation continue"],
      gradient: "from-blue-50 to-cyan-50",
      iconColor: "text-blue-600",
      iconBg: "bg-blue-100"
    },
    {
      icon: Zap,
      title: "Apprentissage accéléré",
      description: "Méthodes pédagogiques innovantes pour des résultats rapides",
      benefits: ["Méthodologie éprouvée", "Progression mesurable", "Résultats garantis"],
      gradient: "from-violet-50 to-purple-50",
      iconColor: "text-violet-600",
      iconBg: "bg-violet-100"
    },
    {
      icon: Video,
      title: "Cours en ligne HD",
      description: "Plateforme vidéo haute qualité avec tableau interactif",
      benefits: ["Visio HD", "Partage d'écran", "Enregistrement disponible"],
      gradient: "from-emerald-50 to-teal-50",
      iconColor: "text-emerald-600",
      iconBg: "bg-emerald-100"
    },
    {
      icon: Target,
      title: "Suivi personnalisé",
      description: "Un accompagnement sur-mesure adapté à vos objectifs",
      benefits: ["Plan personnalisé", "Rapports détaillés", "Coach dédié"],
      gradient: "from-orange-50 to-red-50",
      iconColor: "text-orange-600",
      iconBg: "bg-orange-100"
    },
  ];

  const testimonials = [
    {
      name: "Amina Benjelloun",
      role: "Étudiante en CPGE",
      location: "Casablanca",
      rating: 5,
      comment: "TutorMatch a transformé ma préparation aux concours. Mon tuteur en mathématiques m'a donné les méthodes qui font la différence. Résultat : admise à CentraleSupélec !",
      avatar: "AB",
      course: "Mathématiques - Prépa",
      gradient: "from-blue-600 to-cyan-600",
      image: "https://api.dicebear.com/7.x/initials/svg?seed=AB&backgroundColor=3b82f6"
    },
    {
      name: "Youssef Alami",
      role: "Professionnel en reconversion",
      location: "Rabat",
      rating: 5,
      comment: "Interface intuitive, tuteurs hautement qualifiés. J'ai appris Python en 3 mois et décroché un poste de Data Analyst. Un investissement qui a changé ma carrière.",
      avatar: "YA",
      course: "Python & Data Science",
      gradient: "from-violet-600 to-purple-600",
      image: "https://api.dicebear.com/7.x/initials/svg?seed=YA&backgroundColor=8b5cf6"
    },
    {
      name: "Sara Tazi",
      role: "Lycéenne",
      location: "Marrakech",
      rating: 5,
      comment: "Grâce à TutorMatch, je suis passée de 12 à 18 de moyenne en physique-chimie. Les cours en visio sont aussi efficaces qu'en présentiel. Je recommande à 200% !",
      avatar: "ST",
      course: "Physique-Chimie",
      gradient: "from-orange-600 to-red-600",
      image: "https://api.dicebear.com/7.x/initials/svg?seed=ST&backgroundColor=f97316"
    },
  ];

  const stats = [
    { number: "2,500+", label: "Étudiants actifs", icon: Users, gradient: "from-blue-600 to-cyan-600" },
    { number: "500+", label: "Tuteurs certifiés", icon: Award, gradient: "from-violet-600 to-purple-600" },
    { number: "98%", label: "Satisfaction client", icon: Star, gradient: "from-emerald-600 to-teal-600" },
    { number: "15k+", label: "Heures de cours", icon: Clock, gradient: "from-orange-600 to-red-600" },
  ];

  const howItWorks = [
    {
      step: "01",
      title: "Trouvez votre tuteur",
      description: "Parcourez les profils, consultez les avis et choisissez le tuteur qui correspond à vos besoins",
      icon: Search,
      gradient: "from-blue-600 to-cyan-600"
    },
    {
      step: "02",
      title: "Réservez votre cours",
      description: "Sélectionnez l'horaire qui vous convient et réservez en quelques clics de manière sécurisée",
      icon: Calendar,
      gradient: "from-violet-600 to-purple-600"
    },
    {
      step: "03",
      title: "Apprenez et progressez",
      description: "Suivez vos cours en ligne, accédez aux ressources et atteignez vos objectifs académiques",
      icon: TrendingUp,
      gradient: "from-emerald-600 to-teal-600"
    },
  ];

  const trustIndicators = [
    { icon: Shield, text: "Paiement sécurisé SSL" },
    { icon: Award, text: "Certifié ISO 9001" },
    { icon: Headphones, text: "Support 24/7" },
    { icon: CheckCircle, text: "Satisfait ou remboursé" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate("/search");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      
      {/* Hero Section - Ultra Premium avec Glassmorphism */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        {/* Animated Background Orbs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-40 left-1/2 w-80 h-80 bg-violet-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        {/* Subtle Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        ></div>

        <div className="container mx-auto px-4 py-20 md:py-28 lg:py-36 relative">
          <div className="max-w-6xl mx-auto">
            {/* Premium Trust Badge */}
            <div className="flex justify-center mb-10 animate-fade-in">
              <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full px-6 py-3 shadow-2xl hover:bg-white/15 transition-all duration-300 group">
                <div className="relative">
                  <Sparkles className="h-4 w-4 text-yellow-400 animate-pulse" />
                  <div className="absolute inset-0 bg-yellow-400 blur-md opacity-50"></div>
                </div>
                <span className="text-sm font-semibold text-white tracking-wide">
                  Plateforme n°1 au Maroc
                </span>
                <div className="h-4 w-px bg-white/30"></div>
                <span className="text-sm text-slate-300">+2500 étudiants actifs</span>
                <Badge className="bg-emerald-500 text-white border-0 ml-1 shadow-lg shadow-emerald-500/50">
                  Vérifié
                </Badge>
              </div>
            </div>

            {/* Main Headline avec animation */}
            <div className="text-center space-y-8 mb-14">
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.1] tracking-tight">
                <span className="block text-white mb-3 animate-fade-in-up">
                  L'excellence en
                </span>
                <span className="block bg-gradient-to-r from-blue-400 via-emerald-400 to-violet-400 bg-clip-text text-transparent animate-fade-in-up animation-delay-200 relative">
                  enseignement privé
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 via-emerald-400 to-violet-400 blur-2xl opacity-20"></div>
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl lg:text-3xl text-slate-300 max-w-4xl mx-auto leading-relaxed font-light animate-fade-in-up animation-delay-400">
                Connectez-vous avec les <span className="text-white font-semibold">meilleurs tuteurs</span> du Maroc. 
                <br className="hidden md:block" />
                Apprenez à votre rythme, progressez rapidement, <span className="text-emerald-400 font-semibold">réussissez brillamment</span>.
              </p>
            </div>

            {/* Premium Search Bar avec Glassmorphism */}
            <div className="max-w-4xl mx-auto mb-12 animate-fade-in-up animation-delay-600">
              <div className="relative group">
                {/* Glow Effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-emerald-600 to-violet-600 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition duration-500 animate-pulse-slow"></div>
                
                <div className="relative flex flex-col sm:flex-row gap-3 bg-white/95 backdrop-blur-xl rounded-3xl p-3 shadow-2xl border border-white/20">
                  <div className="relative flex-1">
                    <div className="absolute left-6 top-1/2 -translate-y-1/2">
                      <Search className="h-6 w-6 text-slate-400" />
                    </div>
                    <Input
                      placeholder="Rechercher une matière, un niveau, un tuteur..."
                      className="pl-16 pr-6 h-16 text-lg border-0 focus-visible:ring-2 focus-visible:ring-blue-500/20 bg-transparent placeholder:text-slate-400 font-medium rounded-2xl"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    />
                  </div>
                  <Button 
                    size="lg" 
                    className="h-16 px-10 text-lg font-semibold bg-gradient-to-r from-blue-600 via-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 rounded-2xl shadow-xl shadow-blue-500/25 hover:shadow-2xl hover:shadow-blue-500/40 transition-all duration-300 hover:scale-[1.02] group border-0"
                    onClick={handleSearch}
                  >
                    Rechercher
                    <ArrowRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </div>
              </div>

              {/* Popular Searches */}
              <div className="flex flex-wrap gap-3 justify-center mt-8 items-center">
                <span className="text-sm text-slate-400 font-medium">Populaire:</span>
                {["Bac Sciences", "CPGE", "IELTS", "Python", "Comptabilité"].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => {
                      setSearchQuery(tag);
                      navigate(`/search?q=${encodeURIComponent(tag)}`);
                    }}
                    className="px-5 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm font-medium text-white hover:bg-white/20 hover:border-white/30 hover:scale-105 transition-all duration-300 hover:shadow-lg"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 animate-fade-in-up animation-delay-800">
              {trustIndicators.map((indicator, index) => (
                <div key={index} className="flex items-center gap-2.5 text-slate-300 group cursor-default">
                  <div className="p-1.5 rounded-lg bg-white/10 backdrop-blur-sm group-hover:bg-white/20 transition-all">
                    <indicator.icon className="h-4 w-4 text-emerald-400" />
                  </div>
                  <span className="text-sm font-medium">{indicator.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Stats Section - Redesigné */}
      <section className="py-20 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 max-w-6xl mx-auto">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="group text-center cursor-default"
              >
                <div className="relative inline-flex items-center justify-center mb-6">
                  {/* Glow Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${stat.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`}></div>
                  
                  {/* Icon Container */}
                  <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                    <stat.icon className="h-8 w-8 text-white" />
                  </div>
                </div>
                
                <div className={`text-5xl md:text-6xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-3 group-hover:scale-105 transition-transform duration-300`}>
                  {stat.number}
                </div>
                
                <div className="text-slate-600 font-semibold text-lg">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - Nouveau */}
      <section className="py-24 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-100 rounded-full blur-3xl opacity-30"></div>

        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <Badge className="mb-6 bg-blue-100 text-blue-700 border-0 px-4 py-2 text-sm font-semibold">
              PROCESSUS SIMPLE
            </Badge>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent">
              Comment ça marche ?
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed">
              Trois étapes simples pour commencer votre parcours d'apprentissage
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 lg:gap-12 relative">
              {/* Connection Lines */}
              <div className="hidden md:block absolute top-20 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-blue-200 via-violet-200 to-emerald-200"></div>

              {howItWorks.map((step, index) => (
                <div 
                  key={index}
                  className="relative group"
                >
                  {/* Card */}
                  <Card className="relative overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 h-full bg-white">
                    {/* Top Gradient Bar */}
                    <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${step.gradient}`}></div>
                    
                    <div className="p-8 lg:p-10">
                      {/* Step Number */}
                      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${step.gradient} mb-6 relative group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                        <span className="text-2xl font-bold text-white">{step.step}</span>
                        
                        {/* Glow */}
                        <div className={`absolute inset-0 bg-gradient-to-r ${step.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500`}></div>
                      </div>

                      {/* Icon */}
                      <div className="mb-6">
                        <step.icon className="h-12 w-12 text-slate-300" />
                      </div>
                      
                      {/* Title */}
                      <h3 className="text-2xl font-bold mb-4 text-slate-900">
                        {step.title}
                      </h3>
                      
                      {/* Description */}
                      <p className="text-slate-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    {/* Decorative Corner */}
                    <div className={`absolute -bottom-8 -right-8 w-24 h-24 bg-gradient-to-br ${step.gradient} rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section - Amélioré */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <Badge className="mb-6 bg-violet-100 text-violet-700 border-0 px-4 py-2 text-sm font-semibold">
              NOS DOMAINES
            </Badge>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent">
              Explorez nos expertises
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed">
              Des tuteurs certifiés dans chaque discipline pour vous accompagner vers l'excellence
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-7xl mx-auto">
            {categories.map((category, index) => (
              <Card
                key={index}
                className="group relative overflow-hidden border-2 border-slate-100 hover:border-transparent cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl bg-white"
                onClick={() => navigate(`/search?category=${encodeURIComponent(category.name)}`)}
              >
                {/* Gradient Overlay on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-100 transition-all duration-500`}></div>
                
                {/* Glow Effect */}
                <div 
                  className="absolute -inset-0.5 rounded-xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                  style={{ background: `linear-gradient(to bottom right, ${category.glowColor}, transparent)` }}
                ></div>
                
                {/* Content */}
                <div className="relative p-8 h-full flex flex-col">
                  {/* Icon with Enhanced Design */}
                  <div className="mb-6">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${category.gradient} shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 relative`}>
                      <category.icon className="h-8 w-8 text-white relative z-10" />
                      <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} rounded-2xl blur-md opacity-50`}></div>
                    </div>
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-2xl font-bold mb-4 text-slate-900 group-hover:text-white transition-colors duration-300">
                    {category.name}
                  </h3>
                  
                  {/* Subjects */}
                  <div className="space-y-2.5 mb-6 flex-grow">
                    {category.subjects.map((subject, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-400 group-hover:bg-white/80 transition-colors"></div>
                        <span className="text-sm font-medium text-slate-600 group-hover:text-white/90 transition-colors">
                          {subject}
                        </span>
                      </div>
                    ))}
                  </div>
                  
                  {/* Footer Stats */}
                  <div className="pt-6 border-t border-slate-200 group-hover:border-white/20 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-semibold text-slate-700 group-hover:text-white transition-colors">
                        {category.tutors}+ tuteurs
                      </span>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-semibold text-slate-700 group-hover:text-white transition-colors">
                          {category.rating}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-500 group-hover:text-white/70 transition-colors">
                        Voir les tuteurs
                      </span>
                      <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-all"></div>
                <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-all"></div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section - Cards Premium */}
      <section className="py-24 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-violet-100 rounded-full blur-3xl opacity-40"></div>
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-40"></div>

        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <Badge className="mb-6 bg-emerald-100 text-emerald-700 border-0 px-4 py-2 text-sm font-semibold">
              POURQUOI TUTORMATCH
            </Badge>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent">
              Une expérience d'apprentissage incomparable
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed">
              Nous avons pensé chaque détail pour maximiser votre réussite
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 lg:gap-10 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <Card 
                key={index}
                className="group relative overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-white"
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                
                <div className="relative p-10 lg:p-12">
                  {/* Icon avec Design Premium */}
                  <div className="mb-8">
                    <div className={`inline-flex items-center justify-center w-20 h-20 rounded-3xl ${feature.iconBg} group-hover:scale-110 transition-all duration-500 shadow-lg relative`}>
                      <feature.icon className={`h-10 w-10 ${feature.iconColor} relative z-10`} />
                      
                      {/* Glow */}
                      <div className={`absolute inset-0 ${feature.iconBg} rounded-3xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500`}></div>
                    </div>
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-3xl font-bold mb-5 text-slate-900">
                    {feature.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                    {feature.description}
                  </p>
                  
                  {/* Benefits List */}
                  <div className="space-y-4">
                    {feature.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-start gap-3.5 group/item">
                        <div className="mt-0.5">
                          <CheckCircle className="h-6 w-6 text-emerald-600 group-hover/item:scale-110 transition-transform" />
                        </div>
                        <span className="text-slate-700 font-medium leading-relaxed">
                          {benefit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Gradient Bar */}
                <div className={`absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r ${feature.iconColor.replace('text-', 'from-')} to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}></div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section - Carousel Premium */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <Badge className="mb-6 bg-orange-100 text-orange-700 border-0 px-4 py-2 text-sm font-semibold">
              TÉMOIGNAGES
            </Badge>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent">
              Ils ont réussi avec nous
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed">
              Des histoires de réussite qui inspirent
            </p>
          </div>
          
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card 
                  key={index}
                  className={`relative overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 group ${
                    index === activeTestimonial ? 'ring-2 ring-blue-500 scale-105' : ''
                  }`}
                >
                  {/* Top Gradient Bar */}
                  <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${testimonial.gradient}`}></div>
                  
                  <div className="p-8 lg:p-10">
                    {/* Quote Icon avec Style */}
                    <div className="mb-6 relative">
                      <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${testimonial.gradient} opacity-10`}>
                        <Quote className="h-7 w-7 text-slate-700" />
                      </div>
                    </div>

                    {/* Rating Stars */}
                    <div className="flex items-center gap-1 mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    
                    {/* Comment */}
                    <p className="text-slate-700 mb-8 leading-relaxed text-lg font-medium">
                      "{testimonial.comment}"
                    </p>
                    
                    {/* Author Info */}
                    <div className="flex items-center gap-4 pt-6 border-t border-slate-100">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center text-white font-bold text-xl shadow-lg flex-shrink-0`}>
                        {testimonial.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-slate-900 text-lg mb-1">
                          {testimonial.name}
                        </p>
                        <p className="text-sm text-slate-600 font-medium mb-1">
                          {testimonial.role}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <Globe2 className="h-3.5 w-3.5" />
                          <span>{testimonial.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Course Badge */}
                    <div className="mt-6">
                      <Badge className={`bg-gradient-to-r ${testimonial.gradient} text-white border-0 px-3 py-1.5 text-xs font-semibold`}>
                        {testimonial.course}
                      </Badge>
                    </div>
                  </div>

                  {/* Decorative Glow */}
                  <div className={`absolute -bottom-16 -right-16 w-32 h-32 bg-gradient-to-br ${testimonial.gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
                </Card>
              ))}
            </div>

            {/* Carousel Indicators */}
            <div className="flex justify-center gap-3 mt-12">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    index === activeTestimonial 
                      ? 'w-12 bg-gradient-to-r from-blue-600 to-emerald-600' 
                      : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                  }`}
                  aria-label={`Témoignage ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Ultra Premium */}
      <section className="relative py-32 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900"></div>
        
        {/* Animated Orbs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-emerald-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-violet-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
        </div>

        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
            backgroundSize: '50px 50px'
          }}
        ></div>

        <div className="container mx-auto px-4 relative">
          <div className="max-w-5xl mx-auto text-center space-y-10">
            {/* Premium Badge */}
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-xl border border-yellow-500/30 rounded-full px-8 py-4 shadow-2xl">
              <Sparkles className="h-5 w-5 text-yellow-400 animate-pulse" />
              <span className="text-base font-bold text-yellow-400 tracking-wide">
                OFFRE EXCEPTIONNELLE
              </span>
              <Badge className="bg-yellow-500 text-slate-900 border-0 font-bold shadow-lg">
                -50% 1er cours
              </Badge>
            </div>

            {/* Main Headline */}
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
              Prêt à transformer
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-emerald-400 to-violet-400 bg-clip-text text-transparent">
                votre apprentissage ?
              </span>
            </h2>
            
            <p className="text-xl md:text-2xl lg:text-3xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light">
              Rejoignez <span className="text-white font-semibold">+2500 étudiants</span> qui excellent déjà avec TutorMatch
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-5 justify-center pt-10">
              <Button
                size="lg"
                className="h-20 px-12 text-xl font-bold bg-white text-slate-900 hover:bg-slate-100 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 group border-0"
                onClick={() => navigate("/search")}
              >
                Commencer gratuitement
                <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform duration-300" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-20 px-12 text-xl font-bold bg-white/10 backdrop-blur-xl border-2 border-white/30 text-white hover:bg-white/20 hover:border-white/50 rounded-2xl transition-all duration-300 hover:scale-105"
                onClick={() => navigate("/become-tutor")}
              >
                Devenir tuteur
              </Button>
            </div>

            {/* Trust Elements */}
            <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12 pt-12 border-t border-white/10">
              {[
                { icon: Shield, text: "Paiement sécurisé" },
                { icon: CheckCircle, text: "Sans engagement" },
                { icon: Award, text: "Satisfait ou remboursé" },
                { icon: Headphones, text: "Support prioritaire" }
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3 group cursor-default">
                  <div className="p-2.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 group-hover:bg-white/20 group-hover:scale-110 transition-all">
                    <item.icon className="h-5 w-5 text-emerald-400" />
                  </div>
                  <span className="text-slate-300 font-semibold text-base">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(20px, -50px) scale(1.1);
          }
          50% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          75% {
            transform: translate(50px, 50px) scale(1.05);
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.5;
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out;
        }

        .animation-delay-200 {
          animation-delay: 200ms;
        }

        .animation-delay-400 {
          animation-delay: 400ms;
        }

        .animation-delay-600 {
          animation-delay: 600ms;
        }

        .animation-delay-800 {
          animation-delay: 800ms;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Home;