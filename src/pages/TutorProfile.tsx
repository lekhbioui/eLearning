import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Star, MapPin, Video, User, Calendar, MessageCircle, Award, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const TutorProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data - en production, cela viendrait d'une API
  const tutor = {
    id: Number(id),
    name: "Sophie Martin",
    subject: "Mathématiques",
    level: "Université",
    rating: 4.9,
    reviews: 127,
    price: 35,
    location: "Paris",
    online: true,
    inPerson: false,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sophie",
    bio: "Professeure de mathématiques passionnée avec plus de 10 ans d'expérience dans l'enseignement. Spécialisée dans la préparation aux examens universitaires et le soutien en analyse et algèbre. Mon approche pédagogique se concentre sur la compréhension profonde des concepts plutôt que la simple mémorisation.",
    experience: "10+ ans d'expérience",
    students: "200+ élèves",
    completedLessons: "1500+ cours",
    skills: ["Algèbre", "Analyse", "Géométrie", "Probabilités", "Statistiques"],
    certifications: [
      "Agrégation de Mathématiques",
      "Master en Mathématiques Appliquées",
      "Certification Pédagogie Numérique"
    ],
  };

  const reviews = [
    {
      id: 1,
      name: "Lucas B.",
      rating: 5,
      date: "Il y a 2 semaines",
      comment: "Excellente pédagogue ! Sophie m'a aidé à comprendre des concepts d'analyse que je trouvais très difficiles. Ses explications sont claires et elle s'adapte parfaitement à mon rythme.",
    },
    {
      id: 2,
      name: "Emma D.",
      rating: 5,
      date: "Il y a 1 mois",
      comment: "Grâce à Sophie, j'ai réussi mes partiels de maths avec une excellente note. Elle est patiente, encourageante et toujours bien préparée.",
    },
    {
      id: 3,
      name: "Nathan L.",
      rating: 5,
      date: "Il y a 2 mois",
      comment: "Je recommande vivement ! Sophie utilise des méthodes pédagogiques variées qui rendent les maths moins intimidants. Les cours en ligne sont très bien organisés.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6"
        >
          ← Retour aux résultats
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Profile */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header Card */}
            <Card className="p-6">
              <div className="flex flex-col sm:flex-row gap-6">
                <img
                  src={tutor.avatar}
                  alt={tutor.name}
                  className="w-32 h-32 rounded-full bg-secondary"
                />
                
                <div className="flex-1 space-y-3">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">{tutor.name}</h1>
                    <p className="text-xl text-primary font-medium">
                      {tutor.subject}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{tutor.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-accent text-accent" />
                      <span className="font-semibold">{tutor.rating}</span>
                      <span className="text-muted-foreground">
                        ({tutor.reviews} avis)
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">{tutor.level}</Badge>
                    {tutor.online && (
                      <Badge variant="outline" className="gap-1">
                        <Video className="h-3 w-3" />
                        En ligne
                      </Badge>
                    )}
                    {tutor.inPerson && (
                      <Badge variant="outline" className="gap-1">
                        <User className="h-3 w-3" />
                        Présentiel
                      </Badge>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                    <div>
                      <p className="text-sm text-muted-foreground">Expérience</p>
                      <p className="font-semibold">{tutor.experience}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Élèves</p>
                      <p className="font-semibold">{tutor.students}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Cours donnés</p>
                      <p className="font-semibold">{tutor.completedLessons}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Tabs */}
            <Tabs defaultValue="about" className="w-full">
              <TabsList className="w-full">
                <TabsTrigger value="about" className="flex-1">À propos</TabsTrigger>
                <TabsTrigger value="skills" className="flex-1">Compétences</TabsTrigger>
                <TabsTrigger value="reviews" className="flex-1">Avis</TabsTrigger>
              </TabsList>

              <TabsContent value="about" className="mt-6">
                <Card className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Biographie</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {tutor.bio}
                  </p>

                  <div className="mt-6">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Award className="h-5 w-5 text-primary" />
                      Certifications
                    </h4>
                    <ul className="space-y-2">
                      {tutor.certifications.map((cert, index) => (
                        <li key={index} className="flex items-center gap-2 text-muted-foreground">
                          <CheckCircle className="h-4 w-4 text-accent" />
                          {cert}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="skills" className="mt-6">
                <Card className="p-6">
                  <h3 className="text-xl font-semibold mb-4">
                    Domaines d'expertise
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {tutor.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-sm">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="reviews" className="mt-6 space-y-4">
                {reviews.map((review) => (
                  <Card key={review.id} className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-semibold">{review.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {review.date}
                        </p>
                      </div>
                      <div className="flex gap-1">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="h-4 w-4 fill-accent text-accent"
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-muted-foreground">{review.comment}</p>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24 space-y-6">
              <div className="text-center pb-6 border-b">
                <p className="text-4xl font-bold text-primary mb-1">
                  {tutor.price}€
                </p>
                <p className="text-muted-foreground">par heure</p>
              </div>

              <div className="space-y-3">
                <Button className="w-full gap-2" size="lg">
                  <Calendar className="h-5 w-5" />
                  Réserver un cours
                </Button>
                <Button variant="outline" className="w-full gap-2" size="lg">
                  <MessageCircle className="h-5 w-5" />
                  Envoyer un message
                </Button>
              </div>

              <div className="pt-6 border-t space-y-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-accent" />
                  <span>Profil vérifié</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-accent" />
                  <span>Paiement sécurisé</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-accent" />
                  <span>Annulation gratuite 24h avant</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default TutorProfile;
