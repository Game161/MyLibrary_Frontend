// app/index.tsx
import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function HomePage() {
  return (
    <View className="flex-1 bg-gray-50 items-center justify-center p-6">
      {/* ส่วนโลโก้หรือหัวข้อ */}
      <View className="items-center mb-10">
        <View className="w-24 h-24 bg-blue-500 rounded-full items-center justify-center mb-4 shadow-lg">
          <Text className="text-4xl">📚</Text>
        </View>
        <Text className="text-3xl font-bold text-gray-800">My Library</Text>
        <Text className="text-gray-500 mt-2 text-center">
          ระบบยืม-คืนหนังสือออนไลน์ สะดวก รวดเร็ว
        </Text>
      </View>

      {/* ปุ่มเมนูต่างๆ */}
      <View className="w-full max-w-sm space-y-4">
        {/* ปุ่มเข้าสู่ระบบ */}
        <TouchableOpacity
          className="bg-blue-600 p-4 rounded-xl shadow-md active:bg-blue-700"
          onPress={() => router.push("/login")}
        >
          <Text className="text-white text-center font-bold text-lg">
            เข้าสู่ระบบ (Login)
          </Text>
        </TouchableOpacity>

        {/* ปุ่มสมัครสมาชิก */}
        <TouchableOpacity
          className="bg-white border border-blue-600 p-4 rounded-xl shadow-sm active:bg-gray-100"
          onPress={() => router.push("/register")}
        >
          <Text className="text-blue-600 text-center font-bold text-lg">
            สมัครสมาชิกใหม่ (Register)
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          className="mt-4"
          onPress={() => router.push("/admin-login")}
        >
          <Text className="text-gray-400 text-center text-sm underline">
            สำหรับผู้ดูแลระบบ (Admin Only)
          </Text>
        </TouchableOpacity>
      </View>

      <Text className="mt-10 text-xs text-gray-400">
        Version 1.0.0 - Localhost Edition
      </Text>
    </View>
  );
}