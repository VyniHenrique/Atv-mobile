import { Tabs } from "expo-router";
import { Icon } from "react-native-paper";

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="JokerGenerator"
        options={{ title: "Gerador de piadas", tabBarIcon: () => <Icon source="plus" size={30} color="#0058fc"/>}}
      />
    </Tabs>
  );
}
