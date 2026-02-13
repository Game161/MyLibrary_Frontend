// client/app/register.tsx
import axios from 'axios'; // ✅ ต้อง Import axios
import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { API_URL } from '../constants/api'; // ✅ ต้อง Import API URL

export default function RegisterScreen() {
  const [form, setForm] = useState({
    username: '',
    password: '',
    fullName: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async () => {
    // 1. ตรวจสอบข้อมูลเบื้องต้น
    if (!form.username || !form.password || !form.fullName) {
      Alert.alert("ข้อผิดพลาด", "กรุณากรอกข้อมูลให้ครบถ้วน");
      return;
    }

    setIsLoading(true);

    try {
      // 2. ยิง API ไปที่ Backend
      const response = await axios.post(`${API_URL}/register`, {
        username: form.username,
        password: form.password,
        fullName: form.fullName
      });

      // 3. ถ้าสำเร็จ
      if (response.data.success) {
        Alert.alert("สำเร็จ", "สมัครสมาชิกเรียบร้อย! กรุณาเข้าสู่ระบบ");
        router.back(); // กลับไปหน้า Login
      }

    } catch (error: any) {
      // 4. ถ้ามี Error (เช่น Username ซ้ำ)
      const message = error.response?.data?.message || "การสมัครสมาชิกเมเหลว";
      Alert.alert("ผิดพลาด", message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="p-6 pt-10">
        <Text className="text-3xl font-bold text-blue-600 mb-2">สร้างบัญชีใหม่</Text>
        <Text className="text-gray-500 mb-8">สมัครสมาชิกเพื่อยืมหนังสือ</Text>

        {/* ชื่อ-นามสกุล */}
        <View className="mb-4">
          <Text className="text-gray-700 mb-2 font-medium">ชื่อ-นามสกุล</Text>
          <TextInput 
            className="w-full bg-gray-100 p-4 rounded-lg border border-gray-200"
            placeholder="เช่น สมชาย ใจดี"
            value={form.fullName}
            onChangeText={(text) => setForm({...form, fullName: text})}
          />
        </View>

        {/* Username */}
        <View className="mb-4">
          <Text className="text-gray-700 mb-2 font-medium">ชื่อผู้ใช้งาน</Text>
          <TextInput 
            className="w-full bg-gray-100 p-4 rounded-lg border border-gray-200"
            placeholder="ภาษาอังกฤษเท่านั้น"
            autoCapitalize="none"
            value={form.username}
            onChangeText={(text) => setForm({...form, username: text})}
          />
        </View>

        {/* Password */}
        <View className="mb-6">
          <Text className="text-gray-700 mb-2 font-medium">รหัสผ่าน</Text>
          <TextInput 
            className="w-full bg-gray-100 p-4 rounded-lg border border-gray-200"
            placeholder="อย่างน้อย 6 ตัวอักษร"
            secureTextEntry
            value={form.password}
            onChangeText={(text) => setForm({...form, password: text})}
          />
        </View>

        {/* ปุ่ม Register */}
        <TouchableOpacity 
          className={`bg-blue-600 p-4 rounded-xl shadow-lg active:bg-blue-700 mb-4 ${isLoading ? 'opacity-70' : ''}`}
          onPress={handleRegister}
          disabled={isLoading}
        >
          {isLoading ? (
             <ActivityIndicator color="#fff" />
          ) : (
             <Text className="text-white text-center font-bold text-lg">ยืนยันการสมัคร</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.back()} className="p-2">
          <Text className="text-gray-500 text-center">ยกเลิก</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}