import { useEffect, useMemo, useState } from "react";
import { View, FlatList, TextInput, Pressable } from "react-native";
import { Text } from "@/components/ui/text";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { PTCard } from "@/components/app/pt-card";
import { getPTList, ALL_SPECIALTIES } from "@/data/selectors";
import type { PTListItem } from "@/types/view-models";

export default function SearchScreen() {
  const [ptList, setPtList] = useState<PTListItem[]>([]);
  const [query, setQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  useEffect(() => {
    getPTList().then(setPtList);
  }, []);

  const toggleFilter = (chip: string) => {
    setActiveFilters((prev) =>
      prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip],
    );
  };

  const filteredList = useMemo(() => {
    return ptList.filter((pt) => {
      const matchQuery = pt.full_name
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchFilters = activeFilters.every((f) =>
        pt.specialties.includes(f),
      );
      return matchQuery && matchFilters;
    });
  }, [ptList, query, activeFilters]);

  return (
    <View className="flex-1 bg-black px-4 pt-2">
      <Text className="text-white text-2xl font-bold mb-3">Tìm PT</Text>

      <View className="flex-row items-center bg-neutral-900 rounded-xl px-3 h-11 mb-3">
        <Feather name="search" size={18} color="#737373" />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Tìm PT, kỹ năng, mục tiêu..."
          placeholderTextColor="#737373"
          className="flex-1 text-white ml-2"
        />
        <Feather name="sliders" size={18} color="#737373" />
      </View>

      <FlatList
        data={ALL_SPECIALTIES}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item}
        style={{ flexGrow: 0, height: 44 }}
        contentContainerStyle={{ gap: 8, alignItems: "center" }}
        renderItem={({ item }) => {
          const active = activeFilters.includes(item);
          return (
            <Pressable
              onPress={() => toggleFilter(item)}
              className={`self-start px-3 h-9 justify-center rounded-full border ${
                active
                  ? "bg-rose-500 border-rose-500"
                  : "bg-neutral-900 border-neutral-800"
              }`}
            >
              <Text
                className={`text-xs font-medium ${active ? "text-white" : "text-neutral-400"}`}
              >
                {item}
              </Text>
            </Pressable>
          );
        }}
      />

      <FlatList
        data={filteredList}
        style={{ flex: 1 }}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ gap: 12, paddingTop: 12, paddingBottom: 24 }}
        renderItem={({ item }) => (
          <PTCard {...item} onPress={() => router.push(`/pt/${item.id}`)} />
        )}
        ListEmptyComponent={
          <Text className="text-neutral-500 text-center mt-10">
            Không tìm thấy PT phù hợp
          </Text>
        }
      />
    </View>
  );
}
