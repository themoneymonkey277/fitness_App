import { useEffect, useState } from "react";
import {
  View,
  ScrollView,
  Image,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { Text } from "@/components/ui/text";
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, router } from "expo-router";
import { getPTDetail } from "@/data/selectors";
import type { PTDetail } from "@/types/view-models";

export default function PTDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [pt, setPt] = useState<PTDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPTDetail(id).then((data) => {
      setPt(data);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <View className="flex-1 bg-black items-center justify-center">
        <ActivityIndicator color="#f43f5e" />
      </View>
    );
  }

  if (!pt) {
    return (
      <View className="flex-1 bg-black items-center justify-center">
        <Text className="text-white">Không tìm thấy PT</Text>
      </View>
    );
  }

  const mainPackage = pt.packages[0];
  const discountPercent = mainPackage
    ? Math.round((1 - mainPackage.price / mainPackage.original_price) * 100)
    : 0;

  return (
    <View className="flex-1 bg-black">
      <ScrollView
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero image */}
        <View className="h-[420px]">
          <Image
            source={{ uri: pt.avatar_url }}
            className="w-full h-full"
            resizeMode="cover"
          />
          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.3)", "#000"]}
            locations={[0, 0.6, 1]}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: 220,
            }}
          />

          <Pressable
            onPress={() => router.back()}
            className="absolute top-14 left-4 w-10 h-10 rounded-full bg-black/40 items-center justify-center"
          >
            <Feather name="arrow-left" size={20} color="#fff" />
          </Pressable>
          <Pressable className="absolute top-14 right-4 w-10 h-10 rounded-full bg-black/40 items-center justify-center">
            <Feather name="heart" size={18} color="#fff" />
          </Pressable>

          {/* Tên + rating đè lên đáy ảnh */}
          <View className="absolute bottom-0 left-0 right-0 px-5 pb-5">
            <Text className="text-white text-[28px] font-bold leading-8">
              {pt.full_name}
            </Text>
            <View className="flex-row items-center gap-3 mt-2">
              <View className="flex-row items-center gap-1">
                <Feather name="star" size={14} color="#facc15" />
                <Text className="text-white text-sm font-semibold">
                  {pt.rating_score}
                </Text>
                <Text className="text-neutral-400 text-sm">
                  ({pt.review_count})
                </Text>
              </View>
              <View className="w-1 h-1 rounded-full bg-neutral-600" />
              <Text className="text-neutral-300 text-sm">
                {pt.experience_years} năm kinh nghiệm
              </Text>
            </View>
          </View>
        </View>

        <View className="px-5 pt-6 gap-7">
          {/* Chuyên môn */}
          <View className="gap-3">
            <Text className="text-neutral-500 text-[11px] font-semibold tracking-widest uppercase">
              Chuyên môn
            </Text>
            <View className="flex-row flex-wrap gap-2">
              {pt.specialties.map((tag) => (
                <View
                  key={tag}
                  className="px-3 h-8 justify-center rounded-full border border-neutral-800"
                >
                  <Text className="text-neutral-300 text-xs font-medium">
                    {tag}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Giới thiệu */}
          <View className="gap-3">
            <Text className="text-neutral-500 text-[11px] font-semibold tracking-widest uppercase">
              Giới thiệu
            </Text>
            <Text className="text-neutral-300 text-[15px] leading-6">
              {pt.bio}
            </Text>
          </View>

          {/* Gói dịch vụ — điểm nhấn chính */}
          {mainPackage && (
            <View className="gap-3">
              <Text className="text-neutral-500 text-[11px] font-semibold tracking-widest uppercase">
                Gói dịch vụ
              </Text>

              <View className="rounded-2xl overflow-hidden border border-rose-500/30">
                <LinearGradient
                  colors={["rgba(244,63,94,0.14)", "rgba(244,63,94,0.02)"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={{ padding: 16, gap: 12 }}
                >
                  <View className="flex-row items-start justify-between">
                    <View className="flex-1 pr-3">
                      <Text className="text-white text-base font-semibold">
                        {mainPackage.title}
                      </Text>
                      <Text className="text-neutral-400 text-xs mt-0.5">
                        {mainPackage.num_sessions} buổi tập • Kèm 1-1
                      </Text>
                    </View>
                    {discountPercent > 0 && (
                      <View className="bg-rose-500 px-2 py-1 rounded-md">
                        <Text className="text-white text-[11px] font-bold">
                          -{discountPercent}%
                        </Text>
                      </View>
                    )}
                  </View>

                  <View className="flex-row items-baseline gap-2">
                    <Text className="text-white text-2xl font-bold">
                      {mainPackage.price.toLocaleString("vi-VN")}đ
                    </Text>
                    <Text className="text-neutral-500 text-sm line-through">
                      {mainPackage.original_price.toLocaleString("vi-VN")}đ
                    </Text>
                  </View>
                </LinearGradient>
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      {/* CTA cố định dưới, blend mượt thay vì border cứng */}
      <LinearGradient
        colors={["transparent", "#000"]}
        locations={[0, 0.4]}
        style={{ paddingHorizontal: 20, paddingTop: 24, paddingBottom: 28 }}
      >
        <Pressable className="bg-rose-500 h-14 rounded-2xl items-center justify-center active:opacity-80">
          <Text className="text-white font-semibold text-[15px]">
            Đặt tư vấn miễn phí
          </Text>
        </Pressable>
      </LinearGradient>
    </View>
  );
}
