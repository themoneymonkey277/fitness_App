// data/selectors.ts
import {
  mockUsers,
  mockPtProfiles,
  mockSpecialties,
  mockPtSpecialties,
  mockPackages,
  mockReviewCounts,
} from "./mock-db";
import type { PTListItem, PTDetail } from "@/types/view-models";

// ---- helpers dùng chung, tránh lặp logic giữa các hàm get* ----

function getSpecialtiesOfPT(ptId: string): string[] {
  return mockPtSpecialties
    .filter((ps) => ps.pt_id === ptId)
    .map((ps) => mockSpecialties.find((s) => s.id === ps.specialty_id)?.name)
    .filter((name): name is string => Boolean(name));
}

function getActivePackagesOfPT(ptId: string) {
  return mockPackages.filter((pkg) => pkg.pt_id === ptId && pkg.is_active);
}

function getPriceFrom(ptId: string): number | null {
  const packages = getActivePackagesOfPT(ptId);
  return packages.length > 0 ? Math.min(...packages.map((p) => p.price)) : null;
}

// ---- public selectors ----
// TODO: khi có Spring API, thay nội dung bên trong mỗi hàm bằng fetch thật,
// giữ nguyên tên hàm + kiểu trả về (Promise<...>) để không phải sửa component.

export async function getPTList(): Promise<PTListItem[]> {
  return mockUsers
    .filter((u) => u.role === "pt")
    .map((user) => {
      const profile = mockPtProfiles.find((p) => p.pt_id === user.id);

      return {
        id: user.id,
        full_name: user.full_name,
        avatar_url: user.avatar_url,
        rating_score: profile?.rating_score ?? 0,
        experience_years: profile?.experience_years ?? 0,
        review_count: mockReviewCounts[user.id] ?? 0,
        specialties: getSpecialtiesOfPT(user.id),
        price_from: getPriceFrom(user.id),
      };
    });
}

export async function getPTDetail(id: string): Promise<PTDetail | null> {
  const user = mockUsers.find((u) => u.id === id);
  if (!user) return null;

  const profile = mockPtProfiles.find((p) => p.pt_id === id);

  return {
    id: user.id,
    full_name: user.full_name,
    avatar_url: user.avatar_url,
    rating_score: profile?.rating_score ?? 0,
    review_count: mockReviewCounts[id] ?? 0,
    experience_years: profile?.experience_years ?? 0,
    specialties: getSpecialtiesOfPT(id),
    bio: profile?.bio ?? "",
    packages: getActivePackagesOfPT(id).map((pkg) => ({
      id: pkg.id,
      title: pkg.title,
      price: pkg.price,
      original_price: Math.round((pkg.price * 1.375) / 1000) * 1000,
      num_sessions: pkg.num_sessions,
      type: pkg.type,
    })),
  };
}

export const ALL_SPECIALTIES = mockSpecialties.map((s) => s.name);

// thêm vào data/selectors.ts
import {
  mockPtAvailableSlots,
  mockBookings,
  mockCurrentStudent,
} from "./mock-db";
import type { ScheduleSession, OpenSlot, DayInfo } from "@/types/view-models";

function toDateKey(iso: string): string {
  return iso.slice(0, 10);
}

const WEEKDAY_LABELS = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];

export function getWeekDays(baseDate: Date = new Date()): DayInfo[] {
  const monday = new Date(baseDate);
  const dayOfWeek = monday.getDay(); // 0 = CN
  const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  monday.setDate(monday.getDate() + diffToMonday);

  const todayKey = toDateKey(new Date().toISOString());

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    const iso = d.toISOString();
    return {
      date: toDateKey(iso),
      weekday_label: WEEKDAY_LABELS[d.getDay()],
      day_number: d.getDate(),
      is_today: toDateKey(iso) === todayKey,
    };
  });
}

function timeRange(start: string, end: string): string {
  const fmt = (iso: string) =>
    new Date(iso).toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  return `${fmt(start)} - ${fmt(end)}`;
}

export async function getScheduleForDate(
  dateKey: string,
): Promise<ScheduleSession[]> {
  const myBookings = mockBookings.filter(
    (b) => b.student_id === mockCurrentStudent.id && b.status !== "cancelled",
  );

  const mapped: (ScheduleSession | null)[] = myBookings.map((booking) => {
    const slot = mockPtAvailableSlots.find((s) => s.id === booking.slot_id);
    if (!slot || toDateKey(slot.start_time) !== dateKey) return null;

    return {
      id: slot.id,
      start_time: slot.start_time,
      end_time: slot.end_time,
      title: slot.title,
      location: slot.location,
      booking_status: booking.status as "confirmed" | "completed",
      pt_name: "Trần Hoàng",
    };
  });

  return mapped
    .filter((s): s is ScheduleSession => s !== null)
    .sort((a, b) => a.start_time.localeCompare(b.start_time));
}
export async function getOpenSlotsForDate(
  dateKey: string,
): Promise<OpenSlot[]> {
  return mockPtAvailableSlots
    .filter(
      (s) => s.status === "available" && toDateKey(s.start_time) === dateKey,
    )
    .map((s) => ({
      id: s.id,
      start_time: s.start_time,
      end_time: s.end_time,
      title: s.title,
      location: s.location,
      pt_name: "Trần Hoàng",
    }));
}

// Mô phỏng đặt lịch — thực tế sẽ là POST /api/bookings
export async function bookSlot(slotId: string): Promise<void> {
  const slot = mockPtAvailableSlots.find((s) => s.id === slotId);
  if (slot) slot.status = "booked";

  mockBookings.push({
    id: `b-${Date.now()}`,
    student_id: mockCurrentStudent.id,
    pt_id: "u1",
    package_id: "pk1",
    status: "confirmed",
    amount: 0,
    slot_id: slotId,
  });
}

export { timeRange };
