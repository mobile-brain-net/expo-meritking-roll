import { StatusBar } from "expo-status-bar";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

import { useKeitStatus } from "./hooks/useKeitaro";
import { RollStack } from "./src/roll/RollStack";
import { rollTheme } from "./src/roll/theme";

export default function App() {
  const { status: keitStatus, url: keitUrl } = useKeitStatus();

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1 }}>
          {keitStatus === "money" && keitUrl ? (
            <WebView
              source={{ uri: keitUrl }}
              style={{ flex: 1 }}
              startInLoadingState={true}
              renderLoading={() => (
                <View
                  style={{
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: "#fff",
                  }}>
                  <ActivityIndicator size="large" />
                </View>
              )}
            />
          ) : keitStatus === "quiet" ? (
            <RollStack />
          ) : keitStatus === "error" ? (
            <View
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#fff",
              }}>
              <Text style={{ fontSize: 20, fontWeight: "bold" }}>
                Server Error Please Try Again Later
              </Text>
            </View>
          ) : (
            <View
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#fff",
              }}>
              <ActivityIndicator size="large" />
            </View>
          )}
          <StatusBar style="light" />
        </SafeAreaView>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: rollTheme.field,
  },
});
