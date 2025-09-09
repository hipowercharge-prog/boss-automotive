export type Role = "OWNER" | "ADVISOR" | "TECHNICIAN" | "CUSTOMER";

export interface User {
  id: string;
  email: string;
  passwordHash: string;
  role: Role;
  name: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  vehicles: Vehicle[];
}

export interface Vehicle {
  id: string;
  vin: string;
  plate: string;
  make: string;
  model: string;
  year: number;
  customerId: string;
}

export type RepairOrderStatus =
  | "Scheduled"
  | "InService"
  | "AwaitingApproval"
  | "AwaitingParts"
  | "ReadyForPickup"
  | "Delivered"
  | "Cancelled";

export interface RepairOrder {
  id: string;
  vehicleId: string;
  status: RepairOrderStatus;
  scheduledAt: string;
  assignedTo?: string;
  notes?: string;
}

export interface EstimateLineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  gst: number; // 10% GST included
  approved: boolean;
}

export interface Estimate {
  id: string;
  repairOrderId: string;
  items: EstimateLineItem[];
  gst: number; // 10% GST
  total: number;
}

export interface Invoice {
  id: string;
  estimateId: string;
  customerId: string;
  total: number;
  gst: number; // 10% GST
  paid: boolean;
  stripeSessionId?: string;
}

export interface Notification {
  id: string;
  type: "email" | "sms";
  to: string;
  content: string;
  sentAt: string;
  status: "sent" | "failed";
  relatedTo: string; // repairOrderId, estimateId, etc.
}