// types/view-models.ts
import type { User, PTProfile, Package } from "./db";

// PTListItem: ghép field thật từ User + PTProfile, cộng thêm field phải join/aggregate (không có sẵn 1-1 trong DB)
export type PTListItem = Pick<User, "id" | "full_name" | "avatar_url"> &
  Pick<PTProfile, "rating_score" | "experience_years"> & {
    review_count: number; // aggregate: COUNT(*) từ bảng reviews theo pt_id
    specialties: string[]; // join: pt_specialties -> specialties
    price_from: number | null; // aggregate: MIN(price) từ packages đang active
  };

// PTDetailPackage: Package thật, bớt field không cần hiển thị, thêm field UI-only
export type PTDetailPackage = Pick<
  Package,
  "id" | "title" | "price" | "num_sessions" | "type"
> & {
  original_price: number; // UI-only, chưa có field thật trong DB, tính tạm ở tầng hiển thị
};

// PTDetail: giống PTListItem nhưng có thêm bio + danh sách package đầy đủ
export type PTDetail = Pick<User, "id" | "full_name" | "avatar_url"> &
  Pick<PTProfile, "bio" | "rating_score" | "experience_years"> & {
    review_count: number;
    specialties: string[];
    packages: PTDetailPackage[];
  };

// thêm vào types/view-models.ts
import type { PTAvailableSlot } from "./db";

export type ScheduleSession = Pick<
  PTAvailableSlot,
  "id" | "start_time" | "end_time" | "title" | "location"
> & {
  booking_status: "confirmed" | "completed" | "cancelled";
  pt_name: string;
};

export type OpenSlot = Pick<
  PTAvailableSlot,
  "id" | "start_time" | "end_time" | "title" | "location"
> & {
  pt_name: string;
};

export interface DayInfo {
  date: string; // yyyy-mm-dd
  weekday_label: string; // T2, T3...
  day_number: number;
  is_today: boolean;
}
