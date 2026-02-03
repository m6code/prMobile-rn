import { router } from "expo-router";
import {View, Text, Pressable, StyleSheet} from "react-native";

import { logout} from "@/lib/FileStorage";

export default function Maintenance() {
  return (
    <View style={styles.container}>
    <View style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100%',
    }}>
      <Text>Maintenance Request Page</Text>
      <Pressable onPress={() => {
        logout().then(() => router.replace("/"))

      }} style={{
        margin: 20,
        width: '80%',
      }}>
        <Text style={{
          height: 48,
          backgroundColor: '#000',
          color: '#fff',
          borderRadius: 20,
          padding: 14,
          width: '100%',
          textAlign: 'center',
          display: "flex",
          alignItems: 'center',
          justifyContent: 'center',
        }}>Logout</Text>
      </Pressable>
    </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
