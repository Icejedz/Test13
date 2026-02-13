import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, Platform } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons'; 
import { books as initialBooks } from '../database/mockDb';

export default function UserHomeScreen({ route, navigation }) {
  const { user } = route.params;
  const [bookList, setBookList] = useState(initialBooks);

  const handleBorrow = (bookId, bookTitle) => {
    Alert.alert(
      "📚 ยืนยันการยืมหนังสือ",
      `น้อง ${user?.name.split(' ')[0]} ชัวร์นะว่าจะยืมเรื่อง "${bookTitle}" ?`,
      [
        { text: "ไว้ก่อนคร้าบ", style: "cancel" },
        { 
          text: "ยืมเลย! 🚀", 
          onPress: () => {
            const updatedBooks = bookList.map((book) => {
              if (book.id === bookId) return { ...book, status: 'borrowed' };
              return book;
            });
            setBookList(updatedBooks);
            Alert.alert("🎉 สำเร็จ!", "ยืมเรียบร้อยแล้ว อย่าลืมมาคืนให้ตรงเวลานะจ๊ะ");
          }
        }
      ]
    );
  };

  const renderBookItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.bookIconBox}>
        <MaterialCommunityIcons 
          name={item.status === 'available' ? "book-open-variant" : "book-lock"} 
          size={35} 
          color={item.status === 'available' ? "#FF9F43" : "#BDC3C7"} 
        />
      </View>
      <View style={styles.infoArea}>
        <Text style={styles.bookTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.bookAuthor}>👤 ผู้แต่ง: {item.author}</Text>
        <View style={[styles.badge, { backgroundColor: item.status === 'available' ? '#DFF9FB' : '#F7F1E3' }]}>
          <Text style={[styles.badgeText, { color: item.status === 'available' ? '#0984E3' : '#84817A' }]}>
            {item.status === 'available' ? '✅ ว่างอยู่.. มายืมเล้ย!' : '🔒 มีคนยืมไปแย้ว'}
          </Text>
        </View>
      </View>
      {item.status === 'available' && (
        <TouchableOpacity style={styles.borrowBtn} onPress={() => handleBorrow(item.id, item.title)}>
          <Text style={styles.borrowBtnText}>ยืม 📖</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerArea}>
        <View>
          <Text style={styles.helloText}>โย่ว! หวัดดีจ้า 👋</Text>
          <Text style={styles.nameText}>{user?.name || 'เพื่อนใหม่'}</Text>
        </View>
        <View style={styles.avatarCircle}><Text style={{fontSize: 25}}>🧑‍🎓</Text></View>
      </View>
      <View style={styles.searchBar}>
        <MaterialCommunityIcons name="magnify" size={20} color="#95A5A6" />
        <Text style={styles.searchText}>ค้นหาหนังสือที่อยากอ่าน...</Text>
      </View>
      <FlatList
        data={bookList}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderBookItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF', padding: 20 },
  headerArea: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 40, marginBottom: 25 },
  helloText: { fontSize: 16, color: '#636E72' },
  nameText: { fontSize: 24, fontWeight: 'bold', color: '#2D3436' },
  avatarCircle: { width: 55, height: 55, backgroundColor: '#F1F2F6', borderRadius: 28, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#007AFF' },
  searchBar: { flexDirection: 'row', backgroundColor: '#F1F2F6', padding: 12, borderRadius: 15, alignItems: 'center', marginBottom: 25 },
  searchText: { color: '#95A5A6', marginLeft: 10 },
  card: { 
    flexDirection: 'row', backgroundColor: '#FFF', padding: 15, borderRadius: 20, marginBottom: 15, alignItems: 'center',
    elevation: 4, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10
  },
  bookIconBox: { width: 65, height: 65, backgroundColor: '#FFF9F1', borderRadius: 15, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  infoArea: { flex: 1 },
  bookTitle: { fontSize: 17, fontWeight: 'bold' },
  bookAuthor: { fontSize: 13, color: '#636E72' },
  badge: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10, marginTop: 8 },
  badgeText: { fontSize: 11, fontWeight: 'bold' },
  borrowBtn: { backgroundColor: '#007AFF', paddingVertical: 10, paddingHorizontal: 18, borderRadius: 15 },
  borrowBtnText: { color: '#FFF', fontWeight: 'bold' }
});