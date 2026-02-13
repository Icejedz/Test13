import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, Platform } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function HistoryScreen({ route }) {
  // จำลองข้อมูลประวัติการยืม (ในระบบจริงจะดึงจากตาราง Borrowing ใน SQL)
  const [history, setHistory] = useState([
    { id: '1', title: 'React Native 101', date: '10 Feb 2026', status: 'คืนแล้ว' },
    { id: '2', title: 'Calculus 1', date: '12 Feb 2026', status: 'กำลังยืม' },
  ]);

  const renderHistoryItem = ({ item }) => (
    <View style={styles.historyCard}>
      <View style={styles.iconBox}>
        <MaterialCommunityIcons name="clock-outline" size={24} color="#007AFF" />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.bookTitle}>{item.title}</Text>
        <Text style={styles.dateText}>วันที่ยืม: {item.date}</Text>
      </View>
      <View style={[styles.statusBadge, { backgroundColor: item.status === 'คืนแล้ว' ? '#E8F5E9' : '#FFF3E0' }]}>
        <Text style={[styles.statusText, { color: item.status === 'คืนแล้ว' ? '#2E7D32' : '#E65100' }]}>
          {item.status}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📜 ประวัติการยืมของฉัน</Text>
        <Text style={styles.headerSub}>รายการหนังสือที่คุณเคยยืมทั้งหมด</Text>
      </View>

      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        renderItem={renderHistoryItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA', padding: 20 },
  header: { marginBottom: 25, marginTop: 20 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#2D3436' },
  headerSub: { fontSize: 14, color: '#636E72', marginTop: 5 },
  historyCard: { 
    flexDirection: 'row', backgroundColor: '#FFF', padding: 15, borderRadius: 15, 
    marginBottom: 12, alignItems: 'center',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5 },
      android: { elevation: 3 }
    })
  },
  iconBox: { width: 45, height: 45, backgroundColor: '#F0F7FF', borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  bookTitle: { fontSize: 16, fontWeight: 'bold', color: '#2D3436' },
  dateText: { fontSize: 13, color: '#95A5A6', marginTop: 2 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  statusText: { fontSize: 11, fontWeight: 'bold' }
});