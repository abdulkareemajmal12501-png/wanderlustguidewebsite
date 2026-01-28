import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, Compass, User, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { OTPVerification } from "@/components/OTPVerification";
import { supabase } from "@/integrations/supabase/client";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type RegistrationStep = "form" | "otp";
type VerificationMethod = "email" | "phone";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState<RegistrationStep>("form");
  const [verificationMethod, setVerificationMethod] = useState<VerificationMethod>("email");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });
  const { toast } = useToast();
  const { signUp } = useAuth();
  const navigate = useNavigate();

  // Format phone number to E.164 format
  const formatPhoneE164 = (phone: string): string => {
    // Remove all non-digit characters except leading +
    let cleaned = phone.replace(/[^\d+]/g, '');
    
    // Ensure it starts with +
    if (cleaned && !cleaned.startsWith('+')) {
      // Assume it needs a + prefix
      cleaned = '+' + cleaned;
    }
    
    return cleaned;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.fullName || !formData.email || !formData.password) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    if (verificationMethod === "phone") {
      if (!formData.phone) {
        toast({
          title: "Error",
          description: "Please enter your phone number for phone verification.",
          variant: "destructive",
        });
        return;
      }
      
      // Validate phone format (must be E.164: +[country code][number])
      const formattedPhone = formatPhoneE164(formData.phone);
      if (!/^\+[1-9]\d{6,14}$/.test(formattedPhone)) {
        toast({
          title: "Invalid Phone Format",
          description: "Please use international format: +[country code][number] (e.g., +919876543210)",
          variant: "destructive",
        });
        return;
      }
    }

    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Error",
        description: "Passwords do not match.",
        variant: "destructive",
      });
      return;
    }

    if (formData.password.length < 6) {
      toast({
        title: "Error",
        description: "Password must be at least 6 characters.",
        variant: "destructive",
      });
      return;
    }

    if (!formData.agreeTerms) {
      toast({
        title: "Error",
        description: "Please agree to the terms and conditions.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      if (verificationMethod === "phone") {
        // Phone verification flow - format phone to E.164
        const formattedPhone = formatPhoneE164(formData.phone);
        
        const { error } = await supabase.auth.signInWithOtp({
          phone: formattedPhone,
          options: {
            data: {
              full_name: formData.fullName,
              email: formData.email,
            },
          },
        });

        if (error) {
          let errorMessage = error.message;
          
          // Provide more helpful error messages
          if (error.message.includes('Phone provider')) {
            errorMessage = "Phone authentication is not enabled. Please contact support or use email registration.";
          } else if (error.message.includes('Invalid phone')) {
            errorMessage = "Invalid phone number. Please use format: +[country code][number] (e.g., +919876543210)";
          }
          
          toast({
            title: "Failed to send code",
            description: errorMessage,
            variant: "destructive",
          });
        } else {
          // Update formData with formatted phone for verification step
          setFormData(prev => ({ ...prev, phone: formattedPhone }));
          toast({
            title: "Verification code sent!",
            description: `SMS sent to ${formattedPhone}. Please enter the 6-digit code.`,
          });
          setStep("otp");
        }
      } else {
        // Email + password signup (auto-confirmed)
        const { error } = await signUp(
          formData.email,
          formData.password,
          formData.fullName,
          formData.phone || undefined
        );

        if (error) {
          toast({
            title: "Registration failed",
            description: error.message,
            variant: "destructive",
          });
        } else {
          toast({
            title: "Account created!",
            description: "Welcome to Wanderlust. You are now signed in.",
          });
          navigate("/");
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async (otp: string) => {
    setIsLoading(true);
    try {
      if (verificationMethod === "phone") {
        const { error } = await supabase.auth.verifyOtp({
          phone: formData.phone,
          token: otp,
          type: "sms",
        });

        if (error) {
          toast({
            title: "Verification failed",
            description: error.message,
            variant: "destructive",
          });
        } else {
          // After phone verification, update the user with email and password
          const { error: updateError } = await supabase.auth.updateUser({
            email: formData.email,
            password: formData.password,
          });

          if (updateError) {
            console.error("Failed to update user:", updateError);
          }

          toast({
            title: "Phone verified!",
            description: "Welcome to Wanderlust. You are now signed in.",
          });
          navigate("/");
        }
      } else {
        const { error } = await supabase.auth.verifyOtp({
          email: formData.email,
          token: otp,
          type: "email",
        });

        if (error) {
          toast({
            title: "Verification failed",
            description: error.message,
            variant: "destructive",
          });
        } else {
          // After email OTP verification, update the user with password
          const { error: updateError } = await supabase.auth.updateUser({
            password: formData.password,
          });

          if (updateError) {
            console.error("Failed to set password:", updateError);
          }

          toast({
            title: "Email verified!",
            description: "Welcome to Wanderlust. You are now signed in.",
          });
          navigate("/");
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    try {
      if (verificationMethod === "phone") {
        const { error } = await supabase.auth.signInWithOtp({
          phone: formData.phone,
        });

        if (error) {
          toast({
            title: "Failed to resend code",
            description: error.message,
            variant: "destructive",
          });
        } else {
          toast({
            title: "Code resent!",
            description: "Please check your phone for the new SMS code.",
          });
        }
      } else {
        const { error } = await supabase.auth.signInWithOtp({
          email: formData.email,
        });

        if (error) {
          toast({
            title: "Failed to resend code",
            description: error.message,
            variant: "destructive",
          });
        } else {
          toast({
            title: "Code resent!",
            description: "Please check your email for the new 6-digit code.",
          });
        }
      }
    } catch {
      toast({
        title: "Error",
        description: "Failed to resend verification code.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Side - Image */}
      <div className="hidden lg:block flex-1 relative">
        <div className="absolute inset-0 bg-gradient-hero" />
        <img
          src="https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=1200"
          alt="Travel"
          className="w-full h-full object-cover mix-blend-overlay opacity-50"
        />
        <div className="absolute inset-0 flex items-center justify-center p-16">
          <div className="text-center text-primary-foreground">
            <h2 className="font-display text-4xl font-bold mb-4">
              {step === "form" ? "Join the Adventure" : "Almost There!"}
            </h2>
            <p className="text-primary-foreground/80 max-w-md">
              {step === "form"
                ? "Create your account and unlock access to expert guides, curated destinations, and unforgettable experiences."
                : `Just one more step to verify your ${verificationMethod === "email" ? "email" : "phone number"} and start your journey with us.`}
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Form or OTP */}
      <div className="flex-1 flex items-center justify-center p-8 overflow-y-auto">
        {step === "otp" ? (
          <OTPVerification
            email={formData.email}
            phone={formData.phone}
            method={verificationMethod}
            onVerify={handleVerifyOTP}
            onResend={handleResendOTP}
            onBack={() => setStep("form")}
            isLoading={isLoading}
          />
        ) : (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full max-w-md"
          >
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 rounded-xl bg-gradient-hero flex items-center justify-center shadow-travel-sm">
                <Compass className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-display text-xl font-semibold text-foreground">
                Wanderlust
              </span>
            </Link>

            <h1 className="font-display text-3xl font-bold text-foreground mb-2">
              Create account
            </h1>
            <p className="text-muted-foreground mb-8">
              Start your journey with Wanderlust today
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name *</Label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="John Doe"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="pl-11 h-12"
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="pl-11 h-12"
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">
                  Phone {verificationMethod === "phone" ? "*" : "(Optional)"}
                </Label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+919876543210"
                    value={formData.phone}
                    onChange={handleChange}
                    className="pl-11 h-12"
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Verification Method</Label>
                <Select
                  value={verificationMethod}
                  onValueChange={(value: VerificationMethod) => setVerificationMethod(value)}
                >
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Select verification method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="email">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        <span>Email + Password (Instant)</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="phone">
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        <span>Phone Verification (SMS OTP)</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password *</Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    className="pl-11 pr-11 h-12"
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password *</Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="pl-11 h-12"
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div className="flex items-start gap-2">
                <Checkbox
                  id="agreeTerms"
                  checked={formData.agreeTerms}
                  onCheckedChange={(checked) =>
                    setFormData((prev) => ({ ...prev, agreeTerms: checked as boolean }))
                  }
                  className="mt-0.5"
                />
                <Label htmlFor="agreeTerms" className="text-sm cursor-pointer">
                  I agree to the{" "}
                  <a href="#" className="text-primary hover:underline">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-primary hover:underline">
                    Privacy Policy
                  </a>
                </Label>
              </div>

              <Button type="submit" variant="hero" size="lg" className="w-full" disabled={isLoading}>
                {isLoading ? "Creating account..." : "Create Account"}
              </Button>
            </form>

            <p className="mt-6 text-center text-muted-foreground">
              Already have an account?{" "}
              <Link to="/login" className="text-primary hover:underline font-medium">
                Sign in
              </Link>
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Register;
