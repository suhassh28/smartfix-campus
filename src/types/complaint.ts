export type ComplaintCategory = 
  | "electricity"
  | "water"
  | "wifi"
  | "cleanliness"
  | "maintenance"
  | "other";

export type ComplaintStatus = "pending" | "in-progress" | "resolved";

export type UserRole = "student" | "admin" | "department";

export interface Complaint {
  id: string;
  title: string;
  description: string;
  category: ComplaintCategory;
  status: ComplaintStatus;
  images: string[];
  resolutionImages?: string[];
  resolutionDescription?: string;
  rating?: number;
  studentId: string;
  studentName: string;
  departmentId?: string;
  createdAt: Date;
  updatedAt: Date;
  estimatedResolution?: Date;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  roomNumber?: string;
  hostelBlock?: string;
  department?: string;
}

export const categoryLabels: Record<ComplaintCategory, string> = {
  electricity: "Electricity",
  water: "Water/Plumbing",
  wifi: "WiFi/Network",
  cleanliness: "Cleanliness",
  maintenance: "Maintenance",
  other: "Other",
};

export const categoryIcons: Record<ComplaintCategory, string> = {
  electricity: "⚡",
  water: "💧",
  wifi: "📶",
  cleanliness: "🧹",
  maintenance: "🔧",
  other: "📋",
};

export const statusLabels: Record<ComplaintStatus, string> = {
  pending: "Pending",
  "in-progress": "In Progress",
  resolved: "Resolved",
};
