import React, { useState } from 'react'; 
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native'; 
import { Image } from 'expo-image';
import { useLeague } from '../hooks/leagues';

export default function LeagueScreen({ navigation }: any) {
    const { leagues, error } = useLeague();
    const [search, setSearch] = useState(''); 

    
    const filteredLeagues = leagues.filter(league => 
        league.name.toLowerCase().includes(search.toLowerCase())
    );

    if (error) {
        return (
            <View style={styles.centered}>
                <Text>{error}</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <TextInput 
                style={styles.searchBar}
                placeholder="Search leagues"
                value={search}
                onChangeText={setSearch}
            />
            <FlatList
                data={filteredLeagues} 
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <TouchableOpacity 
                        style={styles.card}
                        onPress={() => navigation.navigate('LeagueDetails', { 
                            leagueId: item.code, 
                            leagueName: item.name 
                        })}>
                        <Image 
                            source={{ uri: item.emblem }} 
                            style={styles.logo} 
                        />
                        <Text style={styles.leagueName}>{item.name}</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },
    searchBar: {
        backgroundColor: '#fff',
        padding: 12,
        margin: 10,
        borderRadius: 10,
        fontSize: 16,
    },
    centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 15,
        marginHorizontal: 10,
        marginTop: 10,
    },
    logo: { width: 50, height: 50, marginRight: 15 },
    leagueName: { fontSize: 18, fontWeight: '600' }
});