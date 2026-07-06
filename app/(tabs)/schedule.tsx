import { useEffect, useState, useCallback } from "react";
import {
  View,
  ScrollView,
  Pressable,
  ActivityIndicator,
  Alert,
} from "react-native";
import { Text } from "@/components/ui/text";
import { Feather } from "@expo/vector-icons";
import {
  getWeekDays,
  getScheduleForDate,
  getOpenSlotsForDate,
  bookSlot,
  timeRange,
} from "@/data/selectors";
import type { ScheduleSession, OpenSlot, DayInfo } from "@/types/view-models";

const WEEK_DAYS = getWeekDays();
const TODAY_KEY = WEEK_DAYS.find((d) => d.is_today)?.date ?? WEEK_DAYS[0].date;

export default function ScheduleScreen() {
  const [selectedDate, setSelectedDate] = useState(TODAY_KEY);
  const [sessions, setSessions] = useState<ScheduleSession[]>([]);
  const [openSlots, setOpenSlots] = useState<OpenSlot[]>([]);
  const [showOpenSlots, setShowOpenSlots] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadDay = useCallback(async (dateKey: string) => {
    setLoading(true);
    const [sess, open] = await Promise.all([
      getScheduleForDate(dateKey),
      getOpenSlotsForDate(dateKey),
    ]);
    setSessions(sess);
    setOpenSlots(open);
    setLoading(false);
  }, []);

  useEffect(() => {
    setShowOpenSlots(false);
    loadDay(selectedDate);
  }, [selectedDate, loadDay]);

  const handleBook = async (slot: OpenSlot) => {
    await bookSlot(slot.id);
    Alert.alert(
      "Đặt lịch thành công",
      `${slot.title} lúc ${timeRange(slot.start_time, slot.end_time)}`,
    );
    loadDay(selectedDate);
  };

  return (
    <View className="flex-1 bg-black px-4 pt-2">
      <Text className="text-white text-2xl font-bold mb-4">Lịch tập</Text>

      {/* Dải ngày trong tuần */}
      <View className="flex-row justify-between mb-5">
        {WEEK_DAYS.map((day) => {
          const active = day.date === selectedDate;
          return (
            <Pressable
              key={day.date}
              onPress={() => setSelectedDate(day.date)}
              className="items-center gap-1.5"
            >
              <Text className="text-neutral-500 text-[11px]">
                {day.weekday_label}
              </Text>
              <View
                className={`w-9 h-9 rounded-full items-center justify-center ${
                  active
                    ? "bg-rose-500"
                    : day.is_today
                      ? "border border-rose-500"
                      : ""
                }`}
              >
                <Text
                  className={`text-sm font-semibold ${active ? "text-white" : "text-neutral-300"}`}
                >
                  {day.day_number}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>

      {loading ? (
        <ActivityIndicator color="#f43f5e" className="mt-8" />
      ) : (
        <ScrollView contentContainerStyle={{ gap: 12, paddingBottom: 24 }}>
          {/* Buổi đã đặt trong ngày */}
          {sessions.length === 0 ? (
            <Text className="text-neutral-500 text-sm mt-4">
              Chưa có lịch tập ngày này
            </Text>
          ) : (
            sessions.map((s) => {
              const isCompleted = s.booking_status === "completed";
              return (
                <View
                  key={s.id}
                  className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 gap-2"
                >
                  <View className="flex-row items-center justify-between">
                    <Text className="text-neutral-400 text-xs">
                      {timeRange(s.start_time, s.end_time)}
                    </Text>
                    <View
                      className={`px-2 py-0.5 rounded-full ${
                        isCompleted ? "bg-green-500/15" : "bg-rose-500/15"
                      }`}
                    >
                      <Text
                        className={`text-[10px] font-semibold ${isCompleted ? "text-green-500" : "text-rose-500"}`}
                      >
                        {isCompleted ? "Đã hoàn thành" : "Sắp tới"}
                      </Text>
                    </View>
                  </View>
                  <Text className="text-white font-semibold">{s.title}</Text>
                  <Text className="text-neutral-500 text-xs">
                    PT {s.pt_name} • {s.location}
                  </Text>
                  {!isCompleted && (
                    <Pressable className="bg-rose-500 self-start px-4 h-9 rounded-full items-center justify-center mt-1">
                      <Text className="text-white text-xs font-semibold">
                        Check-in
                      </Text>
                    </Pressable>
                  )}
                </View>
              );
            })
          )}

          {/* Đặt lịch tập khác */}
          <Pressable
            onPress={() => setShowOpenSlots((v) => !v)}
            className="flex-row items-center justify-center gap-2 border border-dashed border-neutral-700 rounded-2xl h-12 mt-2"
          >
            <Feather
              name={showOpenSlots ? "chevron-up" : "plus-circle"}
              size={16}
              color="#f43f5e"
            />
            <Text className="text-rose-500 text-sm font-medium">
              {showOpenSlots ? "Ẩn khung giờ trống" : "Đặt lịch tập khác"}
            </Text>
          </Pressable>

          {showOpenSlots && (
            <View className="gap-2">
              {openSlots.length === 0 ? (
                <Text className="text-neutral-500 text-sm text-center mt-2">
                  Không còn khung giờ trống ngày này
                </Text>
              ) : (
                openSlots.map((slot) => (
                  <View
                    key={slot.id}
                    className="flex-row items-center justify-between bg-neutral-900 border border-neutral-800 rounded-xl px-4 h-16"
                  >
                    <View>
                      <Text className="text-white text-sm font-medium">
                        {timeRange(slot.start_time, slot.end_time)}
                      </Text>
                      <Text className="text-neutral-500 text-xs">
                        {slot.title}
                      </Text>
                    </View>
                    <Pressable
                      onPress={() => handleBook(slot)}
                      className="bg-rose-500 px-4 h-8 rounded-full items-center justify-center"
                    >
                      <Text className="text-white text-xs font-semibold">
                        Đặt lịch
                      </Text>
                    </Pressable>
                  </View>
                ))
              )}
            </View>
          )}
        </ScrollView>
      )}
    </View>
  );
}
