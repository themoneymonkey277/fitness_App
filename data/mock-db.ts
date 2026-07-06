// data/mock-db.ts
import type {
  User,
  PTProfile,
  Specialty,
  PTSpecialty,
  Package,
  PTAvailableSlot,
  Booking,
} from "@/types/db";

export const mockUsers: User[] = [
  {
    id: "u1",
    email: "tranhoang@gmail.com",
    password_hash: "",
    full_name: "Trần Hoàng",
    phone: "0901111111",
    role: "pt",
    avatar_url: "https://i.pravatar.cc/150?img=12",
    wallet_balance: 0,
    created_at: "2023-01-10T00:00:00Z",
  },
  {
    id: "u2",
    email: "thuhang@gmail.com",
    password_hash: "",
    full_name: "Nguyễn Thu Hằng",
    phone: "0902222222",
    role: "pt",
    avatar_url: "https://i.pravatar.cc/150?img=32",
    wallet_balance: 0,
    created_at: "2023-02-15T00:00:00Z",
  },
  {
    id: "u3",
    email: "minhduc@gmail.com",
    password_hash: "",
    full_name: "Lê Minh Đức",
    phone: "0903333333",
    role: "pt",
    avatar_url: "https://i.pravatar.cc/150?img=51",
    wallet_balance: 0,
    created_at: "2022-06-01T00:00:00Z",
  },
  {
    id: "u4",
    email: "giabao@gmail.com",
    password_hash: "",
    full_name: "Phạm Gia Bảo",
    phone: "0904444444",
    role: "pt",
    avatar_url: "https://i.pravatar.cc/150?img=15",
    wallet_balance: 0,
    created_at: "2023-08-20T00:00:00Z",
  },
];

export const mockPtProfiles: PTProfile[] = [
  {
    pt_id: "u1",
    bio: "Tôi giúp bạn xây dựng thói quen tập luyện và dinh dưỡng khoa học để đạt mục tiêu bền vững.",
    certificates: ["ACE-CPT", "Nutrition Coach Level 2"],
    rating_score: 4.9,
    cancellation_strikes: 0,
    experience_years: 8,
  },
  {
    pt_id: "u2",
    bio: "Chuyên giảm mỡ và tư vấn dinh dưỡng cho nữ giới.",
    certificates: ["NASM-CPT"],
    rating_score: 4.8,
    cancellation_strikes: 0,
    experience_years: 6,
  },
  {
    pt_id: "u3",
    bio: "10 năm kinh nghiệm huấn luyện sức mạnh và tăng cơ.",
    certificates: ["ISSA-CPT", "Powerlifting Coach"],
    rating_score: 4.9,
    cancellation_strikes: 1,
    experience_years: 10,
  },
  {
    pt_id: "u4",
    bio: "Chuyên body re-composition, kết hợp giảm mỡ và tăng cơ đồng thời.",
    certificates: ["ACE-CPT"],
    rating_score: 4.7,
    cancellation_strikes: 0,
    experience_years: 5,
  },
];

export const mockSpecialties: Specialty[] = [
  { id: "s1", name: "Giảm mỡ" },
  { id: "s2", name: "Tăng cơ" },
  { id: "s3", name: "Cải thiện vóc dáng" },
  { id: "s4", name: "Dinh dưỡng" },
  { id: "s5", name: "Sức mạnh" },
  { id: "s6", name: "Body re-composition" },
];

export const mockPtSpecialties: PTSpecialty[] = [
  { id: "ps1", pt_id: "u1", specialty_id: "s1" },
  { id: "ps2", pt_id: "u1", specialty_id: "s2" },
  { id: "ps3", pt_id: "u1", specialty_id: "s3" },
  { id: "ps4", pt_id: "u2", specialty_id: "s1" },
  { id: "ps5", pt_id: "u2", specialty_id: "s4" },
  { id: "ps6", pt_id: "u3", specialty_id: "s2" },
  { id: "ps7", pt_id: "u3", specialty_id: "s5" },
  { id: "ps8", pt_id: "u4", specialty_id: "s1" },
  { id: "ps9", pt_id: "u4", specialty_id: "s6" },
];

export const mockPackages: Package[] = [
  {
    id: "pk1",
    pt_id: "u1",
    title: "Gói 8 tuần - Giảm mỡ",
    price: 800000,
    type: "monthly",
    num_sessions: 24,
    is_active: true,
  },
  {
    id: "pk2",
    pt_id: "u2",
    title: "Gói 4 tuần - Dinh dưỡng",
    price: 700000,
    type: "monthly",
    num_sessions: 12,
    is_active: true,
  },
  {
    id: "pk3",
    pt_id: "u3",
    title: "Gói 12 tuần - Sức mạnh",
    price: 900000,
    type: "monthly",
    num_sessions: 36,
    is_active: true,
  },
  {
    id: "pk4",
    pt_id: "u4",
    title: "Gói 8 tuần - Tái cấu trúc cơ thể",
    price: 650000,
    type: "monthly",
    num_sessions: 24,
    is_active: true,
  },
];

export const mockReviewCounts: Record<string, number> = {
  u1: 128,
  u2: 96,
  u3: 203,
  u4: 75,
};

function atOffset(daysOffset: number, hour: number, minute = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
}

// Slot của PT u1 (Trần Hoàng) trải trong tuần, tính tương đối theo hôm nay
export const mockPtAvailableSlots: PTAvailableSlot[] = [
  {
    id: "slot-1",
    pt_id: "u1",
    start_time: atOffset(-1, 18),
    end_time: atOffset(-1, 19),
    status: "booked",
    title: "Lower Body",
    location: "Phòng GYM Center",
  },
  {
    id: "slot-2",
    pt_id: "u1",
    start_time: atOffset(0, 18),
    end_time: atOffset(0, 19),
    status: "booked",
    title: "Upper Body",
    location: "Phòng GYM Center",
  },
  {
    id: "slot-3",
    pt_id: "u1",
    start_time: atOffset(0, 20),
    end_time: atOffset(0, 21),
    status: "available",
    title: "Cardio + Core",
    location: "Phòng GYM Center",
  },
  {
    id: "slot-4",
    pt_id: "u1",
    start_time: atOffset(1, 7),
    end_time: atOffset(1, 8),
    status: "available",
    title: "HIIT",
    location: "Phòng GYM Center",
  },
  {
    id: "slot-5",
    pt_id: "u1",
    start_time: atOffset(1, 18),
    end_time: atOffset(1, 19),
    status: "booked",
    title: "Upper Body",
    location: "Phòng GYM Center",
  },
  {
    id: "slot-6",
    pt_id: "u1",
    start_time: atOffset(2, 18),
    end_time: atOffset(2, 19),
    status: "available",
    title: "Lower Body",
    location: "Phòng GYM Center",
  },
  {
    id: "slot-7",
    pt_id: "u1",
    start_time: atOffset(3, 19),
    end_time: atOffset(3, 20),
    status: "available",
    title: "Cardio",
    location: "Phòng GYM Center",
  },
];

export const mockBookings: Booking[] = [
  {
    id: "b1",
    student_id: "st1",
    pt_id: "u1",
    package_id: "pk1",
    status: "completed",
    amount: 0,
    slot_id: "slot-1",
  },
  {
    id: "b2",
    student_id: "st1",
    pt_id: "u1",
    package_id: "pk1",
    status: "confirmed",
    amount: 0,
    slot_id: "slot-2",
  },
  {
    id: "b3",
    student_id: "st1",
    pt_id: "u1",
    package_id: "pk1",
    status: "confirmed",
    amount: 0,
    slot_id: "slot-5",
  },
];
export const mockCurrentStudent = {
  id: "st1",
  full_name: "Minh Anh",
  avatar_url: "https://i.pravatar.cc/150?img=47",
};
