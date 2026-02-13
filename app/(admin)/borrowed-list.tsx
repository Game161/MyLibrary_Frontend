// app/(admin)/borrowed-list.tsx
import axios from 'axios';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, Image, Text, View } from 'react-native';
import { API_URL } from '../../constants/api';

export default function BorrowedListScreen() {
  const [items, setItems] = useState([]);

  useFocusEffect(
    useCallback(() => {
      axios.get(`${API_URL}/borrowed-all`).then(res => setItems(res.data));
    }, [])
  );

  return (
    <View className="flex-1 bg-gray-50 p-4">
      {items.length === 0 ? (
          <Text className="text-center text-gray-500 mt-10">ไม่มีหนังสือที่ถูกยืมในขณะนี้</Text>
      ) : (
        <FlatList
            data={items}
            keyExtractor={(item: any) => item.borrow_id.toString()}
            renderItem={({ item }) => (
            <View className="bg-white p-4 rounded-lg mb-3 flex-row shadow-sm">
                <Image source={{ uri: item.cover_url || 'https://placehold.co/100' }} className="w-16 h-20 bg-gray-200 rounded" />
                <View className="ml-4 flex-1">
                    <Text className="font-bold text-base">{item.title}</Text>
                    <Text className="text-red-500 font-bold mt-1">ผู้ยืม: {item.full_name}</Text>
                    <Text className="text-gray-400 text-xs mt-1">วันที่ยืม: {new Date(item.borrow_date).toLocaleDateString('th-TH')}</Text>
                </View>
            </View>
            )}
        />
      )}
    </View>
  );
}