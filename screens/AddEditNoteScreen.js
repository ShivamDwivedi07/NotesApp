import { useState } from "react";
import { Button, TextInput, View } from "react-native";
import { getNotes, saveNotes } from "../storage/storage";

export default function AddEditNoteScreen({ navigation }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");

  const saveNote = async () => {
    const notes = await getNotes();

    const newNote = {
      id: Date.now().toString(),
      title,
      category,
    };

    notes.push(newNote);
    await saveNotes(notes);

    navigation.goBack();
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Category"
        value={category}
        onChangeText={setCategory}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Button title="Save Note" onPress={saveNote} />
    </View>
  );
}
