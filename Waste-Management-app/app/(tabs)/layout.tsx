import React from 'react';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';

import Colors from '../../constants/Colors';
import { useColorScheme } from '../../components/useColorScheme';
import { useClientOnlyValue } from '../../components/useClientOnlyValue';

function TabBarIcon(props: {
  name: React.ComponentProps<typeof FontAwesome>['name'];
  color: string;
}) {
  return <FontAwesome size={28} style={{ marginBottom: -3 }} {...props} />;
}

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      initialRouteName="index" // ✅ Ensure 'index.tsx' opens first on all devices
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme]?.tint,
        headerShown: useClientOnlyValue(true, true),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Smart Trash',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 27,
            color: '#000000',
          },
          tabBarIcon: ({ color }) => <TabBarIcon name="code" color={color} />,
        }}
      />

      <Tabs.Screen
        name="two"
        options={{
          title: 'Tab Two',
          tabBarIcon: ({ color }) => <TabBarIcon name="code" color={color} />,
        }}
      />
    </Tabs>
  );
}