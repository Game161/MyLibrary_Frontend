// client/app/admin-login.tsx
import axios from 'axios';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { API_URL } from '../constants/api';
import { setCurrentUser } from '../constants/user';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      const response = await axios.post(`${API_URL}/login`, { username, password });
      if (response.data.success) {
        // เช็คว่าเป็น Admin หรือไม่?
        if (response.data.user.role !== 'admin') {
          Alert.alert('เข้าสู่ระบบไม่ได้', 'บัญชีนี้ไม่มีสิทธิ์ผู้ดูแลระบบ');
          return;
        }
        
        setCurrentUser(response.data.user);
        router.replace('/(admin)'); // ไปหน้า Admin
      }
    } catch (error) {
      Alert.alert('ผิดพลาด', 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
    }
  };

  return (
    <View className="flex-1 bg-slate-900 justify-center p-6">
      <Text className="text-3xl font-bold text-white mb-2 text-center">Admin Portal</Text>
      <Text className="text-gray-400 mb-8 text-center">ระบบจัดการห้องสมุด</Text>

      <View className="bg-white p-6 rounded-xl shadow-lg">
        <Text className="mb-2 font-bold text-gray-700">Username (Admin)</Text>
        <TextInput 
            className="bg-gray-100 p-3 rounded-lg mb-4 border border-gray-300" 
            value={username} onChangeText={setUsername} autoCapitalize="none"
        />
        
        <Text className="mb-2 font-bold text-gray-700">Password</Text>
        <TextInput 
            className="bg-gray-100 p-3 rounded-lg mb-6 border border-gray-300" 
            secureTextEntry value={password} onChangeText={setPassword} 
        />

        <TouchableOpacity className="bg-slate-800 p-4 rounded-lg" onPress={handleLogin}>
            <Text className="text-white text-center font-bold">เข้าสู่ระบบ Admin</Text>
        </TouchableOpacity>

        <TouchableOpacity className="mt-4" onPress={() => router.back()}>
            <Text className="text-center text-gray-500">กลับหน้าหลัก</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}