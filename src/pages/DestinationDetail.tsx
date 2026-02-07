import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  MapPin,
  Star,
  Calendar,
  Users,
  Loader2,
  Globe,
  DollarSign,
  MessageSquare,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useDestination } from "@/hooks/useDestination";

const DestinationDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: destination, isLoading, error } = useDestination(id);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex justify-center items-center py-40">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !destination) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex flex-col items-center justify-center py-40 gap-4">
          <MapPin className="w-16 h-16 text-muted-foreground/40" />
          <h2 className="font-display text-2xl font-bold text-foreground">
            Destination not found
          </h2>
          <p className="text-muted-foreground">
            The destination you're looking for doesn't exist or was removed.
          </p>
          <Button variant="outline" onClick={() => navigate("/destinations")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Destinations
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  const heroImage =
    destination.image_url ||
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Image */}
      <section className="relative h-[50vh] sm:h-[60vh] overflow-hidden">
        <img
          src={heroImage}
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />

        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute top-24 left-4 sm:left-8"
        >
          <Button
            variant="glass"
            size="sm"
            onClick={() => navigate("/destinations")}
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back
          </Button>
        </motion.div>

        {/* Hero content overlay */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="absolute bottom-0 left-0 right-0 p-6 sm:p-12"
        >
          <div className="container mx-auto">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              {destination.category && (
                <Badge className="bg-accent text-accent-foreground border-none">
                  {destination.category}
                </Badge>
              )}
              {destination.rating && destination.rating > 0 && (
                <div className="flex items-center gap-1 bg-card/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <Star className="w-4 h-4 text-sunset fill-sunset" />
                  <span className="text-sm font-semibold text-foreground">
                    {destination.rating}
                  </span>
                  {destination.reviews_count && destination.reviews_count > 0 && (
                    <span className="text-xs text-muted-foreground ml-1">
                      ({destination.reviews_count.toLocaleString()} reviews)
                    </span>
                  )}
                </div>
              )}
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white mb-2">
              {destination.name}
            </h1>
            <div className="flex items-center gap-2 text-white/80">
              <MapPin className="w-5 h-5" />
              <span className="text-lg">{destination.country}</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Details Section */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Main Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-2 space-y-8"
            >
              {/* About */}
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                  About this Destination
                </h2>
                <p className="text-muted-foreground leading-relaxed text-base">
                  {destination.description ||
                    "Discover the beauty and culture of this incredible destination. From scenic landscapes to rich history, there's something for every traveler."}
                </p>
              </div>

              <Separator />

              {/* Highlights */}
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                  Highlights
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <HighlightItem
                    icon={<Globe className="w-5 h-5 text-primary" />}
                    title="Country"
                    value={destination.country}
                  />
                  <HighlightItem
                    icon={<Star className="w-5 h-5 text-sunset" />}
                    title="Rating"
                    value={
                      destination.rating
                        ? `${destination.rating} / 5`
                        : "Not rated yet"
                    }
                  />
                  <HighlightItem
                    icon={<MessageSquare className="w-5 h-5 text-primary" />}
                    title="Reviews"
                    value={
                      destination.reviews_count
                        ? `${destination.reviews_count.toLocaleString()} reviews`
                        : "No reviews yet"
                    }
                  />
                  <HighlightItem
                    icon={<DollarSign className="w-5 h-5 text-forest" />}
                    title="Starting Price"
                    value={
                      destination.price_from
                        ? `$${destination.price_from}`
                        : "Contact us"
                    }
                  />
                </div>
              </div>

              <Separator />

              {/* What to Expect */}
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                  What to Expect
                </h2>
                <ul className="space-y-3">
                  {[
                    "Expert local guides with deep knowledge of the area",
                    "Curated itineraries tailored to your interests",
                    "Comfortable accommodations and seamless transport",
                    "Authentic cultural experiences and hidden gems",
                    "24/7 support throughout your journey",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-1.5 w-2 h-2 rounded-full bg-primary shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Sidebar - Booking Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="bg-card rounded-2xl shadow-travel-md p-6 sticky top-28 space-y-6">
                <div>
                  <p className="text-sm text-muted-foreground">Starting from</p>
                  <p className="font-display text-3xl font-bold text-foreground">
                    {destination.price_from
                      ? `$${destination.price_from}`
                      : "Contact us"}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    per person
                  </p>
                </div>

                <Separator />

                <div className="space-y-3">
                  <InfoRow
                    icon={<Calendar className="w-4 h-4" />}
                    label="Best Time"
                    value="Year round"
                  />
                  <InfoRow
                    icon={<Users className="w-4 h-4" />}
                    label="Group Size"
                    value="1 - 15 travelers"
                  />
                  <InfoRow
                    icon={<MapPin className="w-4 h-4" />}
                    label="Location"
                    value={destination.country}
                  />
                </div>

                <Button
                  variant="hero"
                  size="lg"
                  className="w-full"
                  onClick={() => navigate("/plan-trip")}
                >
                  Plan Your Trip
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  className="w-full"
                  onClick={() => navigate("/contact")}
                >
                  Ask a Question
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

function HighlightItem({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 bg-secondary/50 rounded-xl p-4">
      <div className="mt-0.5">{icon}</div>
      <div>
        <p className="text-sm text-muted-foreground">{title}</p>
        <p className="font-medium text-foreground">{value}</p>
      </div>
    </div>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2 text-muted-foreground">
        {icon}
        <span className="text-sm">{label}</span>
      </div>
      <span className="text-sm font-medium text-foreground">{value}</span>
    </div>
  );
}

export default DestinationDetail;
