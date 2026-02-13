import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons'; // ไอคอนสำหรับความมืออาชีพ
import { users } from '../database/mockDb';

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    const foundUser = users.find(
      (u) => u.username === username && u.password === password
    );

    if (foundUser) {
      if (foundUser.role === 'admin') {
        navigation.navigate('AdminDash'); 
      } else {
        navigation.navigate('UserHome', { user: foundUser });
      }
    } else {
      Alert.alert("เข้าสู่ระบบไม่สำเร็จ", "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
    }
  };

  return (
    // KeyboardAvoidingView ช่วยให้แป้นพิมพ์ไม่บังช่องกรอก
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.inner}>
        {/* ส่วนโลโก้และหัวข้อ */}
        <View style={styles.headerArea}>
          <MaterialCommunityIcons name="book-open-variant" size={80} color="#007AFF" />
          <Text style={styles.title}>Library System</Text>
          <Text style={styles.subtitle}>ระบบยืม-คืนหนังสือดิจิทัล</Text>
        </View>

        {/* ส่วนช่องกรอกข้อมูล (Input) */}
        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <MaterialCommunityIcons name="account" size={20} color="#666" style={styles.icon} />
            <TextInput 
              style={styles.input}
              placeholder="ชื่อผู้ใช้ (Username)"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputWrapper}>
            <MaterialCommunityIcons name="lock" size={20} color="#666" style={styles.icon} />
            <TextInput 
              style={styles.input}
              placeholder="รหัสผ่าน (Password)"
              secureTextEntry={true}
              value={password}
              onChangeText={setPassword}
            />
          </View>
        </View>

        {/* ปุ่มเข้าสู่ระบบแบบแต่งเอง (Custom Button) */}
        <TouchableOpacity style={styles.loginButton} onPress={handleLogin} activeOpacity={0.8}>
          <Text style={styles.loginButtonText}>เข้าสู่ระบบ</Text>
        </TouchableOpacity>

        <Text style={styles.hintText}>
          ทดสอบ: admin/123 หรือ student/123
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  inner: { flex: 1, justifyContent: 'center', padding: 30 },
  headerArea: { alignItems: 'center', marginBottom: 40 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#1A1A1A', marginTop: 10 },
  subtitle: { fontSize: 16, color: '#666' },
  inputContainer: { marginBottom: 20 },
  inputWrapper: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#FFF', 
    borderRadius: 12, 
    marginBottom: 15,
    paddingHorizontal: 15,
    elevation: 2, // สำหรับ Android
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5, shadowOffset: { width: 0, height: 2 } // สำหรับ iOS
  },
  icon: { marginRight: 10 },
  input: { flex: 1, height: 50, fontSize: 16, color: '#333' },
  loginButton: { 
    backgroundColor: '#007AFF', 
    height: 55, 
    borderRadius: 12, 
    justifyContent: 'center', 
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#007AFF', shadowOpacity: 0.3, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }
  },
  loginButtonText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  hintText: { textAlign: 'center', marginTop: 20, color: '#999', fontSize: 12 }
}); // ต้องปิดด้วย }); ให้ครบแบบนี้ครับ