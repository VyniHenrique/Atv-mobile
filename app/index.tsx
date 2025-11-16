import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Card, Text } from "react-native-paper";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter()
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#7700ff21" }}>
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", marginHorizontal: 30 }}>
        <Card>
          <Card.Content>
            <Text variant="titleLarge">
              Bem vindo ao gerador de piadas mobile!
            </Text>
          </Card.Content>
          <Card.Actions style={{marginTop: 20}}>
            <Button onPress={() => router.navigate("/(tabs)/JokerGenerator")} mode="contained">Clique aqui para seguir</Button>
          </Card.Actions>
        </Card>
      </View>
    </SafeAreaView>
  );
}
