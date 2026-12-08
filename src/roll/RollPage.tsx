import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

import { renderRollPage } from "./renderRollPage";
import type { RollParamList } from "./RollStack";
import { rollTheme } from "./theme";
import { useRollName } from "./useRollName";

type Props = NativeStackScreenProps<RollParamList, "RollPage">;

export function RollPage({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { names, presentIds } = useRollName();
  const html = renderRollPage(names, presentIds);

  return (
    <View style={styles.screen}>
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [styles.back, pressed && styles.pressed]}
        >
          <Text style={styles.backLabel}>Back</Text>
        </Pressable>
        <Text style={styles.title}>The roll</Text>
      </View>
      <WebView
        source={{ html }}
        originWhitelist={["about:blank"]}
        javaScriptEnabled={false}
        domStorageEnabled={false}
        setSupportMultipleWindows={false}
        allowFileAccess={false}
        onShouldStartLoadWithRequest={(request) => request.url === "about:blank"}
        style={styles.page}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: rollTheme.field,
  },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  back: {
    backgroundColor: rollTheme.gold,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  backLabel: {
    color: rollTheme.field,
    fontSize: 15,
    fontWeight: "800",
  },
  title: {
    color: rollTheme.white,
    fontSize: 20,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.72,
  },
  page: {
    flex: 1,
    backgroundColor: rollTheme.field,
  },
});
