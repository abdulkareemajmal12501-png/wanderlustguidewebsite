import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Phone, Compass, ArrowLeft, Lock, Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";

// Validation schemas
const emailSchema = z.string().email("Please enter a valid email address");
const phoneSchema = z.string().regex(/^\+[1-9]\d{6,14}$/, "Please use international format: +[country code][number]");
const passwordSchema = z.string().min(8, "Password must be at least 8 characters");

type RecoveryMethod = "email" | "phone";
type Step = "method" | "otp" | "reset";

const ForgotPassword = () => {
  const [step, setStep] = useState<Step>("method");
  const [recoveryMethod, setRecoveryMethod] = useState<RecoveryMethod>("email");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  // Format phone number to E.164 format
  const formatPhoneE164 = (phoneNumber: string): string => {
    let cleaned = phoneNumber.replace(/[^\d+]/g, '');
    if (cleaned && !cleaned.startsWith('+')) {
      cleaned = '+' + cleaned;
    }
    return cleaned;
  };

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate input based on recovery method
    if (recoveryMethod === "email") {
      const result = emailSchema.safeParse(email);
      if (!result.success) {
        toast({
          title: "Invalid Email",
          description: result.error.errors[0].message,
          variant: "destructive",
        });
        return;
      }
    } else {
      const formattedPhone = formatPhoneE164(phone);
      const result = phoneSchema.safeParse(formattedPhone);
      if (!result.success) {
        toast({
          title: "Invalid Phone Number",
          description: result.error.errors[0].message,
          variant: "destructive",
        });
        return;
      }
      setPhone(formattedPhone);
    }

    setIsLoading(true);
    try {
      if (recoveryMethod === "email") {
        // For email, send OTP
        const { error } = await supabase.auth.signInWithOtp({
          email,
        });

        if (error) throw error;

        toast({
          title: "OTP Sent",
          description: `Verification code sent to ${email}`,
        });
        setStep("otp");
      } else {
        // For phone, send OTP
        const formattedPhone = formatPhoneE164(phone);
        const { error } = await supabase.auth.signInWithOtp({
          phone: formattedPhone,
        });

        if (error) {
          let errorMessage = error.message;
          if (error.message.includes('Phone provider')) {
            errorMessage = "Phone authentication is not enabled. Please use email recovery.";
          } else if (error.message.includes('Invalid phone')) {
            errorMessage = "Invalid phone number. Please use format: +[country code][number]";
          }
          throw new Error(errorMessage);
        }

        toast({
          title: "OTP Sent",
          description: `Verification code sent to ${formattedPhone}`,
        });
        setStep("otp");
      }
    } catch (error: unknown) {
      console.error('Error sending reset code:', error);
      const errorMessage = error instanceof Error ? error.message : "Failed to send reset code. Please try again.";
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (otp.length !== 6) {
      toast({
        title: "Invalid OTP",
        description: "Please enter the 6-digit code.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      let verifyParams: { email?: string; phone?: string; token: string; type: string };
      if (recoveryMethod === "email") {
        verifyParams = {
          email,
          token: otp,
          type: 'email',
        };
      } else {
        const formattedPhone = formatPhoneE164(phone);
        verifyParams = {
          phone: formattedPhone,
          token: otp,
          type: 'sms',
        };
      }

      const { error } = await supabase.auth.verifyOtp(verifyParams);

      if (error) throw error;

      toast({
        title: "Verified!",
        description: `${recoveryMethod === "email" ? "Email" : "Phone number"} verified. Set your new password.`,
      });
      setStep("reset");
    } catch (error: unknown) {
      console.error('Error verifying OTP:', error);
      const errorMessage = error instanceof Error ? error.message : "Invalid or expired code. Please try again.";
      toast({
        title: "Verification Failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate password
    const passwordResult = passwordSchema.safeParse(newPassword);
    if (!passwordResult.success) {
      toast({
        title: "Invalid Password",
        description: passwordResult.error.errors[0].message,
        variant: "destructive",
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      toast({
        title: "Passwords Don't Match",
        description: "Please ensure both passwords are the same.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) throw error;

      toast({
        title: "Password Updated!",
        description: "Your password has been reset successfully.",
      });
      navigate('/login');
    } catch (error: unknown) {
      console.error('Error resetting password:', error);
      const errorMessage = error instanceof Error ? error.message : "Failed to reset password. Please try again.";
      toast({
        title: "Reset Failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setIsLoading(true);
    try {
      const formattedPhone = formatPhoneE164(phone);
      const { error } = await supabase.auth.signInWithOtp({
        phone: formattedPhone,
      });

      if (error) throw error;

      toast({
        title: "Code Resent",
        description: `New verification code sent to ${formattedPhone}`,
      });
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Failed to resend code.";
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 mb-12">
            <div className="w-10 h-10 rounded-xl bg-gradient-hero flex items-center justify-center shadow-travel-sm">
              <Compass className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-semibold text-foreground">
              Wanderlust
            </span>
          </Link>

          {/* Back Link */}
          <Link 
            to="/login" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Login
          </Link>

          <h1 className="font-display text-3xl font-bold text-foreground mb-2">
            {step === "method" && "Forgot Password?"}
            {step === "otp" && "Verify Your Phone"}
            {step === "reset" && "Set New Password"}
          </h1>
          <p className="text-muted-foreground mb-8">
            {step === "method" && "Choose how you'd like to reset your password"}
            {step === "otp" && "Enter the 6-digit code sent to your phone"}
            {step === "reset" && "Create a strong password for your account"}
          </p>

          {/* Step 1: Choose Recovery Method */}
          {step === "method" && (
            <form onSubmit={handleSendCode} className="space-y-6">
              <RadioGroup
                value={recoveryMethod}
                onValueChange={(value) => setRecoveryMethod(value as RecoveryMethod)}
                className="grid grid-cols-2 gap-4"
              >
                <div>
                  <RadioGroupItem
                    value="email"
                    id="email-method"
                    className="peer sr-only"
                  />
                  <Label
                    htmlFor="email-method"
                    className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-muted bg-card p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary cursor-pointer transition-all"
                  >
                    <Mail className="w-6 h-6" />
                    <span className="text-sm font-medium">Email</span>
                  </Label>
                </div>
                <div>
                  <RadioGroupItem
                    value="phone"
                    id="phone-method"
                    className="peer sr-only"
                  />
                  <Label
                    htmlFor="phone-method"
                    className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-muted bg-card p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary cursor-pointer transition-all"
                  >
                    <Phone className="w-6 h-6" />
                    <span className="text-sm font-medium">Phone</span>
                  </Label>
                </div>
              </RadioGroup>

              {recoveryMethod === "email" ? (
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-11 h-12"
                      disabled={isLoading}
                      required
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    We'll send a password reset link to your email
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+919876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="pl-11 h-12"
                      disabled={isLoading}
                      required
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Use international format (e.g., +91 for India)
                  </p>
                </div>
              )}

              <Button 
                type="submit" 
                variant="hero" 
                size="lg" 
                className="w-full" 
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  recoveryMethod === "email" ? "Send Reset Link" : "Send OTP"
                )}
              </Button>
            </form>
          )}

          {/* Step 2: OTP Verification (Phone only) */}
          {step === "otp" && (
            <form onSubmit={handleVerifyOTP} className="space-y-6">
              <div className="space-y-4">
                <Label>Verification Code</Label>
                <div className="flex justify-center">
                  <InputOTP
                    maxLength={6}
                    value={otp}
                    onChange={(value) => setOtp(value)}
                    disabled={isLoading}
                  >
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>
                </div>
                <p className="text-center text-sm text-muted-foreground">
                  Code sent to {phone}
                </p>
              </div>

              <Button 
                type="submit" 
                variant="hero" 
                size="lg" 
                className="w-full" 
                disabled={isLoading || otp.length !== 6}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  "Verify Code"
                )}
              </Button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={handleResendOTP}
                  disabled={isLoading}
                  className="text-sm text-primary hover:underline disabled:opacity-50"
                >
                  Didn't receive the code? Resend
                </button>
              </div>

              <Button
                type="button"
                variant="outline"
                size="lg"
                className="w-full"
                onClick={() => {
                  setStep("method");
                  setOtp("");
                }}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Change Recovery Method
              </Button>
            </form>
          )}

          {/* Step 3: Set New Password */}
          {step === "reset" && (
            <form onSubmit={handleResetPassword} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="newPassword">New Password</Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="newPassword"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="pl-11 pr-11 h-12"
                    disabled={isLoading}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="pl-11 pr-11 h-12"
                    disabled={isLoading}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <Button 
                type="submit" 
                variant="hero" 
                size="lg" 
                className="w-full" 
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Resetting...
                  </>
                ) : (
                  "Reset Password"
                )}
              </Button>
            </form>
          )}

          <p className="mt-8 text-center text-muted-foreground">
            Remember your password?{" "}
            <Link to="/login" className="text-primary hover:underline font-medium">
              Sign In
            </Link>
          </p>
        </motion.div>
      </div>

      {/* Right Side - Image */}
      <div className="hidden lg:block flex-1 relative">
        <div className="absolute inset-0 bg-gradient-hero" />
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200"
          alt="Recovery"
          className="w-full h-full object-cover mix-blend-overlay opacity-50"
        />
        <div className="absolute inset-0 flex items-center justify-center p-16">
          <div className="text-center text-primary-foreground">
            <h2 className="font-display text-4xl font-bold mb-4">
              Secure Recovery
            </h2>
            <p className="text-primary-foreground/80 max-w-md">
              Reset your password securely using your email or phone number. 
              Your account safety is our priority.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
