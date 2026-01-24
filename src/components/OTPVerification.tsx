import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowLeft, RefreshCw, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@/components/ui/input-otp";

type VerificationMethod = "email" | "phone";

interface OTPVerificationProps {
  email?: string;
  phone?: string;
  method: VerificationMethod;
  onVerify: (otp: string) => Promise<void>;
  onResend: () => Promise<void>;
  onBack: () => void;
  isLoading?: boolean;
}

const OTPVerification = ({
  email,
  phone,
  method,
  onVerify,
  onResend,
  onBack,
  isLoading = false,
}: OTPVerificationProps) => {
  const [otp, setOtp] = useState("");
  const [resendTimer, setResendTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [isResending, setIsResending] = useState(false);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [resendTimer]);

  const handleResend = async () => {
    if (!canResend) return;
    setIsResending(true);
    try {
      await onResend();
      setResendTimer(60);
      setCanResend(false);
    } finally {
      setIsResending(false);
    }
  };

  const handleVerify = async () => {
    if (otp.length === 6) {
      await onVerify(otp);
    }
  };

  const isEmail = method === "email";
  const destination = isEmail ? email : phone;
  const Icon = isEmail ? Mail : Phone;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="w-full max-w-md"
    >
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to registration
      </button>

      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
        <Icon className="w-8 h-8 text-primary" />
      </div>

      <h1 className="font-display text-3xl font-bold text-foreground mb-2">
        Verify your {isEmail ? "email" : "phone number"}
      </h1>
      <p className="text-muted-foreground mb-8">
        We've sent a 6-digit verification code to{" "}
        <span className="font-medium text-foreground">{destination}</span>
      </p>

      <div className="space-y-6">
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
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </div>

        <Button
          onClick={handleVerify}
          variant="hero"
          size="lg"
          className="w-full"
          disabled={otp.length !== 6 || isLoading}
        >
          {isLoading ? "Verifying..." : `Verify ${isEmail ? "Email" : "Phone"}`}
        </Button>

        <div className="text-center">
          <p className="text-muted-foreground text-sm">
            Didn't receive the code?{" "}
            {canResend ? (
              <button
                onClick={handleResend}
                disabled={isResending}
                className="text-primary hover:underline font-medium inline-flex items-center gap-1"
              >
                {isResending ? (
                  <>
                    <RefreshCw className="w-3 h-3 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Resend code"
                )}
              </button>
            ) : (
              <span className="text-muted-foreground">
                Resend in {resendTimer}s
              </span>
            )}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export { OTPVerification };
