import { NavigationContainer, DarkTheme } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StatusBar } from "expo-status-bar";
import { Text } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { DiscoverScreen } from "./src/screens/DiscoverScreen";
import { MatchesScreen } from "./src/screens/MatchesScreen";
import { MessagesScreen } from "./src/screens/MessagesScreen";
import { AiLabScreen } from "./src/screens/AiLabScreen";
import { ProfileScreen } from "./src/screens/ProfileScreen";
import { colors } from "./src/theme";

const Tab = createBottomTabNavigator();

const theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.void,
    card: colors.elevated,
    text: colors.snow,
    border: colors.border,
    primary: colors.coral,
  },
};

function TabLabel({
  label,
  focused,
}: {
  label: string;
  focused: boolean;
}) {
  return (
    <Text
      style={{
        color: focused ? colors.coral : colors.haze,
        fontSize: 11,
        fontWeight: focused ? "700" : "500",
      }}
    >
      {label}
    </Text>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer theme={theme}>
        <StatusBar style="light" />
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarStyle: {
              backgroundColor: colors.elevated,
              borderTopColor: colors.border,
              height: 64,
              paddingBottom: 8,
              paddingTop: 8,
            },
            tabBarActiveTintColor: colors.coral,
            tabBarInactiveTintColor: colors.haze,
          }}
        >
          <Tab.Screen
            name="Discover"
            component={DiscoverScreen}
            options={{
              tabBarIcon: () => null,
              tabBarLabel: ({ focused }) => (
                <TabLabel label="Discover" focused={focused} />
              ),
            }}
          />
          <Tab.Screen
            name="Matches"
            component={MatchesScreen}
            options={{
              tabBarIcon: () => null,
              tabBarLabel: ({ focused }) => (
                <TabLabel label="Matches" focused={focused} />
              ),
            }}
          />
          <Tab.Screen
            name="AI"
            component={AiLabScreen}
            options={{
              tabBarIcon: () => null,
              tabBarLabel: ({ focused }) => (
                <TabLabel label="AI" focused={focused} />
              ),
            }}
          />
          <Tab.Screen
            name="Chats"
            component={MessagesScreen}
            options={{
              tabBarIcon: () => null,
              tabBarLabel: ({ focused }) => (
                <TabLabel label="Chats" focused={focused} />
              ),
            }}
          />
          <Tab.Screen
            name="Profile"
            component={ProfileScreen}
            options={{
              tabBarIcon: () => null,
              tabBarLabel: ({ focused }) => (
                <TabLabel label="Profile" focused={focused} />
              ),
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
