import React from "react";
import { View, ScrollView, TouchableOpacity, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { Text } from "@/components/ui/text";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

// ==========================================
// MOCK DATA CHUẨN BỊ CHO VIỆC NỐI API
// ==========================================
const MOCK_STUDENT_HOME_DATA = {
  user: {
    first_name: "Minh Anh",
  },
  current_pt: {
    id: "pt-001",
    full_name: "Trần Hoàng",
    avatar_url: "https://i.pravatar.cc/300?img=12",
    rating_score: 4.9,
    review_count: 128,
  },
  today_workout: {
    time_slot: "18:00 - 19:00",
    title: "Upper Body",
    location: "Phòng GYM Center",
    is_completed: false,
  },
  weekly_progress: {
    completed_sessions: 4,
    total_sessions: 5,
    percentage: 80,
  },
  body_metrics: {
    weight: { value: 60.5, unit: "kg", change: "-0.7 kg" },
    waist: { value: 72, unit: "cm", change: "-1.5 cm" },
    body_fat: { value: 24, unit: "%", change: "-1.2%" },
  },
};

export default function StudentHomeScreen() {
  // Lấy data ra xài (Sau này chỗ này sẽ thay bằng useQuery của TanStack)
  const data = MOCK_STUDENT_HOME_DATA;

  return (
    <SafeAreaView className="flex-1 bg-[#09090b]" edges={["top"]}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        className="flex-1 px-5 pt-2"
        showsVerticalScrollIndicator={false}
      >
        {/* 1. Header */}
        <View className="flex-row justify-between items-center mb-6">
          <View>
            <Text className="text-neutral-400 text-sm mb-1">Xin chào, 👋</Text>
            <Text className="text-white text-2xl font-bold">
              {data.user.first_name}
            </Text>
          </View>
          <TouchableOpacity className="w-10 h-10 items-center justify-center rounded-full bg-neutral-900 border border-neutral-800">
            <Feather name="bell" size={20} color="white" />
          </TouchableOpacity>
        </View>

        {/* 2. PT Hiện tại */}
        <Text className="text-white text-base font-semibold mb-3">
          PT hiện tại
        </Text>
        <Card className="bg-[#18181b] border border-neutral-800/50 mb-6 rounded-2xl">
          <CardContent className="flex-row justify-between items-center">
            <View className="flex-row items-center gap-3">
              <Avatar
                className="h-12 w-12"
                alt={`Avatar của ${data.current_pt.full_name}`}
              >
                <AvatarImage source={{ uri: data.current_pt.avatar_url }} />
                <AvatarFallback>
                  <Text className="text-zinc-400 font-bold">PT</Text>
                </AvatarFallback>
              </Avatar>

              <View>
                <Text className="text-white font-bold text-base mb-1">
                  {data.current_pt.full_name}
                </Text>
                <View className="flex-row items-center gap-1">
                  <Feather
                    name="star"
                    size={12}
                    color="#facc15"
                    fill="#facc15"
                  />
                  <Text className="text-yellow-400 font-medium text-xs">
                    {data.current_pt.rating_score}
                  </Text>
                  <Text className="text-neutral-500 text-xs">
                    ({data.current_pt.review_count} đánh giá)
                  </Text>
                </View>
              </View>
            </View>
            <Button className="bg-rose-500 rounded-xl px-4 py-2 h-auto">
              <Text className="text-white text-sm font-semibold">Nhắn tin</Text>
            </Button>
          </CardContent>
        </Card>

        {/* 3. Lịch tập hôm nay */}
        <Text className="text-white text-base font-semibold mb-3">
          Lịch tập hôm nay
        </Text>
        <Card className="bg-[#18181b] border border-neutral-800/50 mb-6 rounded-2xl">
          <CardContent className="flex-row justify-between items-center">
            <View>
              <Text className="text-neutral-400 text-sm mb-1">
                {data.today_workout.time_slot}
              </Text>
              <Text className="text-white font-bold text-lg mb-1">
                {data.today_workout.title}
              </Text>
              <Text className="text-neutral-500 text-xs">
                {data.today_workout.location}
              </Text>
            </View>
            <Button className="bg-rose-500 rounded-xl px-5 py-2.5 h-auto">
              <Text className="text-white text-sm font-semibold">Check-in</Text>
            </Button>
          </CardContent>
        </Card>

        {/* 4. Tiến độ tuần này */}
        <View className="flex-row justify-between items-end mb-3">
          <Text className="text-white text-base font-semibold">
            Tiến độ tuần này
          </Text>
          <View className="flex-row items-baseline gap-1">
            <Text className="text-white font-bold">
              {data.weekly_progress.completed_sessions}/
              {data.weekly_progress.total_sessions}
            </Text>
            <Text className="text-neutral-400 text-xs">buổi</Text>
          </View>
        </View>
        <Card className="bg-[#18181b] border border-neutral-800/50 mb-6 rounded-2xl">
          <CardContent className="">
            <Progress
              value={data.weekly_progress.percentage}
              className="h-2 bg-neutral-800 rounded-full"
              indicatorClassName="bg-rose-500"
            />
            <Text className="text-right text-neutral-400 text-xs mt-2">
              {data.weekly_progress.percentage}%
            </Text>
          </CardContent>
        </Card>

        {/* 5. Chỉ số cơ thể */}
        <Text className="text-white text-base font-semibold mb-3">
          Chỉ số cơ thể
        </Text>
        <View className="flex-row gap-3 mb-10">
          <Card className="flex-1 bg-[#18181b] border border-neutral-800/50 rounded-2xl">
            <CardContent className="items-center">
              <Text className="text-neutral-400 text-xs mb-2">Cân nặng</Text>
              <Text className="text-white text-xl font-bold">
                {data.body_metrics.weight.value}{" "}
                <Text className="text-sm font-normal text-neutral-400">
                  {data.body_metrics.weight.unit}
                </Text>
              </Text>
              <Text className="text-emerald-400 text-xs mt-1">
                {data.body_metrics.weight.change}
              </Text>
            </CardContent>
          </Card>

          <Card className="flex-1 bg-[#18181b] border border-neutral-800/50 rounded-2xl">
            <CardContent className="items-center">
              <Text className="text-neutral-400 text-xs mb-2">Vòng eo</Text>
              <Text className="text-white text-xl font-bold">
                {data.body_metrics.waist.value}{" "}
                <Text className="text-sm font-normal text-neutral-400">
                  {data.body_metrics.waist.unit}
                </Text>
              </Text>
              <Text className="text-emerald-400 text-xs mt-1">
                {data.body_metrics.waist.change}
              </Text>
            </CardContent>
          </Card>

          <Card className="flex-1 bg-[#18181b] border border-neutral-800/50 rounded-2xl">
            <CardContent className=" items-center">
              <Text className="text-neutral-400 text-xs mb-2">Body Fat</Text>
              <Text className="text-white text-xl font-bold">
                {data.body_metrics.body_fat.value}
                <Text className="text-sm font-normal text-neutral-400">
                  {data.body_metrics.body_fat.unit}
                </Text>
              </Text>
              <Text className="text-emerald-400 text-xs mt-1">
                {data.body_metrics.body_fat.change}
              </Text>
            </CardContent>
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
