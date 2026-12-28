import { api } from "@repo/backend/convex/_generated/api";
import { useQuery } from "convex/react";
import { Text, View } from "react-native";

export default function IndexScreen() {
  const health = useQuery(api.healthCheck.get);

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 24 }}>
      <Text style={{ fontSize: 24, fontWeight: "600", marginBottom: 8 }}>facebas</Text>
      <Text>Convex backend status: {health ?? "loading..."}</Text>
    </View>
  );
}
