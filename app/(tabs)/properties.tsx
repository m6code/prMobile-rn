import {StyleSheet, View, Text} from "react-native";

export default function Properties() {
  return (
    <View style={styles.container}>
      <Text>
        Properties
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
