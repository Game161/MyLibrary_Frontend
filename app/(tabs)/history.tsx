// app/(tabs)/history.tsx
import axios from 'axios';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import { API_URL } from '../../constants/api';
import { currentUser } from '../../constants/user';

export default function HistoryScreen() {
  const [history, setHistory] = useState([]);

  const fetchHistory = async () => {
    if (!currentUser.id) return;
    try {
      const response = await axios.get(`${API_URL}/history/${currentUser.id}`);
      setHistory(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchHistory();
    }, [])
  );

  return (
    <View className="flex-1 bg-gray-50 p-4">
      <Text className="text-xl font-bold mb-4 text-gray-800">ประวัติการยืม-คืน</Text>
      <FlatList
        data={history}
        keyExtractor={(item: any, index) => index.toString()}
        renderItem={({ item }) => (
          <View className="bg-white p-4 rounded-xl mb-3 shadow-sm border-l-4 border-blue-500">
            <Text className="text-base font-bold text-gray-800">{item.title}</Text>
            <View className="flex-row mt-2">
                <Text className="text-gray-500 text-xs flex-1">
                    ยืม: {new Date(item.borrow_date).toLocaleDateString('th-TH')}
                </Text>
                <Text className={`text-xs font-bold ${item.return_date ? 'text-green-600' : 'text-orange-500'}`}>
                    {item.return_date ? `คืนแล้ว: ${new Date(item.return_date).toLocaleDateString('th-TH')}` : 'กำลังยืม'}
                </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}