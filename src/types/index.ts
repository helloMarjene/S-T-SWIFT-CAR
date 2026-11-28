export const SERVICES = [
  "Body Wash",
  "Interior Cleaning",
  "Vacuum Cleaning",
  "Tyre Shine",
  "Detailing",
  "Other",
] as const;

export const PAYMENT_METHODS = ["Cash", "Mobile Money", "Other"] as const;

export type ServiceName = (typeof SERVICES)[number];
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];

export interface CarWashRecord {
  id?: number;
  date: string;
  timestamp: number;
  numberPlate: string;
  vehicleModel: string;
  service: ServiceName;
  amountPaid: number;
  paymentMethod: PaymentMethod;
  createdAt: string;
  updatedAt: string;
}
