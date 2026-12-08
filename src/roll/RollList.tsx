import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { presentCountLine } from "./presentCountLine";
import { RollCrown } from "./RollCrown";
import type { RollParamList } from "./RollStack";
import { rollTheme } from "./theme";
import { useRollName } from "./useRollName";

type Props = NativeStackScreenProps<RollParamList, "RollList">;

export function RollList({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { ready, names, presentIds } = useRollName();

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 10 }]}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back"
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [styles.back, pressed && styles.pressed]}
        >
          <Text style={styles.backLabel}>Back</Text>
        </Pressable>
        <RollCrown width={56} height={28} />
        <Text style={styles.title}>The roll</Text>
      </View>
      <Text style={styles.count}>{ready ? presentCountLine(presentIds.length) : "Opening the roll"}</Text>
      <ScrollView contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + 20 }]}>
        {names.map((name) => {
          const present = presentIds.includes(name.id);
          return (
            <View key={name.id} style={styles.row}>
              <Text style={styles.name}>{name.label}</Text>
              <Text style={[styles.state, present ? styles.on : styles.off]}>
                {present ? "Present" : "Not marked"}
              </Text>
            </View>
          );
        })}
      </ScrollView>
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
  back: {
    backgroundColor: rollTheme.paper,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  backLabel: {
    color: rollTheme.ink,
    fontSize: 15,
    fontWeight: "800",
  },
  title: {
    color: rollTheme.white,
    fontSize: 22,
    fontWeight: "800",
  },
  count: {
    marginTop: 12,
    marginBottom: 8,
    paddingHorizontal: 16,
    color: rollTheme.gold,
    fontSize: 16,
    fontWeight: "700",
  },
  list: {
    paddingHorizontal: 16,
    gap: 10,
  },
  row: {
    backgroundColor: rollTheme.paper,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 3,
    borderBottomColor: rollTheme.gold,
  },
  name: {
    color: rollTheme.ink,
    fontSize: 18,
    fontWeight: "800",
  },
  state: {
    fontSize: 13,
    fontWeight: "800",
  },
  on: {
    color: rollTheme.goldDeep,
  },
  off: {
    color: "#8C7A62",
  },
  pressed: {
    opacity: 0.72,
  },
});
