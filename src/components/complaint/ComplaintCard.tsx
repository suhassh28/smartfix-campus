import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Complaint, 
  categoryLabels, 
  categoryIcons, 
  statusLabels 
} from "@/types/complaint";
import { Clock, ArrowRight, Star } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface ComplaintCardProps {
  complaint: Complaint;
  onClick?: () => void;
}

export function ComplaintCard({ complaint, onClick }: ComplaintCardProps) {
  const statusVariant = {
    pending: "pending",
    "in-progress": "inProgress",
    resolved: "success",
  } as const;

  return (
    <div 
      className="group bg-card rounded-xl p-5 shadow-card hover:shadow-card-hover transition-all duration-300 cursor-pointer hover:-translate-y-0.5"
      onClick={onClick}
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-xl">
            {categoryIcons[complaint.category]}
          </div>
          <div>
            <h3 className="font-semibold text-sm line-clamp-1">{complaint.title}</h3>
            <p className="text-xs text-muted-foreground">{categoryLabels[complaint.category]}</p>
          </div>
        </div>
        <Badge variant={statusVariant[complaint.status]}>
          {statusLabels[complaint.status]}
        </Badge>
      </div>

      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
        {complaint.description}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Clock className="w-3.5 h-3.5" />
          <span>{formatDistanceToNow(complaint.createdAt, { addSuffix: true })}</span>
        </div>

        {complaint.status === "resolved" && complaint.rating && (
          <div className="flex items-center gap-1 text-warning">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span className="text-xs font-medium">{complaint.rating}/5</span>
          </div>
        )}

        <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
          View <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </div>
  );
}
