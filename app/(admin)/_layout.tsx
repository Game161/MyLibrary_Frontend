// client/app/(admin)/_layout.tsx
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import "../../global.css";

export default function AdminLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: '#1e293b' }, // สีเทาเข้ม (Theme Admin)
        headerTintColor: '#fff',
        tabBarActiveTintColor: '#1e293b',
        tabBarStyle: { height: 60, paddingBottom: 10, paddingTop: 10 },
      }}
    >
      <Tabs.Screen
        name="index" // หน้า Member List
        options={{
          title: 'จัดการสมาชิก',
          tabBarLabel: 'สมาชิก',
          tabBarIcon: ({ color, size }) => <Ionicons name="people" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="add-book" // หน้า Add Book
        options={{
          title: 'เพิ่มหนังสือ',
          tabBarLabel: 'เพิ่มหนังสือ',
          tabBarIcon: ({ color, size }) => <Ionicons name="add-circle" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="borrowed-list" // หน้า Borrowed List
        options={{
          title: 'รายการยืมค้าง',
          tabBarLabel: 'กำลังยืม',
          tabBarIcon: ({ color, size }) => <Ionicons name="list" size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}