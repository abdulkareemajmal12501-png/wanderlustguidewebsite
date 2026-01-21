import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { FileSignature, Upload, CheckCircle, Loader2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TripRequestCard } from "@/components/TripRequestCard";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { useGuideRequests, useUpdateTripStatus } from "@/hooks/useTripRequests";
import { supabase } from "@/integrations/supabase/client";

const GuideApproval = () => {
  const { user } = useAuth();
  const { data: requests, isLoading } = useGuideRequests();
  const updateStatus = useUpdateTripStatus();
  const [signatureUploaded, setSignatureUploaded] = useState(false);
  const [signatureUrl, setSignatureUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleApprove = async (id: string) => {
    if (!signatureUploaded) {
      toast({
        title: "Signature Required",
        description: "Please upload your digital signature first.",
        variant: "destructive",
      });
      return;
    }

    try {
      await updateStatus.mutateAsync({ 
        id, 
        status: 'approved',
        certificateUrl: signatureUrl || undefined
      });
      toast({
        title: "Request Approved",
        description: "The travel request has been approved with your signature.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to approve request. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleReject = async (id: string) => {
    try {
      await updateStatus.mutateAsync({ id, status: 'rejected' });
      toast({
        title: "Request Rejected",
        description: "The travel request has been rejected.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to reject request. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleSignatureUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !user) return;

    setIsUploading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}/signatures/${Date.now()}.${fileExt}`;
      
      const { error: uploadError } = await supabase.storage
        .from('user-uploads')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      // Get signed URL since bucket is now private
      const { data: signedData } = await supabase.storage
        .from('user-uploads')
        .createSignedUrl(fileName, 60 * 60 * 24 * 7); // 7 days

      setSignatureUrl(signedData?.signedUrl || null);
      setSignatureUploaded(true);
      
      toast({
        title: "Signature Uploaded",
        description: "Your digital signature has been saved.",
      });
    } catch (error) {
      toast({
        title: "Upload Failed",
        description: "Failed to upload signature. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const pendingRequests = requests?.filter((r) => r.status === "pending") || [];
  const processedRequests = requests?.filter((r) => r.status !== "pending") || [];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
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
                      <div 
                        className="flex-1 border-2 border-dashed border-border rounded-xl p-6 text-center bg-muted/30 cursor-pointer hover:bg-muted/50 transition-colors"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        {isUploading ? (
                          <Loader2 className="w-8 h-8 text-primary mx-auto mb-2 animate-spin" />
                        ) : (
                          <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                        )}
                        <p className="text-sm text-muted-foreground">
                          {isUploading ? "Uploading..." : "Click to upload signature image"}
                        </p>
                      </div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleSignatureUpload}
                      />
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
                      id={request.id}
                      userName="Traveler"
                      destination={request.destination_name}
                      startDate={new Date(request.start_date).toLocaleDateString()}
                      endDate={new Date(request.end_date).toLocaleDateString()}
                      status={request.status as "pending" | "approved" | "rejected"}
                      hasSignature={!!request.certificate_url}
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
                      id={request.id}
                      userName="Traveler"
                      destination={request.destination_name}
                      startDate={new Date(request.start_date).toLocaleDateString()}
                      endDate={new Date(request.end_date).toLocaleDateString()}
                      status={request.status as "pending" | "approved" | "rejected"}
                      hasSignature={!!request.certificate_url}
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
