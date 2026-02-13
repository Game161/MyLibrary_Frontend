// app/(tabs)/_layout.tsx
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import "../../global.css"; // เรียกใช้ Tailwind

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: '#3b82f6' },
        headerTintColor: '#fff',
        tabBarActiveTintColor: '#3b82f6', // สีตอนกดเลือก
        tabBarInactiveTintColor: '#9ca3af', // สีตอนไม่ได้เลือก
        tabBarStyle: { height: 60, paddingBottom: 10, paddingTop: 10 },
      }}
    >
      {/* Tab 1: รายการหนังสือ */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'รายการหนังสือ',
          tabBarLabel: 'หน้าแรก',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="library" size={size} color={color} />
          ),
        }}
      />

      {/* Tab 2: คืนหนังสือ */}
      <Tabs.Screen
        name="return"
        options={{
          title: 'คืนหนังสือ',
          tabBarLabel: 'คืนหนังสือ',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="return-down-back" size={size} color={color} />
          ),
        }}
      />

      {/* Tab 3: ประวัติ */}
      <Tabs.Screen
        name="history"
        options={{
          title: 'ประวัติการยืม',
          tabBarLabel: 'ประวัติ',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="time" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}