// app/(admin)/index.tsx
import axios from 'axios';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import { API_URL } from '../../constants/api';

export default function MemberListScreen() {
  const [members, setMembers] = useState([]);

  useFocusEffect(
    useCallback(() => {
      axios.get(`${API_URL}/members`).then(res => setMembers(res.data));
    }, [])
  );

  return (
    <View className="flex-1 bg-gray-50 p-4">
      <FlatList
        data={members}
        keyExtractor={(item: any) => item.member_id.toString()}
        renderItem={({ item }) => (
          <View className="bg-white p-4 rounded-lg mb-3 border-l-4 border-slate-700 shadow-sm">
            <Text className="font-bold text-lg">{item.full_name}</Text>
            <Text className="text-gray-500">User: {item.username} | Role: {item.role}</Text>
          </View>
        )}
      />
    </View>
  );
}