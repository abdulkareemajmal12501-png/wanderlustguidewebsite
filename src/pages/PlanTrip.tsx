import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Users, Send, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { useDestinations } from "@/hooks/useDestinations";
import { useAvailableGuides } from "@/hooks/useGuides";
import { useCreateTripRequest } from "@/hooks/useTripRequests";

const PlanTrip = () => {
  const [formData, setFormData] = useState({
    destination: "",
    startDate: "",
    endDate: "",
    travelers: "",
    guide: "",
    notes: "",
  });
  const { toast } = useToast();
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  
  const { data: destinations, isLoading: destinationsLoading } = useDestinations();
  const { data: guides, isLoading: guidesLoading } = useAvailableGuides();
  const createTripRequest = useCreateTripRequest();

  // Redirect if not logged in
  useEffect(() => {
    if (!authLoading && !user) {
      toast({
        title: "Login required",
        description: "Please sign in to plan a trip",
        variant: "destructive",
      });
      navigate('/login');
    }
  }, [user, authLoading, navigate, toast]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.destination || !formData.startDate || !formData.endDate) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    const selectedDest = destinations?.find(d => d.id === formData.destination);
    if (!selectedDest) {
      toast({
        title: "Error",
        description: "Please select a valid destination.",
        variant: "destructive",
      });
      return;
    }

    try {
      await createTripRequest.mutateAsync({
        destination_id: formData.destination,
        destination_name: `${selectedDest.name}, ${selectedDest.country}`,
        guide_id: formData.guide || undefined,
        start_date: formData.startDate,
        end_date: formData.endDate,
        travelers_count: formData.travelers ? parseInt(formData.travelers) : 1,
        special_requests: formData.notes || undefined,
      });

      toast({
        title: "Trip request submitted!",
        description: "Your request is now pending guide approval. Check your dashboard for updates.",
      });
      
      navigate('/dashboard');
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Failed to submit trip request. Please try again.";
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
  };

  if (authLoading) {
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
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
                Plan Your Trip
              </h1>
              <p className="text-lg text-muted-foreground">
                Tell us about your dream adventure and we'll help make it happen.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card rounded-2xl p-6 sm:p-8 shadow-travel-md"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Destination */}
                <div className="space-y-2">
                  <Label htmlFor="destination">Destination *</Label>
                  <Select
                    value={formData.destination}
                    onValueChange={(value) =>
                      setFormData((prev) => ({ ...prev, destination: value }))
                    }
                    disabled={destinationsLoading}
                  >
                    <SelectTrigger className="h-12">
                      <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
                      <SelectValue placeholder={destinationsLoading ? "Loading..." : "Select your destination"} />
                    </SelectTrigger>
                    <SelectContent>
                      {destinations?.map((dest) => (
                        <SelectItem key={dest.id} value={dest.id}>
                          {dest.name}, {dest.country}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Dates */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="startDate">Start Date *</Label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="startDate"
                        type="date"
                        value={formData.startDate}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            startDate: e.target.value,
                          }))
                        }
                        className="pl-11 h-12"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endDate">End Date *</Label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="endDate"
                        type="date"
                        value={formData.endDate}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            endDate: e.target.value,
                          }))
                        }
                        className="pl-11 h-12"
                      />
                    </div>
                  </div>
                </div>

                {/* Travelers */}
                <div className="space-y-2">
                  <Label htmlFor="travelers">Number of Travelers</Label>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="travelers"
                      type="number"
                      min="1"
                      placeholder="2"
                      value={formData.travelers}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          travelers: e.target.value,
                        }))
                      }
                      className="pl-11 h-12"
                    />
                  </div>
                </div>

                {/* Guide Selection */}
                <div className="space-y-2">
                  <Label htmlFor="guide">Preferred Guide (Optional)</Label>
                  <Select
                    value={formData.guide}
                    onValueChange={(value) =>
                      setFormData((prev) => ({ ...prev, guide: value }))
                    }
                    disabled={guidesLoading}
                  >
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder={guidesLoading ? "Loading..." : "Select a guide or leave for auto-match"} />
                    </SelectTrigger>
                    <SelectContent>
                      {guides?.map((guide) => (
                        <SelectItem key={guide.id} value={guide.id}>
                          {guide.name} - {guide.location}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <Label htmlFor="notes">Special Requests or Notes</Label>
                  <Textarea
                    id="notes"
                    placeholder="Tell us about any special requirements, interests, or preferences..."
                    value={formData.notes}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, notes: e.target.value }))
                    }
                    className="min-h-[120px] resize-none"
                  />
                </div>

                <Button 
                  type="submit" 
                  variant="hero" 
                  size="lg" 
                  className="w-full"
                  disabled={createTripRequest.isPending}
                >
                  {createTripRequest.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Submit Travel Request
                    </>
                  )}
                </Button>
              </form>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-center text-sm text-muted-foreground mt-6"
            >
              By submitting this request, you agree to our Terms of Service.
              Your request will be reviewed by our team and the selected guide.
            </motion.p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PlanTrip;
