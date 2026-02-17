import { StatusBar } from "expo-status-bar";
import { Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      {/* 1. untuk mengubah text nama dan nim */}
      <Text style={styles.text}>
        Halo, saya HOLIKRISTIN BR GINTING - 2405102019
      </Text>

      {/* 2. untuk menambahkan gambar */}
      <Image
        source={require("../../assets/images/profil.jpeg")}
        style={styles.image}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // 3. untuk mengubah warna background
    backgroundColor: "#f0f8ff",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
  },
  image: {
    width: 200,
    height: 200,
  },
});
