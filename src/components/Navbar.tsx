import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  Menu, 
  X, 
  Search, 
  ChevronDown, 
  Award, 
  Users, 
  TrendingUp, 
  Sparkles,
  ArrowRight,
  Star,
  Zap,
  Shield,
  Globe2
} from "lucide-react";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showCategories, setShowCategories] = useState(false);
  const navigate = useNavigate();

  // Detect scroll avec smooth transition
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
    setShowCategories(false);
  }, [navigate]);

  const categories = [
    { 
      name: "Mathématiques", 
      icon: "📐", 
      count: "250+ tuteurs",
      gradient: "from-blue-500 to-cyan-500",
      popular: true
    },
    { 
      name: "Langues", 
      icon: "🌍", 
      count: "180+ tuteurs",
      gradient: "from-emerald-500 to-teal-500",
      popular: true
    },
    { 
      name: "Informatique", 
      icon: "💻", 
      count: "120+ tuteurs",
      gradient: "from-violet-500 to-purple-500",
      popular: false
    },
    { 
      name: "Sciences", 
      icon: "🔬", 
      count: "95+ tuteurs",
      gradient: "from-orange-500 to-red-500",
      popular: false
    },
  ];

  const quickLinks = [
    {
      title: "Étudiants d'élite",
      description: "Rejoignez +2500 étudiants",
      icon: Users,
      href: "/students",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      title: "Progression garantie",
      description: "Méthodologie éprouvée",
      icon: TrendingUp,
      href: "/methodology",
      gradient: "from-emerald-500 to-teal-500"
    }
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? "bg-white/95 backdrop-blur-xl shadow-xl shadow-slate-200/50 border-b border-slate-200" 
            : "bg-white/90 backdrop-blur-lg border-b border-slate-200/60"
        }`}
      >
        <div className="container mx-auto px-4 lg:px-6">
          <div className="flex h-20 lg:h-24 items-center justify-between">
            {/* Logo Ultra-Premium */}
            <Link 
              to="/" 
              className="flex items-center gap-3 lg:gap-4 group relative"
            >
              <div className="relative">
                {/* Glow Effect */}
                <div className="absolute -inset-2 bg-gradient-to-br from-blue-600 via-emerald-600 to-violet-600 rounded-2xl blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
                
                {/* Icon Container */}
                <div className="relative w-12 h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-blue-600 via-blue-600 to-emerald-600 rounded-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg shadow-blue-500/25">
                  <BookOpen className="h-6 w-6 lg:h-7 lg:w-7 text-white" strokeWidth={2.5} />
                  
                  {/* Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                {/* Verified Badge */}
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center border-2 border-white shadow-lg">
                  <Shield className="h-2.5 w-2.5 text-white" />
                </div>
              </div>
              
              <div className="flex flex-col">
                <span className="font-bold text-xl lg:text-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent tracking-tight">
                  TutorMatch
                </span>
                <span className="text-xs lg:text-sm text-slate-500 -mt-1 font-medium tracking-wide">
                  Excellence · Maroc
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-2">
              {/* Trouver un tuteur - Mega Menu */}
              <div 
                className="relative"
                onMouseEnter={() => setShowCategories(true)}
                onMouseLeave={() => setShowCategories(false)}
              >
                <button className="flex items-center gap-2 px-5 py-2.5 text-slate-700 hover:text-slate-900 font-semibold rounded-xl hover:bg-slate-50 transition-all group relative">
                  <Search className="h-4 w-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
                  Trouver un tuteur
                  <ChevronDown className={`h-4 w-4 transition-all duration-300 ${showCategories ? 'rotate-180 text-blue-600' : 'text-slate-400'}`} />
                  
                  {/* Active Indicator */}
                  <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-emerald-600 transform origin-center transition-transform duration-300 ${showCategories ? 'scale-x-100' : 'scale-x-0'}`}></div>
                </button>

                {/* Mega Menu Premium Dropdown */}
                {showCategories && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[600px] animate-in fade-in slide-in-from-top-4 duration-300">
                    <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-slate-200/50 overflow-hidden">
                      {/* Header */}
                      <div className="bg-gradient-to-br from-slate-50 to-white p-6 border-b border-slate-100">
                        <div className="flex items-center gap-2 mb-2">
                          <Sparkles className="h-5 w-5 text-yellow-500" />
                          <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                            Catégories populaires
                          </span>
                        </div>
                        <p className="text-sm text-slate-500">
                          Trouvez le tuteur parfait dans votre domaine
                        </p>
                      </div>

                      {/* Categories Grid */}
                      <div className="p-6">
                        <div className="grid grid-cols-2 gap-3 mb-6">
                          {categories.map((category) => (
                            <button
                              key={category.name}
                              onClick={() => {
                                navigate(`/search?category=${encodeURIComponent(category.name)}`);
                                setShowCategories(false);
                              }}
                              className="group relative flex items-center gap-4 p-4 rounded-2xl hover:bg-gradient-to-br hover:from-slate-50 hover:to-slate-100 transition-all duration-300 border-2 border-transparent hover:border-slate-200"
                            >
                              {/* Category Icon */}
                              <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
                                {category.icon}
                              </div>
                              
                              {/* Category Info */}
                              <div className="flex-1 text-left">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                                    {category.name}
                                  </span>
                                  {category.popular && (
                                    <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0 text-xs px-1.5 py-0">
                                      Hot
                                    </Badge>
                                  )}
                                </div>
                                <div className="text-xs text-slate-500 font-medium">
                                  {category.count}
                                </div>
                              </div>

                              {/* Arrow */}
                              <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />

                              {/* Hover Gradient Border */}
                              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${category.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                            </button>
                          ))}
                        </div>

                        {/* Quick Links */}
                        <div className="grid grid-cols-2 gap-3 mb-4">
                          {quickLinks.map((link, index) => (
                            <Link
                              key={index}
                              to={link.href}
                              onClick={() => setShowCategories(false)}
                              className="group flex items-start gap-3 p-4 rounded-xl hover:bg-slate-50 transition-all border border-slate-100 hover:border-slate-200"
                            >
                              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${link.gradient} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                                <link.icon className="h-5 w-5 text-white" />
                              </div>
                              <div>
                                <div className="font-semibold text-sm text-slate-900 mb-0.5">
                                  {link.title}
                                </div>
                                <div className="text-xs text-slate-500">
                                  {link.description}
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>

                        {/* CTA Button */}
                        <button
                          onClick={() => {
                            navigate('/search');
                            setShowCategories(false);
                          }}
                          className="w-full group relative px-6 py-4 bg-gradient-to-r from-blue-600 via-blue-600 to-emerald-600 text-white rounded-2xl hover:shadow-xl hover:shadow-blue-500/25 transition-all font-semibold overflow-hidden"
                        >
                          <span className="relative z-10 flex items-center justify-center gap-2">
                            Voir tous les tuteurs
                            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                          </span>
                          
                          {/* Shine Effect */}
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Devenir tuteur */}
              <Link
                to="/become-tutor"
                className="flex items-center gap-2 px-5 py-2.5 text-slate-700 hover:text-slate-900 font-semibold rounded-xl hover:bg-slate-50 transition-all group"
              >
                <Award className="h-4 w-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
                Devenir tuteur
                <Badge className="bg-emerald-100 text-emerald-700 border-0 ml-1">
                  Nouveau
                </Badge>
              </Link>

              {/* À propos */}
              <Link
                to="/about"
                className="px-5 py-2.5 text-slate-700 hover:text-slate-900 font-semibold rounded-xl hover:bg-slate-50 transition-all"
              >
                À propos
              </Link>

              {/* Tarifs */}
              <Link
                to="/pricing"
                className="px-5 py-2.5 text-slate-700 hover:text-slate-900 font-semibold rounded-xl hover:bg-slate-50 transition-all"
              >
                Tarifs
              </Link>
            </div>

            {/* Desktop Auth Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <Button 
                variant="ghost" 
                className="font-semibold hover:bg-slate-100 px-6 rounded-xl"
                onClick={() => navigate('/login')}
              >
                Connexion
              </Button>
              <Button 
                className="relative bg-gradient-to-r from-blue-600 via-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/40 transition-all font-semibold px-8 rounded-xl group overflow-hidden"
                onClick={() => navigate('/register')}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Inscription
                  <Sparkles className="h-4 w-4" />
                </span>
                
                {/* Animated Shine */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2.5 hover:bg-slate-100 rounded-xl transition-all active:scale-95"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6 text-slate-700" strokeWidth={2.5} />
              ) : (
                <Menu className="h-6 w-6 text-slate-700" strokeWidth={2.5} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Premium */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white/98 backdrop-blur-xl animate-in slide-in-from-top duration-300">
            <div className="container mx-auto px-4 py-6 space-y-6 max-h-[calc(100vh-5rem)] overflow-y-auto">
              {/* Search CTA Mobile */}
              <button
                onClick={() => {
                  navigate('/search');
                  setIsMenuOpen(false);
                }}
                className="w-full group relative flex items-center gap-4 p-4 bg-gradient-to-br from-blue-50 to-emerald-50 rounded-2xl border-2 border-blue-100 hover:border-blue-200 transition-all"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25">
                  <Search className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <div className="font-bold text-slate-900 mb-0.5">
                    Trouver un tuteur
                  </div>
                  <div className="text-sm text-slate-600">
                    500+ tuteurs certifiés
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-blue-600 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Categories Mobile */}
              <div>
                <div className="flex items-center gap-2 mb-4 px-2">
                  <Sparkles className="h-4 w-4 text-yellow-500" />
                  <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Catégories populaires
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {categories.map((category) => (
                    <button
                      key={category.name}
                      onClick={() => {
                        navigate(`/search?category=${encodeURIComponent(category.name)}`);
                        setIsMenuOpen(false);
                      }}
                      className="group relative flex flex-col items-center gap-3 p-4 bg-white rounded-2xl border-2 border-slate-100 hover:border-slate-200 transition-all active:scale-95"
                    >
                      <div className="w-14 h-14 rounded-xl bg-slate-50 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                        {category.icon}
                      </div>
                      <div className="text-center">
                        <div className="font-bold text-sm text-slate-900 mb-1 flex items-center justify-center gap-1">
                          {category.name}
                          {category.popular && (
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          )}
                        </div>
                        <div className="text-xs text-slate-500">
                          {category.count}
                        </div>
                      </div>

                      {/* Gradient Overlay */}
                      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-5 transition-opacity`}></div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Navigation Links Mobile */}
              <div className="space-y-2">
                <Link
                  to="/become-tutor"
                  className="flex items-center gap-4 px-4 py-4 text-slate-700 hover:bg-slate-50 rounded-2xl transition-all font-semibold group border-2 border-transparent hover:border-slate-100"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Award className="h-5 w-5 text-emerald-600" />
                  </div>
                  <span className="flex-1">Devenir tuteur</span>
                  <Badge className="bg-emerald-100 text-emerald-700 border-0">
                    Nouveau
                  </Badge>
                </Link>

                <Link
                  to="/about"
                  className="block px-4 py-4 text-slate-700 hover:bg-slate-50 rounded-2xl transition-all font-semibold border-2 border-transparent hover:border-slate-100"
                  onClick={() => setIsMenuOpen(false)}
                >
                  À propos
                </Link>

                <Link
                  to="/pricing"
                  className="block px-4 py-4 text-slate-700 hover:bg-slate-50 rounded-2xl transition-all font-semibold border-2 border-transparent hover:border-slate-100"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Tarifs
                </Link>
              </div>

              {/* Mobile Auth Buttons */}
              <div className="space-y-3 pt-4 border-t border-slate-200">
                <Button 
                  variant="outline" 
                  className="w-full h-14 font-semibold border-2 border-slate-200 hover:border-slate-300 rounded-2xl text-base"
                  onClick={() => {
                    navigate('/login');
                    setIsMenuOpen(false);
                  }}
                >
                  Connexion
                </Button>
                <Button 
                  className="w-full h-14 bg-gradient-to-r from-blue-600 via-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white font-semibold rounded-2xl shadow-lg shadow-blue-500/25 text-base group relative overflow-hidden"
                  onClick={() => {
                    navigate('/register');
                    setIsMenuOpen(false);
                  }}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Inscription gratuite
                    <Sparkles className="h-5 w-5" />
                  </span>
                  
                  {/* Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent translate-x-[-100%] group-active:translate-x-[100%] transition-transform duration-700"></div>
                </Button>
              </div>

              {/* Trust Indicators Mobile */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-200">
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <Shield className="h-4 w-4 text-emerald-600" />
                  <span className="font-medium">Paiement sécurisé</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <Star className="h-4 w-4 text-yellow-500" />
                  <span className="font-medium">98% satisfaction</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Spacer pour éviter que le contenu soit caché sous la navbar */}
      <div className="h-20 lg:h-24"></div>
    </>
  );
};

export default Navbar;