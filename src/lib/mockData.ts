import { Complaint, User } from "@/types/complaint";

export const mockUser: User = {
  id: "user-1",
  name: "Rahul Sharma",
  email: "rahul.sharma@college.edu",
  role: "student",
  roomNumber: "A-204",
  hostelBlock: "Block A",
};

export const mockComplaints: Complaint[] = [
  {
    id: "c-1",
    title: "Fan not working in room",
    description: "The ceiling fan in my room has stopped working since yesterday. It makes a clicking noise when turned on but doesn't rotate.",
    category: "electricity",
    status: "in-progress",
    images: [],
    studentId: "user-1",
    studentName: "Rahul Sharma",
    departmentId: "dept-electrical",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    estimatedResolution: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
  },
  {
    id: "c-2",
    title: "No water supply in bathroom",
    description: "There has been no water supply in the bathroom since this morning. The taps are completely dry.",
    category: "water",
    status: "pending",
    images: [],
    studentId: "user-1",
    studentName: "Rahul Sharma",
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
  },
  {
    id: "c-3",
    title: "WiFi connection very slow",
    description: "The WiFi speed has been extremely slow for the past week. Online classes are getting disrupted frequently.",
    category: "wifi",
    status: "resolved",
    images: [],
    resolutionImages: [],
    resolutionDescription: "Router was replaced and signal boosters installed on the floor. Speed has been restored to normal levels.",
    rating: 4,
    studentId: "user-1",
    studentName: "Rahul Sharma",
    departmentId: "dept-network",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
];

export const mockStats = {
  totalComplaints: 156,
  resolved: 89,
  inProgress: 42,
  pending: 25,
  avgResolutionTime: "2.5 days",
  satisfactionRate: "4.2/5",
};
