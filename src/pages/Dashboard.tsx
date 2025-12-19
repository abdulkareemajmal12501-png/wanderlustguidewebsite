import { motion } from "framer-motion";
import { Calendar, MapPin, Download, Clock, CheckCircle, XCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
import { useToast } from "@/hooks/use-toast";

const userTrips = [
  {
    id: "1",
    destination: "Rome, Italy",
    startDate: "Jan 15, 2025",
    endDate: "Jan 22, 2025",
    guide: "Marco Rossi",
    status: "approved" as const,
    hasSignature: true,
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400",
  },
  {
    id: "2",
    destination: "Kyoto, Japan",
    startDate: "Feb 1, 2025",
    endDate: "Feb 10, 2025",
    guide: "Yuki Tanaka",
    status: "pending" as const,
    hasSignature: false,
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400",
  },
  {
    id: "3",
    destination: "Swiss Alps",
    startDate: "Nov 10, 2024",
    endDate: "Nov 17, 2024",
    guide: "Hans Mueller",
    status: "rejected" as const,
    hasSignature: false,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
  },
];

const stats = [
  { label: "Total Trips", value: "3", icon: MapPin },
  { label: "Approved", value: "1", icon: CheckCircle },
  { label: "Pending", value: "1", icon: Clock },
  { label: "Rejected", value: "1", icon: XCircle },
];

const Dashboard = () => {
  const { toast } = useToast();

  const handleDownloadCertificate = (tripId: string) => {
    toast({
      title: "Certificate Downloaded",
      description: "Your approval certificate has been downloaded.",
    });
  };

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
            <div className="mb-10">
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-2">
                My Dashboard
              </h1>
              <p className="text-muted-foreground">
                Track your travel plans and approval status
              </p>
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

              <div className="space-y-4">
                {userTrips.map((trip, i) => (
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
                          src={trip.image}
                          alt={trip.destination}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-foreground/30 to-transparent md:bg-gradient-to-t" />
                      </div>

                      {/* Content */}
                      <div className="flex-1 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-display text-lg font-semibold text-foreground">
                              {trip.destination}
                            </h3>
                            <StatusBadge status={trip.status} />
                          </div>

                          <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1.5">
                              <Calendar className="w-4 h-4" />
                              <span>
                                {trip.startDate} - {trip.endDate}
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <span>Guide: {trip.guide}</span>
                            </div>
                          </div>
                        </div>

                        {trip.status === "approved" && (
                          <Button
                            variant="ocean"
                            size="sm"
                            onClick={() => handleDownloadCertificate(trip.id)}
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
