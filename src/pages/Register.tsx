// src/pages/Register.tsx
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  User, 
  Mail, 
  Lock, 
  Phone, 
  MapPin,
  ArrowLeft,
  Eye,
  EyeOff,
  CheckCircle,
  GraduationCap,
  Award,
  Briefcase,
  BookOpen
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Register = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const accountType = searchParams.get("type") as "student" | "tutor" | null;
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    city: "",
    // Tutor specific
    subject: "",
    experience: "",
    level: "",
    // Terms
    acceptTerms: false
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle registration logic
    console.log("Registration data:", formData);
  };

  if (!accountType) {
    navigate("/select-account-type");
    return null;
  }

  const isStudent = accountType === "student";

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      
      <div className="flex-1 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          
          {/* Back Button */}
          <button
            onClick={() => navigate("/select-account-type")}
            className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 mb-8 group"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Retour
          </button>

          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-900 rounded-2xl mb-4">
              {isStudent ? (
                <GraduationCap className="h-8 w-8 text-white" />
              ) : (
                <Award className="h-8 w-8 text-white" />
              )}
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-2">
              {isStudent ? "Inscription Étudiant" : "Inscription Tuteur"}
            </h1>
            <p className="text-slate-600">
              {isStudent 
                ? "Rejoignez des milliers d'étudiants qui réussissent" 
                : "Partagez votre expertise et générez des revenus"
              }
            </p>
          </div>

          {/* Form Card */}
          <Card className="border-slate-200">
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              
              {/* Name Fields */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    Prénom
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <Input
                      name="firstName"
                      placeholder="Votre prénom"
                      className="pl-11 h-12 border-slate-200 focus:border-slate-900 focus:ring-slate-900"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    Nom
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <Input
                      name="lastName"
                      placeholder="Votre nom"
                      className="pl-11 h-12 border-slate-200 focus:border-slate-900 focus:ring-slate-900"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <Input
                    name="email"
                    type="email"
                    placeholder="vous@exemple.com"
                    className="pl-11 h-12 border-slate-200 focus:border-slate-900 focus:ring-slate-900"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">
                  Téléphone
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <Input
                    name="phone"
                    type="tel"
                    placeholder="+212 6XX XXX XXX"
                    className="pl-11 h-12 border-slate-200 focus:border-slate-900 focus:ring-slate-900"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* City */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">
                  Ville
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <select
                    name="city"
                    className="w-full pl-11 h-12 border border-slate-200 rounded-lg focus:border-slate-900 focus:ring-1 focus:ring-slate-900 outline-none bg-white"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Sélectionnez votre ville</option>
                    <option value="casablanca">Casablanca</option>
                    <option value="rabat">Rabat</option>
                    <option value="marrakech">Marrakech</option>
                    <option value="fes">Fès</option>
                    <option value="tanger">Tanger</option>
                    <option value="agadir">Agadir</option>
                    <option value="meknes">Meknès</option>
                    <option value="oujda">Oujda</option>
                  </select>
                </div>
              </div>

              {/* Tutor Specific Fields */}
              {!isStudent && (
                <>
                  <div className="pt-6 border-t space-y-6">
                    <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                      <Briefcase className="h-5 w-5" />
                      Informations professionnelles
                    </h3>

                    {/* Subject */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">
                        Matière principale
                      </label>
                      <div className="relative">
                        <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                        <select
                          name="subject"
                          className="w-full pl-11 h-12 border border-slate-200 rounded-lg focus:border-slate-900 focus:ring-1 focus:ring-slate-900 outline-none bg-white"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Choisir une matière</option>
                          <option value="maths">Mathématiques</option>
                          <option value="physics">Physique-Chimie</option>
                          <option value="english">Anglais</option>
                          <option value="french">Français</option>
                          <option value="arabic">Arabe</option>
                          <option value="cs">Informatique</option>
                          <option value="eco">Économie</option>
                          <option value="svt">SVT</option>
                        </select>
                      </div>
                    </div>

                    {/* Experience & Level */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">
                          Expérience
                        </label>
                        <select
                          name="experience"
                          className="w-full h-12 border border-slate-200 rounded-lg focus:border-slate-900 focus:ring-1 focus:ring-slate-900 outline-none bg-white px-3"
                          value={formData.experience}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Années d'expérience</option>
                          <option value="1-2">1-2 ans</option>
                          <option value="3-5">3-5 ans</option>
                          <option value="6-10">6-10 ans</option>
                          <option value="10+">10+ ans</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">
                          Niveau enseigné
                        </label>
                        <select
                          name="level"
                          className="w-full h-12 border border-slate-200 rounded-lg focus:border-slate-900 focus:ring-1 focus:ring-slate-900 outline-none bg-white px-3"
                          value={formData.level}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Niveau principal</option>
                          <option value="primaire">Primaire</option>
                          <option value="college">Collège</option>
                          <option value="lycee">Lycée</option>
                          <option value="cpge">CPGE</option>
                          <option value="universite">Université</option>
                          <option value="pro">Professionnel</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Password Fields */}
              <div className="pt-6 border-t space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    Mot de passe
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <Input
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Minimum 8 caractères"
                      className="pl-11 pr-11 h-12 border-slate-200 focus:border-slate-900 focus:ring-slate-900"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    Confirmer le mot de passe
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <Input
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Retapez votre mot de passe"
                      className="pl-11 pr-11 h-12 border-slate-200 focus:border-slate-900 focus:ring-slate-900"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Terms & Conditions */}
              <div className="flex items-start gap-3 pt-6 border-t">
                <Checkbox 
                  id="terms"
                  checked={formData.acceptTerms}
                  onCheckedChange={(checked) => 
                    setFormData({ ...formData, acceptTerms: checked as boolean })
                  }
                  required
                />
                <label htmlFor="terms" className="text-sm text-slate-600 cursor-pointer">
                  J'accepte les{' '}
                  <a href="/terms" className="text-blue-600 hover:text-blue-700 font-medium">
                    conditions d'utilisation
                  </a>{' '}
                  et la{' '}
                  <a href="/privacy" className="text-blue-600 hover:text-blue-700 font-medium">
                    politique de confidentialité
                  </a>
                </label>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                size="lg"
                className="w-full h-14 text-base bg-slate-900 hover:bg-slate-800"
                disabled={!formData.acceptTerms}
              >
                Créer mon compte
              </Button>

              {/* Login Link */}
              <p className="text-center text-sm text-slate-600">
                Vous avez déjà un compte ?{' '}
                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Se connecter
                </button>
              </p>
            </form>
          </Card>

          {/* Trust Indicators */}
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            <div className="space-y-1">
              <CheckCircle className="h-5 w-5 text-emerald-600 mx-auto" />
              <p className="text-xs text-slate-600">Gratuit</p>
            </div>
            <div className="space-y-1">
              <CheckCircle className="h-5 w-5 text-emerald-600 mx-auto" />
              <p className="text-xs text-slate-600">Sécurisé</p>
            </div>
            <div className="space-y-1">
              <CheckCircle className="h-5 w-5 text-emerald-600 mx-auto" />
              <p className="text-xs text-slate-600">Sans engagement</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Register;