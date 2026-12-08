import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { NameRoll } from "./NameRoll";
import { presentCountLine } from "./presentCountLine";
import { RollCrown } from "./RollCrown";
import type { RollParamList } from "./RollStack";
import { rollTheme } from "./theme";
import { useRollName } from "./useRollName";

type Props = NativeStackScreenProps<RollParamList, "RollHome">;

export function RollHome({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { ready, names, presentIds, markPresent, clearLast } = useRollName();

  return (
    <View style={styles.screen}>
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <RollCrown />
        <View style={styles.headerText}>
          <Text style={styles.title}>Meritking roll</Text>
          <Text style={styles.count}>{ready ? presentCountLine(presentIds.length) : "Opening the roll"}</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Roll"
          onPress={() => navigation.navigate("RollList")}
          style={({ pressed }) => [styles.rollBtn, pressed && styles.pressed]}
        >
          <Text style={styles.rollLabel}>Roll</Text>
        </Pressable>
      </View>
      <NameRoll names={names} presentIds={ready ? presentIds : []} />
      <View style={[styles.actions, { paddingBottom: Math.max(insets.bottom, 12) + 8 }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Mark a name present"
          disabled={!ready}
          onPress={markPresent}
          style={({ pressed }) => [styles.mark, (!ready || pressed) && styles.pressed]}
        >
          <Text style={styles.markLabel}>Mark a name present</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Clear the last mark"
          disabled={!ready}
          onPress={clearLast}
          style={({ pressed }) => [styles.clear, (!ready || pressed) && styles.pressed]}
        >
          <Text style={styles.clearLabel}>Clear the last mark</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open the roll"
          onPress={() => navigation.navigate("RollPage")}
          style={({ pressed }) => [styles.page, pressed && styles.pressed]}
        >
          <Text style={styles.pageLabel}>Open the roll</Text>
        </Pressable>
      </View>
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
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  headerText: {
    flex: 1,
  },
  title: {
    color: rollTheme.white,
    fontSize: 18,
    fontWeight: "800",
  },
  count: {
    color: rollTheme.mute,
    fontSize: 14,
    fontWeight: "700",
    marginTop: 2,
  },
  rollBtn: {
    backgroundColor: rollTheme.gold,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  rollLabel: {
    color: rollTheme.field,
    fontSize: 15,
    fontWeight: "800",
  },
  actions: {
    paddingHorizontal: 16,
    paddingTop: 8,
    gap: 10,
  },
  mark: {
    backgroundColor: rollTheme.gold,
    borderRadius: 14,
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
  },
  markLabel: {
    color: rollTheme.field,
    fontSize: 17,
    fontWeight: "800",
  },
  clear: {
    backgroundColor: rollTheme.paper,
    borderRadius: 14,
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
  },
  clearLabel: {
    color: rollTheme.ink,
    fontSize: 17,
    fontWeight: "800",
  },
  page: {
    backgroundColor: rollTheme.field,
    borderRadius: 14,
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: rollTheme.gold,
  },
  pageLabel: {
    color: rollTheme.gold,
    fontSize: 17,
    fontWeight: "800",
  },
  pressed: {
    opacity: 0.72,
  },
});
