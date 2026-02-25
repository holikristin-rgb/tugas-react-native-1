import { StyleSheet } from "react-native";

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#6baedb",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  text: {
    fontSize: 24,
    textAlign: "center",
    color: "#333",
    fontFamily: "LobsterTwo",
  },
  nim: {
    fontSize: 18,
    color: "#666",
    textAlign: "center",
    marginBottom: 20,
    fontFamily: "LobsterTwo",
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginTop: 10,
    borderWidth: 2,
    borderColor: "#ddd",
  },
});
