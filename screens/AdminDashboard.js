import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert, Platform } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons'; 
import { books as initialBooks } from '../database/mockDb';

export default function AdminDashboard({ navigation }) {
  const [bookList, setBookList] = useState(initialBooks);
  const [newTitle, setNewTitle] = useState('');
  const [newAuthor, setNewAuthor] = useState('');

  const handleAddBook = () => {
    if (!newTitle || !newAuthor) {
      Alert.alert("⚠️ แจ้งเตือน", "กรุณากรอกข้อมูลให้ครบถ้วนนะคร้าบ");
      return;
    }
    const newBook = {
      id: Math.floor(Math.random() * 1000),
      title: newTitle,
      author: newAuthor,
      status: 'available'
    };
    setBookList([newBook, ...bookList]);
    setNewTitle('');
    setNewAuthor('');
    Alert.alert("✅ สำเร็จ", "เพิ่มหนังสือใหม่เข้าคลังแล้ว!");
  };

  const handleDelete = (id) => {
    Alert.alert("❓ ยืนยันการลบ", "คุณแน่ใจนะว่าต้องการลบเล่มนี้ออกจากระบบ?", [
      { text: "ยกเลิก", style: "cancel" },
      { text: "ลบเลย 🗑️", onPress: () => setBookList(bookList.filter(b => b.id !== id)), style: 'destructive' }
    ]);
  };

  const renderAdminItem = ({ item }) => (
    <View style={styles.itemCard}>
      <View style={styles.bookIconContainer}>
        <MaterialCommunityIcons name="book-open-page-variant" size={30} color="#007AFF" />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.bookTitle}>{item.title}</Text>
        <Text style={styles.bookAuthor}>✍️ {item.author}</Text>
        <View style={[styles.statusBadge, { backgroundColor: item.status === 'available' ? '#E8F5E9' : '#FFEBEE' }]}>
          <Text style={[styles.statusText, { color: item.status === 'available' ? '#2E7D32' : '#C62828' }]}>
            {item.status === 'available' ? '✅ ว่าง' : '❌ ถูกยืม'}
          </Text>
        </View>
      </View>
      <TouchableOpacity style={styles.deleteBtn} onPress={() => handleDelete(item.id)}>
        <MaterialCommunityIcons name="trash-can-outline" size={24} color="#FF5252" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerEmoji}>🛡️</Text>
        <View>
          <Text style={styles.headerTitle}>Admin Panel</Text>
          <Text style={styles.headerSub}>จัดการระบบห้องสมุดดิจิทัล</Text>
        </View>
      </View>

      <View style={styles.formCard}>
        <Text style={styles.formTitle}>➕ เพิ่มหนังสือใหม่เข้าคลัง</Text>
        <View style={styles.inputWrapper}>
          <MaterialCommunityIcons name="book-plus" size={20} color="#666" style={styles.inputIcon} />
          <TextInput 
            style={styles.input} 
            placeholder="ระบุชื่อหนังสือ..." 
            value={newTitle} 
            onChangeText={setNewTitle} 
          />
        </View>
        <View style={styles.inputWrapper}>
          <MaterialCommunityIcons name="pencil" size={20} color="#666" style={styles.inputIcon} />
          <TextInput 
            style={styles.input} 
            placeholder="ชื่อผู้แต่ง..." 
            value={newAuthor} 
            onChangeText={setNewAuthor} 
          />
        </View>
        <TouchableOpacity style={styles.saveBtn} onPress={handleAddBook}>
          <Text style={styles.saveBtnText}>บันทึกข้อมูล 💾</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.listHeaderArea}>
        <Text style={styles.listHeader}>📚 รายการหนังสือทั้งหมด</Text>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{bookList.length}</Text>
        </View>
      </View>

      <FlatList
        data={bookList}
        keyExtractor={item => item.id.toString()}
        renderItem={renderAdminItem}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      />

      <TouchableOpacity style={styles.logoutBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.logoutText}>🚪 ออกจากระบบผู้ดูแล</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F2F5', padding: 16 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 25, marginTop: 10 },
  headerEmoji: { fontSize: 40, marginRight: 15 },
  headerTitle: { fontSize: 26, fontWeight: 'bold', color: '#1A1A1A' },
  headerSub: { fontSize: 14, color: '#666' },
  formCard: { 
    backgroundColor: '#FFF', padding: 20, borderRadius: 15, marginBottom: 25,
    elevation: 5, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10
  },
  formTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, color: '#007AFF' },
  inputWrapper: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8F9FA', 
    borderWidth: 1, borderColor: '#E9ECEF', borderRadius: 10, paddingHorizontal: 12, marginBottom: 12 
  },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, height: 45, fontSize: 15 },
  saveBtn: { backgroundColor: '#28A745', padding: 14, borderRadius: 10, alignItems: 'center', marginTop: 5 },
  saveBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  listHeaderArea: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  listHeader: { fontSize: 18, fontWeight: 'bold', color: '#444', marginRight: 10 },
  countBadge: { backgroundColor: '#007AFF', paddingHorizontal: 10, paddingVertical: 2, borderRadius: 12 },
  countText: { color: '#FFF', fontWeight: 'bold', fontSize: 12 },
  itemCard: { 
    flexDirection: 'row', backgroundColor: '#FFF', padding: 15, borderRadius: 12, 
    marginBottom: 10, alignItems: 'center', elevation: 2
  },
  bookIconContainer: { width: 50, height: 50, backgroundColor: '#F0F7FF', borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  bookTitle: { fontSize: 16, fontWeight: 'bold', color: '#2D3436' },
  bookAuthor: { fontSize: 13, color: '#636E72', marginVertical: 3 },
  statusBadge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 5, marginTop: 4 },
  statusText: { fontSize: 11, fontWeight: 'bold' },
  deleteBtn: { padding: 10 },
  logoutBtn: { backgroundColor: '#FFF', padding: 15, borderRadius: 12, borderWidth: 1, borderColor: '#DDD', alignItems: 'center', marginTop: 10 },
  logoutText: { color: '#666', fontWeight: 'bold' }
});