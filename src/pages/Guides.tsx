import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Users, Loader2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GuideCard } from "@/components/GuideCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useGuides } from "@/hooks/useGuides";

const Guides = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);

  const { data: guides, isLoading, error } = useGuides();

  const filteredGuides = guides?.filter((guide) => {
    const matchesSearch =
      guide.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guide.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (guide.specialties?.some((s) =>
        s.toLowerCase().includes(searchQuery.toLowerCase())
      ) ?? false);
    const matchesAvailable = !showAvailableOnly || guide.is_available;
    return matchesSearch && matchesAvailable;
  }) || [];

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
          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : error ? (
            <div className="text-center py-20">
              <p className="text-destructive">Failed to load guides. Please try again.</p>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2 text-muted-foreground mb-8">
                <Users className="w-4 h-4" />
                <span>{filteredGuides.length} guides found</span>
              </div>

              {filteredGuides.length > 0 ? (
                <div className="grid lg:grid-cols-2 gap-6">
                  {filteredGuides.map((guide, i) => (
                    <GuideCard
                      key={guide.id}
                      image={guide.avatar_url || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300"}
                      name={guide.name}
                      location={guide.location}
                      experience={`${guide.experience_years} years`}
                      rating={guide.rating || 0}
                      reviews={guide.reviews_count || 0}
                      languages={guide.languages || []}
                      specialties={guide.specialties || []}
                      available={guide.is_available ?? true}
                      delay={i * 0.05}
                    />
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
            </>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Guides;
