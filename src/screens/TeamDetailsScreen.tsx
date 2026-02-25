import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TeamDetailsScreen({ route }: any) {
  const { teamName } = route.params;
  return (
    <View>
      <Text>Details for {teamName}</Text>
    </View>
  );
}

