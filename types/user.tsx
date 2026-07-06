import { z } from "zod";

// ==========================================
// 1. CÁC SCHEMA MÁP ĐÚNG 100% CÁC BẢNG TRONG DB
// ==========================================

// Bảng: specialties
export const SpecialtySchema = z.object({
  id: z.string(),
  name: z.string(),
});

// Bảng: packages
export const PackageSchema = z.object({
  id: z.string(),
  pt_id: z.string().optional(),
  title: z.string(),
  price: z.number().min(0),
  type: z.string(),
  num_sessions: z.number().min(1),
  is_active: z.boolean().default(true),
  original_price: z.number().optional(),
  duration: z.string().optional(),
});

// Bảng: users (Gốc)
export const BaseUserSchema = z.object({
  id: z.string(),
  email: z.string().email().optional(),
  full_name: z.string(),
  phone: z.string().optional(),
  role: z.enum(["STUDENT", "PT", "ADMIN"]).optional(),
  avatar_url: z.string().url().nullable().optional(),
  wallet_balance: z.number().default(0),
  created_at: z.string().optional(),
});

// Bảng: pt_profiles
export const PTProfileSchema = z.object({
  bio: z.string().nullable().optional(),
  certificates: z.any().optional(),
  rating_score: z.number().min(0).max(5).default(0),
  cancellation_strikes: z.number().default(0),
  experience_years: z.number().default(0),
  review_count: z.number().default(0),
  specialties: z.array(SpecialtySchema).default([]),
  packages: z.array(PackageSchema).default([]),
});

// ==========================================
// 2. SCHEMA GỘP CHO FRONTEND
// ==========================================

// Dùng cho thẻ PT ở trang Tìm Kiếm (Khớp 100% với props của PTCard)
export const PTSearchItemSchema = z.object({
  id: z.string(),
  full_name: z.string(),
  avatar_url: z.string().url().nullable().optional(),
  rating_score: z.number().min(0).max(5).default(0),
  review_count: z.number().min(0).default(0),
  experience_years: z.number().min(0).default(0),
  price_from: z.number().min(0),
  specialties: z.array(SpecialtySchema),
});

export const CategoryEnum = z.enum([
  "Tất cả",
  "Giảm mỡ",
  "Tăng cơ",
  "Nữ",
  "Online",
  "Yoga",
]);

// ==========================================
// 3. XUẤT TYPE RA XÀI
// ==========================================
export type Specialty = z.infer<typeof SpecialtySchema>;
export type Package = z.infer<typeof PackageSchema>;
export type BaseUser = z.infer<typeof BaseUserSchema>;
export type PTProfile = z.infer<typeof PTProfileSchema>;
export type PTSearchItem = z.infer<typeof PTSearchItemSchema>;
export type Category = z.infer<typeof CategoryEnum>;
