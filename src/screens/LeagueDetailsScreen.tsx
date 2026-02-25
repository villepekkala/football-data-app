import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { useLeagueDetails } from '../hooks/leagueDetails';



export default function LeagueDetailScreen({route, navigation}: any){
    const {leagueId} = route.params;
    const { standings, error } = useLeagueDetails(leagueId);

    if (error) {
            return (
                <View>
                    <Text>{error}</Text>
                </View>
            )
        }
const renderHeader = () => (
        <View style={styles.headerRow}>
            <Text style={styles.posCol}>#</Text>
            <Text style={styles.teamCol}>Team</Text>
            <Text style={styles.statCol}>P</Text>
            <Text style={styles.statCol}>GD</Text>
            <Text style={[styles.statCol, styles.pointsText]}>Pts</Text>
        </View>
    );
    return (
        <View style={styles.container}>
            <FlatList
                data={standings}
                ListHeaderComponent={renderHeader}
                keyExtractor={(item) => item.team.id.toString()}
                renderItem={({ item }) => (
                    <TouchableOpacity 
                        style={styles.row}
                        onPress={() => navigation.navigate('TeamDetails', {
                            teamId: item.team.id,
                            teamName: item.team.name
                        })}>
                        <Text style={styles.posCol}>{item.position}</Text>
                        <View style={styles.teamColContainer}>
                            <Image 
                                source={{ uri: item.team.crest }} 
                                style={styles.crest} 
                                contentFit="contain"
                            />
                            <Text style={styles.teamName} numberOfLines={1}>
                                {item.team.shortName || item.team.name}
                            </Text>
                        </View>
                        <Text style={styles.statCol}>{item.playedGames}</Text>
                        <Text style={styles.statCol}>{item.goalDifference}</Text>
                        <Text style={[styles.statCol, styles.pointsText]}>{item.points}</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },
    centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    errorText: { color: 'red', fontSize: 16 },
    headerRow: {
        flexDirection: 'row',
        paddingVertical: 10,
        paddingHorizontal: 15,
        backgroundColor: '#e0e0e0',
        borderBottomWidth: 1,
        borderColor: '#ccc',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 15,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderColor: '#eee',
    },
    
    
    posCol: { width: 30, fontSize: 14, fontWeight: '600', color: '#555' },
    teamColContainer: { flex: 1, flexDirection: 'row', alignItems: 'center' },
    teamCol: { flex: 1, fontSize: 14, fontWeight: 'bold', color: '#555' },
    statCol: { width: 35, fontSize: 14, textAlign: 'center', color: '#555' },
    
    crest: { width: 24, height: 24, marginRight: 10 },
    teamName: { flex: 1, fontSize: 15, fontWeight: '500' },
    pointsText: { fontWeight: 'bold', color: '#000' }
});


