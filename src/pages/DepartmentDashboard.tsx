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
import { useComplaints, ComplaintWithProfile, ComplaintStatus } from "@/hooks/useComplaints";
import { useAuth } from "@/hooks/useAuth";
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

const statusLabels: Record<string, string> = {
  pending: "Pending",
  in_progress: "In Progress",
  resolved: "Resolved",
};

export default function DepartmentDashboard() {
  const { toast } = useToast();
  const { userRole } = useAuth();
  const { complaints, loading, updateComplaintStatus, resolveComplaint } = useComplaints();
  const [selectedComplaint, setSelectedComplaint] = useState<ComplaintWithProfile | null>(null);
  const [resolutionText, setResolutionText] = useState("");
  const [resolutionImages, setResolutionImages] = useState<File[]>([]);

  // Filter complaints by department's category
  const departmentCategory = userRole?.department;
  const departmentComplaints = departmentCategory 
    ? complaints.filter(c => c.category === departmentCategory)
    : complaints;

  const stats = {
    total: departmentComplaints.length,
    pending: departmentComplaints.filter((c) => c.status === "pending").length,
    inProgress: departmentComplaints.filter((c) => c.status === "in_progress").length,
    resolved: departmentComplaints.filter((c) => c.status === "resolved").length,
  };

  const statusVariant = {
    pending: "pending",
    in_progress: "inProgress",
    resolved: "success",
  } as const;

  const handleStatusUpdate = async (id: string, newStatus: ComplaintStatus) => {
    await updateComplaintStatus(id, newStatus);
  };

  const handleResolve = async () => {
    if (!selectedComplaint || !resolutionText.trim()) return;

    await resolveComplaint(
      selectedComplaint.id,
      resolutionText,
      [] // TODO: Implement image upload
    );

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

  const categoryIcon = {
    electrical: <Zap className="w-6 h-6 text-yellow-600" />,
    plumbing: <span className="text-2xl">💧</span>,
    wifi: <span className="text-2xl">📶</span>,
    housekeeping: <span className="text-2xl">🧹</span>,
    maintenance: <span className="text-2xl">🔧</span>,
  };

  const categoryName = {
    electrical: "Electrical Department",
    plumbing: "Plumbing Department",
    wifi: "Network/WiFi Team",
    housekeeping: "Housekeeping",
    maintenance: "Maintenance",
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center h-[60vh]">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center">
            {departmentCategory ? categoryIcon[departmentCategory] : <Zap className="w-6 h-6 text-yellow-600" />}
          </div>
          <div>
            <h1 className="text-2xl font-bold">
              {departmentCategory ? categoryName[departmentCategory] : "All Departments"}
            </h1>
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
          {departmentComplaints.map((complaint) => (
            <div
              key={complaint.id}
              className="bg-card rounded-xl p-5 shadow-card"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="font-semibold mb-1">{complaint.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    By {complaint.student_name || 'Unknown'} •{" "}
                    {formatDistanceToNow(new Date(complaint.created_at), { addSuffix: true })}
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
                    onClick={() => handleStatusUpdate(complaint.id, "in_progress")}
                  >
                    Start Working
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                )}
                {complaint.status === "in_progress" && (
                  <Button
                    variant="success"
                    size="sm"
                    onClick={() => setSelectedComplaint(complaint)}
                  >
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Mark Resolved
                  </Button>
                )}
                {complaint.status === "resolved" && complaint.resolution_description && (
                  <div className="w-full mt-2 p-3 bg-success/5 rounded-lg border border-success/20">
                    <p className="text-sm font-medium text-success mb-1">Resolution:</p>
                    <p className="text-sm text-muted-foreground">
                      {complaint.resolution_description}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {departmentComplaints.length === 0 && (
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
