import { View, Text } from "react-native";
import React, { useCallback, useMemo, useState } from "react";
import { useAppSelector } from "@/core/store";
import { useFocusEffect, useRouter } from "expo-router";
import { FlatList } from "react-native";
import GroceryItemCard from "@/components/GroceryItemCard";
import { FAB, TextInput } from "react-native-paper";

const HomePage = () => {
  const router = useRouter();
  const { items } = useAppSelector((state) => state.grocery);

  const [searchName, setSearchName] = useState("");

  // refresh giao diện nhưng không fetch API
  useFocusEffect(
    useCallback(() => {}, [])
  );

  const filteredItems = useMemo(() => {
    return items.filter((item) =>
      item.name.toLowerCase().includes(searchName.toLowerCase())
    );
  }, [items, searchName]);

  return (
    <View className="flex flex-1 px-4 py-4">
      <TextInput
        value={searchName}
        onChangeText={(v) => setSearchName(v)}
        label={"Tìm kiếm theo tên"}
      />

      <Text className="text-xl font-bold mt-2">Danh sách hàng cần mua</Text>

      {filteredItems.length === 0 ? (
        <View className="flex flex-1 justify-center items-center mt-10">
          <Text className="text-lg font-semibold">Không có mặt hàng nào</Text>
        </View>
      ) : (
        <FlatList
          data={filteredItems}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <GroceryItemCard data={item} />}
        />
      )}

      <FAB
        className="bg-green-500 absolute bottom-4 right-4"
        icon={"plus"}
        color="white"
        onPress={() => router.push("/(home)/form")}
      />
    </View>
  );
};

export default HomePage;
