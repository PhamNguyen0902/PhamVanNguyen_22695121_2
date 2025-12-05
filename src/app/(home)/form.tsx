import { View, Text } from "react-native";
import React, { useCallback, useState } from "react";
import { add, update, useAppDispatch, useAppSelector } from "@/core/store";
import { GroceryItem } from "@/core/types";
import { Button, TextInput } from "react-native-paper";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";

const FormPage = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const router = useRouter();

  const { items } = useAppSelector((state) => state.grocery);

  const [formData, setFormData] = useState<GroceryItem>({
    id: "",
    name: "",
    category: "",
    bought: false,
    quantity: 0,
    created_at: new Date().toString(),
  });

  // Nếu có id => load dữ liệu từ Redux (không fetch API)
  useFocusEffect(
    useCallback(() => {
      if (id) {
        const found = items.find((x) => x.id === id);
        if (found) setFormData(found);
      }
    }, [id])
  );

  const handleSubmit = () => {
    if (!formData.name || !formData.category || !formData.quantity) {
      alert("Vui lòng nhập đủ");
      return;
    }

    if (id) {
      dispatch(update(formData));
    } else {
      dispatch(
        add({
          ...formData,
          id: Date.now().toString(),
        })
      );
    }

    router.back();
  };

  return (
    <View className="flex flex-1 justify-center items-center">
      <Text className="text-xl font-bold">Thông tin hàng cần mua</Text>
      <View className="px-4 gap-4 w-full">
        <TextInput
          label={"Name"}
          value={formData.name}
          onChangeText={(v) => setFormData({ ...formData, name: v })}
        />

        <TextInput
          label={"Category"}
          value={formData.category}
          onChangeText={(v) => setFormData({ ...formData, category: v })}
        />

        <TextInput
          label={"Quantity"}
          value={formData.quantity.toString()}
          keyboardType="numeric"
          onChangeText={(v) =>
            setFormData({
              ...formData,
              quantity: isNaN(Number(v)) ? 0 : Number(v),
            })
          }
        />

        <Button mode="contained" onPress={handleSubmit}>
          Save
        </Button>
        <Button mode="outlined" onPress={() => router.back()}>
          Back
        </Button>
      </View>
    </View>
  );
};

export default FormPage;
