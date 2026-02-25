import { useState, useEffect } from 'react';
import { getLeagues } from '../api/footballService';
import { League } from '../types/league';

export const useLeague = () => {
    const[leagues, setLeagues] = useState<League[]> ([]);
    const [error, setError] = useState<String | null> (null);

    useEffect(() => {
        const fetchLeagues = async () => {
            try {
                const data = await getLeagues();
                setLeagues(data);
            } catch (err){
                setError('Failed to load Leagues')
            }
        }
        fetchLeagues();
    }, []);
    return {leagues, error};
}