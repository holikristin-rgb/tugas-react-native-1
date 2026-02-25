import { StatusBar } from "expo-status-bar";
import { Image, Text, View } from "react-native";
import { globalStyles } from "../../assets/css/style";

export default function Index() {
  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.text}>Halo, saya HOLIKRISTIN BR GINTING</Text>

      <Text style={globalStyles.nim}>2405102019</Text>

      <Image
        source={require("../../assets/profil.jpeg")}
        style={globalStyles.image}
      />

      <StatusBar style="auto" />
    </View>
  );
}
