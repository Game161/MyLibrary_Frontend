// app/(tabs)/return.tsx
import axios from 'axios';
import { useFocusEffect } from 'expo-router'; // ใช้เพื่อให้โหลดใหม่ทุกครั้งที่เปิดหน้า
import { useCallback, useState } from 'react';
import { Alert, FlatList, Image, RefreshControl, Text, TouchableOpacity, View } from 'react-native';
import { API_URL } from '../../constants/api';
import { currentUser } from '../../constants/user';

export default function ReturnScreen() {
  const [borrowedBooks, setBorrowedBooks] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const fetchBorrowedBooks = async () => {
    if (!currentUser.id) return;
    try {
      const response = await axios.get(`${API_URL}/borrowed/${currentUser.id}`);
      setBorrowedBooks(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setRefreshing(false);
    }
  };

  // โหลดข้อมูลทุกครั้งที่หน้านี้ถูกเปิดขึ้นมา (Focus)
  useFocusEffect(
    useCallback(() => {
      fetchBorrowedBooks();
    }, [])
  );

  const handleReturn = async (bookId: number) => {
    try {
      const response = await axios.post(`${API_URL}/return`, {
        member_id: currentUser.id,
        book_id: bookId
      });

      if (response.data.success) {
        Alert.alert("สำเร็จ", "คืนหนังสือเรียบร้อยแล้ว");
        fetchBorrowedBooks(); // รีโหลดรายการ
      }
    } catch (error) {
      Alert.alert("ผิดพลาด", "ไม่สามารถคืนหนังสือได้");
    }
  };

  return (
    <View className="flex-1 bg-gray-50 p-4">
      {borrowedBooks.length === 0 ? (
        <View className="flex-1 items-center justify-center">
            <Text className="text-gray-500 text-lg">ไม่มีหนังสือที่ต้องคืน</Text>
        </View>
      ) : (
        <FlatList
            data={borrowedBooks}
            keyExtractor={(item: any) => item.book_id.toString()}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={fetchBorrowedBooks} />}
            renderItem={({ item }) => (
            <View className="bg-white p-4 rounded-xl mb-4 shadow-sm border border-gray-100 flex-row items-center">
                <Image 
                    source={{ uri: item.cover_url || 'https://placehold.co/100x150/png' }} 
                    className="w-16 h-24 rounded-md bg-gray-200"
                />
                <View className="flex-1 ml-4">
                    <Text className="text-lg font-bold text-gray-800">{item.title}</Text>
                    <Text className="text-gray-500 text-sm">ยืมเมื่อ: {new Date(item.borrow_date).toLocaleDateString('th-TH')}</Text>
                    
                    <TouchableOpacity 
                        className="bg-orange-500 py-2 px-4 rounded-lg mt-3 self-start"
                        onPress={() => handleReturn(item.book_id)}
                    >
                        <Text className="text-white font-bold">กดคืนหนังสือ</Text>
                    </TouchableOpacity>
                </View>
            </View>
            )}
        />
      )}
    </View>
  );
}