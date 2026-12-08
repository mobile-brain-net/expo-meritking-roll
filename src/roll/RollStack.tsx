import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { RollHome } from "./RollHome";
import { RollList } from "./RollList";
import { RollPage } from "./RollPage";
import { rollTheme } from "./theme";
import { RollNameProvider } from "./useRollName";

export type RollParamList = {
  RollHome: undefined;
  RollList: undefined;
  RollPage: undefined;
};

const Stack = createNativeStackNavigator<RollParamList>();

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: rollTheme.field,
    card: rollTheme.field,
    text: rollTheme.white,
    primary: rollTheme.gold,
    border: rollTheme.field,
    notification: rollTheme.gold,
  },
};

export function RollStack() {
  return (
    <RollNameProvider>
      <NavigationContainer theme={navTheme}>
        <Stack.Navigator
          initialRouteName="RollHome"
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: rollTheme.field },
          }}
        >
          <Stack.Screen name="RollHome" component={RollHome} />
          <Stack.Screen name="RollList" component={RollList} />
          <Stack.Screen name="RollPage" component={RollPage} />
        </Stack.Navigator>
      </NavigationContainer>
    </RollNameProvider>
  );
}
