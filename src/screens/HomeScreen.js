// ============================================================
// HomeScreen.js — Pehli screen jahan saare notes dikhte hain
// ============================================================
import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, Alert, StatusBar, TextInput
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { loadNotes, saveNotes, formatDate } from '../utils/storage';

export default function HomeScreen({ navigation }) {
  const [notes, setNotes] = useState([]);       // Saare notes ka array
  const [search, setSearch] = useState('');     // Search input

  // Har baar screen focus pe aaye, notes reload karo
  useFocusEffect(
    useCallback(() => {
      fetchNotes();
    }, [])
  );

  const fetchNotes = async () => {
    const saved = await loadNotes();
    // Latest pehle dikhao
    setNotes(saved.sort((a, b) => b.updatedAt - a.updatedAt));
  };

  // Note delete karo confirmation ke saath
  const handleDelete = (id) => {
    Alert.alert(
      'Note Delete Karo',
      'Kya tum sach mein yeh note delete karna chahte ho?',
      [
        { text: 'Nahi', style: 'cancel' },
        {
          text: 'Haan, Delete Karo',
          style: 'destructive',
          onPress: async () => {
            const updated = notes.filter((n) => n.id !== id);
            setNotes(updated);
            await saveNotes(updated);
          },
        },
      ]
    );
  };

  // Search filter apply karo
  const filteredNotes = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.body.toLowerCase().includes(search.toLowerCase())
  );

  // Har note ka card render karo
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('NoteDetail', { note: item })}
      activeOpacity={0.85}
    >
      <View style={styles.cardTop}>
        <Text style={styles.cardTitle} numberOfLines={1}>
          {item.title || 'Untitled Note'}
        </Text>
        <TouchableOpacity onPress={() => handleDelete(item.id)} style={styles.deleteBtn}>
          <Ionicons name="trash-outline" size={18} color="#ff6b6b" />
        </TouchableOpacity>
      </View>
      <Text style={styles.cardBody} numberOfLines={2}>
        {item.body || 'Koi content nahi...'}
      </Text>
      <Text style={styles.cardDate}>{formatDate(item.updatedAt)}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0f3460" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📝 Mere Notes</Text>
        <Text style={styles.headerCount}>{notes.length} notes</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={18} color="#aaa" style={{ marginRight: 8 }} />
        <TextInput
          style={styles.searchInput}
          placeholder="Notes mein search karo..."
          placeholderTextColor="#aaa"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Notes List */}
      {filteredNotes.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyEmoji}>🗒️</Text>
          <Text style={styles.emptyText}>Koi note nahi mila</Text>
          <Text style={styles.emptySubText}>Neeche + button se note banao</Text>
        </View>
      ) : (
        <FlatList
          data={filteredNotes}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Floating Add Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('NoteDetail', { note: null })}
      >
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f1a' },
  header: {
    backgroundColor: '#0f3460',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  headerTitle: { color: '#fff', fontSize: 26, fontWeight: 'bold' },
  headerCount: { color: '#a8c0e8', fontSize: 14 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
    margin: 16,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#2a2a4a',
  },
  searchInput: { flex: 1, color: '#fff', fontSize: 15 },
  card: {
    backgroundColor: '#1a1a2e',
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#2a2a4a',
    elevation: 3,
  },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  cardTitle: { color: '#e8eaf6', fontSize: 17, fontWeight: '700', flex: 1 },
  deleteBtn: { padding: 4 },
  cardBody: { color: '#8888aa', fontSize: 14, lineHeight: 20 },
  cardDate: { color: '#555577', fontSize: 11, marginTop: 8 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyEmoji: { fontSize: 60, marginBottom: 16 },
  emptyText: { color: '#e8eaf6', fontSize: 20, fontWeight: 'bold' },
  emptySubText: { color: '#555577', fontSize: 14, marginTop: 6 },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 24,
    backgroundColor: '#e94560',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#e94560',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
  },
});
