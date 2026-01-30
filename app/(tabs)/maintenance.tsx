import { Stack } from "expo-router";
import {View} from "react-native";

export default function Maintenance() {
  return (
    <>
    <Stack.Screen
      options={{
        title: "Maintenance Requests",
      }}
    />
    <View>
      Maintenance Request Page
    </View>
    </>
  )
}
