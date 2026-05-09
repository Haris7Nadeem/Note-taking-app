// ============================================================
// NoteDetailScreen.js —
// ============================================================
import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, KeyboardAvoidingView, Platform, ScrollView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { loadNotes, saveNotes, generateId } from '../utils/storage';

export default function NoteDetailScreen({ route, navigation }) {
  // Route se note aata hai — agar null hai toh naya note ban raha hai
  const existingNote = route.params?.note || null;

  const [title, setTitle] = useState(existingNote?.title || '');
  const [body, setBody] = useState(existingNote?.body || '');
  const [isSaving, setIsSaving] = useState(false);

  // Header mein title set karo
  useEffect(() => {
    navigation.setOptions({
      title: existingNote ? 'Note Edit Karo' : 'Naya Note',
    });
  }, [existingNote]);

  // Note save karo (naya ya update)
  const handleSave = async () => {
    // Validation: title ya body zaroori hai
    if (!title.trim() && !body.trim()) {
      Alert.alert('Ruko!', 'Title ya body mein kuch toh likho.');
      return;
    }

    setIsSaving(true);
    try {
      const allNotes = await loadNotes();
      const now = Date.now();

      if (existingNote) {
        // Purana note update karo
        const updated = allNotes.map((n) =>
          n.id === existingNote.id
            ? { ...n, title: title.trim(), body: body.trim(), updatedAt: now }
            : n
        );
        await saveNotes(updated);
      } else {
        // Bilkul naya note banao
        const newNote = {
          id: generateId(),
          title: title.trim(),
          body: body.trim(),
          createdAt: now,
          updatedAt: now,
        };
        await saveNotes([newNote, ...allNotes]);
      }
      navigation.goBack(); // Wapas home screen pe jao
    } catch (err) {
      Alert.alert('Error', 'Note save nahi ho saka.');
    } finally {
      setIsSaving(false);
    }
  };

  // Note delete karo agar pehle se exist karta hai
  const handleDelete = () => {
    Alert.alert('Delete Karo?', 'Yeh note permanently delete ho jayega.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          const allNotes = await loadNotes();
          const updated = allNotes.filter((n) => n.id !== existingNote.id);
          await saveNotes(updated);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
        {/* Title Input */}
        <Text style={styles.label}>📌 Title</Text>
        <TextInput
          style={styles.titleInput}
          placeholder="Note ka title likho..."
          placeholderTextColor="#555577"
          value={title}
          onChangeText={setTitle}
          maxLength={100}
        />

        {/* Body Input */}
        <Text style={styles.label}>📝 Content</Text>
        <TextInput
          style={styles.bodyInput}
          placeholder="Yahan apna note likho..."
          placeholderTextColor="#555577"
          value={body}
          onChangeText={setBody}
          multiline
          textAlignVertical="top"
        />

        {/* Character count */}
        <Text style={styles.charCount}>{body.length} characters</Text>

        {/* Save Button */}
        <TouchableOpacity
          style={[styles.saveBtn, isSaving && { opacity: 0.7 }]}
          onPress={handleSave}
          disabled={isSaving}
        >
          <Ionicons name="checkmark-circle-outline" size={20} color="#fff" />
          <Text style={styles.saveBtnText}>
            {isSaving ? 'Save ho raha hai...' : 'Note Save Karo'}
          </Text>
        </TouchableOpacity>

        {/* Delete button sirf existing notes ke liye */}
        {existingNote && (
          <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
            <Ionicons name="trash-outline" size={20} color="#ff6b6b" />
            <Text style={styles.deleteBtnText}>Yeh Note Delete Karo</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f1a', padding: 20 },
  label: { color: '#a8c0e8', fontSize: 13, fontWeight: '600', marginBottom: 8, marginTop: 16 },
  titleInput: {
    backgroundColor: '#1a1a2e',
    color: '#e8eaf6',
    borderRadius: 12,
    padding: 14,
    fontSize: 18,
    fontWeight: '600',
    borderWidth: 1,
    borderColor: '#2a2a4a',
  },
  bodyInput: {
    backgroundColor: '#1a1a2e',
    color: '#e8eaf6',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    minHeight: 220,
    borderWidth: 1,
    borderColor: '#2a2a4a',
    lineHeight: 24,
  },
  charCount: { color: '#444466', fontSize: 12, textAlign: 'right', marginTop: 6 },
  saveBtn: {
    backgroundColor: '#e94560',
    borderRadius: 14,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 28,
    gap: 8,
  },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  deleteBtn: {
    borderWidth: 1,
    borderColor: '#ff6b6b',
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    gap: 8,
  },
  deleteBtnText: { color: '#ff6b6b', fontSize: 15, fontWeight: '600' },
});
