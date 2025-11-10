// src/pages/SelectAccountType.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  GraduationCap, 
  BookOpen, 
  CheckCircle, 
  ArrowRight,
  Users,
  Award,
  TrendingUp,
  Clock
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SelectAccountType = () => {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState<"student" | "tutor" | null>(null);

  const accountTypes = [
    {
      type: "student" as const,
      title: "Je suis étudiant",
      description: "Trouvez le tuteur parfait et progressez rapidement",
      icon: GraduationCap,
      features: [
        "Accès à 500+ tuteurs certifiés",
        "Réservation en quelques clics",
        "Cours en ligne ou en présentiel",
        "Suivi de progression personnalisé"
      ],
      stats: [
        { label: "Étudiants actifs", value: "2,500+", icon: Users },
        { label: "Satisfaction", value: "98%", icon: TrendingUp }
      ]
    },
    {
      type: "tutor" as const,
      title: "Je suis tuteur",
      description: "Partagez vos connaissances et développez votre activité",
      icon: Award,
      features: [
        "Créez votre profil professionnel",
        "Gérez vos disponibilités",
        "Fixez vos propres tarifs",
        "Recevez des paiements sécurisés"
      ],
      stats: [
        { label: "Tuteurs actifs", value: "500+", icon: Award },
        { label: "Revenu moyen", value: "8,000 DH/mois", icon: TrendingUp }
      ]
    }
  ];

  const handleContinue = () => {
    if (selectedType) {
      navigate(`/register?type=${selectedType}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      
      <div className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-5xl">
          
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
              Créer un compte
            </h1>
            <p className="text-lg text-slate-600">
              Choisissez le type de compte qui vous correspond
            </p>
          </div>

          {/* Account Type Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {accountTypes.map((account) => (
              <Card
                key={account.type}
                className={`relative overflow-hidden cursor-pointer transition-all ${
                  selectedType === account.type
                    ? 'ring-2 ring-blue-600 border-blue-600 shadow-lg'
                    : 'border-slate-200 hover:border-slate-300 hover:shadow-md'
                }`}
                onClick={() => setSelectedType(account.type)}
              >
                <div className="p-8">
                  
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                        selectedType === account.type 
                          ? 'bg-blue-600' 
                          : 'bg-slate-100'
                      } transition-colors`}>
                        <account.icon className={`h-7 w-7 ${
                          selectedType === account.type 
                            ? 'text-white' 
                            : 'text-slate-600'
                        }`} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-1">
                          {account.title}
                        </h3>
                        <p className="text-sm text-slate-600">
                          {account.description}
                        </p>
                      </div>
                    </div>
                    
                    {/* Checkmark */}
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      selectedType === account.type
                        ? 'bg-blue-600 border-blue-600'
                        : 'border-slate-300'
                    }`}>
                      {selectedType === account.type && (
                        <CheckCircle className="h-4 w-4 text-white" />
                      )}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-3 mb-6">
                    {account.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 pt-6 border-t">
                    {account.stats.map((stat, idx) => (
                      <div key={idx} className="text-center">
                        <div className="flex items-center justify-center gap-2 mb-1">
                          <stat.icon className="h-4 w-4 text-slate-400" />
                          <span className="text-lg font-bold text-slate-900">
                            {stat.value}
                          </span>
                        </div>
                        <div className="text-xs text-slate-600">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Selected Indicator */}
                {selectedType === account.type && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-blue-600"></div>
                )}
              </Card>
            ))}
          </div>

          {/* Continue Button */}
          <div className="flex flex-col items-center gap-4">
            <Button
              size="lg"
              className="w-full md:w-auto px-12 h-14 text-base bg-slate-900 hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!selectedType}
              onClick={handleContinue}
            >
              Continuer
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            {/* Login Link */}
            <p className="text-sm text-slate-600">
              Vous avez déjà un compte ?{' '}
              <button
                onClick={() => navigate('/login')}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Se connecter
              </button>
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default SelectAccountType;