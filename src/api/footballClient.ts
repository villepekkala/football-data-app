const BASE_URL = 'https://api.football-data.org/v4'
const API_KEY = process.env.EXPO_PUBLIC_API_KEY

export const fetchFromApi = async (endpoint:string) => 
{
    if (!API_KEY) {
        console.error("API key is missing");
        throw new Error ("API key is missing")
    }
    try{
        const response = await fetch (`${BASE_URL}${endpoint}`, {
            method: 'GET',
            headers:{
                'X-Auth-Token': API_KEY,
                'Content-type': 'application.json',
            },
        });
        if (!response.ok) {
            throw new Error(`Api Request failed: ${response.status}`)
        }

const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching ${endpoint}:`, error);
    throw error;
  }
}
    

