import {useState, useEffect} from 'react';
import { getLeagueStandings } from '../api/footballService';
import { TableEntry } from '../types/standings';

export const useLeagueDetails = (leagueId: string) => {
    const [standings, setStandings] = useState <TableEntry[]>([]);
    const [error, setError] = useState<string | null> (null);
    useEffect(() => {

            const fetchStandings = async () => {
                try {
                    const data = await getLeagueStandings(leagueId);
                    setStandings(data);
                } catch (err){
                    setError('Failed to load standings')
                } 
            }
            if (leagueId){
                fetchStandings();
            }
}, [leagueId]);
return {standings, error}}




