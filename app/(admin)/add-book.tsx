// app/(admin)/add-book.tsx
import axios from 'axios';
import { useState } from 'react';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { API_URL } from '../../constants/api';

export default function AddBookScreen() {
  const [form, setForm] = useState({ title: '', author: '', cover_url: '' });

  const handleAdd = async () => {
    if (!form.title || !form.author) return Alert.alert('แจ้งเตือน', 'กรุณากรอกชื่อและผู้แต่ง');
    try {
      await axios.post(`${API_URL}/books`, form);
      Alert.alert('สำเร็จ', 'เพิ่มหนังสือเรียบร้อย');
      setForm({ title: '', author: '', cover_url: '' }); // ล้างฟอร์ม
    } catch (e) {
      Alert.alert('ผิดพลาด', 'ไม่สามารถเพิ่มหนังสือได้');
    }
  };

  return (
    <View className="flex-1 bg-white p-6">
      <Text className="text-xl font-bold mb-6 text-slate-800">กรอกข้อมูลหนังสือใหม่</Text>
      
      <Text className="mb-2 text-gray-600">ชื่อหนังสือ</Text>
      <TextInput className="bg-gray-100 p-3 rounded-lg mb-4" value={form.title} onChangeText={t => setForm({...form, title: t})} />
      
      <Text className="mb-2 text-gray-600">ชื่อผู้แต่ง</Text>
      <TextInput className="bg-gray-100 p-3 rounded-lg mb-4" value={form.author} onChangeText={t => setForm({...form, author: t})} />
      
      <Text className="mb-2 text-gray-600">ลิงก์รูปปก (URL)</Text>
      <TextInput className="bg-gray-100 p-3 rounded-lg mb-8" placeholder="https://..." value={form.cover_url} onChangeText={t => setForm({...form, cover_url: t})} />

      <TouchableOpacity className="bg-green-600 p-4 rounded-xl" onPress={handleAdd}>
        <Text className="text-white text-center font-bold text-lg">บันทึกข้อมูล</Text>
      </TouchableOpacity>
    </View>
  );
}