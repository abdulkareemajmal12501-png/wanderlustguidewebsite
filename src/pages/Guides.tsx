import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Users } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GuideCard } from "@/components/GuideCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const guides = [
  {
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300",
    name: "Marco Rossi",
    location: "Rome, Italy",
    experience: "12 years",
    rating: 4.9,
    reviews: 342,
    languages: ["English", "Italian", "Spanish"],
    specialties: ["History", "Architecture", "Food Tours"],
    available: true,
  },
  {
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300",
    name: "Yuki Tanaka",
    location: "Kyoto, Japan",
    experience: "8 years",
    rating: 4.9,
    reviews: 256,
    languages: ["English", "Japanese"],
    specialties: ["Culture", "Temples", "Photography"],
    available: true,
  },
  {
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300",
    name: "Hans Mueller",
    location: "Zurich, Switzerland",
    experience: "15 years",
    rating: 4.8,
    reviews: 489,
    languages: ["English", "German", "French"],
    specialties: ["Alps", "Hiking", "Adventure"],
    available: false,
  },
  {
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300",
    name: "Maria Santos",
    location: "Lima, Peru",
    experience: "10 years",
    rating: 4.9,
    reviews: 312,
    languages: ["English", "Spanish", "Portuguese"],
    specialties: ["Machu Picchu", "History", "Trekking"],
    available: true,
  },
  {
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300",
    name: "Ahmed Hassan",
    location: "Dubai, UAE",
    experience: "7 years",
    rating: 4.7,
    reviews: 198,
    languages: ["English", "Arabic"],
    specialties: ["City Tours", "Desert Safari", "Luxury"],
    available: true,
  },
  {
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300",
    name: "Sofia Papadopoulos",
    location: "Athens, Greece",
    experience: "11 years",
    rating: 4.8,
    reviews: 423,
    languages: ["English", "Greek", "French"],
    specialties: ["Ancient History", "Islands", "Gastronomy"],
    available: true,
  },
];

const Guides = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);

  const filteredGuides = guides.filter((guide) => {
    const matchesSearch =
      guide.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guide.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guide.specialties.some((s) =>
        s.toLowerCase().includes(searchQuery.toLowerCase())
      );
    const matchesAvailable = !showAvailableOnly || guide.available;
    return matchesSearch && matchesAvailable;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-secondary/50 to-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Meet Our Expert Guides
            </h1>
            <p className="text-lg text-muted-foreground">
              Connect with certified local guides who bring passion, knowledge,
              and authentic experiences to your journey.
            </p>
          </motion.div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-card rounded-2xl p-4 sm:p-6 shadow-travel-md max-w-4xl mx-auto"
          >
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search by name, location, or specialty..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 bg-background"
                />
              </div>
              <Button
                variant={showAvailableOnly ? "hero" : "outline"}
                onClick={() => setShowAvailableOnly(!showAvailableOnly)}
                className="h-12"
              >
                Available Only
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Guides List */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-muted-foreground mb-8">
            <Users className="w-4 h-4" />
            <span>{filteredGuides.length} guides found</span>
          </div>

          {filteredGuides.length > 0 ? (
            <div className="grid lg:grid-cols-2 gap-6">
              {filteredGuides.map((guide, i) => (
                <GuideCard key={i} {...guide} delay={i * 0.05} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <Users className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                No guides found
              </h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your search criteria.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery("");
                  setShowAvailableOnly(false);
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Guides;
