import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Users, Shield, Star, ChevronRight, Loader2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { DestinationCard } from "@/components/DestinationCard";
import { useFeaturedDestinations } from "@/hooks/useDestinations";
import heroImage from "@/assets/hero-travel.jpg";

const stats = [
  { value: "500+", label: "Destinations" },
  { value: "1,200+", label: "Expert Guides" },
  { value: "50k+", label: "Happy Travelers" },
  { value: "4.9", label: "Average Rating" },
];

const features = [
  {
    icon: MapPin,
    title: "Curated Destinations",
    description: "Handpicked locations vetted by travel experts for unforgettable experiences.",
  },
  {
    icon: Users,
    title: "Expert Local Guides",
    description: "Connect with certified guides who bring local knowledge and passion.",
  },
  {
    icon: Shield,
    title: "Verified & Secure",
    description: "Every trip is approved and verified with digital signature authentication.",
  },
];

const testimonials = [
  {
    name: "Sarah Mitchell",
    location: "New York, USA",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    text: "The guide approval system gave me complete peace of mind. Our trip to Japan was perfectly organized!",
    rating: 5,
  },
  {
    name: "Marcus Chen",
    location: "London, UK",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    text: "Amazing platform! The digital signature verification made the whole process transparent and secure.",
    rating: 5,
  },
  {
    name: "Elena Rodriguez",
    location: "Barcelona, Spain",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
    text: "Found the perfect guide for our Patagonia adventure. The dashboard made tracking everything so easy!",
    rating: 5,
  },
];

const Index = () => {
  const { data: featuredDestinations, isLoading } = useFeaturedDestinations();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Mountain landscape with winding road"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-2 bg-coral/20 text-coral rounded-full text-sm font-medium mb-6">
                Explore the World with Expert Guides
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6"
            >
              Your Adventure
              <br />
              <span className="text-coral">Starts Here</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-primary-foreground/80 mb-8 leading-relaxed"
            >
              Connect with verified local guides, plan your perfect trip, and
              travel with confidence. Every journey is approved and secured
              with our trusted verification system.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button variant="hero" size="xl" asChild>
                <Link to="/destinations">
                  Explore Destinations
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button variant="glass" size="xl" asChild>
                <Link to="/guides">Meet Our Guides</Link>
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Stats Overlay */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="absolute bottom-8 left-0 right-0 px-4"
        >
          <div className="container mx-auto">
            <div className="bg-card/90 backdrop-blur-lg rounded-2xl p-6 shadow-travel-lg grid grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="font-display text-2xl sm:text-3xl font-bold text-primary mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Why Choose Wanderlust?
            </h2>
            <p className="text-muted-foreground">
              We combine expert guidance, verified security, and seamless planning
              to make your travel dreams a reality.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-2xl p-8 shadow-travel-sm hover:shadow-travel-md transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-ocean-light rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12"
          >
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-2">
                Featured Destinations
              </h2>
              <p className="text-muted-foreground">
                Explore our most popular travel experiences
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link to="/destinations">
                View All
                <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
          </motion.div>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredDestinations?.map((destination, i) => (
                <DestinationCard 
                  key={destination.id}
                  id={destination.id}
                  image={destination.image_url || "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800"}
                  name={destination.name}
                  country={destination.country}
                  description={destination.description || ""}
                  rating={destination.rating || 0}
                  price={destination.price_from ? `$${destination.price_from}` : "Contact us"}
                  delay={i * 0.1} 
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-b from-secondary/30 to-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              What Travelers Say
            </h2>
            <p className="text-muted-foreground">
              Join thousands of satisfied travelers who trust Wanderlust for
              their adventures.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-2xl p-6 shadow-travel-sm"
              >
                <div className="flex gap-1 mb-4">
                  {Array(testimonial.rating)
                    .fill(0)
                    .map((_, j) => (
                      <Star
                        key={j}
                        className="w-4 h-4 text-sunset fill-sunset"
                      />
                    ))}
                </div>
                <p className="text-foreground mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-medium text-foreground">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.location}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-hero" />
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600')] bg-cover bg-center mix-blend-overlay opacity-30" />
            
            <div className="relative z-10 px-8 py-16 sm:px-16 sm:py-20 text-center">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
                Ready to Start Your Journey?
              </h2>
              <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
                Create an account today and connect with expert guides for your
                next unforgettable adventure.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="hero" size="xl" asChild>
                  <Link to="/register">Get Started Free</Link>
                </Button>
                <Button variant="glass" size="xl" asChild>
                  <Link to="/plan-trip">Plan Your Trip</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
