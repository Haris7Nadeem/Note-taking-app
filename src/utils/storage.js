// ============================================================
// storage.js — AsyncStorage helper functions
// ============================================================
import AsyncStorage from '@react-native-async-storage/async-storage';

const NOTES_KEY = '@notes_list'; // Storage mein notes is key ke neeche save honge

// Saare notes load karo storage se
export const loadNotes = async () => {
  try {
    const json = await AsyncStorage.getItem(NOTES_KEY);
    return json ? JSON.parse(json) : []; // Agar kuch nahi mila toh empty array
  } catch (error) {
    console.error('Notes load karne mein error:', error);
    return [];
  }
};

// Saare notes save karo storage mein
export const saveNotes = async (notes) => {
  try {
    await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  } catch (error) {
    console.error('Notes save karne mein error:', error);
  }
};

// Unique ID banao har note ke liye
export const generateId = () => {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
};

// Date ko readable format mein convert karo
export const formatDate = (timestamp) => {
  const date = new Date(timestamp);
  return date.toLocaleDateString('en-PK', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};
