// app/login.tsx
import axios from 'axios';
import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { API_URL } from '../constants/api';
import { setCurrentUser } from '../constants/user';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert("ข้อผิดพลาด", "กรุณากรอกข้อมูลให้ครบ");
      return;
    }

    setIsLoading(true);
    try {
      const response = await axios.post(`${API_URL}/login`, {
        username: username,
        password: password
      });

      if (response.data.success) {
        // 🛑 ดักจับตรงนี้: ถ้าเป็น Admin ให้แจ้งเตือนและห้ามเข้า
        if (response.data.user.role === 'admin') {
            Alert.alert(
                "เข้าสู่ระบบไม่ได้", 
                "บัญชีผู้ดูแลระบบ (Admin) กรุณาเข้าใช้งานผ่านปุ่ม 'สำหรับผู้ดูแลระบบ'"
            );
            return; // จบการทำงาน ไม่ให้ไปต่อ
        }

        // ถ้าเป็น User ธรรมดา ให้ทำงานต่อตามปกติ
        setCurrentUser({
            id: response.data.user.id,
            name: response.data.user.name,
            role: response.data.user.role
        });
        
        Alert.alert("สำเร็จ", `ยินดีต้อนรับ ${response.data.user.name}`);
        router.replace('/(tabs)');
      }
    } catch (error: any) {
      const message = error.response?.data?.message || "เชื่อมต่อ Server ไม่ได้";
      Alert.alert("Login ล้มเหลว", message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-white p-6 justify-center">
      <Text className="text-3xl font-bold text-blue-600 mb-2">
        ยินดีต้อนรับกลับ!
      </Text>
      <Text className="text-gray-500 mb-8">กรุณาเข้าสู่ระบบเพื่อใช้งาน</Text>

      <View className="mb-4">
        <Text className="text-gray-700 mb-2 font-medium">ชื่อผู้ใช้งาน</Text>
        <TextInput
          className="w-full bg-gray-100 p-4 rounded-lg border border-gray-200"
          placeholder="username" // ลองกรอก: testuser
          autoCapitalize="none"
          value={username}
          onChangeText={setUsername}
        />
      </View>

      <View className="mb-6">
        <Text className="text-gray-700 mb-2 font-medium">รหัสผ่าน</Text>
        <TextInput
          className="w-full bg-gray-100 p-4 rounded-lg border border-gray-200"
          placeholder="password" // ลองกรอก: 123456
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
      </View>

      <TouchableOpacity
        className={`bg-blue-600 p-4 rounded-xl shadow-lg flex-row justify-center ${isLoading ? "opacity-70" : ""}`}
        onPress={handleLogin}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text className="text-white text-center font-bold text-lg">
            เข้าสู่ระบบ
          </Text>
        )}
      </TouchableOpacity>

      {/* ... ส่วนปุ่มสมัครสมาชิกเหมือนเดิม ... */}
      <View className="flex-row justify-center mt-6">
        <Text className="text-gray-500">ยังไม่มีบัญชี? </Text>
        <TouchableOpacity onPress={() => router.push("/register")}>
          <Text className="text-blue-600 font-bold">สมัครสมาชิก</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}