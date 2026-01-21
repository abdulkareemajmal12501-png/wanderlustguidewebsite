import { forwardRef } from "react";
import { motion } from "framer-motion";
import { MapPin, Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DestinationCardProps {
  image: string;
  name: string;
  country: string;
  description: string;
  rating: number;
  price: string;
  delay?: number;
}

export const DestinationCard = forwardRef<HTMLDivElement, DestinationCardProps>(
  ({ image, name, country, description, rating, price, delay = 0 }, ref) => {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className="group bg-card rounded-2xl overflow-hidden shadow-travel-sm hover:shadow-travel-lg transition-all duration-300"
      >
        {/* Image */}
        <div className="relative h-56 overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
          
          {/* Price Badge */}
          <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
            <span className="text-sm font-semibold text-foreground">From {price}</span>
          </div>

          {/* Rating */}
          <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-card/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
            <Star className="w-4 h-4 text-sunset fill-sunset" />
            <span className="text-sm font-medium text-foreground">{rating}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-center gap-1.5 text-muted-foreground text-sm mb-2">
            <MapPin className="w-3.5 h-3.5" />
            <span>{country}</span>
          </div>
          
          <h3 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
            {name}
          </h3>
          
          <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">
            {description}
          </p>

          <Button variant="ghost" className="p-0 h-auto text-primary hover:text-ocean-light group/btn">
            Explore
            <ArrowRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </div>
      </motion.div>
    );
  }
);

DestinationCard.displayName = "DestinationCard";
