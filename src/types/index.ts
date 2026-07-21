/**
 * Core domain types for NanStack — Plot / File Sales & Investor Management System.
 * Defined ahead of schema work so later phases (DB, forms, API) share one source of truth.
 */

export type ID = string;
export type ISODateString = string;

export type PlotFileType = "plot" | "file" | "shop";
export type PlotFileStatus =
  | "Available"
  | "Booked"
  | "Sold"
  | "Cancelled"
  | "On Hold";

export interface PlotFile {
  id: ID;
  projectId: ID;
  type: PlotFileType;
  unitNumber: string;
  block?: string;
  location?: string;
  sizeMarla?: number;
  sizeSqft?: number;
  price: number;
  status: PlotFileStatus;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export interface Buyer {
  id: ID;
  name: string;
  cnic: string;
  contact: string;
  email?: string;
  address?: string;
  createdAt: ISODateString;
}

export type BookingStatus = "Active" | "Completed" | "Cancelled" | "Defaulted";

export interface Booking {
  id: ID;
  plotFileId: ID;
  buyerId: ID;
  paymentPlanId: ID;
  bookingDate: ISODateString;
  totalAmount: number;
  status: BookingStatus;
  createdAt: ISODateString;
}

export type PaymentFrequency = "monthly" | "quarterly";

export interface PaymentPlan {
  id: ID;
  bookingId: ID;
  name: string;
  totalAmount: number;
  downPayment: number;
  frequency: PaymentFrequency;
  numberOfInstallments: number;
  installmentAmount: number;
  startDate: ISODateString;
}

export type InstallmentStatus = "Pending" | "Paid" | "Overdue" | "Waived";

export interface Installment {
  id: ID;
  paymentPlanId: ID;
  installmentNumber: number;
  dueDate: ISODateString;
  amount: number;
  status: InstallmentStatus;
  paidAmount?: number;
  paidDate?: ISODateString;
}

export type PaymentMethod = "cash" | "cheque" | "pay_order";

export interface Payment {
  id: ID;
  bookingId: ID;
  installmentId?: ID;
  amount: number;
  method: PaymentMethod;
  referenceNumber?: string;
  receiptNumber: string;
  paidAt: ISODateString;
  receivedBy?: ID;
  notes?: string;
}

export type TransferStatus = "Pending" | "Approved" | "Rejected" | "Completed";

export interface Transfer {
  id: ID;
  plotFileId: ID;
  fromBuyerId: ID;
  toBuyerId: ID;
  transferDate: ISODateString;
  transferFee?: number;
  status: TransferStatus;
  approvedBy?: ID;
  notes?: string;
}

export interface Investor {
  id: ID;
  name: string;
  contact: string;
  email?: string;
  cnic?: string;
  profitSharePercentage: number;
  investmentAmount: number;
  projectId?: ID;
  createdAt: ISODateString;
}

export interface Project {
  id: ID;
  name: string;
  location: string;
  description?: string;
  totalUnits: number;
  startDate?: ISODateString;
  createdAt: ISODateString;
}

export type AuditAction = "create" | "update" | "delete" | "login" | "export" | "transfer" | "payment";

export interface AuditLog {
  id: ID;
  action: AuditAction;
  entityType: string;
  entityId: ID;
  performedBy: ID;
  performedAt: ISODateString;
  details?: Record<string, unknown>;
}
