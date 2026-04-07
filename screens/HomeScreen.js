import { useState } from "react";
import { Button, FlatList, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const [notes, setNotes] = useState([
    { id: 1, title: "First Note" },
    { id: 2, title: "Second Note" },
  ]);

  // ✅ Delete Function
  const deleteNote = (id) => {
    const updatedNotes = notes.filter((note) => note.id !== id);
    setNotes(updatedNotes);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Notes</Text>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.noteCard}>
            <Text style={styles.noteText}>{item.title}</Text>

            <Button title="Delete" onPress={() => deleteNote(item.id)} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  noteCard: {
    backgroundColor: "#eee",
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
  },
  noteText: {
    fontSize: 16,
    marginBottom: 5,
  },
});
