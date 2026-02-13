// database/mockDb.js

// 1. ตารางสมาชิก (Users)
export const users = [
  { id: 1, username: 'admin', password: '123', role: 'admin', name: 'ผู้ดูแลระบบ' },
  { id: 2, username: 'student', password: '123', role: 'user', name: 'เจษฎา คำแสน' },
];

// 2. ตารางหนังสือ (Books)
export const books = [
  { id: 101, title: 'React Native 101', author: 'IT Dept', status: 'available' },
  { id: 102, title: 'Network Admin Guide', author: 'Cisco', status: 'borrowed' },
  { id: 103, title: 'Calculus 1', author: 'Math Dept', status: 'available' },
];

// 3. ตารางการยืม-คืน (Transactions)
export const transactions = [
  { trans_id: 1, user_id: 2, book_id: 102, borrow_date: '2025-02-10', return_date: null, status: 'active' },
];