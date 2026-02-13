// app/(tabs)/index.tsx
import axios from 'axios';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Image, RefreshControl, Text, TouchableOpacity, View } from 'react-native';
import { API_URL } from '../../constants/api';
import { currentUser } from '../../constants/user';

// กำหนดหน้าตาข้อมูลหนังสือ
interface Book {
  book_id: number;
  title: string;
  author: string;
  cover_url: string;
  status: 'available' | 'borrowed';
}

export default function BookListScreen() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // ฟังก์ชันดึงข้อมูลจาก Server
  const fetchBooks = async () => {
    try {
      const response = await axios.get(`${API_URL}/books`);
      setBooks(response.data);
    } catch (error) {
      console.error("Error fetching books:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // โหลดข้อมูลครั้งแรกเมื่อเปิดหน้า
  useEffect(() => {
    fetchBooks();
  }, []);

  // ฟังก์ชันรีโหลดเมื่อดึงหน้าจอลง
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchBooks();
  }, []);

  // ฟังก์ชันยืมหนังสือ
  const handleBorrow = async (bookId: number) => {
    // เช็คว่า Login หรือยัง
    if (!currentUser.id) {
        Alert.alert('แจ้งเตือน', 'กรุณาเข้าสู่ระบบใหม่');
        return;
    }

    try {
        // ยิง API ยืมหนังสือ
        const response = await axios.post(`${API_URL}/borrow`, {
            member_id: currentUser.id,
            book_id: bookId
        });

        if (response.data.success) {
            Alert.alert('สำเร็จ', 'ยืมหนังสือสำเร็จ!');
            fetchBooks(); // รีโหลดรายการเพื่ออัปเดตสถานะเป็น "ถูกยืมแล้ว"
        }
    } catch (error) {
        Alert.alert('ผิดพลาด', 'ยืมไม่สำเร็จ หรือหนังสือถูกยืมไปแล้ว');
    }
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50 p-4">
      <FlatList
        data={books}
        keyExtractor={(item) => item.book_id.toString()}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        renderItem={({ item }) => (
          <View className="bg-white p-4 rounded-xl mb-4 shadow-sm border border-gray-100 flex-row">
            <Image 
              source={{ uri: item.cover_url || 'https://placehold.co/100x150/png' }} 
              className="w-20 h-28 rounded-md bg-gray-200"
            />
            
            <View className="flex-1 ml-4 justify-between">
              <View>
                <Text className="text-lg font-bold text-gray-800" numberOfLines={2}>
                  {item.title}
                </Text>
                <Text className="text-gray-500">ผู้แต่ง: {item.author}</Text>
                
                <View className={`self-start px-2 py-1 rounded-md mt-2 ${item.status === 'available' ? 'bg-green-100' : 'bg-red-100'}`}>
                  <Text className={`text-xs font-bold ${item.status === 'available' ? 'text-green-700' : 'text-red-700'}`}>
                    {item.status === 'available' ? 'ว่าง' : 'ถูกยืมแล้ว'}
                  </Text>
                </View>
              </View>

              {/* ปุ่มยืม แสดงเฉพาะตอนว่าง */}
              {item.status === 'available' && (
                <TouchableOpacity 
                  className="bg-blue-600 py-2 px-4 rounded-lg mt-2 self-start active:bg-blue-700"
                  onPress={() => handleBorrow(item.book_id)}
                >
                  <Text className="text-white font-bold text-sm">ยืมหนังสือ</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}
      />
    </View>
  );
}