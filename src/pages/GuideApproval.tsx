import { useState } from "react";
import { motion } from "framer-motion";
import { FileSignature, Upload, CheckCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TripRequestCard } from "@/components/TripRequestCard";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface TripRequest {
  id: string;
  userName: string;
  destination: string;
  startDate: string;
  endDate: string;
  status: "pending" | "approved" | "rejected" | "review";
  hasSignature: boolean;
}

const initialRequests: TripRequest[] = [
  {
    id: "1",
    userName: "Sarah Mitchell",
    destination: "Rome, Italy",
    startDate: "Jan 15, 2025",
    endDate: "Jan 22, 2025",
    status: "pending",
    hasSignature: false,
  },
  {
    id: "2",
    userName: "John Williams",
    destination: "Kyoto, Japan",
    startDate: "Feb 1, 2025",
    endDate: "Feb 10, 2025",
    status: "pending",
    hasSignature: false,
  },
  {
    id: "3",
    userName: "Emily Chen",
    destination: "Bali, Indonesia",
    startDate: "Mar 5, 2025",
    endDate: "Mar 12, 2025",
    status: "pending",
    hasSignature: false,
  },
];

const GuideApproval = () => {
  const [requests, setRequests] = useState<TripRequest[]>(initialRequests);
  const [signatureUploaded, setSignatureUploaded] = useState(false);
  const { toast } = useToast();

  const handleApprove = (id: string) => {
    if (!signatureUploaded) {
      toast({
        title: "Signature Required",
        description: "Please upload your digital signature first.",
        variant: "destructive",
      });
      return;
    }

    setRequests((prev) =>
      prev.map((req) =>
        req.id === id ? { ...req, status: "approved", hasSignature: true } : req
      )
    );

    toast({
      title: "Request Approved",
      description: "The travel request has been approved with your signature.",
    });
  };

  const handleReject = (id: string) => {
    setRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, status: "rejected" } : req))
    );

    toast({
      title: "Request Rejected",
      description: "The travel request has been rejected.",
    });
  };

  const handleSignatureUpload = () => {
    setSignatureUploaded(true);
    toast({
      title: "Signature Uploaded",
      description: "Your digital signature has been saved.",
    });
  };

  const pendingRequests = requests.filter((r) => r.status === "pending");
  const processedRequests = requests.filter((r) => r.status !== "pending");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
                Guide Approval Dashboard
              </h1>
              <p className="text-lg text-muted-foreground">
                Review and approve travel requests from users
              </p>
            </div>

            {/* Signature Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card rounded-2xl p-6 shadow-travel-md mb-8"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <FileSignature className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                    Digital Signature
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Upload your digital signature to approve travel requests.
                    This signature will be included in the approval certificate.
                  </p>

                  {signatureUploaded ? (
                    <div className="flex items-center gap-2 text-forest">
                      <CheckCircle className="w-5 h-5" />
                      <span className="text-sm font-medium">
                        Signature uploaded successfully
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row gap-3">
                      <div className="flex-1 border-2 border-dashed border-border rounded-xl p-6 text-center bg-muted/30">
                        <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground">
                          Drag & drop signature image or click to browse
                        </p>
                      </div>
                      <Button
                        variant="ocean"
                        className="sm:self-center"
                        onClick={handleSignatureUpload}
                      >
                        Upload Signature
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Pending Requests */}
            <div className="mb-12">
              <h2 className="font-display text-2xl font-semibold text-foreground mb-6">
                Pending Requests ({pendingRequests.length})
              </h2>

              {pendingRequests.length > 0 ? (
                <div className="space-y-4">
                  {pendingRequests.map((request, i) => (
                    <TripRequestCard
                      key={request.id}
                      {...request}
                      showActions
                      onApprove={() => handleApprove(request.id)}
                      onReject={() => handleReject(request.id)}
                      delay={i * 0.1}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-card rounded-2xl p-12 text-center">
                  <CheckCircle className="w-12 h-12 text-forest mx-auto mb-4" />
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                    All caught up!
                  </h3>
                  <p className="text-muted-foreground">
                    No pending requests to review.
                  </p>
                </div>
              )}
            </div>

            {/* Processed Requests */}
            {processedRequests.length > 0 && (
              <div>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-6">
                  Processed Requests
                </h2>
                <div className="space-y-4">
                  {processedRequests.map((request, i) => (
                    <TripRequestCard
                      key={request.id}
                      {...request}
                      delay={i * 0.1}
                    />
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default GuideApproval;
