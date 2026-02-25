import { fetchFromApi } from "./footballClient";

export const getLeagues = async () => {
    const data = await fetchFromApi ('/competitions');
    return data.competitions
}
export const getLeagueStandings = async (leagueCode: string) => 
{
const data = await fetchFromApi(`/competitions/${leagueCode}/standings`);
    return data.standings[0].table;
}

