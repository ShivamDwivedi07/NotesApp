import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AddEditNoteScreen from "./screens/AddEditNoteScreen";
import HomeScreen from "./screens/HomeScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Notes" component={HomeScreen} />
        <Stack.Screen name="AddNote" component={AddEditNoteScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
