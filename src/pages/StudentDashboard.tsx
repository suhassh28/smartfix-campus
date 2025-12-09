import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { ComplaintCard } from "@/components/complaint/ComplaintCard";
import { ComplaintForm } from "@/components/complaint/ComplaintForm";
import { AIChatbot } from "@/components/chat/AIChatbot";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { mockComplaints, mockUser } from "@/lib/mockData";
import { Complaint, ComplaintCategory } from "@/types/complaint";
import { Plus, User, Building, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function StudentDashboard() {
  const { toast } = useToast();
  const [complaints, setComplaints] = useState<Complaint[]>(mockComplaints);
  const [showForm, setShowForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data: {
    title: string;
    description: string;
    category: ComplaintCategory;
    images: File[];
  }) => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const newComplaint: Complaint = {
      id: `c-${Date.now()}`,
      title: data.title,
      description: data.description,
      category: data.category,
      status: "pending",
      images: data.images.map((f) => URL.createObjectURL(f)),
      studentId: mockUser.id,
      studentName: mockUser.name,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setComplaints([newComplaint, ...complaints]);
    setShowForm(false);
    setIsSubmitting(false);

    toast({
      title: "Complaint Submitted!",
      description: "Your complaint has been registered and forwarded to the relevant department.",
    });
  };

  const stats = {
    total: complaints.length,
    pending: complaints.filter((c) => c.status === "pending").length,
    inProgress: complaints.filter((c) => c.status === "in-progress").length,
    resolved: complaints.filter((c) => c.status === "resolved").length,
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold mb-1">Student Dashboard</h1>
            <p className="text-muted-foreground">Manage your complaints and track status</p>
          </div>
          <Button variant="hero" onClick={() => setShowForm(true)}>
            <Plus className="w-4 h-4 mr-2" />
            New Complaint
          </Button>
        </div>

        {/* User Info Card */}
        <div className="bg-card rounded-xl p-5 shadow-card mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full gradient-hero flex items-center justify-center">
              <User className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h2 className="font-semibold">{mockUser.name}</h2>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Building className="w-4 h-4" />
                <span>{mockUser.hostelBlock} • Room {mockUser.roomNumber}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-card rounded-xl p-4 shadow-card">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <AlertCircle className="w-4 h-4" />
              <span className="text-sm">Total</span>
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
        <Tabs defaultValue="all" className="space-y-4">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="pending">
              Pending
              {stats.pending > 0 && (
                <Badge variant="pending" className="ml-2">{stats.pending}</Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="in-progress">
              In Progress
              {stats.inProgress > 0 && (
                <Badge variant="inProgress" className="ml-2">{stats.inProgress}</Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="resolved">Resolved</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="grid md:grid-cols-2 gap-4">
            {complaints.map((complaint) => (
              <ComplaintCard key={complaint.id} complaint={complaint} />
            ))}
          </TabsContent>

          <TabsContent value="pending" className="grid md:grid-cols-2 gap-4">
            {complaints
              .filter((c) => c.status === "pending")
              .map((complaint) => (
                <ComplaintCard key={complaint.id} complaint={complaint} />
              ))}
          </TabsContent>

          <TabsContent value="in-progress" className="grid md:grid-cols-2 gap-4">
            {complaints
              .filter((c) => c.status === "in-progress")
              .map((complaint) => (
                <ComplaintCard key={complaint.id} complaint={complaint} />
              ))}
          </TabsContent>

          <TabsContent value="resolved" className="grid md:grid-cols-2 gap-4">
            {complaints
              .filter((c) => c.status === "resolved")
              .map((complaint) => (
                <ComplaintCard key={complaint.id} complaint={complaint} />
              ))}
          </TabsContent>
        </Tabs>

        {complaints.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">No complaints yet</p>
            <Button variant="hero" onClick={() => setShowForm(true)}>
              Submit your first complaint
            </Button>
          </div>
        )}
      </main>

      {/* New Complaint Dialog */}
      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>New Complaint</DialogTitle>
          </DialogHeader>
          <ComplaintForm onSubmit={handleSubmit} isLoading={isSubmitting} />
        </DialogContent>
      </Dialog>

      <AIChatbot />
    </div>
  );
}
