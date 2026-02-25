import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LeagueDetailScreen from './src/screens/LeagueDetailsScreen';
import LeagueScreen from './src/screens/LeagueScreen';
import TeamDetailsScreen from './src/screens/TeamDetailsScreen';

import { paramList } from './src/types/navigation';


const Stack = createNativeStackNavigator<paramList>();

export default function App() {
  return (
<NavigationContainer>
 <Stack.Navigator initialRouteName= "Leagues"> 
  <Stack.Screen 
  name='Leagues'
  component={LeagueScreen}
  ></Stack.Screen>
<Stack.Screen
name = 'LeagueDetails'
component={LeagueDetailScreen}
options={({route}) => ({title: route.params.leagueName})}
></Stack.Screen>
<Stack.Screen
name = 'TeamDetails'
component={TeamDetailsScreen}
options={({route}) => ({title: route.params.teamName})}
></Stack.Screen>

 </Stack.Navigator>
</NavigationContainer>
  );
}

