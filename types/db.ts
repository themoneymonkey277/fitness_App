// types/db.ts

export type UUID = string;

export type UserRole = "student" | "pt" | "admin";

export interface User {
  id: UUID;
  email: string;
  password_hash: string;
  full_name: string;
  phone: string;
  role: UserRole;
  avatar_url: string;
  wallet_balance: number;
  created_at: string;
}

export interface PTProfile {
  pt_id: UUID; // FK -> User.id, cũng là PK
  bio: string;
  certificates: string[]; // jsonb
  rating_score: number;
  cancellation_strikes: number;
  experience_years: number;
}

export interface Specialty {
  id: UUID;
  name: string;
}

export interface PTSpecialty {
  id: UUID;
  pt_id: UUID; // FK -> User.id
  specialty_id: UUID; // FK -> Specialty.id
}

export interface Package {
  id: UUID;
  pt_id: UUID;
  title: string;
  price: number;
  type: string;
  num_sessions: number;
  is_active: boolean;
}

export interface Review {
  id: UUID;
  booking_id: UUID;
  pt_id: UUID;
  student_id: UUID;
  rating: number;
  comment: string;
  created_at: string;
}

export type BookingStatus = "confirmed" | "completed" | "cancelled";
export type SlotStatus = "available" | "booked";

export interface Booking {
  id: UUID;
  student_id: UUID;
  pt_id: UUID;
  package_id: UUID;
  status: BookingStatus;
  amount: number;
  slot_id: UUID;
}

export interface PTAvailableSlot {
  id: UUID;
  pt_id: UUID;
  start_time: string;
  end_time: string;
  status: SlotStatus;
  // UI-only, chưa có bảng riêng trong DB (đã thống nhất hardcode tạm trước đó)
  title?: string;
  location?: string;
}
