export const API_KEY = "ff77f35cb4c84dc8bcf2768969f8cf4c"; // Replace with your actual API key
export const BASE_URL = "https://api.football-data.org/v4";

export async function fetchData(endpoint) {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    headers: { "X-Auth-Token": API_KEY },
  });
  const data = await res.json();
  return data;
}
