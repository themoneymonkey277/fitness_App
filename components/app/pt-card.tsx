import { View, Image, Pressable } from "react-native";
import { Text } from "@/components/ui/text";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Feather } from "@expo/vector-icons";
import type { PTListItem } from "@/types/view-models";

interface PTCardProps extends PTListItem {
  onPress?: () => void;
  onFavoritePress?: () => void;
  isFavorite?: boolean;
}

export function PTCard({
  full_name,
  avatar_url,
  rating_score,
  review_count,
  experience_years,
  specialties,
  price_from,
  onPress,
  onFavoritePress,
  isFavorite = false,
}: PTCardProps) {
  return (
    <Pressable onPress={onPress}>
      <Card className="flex-row p-3 gap-3 bg-neutral-900 border-neutral-800">
        <Image
          source={{ uri: avatar_url }}
          className="w-20 h-20 rounded-xl"
          resizeMode="cover"
        />

        <View className="flex-1 justify-between">
          <View className="flex-row items-start justify-between">
            <Text className="text-white font-semibold text-base">
              {full_name}
            </Text>
            <Pressable onPress={onFavoritePress} hitSlop={8}>
              <Feather
                name="heart"
                size={18}
                color={isFavorite ? "#f43f5e" : "#525252"}
              />
            </Pressable>
          </View>

          <View className="flex-row items-center gap-1">
            <Feather name="star" size={13} color="#facc15" />
            <Text className="text-yellow-400 text-xs font-medium">
              {rating_score}
            </Text>
            <Text className="text-neutral-500 text-xs">({review_count})</Text>
          </View>

          <Text className="text-neutral-400 text-xs">
            {experience_years} năm kinh nghiệm
          </Text>

          <View className="flex-row flex-wrap gap-1">
            {specialties.map((tag) => (
              <Badge key={tag} variant="secondary" className="bg-neutral-800">
                <Text className="text-neutral-300 text-[10px]">{tag}</Text>
              </Badge>
            ))}
          </View>

          <Text className="text-rose-500 text-sm font-semibold">
            {price_from !== null
              ? `Từ ${price_from.toLocaleString("vi-VN")}đ/tháng`
              : "Chưa có gói tập"}
          </Text>
        </View>
      </Card>
    </Pressable>
  );
}
