import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, MapPin } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DestinationCard } from "@/components/DestinationCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const allDestinations = [
  {
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
    name: "Swiss Alps",
    country: "Switzerland",
    description: "Majestic mountain peaks, pristine lakes, and charming villages await your discovery.",
    rating: 4.9,
    price: "$1,299",
    region: "Europe",
  },
  {
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800",
    name: "Rome",
    country: "Italy",
    description: "Walk through centuries of history in the Eternal City with ancient ruins and Renaissance art.",
    rating: 4.8,
    price: "$899",
    region: "Europe",
  },
  {
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
    name: "Bali",
    country: "Indonesia",
    description: "Tropical paradise with stunning temples, rice terraces, and vibrant culture.",
    rating: 4.9,
    price: "$799",
    region: "Asia",
  },
  {
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800",
    name: "Kyoto",
    country: "Japan",
    description: "Ancient temples, traditional gardens, and the beauty of Japanese culture.",
    rating: 4.9,
    price: "$1,199",
    region: "Asia",
  },
  {
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800",
    name: "Santorini",
    country: "Greece",
    description: "Iconic white-washed buildings overlooking the stunning Aegean Sea.",
    rating: 4.8,
    price: "$999",
    region: "Europe",
  },
  {
    image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800",
    name: "Machu Picchu",
    country: "Peru",
    description: "Explore the ancient Incan citadel set high in the Andes Mountains.",
    rating: 4.9,
    price: "$1,499",
    region: "South America",
  },
  {
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800",
    name: "Dubai",
    country: "UAE",
    description: "Modern marvels meet traditional culture in this desert metropolis.",
    rating: 4.7,
    price: "$1,099",
    region: "Middle East",
  },
  {
    image: "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=800",
    name: "Maldives",
    country: "Maldives",
    description: "Crystal clear waters, overwater villas, and ultimate relaxation.",
    rating: 4.9,
    price: "$1,999",
    region: "Asia",
  },
  {
    image: "https://images.unsplash.com/photo-1500259571355-332da5cb07aa?w=800",
    name: "Cape Town",
    country: "South Africa",
    description: "Where mountains meet the sea with incredible wildlife nearby.",
    rating: 4.8,
    price: "$1,199",
    region: "Africa",
  },
];

const Destinations = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("all");

  const filteredDestinations = allDestinations.filter((dest) => {
    const matchesSearch =
      dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.country.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRegion = selectedRegion === "all" || dest.region === selectedRegion;
    return matchesSearch && matchesRegion;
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
              Explore Destinations
            </h1>
            <p className="text-lg text-muted-foreground">
              Discover incredible places around the world with our curated selection
              of destinations and expert local guides.
            </p>
          </motion.div>

          {/* Search & Filter */}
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
                  placeholder="Search destinations, countries..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 bg-background"
                />
              </div>
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger className="w-full sm:w-48 h-12">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Region" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Regions</SelectItem>
                  <SelectItem value="Europe">Europe</SelectItem>
                  <SelectItem value="Asia">Asia</SelectItem>
                  <SelectItem value="South America">South America</SelectItem>
                  <SelectItem value="Africa">Africa</SelectItem>
                  <SelectItem value="Middle East">Middle East</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-muted-foreground mb-8">
            <MapPin className="w-4 h-4" />
            <span>{filteredDestinations.length} destinations found</span>
          </div>

          {filteredDestinations.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredDestinations.map((destination, i) => (
                <DestinationCard key={i} {...destination} delay={i * 0.05} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <MapPin className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                No destinations found
              </h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your search or filter criteria.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedRegion("all");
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

export default Destinations;
