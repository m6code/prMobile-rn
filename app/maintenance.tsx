import { Stack } from "expo-router";
import {View} from "react-native";

export function Maintenance() {
  return (
    <>
    <Stack.Screen
      options={{
        title: "Maintenance Request",
      }}
    />
    <View>
      Maintenance Request Page
    </View>
    </>
  )
}
