import { motion } from "framer-motion";
import { Star, MapPin, Languages, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface GuideCardProps {
  image: string;
  name: string;
  location: string;
  experience: string;
  rating: number;
  reviews: number;
  languages: string[];
  specialties: string[];
  available: boolean;
  delay?: number;
}

export function GuideCard({
  image,
  name,
  location,
  experience,
  rating,
  reviews,
  languages,
  specialties,
  available,
  delay = 0,
}: GuideCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="bg-card rounded-2xl overflow-hidden shadow-travel-sm hover:shadow-travel-lg transition-all duration-300 p-6"
    >
      <div className="flex flex-col sm:flex-row gap-5">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <img
            src={image}
            alt={name}
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover mx-auto sm:mx-0"
          />
          {available && (
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-forest rounded-full border-4 border-card flex items-center justify-center">
              <div className="w-2 h-2 bg-primary-foreground rounded-full animate-pulse" />
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
            <h3 className="font-display text-xl font-semibold text-foreground">{name}</h3>
            <div className="flex items-center gap-1 justify-center sm:justify-start">
              <Star className="w-4 h-4 text-sunset fill-sunset" />
              <span className="text-sm font-medium text-foreground">{rating}</span>
              <span className="text-sm text-muted-foreground">({reviews} reviews)</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-sm text-muted-foreground mb-3">
            <div className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>{location}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>{experience}</span>
            </div>
            <div className="flex items-center gap-1">
              <Languages className="w-3.5 h-3.5" />
              <span>{languages.join(", ")}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 justify-center sm:justify-start mb-4">
            {specialties.map((specialty) => (
              <Badge key={specialty} variant="secondary" className="text-xs">
                {specialty}
              </Badge>
            ))}
          </div>

          <Button
            variant={available ? "hero" : "outline"}
            size="sm"
            disabled={!available}
            className="w-full sm:w-auto"
          >
            {available ? "Select Guide" : "Unavailable"}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
