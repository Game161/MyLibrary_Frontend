// app/_layout.tsx
import { Stack } from 'expo-router';
import "../global.css"; // เรียกใช้ NativeWind

export default function RootLayout() {
  return (
    <Stack 
      screenOptions={{
        headerStyle: { backgroundColor: '#3b82f6' }, // สีหัวเว็บ/แอป (สีฟ้า)
        headerTintColor: '#fff', // สีตัวอักษรบนหัว
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'หน้าหลัก' }} />
      <Stack.Screen name="login" options={{ title: 'เข้าสู่ระบบ' }} />
      <Stack.Screen name="register" options={{ title: 'สมัครสมาชิก' }} />
    </Stack>
  );
}