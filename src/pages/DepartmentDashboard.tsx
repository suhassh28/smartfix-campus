import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { mockComplaints } from "@/lib/mockData";
import { Complaint, categoryLabels, statusLabels, ComplaintStatus } from "@/types/complaint";
import { 
  Zap, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Camera,
  X,
  ArrowRight
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { useToast } from "@/hooks/use-toast";

export default function DepartmentDashboard() {
  const { toast } = useToast();
  const [complaints, setComplaints] = useState<Complaint[]>(
    mockComplaints.filter((c) => c.category === "electricity")
  );
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [resolutionText, setResolutionText] = useState("");
  const [resolutionImages, setResolutionImages] = useState<File[]>([]);

  const stats = {
    total: complaints.length,
    pending: complaints.filter((c) => c.status === "pending").length,
    inProgress: complaints.filter((c) => c.status === "in-progress").length,
    resolved: complaints.filter((c) => c.status === "resolved").length,
  };

  const statusVariant = {
    pending: "pending",
    "in-progress": "inProgress",
    resolved: "success",
  } as const;

  const handleStatusUpdate = (id: string, newStatus: ComplaintStatus) => {
    setComplaints((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status: newStatus, updatedAt: new Date() } : c
      )
    );
    toast({
      title: "Status Updated",
      description: `Complaint marked as ${statusLabels[newStatus]}`,
    });
  };

  const handleResolve = () => {
    if (!selectedComplaint || !resolutionText.trim()) return;

    setComplaints((prev) =>
      prev.map((c) =>
        c.id === selectedComplaint.id
          ? {
              ...c,
              status: "resolved" as ComplaintStatus,
              resolutionDescription: resolutionText,
              resolutionImages: resolutionImages.map((f) => URL.createObjectURL(f)),
              updatedAt: new Date(),
            }
          : c
      )
    );

    toast({
      title: "Complaint Resolved!",
      description: "The student has been notified.",
    });

    setSelectedComplaint(null);
    setResolutionText("");
    setResolutionImages([]);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (resolutionImages.length + files.length > 3) {
      toast({ title: "Maximum 3 images allowed", variant: "destructive" });
      return;
    }
    setResolutionImages([...resolutionImages, ...files]);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center">
            <Zap className="w-6 h-6 text-yellow-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Electrical Department</h1>
            <p className="text-muted-foreground">Manage assigned complaints</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-card rounded-xl p-4 shadow-card">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <AlertCircle className="w-4 h-4" />
              <span className="text-sm">Assigned</span>
            </div>
            <p className="text-2xl font-bold">{stats.total}</p>
          </div>
          <div className="bg-card rounded-xl p-4 shadow-card">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Clock className="w-4 h-4" />
              <span className="text-sm">Pending</span>
            </div>
            <p className="text-2xl font-bold text-muted-foreground">{stats.pending}</p>
          </div>
          <div className="bg-card rounded-xl p-4 shadow-card">
            <div className="flex items-center gap-2 text-primary mb-1">
              <Clock className="w-4 h-4" />
              <span className="text-sm">In Progress</span>
            </div>
            <p className="text-2xl font-bold text-primary">{stats.inProgress}</p>
          </div>
          <div className="bg-card rounded-xl p-4 shadow-card">
            <div className="flex items-center gap-2 text-success mb-1">
              <CheckCircle className="w-4 h-4" />
              <span className="text-sm">Resolved</span>
            </div>
            <p className="text-2xl font-bold text-success">{stats.resolved}</p>
          </div>
        </div>

        {/* Complaints List */}
        <div className="space-y-4">
          {complaints.map((complaint) => (
            <div
              key={complaint.id}
              className="bg-card rounded-xl p-5 shadow-card"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="font-semibold mb-1">{complaint.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    By {complaint.studentName} •{" "}
                    {formatDistanceToNow(complaint.createdAt, { addSuffix: true })}
                  </p>
                  <p className="text-sm">{complaint.description}</p>
                </div>
                <Badge variant={statusVariant[complaint.status]}>
                  {statusLabels[complaint.status]}
                </Badge>
              </div>

              <div className="flex flex-wrap gap-2">
                {complaint.status === "pending" && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleStatusUpdate(complaint.id, "in-progress")}
                  >
                    Start Working
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                )}
                {complaint.status === "in-progress" && (
                  <Button
                    variant="success"
                    size="sm"
                    onClick={() => setSelectedComplaint(complaint)}
                  >
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Mark Resolved
                  </Button>
                )}
                {complaint.status === "resolved" && complaint.resolutionDescription && (
                  <div className="w-full mt-2 p-3 bg-success/5 rounded-lg border border-success/20">
                    <p className="text-sm font-medium text-success mb-1">Resolution:</p>
                    <p className="text-sm text-muted-foreground">
                      {complaint.resolutionDescription}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {complaints.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            No complaints assigned to this department
          </div>
        )}
      </main>

      {/* Resolution Dialog */}
      <Dialog open={!!selectedComplaint} onOpenChange={() => setSelectedComplaint(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Mark as Resolved</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">
                Resolution Description *
              </label>
              <Textarea
                placeholder="Describe how the issue was resolved..."
                value={resolutionText}
                onChange={(e) => setResolutionText(e.target.value)}
                rows={4}
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">
                Upload Photos (Optional)
              </label>
              <div className="flex flex-wrap gap-3">
                {resolutionImages.map((image, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={URL.createObjectURL(image)}
                      alt={`Upload ${index + 1}`}
                      className="w-20 h-20 rounded-lg object-cover border border-border"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setResolutionImages(resolutionImages.filter((_, i) => i !== index))
                      }
                      className="absolute -top-2 -right-2 w-6 h-6 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                {resolutionImages.length < 3 && (
                  <label className="w-20 h-20 rounded-lg border-2 border-dashed border-border hover:border-primary hover:bg-primary/5 flex flex-col items-center justify-center cursor-pointer transition-colors">
                    <Camera className="w-6 h-6 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground mt-1">Add</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="ghost" onClick={() => setSelectedComplaint(null)}>
              Cancel
            </Button>
            <Button
              variant="success"
              onClick={handleResolve}
              disabled={!resolutionText.trim()}
            >
              <CheckCircle className="w-4 h-4 mr-1" />
              Confirm Resolution
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
