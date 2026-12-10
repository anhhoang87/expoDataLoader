import { ErrorBoundaryProps } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import Home from "../../component/display";

export async function loader() {
  console.log("Generate home page static")
  const response = await fetch('http://localhost:8080/KevinTeachesMe/homePage');

  if (!response.ok) {
    throw new Error(response.statusText);
  }
  return response.json();
}

export function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  return (
    <View>
      <Text>Error: {error.message}</Text>
      <Text onPress={retry}>Try again</Text>
    </View>
  );
}

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>Edit src/app/index.tsx to edit this screen.</Text>
      <Home></Home>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
