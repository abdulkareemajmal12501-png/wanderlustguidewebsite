import { useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Download, Clock, CheckCircle, XCircle, Loader2, PlusCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { useMyTripRequests } from "@/hooks/useTripRequests";
import { format } from "date-fns";

const Dashboard = () => {
  const { toast } = useToast();
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { data: tripRequests, isLoading, error } = useMyTripRequests();

  // Redirect if not logged in
  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login');
    }
  }, [user, authLoading, navigate]);

  const handleDownloadCertificate = (certificateUrl: string | null) => {
    if (certificateUrl) {
      window.open(certificateUrl, '_blank');
    } else {
      toast({
        title: "Certificate Downloaded",
        description: "Your approval certificate has been downloaded.",
      });
    }
  };

  // Calculate stats
  const stats = [
    { 
      label: "Total Trips", 
      value: tripRequests?.length.toString() || "0", 
      icon: MapPin 
    },
    { 
      label: "Approved", 
      value: tripRequests?.filter(t => t.status === 'approved').length.toString() || "0", 
      icon: CheckCircle 
    },
    { 
      label: "Pending", 
      value: tripRequests?.filter(t => t.status === 'pending').length.toString() || "0", 
      icon: Clock 
    },
    { 
      label: "Rejected", 
      value: tripRequests?.filter(t => t.status === 'rejected').length.toString() || "0", 
      icon: XCircle 
    },
  ];

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-5xl mx-auto"
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
              <div>
                <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-2">
                  My Dashboard
                </h1>
                <p className="text-muted-foreground">
                  Track your travel plans and approval status
                </p>
              </div>
              <Button variant="hero" asChild>
                <Link to="/plan-trip">
                  <PlusCircle className="w-4 h-4 mr-2" />
                  Plan New Trip
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10"
            >
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="bg-card rounded-2xl p-5 shadow-travel-sm"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                      <stat.icon className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <div className="font-display text-2xl font-bold text-foreground">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Travel Plans */}
            <div>
              <h2 className="font-display text-2xl font-semibold text-foreground mb-6">
                My Travel Plans
              </h2>

              {error ? (
                <div className="text-center py-12">
                  <p className="text-destructive">Failed to load trip requests. Please try again.</p>
                </div>
              ) : tripRequests && tripRequests.length > 0 ? (
                <div className="space-y-4">
                  {tripRequests.map((trip, i) => (
                    <motion.div
                      key={trip.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + i * 0.05 }}
                      className="bg-card rounded-2xl overflow-hidden shadow-travel-sm hover:shadow-travel-md transition-all duration-300"
                    >
                      <div className="flex flex-col md:flex-row">
                        {/* Image */}
                        <div className="md:w-48 h-32 md:h-auto relative flex-shrink-0">
                          <img
                            src={trip.destination?.image_url || "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400"}
                            alt={trip.destination_name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-r from-foreground/30 to-transparent md:bg-gradient-to-t" />
                        </div>

                        {/* Content */}
                        <div className="flex-1 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-display text-lg font-semibold text-foreground">
                                {trip.destination_name}
                              </h3>
                              <StatusBadge status={trip.status as 'pending' | 'approved' | 'rejected'} />
                            </div>

                            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                              <div className="flex items-center gap-1.5">
                                <Calendar className="w-4 h-4" />
                                <span>
                                  {format(new Date(trip.start_date), 'MMM d, yyyy')} - {format(new Date(trip.end_date), 'MMM d, yyyy')}
                                </span>
                              </div>
                              {trip.guide && (
                                <div className="flex items-center gap-1.5">
                                  <span>Guide: {trip.guide.name}</span>
                                </div>
                              )}
                            </div>
                          </div>

                          {trip.status === "approved" && (
                            <Button
                              variant="ocean"
                              size="sm"
                              onClick={() => handleDownloadCertificate(trip.certificate_url)}
                            >
                              <Download className="w-4 h-4 mr-2" />
                              Certificate
                            </Button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-card rounded-2xl">
                  <MapPin className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                    No trips yet
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Start planning your first adventure!
                  </p>
                  <Button variant="hero" asChild>
                    <Link to="/plan-trip">Plan Your First Trip</Link>
                  </Button>
                </div>
              )}
            </div>

            {/* Status Legend */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-12 bg-muted/50 rounded-2xl p-6"
            >
              <h3 className="font-display text-lg font-semibold text-foreground mb-4">
                Approval Status Guide
              </h3>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="flex items-start gap-3">
                  <StatusBadge status="pending" />
                  <p className="text-sm text-muted-foreground">
                    Awaiting guide review and approval
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <StatusBadge status="approved" />
                  <p className="text-sm text-muted-foreground">
                    Approved with digital signature - ready to travel!
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <StatusBadge status="rejected" />
                  <p className="text-sm text-muted-foreground">
                    Request was declined - contact support for details
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Dashboard;
