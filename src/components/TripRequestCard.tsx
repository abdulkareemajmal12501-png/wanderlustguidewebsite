import { motion } from "framer-motion";
import { MapPin, Calendar, User, FileSignature } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";

interface TripRequestCardProps {
  id: string;
  userName: string;
  destination: string;
  startDate: string;
  endDate: string;
  status: "pending" | "approved" | "rejected" | "review";
  hasSignature?: boolean;
  onApprove?: () => void;
  onReject?: () => void;
  showActions?: boolean;
  delay?: number;
}

export function TripRequestCard({
  userName,
  destination,
  startDate,
  endDate,
  status,
  hasSignature = false,
  onApprove,
  onReject,
  showActions = false,
  delay = 0,
}: TripRequestCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="bg-card rounded-2xl p-6 shadow-travel-sm hover:shadow-travel-md transition-all duration-300"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <div>
          <h3 className="font-display text-lg font-semibold text-foreground mb-1">
            Trip to {destination}
          </h3>
          <StatusBadge status={status} />
        </div>
        {hasSignature && (
          <div className="flex items-center gap-2 text-sm text-forest">
            <FileSignature className="w-4 h-4" />
            <span>Signature verified</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <User className="w-4 h-4" />
          <span>{userName}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4" />
          <span>{destination}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="w-4 h-4" />
          <span>{startDate} - {endDate}</span>
        </div>
      </div>

      {showActions && status === "pending" && (
        <div className="flex gap-3 pt-4 border-t border-border">
          <Button variant="hero" size="sm" onClick={onApprove} className="flex-1">
            Approve
          </Button>
          <Button variant="outline" size="sm" onClick={onReject} className="flex-1">
            Reject
          </Button>
        </div>
      )}
    </motion.div>
  );
}
