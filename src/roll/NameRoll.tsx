import { StyleSheet, Text, View } from "react-native";

import type { RollName } from "./rollNames";
import { rollTheme } from "./theme";

type Props = {
  names: readonly RollName[];
  presentIds: readonly string[];
};

export function NameRoll({ names, presentIds }: Props) {
  const lastId = presentIds[presentIds.length - 1];

  return (
    <View style={styles.stage}>
      <Text style={styles.letter}>M</Text>
      <View style={styles.scroll}>
        <View style={styles.rod} />
        {names.map((name) => {
          const present = presentIds.includes(name.id);
          const last = name.id === lastId;
          return (
            <View key={name.id} style={styles.line}>
              <Text style={[styles.name, !present && styles.waiting]}>
                {present ? name.label : "·"}
              </Text>
              <View style={styles.rule} />
              {last ? <View style={styles.strike} /> : null}
            </View>
          );
        })}
        <View style={styles.rod} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stage: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  letter: {
    color: rollTheme.gold,
    fontSize: 200,
    fontWeight: "800",
    lineHeight: 210,
    letterSpacing: -6,
    marginRight: -36,
  },
  scroll: {
    width: 156,
    marginLeft: 0,
    backgroundColor: rollTheme.paper,
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 10,
    gap: 2,
  },
  rod: {
    height: 6,
    borderRadius: 3,
    backgroundColor: rollTheme.goldDeep,
    marginHorizontal: 4,
  },
  line: {
    minHeight: 36,
    justifyContent: "center",
  },
  name: {
    color: rollTheme.ink,
    fontSize: 15,
    fontWeight: "700",
    zIndex: 1,
  },
  waiting: {
    color: "#C4B090",
    fontSize: 18,
  },
  rule: {
    height: 1,
    backgroundColor: "#D7C4A0",
    marginTop: 2,
  },
  strike: {
    position: "absolute",
    left: 0,
    right: 8,
    top: 16,
    height: 2,
    backgroundColor: rollTheme.field,
    transform: [{ rotate: "-8deg" }],
  },
});
