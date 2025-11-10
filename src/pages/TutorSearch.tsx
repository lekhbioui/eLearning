import { useState } from "react";
import { Search, MapPin, Star, Video, User, Filter, X, ChevronDown, Award, Clock, BookOpen, TrendingUp, CheckCircle, SlidersHorizontal, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { useNavigate, useSearchParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const TutorSearch = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
  const [priceRange, setPriceRange] = useState([150, 500]);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [selectedFormats, setSelectedFormats] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("recommended");

  const tutors = [
    {
      id: 1,
      name: "Amina El Fassi",
      subject: "Mathématiques",
      specialties: ["Algèbre", "Analyse", "Géométrie"],
      level: "CPGE & Université",
      rating: 4.9,
      reviews: 127,
      price: 350,
      location: "Casablanca",
      online: true,
      inPerson: true,
      verified: true,
      experience: "8 ans",
      students: 150,
      responseTime: "< 2h",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amina",
      certifications: ["Agrégée", "Doctorante"],
      languages: ["Français", "Arabe", "Anglais"],
    },
    {
      id: 2,
      name: "Youssef Benjelloun",
      subject: "Physique-Chimie",
      specialties: ["Mécanique", "Thermodynamique", "Chimie organique"],
      level: "Lycée & CPGE",
      rating: 5.0,
      reviews: 203,
      price: 400,
      location: "Rabat",
      online: true,
      inPerson: true,
      verified: true,
      experience: "10 ans",
      students: 220,
      responseTime: "< 1h",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Youssef",
      certifications: ["Ingénieur", "Prof certifié"],
      languages: ["Français", "Arabe"],
    },
    {
      id: 3,
      name: "Sara Tazi",
      subject: "Anglais",
      specialties: ["IELTS", "TOEFL", "Business English"],
      level: "Tous niveaux",
      rating: 4.8,
      reviews: 156,
      price: 280,
      location: "Marrakech",
      online: true,
      inPerson: false,
      verified: true,
      experience: "6 ans",
      students: 180,
      responseTime: "< 3h",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sara",
      certifications: ["TESOL", "Cambridge C2"],
      languages: ["Anglais", "Français", "Arabe"],
    },
    {
      id: 4,
      name: "Mehdi Alaoui",
      subject: "Informatique",
      specialties: ["Python", "Web Dev", "Data Science"],
      level: "Université & Pro",
      rating: 4.9,
      reviews: 142,
      price: 450,
      location: "Casablanca",
      online: true,
      inPerson: true,
      verified: true,
      experience: "7 ans",
      students: 165,
      responseTime: "< 2h",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mehdi",
      certifications: ["Ingénieur", "AWS Certified"],
      languages: ["Français", "Anglais"],
    },
    {
      id: 5,
      name: "Salma Chraibi",
      subject: "Français",
      specialties: ["Littérature", "Grammaire", "Prépa concours"],
      level: "Collège & Lycée",
      rating: 5.0,
      reviews: 189,
      price: 300,
      location: "Fès",
      online: true,
      inPerson: true,
      verified: true,
      experience: "9 ans",
      students: 200,
      responseTime: "< 1h",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Salma",
      certifications: ["Agrégée", "Master Lettres"],
      languages: ["Français", "Arabe"],
    },
    {
      id: 6,
      name: "Omar Benkirane",
      subject: "Économie",
      specialties: ["Micro", "Macro", "Comptabilité"],
      level: "Lycée & Université",
      rating: 4.7,
      reviews: 98,
      price: 320,
      location: "Tanger",
      online: true,
      inPerson: false,
      verified: true,
      experience: "5 ans",
      students: 120,
      responseTime: "< 4h",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Omar",
      certifications: ["Expert-comptable", "MBA"],
      languages: ["Français", "Arabe", "Anglais"],
    },
  ];

  const subjects = [
    "Mathématiques",
    "Physique-Chimie",
    "Anglais",
    "Français",
    "Arabe",
    "Informatique",
    "Économie",
    "SVT",
  ];

  const levels = [
    "Primaire",
    "Collège",
    "Lycée",
    "CPGE",
    "Université",
    "Professionnel",
  ];

  const sortOptions = [
    { value: "recommended", label: "Recommandés" },
    { value: "rating", label: "Mieux notés" },
    { value: "price-asc", label: "Prix croissant" },
    { value: "price-desc", label: "Prix décroissant" },
    { value: "reviews", label: "Plus d'avis" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 to-white">
      <Navbar />
      
      {/* Hero Search Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl"></div>
        </div>

        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        ></div>

        <div className="container mx-auto px-4 py-16 relative">
          <div className="max-w-4xl mx-auto text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Trouvez votre tuteur idéal
            </h1>
            <p className="text-xl text-slate-300">
              {tutors.length} experts certifiés à votre service
            </p>
          </div>

          {/* Premium Search Bar */}
          <div className="max-w-4xl mx-auto">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-emerald-600 to-violet-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition"></div>
              <div className="relative flex flex-col sm:flex-row gap-3 bg-white rounded-2xl p-2 shadow-2xl">
                <div className="relative flex-1">
                  <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <Input
                    placeholder="Quelle matière recherchez-vous ?"
                    className="pl-14 h-14 text-lg border-0 focus-visible:ring-0 bg-transparent"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Button 
                  size="lg" 
                  className="h-14 px-8 text-lg bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 rounded-xl"
                >
                  Rechercher
                </Button>
              </div>
            </div>

            {/* Popular Subjects */}
            <div className="flex flex-wrap gap-2 justify-center mt-6">
              <span className="text-sm text-slate-400">Populaire:</span>
              {subjects.slice(0, 6).map((subject) => (
                <button
                  key={subject}
                  onClick={() => setSearchQuery(subject)}
                  className="px-4 py-1.5 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-sm text-white hover:bg-white/10 hover:border-white/20 transition-all"
                >
                  {subject}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Filters Sidebar */}
          <aside className="hidden lg:block lg:w-80 space-y-6">
            <Card className="p-6 border-2 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-xl flex items-center gap-2">
                  <SlidersHorizontal className="h-5 w-5 text-blue-600" />
                  Filtres
                </h3>
                <Button variant="ghost" size="sm" className="text-blue-600">
                  Réinitialiser
                </Button>
              </div>
              
              {/* Price Range */}
              <div className="space-y-4 mb-8 pb-8 border-b">
                <label className="text-sm font-semibold flex items-center justify-between">
                  <span>Prix horaire</span>
                  <span className="text-blue-600 font-bold">
                    {priceRange[0]} - {priceRange[1]} DH
                  </span>
                </label>
                <Slider
                  min={100}
                  max={600}
                  step={50}
                  value={priceRange}
                  onValueChange={setPriceRange}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-slate-500">
                  <span>100 DH</span>
                  <span>600 DH</span>
                </div>
              </div>

              {/* Level */}
              <div className="space-y-4 mb-8 pb-8 border-b">
                <label className="text-sm font-semibold flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-emerald-600" />
                  Niveau
                </label>
                <div className="space-y-3">
                  {levels.map((level) => (
                    <div key={level} className="flex items-center space-x-3 group">
                      <Checkbox 
                        id={level}
                        className="border-2 data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-blue-600 data-[state=checked]:to-emerald-600"
                      />
                      <label
                        htmlFor={level}
                        className="text-sm cursor-pointer group-hover:text-blue-600 transition-colors flex-1"
                      >
                        {level}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Format */}
              <div className="space-y-4 mb-8 pb-8 border-b">
                <label className="text-sm font-semibold flex items-center gap-2">
                  <Video className="h-4 w-4 text-violet-600" />
                  Format de cours
                </label>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 group">
                    <Checkbox 
                      id="online"
                      className="border-2 data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-blue-600 data-[state=checked]:to-emerald-600"
                    />
                    <label htmlFor="online" className="text-sm cursor-pointer group-hover:text-blue-600 transition-colors flex-1">
                      En ligne
                    </label>
                  </div>
                  <div className="flex items-center space-x-3 group">
                    <Checkbox 
                      id="inperson"
                      className="border-2 data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-blue-600 data-[state=checked]:to-emerald-600"
                    />
                    <label htmlFor="inperson" className="text-sm cursor-pointer group-hover:text-blue-600 transition-colors flex-1">
                      En présentiel
                    </label>
                  </div>
                </div>
              </div>

              {/* Verification */}
              <div className="space-y-4">
                <label className="text-sm font-semibold flex items-center gap-2">
                  <Award className="h-4 w-4 text-orange-600" />
                  Certification
                </label>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 group">
                    <Checkbox 
                      id="verified"
                      className="border-2 data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-blue-600 data-[state=checked]:to-emerald-600"
                    />
                    <label htmlFor="verified" className="text-sm cursor-pointer group-hover:text-blue-600 transition-colors flex-1">
                      Profils vérifiés uniquement
                    </label>
                  </div>
                </div>
              </div>
            </Card>

            {/* Help Card */}
            <Card className="p-6 bg-gradient-to-br from-blue-50 to-emerald-50 border-2 border-blue-100">
              <div className="text-center space-y-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-xl flex items-center justify-center mx-auto">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <h4 className="font-bold text-slate-900">Besoin d'aide ?</h4>
                <p className="text-sm text-slate-600">
                  Notre équipe vous aide à trouver le tuteur parfait
                </p>
                <Button className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700">
                  Contacter le support
                </Button>
              </div>
            </Card>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Mobile Filter Button */}
            <div className="lg:hidden mb-6">
              <Button
                variant="outline"
                className="w-full h-12 border-2"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter className="h-4 w-4 mr-2" />
                Filtres et tri
                <ChevronDown className={`ml-auto h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </Button>
            </div>

            {/* Header with Sort */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  {tutors.length} tuteurs disponibles
                </h2>
                <p className="text-slate-600">
                  Trouvez l'expert parfait pour vos besoins
                </p>
              </div>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-2">
                <label className="text-sm text-slate-600 whitespace-nowrap">Trier par:</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border-2 border-slate-200 rounded-lg font-medium focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Tutors Grid */}
            <div className="space-y-6">
              {tutors.map((tutor, index) => (
                <Card
                  key={tutor.id}
                  className="group relative overflow-hidden border-2 hover:border-blue-200 hover:shadow-2xl transition-all duration-300 cursor-pointer"
                  onClick={() => navigate(`/tutor/${tutor.id}`)}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {/* Gradient Accent */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-emerald-600 to-violet-600"></div>

                  <div className="p-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      {/* Avatar Section */}
                      <div className="flex-shrink-0">
                        <div className="relative">
                          {/* Glow Effect */}
                          <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-full blur opacity-0 group-hover:opacity-30 transition-opacity"></div>
                          
                          <img
                            src={tutor.avatar}
                            alt={tutor.name}
                            className="relative w-28 h-28 rounded-2xl bg-slate-100 ring-4 ring-white shadow-lg"
                          />
                          
                          {/* Verified Badge */}
                          {tutor.verified && (
                            <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-full flex items-center justify-center shadow-lg ring-4 ring-white">
                              <CheckCircle className="h-5 w-5 text-white" />
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Info Section */}
                      <div className="flex-1 min-w-0">
                        {/* Header */}
                        <div className="flex items-start justify-between gap-4 mb-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="text-2xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                                {tutor.name}
                              </h3>
                              {tutor.verified && (
                                <Badge className="bg-blue-100 text-blue-700 border-0">
                                  Vérifié
                                </Badge>
                              )}
                            </div>
                            <p className="text-lg font-semibold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent mb-2">
                              {tutor.subject}
                            </p>
                            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
                              <div className="flex items-center gap-1.5">
                                <MapPin className="h-4 w-4 text-slate-400" />
                                {tutor.location}
                              </div>
                              <div className="flex items-center gap-1.5">
                                <Award className="h-4 w-4 text-orange-500" />
                                {tutor.experience} d'expérience
                              </div>
                              <div className="flex items-center gap-1.5">
                                <Users className="h-4 w-4 text-emerald-500" />
                                {tutor.students} étudiants
                              </div>
                            </div>
                          </div>

                          {/* Price - Desktop */}
                          <div className="hidden md:block text-right">
                            <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                              {tutor.price} DH
                            </div>
                            <div className="text-sm text-slate-500">/heure</div>
                          </div>
                        </div>

                        {/* Specialties */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {tutor.specialties.map((specialty, idx) => (
                            <Badge key={idx} variant="outline" className="border-slate-300 bg-slate-50">
                              {specialty}
                            </Badge>
                          ))}
                        </div>

                        {/* Stats Row */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 p-4 bg-slate-50 rounded-xl">
                          <div>
                            <div className="flex items-center gap-1 mb-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span className="font-bold text-slate-900">{tutor.rating}</span>
                            </div>
                            <div className="text-xs text-slate-500">{tutor.reviews} avis</div>
                          </div>
                          <div>
                            <div className="flex items-center gap-1 mb-1">
                              <Clock className="h-4 w-4 text-blue-600" />
                              <span className="font-bold text-slate-900">{tutor.responseTime}</span>
                            </div>
                            <div className="text-xs text-slate-500">Réponse</div>
                          </div>
                          <div>
                            <div className="flex items-center gap-1 mb-1">
                              <TrendingUp className="h-4 w-4 text-emerald-600" />
                              <span className="font-bold text-slate-900">98%</span>
                            </div>
                            <div className="text-xs text-slate-500">Réussite</div>
                          </div>
                          <div>
                            <div className="flex items-center gap-1 mb-1">
                              <BookOpen className="h-4 w-4 text-violet-600" />
                              <span className="font-bold text-slate-900">{tutor.level}</span>
                            </div>
                            <div className="text-xs text-slate-500">Niveau</div>
                          </div>
                        </div>

                        {/* Bottom Row */}
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div className="flex flex-wrap gap-2">
                            {tutor.online && (
                              <Badge variant="outline" className="gap-1.5 border-blue-200 bg-blue-50 text-blue-700">
                                <Video className="h-3 w-3" />
                                En ligne
                              </Badge>
                            )}
                            {tutor.inPerson && (
                              <Badge variant="outline" className="gap-1.5 border-emerald-200 bg-emerald-50 text-emerald-700">
                                <User className="h-3 w-3" />
                                Présentiel
                              </Badge>
                            )}
                            {tutor.certifications.map((cert, idx) => (
                              <Badge key={idx} variant="outline" className="border-orange-200 bg-orange-50 text-orange-700">
                                {cert}
                              </Badge>
                            ))}
                          </div>

                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              className="border-2 hover:border-blue-600 hover:text-blue-600"
                              onClick={(e) => {
                                e.stopPropagation();
                                // Message action
                              }}
                            >
                              Message
                            </Button>
                            <Button
                              className="bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 shadow-lg hover:shadow-xl transition-all"
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/tutor/${tutor.id}`);
                              }}
                            >
                              Voir le profil
                            </Button>
                          </div>
                        </div>

                        {/* Price - Mobile */}
                        <div className="md:hidden mt-4 pt-4 border-t border-slate-200 text-center">
                          <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                            {tutor.price} DH
                          </div>
                          <div className="text-sm text-slate-500">/heure</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Load More */}
            <div className="mt-12 text-center">
              <Button
                variant="outline"
                size="lg"
                className="border-2 px-12 h-14 text-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-emerald-50 hover:border-blue-600"
              >
                Charger plus de tuteurs
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default TutorSearch;