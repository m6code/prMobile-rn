import {StyleSheet, View, Text} from "react-native";

export default function Rentals() {
  return (
    <View style={styles.container}>
      <Text>
        Rentals
      </Text>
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
